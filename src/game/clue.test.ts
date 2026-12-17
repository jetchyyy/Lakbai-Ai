import { describe, it, expect } from 'vitest';
import { buildQuestionClue } from './clue';

describe('buildQuestionClue', () => {
  it('picks a non-spoiler clinical principle sentence over the answer sentence', () => {
    const clue = buildQuestionClue({
      options: [
        'Client with pneumonia',
        'Client with a head injury, BP 178/64 mmHg, HR 50/min, and irregular breathing',
        'Client with COPD',
        'Client 24 hours post-op',
      ],
      answer: 1,
      explanation:
        'A widening pulse pressure (178/64 mmHg), bradycardia (50/min), and irregular respirations form Cushing triad, a late sign of increased intracranial pressure. Fever with mild tachycardia in pneumonia is less urgent.',
      topic: 'Neurologic Disorders',
      reference: 'Lewis Med-Surg',
    });
    expect(clue).toContain('Cushing triad');
    expect(clue).not.toContain('Client with a head injury');
  });

  it('gives the accounting rule without spoiling a numeric calculation', () => {
    const clue = buildQuestionClue({
      options: ['P255,000', 'P260,000', 'P270,000', 'P245,000'],
      answer: 0,
      explanation:
        'Net Realizable Value (NRV) is defined as Estimated Selling Price minus Estimated Costs of Completion and Disposal.\nTotal Inventory Value = P110,000 + P80,000 + P65,000 = P255,000.',
      topic: 'Inventories',
      reference: 'PAS 2',
    });
    expect(clue).toContain('Net Realizable Value (NRV)');
    expect(clue).not.toContain('255,000');
    expect(clue).toContain('PAS 2');
  });

  it('masks the answer text if all sentences mention it', () => {
    const clue = buildQuestionClue({
      options: ['Primordial prevention', 'Primary prevention', 'Secondary prevention', 'Tertiary prevention'],
      answer: 0,
      explanation:
        'Primordial prevention targets the underlying social, economic, and environmental conditions to prevent risk factors from emerging.',
      topic: 'Health Promotion',
      reference: 'Maglaya',
    });
    expect(clue).toBeDefined();
    expect(clue?.toLowerCase()).not.toContain('primordial prevention');
    expect(clue).toContain('___');
  });

  it('falls back to topic and reference when explanation is empty', () => {
    const clue = buildQuestionClue({
      options: ['A', 'B', 'C', 'D'],
      answer: 0,
      explanation: '',
      topic: 'Taxation',
      reference: 'NIRC',
    });
    expect(clue).toBe('Topic: Taxation · Ref: NIRC');
  });
});
