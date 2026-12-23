# 19. Família de ferramentas: padronização, achados e próximas revisões

Documento para quem retoma a revisão de padronização entre o Canis e as subferramentas (Laika, Vezen, Webb), humano ou IA. Escrito em 22/12/2026, ao fim da rodada Canis ↔ Laika (Canis 0.8.67, Laika 1.34.0) e de uma primeira revisão do Vezen e do Webb. Leia este arquivo inteiro antes de mexer em qualquer elemento compartilhado. O estado geral do Canis continua em `17-estado-e-pendencias.md`; os critérios de detecção, em `18-criterios-de-deteccao.md`.

**Onde fica.** Este documento fica no Canis, a ferramenta geral da família. O `AGENTS.md` do Laika aponta para ele desde a 1.34.0. O do Vezen e o do Webb passam a apontar na próxima versão de cada um, porque as regras deles pedem versão nova e publicação a cada mudança (seção 8). As pendências do próprio Grin ficam no `BACKLOG.md` do Grin, escritas sem citar as ferramentas, como manda o Grin.

Tudo o que está marcado como medido foi conferido no navegador (WebKit, 1440 × 1000) em 22/12/2026, com os scripts descritos na seção 3. O que está como "a medir" ainda não foi conferido.

## 1. As ferramentas e o objetivo de cada uma

| Ferramenta | Objetivo | Onde vive | Publicação |
|---|---|---|---|
| **Canis** | Ferramenta geral: banco de dados operacional de empresas, pessoas, vínculos, eventos, comunidades, soluções e prêmios. Substitui o Sirius. | `repos/canis` (Next.js em `codigo/`) | push em `main` → GitHub Actions → saulossorio.github.io/canis |
| **Laika** | Subferramenta de detecção e limpeza proativa de erros num arquivo exportado do Sirius. Sem APIs externas por enquanto. Abre, analisa, corrige e exporta no layout de importação do Canis. | `repos/laika`, um único `index.html` | push em `main` → GitHub Pages |
| **Vezen** | Subferramenta de estimativa financeira: receita líquida e investimento em TI (CAPEX, OPEX ou os dois) por métodos (Vezen de cada país, CR1, FGV, Personalizado). | `repos/vezen`, um único `index.html` | push em `main` → GitHub Pages |
| **Webb** | Subferramenta de verificação em fontes externas e APIs (cadastros por documento fiscal, sanções, demonstrações financeiras, grupo econômico, LinkedIn, buscas do Google). Vai ser incorporada ao Canis depois. | Proton `Archive/Projects/webb` (git próprio) | push em `main` → GitHub Pages |
| **Grin** | Design system de todas. Fonte de verdade de visual e comportamento de componentes. Independente: seus documentos nunca citam Canis, Laika, Vezen, Sirius nem a empresa. | `repos/grin` | release própria; cada ferramenta copia o `dist/` |

Versões em 22/12/2026: Canis 0.8.67, Laika 1.34.0, Vezen 4.53.0, Webb 0.37.0, Grin 3.38.

**Versão do Grin em cada uma (medido):** Canis e Laika carregam a 3.38; o Vezen carrega a **3.34** e o Webb a **3.35** (as outras versões citadas no `index.html` deles são comentários antigos). O que falta ao Vezen e ao Webb:
- 3.35 (falta ao Vezen): células marcadas dentro de drawer ou modal aberto; cópia de decimais com vírgula; toast por cima do drawer.
- 3.36 e 3.37: coluna de ações presa à direita (`.sticky-end`) e a correção da rolagem em telas estreitas.
- 3.38: registro em página inteira (`.record-page`), `.avatar.square`, ícones `maximize-2` e `minimize-2`.

Levar o Vezen e o Webb à 3.38 só com aprovação do dono do produto (`node tools/atualizar-grin.cjs 3.38` em cada repositório).

## 2. Como as ferramentas se relacionam

