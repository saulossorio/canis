# 16. Plano de construção do MVP

Versão 4 · 14/10/2026 · Status: PROPOSTO, exceto o que D-54, D-55 e D-57 decidiram e as seções marcadas como decididas. Base: documentos 00 a 15, D-54 a D-57 e pesquisa de fornecedores feita em 09/10/2026.

Caminho de hoje (especificação pronta e protótipo em teste) até o MVP, e do MVP até o R1, que substitui o Sirius. Este arquivo não substitui 09 nem 11: organiza a ordem do trabalho, lista as pendências, propõe como importação, login e revisão pela TI funcionam no MVP, a base de segurança do banco e um método para escolher ferramentas. Quando uma proposta daqui for decidida, ela passa para o arquivo de origem e sai deste plano.

Mudança da versão 2: o MVP deixou de ser o R1 e passou a ser um demonstrador independente do Sirius (D-54). Integrações, dados reais e virada foram para o caminho do R1 (seção 2), e a importação entrou no MVP (seção 3).

Mudança da versão 3: o MVP também serve como ferramenta de limpeza de dados (D-55, seção 13), o repositório fica na conta do dono do produto, e o trabalho continua no Claude Code, na pasta do projeto (seção 12).

Mudança da versão 4: recomeço a partir do protótipo (D-57). A primeira construção foi descartada; a seção 14 traz o método de porte.

## 1. O que é o MVP

**DECIDIDO (D-54, 09/10/2026):**

- O Canis funciona sem o banco do Sirius. Pode começar vazio, com cadastro manual, ou receber em lote todos os dados do Sirius que estiverem limpos e compatíveis.
- O foco são as funções novas do produto e os usos conhecidos do Sirius, não a obtenção exata dos dados do Sirius.
- As integrações usadas por outros setores (Portal, Serpente, EVE e outras) ficam para uma versão próxima, depois de entrevistas com quem as usa. Funções extrapoladas para esses setores podem entrar, mas não são prioridade.
- O MVP mostra à empresa, e principalmente à TI, como o Canis seria implementado. O código precisa ser limpo, fácil de entender e de manter, e revisável pela TI para pequenas mudanças ou sugestões.
- Os papéis de usuário funcionam no MVP, provavelmente com login real.

**DECIDIDO em parte (D-55, 13/10/2026):** o MVP também serve para limpar dados: importar no modelo de colunas, corrigir com mescla manual e exportar com as edições. Fluxo, limites e pendências na seção 13.

**Consequências (PROPOSTO):**

1. O MVP vem antes do R1. O MVP é um demonstrador com código em qualidade de produção, que roda só com dados fictícios. O R1 é o MVP com os ajustes da TI, as integrações, os dados reais e a virada.
2. O MVP tem todas as entidades com dados no Sirius (as do R1 em D-03), para a importação ter onde gravar.
3. A importação (08, D-31) sai do R2 e entra no MVP, com uma carga completa de todas as entidades (seção 3). Isso também atende SIR-166, que a equipe marcou como prioridade imediata.
4. O login é real e segue 06 (seção 4). O seletor "Ver como" fica só no protótipo (15 §5.1).
5. Dados reais só entram no ambiente de produção, depois dos itens de LGPD e de segurança do caminho do R1 (RN-LGP-009, RN-LGP-010). A demonstração nunca recebe dados do Sirius.
6. Começar vazio exige listas controladas iniciais (02). As listas de Q-08 (tipos de cargo) e Q-21 (relacionamentos e cotas) seguem em aberto; até a resposta, saem com valores provisórios, marcados como tal e editáveis em Configurações (S9).
7. Sem dados reais, mudar o modelo custa pouco até a primeira carga real. Por isso as lacunas do Lote 4 bloqueiam só as fatias que tocam cada tema, não o início da construção.

O MVP está pronto quando:

1. As fatias S0 a S9c e S10 (importação, seção 3) cumprem a definição de pronto (11 §7), assim como a mescla manual (RF-DUP-003, D-55) e os avisos de alteração, se D-52 entrar no MVP.
2. Login, papéis e matriz de permissões funcionam como em 06, com teste automatizado para cada célula da matriz de 06 §4, inclusive por requisição direta ao servidor (RN-ACE-001).
3. O sistema sobe vazio, só com o primeiro Administrador e as listas iniciais, e também com os dados fictícios de 15, Anexo A.
4. Os critérios de aceite de RF-IMP-001 passam, e a carga completa da base sintética de NFR-01 foi reconciliada sem divergência sem explicação, com o tempo medido.
5. NFR-03 a NFR-07 foram medidos com a base sintética; NFR-12 foi verificado com axe e teclado (11 §7) e NFR-13 com as varreduras automáticas, sem achado grave aberto.
6. O pacote de revisão da TI (seção 5) está entregue, e uma pessoa que não participou da construção subiu o sistema na própria máquina seguindo só o README.

Fica para o caminho do R1: integrações (L-01, L-02, Q-31), consulta de CNPJ (Q-36), extração e limpeza dos dados do Sirius (Q-34, Q-17, D-50), documentos de LGPD (07 §5) e encarregado (Q-10), teste de invasão, teste com usuários, treinamento e virada (10 §9).

## 2. Fases

| Fase | Objetivo | Entregável | Depende de | Quem |
|---|---|---|---|---|
| F0. Fechar o escopo do MVP | Decidir as pendências que bloqueiam o MVP e incorporar os refinamentos do protótipo | Decisões em 12; documentos atualizados no Lote 8 | Lotes 1 a 6 da seção 9, conforme a fatia | Dono do produto e Claude Code, na pasta do projeto |
| F1. Repositório e ambientes | Repositório privado na conta do dono do produto, integração contínua, ambiente local em contêineres e ambiente de demonstração | Repositório com README; demonstração no ar, vazia | Lotes 1 e 3; método da seção 8 | Dono do produto, com a TI se ela aceitar. **Iniciada em 13/10/2026 e descartada em 14/10/2026 (D-57).** Recomeça a partir do protótipo (seção 14). Falta o repositório remoto, a integração contínua e o ambiente de demonstração |
| F2. Fundação (S0) | Estrutura do app a partir do código do protótipo (seção 14), login, papéis, auditoria, design system, idiomas, segurança base e script de demonstração | Aplicação vazia na demonstração, com login real e papéis funcionando | F1 | Claude Code, com revisão humana |
| F3. Núcleo (S1 a S9) | Empresas, pessoas, vínculos, busca, saúde e revisão, ciclo de vida, notas e histórico, exportação, configurações | Fatias aceitas na demonstração | F2 e as decisões de cada fatia | Claude Code; aceite do dono do produto |
| F4. Complementares (S9a a S9c) | Soluções, comunidades, eventos e prêmios; avisos de alteração, se D-52 entrar | Fatias aceitas na demonstração | F3 | Claude Code |
| F5. Importação e mescla (S10, redefinida) | Assistente (08 §3), carga completa (seção 3) e mescla manual (RN-DUP-004, D-55) | Importação testada com pacotes fictícios, inclusive com o volume de NFR-01; mescla testada com os duplicados desses pacotes | F3 e F4 | Claude Code, com revisão humana |
| F6. Endurecimento e pacote da TI (S11) | Desempenho com a base sintética, acessibilidade, varreduras de segurança e pacote de revisão (seção 5) | Relatórios e correções | F3 a F5 | Claude Code e revisor humano |
| F7. Demonstração e entrega à TI | Apresentar à empresa e à TI; período de revisão pela TI | Sugestões da TI registradas como decisões ou tarefas | F6 | Dono do produto e TI |

