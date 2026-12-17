import { buildPlanSignupUrl, formatBrlPrice, getPlanDisplayPrice } from '@/lib/pricing';
import type { BillingCycle, PricingPlan } from '@/types/pricing.types';

interface Props {
  plan: PricingPlan;
  cycle: BillingCycle;
}

export function PricingCard({ plan, cycle }: Props) {
  const altCycle: BillingCycle = cycle === 'mensal' ? 'anual' : 'mensal';
  const price = getPlanDisplayPrice(plan, cycle);
  const signupUrl = buildPlanSignupUrl(plan, cycle);
  const altSignupUrl = buildPlanSignupUrl(plan, altCycle);
  const cardBorder = plan.highlighted
    ? 'border-telemetry-volt/40 shadow-telemetry-volt'
    : 'border-telemetry-border/10';
  const ctaClass = plan.highlighted
    ? 'bg-telemetry-blue text-white hover:bg-telemetry-blue-light'
    : 'border border-telemetry-border/20 text-telemetry-text-primary hover:border-telemetry-volt/40 hover:text-telemetry-volt';

  return (
    <article
      aria-label={`Plano ${plan.name}`}
      className={`flex h-full flex-col gap-4 rounded-2xl border bg-telemetry-card p-5 sm:p-6 ${cardBorder}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-telemetry-text-primary">{plan.name}</h3>
          <p className="font-mono text-xs-extra uppercase tracking-widest text-telemetry-text-muted">
            {plan.category}
          </p>
        </div>
        {plan.highlighted ? (
          <span className="rounded-full border border-telemetry-volt/30 bg-telemetry-volt/10 px-2.5 py-0.5 font-mono text-xs-extra uppercase tracking-wide text-telemetry-volt">
            Mais popular
          </span>
        ) : null}
      </div>

      <div className="space-y-1">
        <p className="flex items-baseline gap-1.5 whitespace-nowrap">
          <span className="text-3xl font-extrabold tracking-tight text-telemetry-text-primary">
            {price.formatted}
          </span>
          <span className="text-sm text-telemetry-text-muted">{price.periodLabel}</span>
        </p>
        <p className="font-mono text-xs text-telemetry-text-muted">
          <a
            href={altSignupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-2 transition-colors hover:text-telemetry-volt hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue"
          >
            ({price.referenceFormatted} {price.referenceLabel})
          </a>
        </p>
      </div>

      <p className="border-b border-telemetry-border/10 pb-4 text-sm leading-relaxed text-telemetry-text-muted">
        {plan.description}
      </p>

      <ul className="flex-1 space-y-1.5 text-sm text-telemetry-text-muted">
        <li>
          Cota atletas: <strong className="text-telemetry-text-primary">{plan.athletesQuota}</strong>
        </li>
        <li>
          Cota treinadores: <strong className="text-telemetry-text-primary">{plan.coachesQuota}</strong>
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

      <div className="mt-auto space-y-2">
        <a
          href={signupUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Experimentar plano ${plan.name} agora`}
          className={`block rounded-full px-4 py-2.5 text-center text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue ${ctaClass}`}
        >
          Experimentar agora
        </a>
        <p className="text-center font-mono text-xs-extra text-telemetry-text-muted">
          5 partidas sem custos · Sem cartão
        </p>
      </div>
    </article>
  );
}
