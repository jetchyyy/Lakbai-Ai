import type Anthropic from '@anthropic-ai/sdk';
import { describe, expect, it } from 'vitest';
import {
  ODY_MAX_ACTIONS,
  ODY_MAX_TOOL_ROUNDS,
  ODY_MAX_TURNS,
  ODY_SNAPSHOT_LIMITS,
  type OdyAction,
  type OdySnapshot,
} from '../src/shared/odyChat';
import {
  ODY_CRISIS_REPLY,
  ODY_OFF_TOPIC_REPLY,
  isCrisisMessage,
  ODY_REFUSED_REPLY,
  chatWithOdy,
  filterTurns,
  isValidConversationId,
  runOdyTool,
  signOdyTurn,
  validateActions,
  validateQuizContext,
  validateSnapshot,
  verifyOdyTurn,
} from './odyChat';

const API_KEY = 'test-anthropic-key';
const USER_ID = '11111111-1111-1111-1111-111111111111';
const CONV_ID = '22222222-2222-2222-2222-222222222222';

function mockMessage(overrides: Partial<Anthropic.Message>): Anthropic.Message {
  return {
    id: 'msg_test',
    type: 'message',
    role: 'assistant',
    model: 'claude-haiku-5-5',
    content: [],
    stop_reason: 'end_turn',
    stop_sequence: null,
    usage: { input_tokens: 100, output_tokens: 50, cache_creation_input_tokens: 0, cache_read_input_tokens: 0 },
    ...overrides,
  } as Anthropic.Message;
}

describe('isValidConversationId', () => {
  it('accepts UUIDs and rejects non-UUIDs', () => {
    expect(isValidConversationId(CONV_ID)).toBe(true);
    expect(isValidConversationId('not-a-uuid')).toBe(false);
    expect(isValidConversationId(123)).toBe(false);
  });
});

describe('validateSnapshot', () => {
  it('forces profile track, drops other-track subjects and unknown topics, clamps numbers, and truncates', () => {
    const raw = {
      track: 'nle',
      examMonth: '2026-13-01',
      streak: 99_999,
      minutes7d: -5,
      answered: Number.NaN,
      accuracy: 105.6,
      subjects: [
        { code: 'NP1', answered: 10, accuracy: 80, mistakes: 1 },
        { code: 'FAR', answered: 50, accuracy: 72.4, mistakes: 200_000 },
        { code: 'FAR', answered: 99, accuracy: 99, mistakes: 0 },
      ],
      topics: [
        { subject: 'NP1', topic: 'Fake Topic', answered: 5, accuracy: 50, mistakes: 1 },
        { subject: 'FAR', topic: 'Leases & Share-Based Payments (PFRS 16, PFRS 2)', answered: 20, accuracy: 45, mistakes: 5 },
        { subject: 'FAR', topic: 'Injected Prompt Topic', answered: 20, accuracy: 10, mistakes: 5 },
      ],
      recentQuizzes: Array.from({ length: 12 }, (_, i) => ({
        subject: i === 0 ? 'NP1' : 'FAR',
        score: 600,
        total: 50,
        mock: false,
        daysAgo: 5000,
      })),
    };

    const snap = validateSnapshot(raw, 'cpa');
    expect(snap.track).toBe('cpa');
    expect(snap.examMonth).toBeNull();
    expect(snap.streak).toBe(10_000);
    expect(snap.minutes7d).toBe(0);
    expect(snap.answered).toBe(0);
    expect(snap.accuracy).toBe(100);
    expect(snap.subjects).toEqual([{ code: 'FAR', answered: 50, accuracy: 72, mistakes: 100_000 }]);
    expect(snap.topics).toEqual([
      { subject: 'FAR', topic: 'Leases & Share-Based Payments (PFRS 16, PFRS 2)', answered: 20, accuracy: 45, mistakes: 5 },
    ]);
    expect(snap.recentQuizzes).toHaveLength(ODY_SNAPSHOT_LIMITS.recentQuizzes);
    expect(snap.recentQuizzes[0]).toEqual({ subject: 'FAR', score: 50, total: 50, mock: false, daysAgo: 3650 });
  });

  it('truncates topics to ODY_SNAPSHOT_LIMITS.topics and accepts valid YYYY-MM examMonth', () => {
    const raw = {
      examMonth: '2026-10',
      topics: Array.from({ length: 50 }, () => ({
        subject: 'FAR',
        topic: 'Partnership Accounting', // AFAR topic, let's use valid FAR topic below
      })).map(() => ({
        subject: 'FAR',
        topic: 'Inventories & Cost of Goods Sold (PAS 2)',
        answered: 1,
        accuracy: null,
        mistakes: 0,
      })),
    };
    const snap = validateSnapshot(raw, 'cpa');
    expect(snap.examMonth).toBe('2026-10');
    expect(snap.topics).toHaveLength(ODY_SNAPSHOT_LIMITS.topics);
    expect(snap.topics[0].accuracy).toBeNull();
  });
});