Correm em paralelo:

- O Lote 9 (entrevistas com os setores, dados do Sirius e jurídico) começa durante o MVP, para o R1 não esperar por ele.
- A TI pode acompanhar o repositório desde F2 (seção 5).

Depois do MVP, o caminho do R1:

| Etapa | Conteúdo | Depende de |
|---|---|---|
| Ajustes da TI | Sugestões de F7 decididas e implementadas | F7 |
| Integrações (S9d) | Substitutos de Portal, Serpente e EVE, ou acordo com cada setor para ficar sem eles; consulta de CNPJ; API sobre os mesmos serviços (seção 6) | Entrevistas; L-01, L-02, Q-31, Q-36 |
| Produção | Ambientes de homologação e produção, documentos de LGPD e teste de invasão | Lote 9 |
| Dados do Sirius | Extração e limpeza por pessoa autorizada, sem ferramentas de IA sobre os dados; carga completa com simulação e reconciliação, primeiro em ensaio (10 §3) e depois em produção | Q-34, D-50 |
| Virada | Sirius somente leitura, carga final e liberação (10 §9) | Etapas anteriores |

## 3. Importação no MVP

**DECIDIDO em 13/10/2026 (D-30, D-31).** Base: 08 (D-30, D-31), campos comuns de 02 (`sirius_id`, `data_source`) e 10 §5. Um só motor de validação, com as regras de 03 aplicadas pelo serviço, como no cadastro manual (08 §4), e duas entradas:

| | Assistente de importação | Carga completa |
|---|---|---|
| Para quê | Uso diário: planilhas de empresas e pessoas, listas de participantes | Carregar de uma vez os dados do Sirius, limpos e no layout do Canis |
| Quem | Gestor do módulo (06 §4) | Só Administrador |
| Entrada | Um arquivo CSV ou XLSX por vez, até 50.000 linhas ou 20 MB (D-31) | Pacote com um arquivo por entidade, sem limite de linhas |
| Ligação entre registros | Código do Canis, e-mail ou identificação da empresa (08 §4) | Também o `sirius_id` (02), por exemplo a coluna `empresa_sirius_id` no arquivo de vínculos |
| Registros existentes | Pular, preencher vazios ou sobrescrever (08 §3, passo 4) | Igual. A carga pode rodar com a base vazia ou já em uso |
| Origem e datas | Origem `import:IMP-...`; datas da importação | Origem `migration:sirius`; criação e atualização originais preservadas |
| Verificado em | Só com a opção "Dados verificados na fonte" (08 §3) | Só quando a origem tiver data de revisão confiável (10 §5); nunca a data da carga (RN-ATU-004) |
| Simulação | Obrigatória (08 §3) | Obrigatória, com contagens por entidade para a reconciliação (10 §8) |
| Gravação | Em segundo plano, em lotes, com arquivo de erros | Em segundo plano, tudo ou nada: se a gravação falhar, nada fica gravado |

- **Layouts que faltam em 08 §2 para a carga completa:** vínculos (atuais e encerrados), e-mails anteriores, séries, edições, empresas no evento, comunidades e membros, prêmios e premiados, notas. Na carga completa, todos os vínculos vêm do arquivo de vínculos; no assistente, o arquivo de pessoas continua trazendo o vínculo atual (08 §2).
- **O que não entra:** CPF, RG, data de nascimento e dados sensíveis (RN-LGP-003), credenciais de pessoas (D-04) e usuários do Sirius, que entram por convite (10 §5).
- **Dado fora das regras:** dentro do modelo de colunas, entra sinalizado em vez de rejeitado, nas duas entradas (D-55, 10 §1, princípio 2). Um arquivo sem as colunas obrigatórias para no mapeamento. Duplicados exatos (mesmo e-mail ou identificação) continuam bloqueados: decidido em 13/10/2026 (D-55, seção 13).
- **Modelo para download:** um arquivo por entidade, com as abas Dados, Instruções (para cada coluna: obrigatória ou não, formato e exemplo) e Valores aceitos, gerado a partir das Configurações no momento do download, para nunca ficar desatualizado. Proposta para atender D-55.
- **Quem prepara os arquivos com dados reais:** pessoa autorizada, com acesso ao Sirius, em ambiente aprovado pela empresa e sem ferramentas de IA sobre os dados (RN-LGP-009, Q-34). O Canis entrega os modelos vazios, a documentação dos layouts e a simulação, que funciona como ferramenta de limpeza: corrigir o arquivo de erros e simular de novo até zerar.
- **Testes:** os dados fictícios de 15, Anexo A, e a base sintética de NFR-01 também servem de pacotes de teste da carga completa.
- **Desfazer importação** (08 §5) continua no R2. A simulação obrigatória cobre o risco no MVP.
- **Funções para outros setores** (D-54 permite, sem prioridade): o assistente com mapeamento salvo como modelo (08 §3, passo 2) e a exportação já permitem, por exemplo, carregar participações exportadas do EVE e enviar listas a outros sistemas por arquivo, sem integração automática. Valores com rótulos diferentes dos do Canis são ajustados na planilha antes (08 §2). Confiança média de que o EVE exporta um arquivo utilizável assim; confirmar nas entrevistas. Nenhuma outra função para esses setores entra sem entrevista.

## 4. Login e papéis no MVP (proposta)

