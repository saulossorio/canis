# 04. Requisitos funcionais

Cada requisito tem ID, release e critérios de aceite (CA) no formato **Dado / Quando / Então**. Requisitos marcados "CA a detalhar" precisam de critérios completos antes de entrar em desenvolvimento. Todo CA vira pelo menos um teste automatizado com o mesmo ID (ver [09-arquitetura-tecnica.md](09-arquitetura-tecnica.md)).

Status geral deste arquivo: **PROPOSTO**. Releases conforme D-03.

## Pessoas (PES)

### RF-PES-001 Criar pessoa · R1
Regras: RN-PES-001 a RN-PES-010, RN-VIN-001, RN-VIN-003, RN-DUP-002.
- **CA-1** Dado um Editor de Pessoas, quando preenche nome, sobrenome, e-mail corporativo válido, escolhe "Empresa", seleciona uma empresa, informa o cargo e salva, então a pessoa é criada com código PES, aparece na lista de Ativos e na aba Pessoas da empresa, e "Verificado em" recebe a data e hora atuais.
- **CA-2** Dado que `ana@acme.com` pertence a PES-000123, quando o usuário tenta salvar outra pessoa com `Ana@Acme.com`, então o salvamento é bloqueado e o campo mostra "E-mail já cadastrado: pertence a Ana Souza (PES-000123)" com link para o registro.
- **CA-3** Dado que `ana.velha@acme.com` está no histórico de e-mails de PES-000123, quando alguém tenta cadastrar esse e-mail, então o salvamento é bloqueado com a mesma mensagem.
- **CA-4** Dado um e-mail `@gmail.com` e uma empresa sem exceção para gmail.com, quando o Editor salva, então o salvamento é bloqueado e o campo mostra "Use o e-mail corporativo. gmail.com é um provedor pessoal."
- **CA-5** Dado o mesmo caso, quando um Gestor marca "Autorizar e-mail pessoal" e escreve uma justificativa, então a pessoa é salva e a auditoria registra a justificativa.
- **CA-6** Dado um formulário sem escolha de afiliação, quando o usuário salva, então o salvamento é bloqueado e o campo de afiliação mostra "Escolha uma empresa ou marque Sem empresa".
- **CA-7** Dado o nome "Ana" e sobrenome vazio, quando salva, então o salvamento é bloqueado no campo sobrenome.
- **CA-8** Dado que já existe "Ana Souza" com vínculo atual na Acme, quando outro usuário cadastra "Ana Souza" na Acme, então aparece o aviso de possível duplicado com link, e o salvamento continua permitido.

### RF-PES-002 Editar pessoa · R1
- **CA-1** Dado uma pessoa verificada em 01/01/2023, quando um Editor altera o cargo e salva, então "Atualizado em" e "Verificado em" recebem a data e hora atuais.
- **CA-2** Dado a mesma pessoa, quando o Editor altera apenas o idioma, então só "Atualizado em" muda.
- **CA-3** Dado uma pessoa com e-mail `ana@acme.com`, quando o e-mail muda para `ana@beta.com`, então `ana@acme.com` aparece no histórico de e-mails com data de fim.
- **CA-4** Dado alterações não salvas, quando o usuário tenta sair do formulário, então o sistema pede confirmação para descartar.

### RF-PES-003 Ver detalhe da pessoa · R1
Cabeçalho com nome, código, status, saúde, "Atualizado em", "Verificado em" e ações. Abas: Dados, Vínculos, Eventos (R2), Comunidades (R2), Notas, Histórico. Abre como painel lateral a partir da lista e como página inteira. CA a detalhar.

### RF-PES-004 Listar, buscar, filtrar e ordenar pessoas · R1
- **CA-1** Dado a pessoa "João Conceição", quando o usuário busca "joao conc", então ela aparece nos resultados.
- **CA-2** Dado o filtro "Empresa está vazio", quando aplicado, então a lista mostra apenas pessoas Sem empresa e Pendentes, e um chip "Empresa: está vazio ×" fica visível.
- **CA-3** Dado dois filtros ativos, quando o usuário clica em "Limpar tudo", então a lista volta ao padrão (Ativos, sem filtros).
- **CA-4** Dado filtros e ordenação aplicados, quando o usuário copia o endereço da página e abre em outra aba, então a mesma visualização aparece.
- **CA-5** Dado 1.000.000 de pessoas na base, quando o usuário busca por sobrenome, então a primeira página de resultados aparece em menos de 1 segundo no percentil 95 (NFR-03).

