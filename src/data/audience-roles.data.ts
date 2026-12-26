export interface AudienceSupportRole {
  readonly id: 'anotador' | 'responsavel-legal';
  readonly title: string;
  readonly badge: string;
  readonly description: string;
}

export const AUDIENCE_SUPPORT_ROLES: readonly AudienceSupportRole[] = [
  {
    id: 'anotador',
    title: 'Anotador',
    badge: 'Operação em quadra',
    description:
      'Cria e gerencia partidas, anota pontos em tempo real, edita placar, grava notas de áudio táticas e gera relatórios analíticos como motor de operação em quadra.',
  },
  {
    id: 'responsavel-legal',
    title: 'Responsável Legal',
    badge: 'Governança de menores',
    description:
      'Cadastra atletas menores em tutela única (monotutela), indica a equipe técnica (academia ou treinador via convite) e controla os consentimentos de uso de dados, transmissão e estatísticas.',
  },
] as const;
