import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

describe('HeroVideoBackground & transparência no Hero', () => {
  it('vídeo existe em public/videos/hero-court.mp4', () => {
    assert.equal(existsSync(resolve(process.cwd(), 'public/videos/hero-court.mp4')), true);
  });

  it('HeroVideoBackground usa muted, playsInline, loop e respeita reduced-motion', () => {
    const src = read('src/components/hero/HeroVideoBackground.tsx');
    assert.match(src, /hero-court\.mp4/);
    assert.match(src, /muted/);
    assert.match(src, /playsInline/);
    assert.match(src, /loop/);
    assert.match(src, /prefers-reduced-motion:\s*reduce/);
    assert.match(src, /blur-\[3px\]/);
  });

  it('Hero e MatchReplay aplicam transparência com backdrop-blur', () => {
    const hero = read('src/components/hero/Hero.tsx');
    const replay = read('src/components/telemetry-demo/MatchReplay.tsx');
    assert.match(hero, /<HeroVideoBackground \/>/);
    assert.match(hero, /bg-telemetry-card\/35 backdrop-blur-md/);
    assert.match(replay, /bg-telemetry-card\/35 backdrop-blur-md/);
  });
});