### RF-PES-005 Trocar a pessoa de empresa · R1
- **CA-1** Dado Ana com vínculo atual na Acme, quando um Editor seleciona a Beta como nova empresa, informa o cargo e salva, então o vínculo com a Acme recebe data de fim de hoje, o vínculo com a Beta vira o atual, e os dois aparecem na aba Vínculos.
- **CA-2** Dado a troca acima, então Ana deixa de aparecer em Pessoas da Acme e aparece em Ex-funcionários da Acme.

### RF-PES-006 Desvincular pessoa · R1
- **CA-1** Dado Ana vinculada à Acme, quando um Editor clica em Desvincular, então o sistema pergunta "Sem empresa" ou "Revisar depois". Escolhendo "Revisar depois", Ana fica Pendente e entra na fila de revisão.

### RF-PES-007 Confirmar dados · R1
- **CA-1** Dado uma pessoa com saúde Crítica por falta de verificação, quando um Editor clica em "Confirmar dados", então "Verificado em" recebe a data atual, o problema some e a auditoria registra a confirmação.

### RF-PES-008 Arquivar pessoa · R1
- **CA-1** Dado uma pessoa Ativa, quando um Editor escolhe Arquivar e um motivo, então a pessoa sai da lista e aparece um aviso com "Desfazer" por cerca de 8 segundos.
- **CA-2** Dado o aviso visível, quando o Editor clica em Desfazer, então a pessoa volta ao status anterior e nada fica registrado como arquivamento, exceto na auditoria.

### RF-PES-009 Marcar "Não contatar" · R1
- **CA-1** Dado uma pessoa marcada como Não contatar, quando um usuário exporta a lista, então ela fica fora do arquivo por padrão, e só um Gestor pode incluí-la marcando a opção correspondente.

### RF-PES-010 Ações em lote · R1 e R2
R1: arquivar selecionados, exportar selecionados. R2: adicionar a edição de evento, adicionar a comunidade. CA a detalhar.

## Empresas (EMP)

### RF-EMP-001 Criar empresa · R1
Regras: RN-EMP-001 a RN-EMP-011.
- **CA-1** Dado um CNPJ alfanumérico com dígitos verificadores corretos (vetores de teste do simulador oficial da Receita), quando o Editor salva, então a empresa é criada.
- **CA-2** Dado o mesmo CNPJ com um dígito verificador alterado, quando salva, então o campo mostra "CNPJ inválido: dígito verificador não confere".
- **CA-3** Dado um CNPJ já cadastrado, quando salva, então o salvamento é bloqueado com link para a empresa existente.
- **CA-4** Dado um CNPJ com a mesma raiz de EMP-000045, quando salva, então aparece o aviso de possível filial e o salvamento continua permitido.
- **CA-5** Dado país Brasil, quando o usuário tenta marcar identificação "Não disponível", então a opção não aparece.
- **CA-6** Dado uma empresa recém-criada sem pessoas, então sua saúde é Informativo ("Sem contatos no Canis"), nunca Crítica.

### RF-EMP-002 Criar empresa durante o cadastro de pessoa · R1
- **CA-1** Dado o formulário de pessoa preenchido, quando o usuário digita "Acme Nova" no campo empresa e escolhe "Criar empresa 'Acme Nova'", então abre um painel lateral só com os campos obrigatórios da empresa, com "Acme Nova" já no nome comercial.
- **CA-2** Dado o painel salvo com sucesso, então o painel fecha, a empresa fica selecionada na pessoa e todos os campos da pessoa continuam preenchidos.
- **CA-3** Dado que o painel é cancelado, então o formulário da pessoa continua intacto.

### RF-EMP-003 Editar empresa · R1
Mesmas regras de "Atualizado em" e "Verificado em" da pessoa (RN-ATU-002). CA a detalhar.

