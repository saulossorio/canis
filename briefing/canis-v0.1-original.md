# Canis

Especificação do projeto para o desenvolvimento da nova versão do sistema de banco de dados de uma empresa de eventos.

Canis é a nova denominação da próxima geração do Sirius. Esta versão substitui a linha anterior e preserva a finalidade operacionsal do sistema, mas redefine arquitetura, regras de negócio, modelagem de dados e experiência de uso.

## Resumo executivo
- Canis é a base operacional para gestão de empresas, pessoas, eventos, comunidades e relacionamentos de negócio da organização.
- O sistema centraliza o cadastro de pessoas e empresas, mantendo uma regra clara de fonte de verdade: o registro de pessoa é a referência principal, enquanto a empresa e os relacionamentos são mantidos como entidades associadas.
- A plataforma deve garantir consistência cadastral, histórico confiável, gestão de status e arquivamento, além de uma experiência de uso clara para busca, filtros, validação e manutenção de dados em operação diária.
- Os principais requisitos funcionais incluem vínculo por empresa, categoria obrigatória, histórico anual de faturamento e investimento em TI, controle de atualização de registros e alertas visuais para dados desatualizados.

## Objetivo e escopo do sistema
- Canis é o banco de dados operacional principal de uma empresa de organização de eventos, responsável por gerenciar leads, registros de empresas, relacionamentos com patrocinadores, participantes de eventos e registros de atividades relacionadas.
- O sistema gerencia registros em nível de empresa e em nível de pessoa, com forte foco em rastreamento de relacionamentos, participação em eventos, patrocínio e qualidade dos dados.
- O registro de funcionários/participantes é a fonte autoritativa dos dados de pessoa; os registros de empresa referenciam esses dados por meio de relacionamentos em vez de duplicá-los.
- O sistema deve suportar tanto operações ativas quanto fluxos de revisão para registros obsoletos, sem vínculo ou arquivados.

## Estrutura e campos

### Empresa
- Nome da empresa (por exemplo, Razão Social)
- Tipo de identificação da empresa (por exemplo, CNPJ, NIT)
- Identificação da empresa
- País
- Categoria da empresa: classificação obrigatória por dropdown usada para segmentar empresas por setor ou vertical de negócio. As opções obrigatórias devem incluir: Agricultura, Automotivo, Químicos, Construção, Educação, Energia, Entretenimento, Finanças, Alimentos e Bebidas, Moda, Saúde, Hospitalidade, Logística, Manufatura, Mídia, Outros, Setor Público, Imóveis, Varejo, Serviços, Esportes, Tecnologia, Telecomunicações, Viagens.
- Nome ou categoria do relacionamento (por exemplo, patrocinador, participante do evento); múltiplos valores podem ser permitidos
- Descrição
- Investimento em TI por ano: histórico anual do valor investido em tecnologia por ano, em formato de registros separados por período; cada ano deve manter seu valor específico e não deve ser substituído por um único valor atual.
- Faturamento por ano: histórico anual do faturamento da empresa por ano, em formato de registros separados por período; cada ano deve manter seu valor específico para permitir análise histórica precisa.
- Número de funcionários
- Lista de funcionários: derivada do registro de funcionários e sincronizada automaticamente; funcionários não podem ser criados apenas dentro do registro da empresa sem também existirem no registro de funcionários
- Link do perfil do LinkedIn
- Endereço
- Telefone
- Observações
- Status (ativo/inativo)
- Metadados de criação e atualização (opcionais, mas recomendados para auditoria e rastreio)

### Pessoa / Funcionário
- Nome e sobrenome
- Empresa e relacionamento(s) com a empresa, vinculados ao registro de empresas; se a empresa não estiver disponível, ela deve ser criada antes ou durante o processo de cadastro do funcionário sem forçar o usuário a sair do formulário
- Cargo / função na empresa
- Gênero
- Idioma
- Status (ativo, inativo, arquivado)
- Alcance nacional ou internacional
- Classificação de tipo e nível ou importância (por exemplo, CMO - Nível 1, CEO - Nível 1, CIO - Nível 2). Tipo e nível devem ser armazenados em campos separados.
- E-mail corporativo
- Link do perfil do LinkedIn
- Telefone
- Observações
- Credenciais de login: o e-mail corporativo é usado como principal identificador de login; uma senha padrão deve ser gerada automaticamente com base no padrão de idioma configurado
- Eventos em que participou
- Prêmios recebidos

### Regras de relacionamento
- Um funcionário pertence a apenas uma empresa.
- O modelo de relacionamento é de um para muitos da empresa para o funcionário.
- O registro de funcionários é a fonte autoritativa dos dados do funcionário; o registro da empresa reflete o relacionamento em vez de armazenar uma lista separada de funcionários como dado independente.
- Empresas e funcionários sem vínculo permanecem visíveis, mas são marcados com um estado de aviso claro.
- Funcionários podem ser criados antes de serem vinculados a uma empresa, mas devem receber aviso se não tiverem empresa vinculada.
- Criar uma nova empresa não exige criar um registro de funcionário no mesmo momento.
- Registros de funcionários da empresa não podem ser criados de forma independente do registro de funcionários; devem ser criados como registros de funcionários e depois vinculados à empresa.
- A data da última atualização deve ser registrada e exibida de forma consistente para toda pessoa e empresa sempre que o registro for alterado.
- O sistema deve indicar visualmente quando o registro está desatualizado: amarelo para 2 anos ou mais e vermelho para mais de 4 anos.

