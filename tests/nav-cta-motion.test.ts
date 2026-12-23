import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

test('FAQ está configurado em pilha vertical de cards transparentes', () => {
  const src = read('src/components/faq/FAQ.tsx');
  assert.ok(src.includes('flex-col') && src.includes('lg:-space-y-3'), 'deve empilhar os cards verticalmente');
  assert.ok(!src.includes('Perguntas frequentes'), 'não deve repetir subtítulo abaixo de Dúvidas frequentes');
});

test('FinalCTA alinha elementos sem deslocamento órfão', () => {
  const src = read('src/components/cta/FinalCTA.tsx');
  assert.ok(src.includes('max-w-2xl space-y-4'));
  assert.ok(!src.includes('mx-auto mt-3 max-w-xl text-3xl'));
});

test('Header e HeaderNav possuem suporte a scroll reativo e pílula de navegação', () => {
  const header = read('src/components/layout/Header.tsx');
  assert.ok(header.includes('window.scrollY > 40'));
  assert.ok(header.includes('scrolled'));

  const nav = read('src/components/layout/HeaderNav.tsx');
  assert.ok(nav.includes('nav-active'));
  assert.ok(nav.includes('aria-current'));
});

test('Navegação não aponta para a seção Telemetria removida da home', () => {
  const config = read('src/config/site.config.ts');
  const footer = read('src/components/footer/Footer.tsx');
  const page = read('src/app/page.tsx');

  assert.ok(!config.includes("{ label: 'Telemetria', href: '#telemetria' }"));
  assert.ok(!footer.includes('/#telemetria'));
  assert.ok(!footer.includes('Painel de Telemetria'));
  assert.ok(!page.includes('TelemetryDemo'));
});

test('MobileStickyCTA possui animação com overshoot bounce', () => {
  const cta = read('src/components/cta/MobileStickyCTA.tsx');
  assert.ok(cta.includes('cubic-bezier(0.34,1.4,0.64,1)'));
});

test('globals.css possui animações da Fase 7 (volt shimmer e gradient)', () => {
  const css = read('src/app/globals.css');
  assert.ok(css.includes('btn-volt-shimmer'));
  assert.ok(css.includes('cta-gradient'));
  assert.ok(css.includes('will-change: background-position'));
});
