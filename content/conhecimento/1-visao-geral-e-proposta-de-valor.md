---
publishedAt: 2026-11-02
updatedAt: 2026-12-17
---

### 1. Visão Geral e Proposta de Valor — RKT

#### O que é o RKT
O **RKT** é uma plataforma web (PWA) desenvolvida para anotação ponto a ponto, gestão e análise tática de partidas de tênis. A aplicação atende clubes, centros de treinamento (CTs), treinadores, gestores esportivos, anotadores, atletas e responsáveis legais, transformando registros de quadra em estatísticas claras para evolução por evidências.

#### Problema que Resolve
Historicamente, o acompanhamento esportivo em quadra depende de anotações em papel, planilhas soltas ou mensagens informais. Esse modelo gera:
* **Perda de Histórico de Resultados:** Dificuldade para acompanhar a evolução técnica e tática de longo prazo do atleta.
* **Ausência de Indicadores Objetivos:** Impossibilidade de comparar o rendimento em saques, devoluções, pontos sob pressão e ralis entre partidas.
* **Vínculos Indevidos em Cadastros:** Associação incorreta de adversários de outros clubes ao centro de treinamento do anotador.
* **Falhas em Quadras sem Conexão:** Travamento de ferramentas que dependem de internet contínua em locais com sinal instável.

O RKT resolve esses problemas centralizando os registros em um ambiente acessível direto no navegador do celular, com operação offline e sincronização automática.

#### Pilares do Funcionamento
1. **Motor de Regras Oficial (ITF/CBT):** Validação automática do placar em tempo real com suporte aos **8 formatos oficiais de partida** (*Melhor de 3 sets com vantagem*, *Melhor de 3 com Match Tie-break*, *Melhor de 5 — Grand Slam*, *Melhor de 5 com Match Tie-break*, *Melhor de 3 “No-Ad”*, *Sets curtos 2/2 No-Ad com Match Tie-break*, *Match Tie-break 10* e *Pro Set 8*). Para detalhes completos, consulte [Motor de Regras e Formatos ITF](/conhecimento/2-motor-de-regras-e-formatos-itf).
2. **Operação Offline-First:** Coleta contínua de pontos e notas táticas mesmo sem sinal de internet, com fila local segura no navegador e sincronização automática ao reconectar. Para saber mais, consulte [Arquitetura PWA e Registro Offline](/conhecimento/5-arquitetura-pwa-e-registro-offline).

#### Perfis de Acesso
Cada usuário acessa apenas as funções e os dados pertinentes ao seu papel:

| Perfil | Uso Principal no RKT |
| :--- | :--- |
| **Administrador** | Gestão operacional da plataforma, auditoria e homologação de clubes. |
| **Anotador** | Cria e gerencia partidas, anota pontos em tempo real, ajusta placar, grava notas de áudio táticas e gera relatórios. |
| **Treinador** | Acompanha atletas vinculados, anota partidas e analisa estatísticas e relatórios (respeitando as travas de tutela para menores). |
| **Gestor (Clube/Academia)** | Administra treinadores, atletas vinculados e cadastros institucionais do clube. |
| **Atleta** | Registra próprias partidas (para maiores de 18 anos ou contas habilitadas pelo responsável) e acompanha histórico e evolução. |
| **Responsável Legal** | Cadastra ou valida atletas menores sob tutela única, indica a equipe técnica e gerencia autorizações e acessos do dependente. |
| **Espectador** | Acompanha partidas autorizadas em modo somente leitura; vê pseudônimo anonimizado (`Atleta #XXXXXX`) para menores. |
| **Suporte** | Atendimento operacional controlado para cadastros e homologações. |

#### Principais Benefícios
1. **Rastreabilidade Completa:** Cada partida registra data, horário, confronto, formato, placar set a set e histórico auditável de alterações.
2. **Distinção "Meu Clube" vs. "Outro Clube":** Na escalação dos jogadores, o anotador indica a origem de cada atleta, evitando vínculos institucionais indevidos.
3. **Placar Completo em Simples e Duplas:** Alternância automática de sacadores, controle de lados da quadra, tiebreaks e suspensão/retomada de jogo.
4. **Análise Estatística Completa:** Da pontuação básica ao saque, devolução, pontos de pressão, matriz de golpes, extensão de ralis e sequências de pontos.
5. **Proteção LGPD e ECA Digital:** Privacidade por padrão, tutela única pelo responsável legal, anonimização de menores em visualizações externas (`Atleta #XXXXXX`) e sigilo de notas táticas do treinador.

#### Funcionalidades Disponíveis
* **Nova Partida:** Escolha de simples ou duplas, seleção entre os 8 formatos oficiais e escalação rápida dos atletas.
* **Placar e Anotação em Quadra:** Contagem dinâmica de pontos, games, sets, tiebreaks e paralisação/retomada.
* **Painel do Gestor:** Administração de clubes/CTs, treinadores, atletas e partidas institucionais.
* **Painel do Responsável Legal:** Tutela única, controle granular de autorizações, indicação de equipe técnica e acompanhamento de acessos do menor.
* **Histórico e Relatórios:** Filtros por atleta, clube ou período com estatísticas detalhadas após o fim da partida.

#### Leituras Relacionadas
* [RKT para atletas de tênis](/para-atletas)
* [RKT para treinadores e comissões técnicas](/para-treinadores)
* [RKT para gestores de academias e clubes](/para-gestores)
* [Planos, degustação e preços](/planos)
