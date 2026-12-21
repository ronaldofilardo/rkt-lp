import { formatBrlPrice, isGuardianPlan } from '@/lib/pricing';
import type { PricingPlan } from '@/types/pricing.types';

interface Props {
  plan: PricingPlan;
}

export function PricingCardQuotas({ plan }: Props) {
  if (isGuardianPlan(plan) && plan.athletesQuota === 0) {
    return (
      <ul className="flex-1 space-y-1.5 text-sm text-telemetry-text-muted">
        <li>Partidas ilimitadas criadas pelo responsável</li>
        <li>Sem contas independentes de dependentes</li>
      </ul>
    );
  }

  if (isGuardianPlan(plan)) {
    return (
      <ul className="flex-1 space-y-1.5 text-sm text-telemetry-text-muted">
        <li>
          Cota dependentes:{' '}
          <strong className="text-telemetry-text-primary">{plan.athletesQuota}</strong>
        </li>
        <li>Contas independentes com acesso Atleta Pro</li>
      </ul>
    );
  }

  return (
    <ul className="flex-1 space-y-1.5 text-sm text-telemetry-text-muted">
      <li>
        Cota atletas: <strong className="text-telemetry-text-primary">{plan.athletesQuota}</strong>
      </li>
      <li>
        Cota treinadores:{' '}
        <strong className="text-telemetry-text-primary">{plan.coachesQuota}</strong>
      </li>
      {plan.extraAthletePrice !== null ? (
        <li>
          Atleta extra:{' '}
          <strong className="text-telemetry-text-primary">
            +{formatBrlPrice(plan.extraAthletePrice)}
          </strong>
        </li>
      ) : null}
    </ul>
  );
}