- O Canis é a ferramenta geral. Laika, Vezen e Webb são especializações derivadas dele, cada uma com uma força: limpar (Laika), estimar (Vezen), verificar fora (Webb).
- Cada subferramenta é refinada por conta própria. O que for refinado entra no Canis **só quando o dono do produto decidir**. Até lá, o que existe só numa delas fica documentado como "só no X, entra no Canis depois".
- **O que é compartilhado tem de ser idêntico**: a ficha do registro (gaveta, página inteira, pestanas, blocos, campos, rótulos, ajuda ⓘ, botões), os dados de exemplo (mesmas empresas, pessoas e erros), as etiquetas, os critérios de detecção e a classificação (doc 18), os segmentos, Revisão, Duplicados (com mescla) e Histórico. Diferença entre elas é tratada como defeito.
- **A organização pode variar pela finalidade**: barra lateral, contadores, quais telas existem. A funcionalidade de uma tela que as duas têm não varia.
- **Independência técnica**: nenhuma lê arquivos, dados ou código de outra em execução. Quando uma já resolve algo, a outra copia o método para o seu próprio código. Blocos compartilhados são cópias manuais, editadas num lugar e coladas no outro:
  - regras: `codigo/src/lib/regras/regras.js` ↔ `<script id="regras">` do Laika;
  - dados de exemplo: `codigo/src/lib/exemplo/exemplo-base.js` ↔ `<script id="exemplo-base">` do Laika;
  - segmentos: `codigo/src/lib/segmentos.js` ↔ `<script id="segmentos">` do Laika e do Webb (o Vezen tem os mesmos nomes numa estrutura própria, seção 6.2).
- **Grin**: genérico vai primeiro para o Grin, depois para as ferramentas, todas na mesma versão. Exceção desta rodada: os componentes do Grin não mudam enquanto as ferramentas não estiverem idênticas entre si. O que falta no Grin fica anotado no `BACKLOG.md` do Grin, quando é genérico, e na seção 7, e entra quando o dono do produto refinar o Grin.
- Laika é a referência de regras: o que o Laika já aplica está aprovado para o Canis.

## 3. Método de trabalho que funcionou (e os erros que não devem se repetir)

1. Ir inconsistência por inconsistência e agir. Nada de relatórios ao dono do produto; capturas só quando é visual ou complicado.
2. Corrigir a **regra global**, nunca o caso. Antes de mexer num botão, auditar todos os botões das ferramentas: regra local (cor de ícone, tamanho de svg, transição) que só uma tem é a causa da diferença. Na 0.8.67/1.33.0 isso apareceu como botões feitos à mão no Canis e sobreposições locais no Laika; a correção foi usar `.btn` do Grin nas duas e apagar as sobreposições.
3. Comparação entre ferramentas só **quando a inconsistência é levantada** e precisa de decisão. Depois de corrigir, devem ser idênticas: não se manda comparação "corrigido nas duas". A verificação é de quem corrige, por estilos computados e quadros de animação. Uma diferença de um quadro de animação significa que a correção está errada.
4. Antes de publicar: captura antes/depois de **uma** ferramenta, aprovação, versão nova, push, esperar ficar no ar e só então dizer "publicado como X".
5. Estrutura do Laika completa e igual à do Canis, mesmo quando o arquivo do Sirius não traz o dado (a pestana existe, vazia, com o mesmo texto de vazio).
6. Uma pergunta por vez; explicar o porquê em vez de conceder por reflexo.

### Ferramentas de verificação

Scripts Playwright com WebKit (ele usa Safari) no scratchpad da sessão. Se sumirem, refazer com estas receitas:
- **Servir o Vezen e o Webb**: `python3 -m http.server` na pasta de cada um (eles leem `dados/` por `fetch`, que não funciona em `file://`). O Laika abre por `file://`. O Canis roda com `npx next dev -p 3917` em `codigo/` (parar antes do `pnpm build`).
- **Sem rede externa**: interceptar todas as requisições que não sejam locais e abortar; a BrasilAPI responde com `tests/dados/ficha-ficticia.json` do Webb (empresa fictícia, CNPJ 11.222.333/0001-81). Assim nenhuma consulta sai da máquina.
- **Abrir registros**: no Laika, "Abrir dados de exemplo" e duplo clique numa célula que não seja link; no Canis, buscar pelo nome (lista paginada) e duplo clique; no Vezen, `abrirEmpresaModelo('BR')` e `salvarEmpresa()` pelo console da página; no Webb, digitar o CNPJ fictício em APIs › Empresas › Brasil › CNPJ.
- **Estilos por papel**: para cada papel (item da barra, item ativo, título da página, botões, campos, select, cabeçalho e célula de tabela, abas, badge, estado vazio, toast), ler `getComputedStyle` no primeiro elemento visível e comparar as ferramentas campo a campo. Só diferenças de dados são aceitáveis.
- **Varredura do CSS próprio**: extrair o CSS de cada ferramenta (`globals.css` do Canis, o segundo `<style>` do Laika, `<style id="estilo">` do Vezen e do Webb) e listar as regras cujo seletor contém classe de componente do Grin (`.btn`, `.input`, `.select`, `.tab`, `.badge`, `.alert`, `.drawer`, `.help-button`, `.table` e outras). Cada uma é candidata a defeito ou a lacuna do Grin.
- **Animação**: `document.getAnimations()` e `getComputedStyle` quadro a quadro durante a transição (verificar, abrir gaveta, trocar pestana, trocar de tela).
- **Fluxo**: abrir exemplo, abrir registro, executar a ação, conferir o dado, desfazer e refazer.
- **Blocos copiados**: comparar o bloco do Laika com o arquivo do Canis sem comentários e sem espaços; listar as declarações que só existem num lado.
- Testes do Laika: `node tests/regras.test.cjs` e `node tools/check-tone.cjs`. Canis: `npx tsc --noEmit`, `pnpm -s check:tone`, `node src/lib/regras/testar.cjs`, `pnpm -s build`.

