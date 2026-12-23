import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

describe('ShareToast motion (Fatia 1)', () => {
  it('ShareToast é visual (aria-hidden) e não duplica aria-live', () => {
    const toast = read('src/components/share/ShareToast.tsx');
    const block = read('src/components/share/ShareBlock.tsx');
    assert.match(toast, /aria-hidden="true"/);
    assert.doesNotMatch(toast, /aria-live=/);
    const liveMatches = block.match(/aria-live=/g) ?? [];
    assert.equal(liveMatches.length, 1);
  });

  it('ShareBlock gerencia auto-hide com ref e cleanup no unmount', () => {
    const block = read('src/components/share/ShareBlock.tsx');
    assert.match(block, /<ShareToast message=\{status\} visible=\{toastVisible\} \/>/);
    assert.match(block, /timerRef\.current/);
    assert.match(block, /clearTimeout\(timerRef\.current\)/);
  });

  it('globals.css define share-toast-in e neutraliza em prefers-reduced-motion', () => {
    const css = read('src/app/globals.css');
    assert.match(css, /@keyframes share-toast-in/);
    assert.match(css, /\.share-toast-visible/);
    assert.match(css, /--rkt-ease-bounce/);
    assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*\.share-toast-visible/);
  });
});
