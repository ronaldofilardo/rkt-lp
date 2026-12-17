'use client';

import { useState } from 'react';
import { PRICING_PLANS } from '@/data/pricing-plans.data';
import type { BillingCycle } from '@/types/pricing.types';
import { PricingBillingToggle } from './PricingBillingToggle';
import { PricingCard } from './PricingCard';

export function PricingInteractiveGrid() {
  const [cycle, setCycle] = useState<BillingCycle>('mensal');

  return (
    <div className="space-y-6">
      <div className="flex justify-start md:justify-end">
        <PricingBillingToggle cycle={cycle} onChange={setCycle} />
      </div>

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
    </div>
  );
}