## 4. Inconsistências já corrigidas nesta rodada (Canis ↔ Laika)

| Tema | O que estava diferente | Como ficou | Versões |
|---|---|---|---|
| Cabeçalho da ficha | Verificar tudo, saúde, etiquetas, prêmio | Cabeçalho único; Verificar tudo como ícone; prêmio como ícone; Patrocinador azul | Canis 0.8.65, Laika 1.31.0 |
| Bloco da pessoa | "Afiliação" aparecia como título do bloco e como campo; "Relacionamento com a organizadora" confuso | Bloco **Empresa e cargo** (sem relacionamento) e bloco **Relacionamento** com o campo **Tipo**, ajuda e nota "A empresa: …" | Canis 0.8.66, Laika 1.32.0 |
| Botões | Canis com botões desenhados à mão (estilo inline); Laika com regras locais de ícone, tamanho e cor | Todos com `.btn` do Grin (`ghost icon xs` nos de bloco, `help-button` na ajuda, `btn ghost icon` no cabeçalho); estado verificado com `aria-pressed="true"` | Canis 0.8.67, Laika 1.33.0 |
| Verificado + hover | Botão pressionado ficava escuro ao passar o mouse | Regra global `.btn[aria-pressed="true"]:hover` nas duas (falta no Grin, seção 7) | Canis 0.8.67, Laika 1.33.0 |
| Animação de verificar | No Laika o redesenho por `innerHTML` matava as transições; anel e escala diferentes | Laika redesenha por **morph do DOM** (`morfar`), como o React; animação `vf-pulso` igual a `canis-verified` | Laika 1.33.0 |
| Verificar tudo na gaveta do Canis | Um dos dois pontos de desenho não tinha `aria-pressed` | Os dois com `aria-pressed` | Canis 0.8.67 |
| Botões das pestanas | O Laika não tinha "Adicionar pessoa", "Adicionar valor", "Trocar de empresa", "Desvincular" (nasceu só para conferir) | Os quatro botões e diálogos do Canis, com linhas novas no arquivo, desfazer e refazer | Laika 1.34.0 |

Antes desta rodada (17 a 21/12) já tinham sido igualados: nomes, ordem e blocos da ficha, página inteira (`.record-page`), menu de clique direito, células tipo Excel, Revisão, Duplicados, segmentos e dados de exemplo.

**Conferido em 22/12 (medido):** os dados de exemplo do Laika são idênticos aos do Canis; o bloco de segmentos do Laika e o do Webb são idênticos ao do Canis; nas regras, a única diferença de código é a lista de métricas financeiras (`LISTAS.metrica` e `SIRIUS_FINANCEIRO`), item 8 da seção 5.

### Como o Laika 1.34.0 adiciona linhas

- Linha nova entra no fim da tabela pela chave especial `$nova` em `definir`/`valor`; o Desfazer a tira (a tabela é posicional, `rows[id-1]`, e a linha nova é sempre a última) e o Refazer a devolve. `NOVAS` guarda a linha tirada.
- Linha nova não grava valor original (`r.o`): não há "valor do arquivo" para comparar. O registro mostra "Adicionada no Laika".
- Pessoa nova recebe nome e sobrenome do texto digitado e abre o editor de Contato (falta o e-mail). Valor novo herda a linha da empresa e a moeda do país.
- Os diálogos seguem o Canis: largura de 480 px, "* obrigatório", larguras de campo (6ch, 12ch, 24ch e 40ch + 34 px), ajuda ⓘ e as mesmas mensagens de erro. Ficam de fora **Início** e **Fim do vínculo**, porque o arquivo do Sirius não tem essas colunas (item 12 da seção 5).

## 5. Inconsistências abertas entre Canis e Laika, na ordem sugerida

Cada uma precisa de uma comparação lado a lado e da decisão do dono do produto antes de corrigir.

