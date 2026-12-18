import { describe, expect, it } from 'vitest';
import { add, divide, percentage, subtract } from '../src/calculator';

describe('calculator', () => {
  it('adds and subtracts', () => {
    expect(add(2, 3)).toBe(5);
    expect(subtract(10, 4)).toBe(6);
  });

  it('divides and rejects zero', () => {
    expect(divide(9, 3)).toBe(3);
    expect(() => divide(1, 0)).toThrow('Cannot divide by zero');
  });

  it('computes percentages', () => {
    expect(percentage(1, 3)).toBe(33.33);
    expect(percentage(5, 0)).toBe(0);
  });
});
