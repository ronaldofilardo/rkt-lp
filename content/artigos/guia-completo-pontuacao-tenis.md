---
publishedAt: 2026-11-02
updatedAt: 2026-12-17
---

# Guia de Pontuação no Tênis: Sets, Games e Tiebreak

> **Em resumo:** A pontuação no tênis funciona em três níveis: pontos (0, 15, 30, 40 e Game), games (4 pontos com vantagem de 2, ou ponto decisivo no No-Ad) e sets (6 games com diferença de 2), além de tiebreaks de 7 ou 10 pontos.

---

## 1. A Lógica Fundamental da Pontuação no Tênis

Entender a pontuação no tênis exige compreender sua estrutura em três níveis: **pontos**, **games** e **sets**. Diferente de esportes com cronômetro contínuo, a partida de tênis avança por metas acumulativas de pontuação, em que cada ponto altera o peso tático do momento.

### A Escala de Pontos por Game
Dentro de um game, a contagem segue o padrão internacional da *International Tennis Federation* (ITF):

* **0 (Love):** Nenhum ponto marcado no game atual.
* **15:** Primeiro ponto conquistado por um jogador ou dupla.
* **30:** Segundo ponto conquistado no game.
* **40:** Terceiro ponto conquistado. Se o lado com 40 vencer o ponto seguinte (e o adversário tiver 30 ou menos), fecha o game.

### Deuce, Vantagem (*Advantage*) e Regra *No-Ad*
Quando ambos os lados chegam a 40 pontos (40-40), ocorre o **Deuce**, que pode se repetir múltiplas vezes no mesmo game caso os empates continuem após uma vantagem. Há duas formas de decidir o game a partir do 40-40:

1. **Sistema Tradicional de Vantagem (*Advantage*):** Quem vence o ponto após o 40-40 conquista a "Vantagem" (*Ad In* para o sacador, *Ad Out* para o recebedor). Vencendo mais um ponto seguido, fecha o game; se perder, o placar volta ao Deuce.
2. **Sistema de Ponto Decisivo (*No-Ad*):** Usado em formatos rápidos, elimina a vantagem. No 40-40, o próximo ponto decide o game imediatamente: o recebedor escolhe em qual lado (direito ou esquerdo) deseja receber o saque.

---

## 2. Da Contagem de Games à Formação do Set

Um set tradicional exige **6 games**, com diferença mínima de **2 games** sobre o adversário:

* **Vitória Direta:** Placares de 6-0, 6-1, 6-2, 6-3 ou 6-4 encerram o set imediatamente.
* **Extensão em 5-5:** Se empatar em 5-5, o set vai até 7 games (7-5 fecha o set).
* **Empate em 6-6:** Atingindo 6-6, disputa-se o **Tiebreak** (salvo nos sets decisivos em que o regulamento prevê vantagem contínua, como no 3º set de Melhor de 3 sets com vantagem).

---

## 3. Tiebreak Tradicional (7 Pontos) vs. Match Tie-break (10 Pontos)

### Tiebreak Tradicional de 7 Pontos
* **Condição de Vitória:** Vence quem atingir **7 pontos** primeiro, com diferença mínima de 2 pontos (ex.: 7-5, 8-6, 10-8). O placar do set fica **7-6**.
* **Ordem de Saque:** O primeiro sacador saca 1 ponto do lado direito (*Deuce Court*). Depois, o saque alterna a cada 2 pontos (começando do lado esquerdo, *Ad Court*). Em partidas de duplas, os quatro atletas se revezam mantendo essa rotação em blocos de dois saques, seguindo a ordem definida no início do set.
* **Troca de Lados:** Os jogadores trocam de lado da quadra a cada **6 pontos somados** (ex.: 3-3, 5-1, e novamente ao somar 12 pontos em 6-6).

### Match Tie-break de 10 Pontos (Super Tie-break)
* **Condição de Vitória:** Vence quem alcançar **10 pontos**, com diferença mínima de 2 pontos (ex.: 10-8, 12-10).
* **Função:** Substitui o set decisivo em formatos com Match Tie-break ou define a partida inteira no formato Match Tie-break 10.
* **Troca de Lados:** Assim como no Tiebreak de 7 pontos, a troca ocorre a cada 6 pontos somados.