1. **Posição de "Verificado em"**: nas seções das pestanas do Canis fica sob o título (à esquerda); nos blocos de Dados do Canis e em todo o Laika fica à direita do título.
2. **Menu ⋯ da ficha**: os itens não coincidem (Laika tem Excluir/Restaurar linha e Trocar/Desvincular; o Canis tem outros). Listar os dois e igualar o que for comum.
3. **Navegação**: "Registro anterior" (Canis) × "Linha anterior" (Laika); "Fechar" × "Fechar (Esc)"; texto do pé da ficha.
4. **Cabeçalho e barra das listas** (medido nas listas de Empresas):
   - contagem: ao lado do título no Canis ("415 empresas"); embaixo, numa linha com o arquivo, no Laika;
   - Desfazer e Refazer: ao lado do título no Canis; à direita, junto da ação principal, no Laika;
   - ação principal: na linha da busca no Canis (Nova empresa); na linha do título no Laika (Exportar);
   - filtro: "Filtro" no Canis; "Filtros" e "Tipos de problema" no Laika;
   - busca: o texto de exemplo do Canis ("Buscar por nome, razão social, identi…") é cortado pela largura do campo; no Laika é só "Buscar".
5. **Histórico** (medido): o Canis tem contagem ao lado do título, Desfazer e Refazer, busca, Filtro, botão de colunas, tabela de ponta a ponta e "Linhas por página"; o Laika tem a linha do arquivo embaixo do título, "Exportar histórico", busca, dois selects ("Tabela: todas", "Ação: todas"), tabela dentro de um cartão e paginação sem "Linhas por página". A hora tem segundos no Laika (dd/mm/aaaa hh:mm:ss) e não no Canis (dd/mm/aaaa hh:mm). Os dados são diferentes por finalidade (alterações de registros × de um arquivo), mas a barra, a tabela e o formato devem ser os mesmos.
6. **Ajuda** (medido): no Laika o índice "Nesta página" começa 24 px abaixo do primeiro título do texto (159 × 135); no Canis os dois se alinham (135). O Laika tem "Iniciar tour guiado"; o Canis não.
7. **Notas**: o compositor de notas difere.
8. **Listas de métricas**: o Laika ainda usa as métricas financeiras antigas (dez: Faturamento, Investimento em TI, Receita líquida, Valor empenhado, Valor orçado, Valor licitado, Faturamento (pesquisa), Investimento em TI (pesquisa), OPEX, CAPEX); o Canis usa quatro desde 02/12 (Receita líquida, Faturamento bruto, Investimento em TI (CAPEX e OPEX), Investimento em TI (CAPEX)). É a única diferença de código entre os dois blocos de regras.
9. **Confiança**: pílula colorida no Canis × texto simples no Laika.
10. **Coluna Saúde no Financeiro**: só o Laika tem.
11. **Ajuda ⓘ**: o Laika não tem ajuda em vários campos que no Canis têm.
12. **Início e Fim do vínculo no Laika**: os diálogos não pedem porque o arquivo não tem as colunas. Decidir se o Laika ganha essas colunas (e se exporta) ou se fica assim.
13. **Desvincular no Laika** não guarda o vínculo encerrado (não há histórico de vínculos no arquivo); no Canis o vínculo vai para "Vínculos encerrados".
14. **Escolher pessoa ou empresa num diálogo**: o Canis usa um combo próprio (lista que abre embaixo do campo, com "Cadastrar nova pessoa “…”"); o Laika usa `<datalist>` do navegador, no editor "Empresa e cargo" desde antes e nos diálogos da 1.34.0. O Grin tem um combobox (`components/combobox`): o caminho é as duas usarem o mesmo.
15. **Cadastrar pessoa nova a partir de Adicionar pessoa**: no Canis abre o formulário completo de pessoa nova; no Laika (que não tem esse formulário) cria a linha com nome, sobrenome e cargo e abre o editor de Contato.
16. **Ícones da barra** (medido): Pessoas é `user-round` (uma pessoa) na barra do Canis e `users` (duas pessoas) no Laika, no Webb e nos atalhos da tela inicial do próprio Canis; Empresas é `building-2` no Canis e `building` no Laika, no Vezen e no Webb.
17. **Troca de tela** (medido): o Canis anima só o conteúdo (`canis-route`, um fade); o Laika, o Vezen e o Webb usam a troca de tela do Grin (View Transition com `data-view-swap`: o antigo some e o novo desliza). O `AGENTS.md` do Grin torna obrigatório `Grin.swapView` com `.view-swap`, sem transição própria: quem diverge é o Canis.
18. **Celular**: o Laika tem regras próprias até 520 px (botões do cabeçalho da ficha com 30 px, grade de campos mais estreita, cabeçalho que quebra); o Canis não tem. Desde a 1.34.0, o cabeçalho dos blocos do Laika quebra a linha como o das seções do Canis (`flex-wrap`), e os botões das abas não saem da gaveta em 390 px. Comparar as duas em 375, 520 e 760 px.
19. **Barra de seleção** (a medir): o que aparece ao marcar linhas nas listas (ações, posição, "Limpar seleção").