## Design
- Experiência moderna de nível corporativo inspirada em ferramentas como Notion e ClickUp.
- Paleta de cores corporativas minimalista.
- Elementos acionáveis devem ser claramente visíveis e consistentes em tamanho e cor.
- Transições suaves, mas não lentas, de entrada/saída.
- Acessibilidade é obrigatória, incluindo contraste compatível com WCAG, ajuste de tamanho da fonte ou opções de escala predefinidas e outros requisitos básicos de acessibilidade sem sobrecarregar a interface.
- Modo claro e modo escuro.
- Abas diferentes devem exibir grupos estruturados de dados, como Dashboard/Gráficos, Pessoas, Empresas, Comunidades e Eventos. Os nomes podem evoluir em futuras iterações.
- Quando ocorrer um erro, a interface deve exibir uma mensagem clara explicando o problema.
- Quando for viável sem comprometer o layout, a largura dos campos deve corresponder ao tamanho do conteúdo. Por exemplo, um campo com uma palavra não deve ocupar uma linha inteira.
- Na visualização em tabela, os controles de filtro devem aparecer na parte superior da tabela e abrir um painel de filtro dedicado quando selecionados.
- Na visualização em tabela, colunas e linhas devem suportar controles de ocultar/mostrar.
- Estados vazios devem indicar claramente quando uma empresa não possui funcionários ou quando um funcionário não está vinculado a nenhuma empresa.
- Estados de validação devem destacar campos obrigatórios antes do envio sem poluir o formulário.
- Linhas de tabela devem suportar ações rápidas como editar, visualizar, copiar e vincular/desvincular sem sair da lista principal sempre que possível.

## Regras gerais
- O acesso deve ser hierárquico, com acesso global de administrador/criador reservado para administradores do sistema ou criadores designados que gerenciam todas as permissões e controles de acesso. Outros perfis podem ter permissões limitadas de visualização/edição com base na configuração de acesso definida pelo administrador.
- Nomes completos devem estar completos; um nome com uma única palavra não deve ser permitido.
- E-mails corporativos são obrigatórios. Domínios de e-mail pessoal como Gmail, Outlook ou Hotmail não devem ser permitidos.
- Campos obrigatórios da pessoa/funcionário: nome, gênero, cargo e e-mail corporativo.
- Campos obrigatórios da empresa: nome da empresa, ID da empresa, país, categoria da empresa e relacionamento/categoria (por exemplo, patrocinador, participante do evento).
- A categoria da empresa deve ser um campo de dropdown controlado com as opções pré-definidas: Agricultura, Automotivo, Químicos, Construção, Educação, Energia, Entretenimento, Finanças, Alimentos e Bebidas, Moda, Saúde, Hospitalidade, Logística, Manufatura, Mídia, Outros, Setor Público, Imóveis, Varejo, Serviços, Esportes, Tecnologia, Telecomunicações, Viagens.
- Campos obrigatórios devem ser visíveis e fáceis de identificar antes do usuário clicar em Salvar, mesmo antes da implementação da lógica de validação.
- A funcionalidade de exportação deve estar disponível para visualizações em tabela em formatos CSV, XLSX, PDF e Markdown.
- Ao exportar um arquivo ou relatório, o usuário deve poder escolher entre uma visualização filtrada e a tabela completa não filtrada.
- Quando uma empresa não tem funcionários, ou quando um funcionário não está vinculado a uma empresa, o sistema deve sinalizar claramente o registro usando um padrão visual de aviso, como destaque em vermelho.
- Todos os registros de pessoa e empresa devem exibir a data da última atualização realizada no item, em um local sempre visível no cabeçalho do registro ou na linha da lista.
- Sempre que qualquer campo de uma pessoa ou empresa for atualizado, o sistema deve registrar automaticamente a nova data de última atualização e atualizar a visualização do registro.
- Se a última atualização tiver ocorrido há 2 anos ou mais, o registro deve ser destacado com uma indicação visual de atenção em amarelo.
- Se a última atualização tiver ocorrido há mais de 4 anos, o registro deve ser destacado com uma indicação visual de alerta mais forte em vermelho.
- O campo de observações deve estar disponível tanto para pessoas/funcionários quanto para empresas, sendo um campo livre para comentários internos, contexto do relacionamento, notas operacionais e histórico relevante.
- Entradas duplicadas de tipo e importância de funcionário (por exemplo, CMO - Nível 1) não devem ser permitidas.
- A detecção de duplicidade deve bloquear a ação de salvar quando um identificador único for repetido, como e-mail ou ID da empresa.
- Para importação em lote, o sistema deve aceitar arquivos na mesma estrutura e layout de colunas dos formatos de exportação, ignorar linhas duplicadas automaticamente e exibir um resumo indicando o número de importações bem-sucedidas, falhas e erros específicos de validação ou duplicidade para cada linha rejeitada.
- Se um registro de funcionário tiver mais de dois anos, o sistema deve indicar que os dados podem estar desatualizados.
- Como o e-mail é sempre obrigatório e a senha é consistente entre idiomas, as credenciais de login devem ser geradas automaticamente quando o usuário confirmar a ação, eliminando a necessidade de inserir os dados de login manualmente.
- O sistema deve detectar duplicatas automaticamente, incluindo e-mails duplicados, IDs de empresas e quaisquer outros pontos de dados únicos que provavelmente não sejam repetidos intencionalmente.
- Os valores de status devem incluir Ativo, Inativo e Arquivado.
- Registros arquivados devem ser excluídos das visualizações principais ativas e movidos para uma área de arquivo compacta, semelhante a uma lixeira, para revisão. Este arquivo não deve aparecer como uma aba principal ao lado de Empresas, Funcionários e módulos semelhantes; deve ser uma área discreta e menor.
- A partir do arquivo, os usuários devem poder revisar registros arquivados, reativá-los ou excluí-los permanentemente do banco de dados.
- O investimento em TI e o faturamento da empresa devem ser registrados como histórico anual, com um valor por ano e um período/ano explícito, mantendo todos os registros passados para análise histórica e comparação temporal.
- O sistema deve permitir adicionar, visualizar e editar múltiplos valores anuais de investimento em TI e faturamento, sem perder o histórico anterior.
- Cada valor anual de investimento e faturamento deve manter referência ao ano correspondente e deve poder ser consultado individualmente no contexto temporal correto.

