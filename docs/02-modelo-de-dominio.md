# 02. Modelo de domínio

**Status: DECIDIDO em 13/10/2026 (D-08).** Este arquivo define entidades, campos, relacionamentos e restrições. As regras de comportamento estão em [03-regras-de-negocio.md](03-regras-de-negocio.md) e são citadas pelo ID.

## Princípios
1. **Uma fonte de verdade por dado.** Pessoa guarda dados da pessoa. Empresa guarda dados da empresa. Vínculos ligam as duas.
2. **Listas derivadas nunca são copiadas.** "Funcionários da empresa", "contatos no Canis" e "selos de patrocínio" são consultas. Não existe sincronização para quebrar.
3. **Vínculos formais.** Eventos, comunidades e prêmios são ligados por registro, nunca por texto livre.
4. **Histórico preservado.** Vínculos encerrados, e-mails anteriores, participações e dados financeiros anuais nunca são sobrescritos.
5. **Integridade no banco.** Unicidade e relacionamentos são garantidos por restrições do banco, além das validações da aplicação.

## Diagrama

```mermaid
erDiagram
  COMPANY ||--o{ EMPLOYMENT : "tem"
  PERSON ||--o{ EMPLOYMENT : "tem"
  PERSON ||--o{ PERSON_EMAIL_HISTORY : "teve"
  COMPANY ||--o{ COMPANY_FIGURE : "possui"
  COMPANY ||--o{ EMAIL_DOMAIN_EXCEPTION : "autoriza"
  EVENT_SERIES ||--o{ EVENT_EDITION : "tem"
  EVENT_EDITION ||--o{ EVENT_PARTICIPATION : "recebe"
  PERSON ||--o{ EVENT_PARTICIPATION : "participa"
  EVENT_EDITION ||--o{ EVENT_COMPANY : "recebe"
  COMPANY ||--o{ EVENT_COMPANY : "participa"
  COMMUNITY ||--o{ COMMUNITY_MEMBERSHIP : "tem"
  PERSON ||--o{ COMMUNITY_MEMBERSHIP : "integra"
  AWARD ||--o{ AWARD_RECIPIENT : "concede"
  EVENT_EDITION |o--o{ AWARD : "sedia"
  USER ||--o{ MODULE_ROLE : "recebe"
  USER |o--o| PERSON : "pode ser"
  USER ||--o{ NOTE : "escreve"
  USER ||--o{ AUDIT_LOG : "gera"
  USER ||--o{ IMPORT_JOB : "executa"
  IMPORT_JOB ||--o{ IMPORT_ROW_RESULT : "produz"
  COMPANY ||--o{ SOLUTION : "oferece"
  USER ||--o{ RECORD_FOLLOW : "segue"
```

## Identificadores
- Chave primária: UUID v7 (ordenável por tempo, bom para índices).
- Código legível, sequencial e imutável, exibido na interface e usado em suporte:

| Entidade | Formato |
|---|---|
| Pessoa | PES-000123 |
| Empresa | EMP-000045 |
| Série de evento | SER-000004 |
| Edição | EVT-000012 |
| Comunidade | COM-000003 |
| Importação | IMP-000078 |
| Solução | SOL-000010 |

## Campos comuns
Presentes em Pessoa, Empresa, Série, Edição e Comunidade.

| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `status` | enum: active, inactive, archived | Sim | Padrão `active`. RN-STA-001 |
| `status_reason_id` | lista controlada | Condicional | Obrigatório para inactive e archived. RN-STA-003 |
| `created_at`, `created_by` | data e hora, usuário | Sim | Automático |
| `updated_at`, `updated_by` | data e hora, usuário | Sim | Automático em qualquer alteração |
| `data_source` | texto | Sim | `manual`, `import:IMP-000078` ou `migration:sirius` |
| `sirius_id` | texto | Não | Identificador no Sirius, para rastreio da migração |

## Entidades