## 6. Vezen e Webb: primeira revisão (22/12/2026)

### 6.1 O que já é igual nas quatro (medido)

Estilos computados idênticos no Canis, no Laika, no Vezen e no Webb: barra lateral (largura, fundo), item da barra, item ativo, título de grupo, item do rodapé, nome e versão da ferramenta, título da página (posição incluída: topo 48 px, esquerda 304 px), botão secundário, cabeçalho e célula de tabela. Botão principal, botão só ícone, campo de texto, select e abas são iguais onde o mesmo elemento foi medido: no Webb, o primeiro botão visível é a ação dentro do campo (abaixo); a tela medida do Webb não tem select e a do Vezen não tem abas. A única diferença real nesses papéis é a transição a mais nos campos do Vezen (item 22). Badge, estado vazio, toast, diálogo, drawer e menu ainda não foram medidos (seção 9). A base visual é a mesma apesar das versões diferentes do Grin; as diferenças estão nos **padrões de tela**, listados a seguir.

Também igual entre Vezen e Webb: a busca por documento com o botão dentro do campo usa a ação embutida do Grin (`.input-group > .btn`, 24 px); o Canis e o Laika não têm busca por documento.

### 6.2 Inconsistências encontradas

Organizadas por tema. "Organização" quer dizer diferença aceitável pela finalidade, só registrada.

**Comportamento e técnica**
1. **Redesenho por `innerHTML`**: o Vezen (`render`, bloco `ui-base`) e o Webb (`render`, bloco `ui`) trocam o conteúdo da tela inteira a cada mudança. É a mesma causa que fazia o Laika perder as transições até a 1.32 (estado pressionado, hover, foco, indicador das abas). Candidatos ao mesmo morph do Laika (`morfar`) ou a um utilitário do Grin (seção 7).
2. **Troca de tela**: Vezen e Webb usam a View Transition do Grin, como o Laika (item 17 da seção 5). No Vezen, os rótulos da barra lateral repetem a entrada (`grin-fade`) quando o item ativo muda, porque `renderNav` reescreve a barra inteira; o Canis e o Laika mantêm os rótulos parados. O `renderNav` do Webb também reescreve a barra quando o item ativo muda: conferir se o efeito se repete lá.
3. **Versão do Grin** (seção 1).

**Telas**
4. **Tela inicial**: o `AGENTS.md` do Grin manda a tela inicial em `.start-screen`, com o mesmo cabeçalho e as mesmas margens das outras telas, nunca numa coluna centralizada nem centralizada na vertical (Padrões › Tela inicial). Canis, Laika e Vezen usam `.start-screen`, cada um com o conteúdo da sua finalidade: no Canis, busca grande e atalhos em pílula (Pessoas, Empresas, Eventos, Comunidades, Soluções); no Laika sem arquivo, "Limpar uma tabela" e área de upload; no Vezen, dois cards de ação (`.action-cards.start-actions`). O Webb usa a tela de opções (`.option-screen`, quatro `.option-card` centralizados), contra a regra: é ele que tem de mudar.
5. **Ficha da empresa**: o Webb abre a ficha num modal largo centralizado (`dialog.dialog.wide.gaveta-ficha`, 880 px, altura toda), sem avatar, sem pestanas, sem setas nem página inteira, com a razão social em maiúsculas como vem da Receita, seções em cartões com título grande (h3 de 18 px) e botões no rodapé (Copiar, Baixar, Salvar, Montar dorks). O Canis e o Laika abrem uma gaveta à direita (860 px) com avatar, nome, etiquetas, linha de contexto, botões no cabeçalho, pestanas, blocos com título em versalete (`overline`) e o pé com a posição. O Vezen não tem ficha: a análise é uma página em etapas. Como o Webb vai entrar no Canis, a ficha dele deve convergir para a do Canis (por exemplo, a ficha da Receita como bloco ou pestana da ficha da empresa).
6. **Cabeçalho das listas**: no Vezen e no Webb a contagem vira frase embaixo do título, com textos diferentes ("1 empresa salva." no Vezen, "1 empresa guardada" no Webb), e no Vezen as ações ficam na linha do título (Empresas: Baixar Excel e Nova análise; Listas: Baixar Excel e ⋮); no Canis a contagem fica ao lado do título e as ações na linha da busca.
7. **Filtros**: Canis tem o botão "Filtro" (painel); Laika, "Filtros" e "Tipos de problema"; o Vezen põe selects soltos na linha da busca ("Todos os setores", "Qualquer confiança", "Mais recentes"); o Histórico do Laika também usa selects.
8. **Tabela das listas**: o Canis e a lista do Laika vão de ponta a ponta; o Vezen (Empresas) e o Histórico do Laika põem a tabela num cartão com borda. A lista de Empresas do Vezen rola para o lado em 1440 px (a coluna de ações e "Atualizada" ficam cortadas).
9. **Paginação**: Canis e Laika têm "1–50 de 415", "Linhas por página" e páginas; o Vezen mostra só "1 empresa".
10. **Ações da linha**: o Vezen tem um botão ⋮ em cada linha; o Canis e o Laika não têm (menu do botão direito, decisão de 19 e 20/12).
11. **Ordenação**: ⇅ no título da coluna no Canis e no Laika (e nas Listas do Vezen); na lista de Empresas do Vezen, um select "Mais recentes".
12. **Títulos das telas de salvos**: na barra, as duas ferramentas têm "Salvo › Empresas"; a tela se chama "Empresas" no Vezen e "Empresas salvas" no Webb.
13. **Escolha do país**: Vezen e Webb usam o mesmo componente (lista à esquerda e mapa à direita), mas a lista começa no alto no Vezen e fica centralizada na altura do mapa no Webb, e o espaço entre linhas difere (55 × 49 px).
14. **Trilha de navegação** (APIs › Empresas › Brasil › CNPJ): só o Webb tem.
15. **Ajuda** (medido): a linha da versão embaixo do título ("Canis 0.8.67 · Grin 3.38") existe no Canis e no Laika e falta no Vezen e no Webb; "Iniciar tour guiado" existe no Laika e no Vezen; a seção "Atalhos de teclado" existe no Canis e no Laika; o índice começa em 110 px no Vezen e em 118 px no Webb, sem motivo aparente.

