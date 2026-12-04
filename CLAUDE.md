# Canis

Banco de dados operacional de uma organizadora de eventos para executivos: empresas, pessoas, vínculos entre elas, eventos, comunidades, soluções e prêmios. Nova geração do Sirius, sistema legado em PHP e PostgreSQL. O MVP é um demonstrador para a empresa e para a TI (D-54) e também serve para limpar dados (D-55).

## Ao abrir uma sessão nova
1. Leia `docs/17-estado-e-pendencias.md` inteiro. Ele resume o estado do projeto, do código e do ambiente, o que falta, as decisões que bloqueiam cada fatia, as perguntas sem resposta e os próximos passos. Não releia o projeto inteiro: a leitura completa foi feita em 23/10/2026 e está consolidada ali.
2. Depois carregue só os docs do tema da tarefa, pelo índice da seção 1 do 17.
3. Se a seção 6 do 17 tiver perguntas sem resposta, faça-as ao dono do produto logo na primeira mensagem, numeradas, antes de construir.
4. Siga os próximos passos da seção 7 do 17, na ordem, salvo pedido diferente do dono do produto.
5. Ao fim de cada tarefa que mude o estado, atualize o 17 (estado, pendências, próximos passos) e o changelog de `docs/README.md`.

O dono do produto escreve em espanhol: responda em espanhol, curto (conclusão e, se precisar, uma pergunta), sem siglas nem códigos internos. Os documentos continuam em português do Brasil.

## Estrutura da pasta (reorganizada em 23/10/2026)
- `docs/`: especificação e decisões (fonte de verdade). `briefing/`: `canis.md` (resumo para o dono do produto) e `canis-v0.1-original.md` (especificação antiga, só referência). `design/`: protótipo do Claude Design. `codigo/`: o app (`src/`, `tools/`, `package.json`, `tsconfig.json`, `next.config.ts`).
- Caminhos como `src/...` e `tools/...` neste arquivo e nos docs são relativos a `codigo/`; `docs/...` e `design/...` são relativos à raiz. Comandos (`pnpm`, `node src/lib/regras/testar.cjs`) rodam dentro de `codigo/`.

## Fase atual
- **Comece por `docs/17-estado-e-pendencias.md`:** estado do código e do ambiente, o que falta, decisões que bloqueiam cada fatia, perguntas sem resposta e próximos passos. Atualize-o ao fim de cada tarefa que mude o estado.
- Recomeço em 14/10/2026 a partir do protótipo (D-57). Plano e próximos passos: `docs/16-plano-do-mvp.md`, seções 12 e 14.
- A primeira construção, feita pelo Claude Code em 13/10/2026, foi descartada. Nada dela é reaproveitado.
- Não crie arquivos avulsos (páginas soltas, demos, cópias). Todo arquivo novo entra na estrutura do projeto.
- Esta pasta é a única fonte de verdade, e o trabalho é feito só no Claude Code. Desde 23/10/2026, por decisão do dono do produto, não se mantém cópia no projeto do claude.ai.
- Regras do Canis e Laika (D-58): veja a seção Regras e Laika.

## Canis e o EVE
O Canis é o substituto do Sirius: interno, um só espaço de dados, campos fixos. O novo EVE é outra ferramenta (diretório de eventos, agenda e empresas, com containers e campos personalizáveis, uso interno e externo) que integra as demais. O Canis não copia o EVE nem segue a tecnologia dele; na integração (R3), oferece uma API própria que o EVE consome. Detalhe em `docs/00`, seção "Canis e o EVE".

## Fonte de verdade
- `docs/README.md` tem o mapa dos arquivos e as convenções. Carregue só os arquivos do tema da tarefa.
- `briefing/canis.md` é o resumo da especificação para o dono do produto, em linguagem simples, sem siglas nem códigos de regra, decisão, pergunta ou chamado. Em divergência, valem os docs.
- `docs/14` tem 263 KB: não leia inteiro. Busque pelo ID (SIR-xxx) ou por palavra.
- Implemente apenas o que estiver DECIDIDO em `docs/12`. PROPOSTO e ABERTO não se implementam.
- Nunca invente regra de negócio. Se a documentação for ambígua ou contraditória, pare e pergunte. As contradições conhecidas estão em 16 §10.
- `docs/15` compila os demais arquivos para o protótipo; em divergência, valem os outros.
- O Sirius é referência de contexto, não modelo a copiar (10 §12).

