# 10. Migração do Sirius

Status geral: **PROPOSTO (D-50).** A migração faz parte do R1: o Canis entra em produção já com os dados do Sirius.

## 1. Objetivo e princípios
Levar todos os dados úteis do Sirius para o Canis sem perder histórico, sem inventar qualidade que o dado não tem e com rastreio de cada registro até a origem.

1. **Nada se perde em silêncio.** Todo registro do Sirius termina migrado, migrado com sinalização, ou listado em um relatório de rejeição com motivo.
2. **Dado ruim entra sinalizado, não rejeitado.** As validações novas do Canis rejeitariam boa parte do legado. O dado entra com saúde Crítica e é limpo depois.
3. **Origem rastreável.** Todo registro guarda `sirius_id` e `data_source = migration:sirius`.
4. **Atualidade honesta.** A data da migração nunca vira "Verificado em" (RN-ATU-004).
5. **Ensaiar antes.** Pelo menos dois ensaios completos em homologação antes da virada.

## 2. Insumos necessários do Sirius
ABERTO (Q-17). Em ordem de prioridade:

| # | Insumo | Para quê |
|---|---|---|
| 1 | Esquema do banco (tabelas, colunas, tipos, chaves) ou exportação da estrutura | Mapeamento campo a campo |
| 2 | Contagem de registros por tabela | Dimensionamento (Q-01) e reconciliação |
| 3 | Amostra de 50 registros por entidade, anonimizada | Entender formatos reais e sujeira |
| 4 | Telas do Sirius (capturas ou página salva) | Campos em uso, rótulos, filtros, relatórios, fluxos |
| 5 | Regras implícitas conhecidas pela equipe | Comportamentos que não estão escritos |
| 6 | Integrações e rotinas (importações periódicas, envios) | Não quebrar processos na virada |
| 7 | Lista de usuários e perfis | Recriar acessos por convite |
| 8 | Problemas conhecidos e reclamações da equipe | Prioridades de UX e limpeza |

Regra para compartilhar: dados pessoais reais anonimizados ou ocultos (RN-LGP-009).

## 3. Etapas
| Etapa | Entregável |
|---|---|
| 1. Inventário | Lista de entidades e campos do Sirius, com contagens |
| 2. Mapeamento | Tabela de mapeamento preenchida (seção 6) |
| 3. Perfilamento | Relatório de qualidade (seção 7) |
| 4. Regras de transformação | Seção 5 aprovada pelo dono do produto |
| 5. Script de migração | Código versionado, idempotente, com testes |
| 6. Ensaio 1 em homologação | Relatório de reconciliação e tempo de execução |
| 7. Ajustes e ensaio 2 | Reconciliação sem divergências inexplicadas |
| 8. Virada | Seção 9 |
| 9. Limpeza pós-migração | Seção 10 |

## 4. Estratégia de rigor
**PROPOSTO (D-50).**

| Opção | Descrição | Risco |
|---|---|---|
| A. Rigorosa | Rejeitar o que não passa nas regras novas e limpar no Sirius antes | Atrasa o lançamento e perde dados |
| B. Tolerante | Importar tudo, sinalizando o inválido como "Dado legado" | Base inicial com muitos Críticos |
| **C. Tolerante com limpeza planejada (recomendada)** | B, mais ciclos de limpeza guiados pela fila de revisão, com metas | Exige tempo da equipe reservado após a virada |