Base: 06 (D-04, D-05, D-06). A empresa não usa provedor de identidade corporativo (12, fatos de 24/09/2026), então o login é do próprio Canis, com Better Auth (09 §2).

| Tema | Proposta |
|---|---|
| Escopo | 06 §2 inteiro: convite, chave de acesso, senha com segundo fator, recuperação, política de senha, sessão, reautenticação, tentativas, sessões ativas e auditoria de entradas e falhas. Ciclo de vida do usuário de 06 §7 |
| Papéis | Papel por módulo mais Administrador (06 §3); matriz de 06 §4 verificada no serviço (RN-ACE-001, RN-ACE-002); campos restritos fora da resposta do servidor (RN-ACE-004) |
| Primeiro acesso | Um comando de instalação cria o primeiro Administrador e envia o convite dele. Não há autocadastro, senha padrão nem usuário pronto |
| Demonstração local | O script de demonstração cria os usuários de 15, Anexo A.1, com os mesmos papéis. Cada um recebe convite na caixa de e-mail de teste (Mailpit), e quem revisa aceita o convite e cadastra chave de acesso ou senha com segundo fator, como um usuário real. O script não gera senhas, nada de credencial fica no repositório, e ele não roda em produção |
| Demonstração hospedada | Convites para o e-mail de cada revisor, com o papel dado pelo Administrador. Exige serviço de e-mail transacional com domínio de envio verificado (SPF e DKIM), configurado por quem administra o domínio (Q-53) |
| O que dá para mostrar | Os usuários de A.1 cobrem os quatro papéis, um papel diferente por módulo (Camila Nogueira) e um usuário desativado (Fábio Mattos). O "Ver como" do protótipo aplica o mesmo papel a todos os módulos (15 §2.4, item 12) |
| Testes | RF-ACE-001, RF-ACE-002 e RN-ACE-001 (06 §8), mais a matriz completa |

## 5. Revisão pela TI (proposta)

### O que a TI recebe

| Item | Conteúdo |
|---|---|
| README do repositório | O que é o Canis; arquitetura em uma página; como subir tudo com um comando (Docker Compose: aplicação, processo de tarefas em segundo plano, PostgreSQL e caixa de e-mail de teste); usuários de demonstração; como rodar os testes |
| Guia de contribuição | Receitas para mudanças pequenas: trocar um texto (arquivo de tradução), incluir valor em lista controlada (Configurações, sem código), incluir um campo (esquema, migração, validação, serviço, tela e teste), mudar uma regra (achar o ID, mudar o serviço e o teste) |
| Documentação | docs/ no repositório, com 12 como registro das decisões de arquitetura; CLAUDE.md e .claude/ (11 §3), para a TI também poder usar o Claude Code com as mesmas instruções |
| Relatórios | Cada critério de aceite com seu teste; matriz de permissões testada; acessibilidade (axe); desempenho (k6 com a base sintética); dependências e varreduras de segurança; lista OWASP ASVS nível 2 com o estado de cada item |
| Banco | Diagrama gerado a partir do esquema, migrações em SQL legível e o script dos papéis do banco (seção 7) |
| Limitações | O que fica para o R1 e por quê |

### Como o código fica fácil de ler

- Mesma estrutura em todos os módulos (09 §3): quem entende um módulo entende todos.
- Rastreio por ID: a função que aplica uma regra cita o ID (por exemplo, RN-PES-002) em um comentário curto, e o teste leva o ID no nome. Uma busca pelo ID mostra a regra em docs/, o código e o teste.
- Código explícito: nomes do glossário (01), funções pequenas, sem camadas genéricas nem metaprogramação. Abstração só depois da terceira repetição.
- Comentários dizem por quê, não o quê. Nada de código comentado.
- Limites verificados pelo lint, como proposta: complexidade até 10 por função e arquivos de até 300 linhas, com exceção justificada no próprio arquivo.
- Uma biblioteca por necessidade (09 §2). Dependência nova só com o motivo escrito no pull request.
- Pull requests pequenos, de uma fatia ou menos, com os IDs atendidos (09 §9).
- Muitas mudanças pequenas não precisam de código: textos ficam em arquivos de tradução (D-39) e listas controladas em Configurações (S9).

### Como a TI participa

- Acesso de leitura ao repositório, que fica na conta do dono do produto, desde F2, se a TI quiser acompanhar. Sugestões entram como issues ou pull requests e passam pela mesma integração contínua. Se a empresa adotar o Canis, o repositório pode ser transferido para ela.
- Em F7, uma sessão com arquitetura, segurança e uma mudança pequena feita ao vivo, do pull request à publicação.
- Se a TI aceitar, ela faz a revisão humana das áreas sensíveis (11 §8, Q-13).
- Se a TI trabalhar principalmente com outra linguagem (Q-52), comparar D-45 com uma opção nessa linguagem que mantenha as telas em React e shadcn/ui (D-38), antes de F2.

## 6. Engenharia: código limpo e bem estruturado

A base já está definida em 09 e 11. A coluna da direita traz o que este plano propõe acrescentar.

| Tema | Já definido | Proposta para acrescentar |
|---|---|---|
| Arquitetura | Monólito modular, camadas, regra de negócio só no serviço, permissão verificada no servidor (09 §3) | Fronteiras entre módulos verificadas automaticamente: um módulo usa só a interface pública de outro, nunca o repositório dele |
| Consistência | Restrições no banco (02) | Cada caso de uso numa transação, junto com o registro de auditoria; por exemplo, trocar de empresa encerra um vínculo e cria o outro de uma vez |
| Integrações | Substitutos de Portal e Serpente no R1 (D-03) | Ficam para o caminho do R1 (D-54). No MVP, toda gravação passa pelo serviço, para a futura API reaproveitar as mesmas regras. A API entra com as integrações: versionada (/api/v1), documentada em OpenAPI, com credencial própria para cada sistema, chave de idempotência nas gravações e tabela de saída (outbox) para os eventos enviados a outros sistemas |
| Padrões de código | TypeScript estrito, ESLint, Prettier, nomes do glossário, erros com código estável (09 §9) | O mesmo esquema de validação no cliente e no servidor; nenhuma consulta montada com texto concatenado; regras de leitura da seção 5 |
| Testes | Unidade, integração com Postgres real, ponta a ponta com verificação de acessibilidade, desempenho; critérios de aceite ligados a testes (09 §7) | 100% dos critérios de aceite com teste; cobertura de linhas de pelo menos 80% nas camadas de serviço e de regras |
| Revisão | Pull request por fatia, integração contínua, revisão humana nas áreas sensíveis (11) | Modelo de pull request com lista de verificação de segurança e de LGPD |
| Documentação | docs/ versionado com o código; decisões em 12 (11 §3) | Pacote da TI (seção 5), roteiros de operação (publicação, restauração e incidente) e notas de versão |
| Implantação | Ambientes de 09 §8 (D-48) | Aplicação e processo de tarefas em segundo plano em contêineres Docker. A mesma imagem roda na máquina de quem revisa e em qualquer serviço de contêineres, sem recurso exclusivo de fornecedor no núcleo, para a TI poder hospedar onde preferir. No MVP, só os ambientes local e de demonstração, ambos com dados fictícios; homologação e produção chegam no caminho do R1 |
| Observabilidade | Erros rastreados, logs sem dados pessoais, alertas (NFR-14) | OpenTelemetry na aplicação e um painel com as metas de NFR-03 a NFR-05 |
| Indicadores de sucesso | 00, indicadores de sucesso | Calcular a partir da auditoria do próprio Canis, sem ferramenta externa de analytics recebendo dados pessoais |
| Uso do Claude Code | CLAUDE.md, regras por pasta e hooks (11 §3 a §5) | Conectores do Claude Code só para GitHub e banco de desenvolvimento; nunca para o banco de produção |

