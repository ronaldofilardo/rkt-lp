export interface MinorProtectionProof {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export const MINOR_PROTECTION_SECTION = {
  id: 'protecao-menores',
  eyebrow: 'LGPD & ECA Digital · Lei nº 15.211/2025',
  title: 'Jovens atletas protegidos desde o cadastro',
  subtitle:
    'O responsável autoriza, escolhe o que pode ser compartilhado e o nome do menor fica protegido do público. Desenvolvido conforme as diretrizes do ECA Digital (Lei nº 15.211/2025) e da LGPD.',
} as const;

export const MINOR_PROTECTION_PROOFS: readonly MinorProtectionProof[] = [
  {
    id: 'privacidade-padrao',
    title: 'Privacidade por padrão',
    description:
      'Partidas novas nascem privadas e o perfil do atleta fica oculto até autorização explícita.',
  },
  {
    id: 'monotutela',
    title: 'Tutela única (monotutela)',
    description:
      'Menores entram apenas via Responsável Legal ou Gestor de Academia validado; autocadastro de menor é bloqueado.',
  },
  {
    id: 'consentimentos-supervisao',
    title: 'Consentimentos separados e supervisão',
    description:
      'Controle revogável de DATA, BROADCAST e STATS, com log de acessos (login/logout) e emancipação aos 18 anos.',
  },
  {
    id: 'identidade-auditoria',
    title: 'Identidade protegida e registro auditável',
    description:
      'Pseudônimo Atleta #XXXXXX em links e transmissões externas (sem notas táticas ou áudios) e auditoria encadeada por hash.',
  },
] as const;

export const MINOR_PROTECTION_LINKS = [
  { label: 'Política de Privacidade', href: '/privacidade' },
  {
    label: 'Arquitetura LGPD e ECA Digital',
    href: '/artigos/governanca-lgpd-protecao-dados-atletas-menores-tenis',
  },
] as const;
