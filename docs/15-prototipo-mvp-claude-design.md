# 15. Protótipo do MVP: especificação para o Claude Design

Versão 1 · 08/10/2026 · Base: documentos 00 a 14 (documentação v0.3.2) e conversas do projeto até 08/10/2026.

Pacote para o Claude Design construir o primeiro protótipo do Canis. É uma compilação autossuficiente: reúne regras, telas, textos e dados para que o protótipo seja feito só com este arquivo. Não cria regras novas nem substitui os documentos de origem. Os IDs entre parênteses (RN, RF, D, Q, NFR, SIR, L) apontam para a origem; em caso de divergência, valem os documentos 02 a 14.

Quase tudo aqui está PROPOSTO. O protótipo serve para testar essas propostas com a equipe antes das decisões (D-40). O que estava em dúvida, em conflito ou sem decisão ficou fora e está na seção 2.3, com o que mudaria na tela se entrar depois.

## 0. Como usar

1. No Claude Design, crie um protótipo em alta fidelidade.
2. Anexe só este arquivo. Os outros documentos do projeto têm itens ainda em discussão e confundiriam o protótipo.
3. Cole o pedido abaixo.
4. Revise as telas P1 e depois peça as P2 (seção 2.1).
5. Teste com a equipe usando o roteiro da seção 8. O protótipo só segue para o Claude Code depois do teste e dos ajustes (11, seção 2).

```text
Crie um protótipo interativo, em alta fidelidade, do Canis: sistema web interno em que a equipe de uma organizadora de eventos para executivos mantém o cadastro de empresas, pessoas, vínculos entre elas, eventos, comunidades e soluções. O Canis substitui o Sirius, um sistema antigo, lento e com dados pouco confiáveis.

Siga o documento anexo: telas, regras, textos das mensagens e dados fictícios. Não invente regras de negócio. Quando algo não estiver definido, escolha a solução mais simples e coerente com o documento e registre a escolha na tela "Notas do protótipo".

Requisitos:
- Interface em português do Brasil, desktop a partir de 1280 px, temas claro e escuro.
- Componentes e visual compatíveis com shadcn/ui (Radix) e ícones Lucide, porque o produto final será construído com eles.
- Use os dados fictícios do Anexo A, em memória. Salvar, vincular, desvincular, confirmar dados, arquivar, desfazer, restaurar e exportar precisam funcionar dentro do protótipo.
- No menu do usuário, inclua o seletor "Ver como" (Leitor, Editor, Gestor, Administrador) para mostrar o que muda por papel.
- Construa primeiro as telas P1 e os fluxos da seção 2.2; depois, as telas P2.
```

## 1. O produto em uma página

- O que é: o Canis é a nova geração do Sirius, o cadastro operacional de uma empresa que organiza eventos corporativos para executivos (CIOs, CFOs, CEOs e outros). Guarda empresas, pessoas, vínculos entre elas com histórico, dados financeiros anuais das empresas, soluções que as empresas oferecem, eventos (séries, edições, participações e patrocínios), comunidades e prêmios (00).
- Quem usa: só a equipe interna, formada por comercial e patrocínio, produção de eventos, comunidades e conteúdo, liderança e a equipe de Leads, que mantém a base. Cerca de 10 pessoas usam todo dia; até 100 têm acesso (00).
- Problema: o Sirius tem interface de cerca de 15 anos, dados duplicados ou desatualizados, vínculos que se perdem, telas lentas e desorganizadas e erros técnicos aparecendo para o usuário. A equipe registrou 175 chamados de melhoria, e nenhum está confirmado como resolvido (14).
- Funcionalidade-chave: buscar qualquer pessoa ou empresa e ver, em uma tela, onde ela está hoje, por onde passou, de quais eventos participou e quão confiável está o registro. A confiabilidade é do registro inteiro (indicador de saúde), não de cada campo (RN-SAU-001).
- Meta de agilidade: cadastrar uma pessoa com empresa nova em menos de 90 segundos (00, indicadores de sucesso).
- Escala: mais de 20.000 empresas e muito mais pessoas hoje; o produto é projetado para 100.000 empresas e 1.000.000 de pessoas (NFR-01). Por isso toda lista é paginada e, acima de 10.000 resultados, a contagem mostra "mais de 10.000".
- Plataforma: aplicação web; desktop a partir de 1280 px, tablet a partir de 768 px; celular fora do escopo, mas a tela não pode quebrar (D-01, NFR-11).
- Fora do produto: CRM completo, venda de ingressos e check-in, envio de campanhas, telemarketing, acesso de pessoas externas, dados sensíveis e documentos pessoais (00, RN-LGP-003).

## 2. Escopo do protótipo

### 2.1 Telas

| # | Tela | Prioridade | Base |
|---|---|---|---|
| 1 | Estrutura: barra lateral, topo, menu do usuário | P1 | D-33, 05 §2 |
| 2 | Pessoas: lista | P1 | RF-PES-004, RF-GER-002, D-34, D-35 |
| 3 | Pessoa: detalhe, em painel lateral e em página | P1 | RF-PES-003, D-36 |
| 4 | Pessoa: formulário de criar e editar | P1 | RF-PES-001, RF-PES-002 |
| 5 | Painel "Criar empresa" dentro do cadastro de pessoa | P1 | RF-EMP-002, RN-PES-009 |
| 6 | Trocar de empresa, Desvincular, Vincular empresa, Adicionar funcionário | P1 | RF-PES-005, RF-PES-006, RF-EMP-007 |
| 7 | Empresas: lista | P1 | RF-EMP-006 |
| 8 | Empresa: detalhe, com dados financeiros | P1 | RF-EMP-004, RF-EMP-005 |
| 9 | Empresa: formulário de criar e editar | P1 | RF-EMP-001, RF-EMP-003 |
| 10 | Revisão | P1 | RF-REV-001 |
| 11 | Arquivo | P1 | RF-ARQ-001, RF-ARQ-002 |
| 12 | Exportar | P1 | RF-EXP-001 |
| 13 | Paleta de comandos | P1 | RF-GER-001 |
| 14 | Eventos: edições, detalhe da edição, séries e prêmios | P2 | RF-EVT-001 a RF-EVT-006, RF-PRE-001 |
| 15 | Comunidades | P2 | RF-COM-001, RF-COM-002 |
| 16 | Soluções: catálogo | P2 | RF-SOL-001, RF-SOL-002 |
| 17 | Configurações | P2 | RF-CFG-001 a RF-CFG-004 |
| 18 | Entrar e primeiro acesso | P2 | RF-ACE-001 a RF-ACE-003 |
| 19 | Notas do protótipo | P2 | Escolhas feitas pelo Claude Design e botão para restaurar os dados de exemplo |

O roteiro de teste da seção 8 precisa das telas P1 e P2.

### 2.2 Fluxos que precisam funcionar de ponta a ponta

Baseados nos fluxos críticos do R1 (09, seção 7).

1. Criar pessoa com empresa existente.
2. Criar pessoa criando a empresa no painel lateral, sem perder o que já foi digitado.
3. Tentar salvar um e-mail já cadastrado e seguir o link para o registro existente.
4. Trocar a pessoa de empresa.
5. Desvincular, escolhendo "Sem empresa" ou "Revisar depois".
6. Confirmar dados e ver o problema sair da Revisão.
7. Arquivar e desfazer.
8. Restaurar pelo Arquivo (Gestor).
9. Excluir permanentemente pelo Arquivo (Administrador).
10. Filtrar por "está vazio", combinar filtros e limpar tudo.
11. Exportar a visualização atual.
12. Adicionar várias pessoas a uma edição de evento (P2).
13. Entrar por convite com chave de acesso (P2).

### 2.3 Fora deste protótipo

Itens pulados por dúvida, conflito, falta de decisão ou release posterior. Não devem aparecer nas telas.

| Item | Por que ficou fora | O que muda na tela se entrar depois | Ref. |
|---|---|---|---|
| Integrações com Portal, Serpente e EVE | Funcionamento ainda desconhecido; lacunas de criticidade alta | Participações e dados de pessoas ganham origem automática; possível tela de sincronização | Q-31, L-01, L-02 |
| Consulta automática de CNPJ (o Sirius usa o CNPJá) | No Canis está no R2 e falta definir quem contrata o serviço. Tirar na virada é uma perda para a equipe | Botão "Buscar dados do CNPJ" no formulário de empresa | D-10, Q-36, SIR-119 |
| Situação "empresa sem CIO" e cobertura de liderança de TI | Regra sem decisão: quais cargos contam, como tratar patrocinadoras | Indicador e filtro próprios na lista de empresas. O protótipo só tem a coluna derivada "Tipos de cargo atuais" | L-03, SIR-022 a SIR-027 |
| Relacionamento múltiplo e lado patrocinador (PAT) no cargo | Conflito entre o Canis (um tipo por empresa) e o Sirius e o novo EVE (vários) | Relacionamento vira seleção múltipla; tipo de cargo ganha a dimensão patrocinador | L-04 |
| Taxonomia da empresa: natureza, esfera, poder, segmento, segmento pesquisa, setor | Sem decisão | Seção Classificação do formulário e filtros | L-05 |
| Dados financeiros ampliados: métricas de órgão público, percentual de investimento, "não divulga", "não datado", dado principal, Capex e Opex | Sem decisão | Aba Dados financeiros | L-06 |
| Número exato de funcionários e perfil de TI | Sem decisão | Nova seção no formulário de empresa | L-07 |
| Contatos de terceiros (secretária, assessor), ramal e nome de crachá | Exige decisão e base legal | Nova seção ou aba na pessoa | L-08 |
| Catálogo de interesses, abrangência geográfica, categorias macro e micro | Sem decisão | Aba Soluções e catálogo | L-09 |
| Comunidades com critérios de entrada | Sem decisão | Detalhe da comunidade | L-10 |
| Grupo empresarial, matriz e filial, histórico de nomes | Sem decisão | Detalhe da empresa | L-11 |
| Rankings de empresas | Sem decisão | Nova aba na empresa | L-12 |
| Responsável comercial e integração com o Salesforce | Sem decisão | Campo na empresa patrocinadora | L-13 |
| Efeito em cascata ao inativar empresa ou pessoa | A regra da operação diverge da proposta | Diálogos de inativar | L-14 |
| Programa Fraterno | Sem decisão | Detalhe da pessoa | L-15 |
| Foto e perfil institucional | Depende do substituto do Portal | Cabeçalho da pessoa e da empresa | L-16 |
| Origem do contato e indicação de empresa | Decisão de detalhe pendente | Campo novo | L-17 |
| Inscrições estadual e municipal; razão social e endereço obrigatórios | Decisões pontuais pendentes | Formulário de empresa | SIR-001, SIR-007, SIR-052 |
| Lista de estados, departamentos ou províncias para todos os países | Fonte e rótulo pendentes | Campo de estado vira lista também fora do Brasil | L-18 |
| Notas na exportação | Decisão pendente | Coluna nova no arquivo | L-19 |
| Destaque de campos alterados | Significado do pedido incerto | Marcação visual de alterações | L-21 |
| Problema "Candidato a eliminação" (retenção) | Prazo em aberto: proposta de 5 anos, operação usa 2 | Novo tipo de problema na Revisão | Q-16, RN-LGP-008 |
| Assistente de importação | R2 | Área Importações | RF-IMP-001, SIR-166 |
| Mescla de duplicados | R2 | Ação "Mesclar" no aviso de duplicado | RN-DUP-004, SIR-085 |
| Visualizações salvas pessoais | R2 (o Sirius já tem; Q-29 avalia antecipar) | Menu de visualizações | RF-GER-003 |
| Seguir registros e avisos de alteração por e-mail | R2 | Botão Seguir e preferências no menu do usuário | D-52, SIR-120 |
| Exportação em PDF, exportação dos dados de um titular, registro de solicitações LGPD | R2 | Diálogo de exportação e área LGPD | RF-EXP-002, RF-LGP-003, RF-LGP-004 |
| Painel com gráficos | R3 | Item Painel na barra lateral | RF-GER-004 |
| Telas de migração e reconciliação | Trabalho técnico, sem tela para a equipe | | D-50 |

Não entram por regra, e por isso não são pendências: CPF, RG, data de nascimento, passaporte, estado civil, naturalidade, endereço residencial, dados de saúde e restrições alimentares, caixa "receber news" (RN-LGP-003, RN-LGP-004, SIR-090, SIR-092 a SIR-095, SIR-097); funções sem uso do Sirius, como listas de convite, envio de e-mails, teleatendimento, Classificar, Consolidar e as abas Comercial, Visitas e Canais (00, SIR-037, SIR-039, SIR-040).

### 2.4 Hipóteses e inconsistências resolvidas

Quando uma decisão mais recente substitui uma referência antiga, vale a mais recente. Conflitos sem decisão foram pulados (2.3).

