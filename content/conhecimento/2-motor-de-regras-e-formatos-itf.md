---
publishedAt: 2026-11-02
updatedAt: 2026-12-17
---

### 2. Motor de Regras e Formatos ITF — RKT

#### Visão Geral
O motor de regras puro do RKT padroniza a anotação e a validação de partidas de tênis com base nas normas da **ITF (International Tennis Federation)** e da **CBT (Confederação Brasileira de Tênis)**. Ele garante que todo placar registrado seja matematicamente válido, auditável e comparável.

#### Os 8 Formatos Oficiais de Partida
O sistema suporta **8 formatos oficiais de partida**, selecionáveis na criação do confronto:

| Formato | Regras de Sets, Games e Desempate | Uso Típico |
| :--- | :--- | :--- |
| **Melhor de 3 sets com vantagem** | 2 sets vencidos; tie-break em 6/6, com vantagem no terceiro set. | Torneios oficiais tradicionais e finais. |
| **Melhor de 3 com Match Tie-break** | Os dois primeiros sets têm tie-break normal; o terceiro é substituído por Match Tie-break até 10 pontos. | Circuitos ITF, CBT, juvenis, seniores e clubes. |
| **Melhor de 5 — Grand Slam** | Formato de 3 sets vencidos, com Match Tie-break no set decisivo em situação específica. | Chaves principais de Grand Slam. |
| **Melhor de 5 com Match Tie-break** | 3 sets vencidos; Match Tie-break até 10 pontos no set decisivo. | Torneios longos com desempate decisivo em 10 pontos. |
| **Melhor de 3 “No-Ad”** | Sem vantagem em 40/40; o próximo ponto decide o game. | Partidas rápidas, ligas universitárias e duplas. |
| **Sets curtos 2/2 No-Ad com Match Tie-break** | Cada set começa em 2/2, vai até 6 games com tie-break em 6/6 e o terceiro set vira Match Tie-break até 10. | Competições com janela de quadra reduzida. |
| **Match Tie-break 10** | Apenas um tie-break único, vencido por quem alcançar 10 pontos com diferença de 2. | Desempates rápidos, desafios e treinos sob pressão. |
| **Pro Set 8** | Set único até 8 games; em 9/9 ocorre tie-break até 7 pontos. | Pré-qualificatórias, ligas internas e formatos intermediários. |

#### Regras de Pontuação por Nível

##### 1. Pontuação por Game
* **Contagem Tradicional:** `0` (*Love*), `15`, `30`, `40`.
* **Game:** Conquistado ao vencer o ponto após o 40, respeitando a diferença mínima de 2 pontos (no modo tradicional) ou o ponto decisivo (no modo *No-Ad*).
* **Deuce (Empate em 40-40):**
  * *Modo Vantagem:* Exige dois pontos consecutivos após 40-40 para fechar o game.
  * *Modo Sem Vantagem (No-Ad):* Em 40-40, o próximo ponto decide o game; o recebedor escolhe o lado de devolução em simples.

##### 2. Pontuação por Set
* **Set Tradicional:** Vence quem alcançar 6 games com diferença mínima de 2 games (ex.: 6-4, 7-5). Em 6-6, disputa-se o tie-break (exceto nos sets decisivos com vantagem contínua).
* **Sets curtos 2/2:** Cada parcial já inicia em 2-2, segue até 6 games com tie-break em 6-6 e sem vantagem em 40-40.
* **Pro Set 8:** Set único até 8 games com diferença de 2; em 9-9 ocorre tie-break até 7 pontos.

##### 3. Regras de Tie-break
* **Tie-break Regular (7 pontos):** Vence quem atingir 7 pontos com diferença mínima de 2 (ex.: 7-5, 8-6).
* **Match Tie-break (10 pontos):** Vence quem atingir 10 pontos com diferença mínima de 2 (ex.: 10-8, 12-10). Substitui o set decisivo nos formatos com Match Tie-break ou compõe a partida única no formato Match Tie-break 10.
* **Alternância de Saque e Lados:** O primeiro sacador saca 1 ponto (do lado direito); depois, o saque alterna a cada 2 pontos, com troca de lado da quadra a cada 6 pontos somados.

#### Modalidades: Simples e Duplas
* **Simples (1 vs 1):** Dois jogadores, com alternância automática do lado de saque (direito nos pontos pares, esquerdo nos ímpares).
* **Duplas (2 vs 2):** Quatro jogadores, mantendo fixa em cada set a ordem de sacadores e recebedores definida pelas duplas no início da parcial.

#### Estados da Partida
| Status | Definição |
| :--- | :--- |
| `Agendada` | Partida configurada no sistema, aguardando início. |
| `Em andamento` | Partida com placar ativo sendo anotado em quadra. |
| `Finalizada` | Partida concluída com placar e estatísticas consolidados. |
| `Suspensa` | Partida interrompida (chuva, iluminação ou lesão), preservando placar e ordem de saque para retomada posterior. |

#### Regras de Origem dos Atletas na Escalação
Para evitar vínculos incorretos entre clubes, o anotador classifica cada atleta ao criar a partida:
* **Meu clube:** Atletas vinculados ao centro de treinamento do usuário.
* **Outro clube:** Atletas de outros clubes, registrados na partida **sem criar vínculo automático** com o CT do anotador.
* **Sem clube / Externo:** Atletas autônomos ou adversários avulsos mantidos isolados para integridade do placar.

#### Leituras Relacionadas
* [Formatos oficiais de tênis ITF: Melhor de 3 e Pro 8](/artigos/formatos-oficiais-itf-tenis)
* [Guia completo de pontuação no tênis](/artigos/guia-completo-pontuacao-tenis)
* [Glossário técnico de estatísticas de tênis](/glossario)