## 5. Regras de transformação padrão
| Dado do Sirius | Tratamento no Canis |
|---|---|
| Nome em campo único | Primeira palavra vira nome, o restante vira sobrenome ("Maria da Silva Santos": Maria / da Silva Santos). Nome de uma palavra: migrado com problema "Dado legado inválido" |
| E-mail | Minúsculas, sem espaços. Formato inválido ou domínio pessoal: migrado com problema "Dado legado inválido". E-mails repetidos: um registro por e-mail e os demais listados como candidatos à mescla |
| CNPJ | Remover máscara e validar (RN-EMP-002). Inválido: migrado com `id_status = legacy_invalid` e saúde Crítica. Repetido: candidatos à mescla |
| Empresa sem identificação | `missing`, com advertência, no Brasil e fora dele: a identificação é opcional desde 21/10/2026 (RN-EMP-001) |
| Datas de criação e atualização | Preservadas em `created_at` e `updated_at` |
| Data de verificação | Vazia, salvo se o Sirius tiver data de revisão confiável (Q-17) |
| Status | Mapear para Ativo, Inativo, Arquivado. Motivo "Migração Sirius" quando não houver |
| Categoria da empresa | Vira Segmento pela equivalência das categorias antigas (`SEG_ANTIGOS` em `src/lib/segmentos.js`). Sem equivalente: sem segmento e problema "Categoria antiga" (RN-EMP-006) |
| Categoria de relacionamento (patrocinador, participante) | Tipo de relacionamento manual. Se houver dados de evento e ano, também Empresa no evento |
| Lista de funcionários guardada na empresa | Reconciliada com os vínculos. Divergências listadas no relatório |
| Vínculo de pessoa sem empresa | Afiliação Pendente |
| Número de funcionários | Faixa de porte correspondente, com o ano da última atualização |
| Faturamento, investimento em TI, receita líquida, valores empenhado, orçado e licitado, e os valores da pesquisa (faturamento, investimento em TI, OPEX e CAPEX) | Dados financeiros, um por métrica e ano, com fonte "Migração Sirius" e confiança Baixa, salvo informação melhor (D-17). Os valores da pesquisa viram métricas próprias |
| Não divulga dados financeiros | Campo da empresa "Não divulga dados financeiros" (D-17) |
| Porcentagem de investimento em TI | Não migra: o Canis calcula pelo investimento em TI e pelo faturamento do mesmo ano (D-17) |
| Observações | Uma nota com autor "Migração Sirius" e a data original, quando existir |
| Eventos em que participou, comunidades, prêmios | Depende do formato no Sirius (Q-05). Texto livre vira lista para conciliação manual com o catálogo |
| Credenciais de login de pessoas | Não migradas (D-04) |
| Usuários do Sirius | Recriados por convite, com papéis definidos no Canis |
| Marcadores de vazio (".", "..", "X", "NI", "0000" e afins) | Convertidos em nulo, com o valor original guardado na nota de migração. Sem isso o filtro "está vazio" devolve resultado errado (SIR-140, D-56) |
| Identificador original | `sirius_id` em todos os registros |

Nota de modelo: `legacy_invalid` é um valor adicional de `id_status` permitido somente pela migração (02).

## 6. Modelo da tabela de mapeamento
| Tabela Sirius | Campo Sirius | Tipo | Exemplo anonimizado | Entidade Canis | Campo Canis | Transformação | Regra | Observação |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

## 7. Perfilamento
Relatório com números absolutos e percentuais:
- Registros por entidade e por status.
- Pessoas com nome de uma palavra.
- E-mails inválidos, de domínio pessoal, de função, repetidos.
- Empresas sem identificação, com CNPJ inválido, com CNPJ repetido, com mesma raiz.
- Empresas com nomes semelhantes (por blocos, ver 09).
- Pessoas sem empresa e empresas sem pessoas.
- Distribuição da última atualização por ano.
- Valores distintos de categoria e de relacionamento, com contagem.
- Campos quase sempre vazios (candidatos a não migrar).

## 8. Reconciliação
Após cada ensaio:
- Contagem por entidade no Sirius e no Canis, com a diferença explicada.
- Somas de controle (por exemplo, total de vínculos, total de dados financeiros por ano).
- 50 registros sorteados conferidos por uma pessoa da operação, lado a lado.
- Lista de rejeitados com motivo, que deve ser vazia ou aceita pelo dono do produto.

## 9. Virada
1. Comunicar a data à equipe com antecedência.
2. Congelar o Sirius (somente leitura).
3. Exportação final e execução da migração.
4. Reconciliação final e conferência por amostragem.
5. Liberar o Canis.
6. Manter o Sirius somente leitura por 60 a 90 dias como referência.

