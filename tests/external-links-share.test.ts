import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

test('Entrar e Criar conta abrem em nova aba com rel seguro', () => {
  const header = read('src/components/layout/Header.tsx');
  const finalCta = read('src/components/cta/FinalCTA.tsx');
  const stickyCta = read('src/components/cta/MobileStickyCTA.tsx');
  const contentShell = read('src/components/content/ContentShell.tsx');
  const audienceTable = read('src/components/audience/AudienceTable.tsx');
  const audienceTabs = read('src/components/audience/AudienceTabs.tsx');

  assert.equal((header.match(/target="_blank"/g) ?? []).length, 2);
  assert.equal((header.match(/rel="noopener noreferrer"/g) ?? []).length, 2);
  assert.equal((finalCta.match(/target="_blank"/g) ?? []).length, 2);
  assert.ok(stickyCta.includes('target="_blank"'));
  assert.ok(contentShell.includes('target="_blank"'));
  assert.ok(audienceTable.includes('target="_blank"'));
  assert.ok(audienceTable.includes('rel="noopener noreferrer"'));
  assert.ok(audienceTabs.includes('target="_blank"'));
  assert.ok(audienceTabs.includes('rel="noopener noreferrer"'));
});

test('ShareBlock e CopyButton usam signup oficial e removem input de URL', () => {
  const share = read('src/components/share/ShareBlock.tsx');
  const copy = read('src/components/share/CopyButton.tsx');

  assert.ok(share.includes("https://sistema.rkt-app.com/signup"));
  assert.ok(copy.includes("https://sistema.rkt-app.com/signup"));
  assert.ok(!share.includes('ref=compartilhar'));
  assert.ok(!copy.includes('ref=compartilhar'));
  assert.ok(!share.includes('<input'));
});
