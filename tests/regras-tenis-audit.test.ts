import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

test('Regras Tênis: Guia de Pontuação - Deuce, Tiebreak Duplas e Troca de Lados', () => {
  const guia = read('content/artigos/guia-completo-pontuacao-tenis.md');
  assert.ok(guia.includes('múltiplas vezes'), 'Deve indicar que deuce pode se repetir');
  assert.ok(guia.includes('quatro atletas se revezam'), 'Deve detalhar rotação do tiebreak em duplas');
  assert.ok(guia.includes('ao somar 12 pontos em 6-6'), 'Deve esclarecer contagem na troca de lados');
});

test('Regras Tênis: Formatos ITF - 8 formatos oficiais, No-Ad e Pro Set 8 com tie-break em 9/9', () => {
  const formatos = read('content/artigos/formatos-oficiais-itf-tenis.md');
  assert.equal(formatos.includes('terceiro deuce'), false, 'Não pode conter terceiro deuce');
  assert.ok(formatos.includes('8 formatos oficiais'), 'Deve declarar os 8 formatos oficiais');
  assert.ok(formatos.includes('Melhor de 5 com Match Tie-break'), 'Deve incluir Melhor de 5 com Match Tie-break');
  assert.ok(formatos.includes('Sets curtos 2/2 No-Ad com Match Tie-break'), 'Deve incluir Sets curtos 2/2');
  assert.ok(formatos.includes('9/9 ocorre tie-break até 7 pontos'), 'Pro Set 8 deve ter tie-break em 9/9');
  assert.ok(formatos.includes('sem disputa de vantagens'), 'Deve esclarecer o gatilho direto do No-Ad');
});
