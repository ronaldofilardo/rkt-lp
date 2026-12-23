import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

describe('Sliding pill & TabIndicator motion (Fatia 2)', () => {
  it('TabIndicator usa --rkt-ease-bounce e transform', () => {
    const indicator = read('src/components/telemetry-demo/TabIndicator.tsx');
    assert.match(indicator, /--rkt-ease-bounce/);
    assert.match(indicator, /transform:\s*`translateX/);
  });

  it('useSlidingPill anima via clip-path round 9999px sem width/left', () => {
    const hook = read('src/hooks/useSlidingPill.ts');
    assert.match(hook, /inset\(0 \$\{rightOffset\}px 0 \$\{leftOffset\}px round 9999px\)/);
    assert.doesNotMatch(hook, /transition-\[width\]/);
    assert.doesNotMatch(hook, /transition-\[left\]/);
    assert.doesNotMatch(hook, /transition-all/);
  });

  it('PricingBillingToggle e AudienceTabList usam useSlidingPill sem transition-all', () => {
    const billing = read('src/components/pricing/PricingBillingToggle.tsx');
    const audienceList = read('src/components/audience/AudienceTabList.tsx');
    assert.match(billing, /useSlidingPill/);
    assert.match(audienceList, /useSlidingPill/);
    assert.match(audienceList, /relative inline-flex/);
    assert.doesNotMatch(billing, /transition-all/);
    assert.doesNotMatch(audienceList, /transition-all/);
  });
});