Critério para voltar atrás: divergência de contagem sem explicação ou falha que impeça a operação diária. A decisão é do dono do produto, com prazo definido no dia.

## 10. Limpeza pós-migração
- Fila de revisão filtrada por "Dado legado inválido", "Pendente", "Possível duplicado" e "Nunca verificado".
- Ciclos semanais com meta de redução (por exemplo, eliminar Críticos de empresas patrocinadoras em 30 dias).
- Mescla de duplicados (R2) priorizada logo após a virada. Até lá, duplicados ficam sinalizados.

## 11. Riscos
| Risco | Mitigação |
|---|---|
| Volume de dados ruins maior que o previsto | Perfilamento antes de fixar prazos. Estratégia C |
| Regras implícitas do Sirius esquecidas | Entrevistas com a equipe e análise das telas (seção 12) |
| Duplicados em massa | Detecção por blocos, relatório e mescla priorizada |
| Tempo de migração longo | Medido nos ensaios. Janela de virada planejada |
| Equipe sem tempo para limpeza | Metas e responsáveis definidos antes da virada |
| Sem acesso ao banco e com dados confidenciais, não há como medir a qualidade real dos dados antes da migração, e as exportações da interface podem não trazer histórico (vínculos encerrados, participações, e-mails antigos) | Levantamento por telas e contagens (seção 12). A migração em si exige extração completa dos dados por alguém autorizado. Definir quem fará isso antes do ensaio 1 (Q-34) |

## 12. Análise do Sirius

**Princípio (DECIDIDO em 25/09/2026):** o material do Sirius serve para entender o ponto de partida. O Canis não replica telas, fluxos nem estrutura do Sirius, que está desatualizado, mal mantido e com bugs.

### Material recebido
| Data | Material | Situação |
|---|---|---|
| 25/09/2026 | Arquivos de apoio de uma página salva: 8 folhas de estilo, 1 configuração de editor, 1 quadro vazio, 3 imagens (logotipo, barra de carregamento, imagem em branco) | Recebido. A página HTML principal não veio, então campos e colunas ainda não são conhecidos |
| 25/09/2026 | Relatório técnico feito por outra IA a partir do sistema em uso: identidade, menu principal, bibliotecas e um esquema de banco sugerido | Parcialmente confiável. Menu e bibliotecas parecem observados na página. O esquema de banco é inferido e não deve ser usado (ver abaixo) |
| 25/09/2026 | Página do Sirius salva como HTML com a tela de Empresas aberta | Recebido. O navegador salvou o código original da página, sem a tela de Empresas, que é carregada depois. Confirma o menu, os endereços das telas, as bibliotecas e as rotinas automáticas |
| 25/09/2026 | Captura da tela de Empresas com o menu Cadastro aberto | Recebido. Mostra a tela de busca de Empresas (ver Telas observadas) |

### Tecnologia e hospedagem
- Sistema interno da organizadora, acessado com login.
- Interface em jQuery 1.x e jQuery UI 1.8.6 (2010), com plugins da mesma época: menu suspenso Filament Group (2008), editor markItUp com BBCode (2008), jQuery Validation, jQuery Form, máscaras de campo e de valores monetários, envio de arquivos, temporizador, autocomplete, tooltip, treeview e datepicker. Certeza alta: todos aparecem na página inicial.
- As telas internas são carregadas dentro da página inicial depois que ela abre. Por isso salvar a página traz só a página inicial.
- O parâmetro de data nos arquivos (`?2026-09-25`) é a data do dia, gerada a cada acesso. Não indica manutenção recente, ao contrário do que sugeria o relatório externo.
- jQuery antes da versão 3.5 e jQuery UI antes da 1.13 têm falhas conhecidas de injeção de script (XSS). Isso reforça a urgência de substituir o Sirius, mas não muda o escopo do Canis.
- Servidor em PHP. Certeza média: plugin de envio de arquivos do projeto phpletter (PHP), configuração do markItUp apontando para `preview.php` e endereços no padrão controlador e ação (por exemplo `/index/logout`), comum no Zend Framework 1. Banco de dados desconhecido (Q-17).
- Layout de tela fixa: barra superior de 53 px com menus suspensos, barra de ferramentas da tabela, grade paginada e rodapé com botões de ação. Formulários e buscas avançadas abrem em janelas modais.
- Consequência: a interface tem cerca de 15 anos e nada dela é reaproveitável. O valor do Sirius está no banco de dados e nas regras de uso.

