import type { UserProfile } from '@/config/site.config';

export interface AudienceCard {
  readonly id: string;
  readonly profile: UserProfile;
  /** Rota interna da página dedicada do perfil (quando existir). */
  readonly path?: string;
  readonly title: string;
  readonly question: string;
  readonly answer: string;
  readonly ctaLabel: string;
}

export const AUDIENCE_CARDS: readonly AudienceCard[] = [
  {
    id: 'atleta',
    profile: 'ATLETA',
    path: '/para-atletas',
    title: 'Atletas',
    question: 'Por que meu 1º saque oscila no 3º set?',
    answer:
      'Cria as próprias partidas, cadastra adversários e acompanha histórico esportivo, ranking e evolução — enxergando saque set a set, devolução e break points.',
    ctaLabel: 'Criar conta como atleta',
  },
  {
    id: 'treinador',
    profile: 'TREINADOR',
    path: '/para-treinadores',
    title: 'Treinadores',
    question: 'Onde meu atleta cedeu os pontos decisivos?',
    answer:
      'Acompanha atletas vinculados (em clube ou atendimento avulso), anota partidas e analisa relatórios com matriz de golpes, pontos de pressão e sequências.',
    ctaLabel: 'Criar conta como treinador',
  },
  {
    id: 'gestor',
    profile: 'GESTOR',
    path: '/para-gestores',
    title: 'Academias e Clubes',
    question: 'Como organizar atletas, treinadores e partidas do clube?',
    answer:
      'Cadastra treinadores e atletas, gerencia acessos e logins, visualiza e anota partidas do clube e administra os vínculos entre academia, atleta e treinador.',
    ctaLabel: 'Solicitar cadastro do clube',
  },
  {
    id: 'espectador',
    profile: 'ESPECTADOR',
    title: 'Familiares e amigos',
    question: 'Como familiares e amigos acompanham a evolução do tenista?',
    answer:
      'Acompanha partidas ao vivo em modo somente-leitura via link compartilhado ou partidas públicas autorizadas pelo clube e pelo responsável, com pseudônimo anonimizado (Atleta #XXXXXX) para menores.',
    ctaLabel: 'Criar conta para acompanhar',
  },
] as const;
