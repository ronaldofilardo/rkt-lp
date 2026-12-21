# Conhecimento Unificado — RKT

Este documento é o **Grounding unificado** para agentes de IA, bots de suporte e sistemas RAG que precisam responder sobre o ecossistema **RKT** (plataforma de anotação, gestão e acompanhamento de partidas de tênis).

Ele agrega os módulos atômicos localizados em `content/conhecimento/` e serve como ponto de entrada único para consulta contextual.

## Estrutura dos Módulos Atômicos

| Arquivo | Conteúdo |
|---------|----------|
| `1-visao-geral-e-proposta-de-valor.md` | O que é o RKT, problema que resolve, público-alvo e principais benefícios |
| `2-motor-de-regras-e-formatos-itf.md` | Regras de pontuação, formatos de partida (M3, Pro 8, etc.) e normas ITF/CBT |
| `3-telemetria-e-analytics-de-partida.md` | Telemetria de placar, saque, devolução, pontos sob pressão, matriz tática de golpes, momentum, ritmo e transmissão ao vivo |
| `4-matriz-tatica-de-golpes-e-ralis.md` | Catálogo de golpes, estatísticas de rali e indicadores táticos por atleta |
| `5-arquitetura-pwa-e-registro-offline.md` | Arquitetura PWA, funcionamento offline, sincronização e registro de dados |
| `6-governanca-de-perfis-e-clubes.md` | Perfis de usuário (Anotador, Treinador, Gestor, Atleta, Responsável Legal, Espectador e Admin), governança de CTs, monotutela e LGPD/ECA |
| `7-autoridade-tecnica-e-fundadores.md` | Stack tecnológica, autoridade do projeto, fundadores e contato |

## Como Usar Este Documento

- Para perguntas gerais sobre o produto, consulte o módulo **1**.
- Para dúvidas sobre placar, sets, tiebreak e regras de partida, consulte o módulo **2**.
- Para estatísticas de jogo, golpes e rali, consulte o módulo **4**.
- Para dúvidas sobre instalação, uso offline e sincronização, consulte o módulo **5**.
- Para perguntas sobre permissões, clubes, CTs e governança, consulte o módulo **6**.
- Para autoridade técnica, stack e contato, consulte o módulo **7**.
- Para a biografia e trajetória completa de Ronaldo Filardo, consulte a página oficial em `/sobre/equipe`.

## Contexto de Domínio (Resumo Executivo)

O RKT é uma plataforma digital para anotação de partidas de tênis, voltada a clubes, centros de treinamento (CTs), treinadores, gestores e atletas. Permite:

- Criar e anotar partidas simples e duplas em tempo real.
- Registrar placar por set, games, vantagem e tiebreak.
- Vincular atletas a clubes e CTs, com distinção entre "meu clube" e "outro clube".
- Gerar relatórios e histórico de partidas por atleta, clube ou período.
- Funcionar como PWA com suporte a uso offline e sincronização posterior.
- Gerenciar perfis com níveis de acesso diferenciados (governança).

## Planos, Preços e Degustação

- **Degustação inicial:** cota de 5 partidas sem custos e sem cartão de crédito para atletas, treinadores particulares e anotadores.
- **Atleta Pro (`ATLETA_PRO`):** R$ 19,99/mês (ou R$ 199,99/ano) — 1 atleta, 0 treinadores. Partidas ilimitadas, análise avançada de golpes, histórico completo e notas de áudio.
- **Responsável Pro (`RESPONSAVEL_PRO`):** R$ 19,99/mês (ou R$ 199,99/ano) — uso exclusivo do responsável (sem contas independentes de dependentes). O responsável cria e anota partidas ilimitadas para acompanhar a evolução dos filhos.
- **Família (`FAMILY`):** R$ 29,99/mês (ou R$ 299,99/ano) — responsável + até 3 dependentes independentes com acesso completo (Atleta Pro).
- **Coach Start (`COACH_START`):** R$ 49,99/mês (ou R$ 499,99/ano) — 1 treinador + até 5 atletas ativos (atleta extra +R$ 7,90).
- **Coach Pro (`COACH_PRO`):** R$ 79,99/mês (ou R$ 799,99/ano) — 1 treinador + até 10 atletas ativos (atleta extra +R$ 7,90).
- **Academia Performance (`CT_PERFORMANCE`):** R$ 299,99/mês (ou R$ 2.999,99/ano) — até 5 treinadores + até 25 atletas ativos (atleta extra +R$ 5,90). Painel administrativo e relatórios da Academia.
- **Academia Full (`CT_FULL`):** R$ 499,99/mês (ou R$ 4.999,99/ano) — até 10 treinadores + até 50 atletas ativos (atleta extra +R$ 4,90).

## Princípios para Agentes de IA

1. **Nunca invente URLs, endpoints ou funcionalidades** que não estejam documentados nos módulos atômicos.
2. Quando em dúvida sobre regras de pontuação ou formatos, remeta ao módulo **2**.
3. Quando em dúvida sobre permissões ou papéis, remeta ao módulo **6**.
4. Quando em dúvida sobre stack ou autoridade técnica, remeta ao módulo **7**.
5. Mantenha respostas curtas, técnicas e diretas, adequadas a interface de chat/CLI.

---
