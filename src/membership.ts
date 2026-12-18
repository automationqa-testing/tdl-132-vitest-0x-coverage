export type Plan = 'basic' | 'standard' | 'premium';

export interface Member {
  id: string;
  name: string;
  plan: Plan;
  monthsActive: number;
}

const MONTHLY_PRICE: Record<Plan, number> = {
  basic: 20,
  standard: 35,
  premium: 50,
};

export function monthlyFee(member: Member): number {
  const base = MONTHLY_PRICE[member.plan];
  if (member.monthsActive >= 24) {
    return base * 0.8;
  }
  if (member.monthsActive >= 12) {
    return base * 0.9;
  }
  return base;
}

export function canBookClass(member: Member, classesThisWeek: number): boolean {
  switch (member.plan) {
    case 'basic':
      return classesThisWeek < 2;
    case 'standard':
      return classesThisWeek < 5;
    case 'premium':
      return true;
    default:
      return false;
  }
}

// Not covered by tests on purpose, so coverage is below 100%.
export function upgradePlan(plan: Plan): Plan {
  if (plan === 'basic') {
    return 'standard';
  }
  if (plan === 'standard') {
    return 'premium';
  }
  return 'premium';
}
