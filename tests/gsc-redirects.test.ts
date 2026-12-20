import { test } from 'node:test';
import assert from 'node:assert/strict';
import nextConfig from '../next.config.mjs';

test('Redirects: /sobre/ronaldo aponta permanentemente para /sobre/equipe', async () => {
  const redirects = await nextConfig.redirects();
  assert.deepEqual(
    redirects.find((r) => r.source === '/sobre/ronaldo'),
    { source: '/sobre/ronaldo', destination: '/sobre/equipe', permanent: true },
  );
});

test('Redirects: /termos/responsavel aponta permanentemente para /privacidade', async () => {
  const redirects = await nextConfig.redirects();
  assert.deepEqual(
    redirects.find((r) => r.source === '/termos/responsavel'),
    { source: '/termos/responsavel', destination: '/privacidade', permanent: true },
  );
});

test('Redirects: /login aponta permanentemente para sistema.rkt-app.com/login', async () => {
  const redirects = await nextConfig.redirects();
  assert.deepEqual(
    redirects.find((r) => r.source === '/login'),
    { source: '/login', destination: 'https://sistema.rkt-app.com/login', permanent: true },
  );
});
