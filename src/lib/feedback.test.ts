import { describe, expect, it } from 'vitest';
import { FEEDBACK_GROUPS, FEEDBACK_TOPICS, feedbackRole, isFeedbackGroup, isFeedbackTopic } from '../shared/feedback';
import { TRACKS } from '../shared/sync-keys';
import sql from '../../supabase/migrations/20270101000000_drivers_license_track.sql?raw';

describe('feedback topics', () => {
  it('cover every track plus general, each in exactly one group', () => {
    expect(FEEDBACK_TOPICS).toEqual([...TRACKS, 'general']);
    const grouped = Object.values(FEEDBACK_GROUPS).flat();
    expect([...grouped].sort()).toEqual([...FEEDBACK_TOPICS].sort());
  });

  it('match the database check constraint', () => {
    for (const t of FEEDBACK_TOPICS) expect(sql).toContain(`'${t}'`);
  });

  it('give each license its own default testimonial role', () => {
    expect(feedbackRole('nle')).toBe('NLE reviewee');
    expect(feedbackRole('cpa')).toBe('CPALE reviewee');
    expect(feedbackRole('general')).toBe('Lakbai AI reviewee');
    expect(feedbackRole(null)).toBe('Lakbai AI reviewee');
  });

  it('reject unknown values', () => {
    expect(isFeedbackTopic('nursing')).toBe(false);
    expect(isFeedbackGroup('toString')).toBe(false);
    expect(isFeedbackGroup('nle')).toBe(true);
  });
});
