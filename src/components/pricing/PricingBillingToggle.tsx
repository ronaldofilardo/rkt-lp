'use client';

import type { BillingCycle } from '@/types/pricing.types';

interface Props {
  cycle: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
}

const BASE_BTN =
  'rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue';

export function PricingBillingToggle({ cycle, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label="Ciclo de cobrança"
      className="inline-flex items-center gap-1 rounded-full border border-telemetry-border/15 bg-telemetry-card p-1"
    >
      <button
        type="button"
        aria-pressed={cycle === 'mensal'}
        onClick={() => onChange('mensal')}
        className={`${BASE_BTN} ${
          cycle === 'mensal'
            ? 'bg-telemetry-blue text-white'
            : 'text-telemetry-text-muted hover:text-telemetry-text-primary'
        }`}
      >
        Mensal
      </button>
      <button
        type="button"
        aria-pressed={cycle === 'anual'}
        onClick={() => onChange('anual')}
        className={`${BASE_BTN} inline-flex items-center gap-2 ${
          cycle === 'anual'
            ? 'bg-telemetry-blue text-white'
            : 'text-telemetry-text-muted hover:text-telemetry-text-primary'
        }`}
      >
        <span>Anual</span>
        <span className="rounded-full bg-telemetry-volt/15 px-2 py-0.5 font-mono text-xs-extra font-semibold uppercase tracking-wide text-telemetry-volt">
          ~17% off
        </span>
      </button>
    </div>
  );
}