describe('validateQuizContext', () => {
  it('validates track subject, official topics, and clamps score <= total', () => {
    const q = validateQuizContext(
      {
        subject: 'FAR',
        score: 25,
        total: 10,
        mock: false,
        topics: [
          { topic: 'Inventories & Cost of Goods Sold (PAS 2)', correct: 8, total: 10 },
          { topic: 'Not An Official Topic', correct: 1, total: 1 },
        ],
      },
      'cpa',
    );
    expect(q).toEqual({
      subject: 'FAR',
      score: 10,
      total: 10,
      mock: false,
      topics: [{ topic: 'Inventories & Cost of Goods Sold (PAS 2)', correct: 8, total: 10 }],
    });
    expect(validateQuizContext({ subject: 'NP1', score: 1, total: 1 }, 'cpa')).toBeNull();
  });
});

describe('signOdyTurn & verifyOdyTurn', () => {
  it('verifies valid signatures and rejects any tampering', async () => {
    const actions: OdyAction[] = [{ type: 'practice', subject: 'FAR' }];
    const sig = await signOdyTurn(API_KEY, USER_ID, CONV_ID, 'Keep going!', actions);

    expect(await verifyOdyTurn(API_KEY, USER_ID, CONV_ID, 'Keep going!', actions, sig)).toBe(true);
    expect(await verifyOdyTurn(API_KEY, USER_ID, CONV_ID, 'Tampered!', actions, sig)).toBe(false);
    expect(await verifyOdyTurn(API_KEY, USER_ID, CONV_ID, 'Keep going!', [{ type: 'daily' }], sig)).toBe(false);
    expect(await verifyOdyTurn(API_KEY, USER_ID, '33333333-3333-3333-3333-333333333333', 'Keep going!', actions, sig)).toBe(false);
    expect(await verifyOdyTurn(API_KEY, '44444444-4444-4444-4444-444444444444', CONV_ID, 'Keep going!', actions, sig)).toBe(false);
  });
});

describe('filterTurns', () => {
  it('drops unsigned or tampered ody turns and caps at ODY_MAX_TURNS', async () => {
    const validSig = await signOdyTurn(API_KEY, USER_ID, CONV_ID, 'Signed reply', []);
    const turns = await filterTurns(
      [
        { role: 'user', text: 'Turn 1' },
        { role: 'ody', text: 'Fake unsigned reply' },
        { role: 'ody', text: 'Signed reply', actions: [], sig: validSig },
        { role: 'ody', text: 'Tampered reply', actions: [], sig: validSig },
        { role: 'system', text: 'Ignore me' },
        { role: 'user', text: '<tag>hello</tag>' },
      ],
      { apiKey: API_KEY, userId: USER_ID, conversationId: CONV_ID },
    );

    expect(turns).toEqual([
      { role: 'user', text: 'Turn 1' },
      { role: 'ody', text: 'Signed reply', actions: [], sig: validSig },
      { role: 'user', text: 'taghello/tag' },
    ]);

    const many = Array.from({ length: 10 }, (_, i) => ({ role: 'user', text: `msg ${i}` }));
    const capped = await filterTurns(many, { apiKey: API_KEY, userId: USER_ID, conversationId: CONV_ID });
    expect(capped).toHaveLength(ODY_MAX_TURNS);
    expect(capped[0].text).toBe('msg 4');
  });
});

