export const PLANS = {
  free: {
    id: "free",
    name: "Free",
    price: 0,
    evaluationsLimit: 5,
    stripePriceId: null,
  },
  pro: {
    id: "pro",
    name: "Pro",
    price: 19,
    evaluationsLimit: 50,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID ?? "",
  },
  team: {
    id: "team",
    name: "Team",
    price: 49,
    evaluationsLimit: 200,
    stripePriceId: process.env.STRIPE_TEAM_PRICE_ID ?? "",
  },
} as const;

export type PlanId = keyof typeof PLANS;

export function getPlanLimits(plan: PlanId) {
  return PLANS[plan]?.evaluationsLimit ?? PLANS.free.evaluationsLimit;
}

export function isStripeConfigured(): boolean {
  return Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  );
}
