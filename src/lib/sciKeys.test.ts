import { describe, expect, it } from 'vitest';
import { initialSci, sciKeyFromKeyboard, sciPress } from './sciKeys';

const run = (keys: string, from = initialSci()) => keys.split(' ').reduce(sciPress, from);

describe('scientific calculator keys', () => {
  it('builds an expression and evaluates it', () => {
    const s = run('sin( 3 0 ) =');
    expect(s.tokens.join('')).toBe('sin(30)');
    expect(s.result).toBe(0.5);
    expect(s.ans).toBe(0.5);
  });
  it('after "=", an operator continues from Ans and a digit starts over', () => {
    expect(run('2 + 3 = × 2 =').result).toBe(10);
    expect(run('2 + 3 = 7').tokens).toEqual(['7']);
  });
  it('backspace removes a whole token; AC keeps memory, Ans and DEG/RAD', () => {
    expect(run('1 + sin( back').tokens).toEqual(['1', '+']);
    const s = run('drg 5 M+ AC');
    expect([s.tokens.length, s.result, s.memory, s.ans, s.deg]).toEqual([0, null, 5, 5, false]);
  });
  it('keeps the expression after an error so it can be fixed', () => {
    const s = run('1 ÷ 0 =');
    expect(s.error).toBe('Cannot divide by 0');
    expect(s.tokens.join('')).toBe('1÷0');
    expect(run('back 2 =', s).result).toBe(0.5);
  });
  it('memory adds, subtracts, recalls and clears', () => {
    expect(run('8 M+ AC 3 M- AC MR =').result).toBe(5);
    expect(run('8 M+ MC').memory).toBe(0);
    expect(run('2 M- AC 5 MR =').result).toBe(-10);
  });
  it('EXP and 10^x never merge with the number before them', () => {
    expect(run('EXP 3 =').result).toBe(1000);
    expect(run('2 EXP − 1 =').result).toBe(0.2);
    expect(run('2 10^( 3 =').result).toBe(2000);
  });
  it('maps keyboard keys', () => {
    expect(['7', '*', '/', '-', 'Enter', 'Backspace', 'Escape', 'p', '^'].map(sciKeyFromKeyboard)).toEqual(['7', '×', '÷', '−', '=', 'back', 'AC', 'π', '^']);
    expect(sciKeyFromKeyboard('q')).toBeNull();
    expect(sciKeyFromKeyboard('Tab')).toBeNull();
  });
});
