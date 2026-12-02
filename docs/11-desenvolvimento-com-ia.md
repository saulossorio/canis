# 11. Desenvolvimento com IA

Status geral: **DECIDIDO em 13/10/2026 (D-51).** Falta escolher o profissional da revisão humana (Q-13). O Canis será construído principalmente com ferramentas de IA. Este arquivo define como, para que o código siga a documentação e continue seguro.

## 1. Papéis
| Quem | Faz |
|---|---|
| Dono do produto | Decide (12), prioriza, aceita entregas contra os CA |
| Claude Design | Protótipos de telas e fluxos, design system, pacote de entrega para o Claude Code |
| Claude Code | Implementação: banco, serviços, telas, testes, migração |
| Revisor humano técnico | Revisa as áreas sensíveis (seção 8). PROPOSTO: desenvolvedor sênior contratado por hora (Q-13) |

## 2. Fluxo de trabalho
1. Uma decisão sai de PROPOSTO para DECIDIDO em 12.
2. Os arquivos afetados são atualizados (regras, requisitos, modelo).
3. Se envolve tela: protótipo no Claude Design, teste com usuários (05, seção 14), entrega ao Claude Code pelo pacote de entrega do Claude Design.
4. Implementação em uma fatia vertical (seção 6), em um pull request.
5. Testes automatizados passam, incluindo os CA da fatia.
6. Revisão humana quando a fatia toca áreas sensíveis.
7. Aceite do dono do produto em pré-visualização ou homologação.

Nada com status PROPOSTO ou ABERTO é implementado.

## 3. Organização no repositório
```
canis/
  CLAUDE.md                instruções do projeto (seção 4), curto
  docs/                    esta documentação, versionada junto com o código
  .claude/
    rules/
      database.md          regras para schema e migrações
      services.md          regras para camada de serviço
      ui.md                regras para telas e componentes
      tests.md             regras para testes
    settings.json          hooks (seção 5)
```

Recomendações da documentação do Claude Code:
- CLAUDE.md com menos de 200 linhas. Arquivos longos reduzem a aderência.
- Instruções por tema em `.claude/rules/`, com escopo por caminho, carregadas só quando a IA mexe nos arquivos daquele tema.
- CLAUDE.md orienta, mas não obriga. O que precisa acontecer sempre vai em hooks.

## 4. CLAUDE.md proposto
Rascunho de 25/09/2026. A versão em uso fica em `CLAUDE.md`, na raiz do repositório, e prevalece sobre este rascunho (13/10/2026).

```markdown
# Canis

Banco de dados operacional de uma empresa de eventos: pessoas, empresas,
vínculos, eventos, comunidades. Substitui o sistema legado Sirius.

## Fonte de verdade
- Regras e requisitos estão em docs/. Nunca invente regra de negócio.
- Implemente apenas itens com status DECIDIDO em docs/12-registro-de-decisoes.md.
- Se a documentação estiver ambígua ou em conflito, pare e pergunte.
- Cite os IDs (RN-, RF-, CA-) nos testes e na descrição do pull request.

## Stack
Next.js (App Router), TypeScript estrito, PostgreSQL, Drizzle, Better Auth,
shadcn/ui, TanStack Table e Query, Zod, Vitest, Playwright.
Interface em pt-BR, en e es desde o início (docs/05, seção 11).

## Comandos
- `pnpm dev` servidor local
- `pnpm test` testes de unidade e integração
- `pnpm e2e` testes de ponta a ponta
- `pnpm lint` e `pnpm typecheck`
- `pnpm db:migrate` aplica migrações

## Arquitetura
- Monólito modular: src/modules/<modulo>/{schema,validators,service,repository,permissions,ui,tests}.
- Regra de negócio só em service.ts. UI não decide nada.
- Toda função de serviço verifica permissão (docs/06, RN-ACE-001).
- Listas derivadas são consultas, nunca cópias (docs/02).
- Toda lista é paginada, filtrada e ordenada no servidor.

## Convenções
- Código em inglês, interface em português. Termos em docs/01-glossario.md.
- Textos da interface em arquivos de tradução, nunca no componente.
- Cores, espaços e fontes só por tokens do design system.
- Erros com código estável e mensagem definida em src/lib/errors.
- Datas em UTC no banco, exibidas em America/Sao_Paulo.

## Dados
- Nunca use dados pessoais reais em testes, exemplos ou seeds.
- Migrações só para frente. Nunca edite uma migração já aplicada.

## Pronto significa
Testes passando com os CA da tarefa, lint e typecheck limpos,
acessibilidade verificada nas telas alteradas, docs atualizados se algo mudou.
```

