import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const readDirTexts = (dir: string) =>
  readdirSync(join(root, dir))
    .filter((f) => f.endsWith('.md') && f !== 'README.md')
    .map((f) => readFileSync(join(root, dir, f), 'utf8'))
    .join('\n');

test('Conteúdo ao leitor: sem jargão AEO/GEO, nomes de arquivo de código, LaTeX bruto ou typos', () => {
  const all = `${readDirTexts('content/artigos')}\n${readDirTexts('content/conhecimento')}`;
  assert.equal(all.includes('Resposta Direta (AEO'), false);
  assert.equal(all.includes('Módulo atômico:'), false);
  assert.equal(all.includes('rally.ts'), false);
  assert.equal(all.includes('engine.ts'), false);
  assert.equal(all.includes('QueuedAction'), false);
  assert.equal(all.includes('$$'), false);
  assert.equal(all.includes('\\frac'), false);
  assert.equal(all.includes('Profissal'), false);
  assert.equal(all.includes('cai branquada'), false);
  assert.equal(all.toLowerCase().includes('beach tennis'), false);
});

test('Formatos oficiais: todos os 8 formatos presentes no guia e módulo de regras', () => {
  const guia = readFileSync(join(root, 'content/artigos/guia-completo-pontuacao-tenis.md'), 'utf8');
  const mod2 = readFileSync(join(root, 'content/conhecimento/2-motor-de-regras-e-formatos-itf.md'), 'utf8');
  assert.ok(guia.includes('Melhor de 5 com Match Tie-break'));
  assert.ok(guia.includes('Cada set começa em 2/2, vai até 6 games com tie-break em 6/6'));
  assert.ok(mod2.includes('8 formatos oficiais'));
  assert.ok(mod2.includes('em 9/9 ocorre tie-break até 7 pontos'));
});
