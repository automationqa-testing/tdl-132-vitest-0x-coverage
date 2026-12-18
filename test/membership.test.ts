import { describe, expect, it } from 'vitest';
import { canBookClass, monthlyFee, type Member } from '../src/membership';

const member = (plan: Member['plan'], monthsActive: number): Member => ({
  id: 'm1',
  name: 'Test Member',
  plan,
  monthsActive,
});

describe('membership', () => {
  it('applies loyalty discounts', () => {
    expect(monthlyFee(member('basic', 1))).toBe(20);
    expect(monthlyFee(member('standard', 12))).toBe(31.5);
    expect(monthlyFee(member('premium', 30))).toBe(40);
  });

  it('limits class bookings by plan', () => {
    expect(canBookClass(member('basic', 1), 1)).toBe(true);
    expect(canBookClass(member('basic', 1), 2)).toBe(false);
    expect(canBookClass(member('premium', 1), 99)).toBe(true);
  });
});
