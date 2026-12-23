import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

describe('PricingCarousel3D', () => {
  it('aplica perspectiva 3D, rotateY, autoplay e controles acessíveis', () => {
    const src = read('src/components/pricing/PricingCarousel3D.tsx');
    const geometry = read('src/components/pricing/pricing-carousel-geometry.ts');
    assert.match(src, /pricing-carousel-stage/);
    assert.match(geometry, /rotateY/);
    assert.match(src, /AUTOPLAY_INTERVAL_MS/);
    assert.match(src, /prefers-reduced-motion:\s*reduce/);
    assert.match(src, /aria-label="Plano anterior"/);
    assert.match(src, /aria-label="Próximo plano"/);
    assert.doesNotMatch(src, /transition-all/);
  });

  it('PricingInteractiveGrid alterna entre Palco 3D e Ver todos', () => {
    const grid = read('src/components/pricing/PricingInteractiveGrid.tsx');
    assert.match(grid, /<PricingCarousel3D cycle=\{cycle\} \/>/);
    assert.match(grid, /Palco 3D/);
    assert.match(grid, /Ver todos/);
  });

  it('globals.css define perspective e respeita prefers-reduced-motion', () => {
    const css = read('src/app/globals.css');
    assert.match(css, /perspective:\s*1200px/);
    assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*\.pricing-carousel-slot/);
  });
});