## O protótipo é a base (D-57)
- O protótipo do Claude Design, em `design/`, é a base do produto: telas, fluxos, funcionalidades, textos e visual. Para ver como funciona, abra `design/Canis_ Sistema web de eventos/Canis.html` no navegador.
- A tela fica em `src/ui/canis-view.tsx`. Nasceu gerada de `src/ui/Canis.dc.html` por `tools/dc-to-tsx.py`; desde a 0.3.0 (D-59) é editada à mão com as classes do Grin, e o conversor não deve rodar de novo (apagaria a adaptação). `src/ui/Canis.dc.html` fica como registro do template até a 0.2.0; o original fica em `design/`. A ligação com o Grin (versões, ícones) está em `src/ui/grin.ts`, e o `grin.js` é carregado em `src/ui/canis-client.tsx`. Os módulos do protótipo estão em `src/prototype/`, sem alteração, salvo as mudanças aprovadas listadas no `README.md` dessa pasta. Quando um módulo passar para TypeScript, compare as telas antes e depois.
- Primeiro a tela fica igual ao protótipo, com os dados fictícios dele (`canis-data.js`); depois os dados passam a vir dos serviços e do banco.
- O que o protótipo não mostra vem dos documentos: banco, login e papéis reais no lugar do "Ver como" (06), permissões no servidor, auditoria, importação e exportação reais.
- Visual: o do Grin (D-59), copiado da release em `src/grin/` e aplicado por etapas; `src/app/globals.css` liga os nomes de token do protótipo aos do Grin. Elementos e funções do Canis que vieram do Sirius não se trocam pelo Grin sem discutir antes com o dono do produto. O protótipo em `design/` continua roxo, só como referência.
- Onde o protótipo tem estilo próprio, vale o estilo dele. shadcn/ui e Radix entram para comportamento e acessibilidade (diálogos, menus, foco), sem mudar a aparência.
- Melhorias sobre o protótipo: liste antes e espere a aprovação do dono do produto. Nenhuma melhoria por conta própria.
- Ficam fora do produto o seletor "Ver como" e a tela "Notas do protótipo" (`docs/15`, seção 5.1).
- Uma tela por vez: plano curto aprovado antes; comparação lado a lado com o protótipo, com as diferenças mostradas, antes de dar por pronta.

## Regras e Laika (D-58)
- O Canis Lite virou o **Laika**, projeto à parte desde 29/10/2026 (`Archive/Projects/laika`, repositório próprio). Não faz mais parte desta pasta; não recrie `lite/` aqui.
- Listas (02), colunas (08 §2), detecção de problemas (03), duplicados e o aviso de gênero ficam em `src/lib/regras/regras.js`. Não copie listas nem regras para outro lugar do Canis.
- Para mudar uma regra, lista ou coluna: docs primeiro (12 e 02, 03 ou 08), depois `regras.js`, depois `node src/lib/regras/testar.cjs`. Detalhes em `src/lib/regras/README.md`.
- O Laika tem cópia própria das regras, sem montagem automática: regra que deva valer nos dois muda aqui e lá.