**Componentes e textos**
16. **Exportar**: "Exportar" no Canis e no Laika; "Baixar Excel" no Vezen; "Baixar" (com menu Excel/JSON) no Webb.
17. **Mais ações**: ⋮ (`more-vertical`) no Vezen (cabeçalho da análise, linhas de Empresas, cabeçalho de Listas); ⋯ (`more-horizontal`) na ficha do Canis e do Laika. O próprio Vezen chama o botão de "Mais ações" na análise e de "Mais opções" em Listas.
18. **Ajuda de um campo**: ⓘ (`info`) com dica ao passar o mouse no Canis e no Laika; ? (`help-circle`) que abre uma janelinha ao clicar no Vezen; no Webb, só os termos sublinhados do glossário.
19. **Obrigatório**: os diálogos do Canis e do Laika mostram a legenda "* obrigatório"; o formulário do Dork Builder do Webb tem o asterisco sem a legenda; os formulários do Vezen não marcam campo obrigatório.
20. **Texto de exemplo cortado**: "Buscar nos métod…" na tela Métodos do Vezen (e a busca do Canis, item 4 da seção 5).
21. **Ícone de Listas**: tabela (`table`) no Vezen e lista (`list`) no Webb.
22. **Regras locais sobre o Grin** (varredura do CSS): o Vezen dá transição a todo `.input`, `.select` e `.textarea` (regra global que só ele tem), aumenta o ícone do `.alert` para 20 px e faz botões de 24 px em `.colar-rot`; o Webb muda o ícone das abas da Lista para 16 px e estica os botões do rodapé da ficha. Cada uma é defeito ou lacuna do Grin.

**Dados e formatos**
23. **Dinheiro**: "BRL 9,05 bi" no Canis e no Laika (código ISO, duas casas); "R$ 73,90 bi" no Vezen (símbolo do país, duas casas; nos gráficos, zero ou uma casa); "R$ 1,5 bi" no Webb (símbolo, uma casa). Escolher um formato para a família.
24. **Confiança**: a mesma palavra para coisas diferentes. No Canis é a confiança do valor informado (Alta, Média, Baixa), em pílula; no Vezen é o índice da estimativa (1 a 100, alta a partir de 70, média a partir de 40), em texto com ícone ("✓ Alta 100"). Quando o Vezen entrar no Canis, os dois precisam de nomes distintos ou de uma regra de conversão.
25. **Métricas**: o Canis tem Investimento em TI (CAPEX e OPEX) e (CAPEX); o Vezen estima CAPEX, OPEX ou os dois, e a estimativa só de OPEX não tem métrica no Canis. O Webb traz a receita líquida da CVM e do IF.data e as demonstrações da CVM, da ANS e da SUSEP; o Canis tem Receita líquida. O Laika ainda tem as métricas antigas (item 8 da seção 5).
26. **Fonte do valor**: o Canis tem Relatório publicado, Informado pela empresa, Estimativa interna e Fonte de mercado (mais Migração Sirius); o Vezen marca a origem de cada número (Oficial, Estimativa de terceiros, Palpite, Faixa legal do enquadramento, Estimativa); o Webb cita a base (BrasilAPI, CVM, IF.data, ANS, SUSEP). Falta a tabela de equivalência para quando os valores entrarem no Canis.
27. **Segmentos**: o Vezen tem os 20 segmentos e os 86 subsegmentos com os mesmos nomes do Canis (medido), mas numa estrutura própria, na configuração do Brasil do bloco `motor` (`filtrosSetor`, com a linha de parâmetros, o segmento do CR1 e o setor da FGV de cada um; a sugestão por CNAE fica em `cnae`), e não no bloco comum que Canis, Laika e Webb compartilham. Mudar um nome exige mudar em dois formatos.
28. **Razão social**: a Receita devolve em maiúsculas e o Webb mostra como vem; o Canis e o Laika têm o critério "Nome todo em maiúsculas" (Observação, doc 18, seção 4.1). Decidir se a razão social que vem da Receita entra como está, convertida ou marcada, quando o Webb entrar no Canis.