---

# Estrutura recomendada para continuidade da redação

## 1. Visão geral do produto
- Objetivo do sistema: Canis é o banco de dados operacional principal para gerenciar leads, registros de empresas, relacionamentos com patrocinadores, participação em eventos e registros de atividades relacionados para uma empresa de organização de eventos.
- Contexto de negócio: a plataforma suporta dados operacionais em nível de empresa e de pessoa, incluindo rastreio de relacionamentos, patrocínio, registros de eventos e fluxos de qualidade de dados em estados ativos e arquivados.
- Usuários principais: administradores, gestores de empresa, usuários operacionais padrão, visualizadores e usuários atribuídos a grupos específicos de permissão para Pessoas, Empresas e Eventos.
- Objetivos principais: unificar dados de empresas e funcionários em um registro coeso, aplicar regras de fonte de verdade, melhorar a velocidade do fluxo de trabalho, suportar o rastreio de participação em eventos e oferecer uma UX operacional limpa para a gestão diária de dados.
- Fora do escopo: o sistema não foi desenhado para substituir um RH completo, ERP ou CRM geral; ele foca na gestão de empresas e funcionários baseada em relacionamento para operações de eventos e fluxos orientados por patrocínio.

## 2. Usuários e permissões
### Perfis de usuário
- Administrador: acesso completo a todos os módulos, gestão de permissões e configuração do sistema.
- Usuário padrão: usuário operacional com acesso para criar, visualizar, editar e gerenciar registros nos módulos atribuídos ao perfil, inclusive permissões de exportação quando autorizadas.
- Visualizador: acesso apenas de leitura aos módulos e registros atribuídos, sem capacidade de criar, editar, arquivar ou exportar.
- Perfil personalizado: um conceito mínimo de perfil customizado pode ser incluído se viável na versão inicial, mas o modelo padrão permanece com perfis fixos; isso deve ser tratado como um aprimoramento de baixa complexidade e não como dependência central.

### Permissões
- Modelo padrão: a versão inicial usa perfis fixos como base do sistema. Um conceito mínimo de perfil customizado pode ser adicionado apenas se viável sem introduzir complexidade ou risco.
- Acesso a Empresas e Pessoas é controlado de forma independente. Um usuário pode ter permissão para visualizar ou editar Empresas sem ter a mesma permissão para Pessoas, e vice-versa.
- Visualizar: configurável por módulo e por perfil.
- Criar: configurável por módulo e por perfil.
- Editar: configurável por módulo e por perfil.
- Arquivar: restrito a perfis autorizados ou aprovação do administrador.
- Restaurar: restrito a perfis autorizados ou aprovação do administrador.
- Excluir permanentemente: por padrão, apenas administrador.
- Importar: configurável por perfil, com aprovação do administrador para cargas sensíveis de dados.
- Exportar: usuários padrão podem exportar dados se permitidos pelo perfil atribuído; visualizadores podem ter acesso apenas de leitura e não podem exportar.
- A atribuição de perfis deve ser hierárquica e auditável, com administração global reservada para administradores do sistema ou criadores designados.

## 3. Fonte de verdade e propriedade dos dados
### Registros principais
- O registro de funcionários é a fonte autoritativa dos dados de funcionário.
- O registro de empresas é a fonte autoritativa dos dados de empresa.
- Registros de participação em eventos e afiliação são contextuais e derivados do modelo de relacionamento entre pessoa e empresa.
- O registro de funcionários/participantes é a fonte autoritativa dos dados de pessoa; os registros de empresa referenciam esses dados por meio de relacionamentos em vez de duplicá-los.
- Na versão 1, todo o conteúdo do banco de dados é tratado como dado de lead gerenciado por meio das estruturas principais: Empresas, Pessoas e Eventos.

### Dados derivados
- Listas de funcionários nas visualizações de empresa: derivadas automaticamente do registro de funcionários e sincronizadas com os registros de afiliação da empresa.
- Associações de empresa nas visualizações de pessoa: exibidas como dados de relacionamento contextual e não armazenadas como cópias duplicadas do registro.
- Registros sem vínculo: permanecem visíveis e marcados com um estado de aviso quando o relacionamento estiver ausente ou incompleto.
- Registros arquivados: removidos dos fluxos ativos, mas mantidos em uma área de revisão para restauração, validação ou exclusão permanente.