## 7. Segurança do banco de dados (base proposta)

Vale também para a demonstração, para a TI avaliar a configuração que a produção terá. Os controles ligados a dados reais passam a ser obrigatórios na primeira carga real.

| Camada | Controle | Base |
|---|---|---|
| Localização | Banco, backups e réplicas na região de São Paulo. Réplica ou backup fora do Brasil só com avaliação do jurídico | RN-LGP-010; obrigatório com dados reais |
| Rede | Banco sem IP público; acesso só pela aplicação, por rede privada ou lista de IPs; TLS obrigatório, com verificação do certificado | NFR-13 |
| Criptografia | Em repouso pelo provedor, incluindo os backups; em trânsito com TLS 1.2 ou superior; a chave da lista de supressão fica num gerenciador de segredos, fora do banco | 09 §6 |
| Papéis do banco | Três papéis com o mínimo de permissão (tabela abaixo); ninguém usa superusuário no dia a dia | Proposta |
| Auditoria imutável | O papel da aplicação só insere e lê na auditoria; alterar, apagar e truncar ficam revogados; partição por mês | RN-AUD-002, RN-AUD-005 |
| Campos restritos | Valores de patrocínio removidos na camada de serviço; como segunda barreira, ficam fora das visões usadas para leitura e suporte | RN-ACE-004 |
| Injeção de SQL | Só consultas parametrizadas pelo ORM; filtros dinâmicos montados a partir de uma lista de campos permitidos; revisão humana | 11 §8 |
| Limites | Tempo máximo por consulta e por transação, pool de conexões, limite de requisições em busca e exportação | 09 §6, SIR-140, SIR-173 |
| Backups | Recuperação para um ponto no tempo; perda máxima de 1 hora; volta em até 4 horas; teste de restauração a cada trimestre | NFR-09, NFR-15 |
| Exclusão e backups | Dados excluídos continuam nos backups até eles expirarem; a política de retenção precisa dizer isso | RN-ARQ-004, 07 §5 |
| Fora da produção | Local, demonstração e prévias só com dados fictícios; homologação com cópia anonimizada | RN-LGP-009, D-48 |
| Acesso humano à produção | Só em emergência, com segundo fator, registro e prazo; ninguém guarda a senha do banco no computador | Proposta |
| Monitoramento | Alertas de conexões, consultas lentas, falhas de login no banco, crescimento da auditoria e espaço em disco | NFR-14 |
| Verificação | Lista OWASP ASVS nível 2 e análise automática a cada pull request desde o MVP; teste de invasão antes da primeira carga real | NFR-13, 11 §8 |

| Papel no banco | Pode | Usado por |
|---|---|---|
| canis_owner | Criar e alterar o esquema | Só as migrações, executadas pela integração contínua |
| canis_app | Ler e gravar nas tabelas de negócio; na auditoria, só inserir e ler; nada de alterar o esquema | A aplicação, inclusive a carga completa |
| canis_readonly | Ler visões sem os campos restritos | Suporte e diagnóstico |

O papel canis_migration da versão 1 saiu, porque a carga completa roda pela aplicação (seção 3).

## 8. Ferramentas e integrações: como escolher

Método para cada escolha:

1. Partir da necessidade e do requisito que ela atende (NFR, regra de LGPD ou decisão).
2. Eliminar quem não cumpre:
   - dados pessoais guardados no Brasil, ou transferência avaliada pelo jurídico (RN-LGP-010);
   - acordo de proteção de dados e certificações de segurança (SOC 2 ou ISO 27001) publicados na página de segurança do fornecedor;
   - compatível com a stack (D-45) e com os padrões da TI (Q-53);
   - backup e recuperação à altura de NFR-09.
3. Montar uma lista curta de 2 ou 3 opções.
4. Fazer uma prova de conceito de 1 a 2 dias com o Claude Code, em desenvolvimento e com dados sintéticos.
5. Registrar a escolha como decisão em 12.

Onde procurar: documentação oficial e página de preços; página de segurança do fornecedor, com certificações, acordo de proteção de dados e lista de subcontratados; página de status, com o histórico de quedas; repositório no GitHub, com atividade, issues abertas e licença. Antes de cada escolha, peça aqui uma comparação atualizada.