### Empresa (`Company`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `id`, `code` | UUID, texto | Sim | Ver Identificadores |
| `trade_name` | texto | Sim | Nome comercial, exibido nas listas |
| `legal_name` | texto | Sim | Razão social. Buscável. Obrigatória desde 20/10/2026 (D-09) |
| `country` | ISO 3166-1 alfa-2 | Sim | RN-FMT-001 |
| `id_type` | lista controlada | Condicional | CNPJ, NIT, RUT, CUIT, RFC, EIN, VAT, Outro. Obrigatório quando há identificação |
| `id_value` | texto | Condicional | Maiúsculas, sem máscara. Obrigatório quando `id_status = informed`. RN-EMP-002 |
| `id_status` | enum: informed, missing, not_available, legacy_invalid | Sim | `missing`: sem identificação, permitido com advertência desde 21/10/2026 (RN-EMP-001). `not_available` só fora do Brasil (RN-EMP-005). `legacy_invalid` só pela migração (10) |
| `id_unavailable_reason` | texto | Condicional | Obrigatório quando `not_available` |
| `segment_id`, `subsegment_id` | ids de os 20 segmentos oficiais e os subsegmentos, em `src/lib/segmentos.js` | Não | RN-EMP-006. O subsegmento é do segmento |
| `cnae` | texto, 7 dígitos | Não | CNAE principal (CIIU na Colômbia). Não aparece na tela: indica o segmento (RN-EMP-006) |
| `relationship_type_ids` | lista controlada, um ou mais | Sim | RN-EMP-007 |
| `financials_undisclosed` | booleano | Não | Não divulga dados financeiros. Vem do Sirius; decidido em 22/10/2026 (D-17) |
| `website` | URL | Não | RN-FMT-005 |
| `email_domains` | lista de textos | Não | Derivado do site mais domínios extras. Usado em RN-PES-010 |
| `description` | texto | Não | Resumo do negócio |
| `summary_note` | texto curto | Não | Resumo interno fixo. Notas históricas ficam em `Note` (RN-NOT-001) |
| `headcount_band_id` | lista controlada | Não | RN-EMP-009 |
| `headcount_year` | inteiro | Condicional | Obrigatório quando há faixa de porte |
| `address_*` | textos | Não | street, number, complement, district, city, state, postal_code. RN-FMT-002 |
| `phone` | E.164 | Não | RN-FMT-003 |
| `linkedin_url` | URL | Não | RN-FMT-004 |
| `verified_at` | data e hora | Não | RN-ATU-001 |
| Campos comuns | | | |

### Dado financeiro (`CompanyFigure`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `company_id` | referência | Sim | |
| `metric` | enum: net_revenue, gross_revenue, it_investment, it_capex | Sim | Receita líquida, Faturamento bruto, Investimento em TI (CAPEX e OPEX), Investimento em TI (CAPEX). Só o essencial, com os nomes explícitos do Vezen (D-59 item 17, 02/12/2026); o Vezen faz os cálculos financeiros. Substitui a lista de dez métricas de 21 e 22/10/2026 (D-17) |
| `year` | inteiro | Sim | Entre 1990 e o ano atual |
| `amount` | decimal (18,2) | Sim | Nunca ponto flutuante |
| `currency` | ISO 4217 | Sim | Padrão: moeda do país da empresa (Q-20). Sem conversão no R1 |
| `source_id` | lista controlada | Sim | Relatório publicado, Informado pela empresa, Estimativa interna, Fonte de mercado |
| `confidence` | enum: high, medium, low | Sim | Alta, Média, Baixa |
| `notes` | texto | Não | |

Único por (`company_id`, `metric`, `year`). RN-EMP-008. A porcentagem de investimento em TI não é guardada nem calculada no Canis: o cálculo fica no Vezen, que é quem calcula dados financeiros (D-59 item 18, que substitui essa parte de D-17).

### Pessoa (`Person`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `id`, `code` | UUID, texto | Sim | |
| `first_name` | texto | Sim | RN-PES-001 |
| `last_name` | texto | Sim | RN-PES-001 |
| `email` | texto sem distinção de maiúsculas | Sim | E-mail atual. RN-PES-002, RN-PES-003 |
| `email_exception_reason` | texto | Condicional | Quando um Gestor autoriza domínio pessoal. RN-PES-003 |
| `gender` | lista controlada | Não | RN-PES-006 (D-16) |
| `salutation` | lista controlada | Não | Derivada do gênero, ajustável (D-16) |
| `language` | ISO 639-1 | Não | Idioma preferido de comunicação |
| `reach_id` | lista controlada | Não | Nacional, Internacional |
| `relationship_type_ids` | lista controlada, um ou mais | Não | Mesma lista da empresa. Cada valor precisa existir na empresa do vínculo atual (RN-PES-012) |
| `business_phone` | E.164 | Não | Telefone comercial. RN-PES-008, RN-FMT-003 |
| `mobile_phone` | E.164 | Não | Celular, inclusive WhatsApp. RN-PES-008, RN-FMT-003 |
| `linkedin_url` | URL | Não | RN-FMT-004 |
| `affiliation_state` | enum: linked, no_company, pending | Sim | RN-VIN-001 |
| `do_not_contact` | booleano | Sim | Padrão falso. RN-LGP-005 |
| `dnc_at`, `dnc_source`, `dnc_reason` | data, texto, texto | Condicional | Obrigatórios quando `do_not_contact` |
| `summary_note` | texto curto | Não | Resumo interno fixo |
| `verified_at` | data e hora | Não | RN-ATU-001 |
| Campos comuns | | | |