## 4. Modelo de domínio
### Empresa
- ID: identificador interno único.
- Nome jurídico: nome completo da empresa registrada.
- Nome fantasia: nome comercial comum, se houver.
- Tipo de identificação da empresa: por exemplo, CNPJ, NIT ou outro tipo de identificador legal.
- ID da empresa: valor real da identificação.
- País: país de operação ou sede principal da empresa.
- Relacionamento/categoria: por exemplo, patrocinador, participante do evento, parceiro; múltiplos valores podem ser permitidos.
- Descrição: resumo opcional do negócio.
- Investimento em TI por ano: histórico anual do investimento em tecnologia, mantido como registros separados por ano.
- Faturamento por ano: histórico anual do faturamento da empresa, mantido como registros separados por ano.
- Endereço: informações de endereço da empresa.
- Site: site ou perfil público da empresa.
- Status: ativo, inativo ou arquivado.
- Criado em: data de criação.
- Atualizado em: última data de modificação.
- Número de funcionários: derivado ou rastreado manualmente, dependendo do desenho do fluxo de trabalho.
- Lista de funcionários: derivada do registro de funcionários e sincronizada automaticamente.
- Link do LinkedIn: opcional, mas útil para registros de relacionamento.
- Telefone: telefone comercial.
- Observações: campo livre para informações internas e contextuais relevantes.

### Pessoa / Funcionário
- ID: identificador interno único.
- Nome: nome próprio.
- Sobrenome: sobrenome ou família.
- Gênero: campo obrigatório para registros de pessoa.
- Idioma: idioma preferido de comunicação do usuário ou da pessoa.
- E-mail corporativo: e-mail comercial obrigatório; domínios pessoais não são permitidos.
- Cargo: função ou papel dentro da empresa.
- Afiliação à empresa: relacionamento da pessoa com a empresa vinculado ao registro da empresa.
- Estado de afiliação da empresa: valor explícito que permite escolher uma empresa existente, um estado intencional “Sem empresa” ou um estado sem vínculo que exija revisão.
- Classificação de cargo: tipo e nível, armazenados em campos separados, como CMO - Nível 1 ou CIO - Nível 2.
- Status: ativo, inativo ou arquivado.
- Criado em: data de criação.
- Atualizado em: última data de modificação.
- Link do LinkedIn: opcional.
- Telefone: telefone comercial ou principal.
- Eventos em que participou: um ou muitos registros de evento formalmente vinculados à pessoa; cada evento deve existir no banco de dados de eventos e ser vinculado por registro, não por texto livre.
- Comunidades: uma ou muitas comunidades formalmente vinculadas à pessoa; cada comunidade deve existir no banco de dados de comunidades e ser vinculada por registro, não por texto livre.
- Prêmios recebidos: lista de reconhecimentos ou honrarias relacionadas.
- Credenciais de login: o e-mail corporativo é o identificador principal de login; a senha é gerada automaticamente conforme as regras de idioma configuradas.

### Registros de relacionamento
- Vínculo empresa-pessoa: registro que conecta uma pessoa a uma empresa em um contexto específico de relacionamento.
- Registro de participação em evento: registro formal que conecta uma pessoa a um evento.
- Registro de associação à comunidade: registro formal que conecta uma pessoa a uma comunidade.
- Relacionamento de patrocínio: classificação de patrocínio e relacionamento comercial associado.
- Histórico de papel: registro de mudanças de cargo ao longo do tempo, se necessário para auditoria e análise.

## 5. Regras de relacionamento
- Um funcionário pertence a apenas um relacionamento ativo com uma empresa por vez.
- Uma empresa pode ter muitos funcionários.
- Registros de funcionários não são duplicados dentro dos registros da empresa.
- Registros sem vínculo permanecem visíveis e marcados.
- Funcionários podem existir antes de terem uma empresa atribuída, mas o sistema deve oferecer uma opção clara de “Sem empresa” antes do vínculo.
- A pessoa deve ser vinculada a uma empresa existente somente quando o usuário selecionar explicitamente a opção Empresa; caso contrário, o usuário pode escolher “Sem empresa” para manter o registro intencionalmente sem vínculo.
- O estado “Sem empresa” é válido e intencional, mas não é o padrão; o sistema não deve salvar automaticamente a pessoa como sem vínculo quando uma empresa foi selecionada por engano.
- A criação de empresa não exige a criação de funcionário.
- Registros arquivados são excluídos dos fluxos ativos.
- O modelo de relacionamento segue a estrutura de um para muitos da empresa para o funcionário.
- Funcionários não podem ser criados apenas dentro do registro da empresa sem também existirem no registro de funcionários.
- Registros de funcionários da empresa não podem ser criados de forma independente do registro de funcionários; devem ser criados como registros de funcionários e depois vinculados à empresa.
- A associação histórica à empresa é mantida para o funcionário, de modo que registros anteriores da empresa sejam armazenados no histórico de relacionamento mesmo quando apenas uma empresa ativa é permitida ao mesmo tempo.
- Se a empresa não estiver disponível, ela deve ser criada antes ou durante o processo de cadastro do funcionário sem forçar o usuário a sair do formulário.

