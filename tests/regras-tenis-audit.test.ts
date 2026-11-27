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

test('Regras Tênis: Formatos ITF - Remoção de terceiro deuce e Pro Set 8-7/9-8', () => {
  const formatos = read('content/artigos/formatos-oficiais-itf-tenis.md');
  assert.equal(formatos.includes('terceiro deuce'), false, 'Não pode conter terceiro deuce');
  assert.ok(formatos.includes('8-7 ou 9-8'), 'Deve manter os placares oficiais 8-7 e 9-8 de Pro Set');
  assert.ok(formatos.includes('sem disputa de vantagens'), 'Deve esclarecer o gatilho direto do No-Ad');
});