### Histórico de e-mail (`PersonEmailHistory`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `person_id` | referência | Sim | |
| `email` | texto sem distinção de maiúsculas | Sim | Continua participando da detecção de duplicados (RN-DUP-001) |
| `valid_from`, `valid_to` | datas | Sim | |

### Vínculo (`Employment`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `person_id`, `company_id` | referências | Sim | |
| `job_title` | texto | Sim | Cargo como a pessoa descreve. RN-VIN-003 |
| `job_type_id` | lista controlada | Não | RN-VIN-005 |
| `job_level_id` | lista controlada | Não | RN-VIN-005 |
| `start_date` | data | Não | |
| `end_date` | data | Condicional | Obrigatória quando `is_current = false` |
| `is_current` | booleano | Sim | No máximo um verdadeiro por pessoa. RN-VIN-002 |

### Série de evento (`EventSeries`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `id`, `code` | UUID, texto | Sim | |
| `name` | texto | Sim | Único |
| `description` | texto | Não | |
| Campos comuns | | | |

### Edição (`EventEdition`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `id`, `code` | UUID, texto | Sim | |
| `series_id` | referência | Sim | |
| `name` | texto | Sim | Ex.: "Summit de CIOs 2026" |
| `start_date`, `end_date` | datas | Sim | Fim maior ou igual ao início |
| `city`, `country` | texto, ISO 3166-1 | Sim | Online: cidade opcional |
| `venue` | texto | Não | Local |
| `format` | enum: in_person, online, hybrid | Sim | Presencial, Online, Híbrido |
| `edition_status` | enum: planned, confirmed, held, cancelled | Sim | Planejada, Confirmada, Realizada, Cancelada |
| `description` | texto | Não | |
| Campos comuns | | | |

### Participação (`EventParticipation`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `edition_id`, `person_id` | referências | Sim | |
| `role_id` | lista controlada | Sim | RN-EVT-002 |
| `attendance_status` | enum | Sim | Convidado, Inscrito, Confirmado, Presente, Ausente, Cancelado |
| `company_id_at_event` | referência | Não | Preenchido automaticamente com o vínculo atual na data. RN-EVT-003 |
| `job_title_at_event` | texto | Não | Idem |
| `notes` | texto | Não | |

Único por (`edition_id`, `person_id`, `role_id`).

### Empresa no evento (`EventCompany`)
| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `edition_id`, `company_id` | referências | Sim | |
| `role` | enum: sponsor, exhibitor, partner, supporter | Sim | Patrocinadora, Expositora, Parceira, Apoiadora |
| `tier_id` | lista controlada | Não | Cota de patrocínio. Q-21 |
| `amount`, `currency` | decimal, ISO 4217 | Não | Acesso restrito (DECIDIDO, Q-12). Proposta: Gestor e Admin. RN-EVT-007 |
| `notes` | texto | Não | |

Único por (`edition_id`, `company_id`, `role`).

### Comunidade (`Community`) e membro (`CommunityMembership`)
**DECIDIDO (D-21):** comunidade é um grupo permanente, sem data de fim. Modelo:

| Entidade | Campos |
|---|---|
| `Community` | `id`, `code`, `name` (único), `description`, `owner_user_id`, campos comuns |
| `CommunityMembership` | `community_id`, `person_id`, `role` (member, leader, curator), `since`, `until` |

### Prêmio (`Award`) e premiado (`AwardRecipient`)
**PROPOSTO (D-22).** Mesma release dos eventos.

