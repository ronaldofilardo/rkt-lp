---
publishedAt: 2026-11-02
updatedAt: 2026-12-17
---

### 6. Governança de Perfis e Clubes — RKT

#### Visão Geral
O RKT adota uma arquitetura de governança rigorosa baseada em controle de acesso por papéis (RBAC — *Role-Based Access Control*), estruturada em torno de clubes, Centros de Treinamento (CTs) e políticas estritas de proteção de dados (LGPD e ECA Digital).

#### Matriz de Perfis de Usuário (RBAC Operacional)

| Papel | Sigla | Nível de Acesso e Responsabilidade Principal |
| :--- | :--- | :--- |
| **Administrador** | `ADMIN` | Gestão total da infraestrutura, homologação de clubes/CTs, auditoria e parâmetros do sistema. |
| **Anotador** | `ANNOTATOR` | Cria e gerencia partidas, anota pontos em tempo real, edita placar, grava notas de áudio e gera relatórios analíticos. Motor principal de operação em quadra. |
| **Treinador** | `TREINADOR` | Acompanha atletas vinculados, anota partidas, visualiza relatórios e estatísticas dos atletas que treina (clube ou avulso, com ressalva de tutela para menores). |
| **Gestor (Clube/Academia)** | `GESTOR` | Cadastra treinadores e atletas (provisório no caso de menores até validação parental), gerencia acessos/logins, visualiza e anota partidas do clube e administra vínculos CT-atleta-treinador. |
| **Atleta** | `ATLETA` | Cria próprias partidas, cadastra adversários e acompanha histórico esportivo, ranking e estatísticas pessoais de evolução. |
| **Responsável Legal** | `RESPONSAVEL` | Cadastra menores (monotutela estrita), indica equipe técnica (CT/treinador via convite) e gerencia a tríade de consentimentos (`DATA` obrigatório, `BROADCAST`/`STATS` opcionais). |
| **Espectador** | `VIEWER` | Acompanha partidas ao vivo em modo somente-leitura via link compartilhado ou partidas públicas; vê pseudônimos anonimizados (`Atleta #XXXXXX`) para menores. |

#### Governança de Visualização: Hash SHA-256 e Acompanhante da Partida
Para permitir que pais, familiares e torcedores acompanhem partidas públicas sem comprometer a segurança do ecossistema autenticado, o RKT utiliza links de acompanhamento com **hash SHA-256**:
* **Links Seguros por Token/Hash:** O acesso ao placar público de uma partida não expõe rotas autenticadas do sistema; é intermediado por uma chave hash única de 256 bits gerada para a partida.
* **Isolamento de Dados Confidenciais:** O acompanhante visualiza apenas a pontuação dinâmica e o tempo decorrido. Notas táticas, áudios e observações gravadas pelos treinadores são bloqueados no backend e inacessíveis na rota de visualização.

#### Proteção de Dados de Menores (LGPD & ECA Digital)
Em conformidade com a Lei Geral de Proteção de Dados (LGPD) e o Estatuto da Criança e do Adolescente (ECA Digital):
1. **Monotutela Estrita e Indicação Técnica:** Cada atleta menor opera sob validação ou cadastro de **1 (um) único responsável legal ativo**, que pode indicar a equipe técnica (CT ou treinador via convite) e controlar a tríade de consentimentos (`DATA` obrigatório para operação esportiva; `BROADCAST` opcional para transmissão; `STATS` opcional para estatísticas agregadas).
2. **Anonimização Automática em Feeds Públicos:** Em qualquer transmissão, link compartilhado ou visualização pública aberta, o nome de atletas menores de idade é obrigatoriamente substituído por um pseudônimo anonimizado (ex.: `Atleta #XXXXXX`).
3. **Privacidade por Padrão (*Privacy by Default*):** Partidas envolvendo atletas menores de idade exigem consentimento `BROADCAST` ativo do responsável legal para exibição ao espectador, mantendo notas táticas e áudios bloqueados.
4. **Bloqueio de Cadastro por Treinador Avulso:** Treinadores autônomos não realizam cadastro direto de menores de 18 anos; o vínculo ocorre mediante cadastro prévio pelo responsável legal (com convite à equipe técnica) ou pelo CT após validação parental.

#### Estrutura de Clubes e Centros de Treinamento (CTs)
* **Clube:** Entidade esportiva jurídica principal (ex: Tênis Clube, Academia de Beach Tennis).
* **CT (Centro de Treinamento):** Unidade de treinamento operacional vinculada a um clube ou autônoma.

##### Status do Clube / CT:
* `Pendente`: Cadastro realizado, aguardando validação do suporte ou administrador.
* `Ativo`: Entidade homologada e operacional na plataforma.
* `Suspenso`: Entidade inativada temporariamente (bloqueando a criação de novas partidas).

#### Regras de Vinculação e Proteção de Atletas
Para evitar que atletas adversários sejam associados incorretamente ao clube do anotador, o sistema impõe quatro categorias de vinculação nos slots de jogo:

| Categoria | Descrição e Regra de Governança |
| :--- | :--- |
| **Meu clube** | Atleta vinculado ao CT do usuário logado. Novo atleta criado herda automaticamente estado, cidade e clube do CT. |
| **Outro clube** | Atleta cadastrado em outro CT. Novo atleta criado nessa opção **não recebe vínculo automático** com o CT do anotador. |
| **Sem clube** | Atleta autônomo sem vinculação institucional. |
| **Externo** | Registro de adversários sem conta na plataforma, mantidos em lista reservada para suporte e auditoria. |

#### Contas Avulsas
Profissionais que atuam de forma independente (ex: treinadores autônomos ou personal trainers de tênis) são registrados como **contas avulsas**. Eles possuem permissão para anotar partidas e gerenciar seus atletas, porém sem acesso a painéis de governança de clubes ou aprovação de CTs.

#### Leituras Relacionadas
* [LGPD e ECA Digital: dados de atletas menores no tênis](/artigos/governanca-lgpd-protecao-dados-atletas-menores-tenis)
* [Governança de atletas e treinadores para gestores de CT](/para-gestores)
* [Política de Privacidade do RKT](/privacidade)

--------------------------------------------------------------------------------

*Módulo atômico: 6-governanca-de-perfis-e-clubes.md*