**Organização (só registro)**
- Vezen e Webb não têm Histórico, Desfazer nem Revisão. Na barra, o Vezen tem Receita e Investimento em TI e, em Salvo, Empresas, Listas e Personalizado; o Webb tem APIs, Scraper, Crawler e Dork Builder e, em Salvo, Pessoas, Empresas e Listas.
- O Webb marca na barra o que ainda não existe ("Crawler · Em breve"), com regra própria (`.nav-item.em-breve`).
- O Canis tem o cartão do usuário (Lia Campos, papel) no alto à direita; as subferramentas não têm usuários.

### 6.3 Sugestões para a revisão a fundo do Vezen e do Webb

Na ordem em que convém fazer, cada uma com comparação ao Canis antes de decidir:
1. Levar os dois ao Grin 3.38 (aprovação) e repetir a medição de estilos por papel.
2. Trocar o redesenho por `innerHTML` pelo morph e medir as transições de estado (pressionado, foco, abas, células marcadas) contra o Canis.
3. Ficha da empresa do Webb × ficha do Canis: estrutura, cabeçalho, blocos, chave e valor, rodapé, teclado (Esc, setas), página inteira. Desenhar como a ficha da Receita entra na ficha do Canis.
4. Listas do Vezen (Empresas e Listas) e do Webb (Lista de CNPJs, Salvos) × listas do Canis: cabeçalho, busca, filtros, colunas, ordenação, seleção e barra de seleção, paginação, ações da linha, menu do botão direito, células marcadas, exportação.
5. Formulários: análise em etapas do Vezen e Dork Builder do Webb × diálogos do Canis (rótulos, obrigatório, ajuda, mensagens de erro, larguras de campo, foco no primeiro erro).
6. Diálogos de confirmação (Excluir, Limpar cache, sair sem salvar) nas quatro: título, texto, botões, foco inicial, Esc.
7. Toasts: posição, ícone, Desfazer, tempo, empilhamento, por cima de drawer (3.35).
8. Formatos: dinheiro, datas e horas, números, percentuais, documentos fiscais (CNPJ, NIT, RUT, CUIT, RFC, RUC, EIN, VAT) nas quatro.
9. Textos: mesma ação com nomes diferentes (Exportar/Baixar, Nova análise/Nova empresa, Salvar, Limpar seleção), tom e "você".
10. Ícones: tabela de conceito → ícone nas quatro (Pessoas, Empresas, Listas, Exportar, Mais ações, Ajuda, Fonte, Confiança).
11. Tela inicial e tela de escolha do país: um padrão só.
12. Ajuda: estrutura igual nas quatro (linha da versão, índice alinhado, tour, atalhos, Sobre).
13. Tema escuro e Aparência (densidade, tamanho, contraste) nas quatro.
14. Celular (375, 520, 760 px): barra que vira drawer, tabelas, fichas, diálogos.
15. Mapeamentos para a integração: Confiança, métricas, fonte e segmentos (itens 24 a 27).

## 7. Lacunas do Grin anotadas

Em 22/12/2026, a pedido do dono do produto, o que mudou nas gavetas foi registrado no `BACKLOG.md` do Grin, seção Registro no drawer (commit local, sem publicar). Lá estão a estrutura do registro no drawer (860 px, avatar de 52 px contra 56 px da página inteira, ações só com ícone, menu de 260 px, abas com contador, rodapé com a posição), os blocos (verificação, ações, quebra de linha na tela estreita, bloco vazio com ações, ajuda de campo com `info` ou `help-circle`), o botão ligado com hover e a animação de 600 ms (fora da faixa de 140 a 320 ms do Grin), os formulários abertos pelo registro (480 px, legenda "* obrigatório", larguras de campo) e o morph do DOM. O dono do produto refina o Grin depois de igualar as ferramentas.

