import type { UserProfile } from '@/config/site.config';
import type { PageMeta, QaItem } from './page.types';
import { MINORS, REGISTER } from './profiles.shared';

export interface ProfilePageData extends PageMeta {
  readonly slug: 'atletas' | 'treinadores' | 'gestores';
  readonly profile: UserProfile;
  readonly h1: string;
  readonly lead: string;
  readonly ctaLabel: string;
  readonly qa: readonly QaItem[];
}

export const PROFILE_PAGES: readonly ProfilePageData[] = [
  {
    slug: 'atletas',
    profile: 'ATLETA',
    path: '/para-atletas',
    title: 'Estatísticas de Tênis para Atletas',
    description:
      'Crie suas partidas, cadastre adversários e veja estatísticas de saque, devolução, break points e evolução no RKT Tennis.',
    h1: 'Estatísticas de tênis para atletas',
    lead: 'O RKT Tennis permite ao atleta criar as próprias partidas, cadastrar adversários e acompanhar histórico esportivo, ranking e evolução ponto a ponto: aproveitamento de 1º saque, devolução, break points, winners e erros logo após o fim do jogo.',
    ctaLabel: 'Criar conta como atleta',
    qa: [
      {
        id: 'que-estatisticas',
        question: 'Que estatísticas o atleta vê no RKT?',
        answer:
          'Além de criar suas próprias partidas e cadastrar adversários, o atleta acompanha o histórico esportivo, ranking e métricas set a set de saque, devolução, pontos de pressão e matriz de golpes com winners, erros forçados e erros não forçados.',
      },
      REGISTER,
      MINORS,
    ],
  },
  {
    slug: 'treinadores',
    profile: 'TREINADOR',
    path: '/para-treinadores',
    title: 'Análise de Partidas de Tênis para Treinadores',
    description:
      'Acompanhe atletas vinculados em clube ou atendimento avulso, anote partidas e analise matriz de golpes e pontos de pressão no RKT Tennis.',
    h1: 'Análise de partidas de tênis para treinadores',
    lead: 'O RKT Tennis reúne para o treinador o acompanhamento de atletas vinculados (clube ou avulso), anotação de partidas na quadra, relatórios e estatísticas com matriz de golpes, pontos de pressão e sequências para decidir o que priorizar no treino.',
    ctaLabel: 'Criar conta como treinador',
    qa: [
      {
        id: 'onde-cedeu',
        question: 'Como o treinador descobre onde o atleta cedeu pontos decisivos?',
        answer:
          'Pelas estatísticas de pontos sob pressão e pela matriz de golpes. Os pontos de pressão mostram como o atleta se saiu em break points, game points, set points e tiebreaks, e a matriz de golpes aponta em qual fundamento ele erra ou fecha mais pontos.',
      },
      {
        id: 'vinculo',
        question: 'O treinador pode trabalhar de forma avulsa ou vinculado a uma academia?',
        answer:
          'Sim. Atletas e treinadores podem se vincular a uma academia/clube ou atuar de forma avulsa. Quando há vínculo institucional, o gestor aprova os vínculos; para atletas menores de 18 anos, o cadastro exige responsável legal (monotutela) ou academia. O treinador acompanha estatísticas e anota partidas dos atletas vinculados.',
      },
      REGISTER,
    ],
  },
  {
    slug: 'gestores',
    profile: 'GESTOR',
    path: '/para-gestores',
    title: 'Gestão de Atletas e Partidas de Tênis para Academias',
    description:
      'Cadastre treinadores e atletas, gerencie acessos, anote partidas do clube e administre vínculos academia-atleta-treinador no RKT Tennis.',
    h1: 'Gestão de atletas, treinadores e partidas da academia',
    lead: 'O RKT Tennis permite ao gestor de um clube ou academia cadastrar treinadores e atletas, gerenciar acessos e logins, visualizar e anotar partidas do clube e administrar vínculos entre academia, atleta e treinador em um painel centralizado.',
    ctaLabel: 'Solicitar cadastro do clube',
    qa: [
      {
        id: 'o-que-gerencia',
        question: 'O que o gestor de academia gerencia no RKT?',
        answer:
          'O gestor cadastra treinadores e atletas, gerencia acessos e logins, visualiza e anota partidas do clube e administra os vínculos academia-atleta-treinador em um painel centralizado, respeitando os consentimentos de menores.',
      },
      MINORS,
      {
        id: 'modelos-de-acesso',
        question: 'Como funciona o modelo de acesso ao RKT para clubes?',
        answer:
          'O RKT oferece cota inicial de 5 partidas sem custos e sem cartão de crédito para degustação. Para operação contínua do clube, os planos anuais ou mensais vão do Academia Performance (até 5 treinadores e 25 atletas por R$ 299,99/mês) ao Academia Full (até 10 treinadores e 50 atletas por R$ 499,99/mês).',
      },
    ],
  },
] as const;