| Necessidade | Candidatos para avaliar | O que decide |
|---|---|---|
| PostgreSQL gerenciado | AWS RDS ou Aurora (São Paulo), Google Cloud SQL (São Paulo), Azure Database for PostgreSQL (Brazil South), Neon (região São Paulo na AWS desde 02/2025), Supabase (região São Paulo) | Região, recuperação para um ponto no tempo, rede privada, extensões pg_trgm, unaccent e citext, cópia do banco para cada prévia |
| Hospedagem da aplicação | Vercel (região gru1, São Paulo), AWS em São Paulo (ECS ou App Runner), Google Cloud Run (São Paulo) ou a infraestrutura da própria TI | Mesma região do banco; aceita a imagem de contêiner do projeto; processo contínuo para as tarefas em segundo plano; padrões da TI (Q-53) |
| Contêineres e ambiente local | Docker e Docker Compose; Mailpit como caixa de e-mail de teste | Subir tudo com um comando nas máquinas da TI, sem enviar e-mail de verdade |
| Tarefas em segundo plano | pg-boss ou Graphile Worker, apoiados no próprio Postgres (09 §3) | Não tirar dados pessoais da infraestrutura escolhida |
| Autenticação | Better Auth (D-05). Mantém o Auth.js desde 09/2025 e entrou na Vercel em 07/2026, com compromisso declarado de seguir código aberto e independente de plataforma | Chave de acesso, segundo fator, usuários e sessões no próprio banco |
| E-mail transacional | Amazon SES (São Paulo), Postmark, Resend | Entregabilidade, acordo de proteção de dados, região, registros sem o conteúdo das mensagens, domínio de envio verificado (Q-53) |
| Arquivos de exportação | Armazenamento de objetos na mesma nuvem e região, como o S3 em São Paulo | Links temporários de 24 horas (08 §6) e criptografia |
| Erros, logs e disponibilidade | Sentry, Grafana Cloud, Better Stack, com OpenTelemetry | Mascarar dados pessoais antes do envio; região onde os dados ficam |
| Segurança na integração contínua | Recursos de segurança do GitHub (CodeQL, varredura de segredos, Dependabot), ou Semgrep com Gitleaks; OWASP ZAP na demonstração | Cobertura de TypeScript, custo, quantidade de falsos alarmes |
| Segredos | Gerenciador da nuvem escolhida, Doppler, Infisical | Rotação e registro de quem acessou |
| Anonimização para homologação (R1) | PostgreSQL Anonymizer, Neosync, script próprio | Funcionar no provedor escolhido e manter formatos que testem as regras |
| Consulta de CNPJ (R1, Q-36) | CNPJá (usado hoje pelo Sirius), NFE.io, BrasilAPI, Serpro | Suporte ao CNPJ alfanumérico em produção. Em 10/2026 o suporte ainda é irregular: a NFE.io, por exemplo, só aceita o formato em homologação. O Canis valida o formato sozinho (RN-EMP-002) |
| CEP | ViaCEP, BrasilAPI | Disponibilidade; o preenchimento automático é opcional (RN-FMT-002) |
| Senhas vazadas | Pwned Passwords (Have I Been Pwned), consultado sem enviar a senha inteira | 06 §2 |
| Domínios de e-mail pessoal | Listas públicas mantidas no GitHub | Atualização mensal (RN-PES-003) |
| Testes | Vitest, Testcontainers, Playwright com axe, k6 | Já definidos (09 §7) |
| Teste de invasão (R1) | Empresa especializada | Escopo: aplicação, API e configuração da nuvem; antes da primeira carga real |

