import { PRICING_ANSWER } from '@/data/section-answers.data';
import { PricingComparisonTable } from './PricingComparisonTable';
import { PricingInteractiveGrid } from './PricingInteractiveGrid';

export function PricingSection() {
  return (
    <section
      id="planos"
      aria-labelledby="planos-title"
      className="border-b border-telemetry-border/10 bg-telemetry-base px-3 py-12 sm:px-4 md:py-16 lg:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-container space-y-8">
        <header className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-telemetry-volt">
            Planos e preços
          </p>
          <h2
            id="planos-title"
            className="text-2xl font-bold text-telemetry-text-primary sm:text-3xl"
          >
            {PRICING_ANSWER.question}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-telemetry-text-muted sm:text-base">
            {PRICING_ANSWER.answer}
          </p>
        </header>

        <PricingInteractiveGrid />
        <PricingComparisonTable />

        <p className="font-mono text-xs text-telemetry-text-muted">
          * Fase de degustação com cota inicial de 5 partidas sem custos e sem cartão de crédito.
        </p>
      </div>
    </section>
  );
}
