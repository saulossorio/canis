# Canis: documentação do produto

Versão da documentação: **v0.3.20** (23/10/2026)
Resumo atual: [`canis.md`](../briefing/canis.md), na pasta `briefing`, escrito para o dono do produto em linguagem simples, sem siglas nem códigos. Em divergência, valem estes arquivos. O texto da v0.1 foi substituído pelo resumo em 18/10/2026.

Este conjunto de arquivos é a fonte de verdade do Canis: regras de negócio, UX, dados, segurança, arquitetura e migração do Sirius. Ele também é a memória comum entre as pessoas do projeto e as ferramentas de IA usadas para projetar e construir o sistema.

## Estado atual

- Documentação reestruturada a partir da v0.1 e da análise de 24/09/2026.
- A fundação está **DECIDIDA** (Lote 1 de 16 §9, fechado em 13/10/2026): identidade e acesso, modelo de entidades, atualidade, auditoria, design system, stack, arquitetura, testes, ambientes, requisitos não funcionais e fluxo de desenvolvimento. S0 está liberada.
- O restante do conteúdo segue como **PROPOSTO**: é a recomendação técnica, ainda sem aprovação do dono do produto.
- Decisões já tomadas estão em [12-registro-de-decisoes.md](12-registro-de-decisoes.md) com status **DECIDIDO**.
- Chamados de melhoria do Sirius registrados e cruzados com a especificação em [14-chamados-sirius.md](14-chamados-sirius.md). Todos os 175 itens estão pendentes de validação da equipe e de decisão de escopo, com quadro de triagem, 21 lacunas e as perguntas propostas Q-37 a Q-51, ainda não levadas a [13-questoes-abertas.md](13-questoes-abertas.md).
- Especificação do primeiro protótipo pronta em [15-prototipo-mvp-claude-design.md](15-prototipo-mvp-claude-design.md): compila o MVP dos arquivos 00 a 14 para o Claude Design, com as hipóteses adotadas e o que ficou fora por falta de decisão.
- Escopo e finalidade do MVP decididos (D-54): o Canis funciona sem o banco do Sirius, começando vazio ou com carga em lote de dados limpos e compatíveis; as integrações usadas por outros setores ficam para depois de entrevistas; o MVP serve para mostrar a implementação à empresa e à TI, com código revisável e papéis funcionando.
- Uso como ferramenta de limpeza decidido (D-55): importar no modelo de colunas, corrigir com mescla manual e exportar com as edições. Duplicados exatos continuam bloqueados, o MVP não recebe dados reais do Sirius e a ordem das fatias continua a de 16 §2. Análise e limites em 16 §13.
- Plano de construção do MVP em [16-plano-do-mvp.md](16-plano-do-mvp.md), versão 3: MVP como demonstrador antes do R1 e como ferramenta de limpeza, importação com carga completa, login real, pacote de revisão para a TI, pendências em lotes, inconsistências dos documentos, base de segurança do banco e método para escolher ferramentas.
- Busca avançada decidida (D-56) a partir dos 94 chamados de 14 que tratam de busca, filtros, relatórios e exportação: construtor de condições com grupos E / OU e condições sobre entidades relacionadas, contagem agrupada e visualizações salvas no MVP. Sem campo de SQL livre.
- Primeira construção (13/10/2026) descartada em 14/10/2026: partiu do texto de 15 e não seguiu o protótipo. Recomeço a partir do código do protótipo (D-57), com o método em 16 §14.
- Regras do Canis (D-58): listas, colunas, detecção de problemas e duplicados ficam em `src/lib/regras/regras.js`, com um teste que compara essa fonte com 02 e 08. O Canis Lite virou o Laika, projeto à parte desde 29/10/2026.
- Próximo passo: portar o protótipo para o app, tela por tela (16 §14). Em paralelo, Lote 3 com a TI (Q-53 e Q-13) e Lote 8 para corrigir os documentos e registrar Q-37 a Q-51. Demais pendências em 16 §12. A pasta é a única fonte de verdade, e o trabalho é feito só no Claude Code; desde 23/10/2026 não se mantém cópia no projeto do claude.ai.

- Estado, pendências e próximos passos consolidados em [17-estado-e-pendencias.md](17-estado-e-pendencias.md) (23/10/2026), ponto de partida de cada sessão.

## Mapa dos arquivos

