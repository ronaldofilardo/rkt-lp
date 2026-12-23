'use client';

import { useState } from 'react';
import { PRICING_PLANS } from '@/data/pricing-plans.data';
import type { BillingCycle } from '@/types/pricing.types';
import { PricingBillingToggle } from './PricingBillingToggle';
import { PricingCard } from './PricingCard';
import { PricingCarousel3D } from './PricingCarousel3D';

type ViewMode = 'carousel' | 'grid';

export function PricingInteractiveGrid() {
  const [cycle, setCycle] = useState<BillingCycle>('mensal');
  const [viewMode, setViewMode] = useState<ViewMode>('carousel');

  const modeButtonBase =
    'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Modo de exibição dos planos"
          className="inline-flex items-center gap-1 rounded-full border border-telemetry-border/15 bg-telemetry-card p-1"
        >
          <button
            type="button"
            aria-pressed={viewMode === 'carousel'}
            onClick={() => setViewMode('carousel')}
            className={`${modeButtonBase} ${
              viewMode === 'carousel'
                ? 'bg-telemetry-volt text-black'
                : 'text-telemetry-text-muted hover:text-telemetry-text-primary'
            }`}
          >
            Palco 3D
          </button>
          <button
            type="button"
            aria-pressed={viewMode === 'grid'}
            onClick={() => setViewMode('grid')}
            className={`${modeButtonBase} ${
              viewMode === 'grid'
                ? 'bg-telemetry-volt text-black'
                : 'text-telemetry-text-muted hover:text-telemetry-text-primary'
            }`}
          >
            Ver todos
          </button>
        </div>

        <PricingBillingToggle cycle={cycle} onChange={setCycle} />
      </div>

      {viewMode === 'carousel' ? (
        <PricingCarousel3D cycle={cycle} />
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {PRICING_PLANS.map((plan, index) => (
            <div
              key={plan.code}
              className={index < 3 ? 'md:col-span-3 lg:col-span-2' : 'md:col-span-3 lg:col-span-3'}
            >
              <PricingCard plan={plan} cycle={cycle} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