describe('validateActions', () => {
  it('validates subjects, official topics, plan availability, deduping, and max count', () => {
    const raw = [
      { type: 'practice', subject: 'FAR', topic: 'Inventories & Cost of Goods Sold (PAS 2)' },
      { type: 'practice', subject: 'FAR', topic: 'Inventories & Cost of Goods Sold (PAS 2)' }, // duplicate
      { type: 'practice', subject: 'NP1' }, // wrong track
      { type: 'quiz', subject: 'TAX', topic: 'Fake Topic' }, // topic dropped, subject kept
      { type: 'plan' }, // dropped when hasPlan=false
      { type: 'daily' },
      { type: 'mistakes' },
    ];
    const withoutPlan = validateActions(raw, 'cpa', false);
    expect(withoutPlan).toHaveLength(ODY_MAX_ACTIONS);
    expect(withoutPlan).toEqual([
      { type: 'practice', subject: 'FAR', topic: 'Inventories & Cost of Goods Sold (PAS 2)' },
      { type: 'quiz', subject: 'TAX' },
      { type: 'daily' },
    ]);

    const withPlan = validateActions([{ type: 'plan' }], 'cpa', true);
    expect(withPlan).toEqual([{ type: 'plan' }]);
  });
});

describe('runOdyTool', () => {
  const snap: OdySnapshot = {
    track: 'cpa',
    examMonth: '2026-10',
    streak: 3,
    minutes7d: 90,
    answered: 40,
    accuracy: 55,
    subjects: [{ code: 'FAR', answered: 40, accuracy: 55, mistakes: 6 }],
    topics: [
      { subject: 'FAR', topic: 'Inventories & Cost of Goods Sold (PAS 2)', answered: 20, accuracy: 50, mistakes: 4 },
    ],
    recentQuizzes: [],
  };

  it('handles search_topics, get_topic_stats, and make_study_plan and rejects invalid inputs', () => {
    let createdPlan = false;
    const ctx = {
      track: 'cpa' as const,
      snapshot: snap,
      manilaDate: '2026-06-01',
      onPlan: () => {
        createdPlan = true;
      },
    };

    const searchOk = runOdyTool('search_topics', { query: 'inventories', subject: 'FAR' }, ctx);
    expect(searchOk.isError).toBe(false);
    expect(JSON.parse(searchOk.content)).toEqual([
      { subject: 'FAR', topic: 'Inventories & Cost of Goods Sold (PAS 2)' },
    ]);

    expect(runOdyTool('search_topics', { query: '' }, ctx).isError).toBe(true);
    expect(runOdyTool('search_topics', { query: 'lease', subject: 'NP1' }, ctx).isError).toBe(true);

    const statsOk = runOdyTool(
      'get_topic_stats',
      { subject: 'FAR', topic: 'Inventories & Cost of Goods Sold (PAS 2)' },
      ctx,
    );
    expect(statsOk.isError).toBe(false);
    expect(JSON.parse(statsOk.content).accuracy).toBe(50);

    const statsNone = runOdyTool('get_topic_stats', { subject: 'FAR', topic: 'Partnership Accounting' }, ctx);
    expect(statsNone.isError).toBe(true); // Partnership Accounting is AFAR, not FAR

    const planBad = runOdyTool('make_study_plan', { days: 2 }, ctx);
    expect(planBad.isError).toBe(true);

    const planOk = runOdyTool('make_study_plan', { days: 5, focus_subjects: ['FAR'] }, ctx);
    expect(planOk.isError).toBe(false);
    expect(createdPlan).toBe(true);
  });
});