### Menu principal
Confirmado na página inicial. O menu é montado conforme as permissões do usuário, então mostra só o que o perfil de quem salvou a página pode ver.

| Menu | Itens visíveis | Endereço | Situação no Canis |
|---|---|---|---|
| Cadastro | Comunidade, Empresas, Pessoas | `/comunidade/`, `/empresas/`, `/pessoas/` | Pessoas e Empresas no R1. Comunidades no R2, a rever (Q-03) |
| Integrações | Sirius/Portal | `/sincronizacao-sirius-portal/` | **Não previsto** (Q-31) |
| Relatórios | Catálogo de Soluções, Vínculos Empresariais | `/relatoriosolucoes/`, `/relatoriogeralempresaspessoas/` | Não previsto (Q-28, Q-32) |
| Segurança | Alterar Senha | `/alterarsenha/` | Substituído por D-05 |
| TeleMarketing | Agendas | `/teleatendimento/` | Não previsto (Q-25) |

Observações:
- O relatório que o relatório externo chamou de "Relacionamentos de negócio" se chama **Vínculos Empresariais** e tem busca avançada.
- Telas citadas nas folhas de estilo e ausentes deste menu (eventos, lista de gestão, lista de convite, permissões, consolidação, visualizações, EVE) provavelmente existem para outros perfis (Q-35).

### Telas observadas
**Empresas** (captura de 25/09/2026; Pessoas segue o mesmo padrão, segundo o dono do produto):
- Campo único "Buscar Empresas", botão de lupa e link "Pesquisa Avançada".
- A lista não mostra registros sem busca. Com a busca vazia, aparece "Preencha o campo de busca ou pelo menos um filtro avançado".
- Botão "Inserir Empresa" no rodapé, à direita.
- Menu no topo com listas suspensas. Cadastro contém Comunidade, Empresas e Pessoas.

Leitura para o Canis: a equipe está acostumada a buscar antes de ver qualquer registro. O Canis mostra a lista paginada desde o início (05, seção 3), com a busca em destaque, o que atende o mesmo hábito sem obrigar a digitar algo.

### Rotinas automáticas da página inicial
- **Integrações ativas.** A cada 5 minutos, a página compara a quantidade de registros entre Sirius e Portal, e entre Sirius e Serpente ("verificando a discrepância de registros"). As duas integrações funcionam, mesmo com só o Portal no menu. Indica que Portal e Serpente guardam cópias dos registros do Sirius (Q-31).
- **Lembrete de teleatendimento.** Ao abrir, a página busca reagendamentos pendentes e mostra o aviso "Lembrete: Tele-Atendimento". O TeleMarketing tem agenda de retornos com lembrete ao usuário (Q-25).
- **Consulta de CNPJ.** A página carrega um script `cnpja.js`, que indica consulta automática de CNPJ em serviço externo, provavelmente o CNPJá. Certeza média (Q-36).
- **Consolidação.** A página carrega os scripts da tela de consolidação, um deles duas vezes (erro sem efeito prático) (Q-27).

### Esquema de banco sugerido pelo relatório externo
Não usar para mapeamento. Motivos:
- Uma página web não mostra a estrutura do banco, então o esquema foi deduzido, não extraído.
- Mistura sintaxes: `AUTO_INCREMENT` e `ENUM` são de MySQL, mas a chave estrangeira declarada dentro da coluna não segue essa sintaxe.
- Mistura padrões de nome na mesma estrutura (`data_criacao` e `created_at`).
- Exige CNPJ em toda empresa, o que não comporta empresas estrangeiras.
- Está incompleto: a tabela de teleatendimento foi cortada.