## 5. Hooks
| Momento | Ação |
|---|---|
| Antes de cada commit | Lint, checagem de tipos, testes de unidade dos módulos alterados |
| Ao editar arquivos em `db/migrations/` | Bloquear alteração de migração já aplicada |
| Ao final de uma tarefa | Rodar os testes de integração do módulo |

## 6. Fatias do R1
Ordem proposta. Cada fatia inclui banco, serviço, telas, testes e documentação.

| # | Fatia | Conteúdo | Depende de |
|---|---|---|---|
| S0 | Fundação | Repositório, integração contínua, design tokens e temas, layout e navegação, autenticação por convite, usuários e papéis, infraestrutura de auditoria | D-04, D-05, D-06, D-45 |
| S1 | Empresas | Modelo, criar, editar, detalhe, lista, identificação e CNPJ, unicidade, listas controladas | D-08, D-09, D-10 |
| S2 | Pessoas | Modelo, criar, editar, detalhe, lista, regras de e-mail, afiliação, criação de empresa no cadastro | D-09, D-11, D-12, D-13 |
| S3 | Vínculos | Trocar de empresa, desvincular, histórico, aviso de tipo e nível | D-11, D-15 |
| S4 | Busca e filtros | Painel de filtros, chips, estado na URL, paleta de comandos, visualizações pré-definidas | D-34, D-35 |
| S5 | Saúde e revisão | Verificado em, indicador de saúde, fila de revisão, confirmar dados, avisos de duplicado | D-14, D-26, D-27 |
| S6 | Ciclo de vida | Status, motivo, arquivar com desfazer, área Arquivo, restaurar, exclusão permanente, supressão | D-25, D-29, D-42 |
| S7 | Notas e histórico | Linha do tempo de notas, aba Histórico | D-23, D-44 |
| S8 | Exportação | CSV e XLSX, visualização atual e tabela completa, segundo plano, auditoria | D-30, D-32 |
| S9 | Configurações | Listas controladas, domínios, limites | D-13, D-26 |
| S9a | Soluções | Aba na empresa, catálogo | D-53 |
| S9b | Comunidades | Cadastro, membros | D-21 |
| S9c | Eventos e prêmios | Séries, edições, participações, empresas no evento, prêmios | D-19, D-20, D-22 |
| S9d | Integrações | Substituto das trocas de dados com Portal e Serpente | Q-31 |
| S10 | Migração | Scripts, ensaios, reconciliação | D-50 |
| S11 | Endurecimento | Testes de desempenho com 1.000.000 de pessoas, revisão de acessibilidade, revisão de segurança | D-38, D-49 |

## 7. Definição de pronto
- [ ] Todos os CA da fatia têm teste automatizado passando.
- [ ] Lint, tipos e build limpos.
- [ ] Permissões testadas para cada papel, inclusive requisição direta ao servidor.
- [ ] Telas verificadas com teclado e axe.
- [ ] Textos da interface revisados em português.
- [ ] Auditoria registrando as ações da fatia.
- [ ] Documentação atualizada se algo mudou durante a implementação.
- [ ] Revisão humana feita quando exigida (seção 8).
- [ ] Aceite do dono do produto.

## 8. Revisão humana obrigatória
Código gerado por IA costuma parecer correto mesmo quando não é. Estas áreas exigem revisão por uma pessoa com conhecimento técnico antes de ir para produção:
- autenticação, sessões e recuperação de acesso;
- verificação de permissões e campos restritos;
- exclusão permanente, supressão e exportação de dados pessoais;
- migrações de banco e o script de migração do Sirius;
- qualquer consulta montada com texto do usuário.

### Modelo de revisão proposto (Q-13)
| Camada | Quando | Custo |
|---|---|---|
| Verificações automáticas na integração contínua: dependências vulneráveis, análise estática de segurança, busca de segredos | Em todo pull request | Baixo, ferramentas gratuitas |
| Desenvolvedor sênior contratado por hora revisa só as áreas da seção 8 | A cada entrega que toque essas áreas | Algumas horas por entrega |
| Teste de invasão por terceiro | Uma vez antes do lançamento, e depois de mudanças grandes em login ou permissões | Pontual |

## 9. Modelo de pedido para a IA
```
Tarefa: implementar RF-PES-005 (trocar a pessoa de empresa).
Leia: docs/03 (RN-VIN-002, RN-VIN-004), docs/04 (RF-PES-005), docs/02 (Employment).
Escopo: service, repository, tela de edição do vínculo, testes.
Fora de escopo: eventos, importação.
Pronto quando: CA-1 e CA-2 com testes passando e itens da seção 7.
Pergunte antes se algo na documentação estiver ambíguo.
```

## 10. Referências
- Claude Code, memória e CLAUDE.md: https://code.claude.com/docs/en/memory
- Claude Design: https://support.claude.com/en/articles/14604416-get-started-with-claude-design