## 6. Status e ciclo de vida
### Definições de status
- Ativo: o registro está em uso operacional normal.
- Inativo: o registro existe, mas não está ativo no fluxo principal.
- Arquivado: o registro é movido para fora da visualização principal ativa e entra em uma área de revisão, sendo excluído dos fluxos operacionais padrão.

### Comportamento do arquivo
- O arquivo deve ser uma área compacta e discreta de revisão, não uma aba principal.
- Registros arquivados devem poder ser revisados antes da exclusão final.
- Restauração ou exclusão permanente deve ser controlada por administradores.
- Registros arquivados não devem ser tratados como registros ativos em dashboards, buscas ou visualizações padrão de gestão.
- Usuários podem revisar dados arquivados, reativá-los ou removê-los permanentemente quando autorizados.

## 7. Requisitos funcionais
### Gestão de empresas
- Criar: usuários com acesso de criação podem adicionar um registro de empresa e os campos obrigatórios devem estar visíveis antes do salvamento.
- Visualizar: usuários com acesso de visualização podem inspecionar perfis de empresa e resumos de relacionamento.
- Editar: usuários autorizados podem atualizar campos da empresa, status, categorias de relacionamento e metadados relacionados.
- Arquivar: usuários autorizados podem arquivar empresas que estão inativas ou não devem mais aparecer em visualizações ativas.
- Pesquisar e filtrar: usuários podem buscar por nome, ID, status, categoria e dados de funcionários vinculados.

### Gestão de funcionários
- Criar: usuários com acesso de criação podem adicionar registros de funcionário/pessoa e vinculá-los a uma empresa quando disponível.
- Visualizar: usuários podem inspecionar perfis de funcionários, metadados, status, afiliação, presença e prêmios.
- Editar: usuários autorizados podem editar dados demográficos, corporativos e de relacionamento conforme permissão.
- Arquivar: usuários autorizados podem arquivar registros de funcionários quando estiverem inativos ou obsoletos.
- Pesquisar e filtrar: usuários podem buscar por nome, e-mail, cargo, empresa, status e classificação.

### Gestão de relacionamentos
- Vincular funcionário à empresa: usuários podem conectar pessoas a empresas por meio de fluxos validados.
- Remover ou reatribuir vínculo da empresa: usuários podem desvincular ou alterar afiliações quando as regras permitirem.
- Visualizar pessoas sem empresa: o sistema deve expor pessoas sem vínculo com um estado de aviso.
- Visualizar empresas sem funcionários: o sistema deve expor empresas sem funcionários vinculados com um padrão claro de aviso.

### Gestão de eventos e participação
- Adicionar participante ao evento: usuários podem atribuir uma pessoa ou empresa a um registro de evento.
- Adicionar executivo patrocinador: usuários podem classificar representantes de patrocinadores ou executivos de empresa para rastreio de patrocínio.
- Rastrear presença: usuários podem rastrear status de participação e presença em eventos.
- Rastrear prêmios: usuários podem rastrear prêmios ou reconhecimentos relevantes conectados a participantes ou organizações.
- Rastrear palestrantes e convidados: a participação em evento pode incluir palestrantes, convidados e outros papéis específicos do evento.
- Registros de participação exigem data, nome do evento, local, participantes, comunidades às quais pertencem, pessoas vinculadas e empresas vinculadas como campos de contexto obrigatórios além do vínculo entre pessoa e empresa.
- Uma pessoa pode estar vinculada a múltiplos eventos e múltiplas comunidades; cada associação deve ser um vínculo formal a um registro real da base de dados do evento ou da comunidade, não um dado em texto livre.
- Na versão 1, a plataforma inclui módulos de Eventos e Comunidades como áreas operacionais centrais.
- Entradas para eventos e comunidades devem corresponder aos dados já existentes no catálogo de eventos e comunidades do sistema.
- Relacionamentos pessoa-empresa podem informar a visibilidade contextual, mas o sistema não introduz um fluxo separado de qualificação de lead nem um modelo de tags de lead.

## 8. Validação e regras de negócio
### Campos obrigatórios
- Campos obrigatórios de pessoa/funcionário: nome completo, cargo, e-mail corporativo e afiliação da empresa (vinculada a uma empresa existente ou marcada explicitamente como “Sem empresa”).
- Campos obrigatórios da empresa: nome da empresa, ID da empresa, relacionamento/categoria e descrição.
- Campos obrigatórios devem ser visíveis e fáceis de identificar antes do usuário clicar em Salvar, mesmo antes da lógica de validação ser implementada.
- Nomes completos devem ser completos; um nome com uma única palavra não deve ser permitido.
- Se o usuário escolher uma afiliação à empresa, o sistema deve exigir uma empresa válida; se o usuário escolher “Sem empresa”, isso deve ser uma ação explícita e não um estado padrão de fallback.

### Regras de nome
- Nomes completos devem estar completos.
- Nomes de uma única palavra devem ser rejeitados ou sinalizados.
- O sistema deve validar a entrada antes da ação de salvar para reduzir a baixa qualidade dos dados.

### Regras de e-mail
- E-mails corporativos são obrigatórios.
- Domínios de e-mail pessoal, como Gmail, Outlook ou Hotmail, não devem ser permitidos.

