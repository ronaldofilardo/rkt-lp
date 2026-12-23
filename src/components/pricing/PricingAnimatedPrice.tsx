'use client';

import { useEffect, useRef, useState } from 'react';
import type { BillingCycle } from '@/types/pricing.types';

interface PricingAnimatedPriceProps {
  formattedPrice: string;
  billingCycle: BillingCycle;
  periodLabel: string;
}

/**
 * Exibe o preço do plano com crossfade/slide vertical apenas após a primeira
 * troca de ciclo (mensal/anual), evitando flash opacity:0 no carregamento SSR.
 */
export function PricingAnimatedPrice({
  formattedPrice,
  billingCycle,
  periodLabel,
}: PricingAnimatedPriceProps) {
  const initialCycleRef = useRef<BillingCycle>(billingCycle);
  const [hasSwitched, setHasSwitched] = useState(false);

  useEffect(() => {
    if (billingCycle !== initialCycleRef.current) {
      setHasSwitched(true);
    }
  }, [billingCycle]);

  const swapClass = hasSwitched ? 'price-swap-enter inline-block' : 'inline-block';

  return (
    <p className="flex items-baseline gap-1.5 whitespace-nowrap">
      <span
        key={billingCycle}
        className={`text-3xl font-extrabold tracking-tight text-telemetry-text-primary ${swapClass}`}
      >
        {formattedPrice}
      </span>
      <span className="text-sm text-telemetry-text-muted">{periodLabel}</span>
    </p>
  );
}
