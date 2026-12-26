import type { PageMeta } from '@/data/content/page.types';

export const FOOTER_NAV_LINKS = [
  { label: 'Para Atletas', href: '/para-atletas' },
  { label: 'Para Treinadores', href: '/para-treinadores' },
  { label: 'Para Gestores de Academia', href: '/para-gestores' },
  { label: 'Como Funciona', href: '/#como-funciona' },
  { label: 'Proteção de Menores', href: '/#protecao-menores' },
  { label: 'Planos', href: '/planos' },
] as const;

const FOOTER_SHORT_LABELS: Record<string, string> = {
  '/sobre': 'Sobre o RKT',
  '/sobre/equipe': 'Equipe',
  '/artigos': 'Artigos Técnicos',
  '/conhecimento': 'Base de Conhecimento',
};

const EXCLUDED_INSTITUTIONAL_PATHS = [
  '/glossario',
  '/guia/estatisticas-de-tenis',
  '/planos',
  '/termos',
  '/privacidade',
];

export const FOOTER_LINK_CLASS =
  'text-telemetry-text-muted transition-colors hover:text-telemetry-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-telemetry-blue';

export function isInstitutionalFooterPage(path: string): boolean {
  return !path.startsWith('/para-') && !EXCLUDED_INSTITUTIONAL_PATHS.includes(path);
}

export function getInstitutionalLabel(page: PageMeta): string {
  return FOOTER_SHORT_LABELS[page.path] ?? page.title.split(' | ')[0];
}