## Regras finais de negócio
- Cada pessoa pode ter apenas uma empresa ativa vinculada ao mesmo tempo.
- O histórico de empresas anteriores deve ser preservado como registro de relacionamento.
- A categoria da empresa é um campo obrigatório e controlado por dropdown.
- O sistema deve apresentar aviso quando a relação da pessoa não coincidir com a empresa vinculada.
- A pessoa pode estar associada a múltiplas comunidades e múltiplos eventos por meio de vínculos formais no banco de dados.
- Arquivo é uma área de revisão compacta, separada da navegação principal.
- A busca e os filtros devem ser sempre claros para o usuário, facilmente visíveis e fáceis de desmarcar.
- A documentação oficial do produto deve ser mantida em português, com terminologia técnica em inglês apenas quando necessária para implementação ou convenções de desenvolvimento.

## Questões em aberto
- Nenhuma no momento.

---

## Estrutura recomendada para continuidade da redação

### 1. Visão geral do produto
- Objetivo do sistema: Sirius v2 é o banco de dados operacional principal para gerenciar leads, registros de empresas, relacionamentos com patrocinadores, participação em eventos e registros de atividades relacionados.
- Contexto de negócio: a plataforma suporta dados operacionais de empresas e pessoas, rastreio de relacionamentos, patrocínio, registros de eventos e qualidade dos dados em estados ativos e arquivados.
- Usuários principais: administradores, gestores de empresas, usuários operacionais, visualizadores e usuários com permissões específicas para Pessoas, Empresas e Eventos.
- Objetivos centrais: unificar dados de empresas e funcionários, reforçar regras de fonte de verdade, acelerar processos, rastrear participação em eventos e proporcionar uma UX operacional clara e eficiente.
- Fora do escopo: o sistema não substitui RH, ERP ou CRM geral; ele se concentra em gestão de relacionamento de empresas e pessoas para operações de eventos e patrocínios.

### 2. Usuários e permissões
#### Perfis de usuário
- Administrador: acesso total a todos os módulos, gestão de permissões e configuração do sistema.
- Usuário padrão: acesso para criar, visualizar, editar e gerenciar registros nos módulos atribuídos.
- Visualizador: leitura apenas.
- Perfil customizado: opcional e de baixa prioridade.

#### Permissões
- Visualizar, criar, editar, arquivar, restaurar, importar, exportar e deletar permanentemente devem ser configurados por módulo e por perfil.
- O controle de acesso deve ser auditável e hierárquico.
- A administração global fica restrita ao administrador do sistema.

### 3. Fonte de verdade e propriedade dos dados
#### Registros principais
- Registro de pessoa/funcionário é a fonte de verdade para dados pessoais.
- Registro de empresa é a fonte de verdade para dados corporativos.
- Registros de eventos e comunidades são entidades independentes vinculadas por relacionamento.

#### Dados derivados
- Listas de funcionários e afiliados devem ser derivadas automaticamente.
- Registros sem vínculo devem permanecer visíveis e sinalizados.
- Registros arquivados devem sair dos fluxos ativos e entrar em revisão.

### 4. Modelo de domínio
#### Empresa
- ID interno
- Nome jurídico
- Nome fantasia
- Tipo e valor de identificação
- Categoria da empresa
- Relacionamentos
- Descrição
- Endereço
- Site
- Status
- Dados de criação e atualização
- Número de funcionários
- Lista de funcionários
- Perfil do LinkedIn
- Telefone

#### Pessoa / Funcionário
- ID interno
- Nome e sobrenome
- Gênero
- Idioma
- E-mail corporativo
- Cargo
- Afiliação à empresa
- Classificação por tipo e nível
- Status
- Data de criação/atualização
- LinkedIn
- Telefone
- Eventos vinculados
- Comunidades vinculadas
- Prêmios

#### Registros de relacionamento
- Vínculo empresa-pessoa
- Participação em evento
- Associação à comunidade
- Relacionamento de patrocínio
- Histórico de cargos

### 5. Regras de relacionamento
- Uma pessoa pode ter apenas uma empresa ativa vinculada.
- A empresa pode ter vários funcionários.
- Registros de funcionários não ficam duplicados dentro da própria empresa.
- Registros sem vínculo devem receber aviso.
- O histórico de empresas anteriores deve ser preservado.
- A pessoa pode ter múltiplos eventos e múltiplas comunidades vinculadas por registro.

### 6. Status e ciclo de vida
#### Definições
- Ativo
- Inativo
- Arquivado

#### Arquivamento
- Arquivo é uma área discreta de revisão.
- Registros arquivados não aparecem nas visualizações ativas.
- Reativação e exclusão permanente devem ser controladas.

### 7. Requisitos funcionais
#### Gestão de empresas
- Criar, visualizar, editar, arquivar e buscar.

#### Gestão de pessoas
- Criar, visualizar, editar, arquivar e buscar.

#### Gestão de relacionamentos
- Vincular, remover e reatribuir afiliações.

#### Gestão de eventos e comunidades
- Adicionar participantes, patrocinadores, palestrantes e convidados.
- Vínculos devem ser feitos por registro real e não por texto livre.

### 8. Validação e regras de negócio
- Campos obrigatórios devem estar visíveis antes do salvamento.
- Nome completo obrigatório.
- E-mail corporativo obrigatório.
- Domínios pessoais não são permitidos.
- Categoria da empresa obrigatória.
- Aviso obrigatório quando a relação da pessoa não bater com a empresa vinculada.

