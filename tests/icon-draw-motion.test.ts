import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

describe('Icon stroke-draw motion (Fatia 4)', () => {
  it('CheckIcon usa pathLength=1 e classe icon-draw-check', () => {
    const icons = read('src/components/share/ShareIcons.tsx');
    assert.match(icons, /className="icon-draw-check"/);
    assert.match(icons, /pathLength="1"/);
  });

  it('PillarIconWatch envolve o SVG em span ref compatível com useInViewOnce', () => {
    const watch = read('src/components/pillars/PillarIconWatch.tsx');
    assert.match(watch, /useInViewOnce<HTMLSpanElement>/);
    assert.match(watch, /icon-draw-watch/);
    assert.match(watch, /pathLength="1"/);
  });

  it('globals.css define stroke-draw-in com stroke-dashoffset: 0 em reduced-motion', () => {
    const css = read('src/app/globals.css');
    assert.match(css, /@keyframes stroke-draw-in/);
    assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*\.icon-draw-watch/);
    assert.match(css, /stroke-dashoffset:\s*0\s*!important/);
  });
});
