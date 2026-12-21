import { buildSignupUrl } from '@/config/site.config';
import { PRICING_PLANS } from '@/data/pricing-plans.data';
import type { BillingCycle, PricingPlan } from '@/types/pricing.types';

export const MONTHS_PER_YEAR = 12;

export interface PlanDisplayPrice {
  readonly amount: number;
  readonly formatted: string;
  readonly periodLabel: string;
  readonly referenceFormatted: string;
  readonly referenceLabel: string;
}

const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatBrlPrice(value: number): string {
  return BRL_FORMATTER.format(value).replace(/\u00a0/g, ' ');
}

export function getPlanDisplayPrice(plan: PricingPlan, cycle: BillingCycle): PlanDisplayPrice {
  if (cycle === 'anual') {
    return {
      amount: plan.annualPrice,
      formatted: formatBrlPrice(plan.annualPrice),
      periodLabel: '/ano',
      referenceFormatted: formatBrlPrice(plan.monthlyPrice),
      referenceLabel: '/mês no mensal',
    };
  }
  return {
    amount: plan.monthlyPrice,
    formatted: formatBrlPrice(plan.monthlyPrice),
    periodLabel: '/mês',
    referenceFormatted: formatBrlPrice(plan.annualPrice),
    referenceLabel: '/ano',
  };
}

export function buildPlanSignupUrl(plan: PricingPlan, cycle: BillingCycle): string {
  return buildSignupUrl({
    perfil: plan.profile,
    plano: plan.code,
    ciclo: cycle,
    origem: 'lp_pricing',
  });
}

export function isGuardianPlan(plan: PricingPlan): boolean {
  return plan.category === 'Responsável';
}

export function formatPlanQuotaCell(plan: PricingPlan): string {
  if (isGuardianPlan(plan)) {
    return plan.athletesQuota === 0 ? 'Só responsável' : `${plan.athletesQuota} dependentes`;
  }
  return String(plan.athletesQuota);
}

export function formatPlansSummaryForLlms(): string {
  return PRICING_PLANS.map((plan) => {
    if (isGuardianPlan(plan)) {
      const guardianQuota =
        plan.athletesQuota === 0
          ? 'uso exclusivo do responsável (sem contas independentes de dependentes)'
          : `${plan.athletesQuota} dependente(s) independente(s)`;
      return `- **${plan.name}** (${plan.category}): ${formatBrlPrice(plan.monthlyPrice)}/mês ou ${formatBrlPrice(plan.annualPrice)}/ano — ${guardianQuota}. ${plan.description}`;
    }
    const extra =
      plan.extraAthletePrice !== null
        ? `; atleta extra +${formatBrlPrice(plan.extraAthletePrice)}`
        : '';
    return `- **${plan.name}** (${plan.category}): ${formatBrlPrice(plan.monthlyPrice)}/mês ou ${formatBrlPrice(plan.annualPrice)}/ano — ${plan.athletesQuota} atleta(s), ${plan.coachesQuota} treinador(es)${extra}. ${plan.description}`;
  }).join('\n');
}