| # | Tema | O que os documentos dizem | No protótipo |
|---|---|---|---|
| 1 | Decisões que mudam telas | 05 §14 pede decidir D-09, D-11 e D-27 antes de prototipar; as três seguem PROPOSTAS | O protótipo usa as recomendações delas como hipóteses; o teste ajuda a decidir |
| 2 | Aviso de filial por raiz de CNPJ | RF-EMP-001 CA-4 prevê o aviso; D-10 (DECIDIDO) e RN-EMP-004 o eliminam | Sem aviso por raiz |
| 3 | Release de Eventos e Comunidades | RF-PES-003, RF-EMP-004, RF-PES-010 e 05 §3 e §14 marcam abas, ações em lote e uma tarefa de teste como R2; D-03 revisado, posterior, pôs tudo no R1 | Vale D-03 revisado: abas, ações em lote e tarefa entram |
| 4 | Assistente de importação entre os fluxos a prototipar (05 §14) | Importação é R2 (D-03, RF-IMP-001) | Fica fora |
| 5 | Tarefa de teste "Encontre os CIOs sem empresa" (05 §14) | O tipo de cargo fica no vínculo; pessoa sem empresa não tem tipo de cargo | Reescrita: "Encontre as pessoas com vínculo pendente e vincule uma delas" |
| 6 | Avisos de duplicado por semelhança | 00 cita só "duplicidade exata" no R1; D-14, RN-DUP-002 e RF-DUP-001 põem os avisos no R1 | Avisos entram |
| 7 | Valores do tipo de relacionamento | Proposta genérica do Canis (Prospect, Cliente e outros) em aberto (Q-21); a operação limpou a lista do Sirius e o novo EVE usa quatro valores (SIR-102) | Valores da operação: Evento (CxOs), Patrocinador, Fornecedor, Parceiro. Um valor por empresa, como em RN-EMP-007; seleção múltipla depende de L-04 |
| 8 | Motivos de status da pessoa | A lista proposta não tem Falecido nem Aposentado; SIR-087 pede os dois | Incluídos, só para pessoas |
| 9 | Cotas de patrocínio e categorias de solução | Listas em aberto (Q-21, Q-32) | Valores de exemplo, marcados como tal |
| 10 | Lugar dos prêmios na interface | 05 não define; 06 põe Prêmios no módulo Eventos | Lista em Eventos e bloco na aba Eventos da pessoa e da empresa |
| 11 | Filtro padrão "Ativos" | RN-STA-004 mostra só Ativos por padrão; SIR-030 e SIR-160 mostram que o filtro escondido confunde | Padrão mantido e sempre visível na barra da lista |
| 12 | Papel por módulo | D-06 permite papéis diferentes em cada módulo | O seletor "Ver como" aplica o mesmo papel a todos os módulos, para simplificar |
| 13 | Telefone da empresa e última participação nas listas de pessoas | Decisão de detalhe pendente (L-19) | Colunas derivadas opcionais, ocultas por padrão; nada é copiado para a pessoa (SIR-074, SIR-148) |
| 14 | Tipos de cargo atuais na lista de empresas | Não especificado; L-03 sugere indicador derivado dos vínculos | Coluna e filtro derivados, sem regra de cobertura. Apoio provisório até a decisão de L-03 |
| 15 | Valor financeiro de destaque | Não definido (SIR-064) | Resumo mostra o ano mais recente de cada métrica, com o ano visível |
| 16 | Contagens e indicadores | RN-STA-004: painéis e indicadores contam só Ativos | Revisão e contador da barra lateral consideram só registros Ativos |
| 17 | E-mail pessoal autorizado e domínio diferente da empresa | RN-SAU-002 classifica o e-mail pessoal autorizado como Informativo, mas RN-PES-010 também o marcaria como domínio diferente (Atenção), e o Informativo nunca apareceria | E-mail pessoal autorizado não gera o aviso de domínio diferente |

## 3. O que não pode se repetir do Sirius

Cada linha é um comportamento obrigatório no protótipo, tirado dos chamados (14).

| # | No Sirius | No protótipo | Chamados |
|---|---|---|---|
| 1 | Campos obrigatórios descobertos só ao salvar, alguns escondidos fora da tela | Asterisco e legenda "* obrigatório" antes de qualquer validação; nenhum obrigatório fora da tela | SIR-001, SIR-002 |
| 2 | Formulário diferente na inserção, na edição e conforme o caminho de entrada | Um formulário por entidade para criar e editar, igual por qualquer caminho; o detalhe usa as mesmas seções do formulário | SIR-003, SIR-103, SIR-139, SIR-175 |
| 3 | Salvar falhava sem dizer o motivo; erros de banco de dados e de PHP na tela | Resumo de erros no topo com link para cada campo; mensagens no formato "o que aconteceu, por quê, o que fazer"; erro do sistema só com código | SIR-019, SIR-084, SIR-103, SIR-163 |
| 4 | A mensagem de erro continuava depois de o campo ser corrigido | Validação ao sair do campo; o erro some assim que o valor fica válido | SIR-058 |
| 5 | CNPJ colado perdia os dois últimos dígitos; a máscara impedia empresa sem CNPJ e estrangeira; rótulo "CNPJ" para tudo | Colar com pontuação é aceito e normalizado; máscara só na exibição; rótulo, máscara e validação conforme país e tipo; "Não disponível" só fora do Brasil | SIR-004, SIR-005, SIR-006 |
| 6 | Mesma identificação em duas empresas; pessoa duplicada descoberta só ao salvar | Bloqueio por identificação e por e-mail com link para o registro existente; pessoas parecidas sugeridas enquanto se digita o nome | SIR-005, SIR-084, SIR-086 |
| 7 | País dos dados gerais diferente do país do endereço; "Brasil" como padrão | Um país por empresa, sem valor padrão | SIR-041, SIR-042, SIR-043 |
| 8 | A moeda deixava de acompanhar o país | Cada valor financeiro tem moeda, preenchida pelo país da empresa e editável, exibida com o código (BRL, USD) | SIR-042, SIR-056, SIR-057, SIR-058, SIR-068 |
| 9 | Número do endereço só aceitava dígitos | Número do endereço é texto | SIR-053 |
| 10 | Celular com máscara errada, sem formato internacional, EUA no formato brasileiro, cópia que falhava | País e número; exibição no formato do país; colar e copiar preservam os dígitos | SIR-078, SIR-079, SIR-080 |
| 11 | Contatos e endereços da empresa copiados para as pessoas, gerando duplicidade e divergência | Nada é copiado: a pessoa mostra dados da empresa por referência, só para leitura | SIR-074, SIR-081, SIR-107 |
| 12 | Vários campos "Situação" sem dizer de quê; "Selecione" em campo obrigatório | Um único "Status" por registro, que nasce Ativo; campo obrigatório com valor inicial não oferece opção vazia | SIR-028, SIR-029 |
| 13 | Filtro "Ativas" pré-aplicado sem o usuário perceber | Escopo "Ativos" sempre visível, com contagem ("25 pessoas ativas") e o atalho "Incluir inativos" | SIR-030, SIR-160 |
| 14 | Exportação diferente da tela, células mescladas, dados fora da coluna, arquivo de 52 MB | Exporta exatamente filtros, colunas e ordem da tela; mostra o número de linhas antes; uma linha por registro; identificação e telefone como texto; volume grande em segundo plano | SIR-136, SIR-140, SIR-141, SIR-142, SIR-143 |
| 15 | Filtros sem seleção múltipla e sem busca de campos vazios | "É qualquer de", "está vazio" e "não está vazio" em todos os tipos de campo | SIR-047, SIR-131, SIR-140, SIR-141, SIR-158 |
| 16 | Filtrar por uma coluna oculta dava erro | Filtros independentes das colunas visíveis | SIR-157 |
| 17 | Relatórios travavam o navegador | Listas paginadas, linhas esqueleto ao carregar, nunca bloquear a tela inteira | SIR-140, SIR-173 |
| 18 | A barra de rolagem horizontal sumia | Rolagem horizontal com cabeçalho e primeira coluna fixos | SIR-169 |
| 19 | Dados inativos misturados com os ativos | E-mails anteriores, vínculos encerrados e ex-funcionários em áreas próprias | SIR-098 |
| 20 | Participações em ordem alfabética | Da mais recente para a mais antiga, na pessoa e na empresa | SIR-112, SIR-113 |
| 21 | "Data da última alteração" sem dizer de quê; nenhum jeito de registrar uma revisão | "Atualizado em" e "Verificado em" separados; "Confirmar dados" registra a revisão sem mudar dados | SIR-144 |
| 22 | Campos sem explicação de uso nem de quem preenche | Ajuda "i" nos campos não óbvios (7.11) | SIR-013, SIR-035, SIR-036, SIR-038, SIR-039, SIR-103, SIR-111, SIR-114, SIR-117 |
| 23 | Caixas pré-marcadas com efeito escondido em outros registros | Nenhuma opção pré-marcada dispara ação em outro registro | SIR-074, SIR-103 |
| 24 | A exclusão "definitiva" não excluía | Exclusão permanente só pelo Administrador, confirmada digitando o nome; o registro some de buscas e listas | SIR-089 |
| 25 | Trocar o nível do cargo acumulava valores ("CIO Nível 2 \| CSO Nível 2") | Tipo de cargo e nível com um valor cada; trocar substitui | SIR-105, SIR-106 |
| 26 | Data de nascimento não aceitava digitação | Toda data aceita digitação, além do calendário | SIR-094 |
| 27 | Quebras de linha das observações sumiam | Notas preservam as quebras de linha | SIR-099 |
| 28 | Empresa patrocinadora e empresa do público indistinguíveis | Relacionamento e selos de patrocínio na lista e no cabeçalho, com ícone e texto além da cor | SIR-032 |
| 29 | Campos, abas e filtros sem uso poluindo as telas | Só entram campos com uso definido; filtros sem uso não são recriados | SIR-016, SIR-017, SIR-037, SIR-159, SIR-174 |
| 30 | Opções repetidas nas listas | Listas controladas mantidas por Administradores, sem valores repetidos | SIR-018 |
| 31 | Empresas vazias com nome composto aparecendo sozinhas | Obrigatórios impedem registro vazio; todo registro mostra origem, autor e data | SIR-020 |
| 32 | Situação da pessoa misturando estado e motivo (Falecido, Ex-CIO) | Status Ativo, Inativo ou Arquivado, com motivo; "Sem empresa" é afiliação, não status | SIR-087, SIR-088 |
| 33 | Rótulo "Sexo" | Campo "Gênero", opcional, com "Prefiro não informar" | SIR-096 |
| 34 | Dados pessoais sem uso no cadastro (CPF, RG, nascimento, estado civil, naturalidade, passaporte) | Esses campos não existem | SIR-090 a SIR-095 |
| 35 | Permissões por usuário espalhadas e invisíveis | Papéis por módulo, visíveis em Configurações | SIR-063, SIR-135, SIR-164, SIR-168 |

## 4. Princípios e design system

### 4.1 Princípios

Da especificação de UX (05 §1):

1. Experiência corporativa moderna, inspirada em Notion e ClickUp: clara, densa quando precisa, sem enfeite.
2. Paleta minimalista; ações sempre visíveis, com tamanho e cor consistentes.
3. Desfazer vale mais que confirmar: o que é reversível acontece na hora e oferece "Desfazer"; confirmação só para o irreversível.
4. Um problema, um lugar: todos os avisos de um registro ficam no indicador de saúde.
5. O estado da tela vive no endereço: filtros, busca, ordenação e registro aberto.
6. Teclado primeiro: tudo que se faz com o mouse se faz com o teclado.
7. Erros explicam o que aconteceu, por quê e o que fazer.
8. Largura de cada campo proporcional ao conteúdo esperado.
9. Busca e filtros sempre visíveis e fáceis de desfazer.
10. Transições suaves e curtas.

### 4.2 Tokens e temas

- Tudo por tokens: cores, espaçamentos, raios, sombras, tipografia e duração de animação. Nenhuma cor escrita direto no componente (D-38).
- Cores: neutros, uma cor de marca e quatro cores de estado (sucesso, informação, atenção, crítico). A cor de marca precisa ser distinguível das quatro e não pode ser vermelha nem âmbar. Vermelho é reservado ao nível Crítico.
- Contraste AA em todas as combinações de texto e fundo, nos dois temas.
- Temas: claro, escuro e "seguir o sistema".
- Tipografia: unidades rem; três tamanhos na preferência do usuário (100%, 112,5% e 125%); algarismos tabulares nas colunas numéricas. A fonte fica a critério do Claude Design.
- Tabelas com densidade confortável e compacta.
- Movimento de 150 a 200 ms; com "reduzir movimento" ativo no sistema, sem animação.
- Larguras de campo (05 §6):

| Token | Largura | Uso |
|---|---|---|
| xs | 6 caracteres | UF, código do país |
| sm | 12 caracteres | CEP, ano, código do registro, número do endereço |
| md | 24 caracteres | CNPJ e outras identificações, telefone, cidade, datas |
| lg | 40 caracteres | Nome, sobrenome, e-mail, cargo, empresa |
| full | Linha inteira | Descrição, resumo, notas, site, LinkedIn |

### 4.3 Componentes