### Regras finais
- A documentação oficial do produto é em português.
- A busca e os filtros devem ser simples, claros e fáceis de desmarcar.
- O documento deve ser usado como fonte de verdade para regras de negócio e UX.

## Conclusão
- A especificação foi alinhada e consolidada.
- Não há pendências de negócio no momento.
- O próximo passo, se desejado, é a tradução final do documento para uma versão de entrega formal para o produto e desenvolvimento.
- The email address is the primary unique identifier for duplicate detection.
- Login credentials should use the corporate email as the login identifier and auto-generate a password based on the configured language pattern.

### Duplicate Detection
- Duplicate employee type and importance entries must not be allowed.
- Duplicate detection must block the save action when a unique identifier is repeated, such as a company ID, person ID or CPF, corporate email, and other unique identifiers if present.
- The system must detect duplicates automatically, including email duplicates, company IDs, person identifiers, and other non-intentional duplicate identifiers.
- Duplicate rows in batch import must be skipped automatically and reported in the summary output.

### Stale Data Rules
- If an employee record is more than two years old, the system should indicate that the data may be outdated.
- Records with missing company affiliation or stale relationship data must be highlighted clearly.
- Unlinked records remain visible but flagged for review.

### Error Messages
- When an error occurs, the interface must display a clear message explaining the issue.
- Validation messages must specifically identify the missing or invalid field and the reason for rejection.
- Import errors must identify which row failed and why.

## 9. User Workflows and UX Flows
### Create a Company
- Start: user opens the Companies module and clicks Create Company.
- Actions: fill required company fields, assign relationship/category, optionally add linked company metadata, and save.
- Validation: required fields and duplicate checks are validated before save.
- Success state: company record is created and becomes visible in the active company list.
- Error state: the user sees a clear validation message and must correct the invalid field before resubmission.

### Create an Employee
- Start: user opens the People module and clicks Create Employee.
- Actions: fill name, gender, title, corporate email, company link, and other required fields.
- Validation: required fields, duplicate detection, and email-domain validation are checked.
- Success state: employee record is stored, relationship is linked if available, and the record appears in the appropriate list.
- Error state: invalid or duplicated data triggers a field-specific error message and blocks submission.

### Link Employee to Company
- Start: user selects an employee and chooses Link to Company or updates the company affiliation field.
- Actions: choose the target company, validate the relationship, and save.
- Validation: ensure the employee is not linked to a conflicting company relationship and that the company exists.
- Success state: the relationship is saved and the employee is visible in the company’s generated list.
- Error state: missing company, duplicate relationship, or invalid state triggers a warning or block.

### Review Unlinked Records
- Start: user opens the warning or review section for unlinked people or companies.
- Actions: review missing affiliation, identify the cause, and link or archive as appropriate.
- Validation: record must be visually flagged and require a corrective action where necessary.
- Success state: issue is resolved and record leaves the warning list.
- Error state: unresolved records remain visible with warning indicators until corrected.

### Batch Import
- Start: user selects import from the table or module view and uploads a file.
- Actions: file is parsed, row-level validation is executed, duplicates are skipped, and the summary is generated.
- Validation: column mapping, required fields, and duplicate detection are checked.
- Success state: valid rows are imported and the importer reports counts of successful and failed rows.
- Error state: rejected rows are reported with specific validation or duplicate errors.

### Archive and Restore
- Start: user selects a record from the active list or archive review area.
- Actions: archive, restore, or permanently delete based on permissions.
- Validation: archive and delete actions require valid authorization and confirmation when necessary.
- Success state: record status updates and the item moves to the correct state.
- Error state: unauthorized actions are blocked with a permission message.

## 10. Search, Filters, and Views
### Search
- A search bar must be available in each primary module view, including Companies, People, Events, and Communities, so users can perform quick lookups directly from the list/table.
- Search must work across major entity types, including Companies, People, and Event records.
- Search should support free-text queries and contextual filters such as name, email, company, status, and category.
- Search results should update quickly using a clear interaction pattern, such as live filtering with a short debounce, and an empty query should restore the full list without confusion.
- Search should also support explicit blank or empty-value matching when relevant, such as records with no company, no event, no community, or other missing values that are intentionally tracked for review.

### Filters
- Filters should be available at the top of the table and open a dedicated filter panel when selected.
- Each module should have its own filter set aligned to its data model and operational workflow.
- Supported filters include status, relationship category, creation date range, company affiliation, file type, and other relevant operational criteria.
- Blank or empty values must be filterable as explicit values. Users must be able to filter for records with missing company affiliation, missing event participation, missing community membership, or empty field states when those states are relevant to the workflow.
- When a filter is applied, the active filter state must remain visible to the user, for example as chips, tags, or a clearly labeled summary, so it is obvious that filtering is active.s
- Each applied filter must include a clear remove or uncheck action so the user can easily disable or reset it without leaving the filter panel.
- A global clear-all action should be available when multiple filters are active.
- Filter behavior must be easy to understand and easy to undo, especially for blank-state checks and data-quality review workflows.

### Sorting
- Users should be able to sort by single or multiple fields in table views.
- Sorting must remain clear and predictable across repeating operational columns.

### Table View
- Table rows should support quick actions such as edit, view, copy, and link/unlink without leaving the main list view whenever possible.
- Columns and rows should support show/hide controls.
- Table view should support filtered export and full export.

