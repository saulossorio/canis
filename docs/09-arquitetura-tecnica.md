# 09. Arquitetura técnica

## 1. Plataforma
**DECIDIDO (D-01, 25/09/2026):** aplicação web. Sem aplicativo desktop e sem PWA por enquanto.

## 2. Stack
**DECIDIDO em 13/10/2026 (D-45).**

| Opção | Composição | A favor | Contra |
|---|---|---|---|
| **A (recomendada)** | Next.js, TypeScript, PostgreSQL, Drizzle ORM, Better Auth, shadcn/ui, TanStack Table e Query, Zod | Controle total. Stack mais comum nos dados de treino das ferramentas de IA. Saída do Claude Design é web e se encaixa direto | Mais código de servidor e de operação que B |
| B | Supabase (Postgres gerenciado, autenticação, segurança por linha) com Next.js | Menos backend e menos operação | A matriz de papéis por módulo deixa as políticas de segurança por linha complexas. Acoplamento moderado ao fornecedor |
| C | Django com HTMX ou React | Excelente para cadastros com muitos dados. Autenticação e administração prontas | Difícil chegar à experiência estilo Notion sem um frontend separado |
| D | Low-code (Retool, Appsmith) | Primeiras telas muito rápidas | Teto de UX, custo por usuário, dificuldade para cumprir validações, auditoria e acessibilidade |

### Por que PostgreSQL em qualquer opção
Recursos nativos cobrem os requisitos de busca e unicidade sem um motor de busca separado:
- e-mail sem distinção de maiúsculas (`citext` ou índice sobre `lower(email)`);
- índices únicos parciais (um vínculo atual por pessoa);
- `pg_trgm` para nomes semelhantes e busca parcial;
- `unaccent` e busca textual para ignorar acentos;
- particionamento de tabelas para auditoria;
- recuperação para um ponto no tempo nos serviços gerenciados.

### Autenticação
Better Auth (opção A): biblioteca com código aberto, dados de usuários e sessões no próprio banco, suporte a chaves de acesso e segundo fator. Regras em 06.

### Hospedagem
Banco gerenciado em região de São Paulo, com backups diários e recuperação para um ponto no tempo. Sem restrição de provedor ou orçamento (Q-11).

### Envio de e-mail
Serviço de e-mail transacional para convites de acesso, recuperação de credencial e avisos de alteração (D-52), com modelos nos três idiomas.

### Tradução
Biblioteca de internacionalização com arquivos por idioma (pt-BR, en, es). Nenhum texto de interface escrito direto no código (D-39).

## 3. Arquitetura da aplicação
**DECIDIDO em 13/10/2026 (D-46).** Monólito modular: um aplicativo, um banco, módulos com fronteiras claras. Microsserviços não se justificam para uma equipe e um banco.

### Módulos
`people`, `companies`, `solutions`, `employment`, `events`, `communities`, `awards`, `notes`, `notifications`, `integrations`, `imports`, `exports`, `audit`, `auth`, `settings`, `review`.

### Camadas dentro de cada módulo
| Camada | Responsabilidade | Regra |
|---|---|---|
| UI | Telas e componentes | Sem regra de negócio |
| Ações do servidor ou rotas | Recebem a requisição | Validam entrada com o esquema compartilhado e chamam o serviço |
| Serviço | Casos de uso e regras RN | Verifica permissão em toda chamada (RN-ACE-001) |
| Repositório | Consultas ao banco | Única camada que conhece SQL e ORM |
| Esquema | Tabelas e restrições | Restrições espelham 02 |

### Estrutura de pastas
```
canis/
  CLAUDE.md
  docs/                    esta documentação
  src/
    app/                   rotas e páginas
    modules/
      people/
        schema.ts
        validators.ts
        service.ts
        repository.ts
        permissions.ts
        ui/
        tests/
      companies/
      employment/
      events/
      ...
    lib/                   cnpj, email, datas, i18n, erros
      regras/              listas, colunas e validações do Canis (D-58)
    components/ui/         design system
  db/migrations/
  e2e/
```

### Princípios
1. Regras de negócio no serviço e restrições no banco. Nunca só na tela.
2. Dados derivados são consultas ou visões, nunca cópias (02).
3. Importações, exportações grandes e envio de e-mails rodam em fila de tarefas em segundo plano, apoiada no próprio Postgres.
4. Toda lista é paginada, filtrada e ordenada no servidor.
5. Erros têm código estável (por exemplo, `PERSON_EMAIL_DUPLICATE`) e mensagem em português definida em um só lugar.
6. Listas controladas, colunas de importação e exportação e detecção de problemas vêm de `src/lib/regras/regras.js`, fonte única (D-58). Validadores e telas usam esse arquivo e nunca copiam listas ou regras.

## 4. Banco de dados em escala
**PROPOSTO.** Volume atual: mais de 20.000 empresas e muito mais pessoas (Q-01). Projeto para 100.000 empresas e 1.000.000 de pessoas.

| Tema | Decisão |
|---|---|
| Busca por nome | Índices GIN de trigramas em nome comercial, razão social e nome completo, sobre texto sem acentos |
| E-mail | Índice único sobre e-mail normalizado. Histórico com índice próprio |
| Filtros frequentes | Índices em `status`, `verified_at`, `category_id`, `country` e no vínculo atual por empresa |
| Saúde do registro | Calculada em uma visão SQL. Filtros de saúde viram condições que usam índices (por exemplo, `verified_at` antes de uma data) |
| Contagem | Contagem exata até 10.000, depois "mais de 10.000" |
| Paginação | Por página na interface. Por cursor em exportações, importações e tarefas |
| Auditoria | Tabela particionada por mês |
| Exportações | Leitura por cursor e gravação em armazenamento de arquivos, com link temporário |
| Importações | Leitura em fluxo, validação completa, gravação em lotes |
| Duplicados na migração | Comparação só dentro de blocos (mesma raiz de CNPJ, mesmo domínio, mesmas iniciais normalizadas) para evitar comparar todos com todos |
| Painel (R3) | Visões materializadas atualizadas periodicamente |
| Conexões | Pool de conexões |

