import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (rel: string) => readFileSync(resolve(process.cwd(), rel), 'utf8');

describe('AudienceFolderGrid & imagem de fundo', () => {
  it('imagem de fundo existe em public/images', () => {
    assert.equal(existsSync(resolve(process.cwd(), 'public/images/audience-court-bg.webp')), true);
  });

  it('TargetAudience renderiza imagem de fundo com scrim e AudienceFolderGrid', () => {
    const src = read('src/components/audience/TargetAudience.tsx');
    assert.match(src, /audience-court-bg\.webp/);
    assert.match(src, /<AudienceFolderGrid \/>/);
    assert.match(src, /bg-gradient-to-b/);
  });

  it('AudienceFolderGrid aplica transparência fora de foco e destaque no foco', () => {
    const grid = read('src/components/audience/AudienceFolderGrid.tsx');
    const css = read('src/app/globals.css');
    assert.match(grid, /audience-folder-card/);
    assert.match(grid, /bg-telemetry-base\/30/);
    assert.match(grid, /bg-telemetry-card\/90/);
    assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*\.audience-folder-card/);
  });
});
