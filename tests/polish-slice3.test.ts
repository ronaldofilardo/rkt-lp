import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getArticleBySlug } from '../src/lib/articles.ts';
import { getAllKnowledgeDocs, getKnowledgeDocBySlug } from '../src/lib/knowledge.ts';

const root = join(import.meta.dirname, '..');
const read = (p: string) => readFileSync(join(root, p), 'utf8');

test('Fatia 3: validação de slug bloqueia path traversal em artigos e conhecimento', () => {
  assert.equal(getArticleBySlug('../package'), null);
  assert.equal(getKnowledgeDocBySlug('../package'), null);
  assert.equal(getArticleBySlug('a/b'), null);
  assert.equal(getKnowledgeDocBySlug('a\\b'), null);
});

test('Fatia 3: conhecimento expõe publishedAt e passa publishedTime nos metadados', () => {
  const docs = getAllKnowledgeDocs();
  assert.ok(docs.length > 0);
  assert.ok(docs[0]?.publishedAt instanceof Date);
  const page = read('src/app/conhecimento/[slug]/page.tsx');
  assert.ok(page.includes('publishedTime: doc.publishedAt.toISOString()'));
});

test('Fatia 3: ThemeToggle expõe aria-pressed e label dinâmico', () => {
  const toggle = read('src/components/telemetry-ui/ThemeToggle.tsx');
  assert.ok(toggle.includes('aria-pressed={isDark}'));
  assert.ok(toggle.includes('Alternar para tema claro'));
  assert.ok(toggle.includes('Alternar para tema escuro'));
});
