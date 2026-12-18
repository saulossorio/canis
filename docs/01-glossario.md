# 01. Glossário

Termos usados na documentação e na interface (português) e o nome correspondente no código (inglês). Use sempre estes nomes. Um termo novo entra aqui antes de entrar no código.

## Entidades

| Termo | Nome no código | Definição |
|---|---|---|
| Empresa | `Company` | Organização com a qual a empresa organizadora se relaciona. Fonte de verdade dos dados corporativos. |
| Pessoa | `Person` | Contato profissional cadastrado no Canis. Fonte de verdade dos dados da pessoa. Não é usuário do sistema. |
| Usuário | `User` | Membro da equipe interna que acessa o Canis. Pode estar ligado a uma Pessoa, mas é outra entidade (D-04). |
| Vínculo | `Employment` | Relação entre uma Pessoa e uma Empresa, com cargo, tipo, nível e período. Uma pessoa tem no máximo um vínculo atual. |
| Histórico de e-mail | `PersonEmailHistory` | E-mails anteriores de uma pessoa, guardados para detectar duplicados em importações antigas. |
| Dado financeiro | `CompanyFigure` | Valor anual de faturamento ou investimento em TI de uma empresa, com moeda e fonte. |
| Série de evento | `EventSeries` | Marca de um evento recorrente (por exemplo, "Summit de CIOs"). |
| Edição | `EventEdition` | Uma ocorrência de uma série, com datas e local (por exemplo, "Summit de CIOs 2026"). |
| Participação | `EventParticipation` | Relação entre uma Pessoa e uma Edição, com papel e status de presença. |
| Empresa no evento | `EventCompany` | Relação entre uma Empresa e uma Edição: patrocinadora, expositora, parceira ou apoiadora. |
| Cota de patrocínio | `SponsorTier` | Nível de patrocínio (por exemplo, Master, Ouro, Prata). Lista controlada. |
| Comunidade | `Community` | Grupo permanente de executivos mantido pela empresa organizadora, sem data de fim (D-21). |
| Membro da comunidade | `CommunityMembership` | Relação entre Pessoa e Comunidade, com papel e período. |
| Prêmio | `Award` | Reconhecimento concedido em um ano, opcionalmente ligado a uma edição. |
| Premiado | `AwardRecipient` | Pessoa ou empresa que recebeu um prêmio. |
| Nota | `Note` | Comentário interno com autor e data, anexado a um registro. |
| Solução | `Solution` | Produto ou serviço oferecido por uma empresa, listado no catálogo de soluções. |
| Seguir registro | `RecordFollow` | Escolha de um usuário para receber avisos quando um registro muda. |
| Lista controlada | `Lookup` | Conjunto de valores permitidos para um campo, mantido por Administradores. |
| Papel no módulo | `ModuleRole` | Papel de um usuário em um módulo: Leitor, Editor ou Gestor. |
| Registro de auditoria | `AuditLog` | Entrada imutável que registra quem fez o quê, quando e o que mudou. |
| Importação | `ImportJob` | Execução de uma carga de arquivo, com opções, contagens e resultado por linha. |
| Lista de supressão | `Suppression` | Hashes de e-mails que não podem voltar ao Canis (exclusão a pedido do titular ou oposição). |

## Estados e atributos