| Arquivo | Conteúdo | Leitor principal |
|---|---|---|
| [00-visao-do-produto.md](00-visao-do-produto.md) | Propósito, contexto, usuários, escopo, volume, releases | Todos |
| [01-glossario.md](01-glossario.md) | Termos do negócio, nomes no código, definições | Todos, IA |
| [02-modelo-de-dominio.md](02-modelo-de-dominio.md) | Entidades, campos, relacionamentos, listas controladas, restrições | Dev, IA |
| [03-regras-de-negocio.md](03-regras-de-negocio.md) | Todas as regras RN com ID | PO, Dev, IA |
| [04-requisitos-funcionais.md](04-requisitos-funcionais.md) | Requisitos RF por módulo e critérios de aceite CA | PO, QA, Dev |
| [05-ux-ui.md](05-ux-ui.md) | Navegação, padrões de tela, design system, acessibilidade | UX, Dev |
| [06-acesso-e-permissoes.md](06-acesso-e-permissoes.md) | Usuários, autenticação, papéis e matriz de permissões | PO, Dev |
| [07-lgpd-e-governanca.md](07-lgpd-e-governanca.md) | Base legal, direitos do titular, retenção, auditoria, incidentes | PO, Jurídico, Dev |
| [08-importacao-e-exportacao.md](08-importacao-e-exportacao.md) | Formatos, fluxo de importação, layout de colunas, exportação | PO, UX, Dev |
| [09-arquitetura-tecnica.md](09-arquitetura-tecnica.md) | Stack, arquitetura, banco, escala, requisitos não funcionais, testes | Dev |
| [10-migracao-sirius.md](10-migracao-sirius.md) | Plano de migração, mapeamento, perfilamento, virada | PO, Dev |
| [11-desenvolvimento-com-ia.md](11-desenvolvimento-com-ia.md) | Fluxo com Claude Design e Claude Code, CLAUDE.md proposto | Dev |
| [12-registro-de-decisoes.md](12-registro-de-decisoes.md) | As decisões D-01 a D-58, com opções, recomendação e status | PO, todos |
| [13-questoes-abertas.md](13-questoes-abertas.md) | Perguntas sem resposta, com dono | PO |
| [14-chamados-sirius.md](14-chamados-sirius.md) | Registro dos 175 chamados de melhoria do Sirius cruzados com a especificação: cobertura, quadro de triagem, achados, lacunas, perguntas propostas e insumos de migração | PO, Op, Dev |
| [15-prototipo-mvp-claude-design.md](15-prototipo-mvp-claude-design.md) | Especificação do primeiro protótipo no Claude Design: escopo do MVP, erros do Sirius a evitar, telas, campos, mensagens, roteiro de teste e dados fictícios. Compilação dos arquivos 00 a 14; em divergência, valem eles | PO, UX, Claude Design |
| [16-plano-do-mvp.md](16-plano-do-mvp.md) | Plano de construção do MVP: definição do MVP (D-54), uso como ferramenta de limpeza (D-55), fases, importação, login e papéis, revisão pela TI, engenharia, segurança do banco, escolha de ferramentas, pendências em lotes, inconsistências dos documentos e riscos | PO, Dev, TI |
| [18-criterios-de-deteccao.md](18-criterios-de-deteccao.md) | Critérios de detecção e classificação de problemas do Canis e do Laika, lado a lado, com as diferenças a decidir | Todos, IA |
| [19-familia-de-ferramentas.md](19-familia-de-ferramentas.md) | Família de ferramentas (Canis, Laika, Vezen, Webb): objetivo de cada uma, o que é compartilhado, método de padronização, inconsistências corrigidas e abertas, lacunas do Grin e diagnósticos que faltam | Todos, IA |
| [17-estado-e-pendencias.md](17-estado-e-pendencias.md) | Estado atual do projeto e do código, o que falta para o MVP, decisões que bloqueiam cada fatia, pendências, perguntas sem resposta e próximos passos. Ponto de partida de cada sessão | Todos, IA |

## Convenções

### Status
- **DECIDIDO**: aprovado pelo dono do produto, ou decidido por delegação dele, com a delegação registrada nos fatos de 12. Só muda com nova decisão registrada.
- **PROPOSTO**: recomendação pendente de aprovação. Pode ser implementado apenas depois de virar DECIDIDO.
- **ABERTO**: depende de informação que ainda não temos. Ver [13-questoes-abertas.md](13-questoes-abertas.md).

### Identificadores
| Prefixo | Significado | Exemplo |
|---|---|---|
| D- | Decisão | D-26 Definição de dado desatualizado |
| Q- | Questão aberta | Q-01 Volume de pessoas |
| RN- | Regra de negócio | RN-PES-002 E-mail único |
| RF- | Requisito funcional | RF-EMP-001 Criar empresa |
| CA- | Critério de aceite (dentro de um RF) | RF-PES-001 CA-2 |
| NFR- | Requisito não funcional | NFR-03 Tempo de busca |
| SIR- | Chamado do Sirius registrado em 14 | SIR-022 Situação "Empresa sem CIO" |
| L- | Lacuna consolidada em 14 | L-01 Integração com o EVE |

Módulos nos IDs: GER (geral), PES (pessoas), EMP (empresas), SOL (soluções), VIN (vínculos), DUP (duplicidade), ATU (atualidade), SAU (saúde do registro), STA (status), ARQ (arquivo), EVT (eventos), COM (comunidades), PRE (prêmios), NOT (notas), NTF (avisos de alteração), FMT (formatos), IMP (importação), EXP (exportação), ACE (acesso), LGP (LGPD), REV (revisão), CFG (configurações), AUD (auditoria).

### Regras de escrita
- Cada regra existe em um único lugar. Os outros arquivos citam o ID em vez de repetir o texto.
- Documentação e interface em português do Brasil. Código, tabelas e variáveis em inglês, conforme o [01-glossario.md](01-glossario.md).
- Datas no formato dd/mm/aaaa. Horários em America/Sao_Paulo.
- Toda mudança relevante entra no changelog abaixo e, se for decisão, no registro de decisões.

## Como usar com ferramentas de IA
- Para tarefas de código, carregue apenas os arquivos do tema (por exemplo, 02, 03 e 09 para o modelo de dados).
- Nunca peça para a IA implementar algo com status PROPOSTO ou ABERTO sem antes registrar a decisão.
- Na pasta do projeto, o `CLAUDE.md` da raiz orienta o Claude Code.
- Ver [11-desenvolvimento-com-ia.md](11-desenvolvimento-com-ia.md).

## Changelog

