import { describe, expect, it } from 'vitest';
import { splitNumberedStem } from './stem';

describe('splitNumberedStem', () => {
  it('splits inline numbered statements and a trailing SATA instruction', () => {
    const s = splitNumberedStem(
      'Which instructions should Nurse Paolo include? 1) Inspect both feet daily 2) Wear closed shoes 3) Walk barefoot 4) Keep BP logs for RHU visits. Select all that apply.',
    );
    expect(s).toEqual({
      lead: 'Which instructions should Nurse Paolo include?',
      items: ['Inspect both feet daily', 'Wear closed shoes', 'Walk barefoot', 'Keep BP logs for RHU visits.'],
      trail: 'Select all that apply.',
    });
  });

  it('keeps text after the list when there is no SATA instruction', () => {
    expect(splitNumberedStem('Which apply? 1) A 2) B.')).toEqual({ lead: 'Which apply?', items: ['A', 'B.'], trail: '' });
  });

  it('leaves ordinary stems alone', () => {
    expect(splitNumberedStem('Give 1) dose now.')).toBeNull();
    expect(splitNumberedStem('A client weighs 70 kg. What is the dose?')).toBeNull();
  });

  it('needs the markers in order and after a space', () => {
    expect(splitNumberedStem('Ratio f(1) and f(2) differ.')).toBeNull();
    expect(splitNumberedStem('Pick: 2) B 1) A')).toBeNull();
  });
});
