---
publishedAt: 2026-11-02
updatedAt: 2026-12-17
---

### 6. Governança de Perfis e Clubes — RKT

#### Visão Geral
O RKT adota um modelo de governança por papéis de acesso, estruturado em torno de clubes, Centros de Treinamento (CTs) e regras estritas de proteção de dados alinhadas à LGPD e ao ECA Digital (Lei nº 15.211/2025).

#### Perfis de Usuário e Responsabilidades

| Papel | Nível de Acesso e Responsabilidade Principal |
| :--- | :--- |
| **Administrador** | Gestão global da infraestrutura, homologação de clubes/CTs, auditoria e parâmetros do sistema. |
| **Anotador** | Cria e gerencia partidas, anota pontos em tempo real, ajusta placar, grava notas de áudio táticas e gera relatórios analíticos. |
| **Treinador** | Acompanha atletas vinculados, anota partidas e visualiza relatórios dos atletas que treina (com ressalva de tutela para menores). |
| **Gestor (Clube/Academia)** | Cadastra treinadores e atletas (provisório no caso de menores até validação parental), administra acessos e vínculos do clube. |
| **Atleta** | Cria próprias partidas (maiores de 18 anos ou contas habilitadas pelo responsável), acompanha histórico e estatísticas pessoais. |
| **Responsável Legal** | Cadastra ou valida menores sob tutela única, indica equipe técnica via convite e gerencia as autorizações de uso. |
| **Espectador** | Acompanha partidas autorizadas em modo somente leitura; vê pseudônimos anonimizados (`Atleta #XXXXXX`) para menores. |

#### Links Protegidos e Sigilo para Espectadores
Para permitir que familiares e convidados acompanhem placares autorizados sem expor dados internos do clube ou do menor:
* **Links protegidos por token:** O acompanhamento ocorre por link específico da partida, sem expor áreas autenticadas do sistema.
* **Isolamento de notas privadas:** O espectador visualiza apenas placar, games e sequência de pontos. Notas táticas e áudios gravados por treinadores permanecem bloqueados e inacessíveis fora do círculo técnico.

#### Proteção de Dados de Menores (LGPD e ECA Digital)
Em conformidade com a Lei Geral de Proteção de Dados (LGPD) e o ECA Digital (Lei nº 15.211/2025):
1. **Privacidade por padrão:** Partidas novas nascem privadas, perfis ficam ocultos nas buscas até autorização explícita e o autocadastro direto de menores de 18 anos é bloqueado.
2. **Tutela única (monotutela) e indicação técnica:** Cada atleta menor opera sob validação ou cadastro de **1 único responsável legal ativo**, que indica a equipe técnica via convite e controla separadamente as autorizações de dados esportivos (`DATA` obrigatório), transmissão (`BROADCAST` opcional) e estatísticas agregadas (`STATS` opcional).
3. **Identidade protegida em visualizações externas:** Em transmissões, links compartilhados ou visualizações por terceiros não envolvidos, o nome do menor é substituído automaticamente pelo pseudônimo **`Atleta #XXXXXX`**.
4. **Supervisão parental contínua:** O responsável acompanha o histórico de acessos do dependente, controla a habilitação do login e recebe aviso antes da maioridade civil (18 anos), quando a tutela é encerrada automaticamente.
5. **Bloqueio de cadastro por treinador autônomo:** Treinadores particulares não cadastram menores diretamente; o vínculo só ocorre mediante cadastro pelo responsável legal ou validação via gestor do CT.

#### Estrutura de Clubes e Centros de Treinamento (CTs)
* **Clube:** Entidade esportiva principal (academia ou clube de tênis).
* **CT (Centro de Treinamento):** Unidade de treinamento operacional vinculada a um clube ou autônoma.

##### Status do Clube / CT
* `Pendente`: Cadastro realizado, aguardando validação administrativa.
* `Ativo`: Entidade homologada e operacional na plataforma.
* `Suspenso`: Entidade inativada temporariamente, bloqueando novas partidas institucionais.

#### Regras de Origem dos Atletas na Escalação
Para evitar que atletas adversários sejam associados incorretamente ao clube do anotador, cada jogador é classificado em uma de quatro opções:

| Categoria | Descrição e Regra de Governança |
| :--- | :--- |
| **Meu clube** | Atleta vinculado ao CT do usuário logado. |
| **Outro clube** | Atleta cadastrado em outro CT; o registro na partida **não cria vínculo** com o clube do anotador. |
| **Sem clube** | Atleta autônomo sem vinculação institucional. |
| **Externo** | Adversário sem conta na plataforma, mantido isolado para contagem do placar. |

#### Contas Avulsas
Treinadores que atuam de forma independente são registrados como contas avulsas: podem anotar partidas e acompanhar atletas autorizados, sem acesso a painéis administrativos de clubes.

#### Leituras Relacionadas
* [LGPD e ECA Digital: dados de atletas menores no tênis](/artigos/governanca-lgpd-protecao-dados-atletas-menores-tenis)
* [Governança de atletas e treinadores para gestores de CT](/para-gestores)
* [Política de Privacidade do RKT](/privacidade)
