import { PRICING_PLANS } from '@/data/pricing-plans.data';
import { formatBrlPrice, formatPlanQuotaCell, isGuardianPlan } from '@/lib/pricing';

const TH =
  'border-b border-telemetry-border/10 px-3 py-3 text-left font-mono text-sm-extra uppercase tracking-widest text-telemetry-volt';
const TD = 'border-b border-telemetry-border/10 px-3 py-3 text-sm text-telemetry-text-muted whitespace-nowrap';

export function PricingComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-telemetry-border/10 bg-telemetry-card p-4 sm:p-5">
      <table className="w-full min-w-[42rem] border-collapse">
        <caption className="pb-3 text-left font-mono text-xs uppercase tracking-widest text-telemetry-text-muted">
          Comparativo técnico de planos, cotas e valores
        </caption>
        <thead>
          <tr>
            <th scope="col" className={TH}>Plano</th>
            <th scope="col" className={TH}>Perfil</th>
            <th scope="col" className={TH}>Mensal</th>
            <th scope="col" className={TH}>Anual</th>
            <th scope="col" className={TH}>Atletas / Dependentes</th>
            <th scope="col" className={TH}>Treinadores</th>
            <th scope="col" className={TH}>Atleta extra</th>
          </tr>
        </thead>
        <tbody>
          {PRICING_PLANS.map((plan) => (
            <tr key={plan.code} className="transition-colors hover:bg-telemetry-border/5">
              <th scope="row" className="border-b border-telemetry-border/10 px-3 py-3 text-left text-sm font-semibold text-telemetry-text-primary whitespace-nowrap">
                {plan.name}
              </th>
              <td className={TD}>{plan.category}</td>
              <td className={TD}>{formatBrlPrice(plan.monthlyPrice)}</td>
              <td className={TD}>{formatBrlPrice(plan.annualPrice)}</td>
              <td className={TD}>{formatPlanQuotaCell(plan)}</td>
              <td className={TD}>{isGuardianPlan(plan) ? '—' : plan.coachesQuota}</td>
              <td className={TD}>
                {plan.extraAthletePrice !== null ? `+${formatBrlPrice(plan.extraAthletePrice)}` : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
