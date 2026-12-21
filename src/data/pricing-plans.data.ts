import type { PricingPlan } from '@/types/pricing.types';
import { INDIVIDUAL_PRICING_PLANS } from './pricing-individual-plans.data';
import { PRO_PRICING_PLANS } from './pricing-pro-plans.data';

export const PRICING_PLANS: readonly PricingPlan[] = [
  ...INDIVIDUAL_PRICING_PLANS,
  ...PRO_PRICING_PLANS,
] as const;