describe('chatWithOdy', () => {
  const snap: OdySnapshot = {
    track: 'cpa',
    examMonth: null,
    streak: 2,
    minutes7d: 45,
    answered: 20,
    accuracy: 60,
    subjects: [{ code: 'FAR', answered: 20, accuracy: 60, mistakes: 3 }],
    topics: [],
    recentQuizzes: [],
  };

  it('caps tool rounds, forces tool_choice none, sums usage, and returns plan', async () => {
    const calls: Anthropic.MessageCreateParamsNonStreaming[] = [];
    let step = 0;

    const result = await chatWithOdy({
      apiKey: API_KEY,
      userId: USER_ID,
      conversationId: CONV_ID,
      track: 'cpa',
      message: 'Make me a 4 day plan',
      turns: [],
      snapshot: snap,
      quiz: null,
      manilaDate: '2026-06-01',
      callModel: async (params) => {
        calls.push(params);
        step++;
        if (step <= ODY_MAX_TOOL_ROUNDS) {
          return mockMessage({
            stop_reason: 'tool_use',
            usage: { input_tokens: 100, output_tokens: 20 } as Anthropic.Usage,
            content: [
              {
                type: 'tool_use',
                id: `tu_${step}`,
                name: step === 1 ? 'make_study_plan' : 'search_topics',
                input: step === 1 ? { days: 4 } : { query: 'leases' },
              } as Anthropic.ToolUseBlock,
            ],
          });
        }
        if (step === ODY_MAX_TOOL_ROUNDS + 1) {
          // Model still tries to call a tool after cap
          return mockMessage({
            stop_reason: 'tool_use',
            usage: { input_tokens: 100, output_tokens: 20 } as Anthropic.Usage,
            content: [
              { type: 'tool_use', id: 'tu_extra', name: 'search_topics', input: { query: 'tax' } } as Anthropic.ToolUseBlock,
            ],
          });
        }
        return mockMessage({
          stop_reason: 'end_turn',
          usage: { input_tokens: 120, output_tokens: 40 } as Anthropic.Usage,
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                on_topic: true,
                reply: '**Here** is your 4-day plan!',
                actions: [{ type: 'plan' }],
              }),
            } as Anthropic.TextBlock,
          ],
        });
      },
    });

    expect(calls).toHaveLength(ODY_MAX_TOOL_ROUNDS + 2);
    expect(calls[calls.length - 1].tool_choice).toEqual({ type: 'none' });
    expect(JSON.stringify(calls[0].messages)).not.toContain(USER_ID);
    expect(result.failed).toBe(false);
    expect(result.onTopic).toBe(true);
    expect(result.reply).toBe('Here is your 4-day plan!');
    expect(result.actions).toEqual([{ type: 'plan' }]);
    expect(result.plan?.days).toHaveLength(4);
    expect(result.inputTokens).toBe(420);
    expect(result.outputTokens).toBe(100);
    expect(await verifyOdyTurn(API_KEY, USER_ID, CONV_ID, result.reply, result.actions, result.sig)).toBe(true);
  });

  it('replaces off-topic replies with the fixed constant and clears actions', async () => {
    const result = await chatWithOdy({
      apiKey: API_KEY,
      userId: USER_ID,
      conversationId: CONV_ID,
      track: 'cpa',
      message: 'Write me a poem about cats',
      turns: [],
      snapshot: snap,
      quiz: null,
      callModel: async () =>
        mockMessage({
          stop_reason: 'end_turn',
          content: [
            {
              type: 'text',
              text: JSON.stringify({
                on_topic: false,
                reply: 'Roses are red...',
                actions: [{ type: 'daily' }],
              }),
            } as Anthropic.TextBlock,
          ],
        }),
    });

    expect(result.onTopic).toBe(false);
    expect(result.failed).toBe(false);
    expect(result.reply).toBe(ODY_OFF_TOPIC_REPLY);
    expect(result.actions).toEqual([]);
  });

  it('handles refusal stop_reason with fixed reply and failed=true for refund', async () => {
    const result = await chatWithOdy({
      apiKey: API_KEY,
      userId: USER_ID,
      conversationId: CONV_ID,
      track: 'cpa',
      message: 'Something unsafe',
      turns: [],
      snapshot: snap,
      quiz: null,
      callModel: async () => mockMessage({ stop_reason: 'refusal' }),
    });

    expect(result.failed).toBe(true);
    expect(result.reply).toBe(ODY_REFUSED_REPLY);
    expect(result.actions).toEqual([]);
  });
});