Serve apenas como lista do que conferir na estrutura real:
- se pessoas têm CPF (o Canis não guarda CPF, RN-LGP-003) (Q-33);
- se CNPJ é obrigatório e único, e como ficam empresas estrangeiras;
- se vínculos têm data de início, data de fim e status, o que permitiria migrar o histórico;
- se pessoas têm status "pendente" e o que ele significa;
- se comunidades guardam quem as criou.

### Telas e funcionalidades identificadas
Deduzidas dos nomes de classes e identificadores nas folhas de estilo. Interpretações a confirmar com a equipe.

| Indício no código | Interpretação provável | Situação no Canis |
|---|---|---|
| `#descricaocomunidade`, `.tituloComunidade` | Cadastro de comunidades com descrição longa | Previsto no R2 (Q-03) |
| `#eventospcSearch` | Busca de eventos ("pc" a esclarecer) | Previsto no R2 (Q-24) |
| `#listagestaoSearch` | "Lista de gestão" | A esclarecer (Q-24) |
| `#relatoriogeralempresaspessoasSearch` com busca avançada | Relatório geral de empresas e pessoas com filtros avançados | Parcial: filtros e exportação no R1, relatórios no R3 (Q-28) |
| `.reportViewerContainer`, `.relatorioButton` | Visualizador de relatórios | Parcial, R3 (Q-28) |
| `.listarpessoasButton` (ícone de participantes) | Listar participantes de um evento ou comunidade | Previsto no R2 |
| `.vinculosButton` | Tela de vínculos | Previsto no R1 |
| `.statusButton` | Troca de status pela grade | Previsto no R1 |
| `.listaConviteButton` | Listas de convite | Não usado. Fora do escopo |
| `.enviarButton` (ícone de e-mail) e editor BBCode com cores e tamanhos | Composição e envio de e-mails pelo sistema | Não usado. Fora do escopo |
| `.teleAtendimentoButton` | Teleatendimento | Não usado. Fora do escopo |
| `.classificarButton` | Classificar registros | Não usado. Fora do escopo |
| `.consolidarButton`, `.consolidacaoViewerContainer` | Consolidação | Não usado. Fora do escopo |
| `.eveButton` | "EVE", módulo ou sistema externo desconhecido | A esclarecer (Q-24) |
| `#view-order`, `#order-order`, botões Incluir, Alterar e Excluir View | **Visualizações salvas**, com escolha e ordem de colunas e ordenação por arrastar | Previsto só no R2 (Q-29) |
| `.formMenu`, `.formSubMenu`, `.formAcao` ("Menus de permissões") e treeview | Permissões em árvore | Não usado: todos têm o mesmo acesso. Canis propõe papéis por módulo (D-06) |
| `.keyButton` | Alteração de senha pelo usuário | Substituído por D-05 |
| `input[type=file]` | Envio de arquivos (importação ou anexos) | Importação no R2 (Q-24) |
| Paginador com botões numerados | Paginação por página | Previsto no R1 |
| Diálogo de login com imagem de fundo | Login próprio por usuário e senha | Substituído por D-05 |

### Entidades e campos em uso
Pendente: depende da página principal e da estrutura do banco.

### Filtros, relatórios, regras implícitas, integrações e problemas conhecidos
Pendente: depende das telas salvas e de conversa com a equipe (Q-22).