## Como trabalhar com o dono do produto
- Responda no idioma da mensagem. A primeira frase traz a resposta, a conclusão, a pergunta ou a objeção.
- Com o dono do produto, nas mensagens e no `briefing/canis.md`, nada de siglas nem códigos internos (RN, RF, D-, Q-, SIR, L-, versões e seções dos docs): diga o nome da regra, da decisão ou da pergunta por extenso.
- Faça todas as perguntas de esclarecimento numa única mensagem.
- Levante objeções quando houver erro, risco ou alternativa concreta. Decisão final dele se executa.
- Sem cumprimentos, elogios, desculpas, resumo final ou oferta de ajuda.
- Conclusões que dependem de informação não verificada levam nível de confiança (alto, médio, baixo).
- Fatos que mudam com o tempo (fornecedores, preços, versões, leis) são verificados na fonte, com data, antes de entrar nos documentos.
- Pendências: siga o roteiro de 16 §9. Cada lote vira tabela com item, opções, recomendação e impacto.
- Ao registrar uma decisão: status em 12 (DECIDIDO em dd/mm/aaaa), respostas em 13, arquivos de "Afeta" atualizados, linha no changelog de `docs/README.md` e o `canis.md` atualizado quando o tema estiver nele.
- Anotações do teste do protótipo: classifique cada uma em ajuste de tela, regra nova ou fora do escopo antes de mudar qualquer documento.

## Escrita da documentação
- Português do Brasil. Código, tabelas e variáveis em inglês, conforme `docs/01-glossario.md`.
- Datas dd/mm/aaaa; horários em America/Sao_Paulo.
- Cada regra existe em um único lugar; os outros arquivos citam o ID (RN, RF, CA, D, Q, NFR, L, SIR).
- Sem travessão nem hífen duplo para unir ou interromper orações: use vírgula, dois-pontos, parênteses ou frases separadas.

## Dados e confidencialidade
- Nenhum dado real do Sirius entra nesta pasta: exportações, capturas, páginas salvas ou amostras (RN-LGP-009).
- Testes, exemplos e seeds só com dados fictícios; os de `docs/15`, Anexo A, são a base.
- Segredos (senhas, chaves, `.env` com valores reais) nunca entram no repositório.

## Construção
Stack decidida (D-45): Next.js (App Router), TypeScript estrito, PostgreSQL, Drizzle, Better Auth, shadcn/ui, TanStack Table e Query, Zod, Vitest, Testcontainers, Playwright com axe, k6. Interface em pt-BR, en e es (D-39).

- Verifique as ferramentas da máquina (Git, Node.js LTS, pnpm, Docker) e instale o que faltar, com autorização do dono do produto.
- Regras por área em `.claude/rules/`. Os hooks de 11 §5 são recriados no app novo.
- Ambiente local com um comando: aplicação, tarefas em segundo plano, PostgreSQL e caixa de e-mail de teste (16 §5).

### Arquitetura (09 §3)
- Monólito modular: `src/modules/<modulo>/{schema,validators,service,repository,permissions,ui,tests}`.
- Regra de negócio só no serviço; a tela não decide nada.
- Toda função de serviço verifica permissão no servidor (RN-ACE-001, RN-ACE-002).
- Listas derivadas são consultas, nunca cópias (02).
- Toda lista é paginada, filtrada e ordenada no servidor.
- Cada caso de uso roda numa transação, junto com o registro de auditoria (16 §6).

### Código legível pela TI (16 §5)
- Mesma estrutura em todos os módulos; nomes do glossário; funções pequenas; sem metaprogramação; abstração só depois da terceira repetição.
- A função que aplica uma regra cita o ID num comentário curto; o teste leva o ID no nome.
- Comentários dizem por quê, não o quê. Dependência nova só com o motivo escrito no pull request.
- Textos da interface em arquivos de tradução; cores, espaços e fontes só por tokens do design system.
- Erros com código estável e mensagem definida num só lugar. Datas em UTC no banco, exibidas em America/Sao_Paulo.
- Migrações só para frente; nunca edite uma migração aplicada.

### Pronto significa (11 §7)
Critérios de aceite da fatia com teste passando; telas comparadas lado a lado com o protótipo; lint, tipos e build limpos; permissões testadas para cada papel, inclusive por requisição direta ao servidor; telas verificadas com teclado e axe; auditoria registrando as ações; documentação atualizada; revisão humana nas áreas de 11 §8; aceite do dono do produto.
