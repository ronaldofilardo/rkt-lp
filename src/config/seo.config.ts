export const SEO = {
  title: 'Análise de Partidas de Tênis e Estatísticas Táticas | RKT',
  description:
    'Plataforma PWA de análise tática para atleta, treinador, gestor e espectador. 5 partidas sem custo, planos R$ 19,99/mês. LGPD e ECA Digital (15.211/2025).',
  ogImage: {
    path: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'RKT Tennis: estatísticas de partida e evolução por evidências no tênis',
  },
  featureList: [
    'Anotação de partidas ponto a ponto direto no navegador, com registro offline e sincronização automática',
    'Estatísticas de saque: aproveitamento de 1º saque, pontos ganhos e break points salvos',
    'Estatísticas de devolução e pontos sob pressão',
    'Matriz de golpes: winners, erros forçados e erros não forçados por fundamento',
    'Análise de rally e de aproximações à rede',
    'Perfis de atleta, treinador, gestor de academia e clube, e acompanhamento ao vivo',
    'Proteção de dados de atletas menores sob LGPD e ECA Digital (Lei nº 15.211/2025), com privacidade por padrão e tutela única',
  ],
  audiences: ['Atleta de tênis', 'Treinador de tênis', 'Gestor de academia e clube', 'Espectador'],
} as const;

export function getOgImageUrl(canonicalUrl: string): string {
  return `${canonicalUrl}${SEO.ogImage.path}`;
}
