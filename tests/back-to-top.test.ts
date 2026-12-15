import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

test('BackToTop: acessível, passivo e sem colisão com MobileStickyCTA', () => {
  const source = read('src/components/layout/BackToTop.tsx');
  assert.ok(source.includes('aria-label="Voltar ao topo"'));
  assert.ok(source.includes('{ passive: true }'));
  assert.ok(source.includes('bottom-24'));
  assert.ok(source.includes('md:bottom-6'));
});

test('BackToTop: respeita prefers-reduced-motion e montado na Home', () => {
  const source = read('src/components/layout/BackToTop.tsx');
  const home = read('src/app/page.tsx');
  const css = read('src/app/globals.css');
  assert.ok(source.includes('(prefers-reduced-motion: reduce)'));
  assert.ok(home.includes('<BackToTop />'));
  assert.ok(css.includes('.back-to-top'));
});
