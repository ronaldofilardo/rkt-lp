import { getCanonicalUrl } from '@/config/site.config';
import { BREADCRUMBS, type Crumb } from '@/data/content/breadcrumbs.data';

function resolveTrail(path: string, leafName?: string): readonly Crumb[] {
  const staticTrail = BREADCRUMBS[path];
  if (staticTrail) return staticTrail;
  if (!leafName) return [];
  if (path.startsWith('/artigos/')) {
    return [
      { name: 'Artigos', path: '/artigos' },
      { name: leafName, path },
    ];
  }
  if (path.startsWith('/conhecimento/')) {
    return [
      { name: 'Conhecimento', path: '/conhecimento' },
      { name: leafName, path },
    ];
  }
  return [];
}

/** BreadcrumbList de uma rota interna, ancorada na home como posição 1. */
export function buildBreadcrumbListSchema(path: string, leafName?: string) {
  const base = getCanonicalUrl();
  const trail = resolveTrail(path, leafName);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: `${base}/` },
      ...trail.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 2,
        name: crumb.name,
        item: `${base}${crumb.path}`,
      })),
    ],
  };
}
