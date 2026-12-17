import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  MINOR_PROTECTION_PROOFS,
  MINOR_PROTECTION_SECTION,
} from '../src/data/minor-protection.data.ts';

const root = join(import.meta.dirname, '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

test('Proteção de menores: seção expõe 4 provas concretas e cita Lei nº 15.211/2025', () => {
  assert.equal(MINOR_PROTECTION_PROOFS.length, 4);
  assert.ok(MINOR_PROTECTION_SECTION.eyebrow.includes('15.211/2025'));
  assert.ok(MINOR_PROTECTION_SECTION.subtitle.includes('15.211/2025'));
});

test('HomePage monta MinorProtectionSection entre TargetAudience e PricingSection', () => {
  const page = read('src/app/page.tsx');
  const audiencePos = page.indexOf('<TargetAudience />');
  const minorPos = page.indexOf('<MinorProtectionSection />');
  const pricingPos = page.indexOf('<PricingSection />');
  assert.ok(audiencePos !== -1 && minorPos !== -1 && pricingPos !== -1);
  assert.ok(audiencePos < minorPos && minorPos < pricingPos);
});

test('Hero contém selo linkando para #protecao-menores com ECA Digital', () => {
  const hero = read('src/components/hero/Hero.tsx');
  assert.ok(hero.includes('href="#protecao-menores"'));
  assert.ok(hero.includes('ECA Digital'));
});

test('Conteúdos de governança usam ECA Digital (Lei nº 15.211/2025) sem nome incorreto', () => {
  const article = read('content/artigos/governanca-lgpd-protecao-dados-atletas-menores-tenis.md');
  const knowledge = read('content/conhecimento/6-governanca-de-perfis-e-clubes.md');
  assert.ok(article.includes('ECA Digital (Lei nº 15.211/2025)'));
  assert.ok(knowledge.includes('ECA Digital (Lei nº 15.211/2025)'));
  assert.ok(!article.includes('Estatuto da Criança e do Adolescente (ECA Digital)'));
  assert.ok(!knowledge.includes('Estatuto da Criança e do Adolescente (ECA Digital)'));
});
