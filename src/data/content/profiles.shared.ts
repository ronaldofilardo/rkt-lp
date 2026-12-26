import type { QaItem } from './page.types';

export const MINORS: QaItem = {
  id: 'menores',
  question: 'Como o RKT protege dados de atletas menores de idade?',
  answer:
    'Atletas menores operam sob monotutela estrita: apenas um responsável legal cadastra ou valida o menor, indica a equipe técnica (academia/treinador via convite) e gerencia os consentimentos (DATA obrigatório; BROADCAST e STATS opcionais). Para espectadores e links compartilhados, o nome é substituído pelo pseudônimo Atleta #XXXXXX, seguindo a LGPD e o ECA Digital.',
};

export const REGISTER: QaItem = {
  id: 'como-registrar',
  question: 'Como os pontos são registrados na quadra?',
  answer:
    'Um anotador registra cada ponto no celular, direto no navegador, sem papel e sem interromper o jogo. O registro segue mesmo com sinal instável e é sincronizado automaticamente quando a conexão volta, de modo que a análise fica disponível logo após o encerramento da partida.',
};
