'use client';

import type { BillingCycle } from '@/types/pricing.types';
import { useSlidingPill } from '@/hooks/useSlidingPill';

interface Props {
  cycle: BillingCycle;
  onChange: (cycle: BillingCycle) => void;
}

const CYCLE_BTN =
  'relative z-10 rounded-full px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue';

export function PricingBillingToggle({ cycle, onChange }: Props) {
  const activeIndex = cycle === 'mensal' ? 0 : 1;
  const { containerRef, registerButton, pillState } = useSlidingPill(activeIndex, 4);

  const mensalActive = cycle === 'mensal';
  const anualActive = cycle === 'anual';

  return (
    <div
      ref={containerRef}
      role="group"
      aria-label="Ciclo de cobrança"
      className="relative inline-flex items-center gap-1 rounded-full border border-telemetry-border/15 bg-telemetry-card p-1"
    >
      <span
        aria-hidden="true"
        className="sliding-pill pointer-events-none absolute inset-1 rounded-full bg-telemetry-blue"
        style={{
          clipPath: pillState.clipPath,
          opacity: pillState.ready ? 1 : 0,
        }}
      />
      <button
        ref={registerButton(0)}
        type="button"
        aria-pressed={mensalActive}
        onClick={() => onChange('mensal')}
        className={`${CYCLE_BTN} ${
          mensalActive
            ? pillState.ready
              ? 'text-white'
              : 'bg-telemetry-blue text-white'
            : 'text-telemetry-text-muted hover:text-telemetry-text-primary'
        }`}
      >
        Mensal
      </button>
      <button
        ref={registerButton(1)}
        type="button"
        aria-pressed={anualActive}
        onClick={() => onChange('anual')}
        className={`${CYCLE_BTN} inline-flex items-center gap-2 ${
          anualActive
            ? pillState.ready
              ? 'text-white'
              : 'bg-telemetry-blue text-white'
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
