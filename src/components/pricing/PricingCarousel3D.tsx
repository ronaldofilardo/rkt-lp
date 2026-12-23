'use client';

import { useEffect, useState } from 'react';
import { PRICING_PLANS } from '@/data/pricing-plans.data';
import type { BillingCycle } from '@/types/pricing.types';
import { PricingCard } from './PricingCard';
import { buildSlotStyle, resolveCircularOffset } from './pricing-carousel-geometry';

const AUTOPLAY_INTERVAL_MS = 2500;

interface PricingCarousel3DProps {
  cycle: BillingCycle;
}

export function PricingCarousel3D({ cycle }: PricingCarousel3DProps) {
  const defaultIndex = Math.max(
    0,
    PRICING_PLANS.findIndex((plan) => plan.highlighted),
  );
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const [isPaused, setIsPaused] = useState(false);
  const totalCount = PRICING_PLANS.length;

  useEffect(() => {
    if (isPaused || typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const timerId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % totalCount);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timerId);
  }, [isPaused, totalCount]);

  const movePrev = () => setActiveIndex((current) => (current - 1 + totalCount) % totalCount);
  const moveNext = () => setActiveIndex((current) => (current + 1) % totalCount);

  return (
    <div
      className="space-y-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="pricing-carousel-stage relative mx-auto h-[390px] w-full overflow-hidden sm:h-[420px]">
        {PRICING_PLANS.map((plan, index) => {
          const offset = resolveCircularOffset(index, activeIndex, totalCount);
          const isFocused = offset === 0;
          return (
            <div
              key={plan.code}
              style={buildSlotStyle(offset)}
              className="pricing-carousel-slot absolute left-1/2 top-2 w-[78%] max-w-[290px] sm:w-[82%] sm:max-w-[320px]"
              aria-hidden={Math.abs(offset) > 2}
            >
              {isFocused ? null : (
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Focar plano ${plan.name}`}
                  className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-volt"
                />
              )}
              <div className={isFocused ? '' : 'pointer-events-none select-none'}>
                <PricingCard plan={plan} cycle={cycle} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={movePrev} aria-label="Plano anterior" className="rounded-full border border-telemetry-border/20 bg-telemetry-card px-3 py-1.5 text-sm text-telemetry-text-primary transition-colors hover:border-telemetry-volt/50 hover:text-telemetry-volt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-volt">←</button>
        {PRICING_PLANS.map((plan, index) => (
          <button key={plan.code} type="button" aria-pressed={index === activeIndex} onClick={() => setActiveIndex(index)} className={`rounded-full px-2.5 py-1 font-mono text-xs-extra uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue ${index === activeIndex ? 'bg-telemetry-volt text-black font-semibold' : 'border border-telemetry-border/15 bg-telemetry-card text-telemetry-text-muted hover:text-telemetry-text-primary'}`}>
            {plan.name}
          </button>
        ))}
        <button type="button" onClick={moveNext} aria-label="Próximo plano" className="rounded-full border border-telemetry-border/20 bg-telemetry-card px-3 py-1.5 text-sm text-telemetry-text-primary transition-colors hover:border-telemetry-volt/50 hover:text-telemetry-volt focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-volt">→</button>
      </div>
    </div>
  );
}