| Termo | Nome no código | Definição |
|---|---|---|
| Ativo | `active` | Registro em uso operacional normal. |
| Inativo | `inactive` | Registro existe, mas não deve ser trabalhado (empresa encerrada, pessoa fora do mercado). Exige motivo. |
| Arquivado | `archived` | Fora da operação, visível apenas na área Arquivo. Exige motivo. |
| Excluído | (sem registro) | Removido permanentemente. Pessoas são anonimizadas nas participações (RN-ARQ-004). |
| Afiliação | `affiliation_state` | Situação da pessoa em relação a empresas: `linked` (Empresa), `no_company` (Sem empresa) ou `pending` (Pendente). |
| Sem empresa | `no_company` | Escolha intencional do usuário: a pessoa não tem empresa (por exemplo, consultor independente). |
| Pendente | `pending` | Estado criado apenas pelo sistema quando o vínculo precisa de revisão: importação sem empresa, migração sem vínculo, ou desvinculação com "Revisar depois" (RN-VIN-001). Empresa arquivada não gera Pendente (RN-VIN-006). |
| Atualizado em | `updated_at` | Data da última alteração de qualquer tipo no registro. |
| Verificado em | `verified_at` | Data da última confirmação humana dos dados principais. Base para dado desatualizado (RN-ATU-001). |
| Nunca verificado | `verified_at = null` | Registro sem confirmação humana conhecida. Tratado como Crítico. |
| Saúde do registro | `record_health` | Indicador calculado com três níveis: Crítico, Atenção, Informativo (RN-SAU-001). |
| Fila de revisão | `review_queue` | Tela que lista registros com saúde Crítica ou de Atenção. |
| Não contatar | `do_not_contact` | Marca de oposição do titular. Exclui a pessoa de exportações e ações em lote por padrão. |
| Código do registro | `code` | Identificador legível para humanos: PES-000123, EMP-000045, EVT-000012. |
| Cargo | `job_title` | Título do cargo como a pessoa o descreve (texto livre). |
| Tipo de cargo | `job_type` | Função normalizada (CEO, CIO, CMO...). Lista controlada. |
| Nível | `job_level` | Posição na hierarquia: 1 C-level, 2 Diretoria, 3 Gerência. Lista controlada. |
| Segmento e subsegmento | `segment`, `subsegment` | Setor de atuação da empresa, opcional: 20 segmentos oficiais, cada um com subsegmentos, em `src/lib/segmentos.js`. A CNAE principal indica o segmento (RN-EMP-006). Substitui a Categoria. |
| Tipo de relacionamento | `relationship_type` | Relação da empresa ou da pessoa com a organizadora: Evento, Patrocinador, Fornecedor ou Parceiro, um ou mais. Cada relacionamento da pessoa precisa existir na empresa dela (RN-PES-012). |
| Selo derivado | `derived_badge` | Rótulo calculado a partir de eventos, como "Patrocinador 2025". Não é digitado. |
| Porte | `headcount_band` | Faixa de número de funcionários informada manualmente, com ano de referência. |
| Contatos no Canis | `contact_count` | Número de pessoas com vínculo atual na empresa. Calculado. |
| Aviso de alteração | `change_notification` | E-mail opcional que informa o que mudou em um registro seguido (D-52). |

## Termos de LGPD

| Termo | Definição |
|---|---|
| Titular | Pessoa natural a quem os dados se referem. No Canis, cada Pessoa. |
| Controlador | A empresa organizadora, que decide sobre o tratamento dos dados. |
| Encarregado | Responsável pela comunicação com titulares e ANPD (DPO). Definição ABERTA (Q-10). |
| Legítimo interesse | Base legal proposta para o tratamento de dados de contato B2B (RN-LGP-001). |
| Oposição | Pedido do titular para não ser mais contatado. Gera "Não contatar". |

## Termos técnicos

| Termo | Definição |
|---|---|
| Fatia vertical | Entrega que inclui banco, regra, tela e testes de uma funcionalidade inteira (ver 11). |
| Dry run | Simulação de importação sem gravar dados, usada na pré-visualização. |
| Soft warning | Aviso que não bloqueia o salvamento. |
| Hard block | Validação que impede o salvamento. |
| ADR | Registro de decisão de arquitetura. No Canis, as decisões ficam em 12-registro-de-decisoes.md. |
| Laika | Projeto à parte desde 29/10/2026, nascido como Canis Lite: arquivo HTML único que abre, limpa e exporta planilhas no layout do Canis, com cópia própria das regras (D-58). |
| Regras compartilhadas | Arquivo `src/lib/regras/regras.js` com as listas, as colunas, a detecção de problemas e os critérios de duplicados usados pelo Canis (D-58). |