### RF-EMP-004 Ver detalhe da empresa · R1
Abas: Dados, Pessoas (vínculos atuais), Ex-funcionários, Dados financeiros, Eventos (R2), Notas, Histórico. Cabeçalho mostra selos derivados, porte e contatos no Canis. CA a detalhar.

### RF-EMP-005 Dados financeiros anuais · R1
- **CA-1** Dado uma empresa com faturamento de 2024, quando o Editor adiciona faturamento de 2025, então os dois anos aparecem na tabela e 2024 não muda.
- **CA-2** Dado faturamento de 2024 já informado, quando o Editor tenta adicionar outro faturamento de 2024, então o sistema bloqueia e oferece editar o valor existente.
- **CA-3** Dado três ou mais anos de uma métrica, então aparece um gráfico de evolução ao lado da tabela.

### RF-EMP-006 Listar, buscar e filtrar empresas · R1
Busca por nome comercial, razão social, identificação e código. Filtros por status, segmento, subsegmento, tipo de relacionamento, país, saúde, porte, selo de evento (R2). CA a detalhar, seguindo o padrão de RF-PES-004.

### RF-EMP-007 Adicionar funcionário a partir da empresa · R1
- **CA-1** Dado a página da Acme, quando o usuário clica em "Adicionar funcionário", então pode buscar uma pessoa existente para vincular ou abrir o cadastro de pessoa com a Acme já selecionada (RN-VIN-008).

### RF-EMP-008 Arquivar ou inativar empresa · R1
- **CA-1** Dado a Acme com 10 pessoas vinculadas, quando um Editor arquiva a Acme, então as 10 pessoas continuam com vínculo e passam a mostrar o aviso "Empresa arquivada".

### RF-EMP-009 Exceções de domínio de e-mail · R1
- **CA-1** Dado um Gestor na página da Acme, quando adiciona gmail.com como domínio autorizado com justificativa, então pessoas vinculadas à Acme podem ser salvas com e-mail gmail.com.

## Duplicidade (DUP)

### RF-DUP-001 Avisos de possível duplicado no formulário · R1
Regras: RN-DUP-002. CA em RF-PES-001 CA-8 e RF-EMP-001 CA-4.

### RF-DUP-002 Marcar "Não é duplicado" · R1
- **CA-1** Dado um aviso de duplicado entre EMP-000010 e EMP-000011, quando o usuário marca "Não é duplicado", então o aviso não aparece mais para esse par, em nenhum dos dois registros.

### RF-DUP-003 Mesclar registros · R2
Regras: RN-DUP-004. CA a detalhar.

## Revisão (REV)

### RF-REV-001 Fila de revisão · R1
- **CA-1** Dado pessoas com problemas Críticos e de Atenção, quando o usuário abre Revisão, então vê a lista com contagem por tipo de problema e pode filtrar por um tipo.
- **CA-2** Dado uma pessoa Pendente na fila, quando o Editor a vincula a uma empresa, então ela sai da fila sem ação adicional.
- **CA-3** O item Revisão na navegação mostra a contagem de registros Críticos.

## Arquivo (ARQ)

### RF-ARQ-001 Área Arquivo · R1
Lista registros arquivados de todos os módulos com filtro por módulo, motivo e tempo arquivado. Gestor restaura. Admin exclui. CA a detalhar.

### RF-ARQ-002 Exclusão permanente · R1
- **CA-1** Dado um Admin na área Arquivo, quando escolhe excluir PES-000123, então precisa digitar o nome completo da pessoa para habilitar o botão.
- **CA-2** Após a exclusão, a pessoa não existe mais, suas participações aparecem como "Participante removido", e um novo cadastro ou importação com o mesmo e-mail é bloqueado pela lista de supressão.
- **CA-3** Dado uma empresa com vínculos encerrados, quando o Admin tenta excluí-la, então a ação é bloqueada com a explicação e o número de vínculos.

## Eventos (EVT) · R1 (D-03 revisado)

