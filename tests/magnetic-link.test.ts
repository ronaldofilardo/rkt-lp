import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

test('MagneticLink: usa rAF e translate3d sem useState', () => {
  const source = read('src/components/telemetry-ui/MagneticLink.tsx');
  assert.ok(source.includes("'use client'"));
  assert.ok(source.includes('requestAnimationFrame'));
  assert.ok(source.includes('translate3d('));
  assert.ok(!source.includes('useState'));
});

test('MagneticLink: respeita pointer: fine e prefers-reduced-motion', () => {
  const source = read('src/components/telemetry-ui/MagneticLink.tsx');
  const css = read('src/app/globals.css');
  assert.ok(source.includes('(pointer: fine)'));
  assert.ok(source.includes('(prefers-reduced-motion: reduce)'));
  assert.ok(css.includes('.magnetic-wrap'));
});

test('MagneticLink: envolve CTAs principais em Hero e FinalCTA', () => {
  const heroActions = read('src/components/hero/HeroActions.tsx');
  const finalCta = read('src/components/cta/FinalCTA.tsx');
  assert.ok(heroActions.includes('<MagneticLink>'));
  assert.ok(finalCta.includes('<MagneticLink>'));
});