Antes do lançamento do R1, testes de desempenho com uma base sintética de 1.000.000 de pessoas.

## 5. Requisitos não funcionais
**DECIDIDO em 13/10/2026 (D-49).** Valores provisórios até Q-01 ser respondida.

| ID | Tema | Meta |
|---|---|---|
| NFR-01 | Volume de projeto | 5 vezes o volume medido na migração. Referência: 100.000 empresas, 1.000.000 de pessoas, 3.000.000 de participações |
| NFR-02 | Usuários | Até 100 com acesso, cerca de 10 frequentes. Meta de desempenho com 50 simultâneos, como margem |
| NFR-03 | Lista e busca | Primeira página em menos de 1 s no percentil 95 |
| NFR-04 | Abrir registro | Menos de 500 ms no percentil 95 |
| NFR-05 | Salvar | Menos de 1 s no percentil 95 |
| NFR-06 | Importação | 10.000 linhas em menos de 2 min |
| NFR-07 | Exportação | 100.000 linhas em menos de 2 min, em segundo plano |
| NFR-08 | Disponibilidade | 99,5% em dias úteis, das 8h às 20h |
| NFR-09 | Recuperação | Perda máxima de 1 hora de dados. Sistema de volta em até 4 horas |
| NFR-10 | Navegadores | Últimas 2 versões de Chrome, Edge, Firefox e Safari |
| NFR-11 | Telas | Desktop a partir de 1280 px, tablet a partir de 768 px |
| NFR-12 | Acessibilidade | WCAG 2.2 AA (05) |
| NFR-13 | Segurança | Checklist OWASP ASVS nível 2. TLS em tudo, criptografia em repouso, segredos fora do código |
| NFR-14 | Observabilidade | Todo erro de servidor rastreado com contexto. Alerta quando NFR-03 ou NFR-08 forem violados |
| NFR-15 | Backups | Teste de restauração a cada trimestre |

## 6. Segurança da aplicação
- Cabeçalhos de segurança e política de conteúdo restritiva.
- Limite de requisições em login, busca e exportação.
- Proteção contra falsificação de requisição entre sites em todas as ações que alteram dados.
- Dependências verificadas automaticamente e atualizadas com frequência.
- Busca de segredos no código em cada envio.
- Chave da lista de supressão (RN-LGP-006) guardada como segredo, fora do banco.

## 7. Testes
**DECIDIDO em 13/10/2026 (D-47).** As ferramentas sugeridas da tabela abaixo dependem da decisão de D-45.

| Nível | O que cobre | Ferramenta sugerida |
|---|---|---|
| Unidade | Regras puras: CNPJ (inclusive alfanumérico, com vetores do simulador oficial da Receita e do código de referência do Serpro), e-mail, nomes, atualidade nos limites de 729, 730, 1.461 e 1.462 dias, saúde | Vitest |
| Integração | Serviços e restrições contra um Postgres real em contêiner | Vitest com Testcontainers |
| Ponta a ponta | Cerca de 12 fluxos críticos, com verificação de acessibilidade | Playwright com axe |
| Desempenho | NFR-03 a NFR-07 com base sintética | k6 ou equivalente |

Fluxos de ponta a ponta mínimos do R1: entrar com convite; criar pessoa com empresa existente; criar pessoa criando empresa; e-mail duplicado; trocar de empresa; desvincular; confirmar dados; arquivar e desfazer; restaurar; excluir permanentemente; filtrar por vazio e limpar filtros; exportar visualização atual.

Rastreabilidade: cada CA de 04 tem pelo menos um teste com o ID no nome.

## 8. Ambientes, entrega e observabilidade
**DECIDIDO em 13/10/2026 (D-48).** A hospedagem, o repositório e a integração contínua dependem de Q-53. Homologação com cópia anonimizada existe só no caminho do R1: o MVP não recebe dados reais (D-55).

| Ambiente | Uso | Dados |
|---|---|---|
| Local | Desenvolvimento | Sintéticos |
| Pré-visualização | Um por pull request | Sintéticos |
| Homologação | Validação antes de produção e ensaios de migração | Cópia anonimizada da produção |
| Produção | Uso real | Reais |

- Integração contínua em cada pull request: lint, checagem de tipos, testes, build e verificação de migrações.
- Migrações versionadas, só para frente, nunca editadas depois de aplicadas.
- Rastreamento de erros, logs estruturados sem dados pessoais, monitor de disponibilidade.

## 9. Padrões de código
**DECIDIDO em 13/10/2026 (D-46).**
- TypeScript em modo estrito. Proibido `any` sem justificativa em comentário.
- ESLint e Prettier obrigatórios na integração contínua.
- Nomes no código em inglês, conforme o glossário (01). Textos da interface em arquivos de tradução.
- Pastas por funcionalidade (seção 3).
- Commits no padrão Conventional Commits.
- Modelo de pull request com os IDs de requisitos e regras atendidos.
- Revisão humana obrigatória em autenticação, permissões, exclusão e exportação de dados pessoais, e migrações (11).