| Entidade | Campos |
|---|---|
| `Award` | `id`, `name`, `category`, `year`, `edition_id` (opcional), `granting_org` (opcional) |
| `AwardRecipient` | `award_id`, `person_id` ou `company_id` (exatamente um dos dois) |

### Solução (`Solution`)
**PROPOSTO (D-53).** Campos finais a definir a partir do Sirius (Q-32).

| Campo | Tipo | Obrig. | Observação |
|---|---|---|---|
| `id`, `code` | UUID, texto | Sim | |
| `company_id` | referência | Sim | Empresa que oferece a solução |
| `name` | texto | Sim | Único por empresa |
| `category_id` | lista controlada | Não | Categoria de solução (a definir) |
| `description` | texto | Não | |
| Campos comuns | | | |

### Seguir registro (`RecordFollow`) e preferência de aviso (`NotificationPreference`)
**PROPOSTO (D-52).**

| Entidade | Campos |
|---|---|
| `RecordFollow` | `user_id`, `entity_type`, `entity_id`, `created_at`. Único por usuário e registro |
| `NotificationPreference` | `user_id`, `enabled` (padrão falso), `frequency` (immediate, daily_digest; padrão daily_digest) |

### Nota (`Note`)
| Campo | Tipo | Observação |
|---|---|---|
| `entity_type`, `entity_id` | texto, referência | Pessoa, Empresa, Edição ou Comunidade |
| `body` | texto | Até 5.000 caracteres |
| `author_id` | usuário | |
| `created_at`, `edited_at` | data e hora | Edição permitida ao autor por 15 minutos. RN-NOT-001 |

### Usuário (`User`) e papel (`ModuleRole`)
| Entidade | Campos |
|---|---|
| `User` | `id`, `email` (único), `name`, `is_admin`, `user_status` (invited, active, disabled), `person_id` (opcional), `last_login_at` |
| `ModuleRole` | `user_id`, `module` (people, companies, events, communities), `role` (viewer, editor, manager), `can_export` |

Credenciais, sessões e chaves de acesso ficam nas tabelas da biblioteca de autenticação (D-05). Ver [06-acesso-e-permissoes.md](06-acesso-e-permissoes.md).

### Auditoria, importação e LGPD
| Entidade | Campos |
|---|---|
| `AuditLog` | `id`, `occurred_at`, `user_id`, `action`, `entity_type`, `entity_id`, `changes` (antes e depois por campo), `context` (IP, navegador, importação) |
| `ImportJob` | `id`, `code`, `user_id`, `entity`, `file_name`, `options`, `job_status`, contagens, `started_at`, `finished_at` |
| `ImportRowResult` | `job_id`, `row_number`, `outcome` (created, updated, skipped, error, duplicate), `record_id`, `messages` |
| `Suppression` | `email_hash` (HMAC com chave secreta do e-mail normalizado), `reason`, `created_at` |
| `DataSubjectRequest` | `id`, `request_type`, `received_at`, `channel`, `person_ref`, `handled_by`, `closed_at`, `notes` |
| `BlockedEmailDomain` | `domain`, `source` (lista pública, manual) |
| `EmailDomainException` | `company_id`, `domain`, `created_by`, `reason` |

## Listas controladas
Mantidas por Administradores em Configurações. Valores iniciais propostos:

Os valores desta tabela também estão em `src/lib/regras/regras.js` (LISTAS), a fonte usada pelo Canis. O teste das regras falha se a tabela e o código divergirem (D-58).

