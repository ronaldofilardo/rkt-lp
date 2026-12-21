import type { UserProfile } from '@/config/site.config';

export type PlanCode =
  | 'ATLETA_PRO'
  | 'RESPONSAVEL_PRO'
  | 'FAMILY'
  | 'COACH_START'
  | 'COACH_PRO'
  | 'CT_PERFORMANCE'
  | 'CT_FULL';

export type PlanCategory = 'Atleta' | 'Responsável' | 'Treinador' | 'Academia';

export type BillingCycle = 'mensal' | 'anual';

export interface PricingPlan {
  readonly code: PlanCode;
  readonly name: string;
  readonly category: PlanCategory;
  readonly profile: UserProfile;
  readonly monthlyPrice: number;
  readonly annualPrice: number;
  readonly description: string;
  readonly athletesQuota: number;
  readonly coachesQuota: number;
  readonly extraAthletePrice: number | null;
  readonly highlighted?: boolean;
}