Fontes verificadas em 09/10/2026: Neon, região de São Paulo (https://neon.tech/docs/changelog/2025-02-28); Supabase, regiões (https://supabase.com/docs/guides/platform/regions); Vercel, região gru1 (https://vercel.com/docs/pricing/regional-pricing/gru1); Better Auth e Auth.js (https://www.better-auth.com/blog/authjs-joins-better-auth); Better Auth e Vercel (https://better-auth.com/blog/better-auth-joins-vercel); NFE.io, CNPJ alfanumérico (https://nfe.io/docs/release-notes/2026-3-cnpj-alfanumerico/consultas/).

## 9. Pendências para fechar o escopo

Como trabalhar as pendências, com o Claude Code na pasta do projeto:

1. Claude apresenta cada lote como tabela: item, opções, recomendação e impacto.
2. O dono do produto responde "aprovo", "mudo para X" ou "preciso perguntar para a equipe".
3. Claude registra as decisões em 12 e as respostas em 13, atualiza os documentos afetados e marca o lote como fechado neste plano.
4. As anotações do teste do protótipo podem vir como estiverem. Claude classifica cada uma em ajuste de tela, regra nova ou fora do escopo.

| Lote | Conteúdo | Bloqueia | Quem responde |
|---|---|---|---|
| 1. Fundação | **FECHADO em 13/10/2026.** Decididas: D-04, D-05, D-06, D-08, D-26, D-38, D-44, D-45, D-46, D-47, D-48, D-49, D-51 e as três pendências de D-55 (seção 13) | F1 e F2 liberadas. Com D-55, o MVP não recebe dados reais, então a hospedagem de F1 não muda | Dono do produto |
| 2. Protótipo | Anotações do teste e as decisões que o teste avalia: D-09 (obrigatórios), D-11 (vínculos), D-27 (saúde), D-33 a D-37 (navegação, tabelas, filtros, formulários, mensagens) | F3 | Dono do produto, com as anotações do teste |
| 3. TI | Q-52 (com o que a TI trabalha), Q-53 (padrões da TI e domínio de e-mail) e Q-13 (a TI aceita revisar as áreas sensíveis?) | D-45, F1 e F2 | Dono do produto, com a TI |
| 4. Lacunas críticas | L-03 (empresa sem CIO), L-04 (relacionamento múltiplo, com D-15 e D-18), L-05 (taxonomia da empresa), L-06 (dados financeiros, com D-17), L-08 (contatos de terceiros), L-14 (cascata ao inativar) e as listas iniciais de Q-08 e Q-21 | Só as fatias de cada tema | Dono do produto e equipe de Leads |
| 5. Demais decisões | D-02, D-07, D-12 a D-14, D-16, D-19, D-20, D-22 a D-25, D-28 a D-32, D-40, D-41 a D-43 (decisão de produto), D-52 (entra no MVP?) e D-53 | Fatias correspondentes | Dono do produto, aprovação em bloco com exceções |
| 6. Lacunas médias e baixas | L-07, L-09 a L-13, L-15 a L-21 e as decisões pontuais de 14 §4 | Detalhes do MVP, ou adiamento registrado | Dono do produto e equipe |
| 7. Triagem dos chamados | Validação da equipe e decisão para cada um dos 175 itens (14 §7) | Aceite do R1 e preparo dos dados reais | Equipe de Leads |
| 8. Consolidação | Correção dos documentos (seção 10) e pacote para o Claude Code | Início de F2 | Claude |
| 9. Caminho do R1 | Entrevistas com os setores e L-01, L-02, Q-31 (integrações); Q-36 (consulta de CNPJ); Q-34, Q-17, Q-01 e D-50 (dados do Sirius); Q-10, validação jurídica de D-41 a D-43 e documentos de 07 §5; teste de invasão | Carga de dados reais e virada. Não bloqueia o MVP | Dono do produto, setores e jurídico |

Ordem: o Lote 1 está fechado e F1 e F2 podem começar; o Lote 3 agora, com a TI, pelo que resta (Q-53 e Q-13); o Lote 2 quando as anotações do teste chegarem; os Lotes 4 a 7 conforme as fatias avançam; o Lote 8 fecha cada rodada; o Lote 9 começa durante o MVP.

Perguntas novas, registradas em 13 em 13/10/2026. Q-37 a Q-51, propostas em 14, continuam para o Lote 8:

| ID | Pergunta | Por que importa | Relacionada | Dono |
|---|---|---|---|---|
| Q-52 (respondida em 13/10/2026) | Com que linguagens, frameworks e bancos a TI trabalha hoje? É a mesma equipe que mantém o Sirius (PHP e PostgreSQL, 14, achado 4)? | O MVP precisa ser revisável e ajustável pela TI (D-54), e D-45 foi proposta sem esse dado. Se for a equipe do Sirius, ela também pode responder Q-17 e Q-34 | D-45, D-51 | PO, com a TI |
| Q-53 | A TI tem padrões obrigatórios de hospedagem, banco, repositório e integração contínua, segurança ou aprovação de fornecedores? Quem administra o domínio de e-mail da empresa? | Q-11 foi respondida antes de a TI participar. O domínio precisa ser configurado para o Canis enviar convites e recuperação de acesso | D-45, D-48 | PO, com a TI |

## 10. Pendências nos documentos

Inconsistências conhecidas nos arquivos do projeto. A maioria se resolve com as decisões dos lotes e é corrigida no Lote 8.

| # | Onde | Problema | Como resolver |
|---|---|---|---|
| 1 | 04, RF-EMP-001 CA-4 | Prevê aviso de filial pela raiz do CNPJ, que D-10 (DECIDIDO) eliminou | Remover o critério |
| 2 | 04 (RF-PES-003, RF-EMP-004, RF-PES-010) e 05 §3 e §14 | Marcam abas e ações de eventos e comunidades como R2 | Atualizar: eventos e comunidades estão no MVP (D-54, seção 1) |
| 3 | 05 §14 | A tarefa de teste "Encontre os CIOs sem empresa" é impossível no modelo, porque o tipo de cargo fica no vínculo | Trocar pela tarefa 1 de 15 §8 |
| 4 | 00, releases | Cita só "duplicidade exata" no R1; D-14, RN-DUP-002 e RF-DUP-001 põem os avisos por semelhança no R1 | Alinhar 00 |
| 5 | 12 (fatos registrados), 06 §3 e 13 (Q-18, Q-30, Q-35) | Dizem que no Sirius todos têm o mesmo acesso; os chamados mostram permissões por usuário (14, achado 3) | Corrigir o fato e as respostas |
| 6 | 13, Q-24 | Trata o EVE como resto de funções antigas; ele é um sistema ativo, integrado ao Sirius (14, achado 1) | Corrigir a resposta; o tema segue em L-01 |
| 7 | 13 (Q-17) e 10 §12 | Banco "desconhecido" e PHP com certeza média; os chamados mostram PostgreSQL e PHP (14, achado 4) | Atualizar |
| 8 | 10 §12 | Tabelas de menu e de telas põem comunidades e eventos no R2 | Atualizar para MVP e R1 |
| 9 | 12, D-03 | O R1 prevê substitutos para Portal e Serpente, mas não para o EVE | Decidir em L-01, depois das entrevistas (Lote 9) |
| 10 | 12 (D-04) e 06 §1 | Partem da premissa de que contatos não têm acesso, mas o Sirius cria usuários do Portal para contatos (14, achado 2) | Manter D-04 para o Canis e tratar as contas do Portal na integração (L-02, Lote 9) |
| 11 | 03, RN-SAU-002 e RN-PES-010 | O e-mail pessoal autorizado também dispararia "domínio diferente", e o nível Informativo nunca apareceria | Registrar a exceção (15 §2.4, item 17) |
| 12 | 13 | As perguntas Q-37 a Q-51, propostas em 14, ainda não foram registradas. Q-52 e Q-53 foram registradas em 13/10/2026 | Registrar Q-37 a Q-51 |
| 13 | 03, 04, 12 e 13 | Ainda não incorporaram os achados de 14 (README, v0.3.1) | Atualizar no Lote 8 |
| 14 | 02 e 03 | Tipo de relacionamento único na empresa; a operação e o novo EVE usam vários | Corrigido em 20/10/2026: um ou mais por empresa e por pessoa (D-28, RN-EMP-007, RN-PES-012). O lado patrocinador do grau de importância segue em L-04 |
| 15 | 15 | Repete o texto das regras para o Claude Design e pode divergir quando os documentos mudarem | Atualizar 15 a cada lote que mudar telas, ou aposentá-lo depois do teste |
| 16 | 08 §1 e §3, 04 (RF-IMP-001) e 06 §4 | Importação marcada como R2 e só para Gestores | Corrigido em 13/10/2026, com D-30 e D-31 decididas: importação no MVP, carga completa só do Administrador |
| 17 | 10 §1 a §9 | Migração com script próprio dentro do R1; pela seção 3, os dados do Sirius entram pela carga completa, no caminho do R1 | Revisar 10 quando D-50 for decidida (Lote 9) |
| 18 | 11 §6 | S9d (integrações) e S10 (migração) dentro do R1; o MVP não tem S9d, e S10 passa a ser a importação | Atualizar 11 §6 |
| 19 | 00, releases | Não prevê o MVP antes do R1 nem a importação no MVP | Atualizar 00; D-03 já tem a nota de revisão de 09/10/2026 |
| 20 | 10 §12 | Registra que não há acesso à equipe de TI; com D-54, a TI vai receber o MVP | Atualizar a situação (fato de 09/10/2026 em 12) |
| 21 | 15 | Não tem telas de importação nem de mescla, que agora estão no MVP (D-54, D-55) | Construir a partir de 08 §3 e RN-DUP-004, ou prototipar antes, a critério do dono do produto |
| 22 | 03 (RN-DUP-004) e 04 (RF-DUP-003) | Mescla marcada como R2; D-55 põe a mescla manual no MVP | Atualizar |
| 23 | 08 §2, §3 e §6 | Faltam os layouts das demais entidades (seção 3), as abas Instruções e Valores aceitos do modelo e a exportação de limpeza (D-55) | Completar 08 quando as pendências de D-55 forem decididas |
| 24 | 02, 03, 08, 12 e 13 | O Canis Lite e as regras dele não estavam nos documentos; as listas de 02 diferiam das do protótipo e do Lite | Corrigido em 18/10/2026 com D-58 e a fonte única `src/lib/regras/regras.js` |
| 25 | 08 §4 | Não diz o que fazer com tipo de identificação vazio. As regras compartilhadas tratam como CNPJ quando a empresa é do Brasil, e o arquivo de empresas do Lite pode sair sem `identificacao_tipo` | Decidido em 20/10/2026: tratada como CNPJ (08 §4, D-10) |
| 26 | 02 e 12 (D-08, D-09) | 02 marca campos obrigatórios e D-08 decidiu o modelo de 02, mas D-09, que decide os obrigatórios, segue PROPOSTO | Corrigido em 20/10/2026: D-09 decidido, sem a categoria; o aviso da exportação do Lite conta os obrigatórios vazios (D-58) |
| 27 | 15 e `src/prototype/` | O protótipo usa "Evento (CxOs)" e um relacionamento por empresa; desde 20/10/2026 a lista é Evento, Patrocinador, Fornecedor e Parceiro, com um ou mais por empresa e por pessoa (D-28) | Ao portar as telas, usar as listas e os campos de `src/lib/regras/regras.js` (D-58), não os do protótipo |
| 28 | 05 e `src/app/globals.css` | O app usava as cores roxas do protótipo, contra D-38 e 05 §9 | Corrigido em 20/10/2026: o app usa os tokens do Lite, e o teste das regras compara os dois. O protótipo em `design/` fica como referência, em roxo |
| 29 | 15 e `src/prototype/` | O protótipo exige a identificação da empresa (o CNPJ, no Brasil); desde 21/10/2026 ela é opcional, com advertência e saúde Atenção (RN-EMP-001, D-09) | Corrigido em 21/10/2026 no app, com plano aprovado pelo dono do produto: CNPJ e identificação sem asterisco; vazios, a empresa é salva com aviso de atenção e saúde Atenção "Sem identificação"; o filtro Situação da identificação ganhou esse valor (`src/prototype/README.md`). O protótipo em `design/` continua exigindo |
| 30 | 15 e `src/prototype/` | A aba Dados financeiros e o diálogo de valor têm só Faturamento e Investimento em TI; desde 21 e 22/10/2026 entram também Receita líquida, Valor empenhado, Valor orçado, Valor licitado, Faturamento (pesquisa), Investimento em TI (pesquisa), OPEX e CAPEX; a aba mantém o gráfico de evolução de cada métrica, mostra "não divulga dados financeiros" e calcula a porcentagem de investimento em TI (D-17) | Ajustar a aba e o diálogo, com plano curto aprovado pelo dono do produto, depois das demais perguntas do financeiro |
| 31 | 05 §2 e `Canis.dc.html` | O protótipo recolhe só a barra lateral; desde 21/10/2026 a barra superior também deve recolher, como no Lite | Corrigido em 21/10/2026, com plano aprovado pelo dono do produto: a seta no canto da barra superior recolhe, a seta no alto da lateral traz de volta, e o navegador lembra a escolha. A tela do app passa a ser gerada de `src/ui/Canis.dc.html`, cópia do template do protótipo; o original em `design/` não recolhe |

## 11. Riscos do plano

| Risco | Efeito | Mitigação |
|---|---|---|
| Stack pouco conhecida pela TI (Q-52) | A TI não consegue revisar nem ajustar o código, e o objetivo de D-54 falha | Reduzido em 13/10/2026: a TI trabalha com stack web moderna (Q-52), e D-45 ficou na opção A. Confiança média, porque a resposta não veio da própria TI; confirmar no Lote 3 |
| Sem revisor técnico (Q-13) | Código gerado por IA sem revisão nas áreas sensíveis | TI ou desenvolvedor por hora, definido antes de F2 |
| Integrações adiadas (L-01, L-02, Q-31) | O Sirius não pode ser desligado enquanto Portal, Serpente e EVE dependerem dele (10 §12, impacto 6) | Entrevistas com os setores durante o MVP (Lote 9) |
| Dados do Sirius fora das regras | Com a condição "limpos e compatíveis", boa parte do legado pode ser rejeitada (10 §1, princípio 2). Confiança média: a qualidade dos dados ainda não foi medida | A simulação da carga mostra o tamanho do problema; D-50 decide entre limpar antes ou gravar sinalizado |
| Dados reais fora da produção | Violação de RN-LGP-009 e RN-LGP-010 | Carga real só em produção, depois do Lote 9; o script de demonstração não roda em produção |
| Escopo do MVP cresce | Atraso | Fatias pequenas; funções para outros setores só depois das entrevistas |
| Dependência de um fornecedor | Custo alto para trocar | Contêiner, PostgreSQL padrão, ORM e nenhum recurso exclusivo de fornecedor no núcleo |
| Base legal sem o jurídico (Q-10, D-41) | Risco de LGPD na carga real | Resolver no Lote 9, antes da primeira carga real |

## 12. Próximos passos

A partir de 13/10/2026, o trabalho continua no Claude Code, na pasta do projeto, que passa a ser a fonte de verdade. Desde 23/10/2026, por decisão do dono do produto, o trabalho é feito só no Claude Code, e a cópia no projeto "Canis" do claude.ai deixou de ser mantida.

1. Feito em 13/10/2026: Lote 1 decidido e registrado em 12, menos D-45. As pendências de D-55 (seção 13) estão decididas. Falta a resposta do dono do produto sobre D-52 entrar no MVP, que é do Lote 5.
2. O dono do produto leva Q-53 e Q-13 para a TI (Lote 3). Q-52 foi respondida em 13/10/2026 e D-45 ficou na opção A, o que libera S0.
3. Lote 8: registrar Q-37 a Q-51 em 13, corrigir as inconsistências da seção 10 e completar 08.
4. Lote 2: as anotações do teste do protótipo, quando o teste terminar.
5. Recomeço a partir do protótipo (D-57): porte do código do protótipo para o app, tela por tela (seção 14).
6. Refinamentos pedidos pelo dono do produto durante a conversa entram como decisão antes de virar código. O primeiro foi D-56 (consultas livres e busca avançada), que fechou a leitura dos 94 chamados de busca e exportação de 14 e trouxe RF-GER-005 a RF-GER-007. As lacunas que a busca avançada depende seguem abertas: L-03 (empresa sem CIO), L-06 (dados financeiros), L-12 (rankings) e L-19 (colunas derivadas).
7. Canis Lite e regras compartilhadas (D-58), em 18/10/2026: o que é comum aos dois produtos fica em `src/lib/regras/regras.js`. Q-54 e Q-55 respondidas em 20/10/2026, com a regra de relacionamento (RN-PES-012) implementada nos dois produtos pela fonte única.

## 13. Uso como ferramenta de limpeza (D-55)

Pergunta do dono do produto em 13/10/2026: e se o Canis nunca substituir o Sirius e servir para limpar os dados e devolvê-los? Funciona, e não é outro produto: é a limpeza pós-migração de 10 §10, feita antes da virada e com a virada opcional. O trabalho não se perde. Se a empresa adotar o Canis, os dados limpos são a base do R1; se não adotar, são exportados e a cópia é excluída. Enquanto isso, o Sirius continua sendo o sistema principal, e Portal, Serpente e EVE seguem funcionando com ele, sem substitutos.

### Fluxo

1. Uma pessoa autorizada extrai os dados do Sirius (Q-34), sem ferramentas de IA sobre eles (RN-LGP-009). As exportações das telas do Sirius podem não trazer vínculos encerrados, participações e e-mails antigos (10 §11).
2. A importação liga cada coluna do arquivo ao modelo e salva esse mapeamento para as próximas cargas (08 §3, passo 2). Dentro do modelo, problemas nas células entram sinalizados (seção 3).
3. A Revisão, filtrada por tipo de problema, mostra o que precisa de atenção. Todo registro importado começa como "Nunca verificado", que é Crítico (RN-ATU-004); por isso o filtro (10 §10).
4. Duplicados: o sistema detecta e avisa (RN-DUP-002); uma pessoa decide e mescla (RN-DUP-004). Nada é mesclado nem excluído automaticamente.
5. Correções em massa: exportar, corrigir na planilha e reimportar com "Sobrescrever campos informados" (08 §3). As ações em lote planejadas são só arquivar, exportar e adicionar a uma edição ou comunidade (15 §6.2 e §6.7).
6. Exportação de limpeza (proposta): cada linha com o código do Canis, o ID do Sirius e a situação (sem mudança, editada, mesclada, arquivada), mais a lista de mesclas, de qual registro para qual.

### O que o Canis não resolve

| Tema | Problema | Caminho |
|---|---|---|
| Volta para o Sirius | O Sirius não importa arquivos (SIR-166); a volta depende de um script do desenvolvedor do Sirius | O script atualiza só os campos que o Canis guarda. O Canis não tem CPF nem RG (RN-LGP-003) e guarda um tipo de relacionamento onde o Sirius tem vários (L-04) |
| Mesclas no Sirius | Mesclar exige levar os vínculos do registro eliminado para o que fica. O EVE só envia participações quando o vínculo e o evento existem no Sirius (SIR-116), e o usuário do Portal é ligado pelo e-mail (SIR-082). Confiança média de que mesclas e trocas de e-mail quebram essas ligações | Testar com o desenvolvedor antes de aplicar mesclas |
| Edições no Sirius durante a limpeza | Aplicar o arquivo limpo sobrescreve o que mudou no Sirius depois da extração | Limpar por lotes, com cada lote congelado no Sirius, ou o script pula registros atualizados no Sirius depois da extração (a data original fica guardada, 10 §5) |
| Dados reais | Uma cópia temporária continua sendo tratamento de dados pessoais | Base de segurança da seção 7 e itens do Lote 9 antes da primeira carga real (RN-LGP-009, RN-LGP-010). No fim, excluir o banco, sabendo que os backups duram até expirar |

Para uma limpeza única feita por uma pessoa, o OpenRefine (gratuito, roda no próprio computador, então os dados não saem dele) agrupa valores parecidos e faz edições em massa, mas trabalha uma tabela por vez e não conhece as regras do Canis. Para uma equipe limpando tabelas relacionadas por semanas, o Canis atende melhor. Confiança média.

### Pendências de D-55, decididas em 13/10/2026

| Pendência | Decisão | Consequência |
|---|---|---|
| Duplicados exatos (mesmo e-mail ou identificação) vindos de importação | Opção A: continuam bloqueados. RN-DUP-001 não muda | A segunda cópia vai para o arquivo de erros e é resolvida na planilha antes da reimportação. Dentro da base seguem o aviso por semelhança (RN-DUP-002) e a mescla manual (RN-DUP-004). Confiança média: se a limpeza real mostrar muitos duplicados exatos no mesmo arquivo, a opção B volta à mesa |
| Dados reais do Sirius no MVP | Não. Só dados fictícios (15, Anexo A) | A seção 7 e o Lote 9 continuam no caminho do R1, antes da primeira carga real (RN-LGP-009, RN-LGP-010). A hospedagem de F1 não muda, e a homologação com cópia anonimizada (D-48) existe só no R1 |
| Ordem das fatias | Manter a seção 2 | Importação e mescla gravam em empresas, pessoas e vínculos, então F5 depende do modelo de F3 e F4. Começar pela limpeza antecipava a demonstração e custava retrabalho |

## 14. Recomeço a partir do protótipo (D-57)

**DECIDIDO em 14/10/2026 (D-57).** A primeira construção foi descartada.

### Onde está cada coisa

| Pasta | O que é |
|---|---|
| `design/` | Protótipo do Claude Design: base de telas, fluxos, funcionalidades e visual. Abrir `Canis.html` no navegador |
| `docs/` | Fonte de verdade para o que o protótipo não mostra |

### Como portar

O protótipo usa React sem JSX nos módulos `canis-core.js`, `canis-lists.js`, `canis-records.js`, `canis-forms.js`, `canis-dialogs.js` e `canis-app.js`, com os dados fictícios em `canis-data.js` e o estado guardado no navegador. A marcação e os tokens de cor e espaço estão em `Canis.dc.html`, no formato do Claude Design (`sc-if` e `sc-for`, interpretados por `support.js`).

1. Estrutura do app (D-45, 09 §3) com os tokens do protótipo e as cores da marca da organizadora (05 §9).
2. Porte de cada tela para componentes em TypeScript, com a mesma marcação, estilos, textos e comportamento, primeiro com os dados fictícios do protótipo.
3. Comparação lado a lado com o protótipo e aprovação do dono do produto antes da tela seguinte.
4. Troca dos dados fictícios pelos serviços e pelo banco, com permissão verificada no servidor (RN-ACE-001) e auditoria (D-44).
5. Troca do "Ver como" por login e papéis reais (06).
6. Melhorias, inclusive a busca avançada (D-56), só depois, a partir da lista aprovada.
