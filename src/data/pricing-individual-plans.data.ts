import type { PricingPlan } from '@/types/pricing.types';

export const INDIVIDUAL_PRICING_PLANS: readonly PricingPlan[] = [
  {
    code: 'ATLETA_PRO',
    name: 'Atleta Pro',
    category: 'Atleta',
    profile: 'ATLETA',
    monthlyPrice: 19.99,
    annualPrice: 199.99,
    description:
      'Partidas ilimitadas, análise avançada de golpes, histórico completo e notas de áudio.',
    athletesQuota: 1,
    coachesQuota: 0,
    extraAthletePrice: null,
  },
  {
    code: 'RESPONSAVEL_PRO',
    name: 'Responsável Pro',
    category: 'Responsável',
    profile: 'RESPONSAVEL',
    monthlyPrice: 19.99,
    annualPrice: 199.99,
    description:
      'O responsável cria e anota partidas ilimitadas para acompanhar a evolução dos filhos.',
    athletesQuota: 0,
    coachesQuota: 0,
    extraAthletePrice: null,
  },
  {
    code: 'FAMILY',
    name: 'Família',
    category: 'Responsável',
    profile: 'RESPONSAVEL',
    monthlyPrice: 29.99,
    annualPrice: 299.99,
    description:
      'Responsável + até 3 dependentes independentes com acesso completo (Atleta Pro).',
    athletesQuota: 3,
    coachesQuota: 0,
    extraAthletePrice: null,
  },
] as const;
