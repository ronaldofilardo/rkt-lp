import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

test('CardSpotlight: usa rAF e variáveis CSS locais sem useState', () => {
  const source = read('src/components/telemetry-ui/CardSpotlight.tsx');
  assert.ok(source.includes("'use client'"));
  assert.ok(source.includes('requestAnimationFrame'));
  assert.ok(source.includes('--spot-x'));
  assert.ok(source.includes('--spot-y'));
  assert.ok(!source.includes('useState'));
});

test('CardSpotlight: integrado em PillarCard com fallback reduced-motion', () => {
  const pillarCard = read('src/components/pillars/PillarCard.tsx');
  const css = read('src/app/globals.css');
  assert.ok(pillarCard.includes('<CardSpotlight>'));
  assert.ok(css.includes('.card-spotlight::after'));
  assert.ok(css.includes('(hover: hover) and (pointer: fine)'));
});
