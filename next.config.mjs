import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const appBaseUrl = (process.env.NEXT_PUBLIC_APP_URL || 'https://sistema.rkt-app.com').replace(/\/+$/, '');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  outputFileTracingRoot: __dirname,
  /**
   * Redirects permanentes de rotas legadas e blindagem preventiva das áreas autenticadas
   * (futuro sistema.rkt-app.com): nada sob /app/ e /admin/ deve ser indexado nem rastreado.
   */
  redirects: async () => [
    {
      source: '/sobre/ronaldo',
      destination: '/sobre/equipe',
      permanent: true,
    },
    {
      source: '/termos/responsavel',
      destination: '/privacidade',
      permanent: true,
    },
    {
      source: '/login',
      destination: `${appBaseUrl}/login`,
      permanent: true,
    },
  ],
  headers: async () => [
    {
      source: '/app/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    },
    {
      source: '/admin/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    },
  ],
};

export default nextConfig;