| Componente | Uso e regras |
|---|---|
| Indicador de saúde | Crítico: vermelho, círculo com exclamação, texto "Crítico". Atenção: âmbar, triângulo com exclamação, texto "Atenção". Informativo: neutro ou azul, círculo com "i", texto "Info". Sempre cor, ícone e texto juntos. Ao passar o mouse ou focar, abre a lista de problemas, cada um com sua ação direta (7.8). Sem problemas, fica vazio (D-27, RN-SAU-003) |
| Selo derivado | "Patrocinador 2026", "Expositor 2025", "Parceiro 2026", "Apoiador 2026". Calculado pelos eventos, nunca digitado, um por papel e ano; ícone e texto; ao passar o mouse, mostra as edições (RN-EMP-007) |
| Badge de status | Inativo e Arquivado. Ativo é o normal e não precisa de badge na lista |
| Chip de filtro | "Status: Ativo ×"; o "×" remove só aquele filtro; "Limpar tudo" aparece com dois ou mais filtros |
| Seletor segmentado | Afiliação "Empresa" e "Sem empresa", sem opção marcada no início |
| Busca com criação | Campo Empresa: busca por nome comercial, razão social, identificação ou código; a última opção é sempre "Criar empresa '[texto digitado]'" |
| Campo de formulário | Rótulo sempre visível; asterisco nos obrigatórios; ajuda "i" com texto curto; erro (bloqueia) e aviso (não bloqueia) com estilos diferentes, logo abaixo do campo |
| Campo de data | Digitação dd/mm/aaaa e calendário |
| Campo de telefone | País (Brasil por padrão) e número; aceita colar com espaços e símbolos; exibe no formato do país |
| Campo de identificação | Rótulo, máscara e validação conforme país e tipo; aceita colar com pontuação |
| Painel lateral | Detalhe rápido e criação de empresa; pode empilhar sobre o formulário da pessoa; Esc fecha; mantém visível o contexto de trás |
| Diálogo | Só para escolhas (motivo, desvincular, exportar) e para o irreversível |
| Aviso temporário com Desfazer | Por exemplo "Ana Souza foi arquivada. Desfazer", por cerca de 8 segundos |
| Banner do registro | No topo do detalhe: Não contatar; empresa do vínculo arquivada ou inativa; vínculo pendente |
| Tabela | Seção 6.1 |
| Barra de ações em lote | Aparece quando há seleção; mostra a quantidade e as ações |
| Linha do tempo | Notas e Histórico |
| Estado vazio | Mensagem e ação (7.10) |
| Carregamento | Linhas esqueleto nas tabelas; indicador dentro do botão, que fica desabilitado durante o envio; nunca bloquear a tela inteira |
| Avatar | Iniciais do nome. O Canis não guarda foto (L-16) |
| Paleta de comandos | Seção 6.13 |

### 4.4 Acessibilidade

Alvo WCAG 2.2 AA (05 §10, NFR-12):

- Toda ação acessível por teclado, em ordem lógica.
- Foco sempre visível e nunca escondido por cabeçalhos fixos ou painéis.
- Alvos de clique com pelo menos 24 por 24 px.
- Contraste AA em textos, ícones e bordas de campos, nos dois temas.
- Nenhuma informação transmitida só por cor.
- Campos com rótulo visível e associado; erros ligados ao campo e anunciados por leitores de tela.
- Tabelas com cabeçalhos corretos e ordenação anunciada.
- Atalhos com Ctrl ou Cmd; atalhos de uma tecla só, se existirem, podem ser desativados.
- Interface utilizável com zoom de 200%.
- Respeito à preferência de reduzir movimento.

### 4.5 Formatos

| Dado | Exibição |
|---|---|
| Data | dd/mm/aaaa |
| Data e hora | dd/mm/aaaa hh:mm, horário de Brasília |
| Número | 1.234,56 |
| Dinheiro | Código da moeda e valor: BRL 10.200.000.000,00. Moeda do próprio registro, sem conversão |
| Telefone | +55 11 3000-0123; +1 512-555-0140; +57 310 000 0230. Guardado no formato internacional E.164 |
| CNPJ | 48.291.735/0001-48; alfanumérico 12.ABC.345/01DE-35. Guardado sem máscara, em maiúsculas |
| Outras identificações | NIT 900.123.456-8; RUT 76.123.456-0; demais tipos como digitados |
| Códigos | PES-000123, EMP-000045, SER-000001, EVT-000011, COM-000001, SOL-000010 |
| País | Nome em português |
| LinkedIn | Normalizado para https, sem parâmetros de rastreio e sem barra final |

## 5. Estrutura, navegação e papéis

### 5.1 Estrutura

