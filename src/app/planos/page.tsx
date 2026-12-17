import type { Metadata } from 'next';
import { ContentShell } from '@/components/content/ContentShell';
import { JsonLd } from '@/components/content/JsonLd';
import { PricingComparisonTable } from '@/components/pricing/PricingComparisonTable';
import { PricingInteractiveGrid } from '@/components/pricing/PricingInteractiveGrid';
import { PRICING_PAGE } from '@/data/content/pricing.data';
import { PRICING_ANSWER } from '@/data/section-answers.data';
import { buildPageMetadata } from '@/lib/page-metadata';
import { buildBreadcrumbListSchema } from '@/lib/seo-schema';

export const metadata: Metadata = buildPageMetadata(PRICING_PAGE);

export default function PlanosPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbListSchema(PRICING_PAGE.path)} />
      <ContentShell path={PRICING_PAGE.path}>
        <section
          aria-labelledby="planos-page-title"
          className="mx-auto max-w-container space-y-8 px-3 py-10 sm:px-4 md:py-14 lg:px-6"
        >
          <header className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-telemetry-volt">
              Planos e preços
            </p>
            <h1
              id="planos-page-title"
              className="text-3xl font-extrabold tracking-tight text-telemetry-text-primary sm:text-4xl"
            >
              {PRICING_ANSWER.question}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-telemetry-text-muted sm:text-base">
              {PRICING_ANSWER.answer}
            </p>
          </header>

          <PricingInteractiveGrid />
          <PricingComparisonTable />

          <p className="font-mono text-xs text-telemetry-text-muted">
            * Fase de degustação com cota inicial de 5 partidas sem custos e sem cartão de crédito.
          </p>
        </section>
      </ContentShell>
    </>
  );
}