| ID | Requisito |
|---|---|
| RF-EVT-001 | Criar, editar, listar e arquivar séries de eventos |
| RF-EVT-002 | Criar, editar, listar e arquivar edições, com filtros por série, ano, cidade, formato e status |
| RF-EVT-003 | Adicionar participantes pela página da edição (busca) e em lote a partir da lista de pessoas |
| RF-EVT-004 | Atualizar status de presença de vários participantes de uma vez |
| RF-EVT-005 | Ligar empresas à edição como patrocinadoras, expositoras, parceiras ou apoiadoras, com cota |
| RF-EVT-006 | Aba Eventos na pessoa e na empresa, com histórico por edição |

- **RF-EVT-003 CA-1** Dado Ana vinculada à Acme como CIO, quando é adicionada à edição 2026, então a participação guarda Acme e CIO. Dado que Ana muda para a Beta em 2027, então a participação de 2026 continua mostrando Acme e CIO.
- **RF-EVT-003 CA-2** Dado 50 pessoas selecionadas em uma lista filtrada, quando o usuário escolhe "Adicionar à edição" com papel Participante e status Convidado, então as 50 participações são criadas e as que já existiam com o mesmo papel são ignoradas e informadas.

## Comunidades (COM) · R1 (D-03 revisado)
| ID | Requisito |
|---|---|
| RF-COM-001 | Criar, editar, listar e arquivar comunidades |
| RF-COM-002 | Adicionar e remover membros, com papel e período, individualmente e em lote |

Comunidade é grupo permanente (D-21). CA a detalhar.

## Prêmios (PRE) · mesma release dos eventos
RF-PRE-001 Cadastrar prêmios e premiados (D-22). CA a detalhar.

## Soluções (SOL) · R1
| ID | Requisito |
|---|---|
| RF-SOL-001 | Aba Soluções na empresa: adicionar, editar e arquivar soluções |
| RF-SOL-002 | Catálogo de soluções: lista com busca por nome e filtros por categoria e empresa, com exportação |

- **RF-SOL-001 CA-1** Dado a Acme, quando um Editor adiciona a solução "Acme Cloud", então ela aparece na aba Soluções da Acme e no catálogo.
- **RF-SOL-001 CA-2** Dado a Acme já com "Acme Cloud", quando alguém tenta adicionar outra solução com o mesmo nome na Acme, então o salvamento é bloqueado.

## Avisos de alteração (NTF) · R2
| ID | Requisito |
|---|---|
| RF-NTF-001 | Botão Seguir e Deixar de seguir no cabeçalho de pessoa, empresa, edição e comunidade |
| RF-NTF-002 | Preferências no menu do usuário: ligar ou desligar avisos, escolher na hora ou resumo diário, ver a lista de registros seguidos |
| RF-NTF-003 | Envio dos avisos por e-mail conforme RN-NTF-001 a RN-NTF-005 |

- **RF-NTF-003 CA-1** Dado Ana seguindo a Acme com resumo diário, quando Bruno altera o site da Acme, então no dia seguinte Ana recebe um e-mail com "Site: acme.com.br para acme.com", autor Bruno, data e link.
- **RF-NTF-003 CA-2** Dado Ana seguindo a Acme, quando a própria Ana altera a Acme, então ela não recebe aviso.
- **RF-NTF-003 CA-3** Dado Carlos sem permissão para valores de patrocínio, quando o valor de patrocínio da Acme muda, então o aviso de Carlos não mostra o valor.

## Notas (NOT) · R1
- **RF-NOT-001 CA-1** Dado uma nota criada há 10 minutos, o autor pode editá-la. Após 15 minutos, o botão de editar não aparece mais.
- **RF-NOT-001 CA-2** Adicionar uma nota não altera "Verificado em".