### Impactos nesta documentação
1. **Funções sem uso ficam fora.** Listas de convite, envio de e-mails, teleatendimento, Classificar e Consolidar não são usados (25/09/2026). Não entram no Canis, e não há perda para a equipe na virada.
2. **Avisos internos de alteração entram.** Pedido novo do dono do produto, sem equivalente no Sirius (D-52).
3. **Visualizações salvas já existem.** Deixá-las para o R2 (D-03, D-34) tira dos usuários algo que eles já têm no dia da virada. Proposta: avaliar mover para o R1 (Q-29).
4. **Hoje não há perfis.** Todos têm o mesmo acesso. O Canis introduz papéis por módulo (D-06), com a maioria dos usuários como Editor.
5. **Comunidades, eventos e soluções têm dados no Sirius.** Entram no R1 para a migração ter onde gravar (D-03 revisado).
6. **Integrações vão quebrar na virada se não houver substituto.** O Sirius confere a cada 5 minutos a quantidade de registros no Portal e no Serpente (sistema financeiro interno legado), então esses sistemas dependem dos dados dele. Desligá-lo interrompe esses fluxos. O Canis precisa de um substituto pronto no dia da virada (API, exportação programada ou sincronização). Bloqueia a data de virada e pode mudar o escopo do R1 (D-03, D-50, Q-31).
7. **Soluções confirmadas.** Empresas têm soluções cadastradas no Sirius. Nova entidade Solução no modelo (D-53).
8. **Consulta automática de CNPJ já existe.** No Canis ela é opcional no R2 (D-10). Retirá-la na virada seria uma perda para a equipe. Avaliar para o R1, com serviço que aceite CNPJ alfanumérico (Q-36).
9. **Eventos também podem estar em outros sistemas legados.** A migração pode ter mais de uma fonte de eventos e participações (Q-05).

### Levantamento sem equipe de TI e sem dados
Situação em 25/09/2026:
- Não há acesso à equipe de TI nem ao banco do Sirius.
- Os dados do Sirius são confidenciais. Não serão compartilhados registros, exportações ou análises feitas sobre eles, nem percurso das telas por IA com login.
- O objetivo não é replicar o Sirius, e sim conhecer o ponto de partida com a maior precisão possível. Só entra aqui estrutura (telas, campos, listas, regras) e números agregados.

#### Método 1: telas sem registros
Capturas de tela ou páginas salvas de telas que não mostram dados:
- formulário de inclusão em branco (botão Incluir): mostra todos os campos, os obrigatórios e as opções das listas. A página salva de um formulário traz todas as opções, mesmo com a lista fechada;
- busca avançada aberta, antes de pesquisar;
- lista após uma busca sem resultado: mostra as colunas sem mostrar registros;
- diálogos de ações (Classificar, Consolidar, Lista de convite, Enviar, Teleatendimento, Incluir View) abertos em branco.

Antes de enviar, conferir se não aparece nenhum nome, e-mail ou telefone de contato.

| Menu | Telas |
|---|---|
| Cadastro, Pessoas | Lista vazia, busca avançada, formulário em branco, tela de vínculos |
| Cadastro, Empresas | Lista vazia, busca avançada, formulário em branco |
| Cadastro, Comunidades | Lista vazia, formulário em branco, tela de participantes vazia |
| Eventos (onde estiver) | Lista vazia, formulário em branco |
| Integrações, Portal e Serpente | Tela inicial de cada uma, sem registros |
| Relatórios | Tela de filtros de cada relatório, antes de gerar |
| TeleMarketing | Formulário de agendamento em branco |
| Segurança e permissões | Árvore de menus, submenus e ações, sem nomes de usuários |
| Visualizações | Diálogo Incluir View em branco |

#### Método 2: números lidos nas próprias telas
Contagens anotadas a partir do total da paginação do Sirius, com filtros quando existirem. Só números, nenhum registro. Se o Sirius não tiver o filtro, pular o item.

| Item | Número |
|---|---|
| Pessoas: total, ativas, inativas, pendentes | |
| Pessoas sem empresa | |
| Pessoas sem e-mail | |
| Empresas: total, ativas, inativas | |
| Empresas sem CNPJ ou identificação | |
| Empresas estrangeiras | |
| Comunidades: total | |
| Eventos: total | |
| Usuários do Sirius e perfis existentes | |
| Ano de cadastro do registro mais antigo | |

#### Método 3: conhecimento da equipe
- Respostas às questões abertas (13). A maioria é de negócio e não depende de TI.
- Lista de bugs conhecidos e dos contornos que a equipe usa.
- Planilhas mantidas em paralelo ao Sirius: só o nome de cada planilha, para que serve e os títulos das colunas.
- Conversa curta com 2 ou 3 usuários frequentes: o que fazem todo dia, o que evitam, o que refazem.