Continuam só aqui, porque não são da gaveta:
- Item "Em breve" na barra lateral (Webb).
- Formato de dinheiro para várias moedas (código ou símbolo).
- Já conhecidos: texto de Saúde 2 px mais alto nas linhas; ponto solto de `.page-meta` quando quebra a linha; cartão do tour com 4 botões desborda "Próximo".

A tela inicial e a troca de tela já têm regra obrigatória no Grin (seção 6.2, item 4, e seção 5, item 17): ali o trabalho é das ferramentas, não do Grin.

## 8. Próximas rodadas

Plano do dono do produto para 23/12/2026: seguir comparando e corrigindo as inconsistências entre as ferramentas e, ao fim do dia, subir as versões finais e refinar o Grin se precisar (a partir do `BACKLOG.md` do Grin).

Na próxima versão do Vezen e do Webb, acrescentar no `AGENTS.md` de cada um, logo depois do parágrafo da família do Canis, o aviso que aponta para este documento, com o mesmo texto do Laika e a seção 6 no lugar das seções 4 e 5.

1. Terminar a seção 5 (Canis ↔ Laika).
2. Vezen ↔ Canis e Webb ↔ Canis, pela lista da seção 6.3.
3. Entre subferramentas: Laika ↔ Vezen ↔ Webb no que as três têm (barra lateral, Limpar cache, Ajuda, tema, tabelas, toasts).
4. Só então documentar no Grin o resultado (componentes e regras), numa rodada própria, e passar todas para a nova versão do Grin juntas.

## 9. Diagnósticos

**Feitos em 22/12/2026:** versão do Grin carregada em cada ferramenta; estilos computados por papel nas quatro (seção 6.1); varredura das regras locais sobre classes do Grin nas quatro; blocos copiados (dados de exemplo e regras entre Canis e Laika; segmentos entre Canis, Laika, Webb e Vezen); troca de tela (o que anima em cada uma); layout da Ajuda nas quatro.

**Ainda não feitos** (cada um é barato com as receitas da seção 3 e tende a achar diferenças que a inspeção visual não acha):
- Estilos por papel nos estados hover, foco, pressionado e desabilitado, e em mais papéis: badge, estado vazio, toast, diálogo, drawer, menu, popover, dica, alerta, barra de seleção, paginação, chip, checkbox, rádio, segmentado. Medir sempre o mesmo elemento nas quatro (no Webb, um botão comum, não a ação dentro do campo).
- Transições de estado dentro de uma tela, quadro a quadro, nas quatro (abrir e fechar gaveta e diálogo, trocar pestana, salvar, desfazer, filtrar, marcar células).
- Textos: extrair todos os rótulos, títulos, mensagens de erro e textos de vazio e comparar entre ferramentas. O `check-tone` só pega o tom, não a divergência.
- Mensagens de erro de validação, texto por texto, contra `canis-dialogs.js` e `regras.js`.
- Teclado e foco: Tab, Esc, Enter, Alt+↑↓, Alt+Enter, foco depois de fechar diálogo, nas quatro.
- Tema escuro: repetir a medição de estilos.
- Acessibilidade: axe nas fichas e diálogos das quatro; `aria-pressed`, `aria-invalid`, `aria-describedby`, rótulo dos botões só com ícone.
- Larguras: 1280, 1440 e 1920 px com nomes longos; 375, 520 e 760 px no celular.
- Exportação do Laika com linhas novas: conferir no arquivo exportado que pessoas e valores adicionados saem no fim, com as colunas certas, e que importam no Canis.
- Critérios de detecção: contar os problemas por critério nos dados de exemplo nas duas ferramentas (devem bater com o doc 18).
- Rotina de comparação dos blocos copiados (hoje a sincronia depende de lembrar).
- Tours: estão congelados; não testar nem atualizar até o dono do produto pedir.

## 10. Restrições que continuam valendo

- Nada de dado real do Sirius em nenhum repositório. Nos testes do Webb, só a ficha fictícia.
- Nenhuma consulta a serviço externo nos testes: interceptar a rede (seção 3).
- Não tocar nos tours. Ações rápidas congeladas.
- Nenhuma automação (Actions, cron) nova sem perguntar.
- Nada de cópias de segurança ou restos de teste nas pastas dele: usar o scratchpad.
- Mensagens ao dono do produto em espanhol, curtas, sem códigos internos.