| Lista | Valores iniciais | Status |
|---|---|---|
| Segmento e subsegmento da empresa | Os 20 segmentos oficiais, com os subsegmentos, a tabela CNAE → subsegmento e a equivalência das categorias antigas, em `src/lib/segmentos.js`, o único lugar para mudá-los. Fora desta tabela para não haver duas cópias | DECIDIDO em 17/12/2026 pelo dono do produto (substitui a Categoria) |
| Tipo de relacionamento | Evento, Patrocinador, Fornecedor, Parceiro | DECIDIDO em 20/10/2026 (D-28, Q-21): os quatro valores do novo EVE, os mesmos que a operação pediu (SIR-102). Um ou mais por empresa (RN-EMP-007) e por pessoa (RN-PES-012) |
| Tipo de identificação | CNPJ, NIT, RUT, CUIT, RFC, EIN, VAT, Outro | PROPOSTO |
| Tipo de cargo | CEO, COO, CFO, CIO, CTO, CISO, CDO, CMO, CHRO, Diretor, Gerente, Coordenador, Especialista, Outro | PROPOSTO (Q-08) |
| Nível | 1: C-level, 2: Diretoria, 3: Gerência, demais a definir | Significado DECIDIDO (hierarquia). Valores PROPOSTOS (Q-08) |
| Alcance | Nacional, Internacional | Da v0.1 |
| Papel em evento | Participante, Palestrante, Moderador, Convidado, Executivo patrocinador, Jurado, Imprensa | PROPOSTO |
| Status de presença | Convidado, Inscrito, Confirmado, Presente, Ausente, Cancelado | PROPOSTO |
| Cota de patrocínio | A definir | ABERTO (Q-21) |
| Motivo de status | Duplicado, Empresa encerrada, Empresa adquirida ou incorporada, Saiu do mercado, Pedido do titular (LGPD), Dado inválido, Falecido, Aposentado, Outro | PROPOSTO. Falecido e Aposentado vêm do protótipo (D-58) |
| Faixa de porte | 1 a 49, 50 a 249, 250 a 999, 1.000 a 4.999, 5.000 ou mais | PROPOSTO |
| Métrica financeira | Receita líquida, Faturamento bruto, Investimento em TI (CAPEX e OPEX), Investimento em TI (CAPEX) | DECIDIDO em 02/12/2026 (D-59 item 17): só o essencial, nomes como no Vezen. Substitui a lista de 21 e 22/10/2026 (D-17) |
| Moeda | BRL, ARS, CLP, COP, MXN, PEN, USD | PROPOSTO. As do protótipo; padrão: a do país da empresa (Q-20) |
| Fonte do dado financeiro | Relatório publicado, Informado pela empresa, Estimativa interna, Fonte de mercado, Migração Sirius | PROPOSTO. Migração Sirius só em dados migrados (10) |
| Confiança do dado financeiro | Alta, Média, Baixa | PROPOSTO (D-17) |
| Papel na comunidade | Membro, Líder, Curador | PROPOSTO |
| Gênero | Feminino, Masculino, Outro, Prefiro não informar | PROPOSTO (D-16) |
| Saudação | Prezado, Prezada, Prezado(a) | PROPOSTO (D-16) |
| Afiliação | Empresa, Sem empresa | PROPOSTO (RN-VIN-001). Valores da coluna `afiliacao` (08 §2) |
| Idioma | Português, Inglês, Espanhol | PROPOSTO (RN-FMT-006). Valores do protótipo |
| Status | Ativo, Inativo, Arquivado | Valores DECIDIDOS na v0.1 (RN-STA-001) |
| Categoria de solução | A definir a partir do Sirius | ABERTO (Q-32) |

Valores de lista não são excluídos quando já usados: são desativados e deixam de aparecer para novos cadastros.

## Restrições de integridade no banco
| Restrição | Implementação |
|---|---|
| E-mail único entre pessoas, sem distinção de maiúsculas | Índice único sobre e-mail normalizado. Verificação cruzada com `PersonEmailHistory` na aplicação e em gatilho |
| Empresa única por identificação | Índice único (`country`, `id_type`, `id_value`) onde `id_status = informed` |
| Um vínculo atual por pessoa | Índice único parcial em `Employment(person_id)` onde `is_current` |
| Um valor por empresa, métrica e ano | Índice único em `CompanyFigure` |
| Participação sem repetição | Índice único (`edition_id`, `person_id`, `role_id`) |
| Relacionamentos | Chaves estrangeiras com `RESTRICT` na exclusão |
| Anos e datas válidos | Restrições CHECK (ano entre 1990 e ano atual, fim maior ou igual ao início) |
| Valores monetários | `numeric(18,2)` |
| Datas e horas | `timestamptz`, gravadas em UTC |
| Premiado com exatamente um alvo | CHECK: `person_id` ou `company_id`, nunca os dois |

## Dados derivados (nunca armazenados como cópia)
| Dado | Origem |
|---|---|
| Funcionários da empresa | Vínculos atuais da empresa |
| Contatos no Canis | Contagem de vínculos atuais |
| Selos de relacionamento ("Patrocinador 2025") | `EventCompany` |
| Comunidades de um participante no evento | `CommunityMembership` |
| Saúde do registro | Regras RN-SAU-002 aplicadas na consulta |
| Idade da verificação | `verified_at` comparado com a data atual |