- Barra lateral recolhível. Itens principais: Pessoas, Empresas, Soluções, Eventos, Comunidades. Rodapé: Revisão (com o número de registros Críticos), Arquivo (pequeno e discreto) e Configurações (só Administrador) (D-33).
- Topo: busca global, que abre a paleta de comandos, e menu do usuário.
- Menu do usuário: Idioma (Português, English, Español; o protótipo pode ficar só em português, mas o layout deve aguentar textos até 30% maiores), Tema, Tamanho da fonte, Sessões ativas, Sair. Só no protótipo: "Ver como" e "Notas do protótipo".
- Estado no endereço: filtros, busca, ordenação, página e registro aberto. Copiar o endereço e abrir em outra aba mostra a mesma visão (RF-PES-004 CA-4). No protótipo, pode ficar no fragmento (#) do endereço.
- Atalhos: Ctrl+K ou Cmd+K abre a paleta; Ctrl+Enter salva o formulário; Esc fecha painel ou diálogo.

### 5.2 O que muda por papel

Baseado na matriz de permissões (06 §4). Ações que o papel não permite não aparecem.

| Ação | Leitor | Editor | Gestor | Administrador |
|---|---|---|---|---|
| Ver listas e detalhes | ✓ | ✓ | ✓ | ✓ |
| Criar, editar, vincular, desvincular, confirmar dados, escrever notas | | ✓ | ✓ | ✓ |
| Inativar, reativar, arquivar com desfazer | | ✓ | ✓ | ✓ |
| Restaurar do Arquivo | | | ✓ | ✓ |
| Autorizar e-mail pessoal e domínios de exceção da empresa | | | ✓ | ✓ |
| Exportar | | Se tiver a permissão | ✓ | ✓ |
| Incluir pessoas "Não contatar" na exportação | | | ✓ | ✓ |
| Ver valores de patrocínio | | | ✓ | ✓ |
| Ver a aba Histórico | | | ✓ | ✓ |
| Excluir permanentemente | | | | ✓ |
| Configurações | | | | ✓ |

No "Ver como", o papel Editor vem com permissão de exportar, que pode ser desligada para testar.

## 6. Telas

### 6.1 Padrão de lista

Vale para Pessoas, Empresas, Edições, Comunidades e Soluções. Revisão e Arquivo usam a mesma tabela, sem botão de criação e sem "Incluir inativos" (D-34, D-35).

- Cabeçalho: título, contagem e botão primário de criação.
- Barra fixa: campo de busca, "+ Filtro", chips dos filtros ativos, "Limpar tudo", atalho "Incluir inativos" sempre visível, menu de visualizações pré-definidas, Colunas, Densidade e Exportar (se o papel permitir).
- Contagem sempre visível e coerente com o escopo: "25 pessoas ativas"; com inativos, "26 pessoas"; com filtros, "4 pessoas".
- Busca: começa com 2 caracteres, espera cerca de 300 ms, ignora acentos e maiúsculas, destaca o trecho encontrado. Busca vazia volta à lista com os filtros mantidos.
- Filtros: cada filtro ativo vira um chip. Operadores por tipo de campo:

| Tipo | Operadores |
|---|---|
| Texto | contém, é, não é, está vazio, não está vazio |
| Lista | é qualquer de, não é, está vazio, não está vazio |
| Data | antes de, depois de, entre, últimos N dias, meses ou anos, está vazio |
| Número | igual, maior que, menor que, entre, está vazio |

- "Limpar tudo" volta ao padrão: só Ativos, sem outros filtros (RF-PES-004 CA-3).
- Ordenação: clique no cabeçalho; Shift+clique soma uma ordenação secundária.
- Colunas: mostrar, ocultar, reordenar arrastando e redimensionar; a preferência fica guardada por usuário e por lista. Cabeçalho e primeira coluna fixos; rolagem horizontal.
- Paginação no rodapé: 50 linhas por página (opções 25, 50 e 100); contagem exata até 10.000, acima disso "mais de 10.000".
- Ações na linha, ao passar o mouse ou focar: Ver, Editar, Copiar (e-mail, link ou código; nunca duplica o registro) e o menu Mais. Cada lista acrescenta as suas.
- Clique na linha abre o detalhe em painel lateral.
- Seleção: caixa por linha e "Selecionar todos os N resultados"; a barra de ações em lote aparece com a quantidade selecionada.
- Estados: carregando com linhas esqueleto; vazio por filtro, por busca e de módulo (7.10).

### 6.2 Pessoas: lista

Base: RF-PES-004, RF-PES-010, RF-GER-002, RN-STA-004.

- Título "Pessoas", contagem e botão "Nova pessoa".
- Busca em nome, sobrenome, e-mail atual e anteriores, empresa atual e código. "joao conc" encontra "João Conceição" (CA-1).
- Colunas padrão: Saúde, Nome, Empresa, Cargo, Tipo de cargo, Nível, E-mail, Celular, Verificado em.
- Colunas opcionais: Código, Telefone comercial, LinkedIn, Categoria da empresa, País da empresa, Relacionamento da empresa, Idioma, Alcance, Gênero, Status, Atualizado em, Não contatar, Comunidades, Telefone da empresa (derivada), Última participação (derivada).
- Célula Empresa: nome comercial com link; "Sem empresa" em texto neutro; "Pendente" com ícone de atenção.
- Célula Nome: ícone de "Não contatar" quando marcado; badge "Inativo" quando for o caso.
- Filtros: Status, Afiliação (Empresa, Sem empresa, Pendente), Empresa, Categoria da empresa, País da empresa, Relacionamento da empresa, Tipo de cargo, Nível, Alcance, Idioma, Gênero, Saúde (nível e tipo de problema), Verificado em, Atualizado em, Não contatar, Comunidade, Participou da edição, Papel em evento.
- "Empresa está vazio" mostra as pessoas Sem empresa e as Pendentes, com o chip "Empresa: está vazio ×" (CA-2).
- Visualizações pré-definidas: Todas, Sem empresa, Críticos, Verificados há mais de 2 anos.
- Ações na linha: além de Ver, Editar e Copiar, "Vincular empresa" ou "Desvincular"; no menu Mais, Confirmar dados, Inativar e Arquivar.
- Ações em lote: Arquivar, Exportar selecionadas, Adicionar à edição (P2), Adicionar à comunidade (P2). Pessoas com "Não contatar" ficam fora das ações em lote, e o diálogo informa quantas (RN-LGP-005).

### 6.3 Pessoa: detalhe

Base: RF-PES-003, RF-PES-007, RN-ATU-005, D-36.

- Abre em painel lateral a partir da lista, com o botão "Abrir em página inteira", que tem endereço próprio.
- Cabeçalho: avatar de iniciais, nome, código (copiável), status quando não for Ativo, indicador de saúde, empresa atual e cargo (link para a empresa), "Atualizado em" e "Verificado em" (ou "Nunca verificado"). Botões: Editar, Confirmar dados e Mais ações (Trocar de empresa e Desvincular, ou Vincular empresa quando não há vínculo atual; Marcar Não contatar; Inativar; Arquivar; Copiar link).
- Banners, quando houver: Não contatar, com data, origem e motivo; empresa do vínculo arquivada ou inativa, com "Trocar de empresa" e "Desvincular"; vínculo pendente, com "Vincular empresa" e "Marcar Sem empresa".
- Confirmar dados grava "Verificado em" com a data e hora atuais, sem diálogo, e mostra "Dados confirmados." Os problemas de verificação somem na hora (RF-PES-007 CA-1).
- Abas: Dados, Vínculos, Eventos, Comunidades, Notas e Histórico (só Gestor e Administrador).
- Dados: as mesmas seções do formulário (7.1), só para leitura. Contato tem "E-mails anteriores" recolhido, com as datas. Vínculo atual mostra "Telefone da empresa", lido da empresa e só para leitura. Ao final, a seção Registro: código, criado em e por, origem (Manual, Importação ou Migração Sirius, com o ID antigo), atualizado em e por, verificado em e por.
- Vínculos: o atual no topo, com o selo "Atual"; os encerrados abaixo, com empresa, cargo, tipo, nível, início e fim. Ações: Trocar de empresa, Desvincular, Editar vínculo (cargo, tipo, nível e datas).
- Eventos: participações da mais recente para a mais antiga, com edição, data, papel, status de presença, empresa e cargo na data. Botão "Adicionar a uma edição". Bloco Prêmios abaixo.
- Comunidades: comunidade, papel, desde e até; atuais primeiro. Botão "Adicionar a uma comunidade".
- Notas: campo de nova nota no topo, até 5.000 caracteres, com contador; lista da mais recente para a mais antiga, com autor, data e hora; o autor edita a própria nota por 15 minutos e depois o botão some; quebras de linha preservadas; só o Administrador exclui; nota não muda "Verificado em" (RN-NOT-001).
- Histórico: data e hora, usuário, ação, campo, valor anterior e valor novo, agrupados por dia, com filtro por tipo de ação (RN-AUD-001).

### 6.4 Pessoa: formulário

Base: RF-PES-001, RF-PES-002, RN-PES-001 a RN-PES-010, RN-VIN-001 a RN-VIN-005, RN-DUP-002.

- Abre em painel lateral ("Nova pessoa") ou em página. O mesmo formulário serve para criar e editar, por qualquer caminho.
- Legenda "* obrigatório" no topo. Campos e regras na seção 7.1.
- Afiliação: seletor "Empresa" e "Sem empresa", nenhum marcado ao criar. "Empresa" mostra Empresa, Cargo, Tipo de cargo, Nível e Início do vínculo. Ao editar, o seletor mostra o estado atual; uma pessoa Pendente aparece sem opção marcada e com o banner de revisão.
- Trocar a empresa ao editar equivale a "Trocar de empresa": aparece o campo "Fim do vínculo anterior" com a data de hoje, editável, e o aviso de 7.10 (RN-VIN-002).
- Pessoas parecidas: a partir de 2 caracteres em nome e sobrenome, aparece abaixo dos campos uma lista curta com nome, código e empresa de quem já existe, com "Abrir". Não bloqueia (SIR-086, RN-DUP-002).
- E-mail, validado ao sair do campo e ao salvar, nesta ordem: formato; já cadastrado como e-mail atual ou anterior de outra pessoa, sem diferenciar maiúsculas (bloqueia, com link); lista de supressão (bloqueia); domínio pessoal (bloqueia, exceto se a empresa tiver exceção para aquele domínio ou se um Gestor autorizar, marcando "Autorizar e-mail pessoal" e escrevendo a justificativa); e-mail de função e domínio diferente da empresa (avisos).
- Tipo e nível iguais aos de outra pessoa com vínculo atual na mesma empresa: aviso com nome e link, e o salvamento continua permitido (RN-VIN-005).
- Salvar: botão Salvar e Ctrl+Enter. Com erros, resumo no topo com link para cada campo e foco no resumo. Cada erro some assim que o campo fica válido.
- Sair com alterações não salvas pede confirmação para descartar (RF-PES-002 CA-4).
- Ao criar: código PES gerado, "Verificado em" com a data e hora atuais e aviso "Pessoa criada" com link (CA-1).
- Ao editar: mudar um campo principal (nome, sobrenome, e-mail, empresa do vínculo, cargo, telefones, LinkedIn) atualiza "Atualizado em" e "Verificado em"; mudar outro campo, como idioma, atualiza só "Atualizado em" (RN-ATU-002). Mudar o e-mail leva o anterior para "E-mails anteriores", com data de fim (RN-PES-005).

### 6.5 Painel "Criar empresa"

Base: RF-EMP-002, RN-PES-009, 05 §6.

1. No campo Empresa do formulário de pessoa, o usuário digita, por exemplo, "Rota Norte". Os resultados aparecem por nome comercial, razão social e identificação; a última opção é "Criar empresa 'Rota Norte'".
2. A opção abre um painel lateral por cima do formulário da pessoa, só com os campos obrigatórios da empresa (7.2) e com "Rota Norte" já no nome comercial.
3. Identificação já cadastrada bloqueia e mostra a empresa existente, com "Abrir" e "Usar esta empresa". Nome parecido com o de outra empresa mostra aviso com as mesmas opções, sem bloquear.
4. Salvar fecha o painel, seleciona a empresa nova no campo Empresa e mantém tudo o que já estava digitado na pessoa.
5. Cancelar fecha o painel sem mexer no formulário da pessoa.

### 6.6 Vínculos: trocar, desvincular, vincular e adicionar funcionário

Base: RF-PES-005, RF-PES-006, RF-EMP-007, RN-VIN-002, RN-VIN-004, RN-VIN-007, RN-VIN-008.

- Trocar de empresa (diálogo): Nova empresa (mesma busca com "Criar empresa"), Cargo, Tipo de cargo, Nível, Início; "Fim do vínculo atual" com a data de hoje, editável. Ao salvar, o vínculo anterior recebe a data de fim e vai para os encerrados; a pessoa sai de Pessoas da empresa antiga e entra nos Ex-funcionários dela.
- Desvincular (diálogo): escolha obrigatória entre "Sem empresa" e "Revisar depois" (a pessoa fica Pendente e entra na Revisão), e "Fim do vínculo" com a data de hoje. Depois de confirmar, aviso com Desfazer.
- Vincular empresa (para Sem empresa e Pendente): Empresa, Cargo, Tipo de cargo, Nível, Início. Uma pessoa Pendente vinculada sai da Revisão sem outra ação (RF-REV-001 CA-2).
- Adicionar funcionário (a partir da empresa): buscar uma pessoa existente ou "Cadastrar nova pessoa" com a empresa já preenchida. Se a pessoa escolhida tiver vínculo atual em outra empresa, aparece o aviso de 7.10 antes de salvar.

### 6.7 Empresas: lista

Base: RF-EMP-006, RN-EMP-007, RN-EMP-011.

- Título "Empresas", contagem e botão "Nova empresa".
- Busca em nome comercial, razão social, identificação (com ou sem pontuação), domínio e código.
- Colunas padrão: Saúde, Nome comercial, Razão social, País, Identificação, Categoria, Relacionamento, Selos, Contatos no Canis, Verificado em.
- Colunas opcionais: Código, Cidade, UF ou estado, Porte, Site, Telefone, Tipos de cargo atuais (derivada), Atualizado em, Status.
- Identificação: CNPJ com máscara; outros tipos com o nome do tipo antes ("NIT 900.123.456-8"); "Não disponível" em texto neutro.
- Tipos de cargo atuais: tipos de cargo dos vínculos atuais da empresa, por exemplo "CIO, CFO". Só mostra dados; não é a regra de "empresa sem CIO" (2.4, item 14).
- Filtros: Status, País, UF ou estado, Cidade, Categoria, Relacionamento, Selo de evento (papel e ano), Porte, Contatos no Canis, Tipos de cargo atuais (é qualquer de, não é, está vazio), Situação da identificação (informada, não disponível, inválida vinda da migração), Saúde, Verificado em, Atualizado em.
- Visualizações pré-definidas: Todas, Críticas, Verificadas há mais de 2 anos, Sem contatos no Canis.
- Ações em lote: Arquivar, Exportar selecionadas.

### 6.8 Empresa: detalhe

Base: RF-EMP-004, RF-EMP-005, RF-EMP-008, RF-EMP-009, RF-SOL-001, RF-EVT-006.

- Cabeçalho: nome comercial, razão social, código, status quando não for Ativa, saúde, país, identificação, relacionamento, selos derivados, porte com o ano ("250 a 999 · 2025"), contatos no Canis ("4 pessoas"), "Atualizado em" e "Verificado em". Porte e contatos no Canis ficam separados, com rótulos distintos (RN-EMP-009).
- Botões: Editar, Confirmar dados, Adicionar funcionário, Mais ações (Inativar, Arquivar, Copiar link e, para Gestor, Domínios de e-mail autorizados).
- Abas: Dados, Pessoas, Ex-funcionários, Dados financeiros, Soluções, Eventos, Notas, Histórico.
- Dados: as mesmas seções do formulário (7.2), só para leitura, mais a seção Registro.
- Pessoas: vínculos atuais com nome, cargo, tipo, nível, e-mail, celular, saúde e desde. Botão "Adicionar funcionário". Vazio: mensagem de 7.10.
- Ex-funcionários: pessoa, cargo, início, fim e onde ela está hoje (empresa atual, Sem empresa ou Pendente).
- Dados financeiros: resumo no topo com o valor mais recente de cada métrica e o ano; uma tabela por métrica com valores (Receita líquida, Faturamento bruto, Investimento em TI (CAPEX e OPEX) e Investimento em TI (CAPEX), D-59 item 17), com ano, valor, moeda, fonte, confiança e observações, ordenáveis; gráfico de evolução ao lado de cada métrica com 3 anos ou mais (CA-3); "Adicionar valor" abre o diálogo de 7.4; ano repetido na mesma métrica bloqueia e oferece "Editar o valor de 2024" (CA-2); cada linha pode ser editada ou removida, com Desfazer na remoção. Adicionar um ano nunca altera outro (CA-1).
- Soluções: nome, categoria, descrição e status; "Adicionar solução"; nome repetido na mesma empresa bloqueia (RF-SOL-001 CA-2); arquivar solução.
- Eventos: "Participação da empresa", com edição, data, papel, cota e valor (o valor só para Gestor e Administrador; os demais veem "Restrito"), e "Pessoas da empresa em eventos", com pessoa, edição, papel e status, considerando a empresa na data do evento. Os dois blocos da mais recente para a mais antiga. Bloco Prêmios abaixo.
- Notas e Histórico: como na pessoa.
- Domínios de e-mail autorizados (Gestor): domínios pessoais aceitos para as pessoas desta empresa, cada um com justificativa (RF-EMP-009).

### 6.9 Empresa: formulário

Base: RF-EMP-001, RF-EMP-003, RN-EMP-001 a RN-EMP-011, RN-FMT-001 a RN-FMT-005.

- O mesmo formulário serve para criar e editar. Legenda "* obrigatório". Seções: Identificação, Classificação, Contato e endereço, Descrição (7.2).
- País sem valor padrão. Ao escolher o país, a identificação se ajusta: Brasil mostra "CNPJ" com máscara e validação dos dígitos verificadores, aceitando o formato alfanumérico; os demais países mostram "Tipo de identificação" e "Identificação", ou a caixa "Não disponível" com o campo "Motivo". "Não disponível" não aparece para o Brasil (CA-5).
- Colar a identificação com pontuação é aceito e normalizado.
- Identificação já cadastrada no mesmo país e tipo bloqueia, com link para a empresa existente (RN-EMP-003). Não há aviso por raiz de CNPJ (D-10).
- Nome comercial ou razão social parecidos com os de outra empresa geram aviso com link e a opção "Não é duplicado".
- Site: ao sair do campo, o domínio entra em "Domínios de e-mail", que aceita outros domínios.
- Endereço no Brasil: CEP de 8 dígitos que preenche logradouro, bairro, cidade e UF, todos editáveis; UF em lista. Outros países: "Código postal" e "Estado ou província" em texto. O número do endereço é texto.
- Faixa de porte exige o ano de referência.
- Empresa nova sem pessoas fica com saúde Informativo ("Sem contatos no Canis"), nunca Crítica (CA-6).
- Ao editar: as mesmas regras de "Atualizado em" e "Verificado em" da pessoa. Campos principais da empresa: nome comercial, identificação, categoria, site, endereço e telefone (RN-ATU-002).

### 6.10 Revisão

Base: RF-REV-001, RN-SAU-001 a RN-SAU-004.

- Lista registros Ativos de Pessoas e Empresas com saúde Crítica ou de Atenção.
- Topo: contagem por nível e por tipo de problema; cada contagem filtra a lista ao ser clicada (CA-1).
- Filtros: Módulo, Nível, Tipo de problema.
- Colunas: Saúde, Registro (nome e código, com link), Módulo, Problemas, Verificado em, Ações rápidas (as mesmas do indicador de saúde, 7.8).
- Resolver o problema tira o registro da fila na hora, com um aviso curto.
- O item Revisão da barra lateral mostra o número de registros Críticos (CA-3).
- Vazio: mensagem de 7.10.

### 6.11 Arquivo

Base: RF-ARQ-001, RF-ARQ-002, RN-ARQ-001 a RN-ARQ-006.

- Área discreta, no rodapé da barra lateral.
- Lista de arquivados de todos os módulos: registro, módulo, motivo, arquivado em, por quem e há quanto tempo. Arquivados há mais de 12 meses ficam destacados para decisão do Administrador; não há exclusão automática.
- Filtros: Módulo, Motivo, Tempo arquivado.
- Restaurar (Gestor e Administrador): volta ao status anterior, sem diálogo, com aviso. Leitor e Editor veem a lista e o texto de 7.10.
- Excluir permanentemente (Administrador): diálogo que explica o impacto e pede o nome completo; o botão só habilita quando o nome confere (CA-1). Pessoa: os dados pessoais são removidos, as participações viram "Participante removido" e o e-mail entra na lista de supressão (CA-2). Empresa com qualquer vínculo, atual ou encerrado, ou com participação em evento: exclusão bloqueada, com o motivo e o número de vínculos (CA-3).
- Se a última autenticação tiver mais de 10 minutos, a exclusão pede a chave de acesso antes (06 §2).

### 6.12 Exportar

Base: RF-EXP-001, RN-ACE-005, D-32, 08 §6.

- Abre pelo botão Exportar da lista ou pela barra de ações em lote.
- Formato: XLSX ou CSV (separador ponto e vírgula, UTF-8 com BOM, com opção de vírgula).
- Escopo: "Visualização atual" (filtros, colunas visíveis e ordem da tela) ou "Tabela completa" (todas as colunas do layout e todos os registros não arquivados; pede autenticação recente).
- Resumo antes de exportar: número de linhas, igual à contagem da tela; número de colunas; lista das colunas com descrição curta de cada uma (SIR-151).
- Não contatar: "1 pessoa marcada como Não contatar ficará fora." O Gestor vê a opção "Incluir pessoas marcadas como Não contatar" (RF-PES-009 CA-1).
- Campos restritos, como valores de patrocínio, saem do arquivo de quem não pode vê-los.
- Até 10.000 linhas: download imediato. Acima disso: segundo plano, aviso ao terminar e link válido por 24 horas. Acima de 1.048.576 linhas, só CSV.
- Nome do arquivo: canis_pessoas_2026-10-08_1530.xlsx.
- Conteúdo: uma linha por registro, sem células mescladas, identificação e telefones como texto, preservando zeros à esquerda.
- Leitor, e Editor sem permissão de exportar, não veem o botão (CA-2).

### 6.13 Paleta de comandos

Base: RF-GER-001.

- Abre com Ctrl+K ou Cmd+K, ou com clique na busca do topo.
- Busca pessoas, empresas, edições e comunidades por nome, e-mail, identificação (com ou sem pontuação) ou código. Resultados agrupados por tipo, com nome, código e contexto (empresa da pessoa, cidade da edição).
- Comandos: Nova pessoa, Nova empresa, Ir para Revisão, Ir para Arquivo.
- Setas navegam, Enter abre, Esc fecha.

### 6.14 Eventos (P2)

Base: RF-EVT-001 a RF-EVT-006, RN-EVT-001 a RN-EVT-008, RF-PRE-001, RN-PRE-001.

- Subnavegação: Edições, Séries, Prêmios.
- Edições: edição, série, datas, cidade e país, formato, status da edição, participantes, empresas. Filtros: série, ano, cidade, formato, status. Botão "Nova edição".
- Detalhe da edição: nome, código, série, datas, local, formato, status e contadores; abas Participantes, Empresas, Notas, Histórico.
- Participantes: pessoa, empresa e cargo na data, papel, status de presença. A empresa e o cargo são gravados ao criar a participação e não mudam se a pessoa trocar de empresa depois; o Editor pode corrigi-los (RN-EVT-003). Filtros por papel e status. Ações: "Adicionar participantes" (busca, papel e status), mudar o status de vários de uma vez, remover com Desfazer. A mesma pessoa pode ter papéis diferentes na edição, mas não o mesmo papel duas vezes. Pessoa arquivada aparece com o selo "Arquivada"; pessoa excluída aparece como "Participante removido".
- Executivo patrocinador cuja empresa não é patrocinadora da edição: aviso na linha (RN-EVT-004).
- Empresas: empresa, papel (Patrocinadora, Expositora, Parceira, Apoiadora), cota, valor e observações. O valor aparece só para Gestor e Administrador; os demais veem "Restrito" (RN-EVT-007). Uma empresa não repete o mesmo papel na mesma edição.
- Adicionar em lote, a partir da lista de pessoas: escolher edição, papel (padrão Participante) e status (padrão Convidado). Resultado no formato "48 participações criadas. 2 já existiam com o mesmo papel e foram ignoradas." (RF-EVT-003 CA-2).
- Séries: nome, código, número de edições e última edição. Botão "Nova série".
- Prêmios: nome, categoria, ano, edição (opcional) e premiado (pessoa ou empresa). Botão "Novo prêmio".

### 6.15 Comunidades (P2)

Base: RF-COM-001, RF-COM-002, RN-COM-001, RN-COM-002.

- Comunidade é um grupo permanente de executivos, sem data de fim (D-21).
- Lista: nome, código, responsável, membros atuais, status.
- Detalhe: abas Membros (pessoa, empresa atual, papel, desde, até; atuais primeiro e ex-membros recolhidos), Notas, Histórico.
- Adicionar membros, um a um ou em lote, com papel e data de início. "Encerrar participação" grava a data de fim, com Desfazer.

### 6.16 Soluções (P2)

Base: RF-SOL-001, RF-SOL-002, RN-SOL-001, RN-SOL-002.

- Catálogo com as soluções de todas as empresas ativas: solução, empresa, categoria, descrição, status.
- Busca por nome; filtros por categoria, empresa e país da empresa (SIR-132); exportação.
- Cadastro e edição ficam na aba Soluções da empresa.

### 6.17 Configurações (P2, só Administrador)

Base: RF-CFG-001 a RF-CFG-004, 06 §7.

- Usuários: nome, e-mail, status (Convidado, Ativo, Desativado), papel em cada módulo (Pessoas, Empresas, Eventos, Comunidades: Sem acesso, Leitor, Editor ou Gestor), pode exportar, Administrador e último acesso. "Convidar usuário" envia link de uso único, válido por 48 horas. Mudar papéis pede confirmação com o resumo da mudança. Usuários não são excluídos, só desativados. A ação que deixaria zero Administradores ativos é bloqueada.
- Listas controladas: escolher a lista; valores com rótulo em português, inglês e espanhol; ativar e desativar. Valor já usado não é excluído, só desativado.
- Domínios: domínios de e-mail pessoal bloqueados (origem: lista pública ou manual) e nomes de e-mail de função (contato, info, eventos, comercial, marketing, rh, financeiro, suporte, atendimento, noreply).
- Limites: dias para Atenção (730) e para Crítico (1.461); similaridade para possível duplicado (0,6).

### 6.18 Entrar e primeiro acesso (P2)

Base: RF-ACE-001 a RF-ACE-003, 06 §2.

- Entrar: "Entrar com chave de acesso" como opção principal e "Usar senha" como alternativa, que pede e-mail, senha e o código do aplicativo autenticador. "Esqueci meu acesso" envia link por e-mail.
- Primeiro acesso pelo convite: criar chave de acesso, ou senha com segundo fator. Senha com pelo menos 12 caracteres, aceitando espaços e qualquer caractere, sem regras de composição, com colar permitido; senhas vazadas são recusadas com explicação.
- Convite com mais de 48 horas: mensagem de 7.10.
- Não há autocadastro.

### 6.19 Notas do protótipo (P2)

- Tela acessada pelo menu do usuário, fora da navegação principal.
- Lista cada escolha que o Claude Design fez por falta de definição neste documento.
- Botão "Restaurar dados de exemplo", para voltar ao Anexo A entre uma sessão de teste e outra.

## 7. Campos, listas e regras

### 7.1 Pessoa

| Seção | Campo | Controle | Obrigatório | Regras |
|---|---|---|---|---|
| Identificação | Nome | Texto, lg | Sim | Pelo menos 2 caracteres; letras com acento, espaço, apóstrofo e hífen; sem números (RN-PES-001) |
| Identificação | Sobrenome | Texto, lg | Sim | Mesmas regras do nome |
| Identificação | Gênero | Lista | Não | Feminino, Masculino, Outro, Prefiro não informar (RN-PES-006) |
| Identificação | Saudação | Lista | Não | Calculada pelo gênero: Prezada, Prezado ou Prezado(a); ajustável |
| Identificação | Idioma | Lista curta | Não | Português, Inglês, Espanhol (RN-FMT-006) |
| Identificação | Alcance | Lista | Não | Nacional, Internacional |
| Contato | E-mail | E-mail, lg | Sim | Seção 6.4 (RN-PES-002 a RN-PES-005, RN-PES-010) |
| Contato | Telefone comercial | Telefone, md | Não | País e número (RN-PES-008, RN-FMT-003) |
| Contato | Celular | Telefone, md | Não | Inclui WhatsApp (RN-PES-008) |
| Contato | LinkedIn | URL, full | Não | Endereço com linkedin.com/in/, normalizado (RN-FMT-004) |
| Afiliação | Afiliação | Seletor segmentado | Sim | Empresa ou Sem empresa; Pendente só pelo sistema (RN-VIN-001) |
| Afiliação | Empresa | Busca com criação, lg | Se Empresa | Seção 6.5 |
| Afiliação | Cargo | Texto, lg | Se Empresa | Como a pessoa descreve (RN-VIN-003) |
| Afiliação | Tipo de cargo | Lista | Não | 7.7 (RN-VIN-005) |
| Afiliação | Nível | Lista | Não | 7.7; aviso de tipo e nível repetidos na empresa (RN-VIN-005) |
| Afiliação | Início do vínculo | Data, md | Não | |
| Privacidade | Não contatar | Interruptor | Não | Ao ligar, pede Data (hoje), Origem e Motivo, obrigatórios (RN-LGP-005) |
| Privacidade | Autorizar e-mail pessoal | Caixa e justificativa | Só Gestor | Aparece quando o domínio é pessoal; justificativa obrigatória e registrada na auditoria (RN-PES-003, RF-PES-001 CA-5) |
| Resumo | Resumo | Texto curto, full | Não | Contexto fixo; fatos com data vão em Notas (RN-NOT-002) |

A pessoa não tem CPF, RG, data de nascimento, passaporte, estado civil, naturalidade, endereço, foto nem nome de crachá (RN-LGP-003; foto e nome de crachá dependem de L-16 e L-08).

### 7.2 Empresa

| Seção | Campo | Controle | Obrigatório | Regras |
|---|---|---|---|---|
| Identificação | Nome comercial | Texto, lg | Sim | Exibido em listas e títulos (RN-EMP-011) |
| Identificação | Razão social | Texto, lg | Não | Também entra na busca |
| Identificação | País | Lista, md | Sim | Sem valor padrão (RN-FMT-001) |
| Identificação | Tipo de identificação | Lista | Sim, fora do Brasil | CNPJ fixo para o Brasil; nos demais países, 7.7 |
| Identificação | Identificação | Texto, md | Sim, salvo "Não disponível" | Seção 6.9 (RN-EMP-002, RN-EMP-003) |
| Identificação | Não disponível e Motivo | Caixa e texto | Motivo obrigatório se marcada | Só fora do Brasil; saúde Atenção (RN-EMP-005) |
| Classificação | Categoria | Lista | Sim | 24 valores (RN-EMP-006) |
| Classificação | Relacionamento | Lista | Sim | 7.7 (RN-EMP-007) |
| Classificação | Porte | Lista | Não | Faixas de 7.7 (RN-EMP-009) |
| Classificação | Ano do porte | Número, sm | Se houver porte | |
| Contato e endereço | Site | URL, full | Não | O domínio entra em Domínios de e-mail (RN-FMT-005) |
| Contato e endereço | Domínios de e-mail | Lista de chips | Não | |
| Contato e endereço | Telefone | Telefone, md | Não | RN-FMT-003 |
| Contato e endereço | LinkedIn | URL, full | Não | Endereço com linkedin.com/company/ |
| Contato e endereço | CEP ou código postal | Texto, sm | Não | Brasil: 8 dígitos, preenche o endereço (RN-FMT-002) |
| Contato e endereço | Logradouro | Texto, lg | Não | |
| Contato e endereço | Número | Texto, sm | Não | Aceita letras e símbolos, como "S/N" e "1200-A" |
| Contato e endereço | Complemento | Texto, md | Não | |
| Contato e endereço | Bairro | Texto, md | Não | |
| Contato e endereço | Cidade | Texto, md | Não | |
| Contato e endereço | UF ou estado | Lista, xs (Brasil) ou texto, md | Não | |
| Descrição | Descrição | Texto, full | Não | |
| Descrição | Resumo | Texto curto, full | Não | RN-NOT-002 |

No painel "Criar empresa" aparecem só os obrigatórios: nome comercial, país, identificação (ou "Não disponível" com motivo), categoria e relacionamento (RN-EMP-001).

### 7.3 Vínculo

Empresa, Cargo, Tipo de cargo, Nível, Início, Fim. Cargo é obrigatório no vínculo atual; Fim é obrigatório no vínculo encerrado. Cada pessoa tem no máximo um vínculo atual; o histórico nunca é apagado, salvo na exclusão permanente da pessoa (RN-VIN-002 a RN-VIN-004).

### 7.4 Dado financeiro

| Campo | Regras |
|---|---|
| Métrica | Faturamento ou Investimento em TI; obrigatório |
| Ano | De 1990 até o ano atual; obrigatório; um valor por empresa, métrica e ano |
| Valor | Duas casas decimais; obrigatório |
| Moeda | Padrão: moeda do país da empresa (BRL, COP, CLP, MXN, ARS, PEN, USD); editável; obrigatória; sem conversão |
| Fonte | 7.7; obrigatória |
| Confiança | Alta, Média ou Baixa; obrigatória |
| Observações | Texto livre |

Base: RN-EMP-008, D-17.

### 7.5 Eventos

| Registro | Campos |
|---|---|
| Série | Nome (obrigatório e único), Descrição |
| Edição | Série, Nome, Início e Fim (fim igual ou depois do início), Cidade (opcional se Online), País, Local, Formato, Status da edição, Descrição. Todos obrigatórios, exceto Local, Descrição e a Cidade de edições online |
| Participação | Edição, Pessoa, Papel e Status de presença, obrigatórios; Empresa e Cargo na data, automáticos e corrigíveis; Observações |
| Empresa no evento | Edição, Empresa e Papel, obrigatórios; Cota; Valor e Moeda, restritos; Observações |

Base: RN-EVT-001 a RN-EVT-008.

### 7.6 Comunidade, solução, prêmio e nota

| Registro | Campos |
|---|---|
| Comunidade | Nome (obrigatório e único), Descrição, Responsável (usuário) |
| Membro | Comunidade, Pessoa e Papel, obrigatórios; Desde; Até |
| Solução | Empresa e Nome, obrigatórios, com nome único na empresa; Categoria; Descrição |
| Prêmio | Nome e Ano, obrigatórios; Categoria; Edição; Entidade que concede; premiados, cada um pessoa ou empresa |
| Nota | Texto de até 5.000 caracteres; autor e data automáticos |

### 7.7 Listas controladas

| Lista | Valores | Situação |
|---|---|---|
| Categoria da empresa | Agricultura, Automotivo, Químicos, Construção, Educação, Energia, Entretenimento, Finanças, Alimentos e Bebidas, Moda, Saúde, Hospitalidade, Logística, Manufatura, Mídia, Outros, Setor Público, Imóveis, Varejo, Serviços, Esportes, Tecnologia, Telecomunicações, Viagens | Valores decididos na v0.1 |
| Relacionamento | Evento (CxOs): empresa do público dos eventos. Patrocinador: empresa que compra cotas ou expõe nos eventos. Fornecedor: presta serviço à organizadora. Parceiro: associação ou entidade parceira | Lista da operação (SIR-102), a confirmar (Q-21, L-04) |
| Tipo de identificação | CNPJ, NIT, RUT, CUIT, RFC, EIN, VAT, Outro | Proposta |
| Tipo de cargo | CEO, COO, CFO, CIO, CTO, CISO, CDO, CMO, CHRO, Diretor, Gerente, Coordenador, Especialista, Outro | Proposta (Q-08) |
| Nível | 1 C-level, 2 Diretoria, 3 Gerência | Significado decidido; outros níveis em aberto (Q-08) |
| Alcance | Nacional, Internacional | v0.1 |
| Gênero | Feminino, Masculino, Outro, Prefiro não informar | Proposta (D-16) |
| Saudação | Prezada, Prezado, Prezado(a) | Proposta (D-16) |
| Idioma | Português, Inglês, Espanhol | Proposta |
| Motivo de status | Duplicado; Empresa encerrada; Empresa adquirida ou incorporada; Saiu do mercado; Pedido do titular (LGPD); Dado inválido; Falecido (só pessoa); Aposentado (só pessoa); Outro, que exige texto | Proposta; Falecido e Aposentado de SIR-087 |
| Faixa de porte | 1 a 49, 50 a 249, 250 a 999, 1.000 a 4.999, 5.000 ou mais | Proposta |
| Fonte do dado financeiro | Relatório publicado, Informado pela empresa, Estimativa interna, Fonte de mercado; Migração Sirius só em dados migrados | Proposta (10 §5) |
| Confiança | Alta, Média, Baixa | Proposta |
| Papel em evento | Participante, Palestrante, Moderador, Convidado, Executivo patrocinador, Jurado, Imprensa | Proposta |
| Status de presença | Convidado, Inscrito, Confirmado, Presente, Ausente, Cancelado | Proposta |
| Papel da empresa no evento | Patrocinadora, Expositora, Parceira, Apoiadora | Proposta |
| Cota de patrocínio | Master, Ouro, Prata | Exemplo (Q-21) |
| Formato da edição | Presencial, Online, Híbrido | Proposta |
| Status da edição | Planejada, Confirmada, Realizada, Cancelada | Proposta |
| Papel na comunidade | Membro, Líder, Curador | Proposta |
| Categoria de solução | Cloud Computing, Dados e analytics, Infraestrutura, Segurança da informação, Telecomunicações, ERP e gestão | Exemplo (Q-32) |

### 7.8 Saúde do registro

| Problema | Pessoa | Empresa | Nível | Ação direta |
|---|---|---|---|---|
| Nunca verificado | ✓ | ✓ | Crítico | Confirmar dados |
| Verificado há mais de 4 anos (mais de 1.461 dias) | ✓ | ✓ | Crítico | Confirmar dados |
| Afiliação Pendente | ✓ | | Crítico | Vincular empresa; Marcar Sem empresa |
| Dado legado inválido (e-mail, identificação ou nome fora das regras) | ✓ | ✓ | Crítico | Editar |
| Verificado há 2 a 4 anos (de 730 a 1.461 dias) | ✓ | ✓ | Atenção | Confirmar dados |
| Empresa do vínculo arquivada ou inativa | ✓ | | Atenção | Trocar de empresa; Desvincular |
| Domínio do e-mail diferente da empresa | ✓ | | Atenção | Editar |
| E-mail de função | ✓ | | Atenção | Editar |
| Possível duplicado não resolvido | ✓ | ✓ | Atenção | Abrir; Não é duplicado |
| Identificação não disponível | | ✓ | Atenção | Editar |
| Categoria a revisar (migração sem correspondência) | | ✓ | Atenção | Editar |
| Sem empresa (intencional) | ✓ | | Informativo | Vincular empresa |
| E-mail pessoal autorizado | ✓ | | Informativo | |
| Não contatar | ✓ | | Informativo | |
| Sem contatos no Canis | | ✓ | Informativo | Adicionar funcionário |

- O nível exibido é o mais grave entre os problemas do registro (RN-SAU-001).
- A idade da verificação é calculada no momento da consulta (RN-ATU-006). No protótipo, "hoje" é 08/10/2026.
- "Não é duplicado" vale para o par: o aviso some dos dois registros e não volta (RF-DUP-002 CA-1).
- E-mail pessoal autorizado não gera também o problema de domínio diferente (2.4, item 17).
- Possíveis duplicados são calculados pelos critérios de RN-DUP-001 e RN-DUP-002 desde a versão 0.7.0 (D-59 item 16); com os dados do Anexo A, o único grupo é o dos dois Carlos Dias. Nos formulários, o aviso de nome parecido pode usar uma comparação simples, sem acentos e sem diferenciar maiúsculas; no produto final, a regra é a similaridade de RN-DUP-002.

### 7.9 Status e transições

| De | Para | Quem | Como |
|---|---|---|---|
| Ativo | Inativo | Editor | Motivo obrigatório |
| Inativo | Ativo | Editor | |
| Ativo ou Inativo | Arquivado | Editor | Motivo obrigatório; Desfazer por cerca de 8 segundos |
| Arquivado | Status anterior | Gestor | Pelo Arquivo |
| Arquivado | Excluído | Administrador | Pelo Arquivo, digitando o nome |

- Listas mostram Ativos por padrão; "Incluir inativos" mostra também os Inativos. Arquivados aparecem só no Arquivo, nunca em buscas e visualizações padrão (RN-STA-004).
- Arquivar ou inativar uma empresa não mexe nas pessoas: elas mantêm o vínculo e ganham o aviso "Empresa arquivada" ou "Empresa inativa", que some se a empresa voltar (RN-ARQ-003, RN-VIN-006, RF-EMP-008 CA-1).
- Arquivar uma pessoa não mexe nas participações dela (RN-ARQ-003).

### 7.10 Mensagens

Textos marcados como "proposta" seguem o padrão de 05 §8 e podem ser ajustados; os demais vêm da especificação.

| Situação | Texto | Origem |
|---|---|---|
| Nome curto | "Informe pelo menos 2 letras." | Proposta (RN-PES-001) |
| Nome com número | "Nome não pode ter números." | Proposta (RN-PES-001) |
| Afiliação sem escolha | "Escolha uma empresa ou marque Sem empresa" | RF-PES-001 CA-6 |
| E-mail em formato inválido | "E-mail inválido: confira o formato, por exemplo nome@empresa.com." | Proposta |
| E-mail já cadastrado | "E-mail já cadastrado: pertence a Ana Souza (PES-000123). Abra o registro existente ou use outro e-mail." | 05 §8 |
| Domínio pessoal | "Use o e-mail corporativo. gmail.com é um provedor pessoal." | 05 §8 |
| E-mail suprimido | "Este contato pediu para não ser cadastrado." | RN-LGP-006 |
| Cargo vazio com empresa | "Informe o cargo da pessoa nesta empresa." | Proposta (RN-VIN-003) |
| CNPJ inválido | "CNPJ inválido: dígito verificador não confere. Confira os dois últimos dígitos." | 05 §8 |
| Identificação já cadastrada | "Identificação já cadastrada: pertence a Acme Energia (EMP-000045). Abra o registro existente ou confira o número." | Proposta (RN-EMP-003) |
| Ano financeiro repetido | "Já existe Faturamento de 2024 para esta empresa. Edite o valor existente." e o botão "Editar o valor de 2024" | Proposta (RF-EMP-005 CA-2) |
| Solução repetida | "A Beta Cloud já tem uma solução chamada 'Beta Cloud Backup'. Use outro nome ou edite a existente." | Proposta (RF-SOL-001 CA-2) |
| Exclusão de empresa com histórico | "Não é possível excluir a Ômega Têxtil: ela tem 1 vínculo. Empresas com histórico podem ser arquivadas." | Proposta (RF-ARQ-002 CA-3) |
| Último Administrador | "Não é possível: o Canis precisa de pelo menos um Administrador ativo." | Proposta (06 §8) |
| Convite expirado | "Convite expirado. Peça um novo ao administrador." | 06 §8 |
| Senha vazada | "Esta senha aparece em vazamentos conhecidos. Escolha outra." | Proposta (RF-ACE-002 CA-2) |
| Sem permissão | "Você não tem permissão para restaurar registros. Peça a um Gestor de Pessoas." | 05 §8 |
| Arquivo visto por Leitor ou Editor | "Para restaurar um registro, peça a um Gestor." | Proposta (05 §8) |
| Erro do sistema | "Não foi possível salvar agora. Seus dados continuam no formulário. Tente de novo em instantes. Código: ERR-7F3A" | 05 §8 |
| Pessoa parecida (aviso) | "Já existe Ana Souza na Acme Energia (PES-000123). Confira se não é a mesma pessoa." | Proposta (RF-PES-001 CA-8) |
| Empresa parecida (aviso) | "Existe uma empresa com nome parecido: Acme Energia (EMP-000045)." | Proposta (RN-DUP-002) |
| E-mail de função (aviso) | "E-mail não é de uma pessoa: contato@ é um endereço de função." | RN-PES-004 |
| Domínio diferente (aviso) | "Domínio do e-mail não corresponde à empresa. A Fênix Telecom usa fenixtelecom.example." | RN-PES-010 |
| Tipo e nível repetidos (aviso) | "Já existe CIO nível 1 na Acme Energia: Ana Souza (PES-000123). Você pode salvar mesmo assim." | Proposta (RN-VIN-005) |
| Executivo patrocinador (aviso) | "Lumen Dados não é patrocinadora desta edição." | Proposta (RN-EVT-004) |
| Troca de empresa no formulário (aviso) | "Ao salvar, o vínculo com a Acme Energia será encerrado na data de fim indicada." | Proposta (RN-VIN-002) |
| Vincular quem trabalha em outra empresa (aviso) | "Bruno Lima trabalha hoje na Acme Energia. Ao vincular aqui, o vínculo com a Acme Energia será encerrado." | Proposta (RN-VIN-002) |
| Arquivar | "Ana Souza foi arquivada." e "Desfazer" | Proposta (RN-ARQ-002) |
| Confirmar dados | "Dados confirmados." | Proposta |
| Pessoa criada | "Pessoa criada: Tiago Nunes." e "Abrir" | Proposta |
| Exportação em segundo plano | "A exportação vai rodar em segundo plano. Avisaremos quando o arquivo estiver pronto." | Proposta (08 §6) |
| Adicionar em lote | "48 participações criadas. 2 já existiam com o mesmo papel e foram ignoradas." | RF-EVT-003 CA-2 |
| Empresa sem pessoas | "Nenhuma pessoa vinculada à Acme Energia." e "Adicionar funcionário" | 05 §8 |
| Pessoa Sem empresa | "Paula Reis está marcada como Sem empresa." e "Vincular empresa" | 05 §8 |
| Pessoa Pendente | "O vínculo de Marcos Teixeira precisa de revisão." com "Vincular empresa" e "Marcar Sem empresa" | 05 §8 |
| Lista filtrada sem resultado | "Nenhuma pessoa corresponde aos filtros." e "Limpar filtros" | 05 §8 |
| Busca sem resultado | "Nada encontrado para 'xyz'. Tente o e-mail ou parte do nome." | 05 §8 |
| Módulo vazio | "Sem empresas cadastradas." e "Criar empresa" (texto desde a 0.8.39, D-59 item 54) | 05 §8 |
| Revisão vazia | "Nenhum registro precisa de revisão." | Proposta |

### 7.11 Ajuda "i" dos campos

| Campo | Texto |
|---|---|
| Nome comercial | Nome curto pelo qual a empresa é conhecida. Aparece nas listas e nos títulos. |
| Razão social | Nome jurídico registrado. A busca também encontra a empresa por ele. |
| Identificação | CNPJ para empresas do Brasil. Para outros países, escolha o tipo de identificador fiscal. Pode colar com pontos, barras e traços. |
| Relacionamento | Relação da empresa com a organizadora fora dos eventos. Os patrocínios de cada ano aparecem como selos, calculados pelos eventos. |
| Porte | Faixa de funcionários informada, com o ano da informação. Não é o número de pessoas cadastradas no Canis. |
| Contatos no Canis | Pessoas com vínculo atual nesta empresa. Calculado. |
| Domínios de e-mail | Domínios usados pelos funcionários. O domínio do site entra sozinho. Servem para avisar quando o e-mail de uma pessoa é de outro domínio. |
| Afiliação | Empresa: a pessoa trabalha em uma empresa cadastrada. Sem empresa: não trabalha em nenhuma, como uma consultora independente. |
| Cargo | O cargo como a pessoa o descreve. |
| Tipo de cargo | Função padronizada, usada em filtros e listas. |
| Nível | Hierarquia: 1 C-level, 2 Diretoria, 3 Gerência. |
| Saudação | Calculada pelo gênero. Pode ser ajustada. |
| Não contatar | Pedido da pessoa para não ser contatada. Ela fica fora de exportações e ações em lote. |
| Resumo | Contexto curto que precisa estar sempre visível. Fatos com data vão em Notas. |
| Verificado em | Última vez que alguém confirmou os dados principais. Use Confirmar dados quando revisar sem alterar nada. |
| Atualizado em | Última alteração de qualquer tipo. |
| Empresa e cargo na data | Gravados quando a participação foi registrada. Não mudam se a pessoa trocar de empresa depois. |
| Valor do patrocínio | Visível só para Gestores e Administradores. |
| Fonte e confiança | De onde veio o valor e quanto confiamos nele. |

## 8. Roteiro de teste com usuários

Base: 05 §14, D-40.

- Participantes: 3 a 5 pessoas da operação, incluindo a equipe de Leads, em sessões individuais e sem ajuda.
- Critério para seguir: cada tarefa concluída sem ajuda por pelo menos 4 de 5 participantes. Medir o tempo da tarefa 2 (meta: menos de 90 segundos).
- Restaurar os dados de exemplo entre uma sessão e outra (6.19).
- Anotar onde a pessoa hesitou e o que procurou sem encontrar, principalmente itens da seção 2.3.

| # | Tarefa, como dita ao participante | Ver como | Resultado esperado |
|---|---|---|---|
| 1 | "Encontre as pessoas com vínculo pendente e vincule uma delas a uma empresa." | Editor | Marcos Teixeira ou Sofia Martins vinculada; o registro sai da Revisão e o contador de Críticos cai |
| 2 | "Cadastre Tiago Nunes, Diretor de TI da Rota Norte Logística, que ainda não está no sistema. E-mail tiago.nunes@rotanorte.example. A empresa é brasileira, CNPJ 92.614.837/0001-49, de logística e do público dos eventos." | Editor | Pessoa criada com a empresa nova selecionada, sem perder o que foi digitado |
| 3 | "Descubra quais empresas patrocinaram a última edição do Summit de CIOs." | Leitor | Beta Cloud (Master), Kappa Segurança (Ouro) e Fênix Telecom (Prata) |
| 4 | "A Rita Fonseca foi arquivada por engano. Traga o registro de volta." | Gestor | Rita volta a Ativa e aparece na lista de pessoas |
| 5 | "Exporte as pessoas de empresas de energia verificadas nos últimos 2 anos." | Editor | Arquivo com 3 linhas: Ana Souza, Bruno Lima e Elisa Prado. Helena Costa fica fora por Não contatar |
| 6 | "Felipe Araújo saiu da Delta Saúde em 30/09/2026 e começou como Diretor de Tecnologia na Íris Educação em 01/10/2026. Atualize o cadastro." | Editor | Vínculo com a Delta encerrado em 30/09/2026; Felipe em Pessoas da Íris e em Ex-funcionários da Delta |
| 7 | "Você acabou de confirmar por telefone os dados da Luana Ribeiro. Registre isso." | Editor | Confirmar dados usado; Luana sai dos Críticos na Revisão |

## Anexo A. Dados fictícios

Regras do anexo:

- Todos os dados são fictícios. Nenhum dado pessoal real pode entrar no protótipo (RN-LGP-009). Os domínios de empresas e pessoas usam o sufixo reservado ".example"; a única exceção é gmail.com, usado só para demonstrar a regra de domínio pessoal.
- "Hoje" no protótipo é 08/10/2026. O protótipo representa o Canis em uso depois da migração do Sirius, feita em 06/01/2025. Datas de verificação anteriores a essa data existem só para demonstrar os níveis de saúde; na base real, elas só viriam de datas de revisão confiáveis do Sirius (RN-ATU-004, Q-17).
- Pode haver registros de preenchimento, até 40 pessoas e 20 empresas, para dar volume às listas, desde que não mudem o resultado do roteiro: todos Ativos, verificados em 2026, sem problemas de saúde, vinculados só a empresas de preenchimento, nenhuma delas de Energia, e sem participação em eventos ou comunidades.
- Telefones: comercial +55 DD 3000-0XXX e celular +55 DD 99000-0XXX, com DD da cidade da empresa e XXX igual ao final do código da pessoa ou da empresa. Exceções na tabela; empresas e pessoas estrangeiras sem telefone na tabela ficam sem telefone.
- Gênero conforme o nome, exceto Roberto e Marcos Teixeira, sem gênero informado. Idioma Português e alcance Nacional, exceto onde a tabela indica.

### A.1 Usuários

| Nome | E-mail | Papel | Situação |
|---|---|---|---|
| Lia Campos | lia.campos@organizadora.example | Gestora em todos os módulos, pode exportar | Ativa; é o usuário logado no protótipo |
| Marcelo Tavares | marcelo.tavares@organizadora.example | Editor em todos os módulos, pode exportar | Ativo |
| Bianca Duarte | bianca.duarte@organizadora.example | Leitora em todos os módulos | Ativa |
| Renato Oliveira | renato.oliveira@organizadora.example | Administrador | Ativo |
| Camila Nogueira | camila.nogueira@organizadora.example | Editora em Eventos; Leitora nos demais | Convidada em 07/10/2026 |
| Fábio Mattos | fabio.mattos@organizadora.example | Editor em todos os módulos | Desativado |

### A.2 Empresas

Site de cada empresa: https://www. seguido do domínio. Origem: Migração Sirius, exceto onde indicado.

| Código | Nome comercial | Razão social | País | Identificação | Categoria | Relacionamento | Porte | Cidade | Domínio | Verificado em | Observação |
|---|---|---|---|---|---|---|---|---|---|---|---|
| EMP-000045 | Acme Energia | Acme Energia S.A. | Brasil | CNPJ 48.291.735/0001-48 | Energia | Evento (CxOs) | 5.000 ou mais (2025) | São Paulo, SP | acmeenergia.example | 01/09/2026 | |
| EMP-000046 | Beta Cloud | Beta Cloud Tecnologia Ltda. | Brasil | CNPJ 12.ABC.345/01DE-35 | Tecnologia | Patrocinador | 1.000 a 4.999 (2025) | Campinas, SP | betacloud.example | 05/09/2026 | CNPJ alfanumérico |
| EMP-000047 | Gama Seguros | Gama Seguros S.A. | Brasil | CNPJ 30.958.417/0001-22 | Finanças | Evento (CxOs) | 1.000 a 4.999 (2024) | Rio de Janeiro, RJ | gamaseguros.example | 22/07/2026 | |
| EMP-000048 | Delta Saúde | Delta Saúde Ltda. | Brasil | CNPJ 61.520.398/0001-81 | Saúde | Evento (CxOs) | 250 a 999 (2021) | Belo Horizonte, MG | deltasaude.example | 02/02/2022 | Crítico: verificada há mais de 4 anos |
| EMP-000049 | Fênix Telecom | Fênix Telecomunicações S.A. | Brasil | CNPJ 77.401.625/0001-90 | Telecomunicações | Patrocinador | 5.000 ou mais (2025) | São Paulo, SP | fenixtelecom.example | 30/04/2026 | |
| EMP-000050 | Kappa Segurança | Kappa Segurança Digital Ltda. | Brasil | CNPJ 20.873.641/0001-68 | Tecnologia | Patrocinador | 250 a 999 (2025) | Curitiba, PR | kappaseguranca.example | 10/12/2025 | |
| EMP-000051 | Lumen Dados | Lumen Dados e Analytics Ltda. | Brasil | CNPJ 53.719.082/0001-95 | Tecnologia | Patrocinador | 50 a 249 (2025) | Florianópolis, SC | lumendados.example | 01/08/2026 | |
| EMP-000052 | Vale Solar Energia | Vale Solar Energia S.A. | Brasil | CNPJ 84.625.103/0001-37 | Energia | Evento (CxOs) | 250 a 999 (2025) | Recife, PE | valesolar.example | 20/06/2026 | |
| EMP-000053 | Íris Educação | Instituto Íris de Educação Ltda. | Brasil | CNPJ 19.384.756/0001-00 | Outros | Evento (CxOs) | 50 a 249 (2023) | Porto Alegre, RS | iriseducacao.example | 14/02/2026 | Atenção: categoria a revisar |
| EMP-000054 | Cometa Alimentos | Cometa Alimentos Ltda. | Brasil | CNPJ 41.827.365/0001-81 | Alimentos e Bebidas | Evento (CxOs) | | Goiânia, GO | cometaalimentos.example | Nunca | Crítico: CNPJ legado inválido (dígitos não conferem) e nunca verificada |
| EMP-000055 | Ômega Têxtil | Ômega Têxtil Ltda. | Brasil | CNPJ 70.265.914/0001-60 | Moda | Evento (CxOs) | 250 a 999 (2023) | Blumenau, SC | omegatextil.example | 20/03/2025 | Arquivada em 15/08/2025 por Marcelo Tavares, motivo Empresa encerrada |
| EMP-000056 | Andes Retail | Andes Retail S.A.S. | Colômbia | NIT 900.123.456-8 | Varejo | Evento (CxOs) | 1.000 a 4.999 (2025) | Bogotá, Bogotá D.C. | andesretail.example | 07/07/2026 | Telefone +57 601 300 0056 |
| EMP-000057 | Pacífico Logística | Pacífico Logística SpA | Chile | RUT 76.123.456-0 | Logística | Evento (CxOs) | 250 a 999 (2025) | Santiago, Región Metropolitana | pacificologistica.example | 15/01/2026 | Informativo: sem contatos no Canis |
| EMP-000058 | Lakeview Analytics | Lakeview Analytics LLC | Estados Unidos | Não disponível, motivo "Empresa não informou o EIN" | Tecnologia | Fornecedor | 50 a 249 (2025) | Austin, TX | lakeviewanalytics.example | 19/09/2025 | Atenção: identificação não disponível. Telefone +1 512-555-0158. Cadastro manual em 19/09/2025 |
| EMP-000059 | Rede Gestores TI | Associação Rede de Gestores de TI | Brasil | CNPJ 35.790.826/0001-86 | Outros | Parceiro | 1 a 49 (2025) | Brasília, DF | redegestoresti.example | 03/03/2026 | Cadastro manual em 03/03/2026 |
| EMP-000060 | Zeta Construções | Zeta Construções Ltda. | Brasil | CNPJ 61.589.023/0001-78 | Construção | Evento (CxOs) | 50 a 249 (2022) | Campinas, SP | zetaconstrucoes.example | 11/04/2025 | Inativa, motivo Empresa encerrada |

DD das cidades: São Paulo 11, Campinas 19, Rio de Janeiro 21, Belo Horizonte 31, Curitiba 41, Blumenau 47, Florianópolis 48, Porto Alegre 51, Brasília 61, Goiânia 62, Recife 81.

### A.3 Pessoas

| Código | Nome | E-mail | Empresa atual | Cargo | Tipo | Nível | Verificado em | Observação |
|---|---|---|---|---|---|---|---|---|
| PES-000123 | Ana Souza | ana.souza@acmeenergia.example | Acme Energia, desde 04/01/2021 | Diretora de Tecnologia | CIO | 1 | 12/08/2026 | LinkedIn https://www.linkedin.com/in/ana-souza-exemplo |
| PES-000124 | Bruno Lima | bruno.lima@acmeenergia.example | Acme Energia, desde 01/03/2019 | Diretor Financeiro | CFO | 1 | 03/02/2025 | |
| PES-000125 | Carla Mendes | carla.mendes@acmeenergia.example | Acme Energia | Gerente de Infraestrutura | Gerente | 3 | 15/03/2024 | Atenção: verificada há 2 a 4 anos |
| PES-000126 | Diego Rocha | diego.rocha@acmeenergia.example | Acme Energia | Coordenador de Dados | Coordenador | | Nunca | Crítico: nunca verificado. ID Sirius 20417 |
| PES-000130 | Ricardo Barros | ricardo.barros@betacloud.example | Beta Cloud | Diretor Comercial | Diretor | 2 | 05/09/2026 | Cadastro manual em 12/03/2026 |
| PES-000131 | Marina Alves | contato@betacloud.example | Beta Cloud | Analista de Marketing | Outro | | 10/01/2026 | Atenção: e-mail de função |
| PES-000140 | Carlos Dias | carlos.dias@gamaseguros.example | Gama Seguros | Superintendente de TI | CIO | 1 | 22/07/2026 | Atenção: possível duplicado de PES-000141 |
| PES-000141 | Carlos Dias | cdias@gamaseguros.example | Gama Seguros | Gerente de Sistemas | Gerente | 3 | 22/07/2026 | Atenção: possível duplicado de PES-000140 |
| PES-000150 | Felipe Araújo | felipe.araujo@deltasaude.example | Delta Saúde, desde 03/08/2020 | CTO | CTO | 1 | 18/05/2026 | Usado na tarefa 6 |
| PES-000160 | Pedro Santos | pedro.santos@fenixgrupo.example | Fênix Telecom | Diretor de TI | Diretor | 2 | 30/04/2026 | Atenção: domínio do e-mail diferente da empresa |
| PES-000161 | Roberto | roberto@fenixtelecom.example | Fênix Telecom | Gerente de Redes | Gerente | 3 | Nunca | Crítico: sobrenome vazio vindo da migração (dado legado inválido) e nunca verificado. ID Sirius 18833 |
| PES-000170 | Luana Ribeiro | luana.ribeiro@kappaseguranca.example | Kappa Segurança | Head de Parcerias | Outro | | Nunca | Crítico: nunca verificada. ID Sirius 21590. Usada na tarefa 7 |
| PES-000171 | Otávio Lopes | otavio.lopes@kappaseguranca.example | Kappa Segurança | CEO | CEO | 1 | 10/05/2021 | Crítico: verificado há mais de 4 anos |
| PES-000180 | Rafael Gomes | rafael.gomes@lumendados.example | Lumen Dados | Diretor de Vendas | Diretor | 2 | 01/08/2026 | Cadastro manual em 20/05/2026 |
| PES-000190 | Elisa Prado | elisa.prado@valesolar.example | Vale Solar Energia | CIO | CIO | 1 | 20/06/2026 | |
| PES-000191 | Helena Costa | helena.costa@valesolar.example | Vale Solar Energia | Diretora Financeira | CFO | 1 | 01/09/2025 | Informativo: Não contatar desde 10/03/2026; origem "Pedido do titular por e-mail"; motivo "Não quer receber convites" |
| PES-000200 | Juliana Freitas | juliana.freitas@gmail.com | Íris Educação | Gerente de TI | Gerente | 3 | 14/02/2026 | Informativo: e-mail pessoal autorizado por Lia Campos em 14/02/2026, justificativa "Usa só o e-mail pessoal; confirmado por telefone." |
| PES-000210 | Sérgio Moura | sergio.moura@cometaalimentos.example | Cometa Alimentos | CIO | CIO | 1 | 11/11/2025 | |
| PES-000220 | Gustavo Pires | gustavo.pires@omegatextil.example | Ômega Têxtil (arquivada) | Diretor de Operações | COO | 1 | 20/03/2025 | Atenção: empresa do vínculo arquivada |
| PES-000230 | Valentina Gómez | valentina.gomez@andesretail.example | Andes Retail | Directora de Tecnología | CIO | 1 | 07/07/2026 | Espanhol, Internacional; celular +57 310 000 0230 |
| PES-000240 | Emily Carter | emily.carter@lakeviewanalytics.example | Lakeview Analytics | Chief Technology Officer | CTO | 1 | 19/09/2025 | Inglês, Internacional; telefone +1 512-555-0140; cadastro manual em 19/09/2025 |
| PES-000250 | Paula Reis | paula.reis@reisconsultoria.example | Sem empresa | | | | 02/06/2026 | Informativo: Sem empresa; consultora independente |
| PES-000251 | Marcos Teixeira | marcos.teixeira@vertexlog.example | Pendente | | | | Nunca | Crítico: Pendente e nunca verificado; veio da migração sem vínculo. ID Sirius 15208 |
| PES-000252 | Sofia Martins | sofia.martins@gamaseguros.example | Pendente | | | | 30/09/2026 | Crítico: Pendente; desvinculada por Marcelo Tavares em 30/09/2026 com "Revisar depois" |
| PES-000253 | Jorge Batista | jorge.batista@valesolar.example | Sem empresa | | | | 30/06/2026 | Inativo, motivo Aposentado; aparece só com "Incluir inativos" |
| PES-000260 | Rita Fonseca | rita.fonseca@deltasaude.example | Delta Saúde | Gerente de Compras | Gerente | 3 | 12/05/2026 | Arquivada em 06/10/2026 por Marcelo Tavares, motivo Saiu do mercado. Usada na tarefa 4 |
| PES-000270 | Lúcia Andrade | lucia.andrade@redegestoresti.example | Rede Gestores TI | Presidente | CEO | 1 | 03/03/2026 | Cadastro manual em 03/03/2026 |

Tiago Nunes e a Rota Norte Logística não existem no início: são criados na tarefa 2.

### A.4 Vínculos encerrados

| Pessoa | Empresa | Cargo | Tipo | Nível | Início | Fim |
|---|---|---|---|---|---|---|
| Ana Souza | Gama Seguros | Gerente de TI | Gerente | 3 | 01/03/2016 | 18/12/2020 |
| Bruno Lima | Fênix Telecom | Gerente Financeiro | Gerente | 3 | 15/01/2015 | 28/02/2019 |
| Paula Reis | Delta Saúde | CIO | CIO | 1 | 10/04/2017 | 31/07/2023 |
| Sofia Martins | Gama Seguros | Analista de Sistemas | Especialista | | 06/05/2019 | 30/09/2026 |
| Jorge Batista | Vale Solar Energia | Diretor de Operações | COO | 1 | 02/02/2012 | 30/06/2026 |

E-mail anterior: Ana Souza usou ana.souza@gamaseguros.example até 18/12/2020.

### A.5 Dados financeiros

| Empresa | Métrica | Ano | Valor | Fonte | Confiança |
|---|---|---|---|---|---|
| Acme Energia | Faturamento | 2022 | BRL 8.400.000.000,00 | Relatório publicado | Alta |
| Acme Energia | Faturamento | 2023 | BRL 9.100.000.000,00 | Relatório publicado | Alta |
| Acme Energia | Faturamento | 2024 | BRL 9.750.000.000,00 | Relatório publicado | Alta |
| Acme Energia | Faturamento | 2025 | BRL 10.200.000.000,00 | Relatório publicado | Alta |
| Acme Energia | Investimento em TI | 2023 | BRL 182.000.000,00 | Informado pela empresa | Média |
| Acme Energia | Investimento em TI | 2024 | BRL 201.500.000,00 | Informado pela empresa | Média |
| Acme Energia | Investimento em TI | 2025 | BRL 214.000.000,00 | Estimativa interna | Baixa |
| Andes Retail | Faturamento | 2025 | COP 1.850.000.000.000,00 | Fonte de mercado | Média |
| Cometa Alimentos | Faturamento | 2019 | BRL 320.000.000,00 | Migração Sirius | Baixa |

### A.6 Eventos

Séries: SER-000001 Summit de CIOs; SER-000002 Fórum Latam de Tecnologia.

| Código | Edição | Datas | Local | Formato | Status |
|---|---|---|---|---|---|
| EVT-000010 | Summit de CIOs 2025 | 10 e 11/09/2025 | São Paulo, Brasil | Presencial | Realizada |
| EVT-000011 | Summit de CIOs 2026 | 15 e 16/09/2026 | São Paulo, Brasil | Presencial | Realizada |
| EVT-000012 | Summit de CIOs 2027 | 14 e 15/09/2027 | São Paulo, Brasil | Presencial | Planejada |
| EVT-000013 | Fórum Latam de Tecnologia 2026 | 22/04/2026 | Bogotá, Colômbia | Híbrido | Realizada |

Empresas nas edições (valores visíveis só para Gestor e Administrador):

| Edição | Empresa | Papel | Cota | Valor |
|---|---|---|---|---|
| Summit de CIOs 2025 | Kappa Segurança | Patrocinadora | Master | BRL 450.000,00 |
| Summit de CIOs 2025 | Beta Cloud | Patrocinadora | Ouro | BRL 280.000,00 |
| Summit de CIOs 2025 | Lumen Dados | Expositora | | |
| Summit de CIOs 2026 | Beta Cloud | Patrocinadora | Master | BRL 500.000,00 |
| Summit de CIOs 2026 | Kappa Segurança | Patrocinadora | Ouro | BRL 300.000,00 |
| Summit de CIOs 2026 | Fênix Telecom | Patrocinadora | Prata | BRL 180.000,00 |
| Summit de CIOs 2026 | Lumen Dados | Expositora | | |
| Summit de CIOs 2026 | Rede Gestores TI | Apoiadora | | |
| Fórum Latam de Tecnologia 2026 | Beta Cloud | Patrocinadora | Prata | USD 40.000,00 |

Participações (empresa e cargo na data iguais aos do vínculo da época):

| Edição | Pessoa | Papel | Status |
|---|---|---|---|
| Summit de CIOs 2025 | Ana Souza | Palestrante | Presente |
| Summit de CIOs 2025 | Elisa Prado | Participante | Presente |
| Summit de CIOs 2025 | Felipe Araújo | Participante | Ausente |
| Summit de CIOs 2025 | Rita Fonseca | Participante | Presente |
| Summit de CIOs 2025 | Otávio Lopes | Executivo patrocinador | Presente |
| Summit de CIOs 2025 | Participante removido | Participante | Presente |
| Summit de CIOs 2026 | Ana Souza | Participante | Presente |
| Summit de CIOs 2026 | Carlos Dias (PES-000140) | Palestrante | Presente |
| Summit de CIOs 2026 | Elisa Prado | Moderador | Presente |
| Summit de CIOs 2026 | Valentina Gómez | Participante | Ausente |
| Summit de CIOs 2026 | Sérgio Moura | Participante | Cancelado |
| Summit de CIOs 2026 | Ricardo Barros | Executivo patrocinador | Presente |
| Summit de CIOs 2026 | Rafael Gomes | Executivo patrocinador | Presente |
| Summit de CIOs 2027 | Ana Souza | Participante | Convidado |
| Summit de CIOs 2027 | Elisa Prado | Participante | Convidado |
| Fórum Latam de Tecnologia 2026 | Valentina Gómez | Palestrante | Presente |
| Fórum Latam de Tecnologia 2026 | Emily Carter | Participante | Presente |

Rafael Gomes mostra o aviso de executivo patrocinador, porque a Lumen Dados é só expositora no Summit de CIOs 2026. A participação de Rita Fonseca aparece com o selo "Arquivada" enquanto ela estiver no Arquivo.

### A.7 Comunidades

| Código | Comunidade | Responsável | Membros |
|---|---|---|---|
| COM-000001 | CIOs de Energia | Lia Campos | Ana Souza (Líder, desde 01/03/2024); Elisa Prado (Membro, desde 01/06/2025); Carla Mendes (Membro, desde 10/02/2023) |
| COM-000002 | CFOs Brasil | Lia Campos | Bruno Lima (Membro, desde 15/05/2024); Helena Costa (Membro, desde 20/08/2023) |
| COM-000003 | Conselho de Segurança Digital | Marcelo Tavares | Carlos Dias, PES-000140 (Curador, desde 01/02/2025); Otávio Lopes (Membro, de 01/02/2025 a 30/06/2026, ex-membro) |

### A.8 Soluções

| Código | Solução | Empresa | Categoria |
|---|---|---|---|
| SOL-000010 | Beta Cloud Backup | Beta Cloud | Cloud Computing |
| SOL-000011 | Beta Cloud Edge | Beta Cloud | Infraestrutura |
| SOL-000012 | Kappa SOC | Kappa Segurança | Segurança da informação |
| SOL-000013 | Kappa Zero Trust | Kappa Segurança | Segurança da informação |
| SOL-000014 | Fênix Fibra Empresarial | Fênix Telecom | Telecomunicações |
| SOL-000015 | Lumen Insights | Lumen Dados | Dados e analytics |
| SOL-000016 | Lakeview Forecast | Lakeview Analytics | Dados e analytics |

### A.9 Prêmios

| Prêmio | Categoria | Ano | Edição | Premiado |
|---|---|---|---|---|
| Prêmio Inovação em TI | Transformação digital | 2026 | Summit de CIOs 2026 | Ana Souza (pessoa) |
| Prêmio Inovação em TI | Segurança da informação | 2025 | Summit de CIOs 2025 | Gama Seguros (empresa) |

### A.10 Notas e histórico de exemplo

Notas:

- Ana Souza, 02/10/2026 09:14, Lia Campos: "Confirmou interesse no Summit 2027." e, na linha seguinte, "Prefere contato por e-mail, não por telefone."
- Acme Energia, 20/09/2026 16:40, Marcelo Tavares: "Nova diretoria de TI desde agosto. Revisar o organograma depois do Summit."

Histórico de Ana Souza:

| Data e hora | Usuário | Ação | Detalhe |
|---|---|---|---|
| 06/01/2025 03:12 | Migração Sirius | Registro migrado | ID Sirius 10482 |
| 02/03/2026 10:05 | Marcelo Tavares | Editou | Celular: vazio para +55 11 99000-0123; Verificado em atualizado |
| 12/08/2026 14:32 | Lia Campos | Editou o vínculo | Cargo: "Gerente Executiva de TI" para "Diretora de Tecnologia"; Nível: 2 para 1; Verificado em atualizado |
| 16/09/2026 18:20 | Marcelo Tavares | Participação alterada | Summit de CIOs 2026: Confirmado para Presente |
| 02/10/2026 09:14 | Lia Campos | Nota adicionada | |

### A.11 Conferência

Sem registros de preenchimento, o protótipo deve mostrar:

- Pessoas: 25 ativas; 26 com "Incluir inativos". Rita Fonseca só no Arquivo.
- Empresas: 14 ativas; 15 com "Incluir inativos". Ômega Têxtil só no Arquivo.
- Contatos no Canis: Acme Energia 4; Beta Cloud, Gama Seguros, Fênix Telecom, Kappa Segurança e Vale Solar Energia 2 cada; Delta Saúde, Lumen Dados, Íris Educação, Cometa Alimentos, Andes Retail, Lakeview Analytics e Rede Gestores TI 1 cada; Pacífico Logística 0.
- Revisão: 8 Críticos (Diego Rocha, Roberto, Luana Ribeiro, Otávio Lopes, Marcos Teixeira, Sofia Martins, Delta Saúde, Cometa Alimentos) e 8 de Atenção (Carla Mendes, Marina Alves, os dois Carlos Dias, Pedro Santos, Gustavo Pires, Íris Educação, Lakeview Analytics). A barra lateral mostra 8.
- Tarefa 5: filtro de categoria da empresa Energia e verificação nos últimos 2 anos lista 4 pessoas (Ana Souza, Bruno Lima, Elisa Prado, Helena Costa); a exportação padrão tem 3 linhas.
- Empresas sem tipo CIO entre os cargos atuais e com relacionamento Evento (CxOs): Delta Saúde, Íris Educação e Pacífico Logística.
