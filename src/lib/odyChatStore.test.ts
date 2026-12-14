import { describe, expect, it } from 'vitest';
import { ODY_CHAT_STORAGE_KEY, STUDY_PLAN_STORAGE_KEY, type StudyPlan } from '../shared/odyChat';
import {
  MAX_ODY_CONVERSATIONS,
  appendTurns,
  getCurrentConversation,
  listConversations,
  saveStudyPlan,
  startNewConversation,
} from './odyChatStore';

function memStorage(): Storage {
  const m = new Map<string, string>();
  return {
    getItem: (k) => m.get(k) ?? null,
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k),
    clear: () => m.clear(),
    key: (i) => [...m.keys()][i] ?? null,
    get length() {
      return m.size;
    },
  };
}

describe('odyChatStore', () => {
  it('starts a new conversation when empty and appends turns newest-first', () => {
    const s = memStorage();
    const c1 = getCurrentConversation(s);
    expect(c1.id).toBeTruthy();
    expect(c1.turns).toEqual([]);

    const updated = appendTurns(
      c1.id,
      [
        { role: 'user', text: 'How am I doing?' },
        { role: 'ody', text: 'You are doing well.', actions: [{ type: 'mistakes' }], sig: 'abc' },
      ],
      s,
    );
    expect(updated.turns).toHaveLength(2);

    const c2 = startNewConversation(s);
    expect(c2.id).not.toBe(c1.id);
    const list = listConversations(s);
    expect(list.map((c) => c.id)).toEqual([c2.id, c1.id]);
  });

  it('caps stored conversations at 5, keeping newest first', () => {
    const s = memStorage();
    const ids: string[] = [];

    for (let i = 0; i < 7; i++) {
      const c = startNewConversation(s);
      appendTurns(c.id, [{ role: 'user', text: `msg ${i}` }], s);
      ids.push(c.id);
    }

    const list = listConversations(s);
    expect(list).toHaveLength(MAX_ODY_CONVERSATIONS);
    expect(list.map((c) => c.id)).toEqual(ids.slice(-5).reverse());
  });

  it('survives storage throwing on read and write', () => {
    const broken = {
      ...memStorage(),
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
    } as Storage;

    expect(() => listConversations(broken)).not.toThrow();
    expect(listConversations(broken)).toEqual([]);
    expect(() => getCurrentConversation(broken)).not.toThrow();
    expect(() => startNewConversation(broken)).not.toThrow();
    expect(() => appendTurns('id-1', [{ role: 'user', text: 'hi' }], broken)).not.toThrow();

    const plan: StudyPlan = {
      version: 1,
      createdAt: '2026-12-15T00:00:00Z',
      track: 'cpa',
      examMonth: '2027-05',
      focus: 'Focus on FAR',
      days: [],
    };
    expect(() => saveStudyPlan(plan, broken)).not.toThrow();
  });

  it('saves study plan under STUDY_PLAN_STORAGE_KEY and chats under ODY_CHAT_STORAGE_KEY', () => {
    const s = memStorage();
    const c = startNewConversation(s);
    appendTurns(c.id, [{ role: 'user', text: 'Plan my week' }], s);

    const plan: StudyPlan = {
      version: 1,
      createdAt: '2026-12-15T00:00:00Z',
      track: 'cpa',
      examMonth: null,
      focus: 'Focus on Leases',
      days: [{ date: '2026-12-15', tasks: [{ kind: 'practice', subject: 'FAR', count: 10 }] }],
    };
    saveStudyPlan(plan, s);

    expect(JSON.parse(s.getItem(ODY_CHAT_STORAGE_KEY)!)).toHaveLength(1);
    expect(JSON.parse(s.getItem(STUDY_PLAN_STORAGE_KEY)!)).toEqual(plan);
  });
});
