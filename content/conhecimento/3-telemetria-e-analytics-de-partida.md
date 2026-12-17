---
publishedAt: 2026-11-02
updatedAt: 2026-12-17
---

### 3. Telemetria e Analytics de Partida — RKT

#### Visão Geral
A análise de partidas no RKT cobre todo o ciclo do confronto, desde a marcação do placar em quadra até o detalhamento de saque, devolução, pontos de pressão, golpes, extensão de ralis e compartilhamento seguro. Todos os indicadores são calculados a partir dos pontos anotados dentro dos **8 formatos oficiais de tênis**.

---

#### 1. Placar e Estado da Partida
* **Pontuação Dinâmica:** Contagem de pontos (`0`, `15`, `30`, `40`), *Deuce*, Vantagem e ponto decisivo (*No-Ad*).
* **Tie-breaks:** Suporte a tie-break regular (7 pontos) e Match Tie-break (10 pontos).
* **Controle de Servidor e Lado:** Indicação automática de quem saca, de qual lado da quadra (*Deuce* ou *Ad Court*) e da ordem de duplas.

---

#### 2. Estatísticas de Saque
* **1º Saque em Quadra:** Porcentagem de primeiros serviços válidos.
* **Pontos Ganhos com 1º e 2º Saque:** Aproveitamento específico em cada serviço.
* **Aces e Duplas Faltas:** Contagem de definições diretas e faltas duplas.
* **Mapeamento de Faltas no 1º Saque:** Tipo de erro (rede ou fora), direção (aberto, centro/T, corpo) e efeito (*flat*, *slice*, *topspin*/*kick*).
* **Confirmação de Serviço (*Hold Rate*):** Porcentagem de games de saque confirmados.

---

#### 3. Estatísticas de Devolução
* **Devolução em Quadra:** Porcentagem de devoluções válidas colocadas em jogo.
* **Aproveitamento no 1º vs. 2º Saque:** Pontos ganhos devolvendo cada serviço do adversário.
* **Quebras de Serviço (*Breaks*):** Total de games vencidos na devolução.

---

#### 4. Pontos sob Pressão (*Clutch*)
* **Break Points Ofensivos:** Oportunidades de quebra criadas e convertidas.
* **Break Points Defensivos:** Ameaças de quebra enfrentadas e salvas no próprio saque.
* **Game Balls, Set Balls & Match Balls:** Chances de fechamento convertidas e perdidas.
* **Desempenho em Tie-breaks:** Pontos vencidos e taxa de vitória nos desempates.

---

#### 5. Matriz de Golpes e Ralis
* **Desfecho do Ponto:** *Winner* (`W`), Erro Forçado (`EF`), Erro Não Forçado (`ENF`), *Ace* e Dupla Falta (`DF`).
* **Situação de Jogo:** Saque, Devolução, Troca de Fundo, Subida à Rede ou Passada.
* **Golpe Executor:** *Forehand*, *Backhand*, Voleios, *Smash*, *Approach*, *Drop Shot*, *Lob*, Meio-Voleio e *Swing Volley*.
* **Efeito e Direção:** *Topspin*, *Slice* e *Flat*; Cruzada, Paralela, Centro, *Inside-Out* e *Inside-In*.
* **Extensão do Rali:** Distribuição em Ralis Curtos (1 a 4 bolas), Ralis Médios (5 a 8 bolas) e Ralis Longos (9 ou mais bolas).
* **Jogo de Rede:** Subidas à rede e aproveitamento no voleio.

---

#### 6. Dinâmica e Sequências (*Momentum*)
* **Sequências de Pontos:** Maior sequência de pontos vencidos e perdidos na partida.
* **Corridas de Pontos:** Trechos consecutivos de 2, 3 e 4+ pontos que mostram viradas de ritmo.

---

#### 7. Tempo e Ritmo de Jogo
* **Duração da Partida e dos Sets:** Tempo total de confronto e duração de cada parcial.
* **Ritmo entre Pontos:** Intervalos registrados ao longo do jogo.

---

#### 8. Compartilhamento Seguro de Placar
* **Acompanhamento de Espectadores:** Visualização somente leitura via link protegido ou acesso autorizado.
* **LGPD e ECA Digital:** Anonimização automática de menores de 18 anos para visualizadores não envolvidos (`Atleta #XXXXXX`), exigindo consentimento de transmissão do responsável legal e mantendo notas táticas e áudios privados ocultos.

#### Leituras Relacionadas
* [Guia de estatísticas de tênis no RKT](/guia/estatisticas-de-tenis)
* [Estatísticas de saque: eficiência de 1º e 2º serviço](/artigos/estatisticas-saque-eficiencia-segundo-servico)
* [Pressão no tênis: break points e tiebreak](/artigos/desempenho-sob-pressao-break-points-tenis)