### Detail View
- Each record should have a detail view with all relevant fields and relationship context.
- The detail view should clearly show company association, status, warnings, and activity history where relevant.

### Warning View
- Unlinked, stale, or invalid records must be visible in a warning-focused review surface.
- Warning state must be visually distinct and easy to interpret.

## 11. Import and Export
### Supported Formats
- CSV: for bulk table import and export.
- XLSX: for spreadsheet-based management and reconciliation.
- PDF: for report-oriented export.
- Markdown: for simple record or documentation export.
- In v1, supported export formats are CSV, XLSX, and PDF.

### Import Rules
- The system must accept files in the same structure and column layout as the export formats.
- Duplicate rows must be skipped automatically.
- Row-level validation errors must be reported clearly.
- Summary counts must be shown after processing.
- The importer must identify successful records, failed rows, and duplicate rows in a concise summary.

### Export Rules
- Filtered export should be available.
- Full-table export should be available.
- Export schema should match the import schema where applicable.
- Exported files must preserve key business metadata and status information.

## 12. Interface and Design
### Layout and Navigation
- The interface should follow a modern corporate UX style inspired by tools such as Notion and ClickUp.
- Different tabs should display structured data groups such as Dashboard/Charts, People, Companies, Communities, and Events.
- Navigation should remain minimal, clear, and action-oriented for operational users.

### Buttons and Actions
- Actionable elements must be clearly visible and consistent in size and color.
- Table rows should include quick actions such as edit, view, copy, and link/unlink when appropriate.
- Primary actions should be visible without cluttering the interface.

### Empty, Loading, and Error States
- Empty states must clearly indicate when a company has no employees or when an employee is not linked to any company.
- Loading states should be concise and informative.
- Error states must explain what happened and what the user should do next.

### Confirmation Dialogs
- Sensitive operations such as archive, delete, or restore should require confirmation when appropriate.
- Confirmation dialogs must explain the impact of the action.

### Light and Dark Mode
- The system must support light and dark mode.
- The UI should maintain contrast and readability in both modes.

## 13. Accessibility
- WCAG target level: accessible for standard corporate business use, with strong contrast, readable controls, and navigable keyboard flows.
- Keyboard navigation: all major actions must be achievable without a mouse.
- Focus states: controls must display clear focus indicators.
- Color contrast: color should not be the only method to communicate status or warning states.
- Screen reader labels: main actions and forms should include accessible labels and semantics.
- Font sizing: the interface should support adjustable font sizing or predefined scale options.
- Reduced motion support: animations should be subtle and support reduced motion preferences.
- Validation states should highlight required fields without cluttering the form.

## 14. Security and Data Governance
### Permissions
- Access must be hierarchical, with admin/creator access reserved for system administrators or designated creators.
- The system must support role-based access with module-level and action-level permissions.
- Import, export, archive, restore, and permanent delete should all be controlled by permission and approval rules.

### Audit Trail
- Creation and update metadata are recommended for auditing and tracking.
- The system should track who changed or archived a record when relevant.

### Privacy
- Corporate email and personal identifying data must be handled according to internal privacy and governance standards.
- User access must be limited to the data required for assigned responsibilities.

## 15. Non-Functional Requirements
### Performance
- The platform should support efficient day-to-day management of company and employee records without significant delay.
- Large table views and import processes should remain responsive and operationally usable.

### Responsiveness
- The system should be usable across desktop and tablet-class business devices.
- Interface layout should adapt cleanly without harming usability.

### Browser Support
- The product should support the current mainstream business browsers used by internal staff.
- Browser-specific issues should be minimized through standard implementation practices.

## 16. MVP Scope
### Must Have
- Company and employee record management
- Relationship linking between company and employee
- Duplicate detection and required-field validation
- Warning states for unlinked and stale records
- Basic archive and restore flow
- Batch import and export support
- User role and permission model
- Search, filters, and table-based management
- Main tabs focused on Companies, People, Events, and Communities as the primary operational database views.
- Optional person-level event and community metadata linked to the person record.

### Should Have
- Light/dark mode
- Event participation tracking
- Sponsor and lead relationship tracking
- Better UX polish for table actions and warnings
- Audit metadata and permission history

### Later
- More advanced analytics, dashboards, and relationship insights
- Broader event lifecycle workflows
- Deeper role segmentation and custom reporting
- Additional automation and workflow orchestration

## 17. Acceptance Criteria
### Company creation
- Given: a user with permission to create companies
- When: the user submits a valid company record
- Then: the record is saved, visible in the active company list, and validated against required fields and duplicates.

### Employee creation
- Given: a user with permission to create people records
- When: they submit a valid employee record with a corporate email
- Then: the record is saved and any required affiliation logic is applied without violating duplicate rules.

### Link employee to company
- Given: a valid employee and company exist
- When: the user links them through the relationship workflow
- Then: the relationship is saved, the employee appears in the company view, and the record remains consistent with the source-of-truth rules.

### Unlinked warning review
- Given: an employee or company without a valid relationship
- When: the record is viewed in the active list or review section
- Then: the system shows a warning pattern and the user can resolve or archive it.

### Batch import
- Given: a valid import file in the supported format
- When: the user uploads it
- Then: valid rows are imported, duplicates are skipped, and the summary clearly reports the count of successful and rejected rows.