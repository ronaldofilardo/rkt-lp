import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

describe('PricingAnimatedPrice motion (Fatia 3)', () => {
  it('não faz count-up numérico nem anima no primeiro mount SSR', () => {
    const comp = read('src/components/pricing/PricingAnimatedPrice.tsx');
    assert.match(comp, /initialCycleRef/);
    assert.match(comp, /hasSwitched/);
    assert.match(comp, /price-swap-enter/);
    assert.doesNotMatch(comp, /setInterval/);
    assert.doesNotMatch(comp, /requestAnimationFrame/);
  });

  it('PricingCard delega o preço para PricingAnimatedPrice', () => {
    const card = read('src/components/pricing/PricingCard.tsx');
    assert.match(card, /<PricingAnimatedPrice/);
  });

  it('globals.css define price-swap-enter com fallback prefers-reduced-motion', () => {
    const css = read('src/app/globals.css');
    assert.match(css, /@keyframes price-swap-enter/);
    assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*\.price-swap-enter/);
  });
});