---

## 4. Os 8 Formatos Oficiais Suportados pelo RKT

Para atender torneios oficiais, ligas de clubes e treinos em conformidade com a ITF e a CBT, o RKT oferece **8 formatos oficiais de partida**:

| Formato | Como Funciona |
| :--- | :--- |
| **Melhor de 3 sets com vantagem** | 2 sets vencidos; tie-break em 6/6, com vantagem no terceiro set. |
| **Melhor de 3 com Match Tie-break** | Os dois primeiros sets têm tie-break normal; o terceiro é substituído por Match Tie-break até 10 pontos. |
| **Melhor de 5 — Grand Slam** | Formato de 3 sets vencidos, com Match Tie-break no set decisivo em situação específica. |
| **Melhor de 5 com Match Tie-break** | 3 sets vencidos; Match Tie-break até 10 pontos no set decisivo. |
| **Melhor de 3 “No-Ad”** | Sem vantagem em 40/40; o próximo ponto decide o game. |
| **Sets curtos 2/2 No-Ad com Match Tie-break** | Cada set começa em 2/2, vai até 6 games com tie-break em 6/6 e o terceiro set vira Match Tie-break até 10. |
| **Match Tie-break 10** | Apenas um tie-break único, vencido por quem alcançar 10 pontos com diferença de 2. |
| **Pro Set 8** | Set único até 8 games; em 9/9 ocorre tie-break até 7 pontos. |

---

## 5. Como o RKT Computa a Pontuação Durante a Partida

O motor de regras do **RKT** automatiza a lógica da pontuação para evitar erros de contagem em quadra:

### 1. Rotação Automática de Servidor e Lado de Quadra
A cada ponto anotado no aplicativo, o RKT indica quem saca e em qual lado da quadra:
* **Lado Direito (*Deuce Court*):** Pontos pares no game (0-0, 15-15, 30-0, 30-30, 40-40).
* **Lado Esquerdo (*Ad Court*):** Pontos ímpares no game (15-0, 30-15, 40-0, 40-30, Vantagem).

### 2. Controle em Duplas
Em jogos de duplas, o RKT acompanha a ordem de sacadores e recebedores de cada equipe definida no início de cada set, mantendo a rotação correta inclusive durante tiebreaks.

### 3. Estados da Partida
Toda partida segue quatro estados claros:
* `Agendada`: Confronto criado, aguardando início.
* `Em andamento`: Placar ativo em quadra, online ou offline.
* `Suspensa`: Partida interrompida (chuva, iluminação ou lesão), preservando placar, sacador e lado exatos para retomada.
* `Finalizada`: Confronto concluído com relatório estatístico consolidado.

---

## 6. Como a Pontuação Alimenta as Análises do RKT

No RKT, a pontuação é a base que contextualiza cada lance para gerar métricas táticas úteis:

1. **Pontos sob Pressão:** Identifica automaticamente *Break Points* salvos e convertidos, *Game Balls*, *Set Balls* e aproveitamento em *Tiebreaks*.
2. **Sequências e Oscilações (*Momentum*):** Mostra corridas consecutivas de pontos e viradas de parcial ao longo da linha do tempo da partida.

---

## Conclusão e Aplicação Prática

Conhecer as regras de pontuação e os [8 formatos oficiais no tênis](/artigos/formatos-oficiais-itf-tenis) é o primeiro passo para organizar jogos e competições com rigor. Com o **RKT**, cada ponto anotado vira histórico confiável de [desempenho sob pressão](/artigos/desempenho-sob-pressao-break-points-tenis) e [estatísticas de saque](/artigos/estatisticas-saque-eficiencia-segundo-servico).

*Quer explorar mais termos e métricas? Consulte o [glossário técnico do RKT](/glossario), veja o [guia de estatísticas para treinadores](/guia/estatisticas-de-tenis) ou conheça os [planos da plataforma](/planos).*

## Referências

* [ITF Rules of Tennis (International Tennis Federation)](https://www.itftennis.com/en/about-us/governance/rules-and-regulations/)
* [Confederação Brasileira de Tênis (CBT)](https://cbt-tenis.com.br/)