## Busca global e visualizações (GER)
| ID | Release | Requisito |
|---|---|---|
| RF-GER-001 | R1 | Paleta de comandos (Ctrl+K ou Cmd+K): buscar pessoa, empresa, edição ou comunidade por nome, e-mail, identificação ou código; criar pessoa; criar empresa |
| RF-GER-002 | R1 | Visualizações pré-definidas por módulo, como "Sem empresa", "Críticos" e "Verificados há mais de 2 anos" |
| RF-GER-003 | MVP | Visualizações salvas pessoais (filtros, colunas, ordenação). Subiu de R2 em 13/10/2026 (D-56): substitui o gerador de relatórios do Sirius, desativado por não funcionar (SIR-163 a SIR-165) |
| RF-GER-004 | R3 | Painel com indicadores de qualidade e relacionamento (ver 00, indicadores de sucesso) |
| RF-GER-005 | MVP | Busca avançada por módulo: construtor de condições com grupos E / OU, vários valores em campo de texto e condições sobre entidades relacionadas, como empresa pelas pessoas e vínculos dela ou pela participação em edições (D-56) |
| RF-GER-006 | MVP | Contagem agrupada da lista filtrada por um campo de lista, exibida na tela e exportável (D-56) |
| RF-GER-007 | R1 | Consultas salvas com parâmetros, escritas por quem desenvolve e executadas pelo usuário sem escrever SQL. Só se a busca avançada se mostrar insuficiente no uso (D-56) |

- **RF-GER-005 CA-1** Dado um filtro por um campo cuja coluna está oculta, quando a busca é aplicada, então ela funciona normalmente (SIR-157).
- **RF-GER-005 CA-2** Dado uma busca com grupos E / OU, quando a visualização é salva, então os grupos são restaurados ao reabri-la.
- **RF-EXP-001 CA-1** Dado uma visualização com filtros aplicados, quando ela é exportada, então o número de linhas do arquivo é igual à contagem exibida na tela (SIR-143).
- **RF-EXP-001 CA-2** Telefones e identificações são exportados como texto, sem notação científica e sem células mescladas (SIR-142).

## Configurações (CFG) · R1
| ID | Requisito |
|---|---|
| RF-CFG-001 | Usuários: convidar, definir papéis por módulo e permissão de exportação, desativar ([06-acesso-e-permissoes.md](06-acesso-e-permissoes.md)) |
| RF-CFG-002 | Listas controladas: adicionar, renomear, desativar valores |
| RF-CFG-003 | Domínios de e-mail bloqueados e usuários de e-mail de função |
| RF-CFG-004 | Limites configuráveis: dias de Atenção e Crítico, similaridade de duplicados |

## Auditoria (AUD) · R1
RF-AUD-001 Aba Histórico em cada registro, visível para Gestor e Admin, com quem, quando, ação e valores antes e depois. Regras em [07-lgpd-e-governanca.md](07-lgpd-e-governanca.md).

## LGPD (LGP)
| ID | Release | Requisito |
|---|---|---|
| RF-LGP-001 | R1 | Marcar e desmarcar "Não contatar" com data, origem e motivo (RF-PES-009) |
| RF-LGP-002 | R1 | Exclusão permanente com supressão (RF-ARQ-002) |
| RF-LGP-003 | R2 | Exportar todos os dados de um titular em um arquivo, para pedidos de acesso. No R1, o pedido é atendido manualmente pelo Admin |
| RF-LGP-004 | R2 | Registro de solicitações de titulares (tipo, data, responsável, conclusão) |

## Importação e exportação (IMP, EXP)
| ID | Release | Requisito |
|---|---|---|
| RF-IMP-001 | MVP | Assistente de importação com mapeamento, simulação, opções e resumo ([08-importacao-e-exportacao.md](08-importacao-e-exportacao.md)). Subiu de R2 em 13/10/2026 (D-54, D-31) |
| RF-IMP-003 | MVP | Carga completa de todas as entidades, só para Administrador, com simulação, contagens por entidade e gravação tudo ou nada (16 §3, D-31) |
| RF-EXP-001 | R1 | Exportar CSV e XLSX da visualização atual ou da tabela completa |
| RF-EXP-002 | R2 | Exportar PDF da visualização atual |

## Acesso (ACE) · R1
| ID | Requisito |
|---|---|
| RF-ACE-001 | Primeiro acesso por convite com link de uso único que expira em 48 horas |
| RF-ACE-002 | Entrar com chave de acesso (passkey) ou senha com segundo fator |
| RF-ACE-003 | Sair, encerrar sessões em outros dispositivos, redefinir credencial por e-mail |

Regras e CA em [06-acesso-e-permissoes.md](06-acesso-e-permissoes.md).
