import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

describe('HeroActions & CTA unificado', () => {
  it('HeroActions renderiza par primário + secundário e seta direcional', () => {
    const actions = read('src/components/hero/HeroActions.tsx');
    assert.match(actions, /hero-cta-group/);
    assert.match(actions, /hero-cta-arrow/);
    assert.match(actions, /href="#como-funciona"/);
    assert.match(actions, /MagneticLink/);
  });

  it('Hero.tsx delega o CTA para HeroActions e compacta linhas superiores', () => {
    const hero = read('src/components/hero/Hero.tsx');
    assert.match(hero, /<HeroActions/);
    assert.match(hero, /md:grid-rows-\[auto_auto_auto_auto_1fr\]/);
    assert.match(hero, /pt-20 pb-16 sm:px-4 md:pt-24/);
  });

  it('globals.css unifica .hero-cta-button e cobre reduced-motion', () => {
    const css = read('src/app/globals.css');
    const ruleCount = (css.match(/^\.hero-cta-button \{/gm) ?? []).length;
    assert.equal(ruleCount, 1);
    assert.match(css, /@keyframes hero-cta-in/);
    assert.match(css, /@keyframes hero-cta-sheen/);
    assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*\.hero-cta-group/);
  });
});