| Versão | Data | Mudança |
|---|---|---|
| v0.1 | até 23/09/2026 | Especificação original em arquivo único (`canis.md`) |
| v0.2 | 25/09/2026 | Reestruturação em 14 arquivos. Registro das 51 decisões propostas. Decidido: web app (D-01). Volume atualizado: mais de 20.000 empresas (NFR-01). |
| v0.2.1 | 25/09/2026 | Primeira análise do Sirius a partir dos arquivos de apoio da página salva (10, seção 12). Novas questões Q-23 a Q-30 sobre funcionalidades do Sirius fora do escopo atual. |
| v0.2.2 | 25/09/2026 | Análise do Sirius complementada com relatório externo: menu principal, integrações com Portal e Serpente, relatórios. Esquema de banco externo marcado como não confiável. Novas questões Q-31 a Q-33. |
| v0.2.3 | 25/09/2026 | Levantamento do Sirius redefinido para funcionar sem equipe de TI (10, seção 12). Novo risco de migração sem acesso ao banco (10, seção 11). |
| v0.2.4 | 25/09/2026 | Dados do Sirius confidenciais: sem percurso por IA e sem exportações. Levantamento restrito a telas sem registros, contagens e conhecimento da equipe, com lista de telas e números (10, seção 12). Nova questão Q-34 sobre quem executa a extração para a migração. |
| v0.2.5 | 25/09/2026 | Página inicial do Sirius analisada: menu confirmado, integrações com Portal e Serpente ativas, lembrete de teleatendimento, consulta de CNPJ. Novas questões Q-35 e Q-36. |
| v0.2.6 | 25/09/2026 | Princípio decidido: o Sirius é referência de contexto, não modelo a copiar. Tela de Empresas do Sirius registrada (10, seção 12). |
| v0.3 | 25/09/2026 | Respostas do dono do produto a 20 questões. Decididos: filiais como empresas separadas (D-10), comunidade como grupo permanente (D-21), interface em três idiomas (D-39). Revisados: releases (D-03, tudo que tem dados no Sirius vai para o R1), nível como hierarquia (D-15), gênero (D-16), moeda (D-17), prêmios (D-22). Novos: avisos de alteração por e-mail (D-52) e catálogo de soluções (D-53). Funções sem uso do Sirius fora do escopo. |
| v0.3.1 | 29/09/2026 | Novo arquivo 14: registro dos 175 chamados de melhoria do Sirius levantados pela equipe de Leads, com cobertura no Canis (77 previstos, 46 parciais, 37 lacunas, 10 fora do escopo, 5 não se aplicam), 18 achados, 21 lacunas consolidadas, perguntas propostas Q-37 a Q-51 e insumos de migração. Achados principais: EVE ativo e integrado ao Sirius, usuários do Portal criados para contatos, permissões por usuário no Sirius, banco PostgreSQL. Arquivos 03, 04, 12 e 13 ainda não foram alterados. |
| v0.3.2 | 29/09/2026 | Arquivo 14 revisado: segundo a equipe, nenhum chamado está confirmado como resolvido; a situação de cada item passa a ser a declarada no documento, sem validação. Cada item ganhou validação da equipe (pendente), decisão para o Canis (a discutir) e encaminhamento sugerido; pedido separado do histórico declarado; novo quadro de triagem e ordem sugerida para a discussão. |
| v0.3.3 | 08/10/2026 | Novo arquivo 15: especificação do MVP para o primeiro protótipo no Claude Design, compilada dos arquivos 00 a 14. Usa como hipóteses as recomendações ainda PROPOSTAS de D-09, D-11 e D-27; resolve marcas de release desatualizadas a favor de D-03 revisado; segue D-10 (sem aviso por raiz de CNPJ, ao contrário de RF-EMP-001 CA-4); adota a lista de relacionamentos da operação (SIR-102) até a decisão de Q-21; deixa fora os itens que dependem das lacunas L-01 a L-21 e os de R2 e R3. Nenhum outro arquivo foi alterado. |
| v0.3.4 | 09/10/2026 | Novo arquivo 16: plano de construção do MVP, com nove fases até a virada, pendências organizadas em oito lotes, 15 inconsistências conhecidas dos documentos, propostas de engenharia, base de segurança do banco e método para escolher ferramentas, com fornecedores verificados em 09/10/2026. Nenhuma decisão foi alterada. |
| v0.3.5 | 09/10/2026 | Decidido: escopo e finalidade do MVP (D-54). O Canis funciona sem o banco do Sirius, começando vazio ou com carga em lote de dados limpos e compatíveis; as integrações usadas por outros setores ficam para depois de entrevistas; o MVP mostra à empresa e à TI como o Canis seria implementado, com código revisável e papéis funcionando. Arquivo 12: D-54, fato de 09/10/2026 e notas de revisão em D-03, D-31 e D-50. Arquivo 16 na versão 2: MVP como demonstrador antes do R1, importação com carga completa, login real conforme 06, pacote de revisão para a TI, novo Lote 9 (caminho do R1), seis inconsistências novas e as perguntas propostas Q-52 e Q-53, ainda não registradas em 13. |
| v0.3.6 | 13/10/2026 | Decidido em parte: uso do Canis como ferramenta de limpeza (D-55): importar no modelo de colunas, com problemas nas células sinalizados; mescla sempre manual, no MVP; exportação com as edições. Pendentes: duplicados exatos (muda RN-DUP-001) e dados reais no MVP. Arquivo 12: D-55, fato de 13/10/2026 e notas em D-14, D-31 e D-32. Arquivo 16 na versão 3: seção 13 (fluxo de limpeza, limites e pendências), repositório na conta do dono do produto, inconsistências 21 a 23 e próximos passos no Claude Code. Arquivo 11: nota em §4 apontando para o `CLAUDE.md` da raiz, criado nesta versão. A pasta do projeto passa a ser a fonte de verdade. |
| v0.3.7 | 13/10/2026 | Lote 1 (fundação) fechado, menos D-45. Respostas do dono do produto: usuário separado de pessoa (D-04, opção A), papel por módulo mais Administrador global (D-06, opção B), modelo de entidades de 02 (D-08), dado desatualizado pela última verificação humana (D-26, opção B) e auditoria por campo, somente inserção (D-44, opção B). Decididos por delegação dele: autenticação (D-05), design system e acessibilidade (D-38), monólito modular (D-46), testes (D-47), ambientes e entrega (D-48), requisitos não funcionais (D-49) e fluxo de desenvolvimento com IA (D-51). D-55 completada: duplicados exatos continuam bloqueados (RN-DUP-001 não muda), o MVP não recebe dados reais do Sirius e a ordem das fatias continua a de 16 §2. D-45 (stack) adiada por depender de Q-52, agora registrada em 13 junto com Q-53. Marcas de status atualizadas em 02, 03, 05, 06, 07, 09 e 11; Lote 1, seção 12 e seção 13 atualizados em 16. |
| v0.3.8 | 13/10/2026 | Lote 1 fechado por completo. Decidida a stack (D-45, opção A: Next.js, TypeScript, PostgreSQL, Drizzle, Better Auth e shadcn/ui), depois da resposta a Q-52: a TI não é a equipe que mantém o Sirius e trabalha com stack web moderna. Confiança média, porque a resposta não veio da própria TI; Q-53 segue aberta e pode ajustar D-48. Risco de stack desconhecida pela TI reduzido em 16 §11; S0 liberada em 16 §12. |
| v0.3.9 | 13/10/2026 | Pedido do dono do produto de escrever SQL na tela avaliado e recusado na forma pedida: nova decisão D-56 (consultas livres e busca avançada), com a leitura dos 94 chamados de 14 que tratam de busca, filtros, relatórios e exportação. No MVP: construtor de condições com grupos E / OU, vários valores em campo de texto, condições sobre entidades relacionadas, contagem agrupada e visualizações salvas, que sobem de R2 (RF-GER-003, RF-GER-005 e RF-GER-006 em 04; 05 §4). Consultas com parâmetros ficam no R1 (RF-GER-007). Novos critérios de aceite de exportação igual à tela e de filtro por coluna oculta. Nova regra de transformação em 10 §5 para os marcadores de vazio do legado. |
| v0.3.10 | 13/10/2026 | Cores da interface aproximadas da marca da organizadora, a pedido do dono do produto: verde `#8dc63f`, quase preto `#1e2324` e azul petróleo `#084c51`, verificados na folha de estilo do site da organizadora nesta data. O verde claro reprova para texto e contorno sobre branco (2,04:1), então entra como preenchimento com texto escuro e como acento; os tons escuros do mesmo matiz cobrem texto, ícone e foco. Sucesso deixa de ser verde para não competir com a marca. Tabela de tokens com os contrastes medidos nos dois temas em 05 §9; refinamento anotado em D-38. |
| v0.3.11 | 13/10/2026 | Importação decidida: formatos CSV e XLSX, exportação CSV e XLSX no MVP e PDF no R2, Markdown fora (D-30, fechando Q-06); fluxo com simulação obrigatória, escolha por importação entre pular, preencher vazios e sobrescrever, segundo plano e arquivo de erros (D-31). A seção 3 de 16 deixa de ser proposta: duas entradas, assistente do Gestor e carga completa só do Administrador, esta tudo ou nada. Marcas antigas de R2 corrigidas em 04 (RF-IMP-001, novo RF-IMP-003), 06 §4 e 08 §1; inconsistência 16 da lista de 16 §10 encerrada. |
| v0.3.12 | 13/10/2026 | Início da construção (F1 de 16 §2). O repositório deixa de ser só documentação: aplicação Next.js com TypeScript estrito, Tailwind com os tokens de 05 §9, next-intl com pt-BR, en e es, Drizzle e PostgreSQL configurados, docker-compose com banco e caixa de e-mail de teste, scripts de verificação (lint, tipos, testes), regras por área em `.claude/rules/`, hook de pre-commit de 11 §5 (lint, tipos, testes e bloqueio de migração já aplicada) e README para a TI. Cache Components do Next desligado de propósito, com o motivo no próprio arquivo de configuração: toda tela depende de quem olha. |
| v0.3.13 | 14/10/2026 | Recomeço a partir do protótipo (D-57): a construção parte do código do protótipo do Claude Design, com telas, fluxos, funcionalidades e visual dele; o que ele não mostra vem dos documentos; melhorias só com aprovação; uma tela por vez. A primeira construção foi descartada. Arquivo 16 na versão 4: seção 14 com o método de porte; F1, F2 e próximos passos atualizados. Arquivo 12: D-57 e fato de 14/10/2026. `CLAUDE.md` e `.claude/rules/interface.md` atualizados. |
| v0.3.14 | 18/10/2026 | Canis Lite e regras compartilhadas (D-58): o Lite entra nos documentos como produto próprio, com as mesmas colunas, listas e detecção de erros do Canis e diferenças só de uso. Fonte única em `src/lib/regras/regras.js`, montada no Lite por `lite/montar.cjs`, com teste contra 02 e 08. Listas de 02 iguais às dos produtos (Tipo de relacionamento, Motivo de status, mais Afiliação, Idioma e Status). Nova RN-PES-011 (gênero diferente do nome). RN-PES-003, RN-PES-004 e RN-DUP-002 apontam para as listas e os critérios do código; RN-DUP-002 ganha site, celular e LinkedIn de empresa. 08 §8 descreve os arquivos do Lite. Novas Q-54 e Q-55, Q-21 parcial e opção D do dono do produto em D-28. Itens 24 a 26 em 16 §10 |
| v0.3.15 | 18/10/2026 | `canis.md` reescrito a pedido do dono do produto: deixa de ser a especificação v0.1 e vira o resumo atual, na raiz da pasta e no projeto do claude.ai. Escrito para o dono do produto, a pedido dele, em linguagem simples e sem siglas nem códigos; diz o que veio dos chamados, e uma tabela mostra o que mudou desde a v0.1 e por quê. Em divergência, valem os docs. A pedido do dono do produto, o projeto do claude.ai volta a ter a mesma cópia de `docs/` (estava parada na v0.3.6) e passa a recebê-la a cada mudança; notas atualizadas no `CLAUDE.md`, em 16 §12 e neste README |
| v0.3.16 | 20/10/2026 | Regra de relacionamento da pessoa decidida e implementada nos dois produtos (D-28, opção D; RN-PES-012): a pessoa tem um ou mais relacionamentos da lista da empresa, e cada um precisa existir na empresa dela; é erro que bloqueia; empresa sem relacionamento conta como vazia; no Lite, o problema oferece tirar o valor da pessoa ou acrescentar na empresa. Nível e empresa sem relacionamento definidos pelo dono do produto; ações por delegação. Lista de relacionamentos: Evento, Patrocinador, Fornecedor e Parceiro, os valores do novo EVE, um ou mais por empresa e por pessoa (RN-EMP-007, Q-21). Governo entra na lista de Categoria (Q-54), e a Categoria passa a ser opcional, com criação de categorias novas pelo usuário (RN-EMP-006). Empresa sem relacionamento é erro crítico nos dois produtos (RN-EMP-007). Campos obrigatórios decididos sem a categoria (D-09); o aviso da exportação do Lite conta os obrigatórios vazios, por campo. Depois, no mesmo dia: estado do Brasil pela sigla ou pelo nome (RN-FMT-002); razão social obrigatória (D-09); pessoa sem nome e empresa sem razão social são erro crítico nos dois produtos; no Lite, linha só com dado de pessoa, sem nome, e-mail, celular, LinkedIn nem cargo, não vira pessoa, e o aviso da importação conta o que veio sem nome ou sem razão social; o app do Canis passa a usar as cores do Lite, com teste que compara os dois (D-38, 05 §9). Empresa do Brasil sem tipo de identificação é tratada como CNPJ na importação (08 §4, D-10). Arquivos 01, 02, 03, 08, 12, 13 e 16, `canis.md`, `src/lib/regras/` e `lite/` atualizados |
| v0.3.17 | 21/10/2026 | Identificação da empresa deixa de ser obrigatória, por decisão do dono do produto: empresa sem CNPJ, ou sem identificação fora do Brasil, é salva com advertência e saúde Atenção, nos dois produtos (RN-EMP-001, RN-EMP-005, D-09, D-10). No Lite, vira problema de atenção e sai da conta de linhas recusadas no aviso da exportação. Novo estado `missing` da identificação (02); a migração usa esse estado para empresa sem identificação (10); na importação, empresa sem código e sem identificação entra como nova (08 §4). Consulta automática do CNPJ por API confirmada, a especificar (Q-36). No app, o formulário de empresa salva sem identificação, com aviso, a saúde mostra "Sem identificação" e o filtro de situação da identificação ganha esse valor; o protótipo em `design/` continua exigindo (16 §10, item 29). Depois, no mesmo dia: métricas financeiras do Sirius aprovadas no Canis, ao lado de faturamento e investimento em TI: receita líquida, valores empenhado, orçado e licitado, OPEX e CAPEX (D-17; 02, 03, 08 e 10); barras lateral e superior recolhíveis no Lite, lembradas pelo navegador, e o pedido registrado para o Canis (05 §2; 16 §10, itens 30 e 31). Por fim, barra superior recolhível também no Canis, e a tela do app passa a ser gerada de `src/ui/Canis.dc.html`, cópia do template do protótipo (16 §10, item 31). Arquivos 02, 03, 05, 08, 10, 12, 13 e 16, `canis.md`, `CLAUDE.md`, `package.json`, `src/lib/regras/`, `src/prototype/`, `src/ui/` e `lite/` atualizados |
| v0.3.18 | 22/10/2026 | Valores da pesquisa do Sirius (faturamento e investimento em TI) viram métricas próprias na aba de dados financeiros, por decisão do dono do produto (D-17; 02, 03, 08, 10 e 16). Depois: "não divulga dados financeiros" vira campo da empresa e a porcentagem de investimento em TI é calculada pelo Canis, por delegação do dono do produto; a aba financeira mantém o gráfico de evolução; nova questão Q-56, estimativa automática de valores (02, 10, 12, 13 e 16). Por fim, o Lite ganha a tabela Dados financeiros: cada par Ano e Valor do Sirius vira uma linha por empresa, métrica e ano, com vários anos na mesma célula, valor no formato brasileiro, moeda pelo símbolo, pela coluna Moeda ou pelo país, fonte Migração Sirius e confiança Baixa; valor sem ano é erro; sai um terceiro arquivo; o “✗” de Não divulga sai como Sim; o exemplo embutido ganha dados de empresa e financeiros no estilo do Sirius. Listas Métrica financeira, Moeda e Confiança e o campo `nao_divulga_financeiro` nas regras compartilhadas (02; 08 §2 e §8). Arquivos 02, 03, 08, 10, 12, 13 e 16, `canis.md`, `src/lib/regras/` e `lite/` atualizados |
| v0.3.19 | 23/10/2026 | Pasta reorganizada: `docs/`, `briefing/` (`canis.md` e a especificação v0.1), `design/` e `codigo/` (app, Lite, regras e ferramentas); `src/lib/regras/testar.cjs` passa a ler `../docs`. Novo arquivo 17: estado do projeto e do código, o que falta para o MVP, decisões PROPOSTAS que bloqueiam cada fatia, inconsistências abertas de 16 §10, perguntas sem resposta e próximos passos, depois da leitura completa dos documentos. `CLAUDE.md` aponta para ele |
| v0.3.20 | 23/10/2026 | Por decisão do dono do produto, o trabalho é feito só no Claude Code e a cópia de `docs/` e do `canis.md` no projeto do claude.ai deixa de ser mantida. `CLAUDE.md`, 16 §12 e 17 atualizados |
| v0.3.21 | 02/12/2026 | Canis Lite fora do Canis: virou o Laika, projeto à parte desde 29/10/2026. Sai a pasta `lite/`, o teste das regras deixa de comparar o Lite, e os docs passam a apontar para o Laika (D-58 com nota de atualização). Canis no GitHub, com publicação no GitHub Pages; Next.js 16.4.6. |
| v0.3.22 | 02/12/2026 | Canis usa o Grin (D-59), etapa 1: tokens, fontes e temas do Grin 3.10; app na versão 0.2.0. |
| v0.3.23 | 02/12/2026 | Grin, etapa 2 (D-59): barra lateral, Ajuda, Tema e Aparência do Grin; tema e fonte saem do menu do usuário; tela editada à mão, sem o conversor; app na versão 0.3.0. |
| v0.3.24 | 02/12/2026 | Grin, etapa 3 (D-59): telas de lista com as medidas do Grin, sem barra superior (busca e conta na barra lateral), Revisão e Arquivo no grupo Gestão, Exportar no cabeçalho; app na versão 0.4.0. |
| v0.3.25 | 02/12/2026 | Logo do Canis: marca Sirius (três triângulos equiláteros em volta do centro), escolhida por enquanto pelo dono do produto (D-59); app na versão 0.4.1. |
| v0.3.26 | 02/12/2026 | Busca fora da barra lateral, para a barra não rolar; paleta de comandos no atalho ⌘K (D-59); app na versão 0.4.2. |
| v0.3.27 | 02/12/2026 | Marca do Canis com a regra do Grin (24 × 24 px, viewBox do desenho) também na entrada e no carregamento; app na versão 0.4.3. |
| v0.3.28 | 02/12/2026 | Revisão e listas com o que o Laika já tinha melhorado (D-59): tipos de problema agrupados por nível, abas por módulo, Saúde mais leve, células com problema marcadas e contagem no cabeçalho; app na versão 0.5.0. |
| v0.3.29 | 02/12/2026 | Sem o botão de tema na barra lateral: o tema fica no painel Aparência (Grin 3.11, botão opcional); app na versão 0.5.1. |
| v0.3.30 | 03/12/2026 | Filtro de texto com "é qualquer de" (cidade, RF-GER-005, SIR-152) e filtro "País da empresa" no catálogo de soluções (SIR-132); D-59 item 21, 14 e 17 atualizados; app na versão 0.8.1. |
| v0.3.31 | 03/12/2026 | Aviso "Empresa sem CIO" (RN-EMP-012, D-59 item 22): só o tipo de cargo CIO conta; empresas ativas com relacionamento Evento; calculado pelos vínculos atuais. 03, 12, 14 e 17 atualizados; app na versão 0.8.2. |
| v0.3.32 | 03/12/2026 | 17 atualizado: formulários e diálogos no Grin pausados com a proposta registrada, à espera da escolha do dono do produto. |
| v0.3.33 | 04/12/2026 | Papel do Canis e do novo EVE registrado pelo dono do produto: 00 ganha a seção "Canis e o EVE" (substituto do Sirius com um só espaço de dados; EVE como diretório configurável que integra as ferramentas e consome a API do Canis; tecnologia do EVE não muda a do Canis). Q-24 corrigida, Q-14 parcial, 14, 16 §10 item 6 fechado, `canis.md`, `CLAUDE.md` e 17 atualizados. |
| v0.3.34 | 04/12/2026 | Formulários de Pessoa e Empresa na gaveta do Grin (480 px) e campos de formulários e diálogos com as classes do Grin (D-59 item 23); app na versão 0.8.3. |
| v0.3.35 | 04/12/2026 | Diálogos com as medidas do Grin: 480 px, cabeçalho, corpo e rodapé do `.dialog` (D-59 item 24); app na versão 0.8.4. |
| v0.3.36 | 04/12/2026 | Recursos do Canis aprovados para o Grin (D-59 item 25); a paleta de comandos fica só no Canis. 17 atualizado. |
| v0.3.37 | 04/12/2026 | 17 atualizado: recursos aprovados já publicados no Grin 3.12 e 3.13; falta a busca avançada E/OU. |
| v0.3.38 | 04/12/2026 | Canis no Grin 3.14, a mesma versão do Laika e do Vezen (D-59 item 26); app na versão 0.8.5. |
| v0.3.39 | 04/12/2026 | Canis com a aparência dos componentes do Grin 3.14 (saúde, calendário, filtro, ordenação, carregamento, telefone, opção Criar), D-59 item 27; app na versão 0.8.6. |
| v0.3.40 | 05/12/2026 | Correções do dono do produto na lista e no registro (densidade só em Aparência, Colunas só ícone, Filtro ao lado da busca, sem escopo de status nem visualizações, abas do Grin, Não contatar em vermelho, sem código do registro na interface), D-59 item 28; app na versão 0.8.7. |
| v0.3.41 | 05/12/2026 | Canis no Grin 3.15, com as regras do item 28 registradas no Grin; Laika e Vezen na mesma versão (D-59 item 29); app na versão 0.8.8. |
| v0.3.42 | 05/12/2026 | Nível de saúde Obs no lugar de Info e indicadores de inativo e Não contatar à esquerda do nome, só com ícone; Grin 3.16 (D-59 item 30); app na versão 0.8.9. |
| v0.3.43 | 05/12/2026 | Nível de saúde Observação por extenso, Grin 3.17 (D-59 item 31); app na versão 0.8.10. |
| v0.3.44 | 05/12/2026 | Marca do Canis com os três triângulos de ponta para cima (D-59 item 32); app na versão 0.8.11. |
| v0.3.45 | 05/12/2026 | Marca do Canis: o desenho inteiro girado, com as pontas para cima (D-59 item 33, corrige o item 32); app na versão 0.8.12. |
| v0.3.46 | 05/12/2026 | Correções do dono do produto no registro da empresa, nos dados financeiros, na Revisão e nas transições; Duplicados fora da barra lateral; verificação por área (RN-ATU-002); Grin 3.18 (D-59 itens 34 e 35); app na versão 0.8.13. |
| v0.3.47 | 05/12/2026 | Ícone de verificar verde para área em dia; comparação de duplicados dentro da Revisão (D-59 item 36); app na versão 0.8.14. |
| v0.3.48 | 05/12/2026 | Data real no protótipo e cabeçalho do registro reorganizado (D-59 item 37); app na versão 0.8.15. |
| v0.3.49 | 05/12/2026 | Editar por área, edição de participações em eventos e comunidades, "Última atualização" ao lado de Verificar, ordem dos ícones (D-59 item 38, RN-ATU-005); app na versão 0.8.16. |
| v0.3.50 | 05/12/2026 | Valores curtos nos cartões de dados financeiros (D-59 item 39); app na versão 0.8.17. |
| v0.3.51 | 05/12/2026 | Página inicial do Canis com busca e atalhos (D-59 item 40); app na versão 0.8.18. |
| v0.3.52 | 05/12/2026 | Busca da página inicial com foco e abas de tipo, movimento na troca de tela, Ranking no lugar de Dados financeiros na barra lateral (D-59 item 41); app na versão 0.8.19. |
| v0.3.53 | 05/12/2026 | Página inicial na altura da janela, atalhos com cara de botão e resultados com entrada mais suave (D-59 item 42); app na versão 0.8.20. |
| v0.3.54 | 05/12/2026 | Ranking em Gestão, fora dos atalhos (D-59 item 43); app na versão 0.8.21. |
| v0.3.55 | 05/12/2026 | Ajuda > Limpar cache, Grin 3.19 (D-59 item 44); app na versão 0.8.23. |
| v0.3.56 | 05/12/2026 | Lado direito das tabelas não fica mais coberto (D-59 item 45); app na versão 0.8.24. |
| v0.3.57 | 05/12/2026 | Menu da linha preso à linha, sem separador vazio (D-59 item 46); app na versão 0.8.25. |
| v0.3.58 | 05/12/2026 | Botões da linha junto ao nome (D-59 item 47); app na versão 0.8.26. |
| v0.3.59 | 06/12/2026 | Grin 3.20: barras de rolagem finas, em cinza de baixo contraste e sem trilho; app na versão 0.8.27. |
| v0.3.60 | 06/12/2026 | Canis no Grin 3.21 (logo clicável, cards sem tremer, padrões de página inicial e de movimento); app na versão 0.8.28. |
| v0.3.61 | 06/12/2026 | App 0.8.29 no Grin 3.22: base de exemplo compartilhada com o Laika (cerca de 400 empresas e 2.200 pessoas a mais), guardada no navegador só como diferença; Limpar cache devolve o exemplo ao estado inicial (D-59 item 48). |
| v0.3.62 | 06/12/2026 | App 0.8.30: na base de exemplo, cada nome completo aparece uma vez só (sem homônimos que a regra de duplicados acusaria); o item Limpar cache da Ajuda diz que os dados de exemplo voltam ao estado inicial. |
| v0.3.63 | 06/12/2026 | App 0.8.31: tela Histórico (todas as alterações) e botão de tema no rodapé da barra lateral, como no Laika (D-59 item 49). |
| v0.3.64 | 06/12/2026 | App 0.8.32 no Grin 3.23 (tela de opções); nada muda nas telas do Canis. |
| v0.3.65 | 06/12/2026 | App 0.8.33: colunas de número sem corte e ajuste por duplo clique; Ranking com filtros e colunas padrão para comparar (D-59 item 50). |
| v0.3.66 | 06/12/2026 | App 0.8.34: conta do usuário no canto superior direito, fora da barra lateral (D-59 item 51). |
| v0.3.67 | 06/12/2026 | App 0.8.35: filtros e colunas opcionais de UF, cidade, categoria e porte no Ranking (D-59 item 52). |
| v0.3.68 | 06/12/2026 | App 0.8.36: conta do usuário como avatar na linha do título, à direita das ações (D-59 item 51). |
| v0.3.69 | 06/12/2026 | App 0.8.37: conta do usuário com avatar, nome e papel na linha do título; Exportar e ação principal na linha da busca (D-59 item 53). |
| v0.3.70 | 13/12/2026 | App 0.8.38: Grin 3.24; Limpar cache apaga tudo o que o Canis guarda no navegador (alterações nos dados e preferências), com confirmação quando há alterações (pedido do dono do produto). |
| v0.3.71 | 14/12/2026 | App 0.8.39: Grin 3.25; regra de tom do Grin no Canis, com o verificador `tools/check-tone.cjs` e os textos da tela reescritos; página inicial com o cabeçalho na posição de todas as telas e a busca logo abaixo; Ajuda sem a linha de explicação do Limpar cache (D-59 item 54). |
| v0.3.72 | 14/12/2026 | App 0.8.40: Grin 3.26 (controles `.sm` com a altura padrão da densidade, 32 px na compacta; tabela com `position: relative` na área de rolagem; gaveta fechada da barra lateral sem a faixa no celular; título da página sem reticências; contorno de foco só no botão dentro do campo). |
| v0.3.73 | 17/12/2026 | App 0.8.41: Duplicados de volta na barra lateral, abaixo de Revisão, como no Laika, com filtro Tipos de duplicado; sai o diálogo Comparar possíveis duplicados; na Revisão, o aviso de duplicado leva a Duplicados (D-59 item 55). Tabelas sem espaços em branco que geravam avisos do React. |
| v0.3.74 | 17/12/2026 | App 0.8.42: Ranking por país, com a posição contada só entre os valores filtrados; base de exemplo com valores na escala da moeda de cada país; sai o interruptor de registros de preenchimento (D-59 item 56). |
| v0.3.75 | 17/12/2026 | App 0.8.43: ficha da edição e da comunidade; Adicionar participante e Adicionar membro a partir delas; formulário Nova edição (D-59 item 57). |
| v0.3.76 | 17/12/2026 | App 0.8.44: Canis e Laika iguais em Revisão e Duplicados; mescla (RN-DUP-004 decidido); aviso de duplicado por motivo; desfazer e refazer com pilha; Revisão com Observação; regra do Não disponível igual à do Laika; ações de gênero e relacionamento (D-59 item 58). |
| v0.3.77 | 18/12/2026 | App 0.8.45: Segmento e Subsegmento no lugar da Categoria (RN-EMP-006, D-59 item 59), em `codigo/src/lib/segmentos.js`; CNAE como ligação, com Preencher pela CNAE e aviso de segmento diferente; categoria antiga do Sirius pela equivalência. Docs 01, 02, 03, 04, 08, 10, 12 e 15 |
| v0.3.78 | 18/12/2026 | App 0.8.46: filtro em uso mostra o valor escolhido no menu Filtro (D-59 item 60) |
| v0.3.79 | 18/12/2026 | App 0.8.47: Grin 3.28; página Ajuda no lugar do painel (D-59 item 61) |
| v0.3.80 | 18/12/2026 | App 0.8.48: logo trocado com o do Vezen (D-59 item 62) |
| v0.3.81 | 19/12/2026 | App 0.8.49: células marcadas como numa planilha nas listas; registro abre pelo nome, clique duplo ou Enter; Grin 3.32 (D-59 item 63) |
| v0.3.82 | 19/12/2026 | App 0.8.50: ações da linha no menu do botão direito, no lugar dos ícones ao passar o mouse (D-59 item 64) |
| v0.3.83 | 19/12/2026 | App 0.8.51: Verificar tudo e ir para o próximo só na Revisão (D-59 item 65) |
| v0.3.84 | 19/12/2026 | App 0.8.52: sai Verificar tudo e ir para o próximo, também da Revisão (D-59 item 66) |
| v0.3.85 | 19/12/2026 | App 0.8.53: menu do botão direito só com ver, editar e copiar, e mais rápido (D-59 item 67) |
| v0.3.86 | 19/12/2026 | App 0.8.54: nível da coluna Saúde sem clique nas listas (D-59 item 68) |
| v0.3.87 | 20/12/2026 | App 0.8.55: linha marcada no lugar do nome no menu do botão direito; Revisão sem Ações rápidas para o Leitor (D-59 item 69) |
| v0.3.88 | 20/12/2026 | App 0.8.56: Grin 3.33, borda animada nas células copiadas (D-59 item 70) |
| v0.3.89 | 20/12/2026 | 17: pendências ao fim da sessão de 20/12/2026 |
| v0.3.90 | 20/12/2026 | App 0.8.57: menu do botão direito do Grin 3.34 no lugar do próprio (D-59 item 71) |
| v0.3.91 | 20/12/2026 | App 0.8.58: o menu do botão direito diz o nome do registro com várias linhas marcadas (D-59 item 72) |
| v0.3.92 | 20/12/2026 | App 0.8.59: a coluna de ações é sempre a última (D-59 item 73) |
| v0.3.93 | 20/12/2026 | App 0.8.60: Ações rápidas congeladas, fora da Revisão (D-59 item 74) |
| v0.3.95 | 20/12/2026 | App 0.8.62: sai Contatos no Canis do cabeçalho da empresa (D-59 item 76) |
| v0.3.94 | 20/12/2026 | App 0.8.61: registro em página inteira com o componente do Grin 3.38 (D-59 item 75) |
| v0.3.102 | 22/12/2026 | Novo 19: família de ferramentas, com a padronização Canis ↔ Laika, a primeira revisão do Vezen e do Webb e as próximas revisões. O que mudou nas gavetas foi registrado no `BACKLOG.md` do Grin |
| v0.3.101 | 22/12/2026 | App 0.8.67: botões com o .btn do Grin; estado verificado com aria-pressed (D-59 item 82) |
| v0.3.100 | 22/12/2026 | App 0.8.66: blocos Empresa e cargo e Relacionamento na ficha da pessoa (D-59 item 81) |
| v0.3.99 | 22/12/2026 | App 0.8.65: ficha igual à do Laika 1.31.0 (D-59 item 80) |
| v0.3.98 | 22/12/2026 | App 0.8.64: menus com o item do Grin, como no Laika; validação pelas regras compartilhadas (D-59 itens 78 e 79) |
| v0.3.97 | 22/12/2026 | Novo 18: critérios de detecção do Canis e do Laika, levantados do código, com seis diferenças a decidir |
| v0.3.96 | 22/12/2026 | App 0.8.63: cabeçalho do registro sem Última atualização, Porte e Verificar; Verificar tudo no menu Mais ações (D-59 item 77) |
