---
publishedAt: 2026-11-02
updatedAt: 2026-12-17
---

### 5. Arquitetura PWA e Registro Offline — RKT

#### Visão Geral
O RKT funciona como **aplicativo web instalável (PWA)** projetado para operar offline primeiro. Como a anotação de partidas de tênis ocorre em quadras onde o sinal de celular ou Wi-Fi costuma oscilar ou falhar, toda a operação de placar e marcação de pontos funciona localmente no navegador sem depender de conexão contínua.

#### Como a Fila Local Garante Zero Perda de Dados

##### 1. Armazenamento Imediato no Aparelho
Cada ação feita pelo anotador sem internet — como iniciar a partida, registrar pontos, corrigir placar ou anotar notas — é gravada no mesmo instante no armazenamento local do navegador com marcação de horário e sequência da partida.

##### 2. Ciclo de Sincronização
Assim que o dispositivo volta a ter sinal, a fila local envia as ações pendentes de forma organizada:

| Estado | O Que Significa |
| :--- | :--- |
| **Pendente no aparelho** | Ação gravada localmente no navegador, aguardando conexão. |
| **Em sincronização** | Envio em andamento ao servidor na ordem exata em que os pontos ocorreram. |
| **Retentativa segura** | Caso o sinal oscile no meio do envio, o registro permanece salvo no aparelho para reprocessamento automático sem perda. |

##### 3. Ordem Cronológica e Integridade
Ao restabelecer a conexão com a internet, a sincronização segue três garantias:
* **Ordem exata de quadra:** As ações são processadas na sequência cronológica em que foram anotadas.
* **Prevenção de duplicidade:** Cada lance possui identificação única para evitar contagem repetida se o sinal oscilar.
* **Detecção de divergências:** Se houver edições simultâneas em dispositivos distintos, o sistema sinaliza eventuais inconsistências para revisão controlada.

#### Experiência na Quadra
* **Sem loja de aplicativos:** Basta abrir no navegador do celular e, se desejar, fixar na tela inicial.
* **Interface instantânea:** Após o primeiro carregamento conectado, as telas principais abrem direto do cache local.
* **Rastreabilidade mantida:** Mesmo offline, o sistema registra quem realizou cada anotação e o horário exato do evento.

#### O Que Funciona Offline e o Que Exige Internet
| Operação no RKT | Funciona Offline? | Comportamento |
| :--- | :--- | :--- |
| Abrir a interface do app (após 1º acesso) | **Sim** | Carregada a partir do cache local no navegador. |
| Criar partida com atletas já carregados | **Sim** | Gravada localmente e sincronizada ao reconectar. |
| Anotar placar ponto a ponto e notas | **Sim** | Funciona integralmente sem internet. |
| Consultar partidas já carregadas no aparelho | **Sim** | Histórico recente permanece acessível. |
| Sincronizar dados pendentes | **Não** | Ocorre automaticamente assim que o sinal retorna. |
| Buscar novos atletas ou aprovar cadastros/tutela | **Não** | Exige validação centralizada no servidor. |

#### Leituras Relacionadas
* [PWA offline na quadra: anotação de tênis sem sinal](/artigos/pwa-anotacao-offline-quadras-tenis)
* [Fluxo de anotação em quadra para treinadores](/para-treinadores)
* [Planos e cota inicial gratuita](/planos)