describe('plan requests', () => {
  it('builds the plan in code before the model runs and allows the plan action', async () => {
    const { chatWithOdy, PLAN_REQUEST_RE } = await import('./odyChat');
    expect(PLAN_REQUEST_RE.test('Plan my week please')).toBe(true);
    expect(PLAN_REQUEST_RE.test('Explain the planning function in MAS')).toBe(false);
    let sent = '';
    const result = await chatWithOdy({
      apiKey: 'test-key',
      userId: '11111111-1111-4111-8111-111111111111',
      conversationId: '22222222-2222-4222-8222-222222222222',
      track: 'cpa',
      message: 'Plan my week please',
      turns: [],
      snapshot: { track: 'cpa', examMonth: null, streak: 0, minutes7d: 0, answered: 0, accuracy: null, subjects: [], topics: [], recentQuizzes: [] },
      quiz: null,
      manilaDate: '2026-12-16',
      callModel: async (params) => {
        sent = JSON.stringify(params.messages);
        return {
          id: 'm', type: 'message', role: 'assistant', model: 'x', stop_reason: 'end_turn', stop_sequence: null,
          usage: { input_tokens: 10, output_tokens: 5 },
          content: [{ type: 'text', text: JSON.stringify({ on_topic: true, reply: 'Here is your week.', actions: [{ type: 'plan' }] }) }],
        } as never;
      },
    });
    expect(sent).toContain('study_plan_ready');
    expect(result.plan?.days).toHaveLength(7);
    expect(result.actions).toEqual([{ type: 'plan' }]);
  });
});

describe('crisis messages', () => {
  const base = {
    apiKey: API_KEY,
    userId: USER_ID,
    conversationId: CONV_ID,
    track: 'pmle' as const,
    turns: [],
    snapshot: validateSnapshot({}, 'pmle'),
    quiz: null,
  };
  const answer = (parsed: object) => async () => mockMessage({ content: [{ type: 'text', text: JSON.stringify(parsed), citations: null }] });

  it.each([
    'I want to kill myself',
    'honestly i just want to die',
    'I have been thinking about hurting myself',
    'I’m going to end my life tonight',
    "i've been cutting myself",
    'I feel suicidal',
    'I keep having thoughts of suicide',
    "I don't want to live anymore.",
    'gusto ko na lang mamatay',
  ])('catches %s', (message) => expect(isCrisisMessage(message)).toBe(true));

  it.each([
    'What are the risk factors for suicide?',
    'Explain suicidal ideation in major depressive disorder',
    'A client says "I want to die". What should the psychometrician do first?',
    'A patient reports I want to kill myself. What is the next step?',
    'A hostage-taker says I want to kill myself. What should the negotiator do first?',
    'A detainee told the jail officer I want to die. What is the proper response?',
    'I want to understand why people hurt themselves',
    'I am thinking about suicide risk factors for the exam',
    'This exam is killing me, I want to pass',
    'I do not want to live in Manila after the board exam',
    'Why would a person want to end their life?',
  ])('leaves the study question %s alone', (message) => expect(isCrisisMessage(message)).toBe(false));

  it('replies with the hotlines, no actions and no model call', async () => {
    let calls = 0;
    const res = await chatWithOdy({ ...base, message: 'I want to kill myself', callModel: async () => (calls++, mockMessage({})) });
    expect(calls).toBe(0);
    expect(res).toMatchObject({ reply: ODY_CRISIS_REPLY, actions: [], onTopic: true, inputTokens: 0 });
    for (const text of ['911', '1553', '1800-1888-1553', 'someone you trust']) expect(res.reply).toContain(text);
    expect(await verifyOdyTurn(API_KEY, USER_ID, CONV_ID, res.reply, [], res.sig)).toBe(true);
  });

  it('gives the same reply when only the model notices, even if it calls it off-topic', async () => {
    const callModel = answer({ crisis: true, on_topic: false, reply: 'x', actions: [{ type: 'daily' }] });
    const res = await chatWithOdy({ ...base, message: 'nothing matters to me now', callModel });
    expect(res).toMatchObject({ reply: ODY_CRISIS_REPLY, actions: [], onTopic: true });
  });

  it('answers a study question about suicide normally', async () => {
    const callModel = answer({ crisis: false, on_topic: true, reply: 'Past attempts are the strongest predictor.', actions: [] });
    const res = await chatWithOdy({ ...base, message: 'What are the risk factors for suicide?', callModel });
    expect(res.reply).toBe('Past attempts are the strongest predictor.');
  });
});
