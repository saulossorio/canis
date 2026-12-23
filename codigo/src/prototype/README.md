# Módulos do protótipo

Copiados do protótipo do Claude Design (`design/Canis_ Sistema web de eventos/`), sem alteração, salvo as mudanças
aprovadas pelo dono do produto listadas abaixo e em `docs/16`, seção 10.
Guardam o estado, as regras, os dados fictícios e as partes da tela que o protótipo monta em
código. A tela principal é `src/ui/canis-view.tsx`. Foi gerada de `src/ui/Canis.dc.html` e, desde a 0.3.0, é editada à mão
com as classes do Grin (D-59); `Canis.dc.html` fica só como registro do template com as mudanças aprovadas até então.

| Arquivo | Conteúdo |
|---|---|
| `canis-data.js` | Dados fictícios do Anexo A (docs/15) e listas controladas; desde a 0.8.29, `seed(cnpjDV)` soma a base de exemplo de `src/lib/exemplo/exemplo-base.js`, compartilhada com o Laika |
| `canis-core.js` | Regras puras: datas, CNPJ e outras identificações, e-mail, saúde do registro |
| `canis-app.js` | Estado, rotas, ações, desfazer, avisos e exportação |
| `canis-lists.js` | Listas, filtros e colunas |
| `canis-records.js` | Detalhe dos registros e abas |
| `canis-forms.js` | Formulários |
| `canis-dialogs.js` | Diálogos e paleta de comandos |

## Mudanças aprovadas sobre o protótipo

| Data | Arquivos | Mudança |
|---|---|---|
| 21/10/2026 | `canis-forms.js`, `canis-core.js`, `canis-lists.js` | Identificação da empresa opcional (RN-EMP-001): CNPJ e identificação sem asterisco; vazios, o formulário avisa "Sem CNPJ, fica mais difícil achar duplicados" e salva; a saúde mostra "Sem identificação" (Atenção); o filtro Situação da identificação ganhou esse valor (`docs/16` §10, item 29) |
| 02/12/2026 | `canis-app.js`, `canis-lists.js` | Como no Laika (D-59, versão 0.5.0): Revisão com menu de tipos de problema agrupado por nível e abas Pessoas e Empresas; Módulo e Problemas fora do padrão; Saúde na tabela só com ícone e texto; células com problema marcadas e quantidade no cabeçalho (campo `prob` das colunas); cabeçalho de menu com ícone e cor do nível |
| 02/12/2026 | `canis-app.js`, `canis-lists.js`, `canis-records.js` | Grin (D-59), etapa 3: `st.btn` e `st.badge` com as medidas do Grin; tabela das listas sem fonte, recuo e bordas próprios (vêm de `.table`), densidade da lista seguindo o painel Aparência quando não escolhida; barra lateral com o grupo Gestão (Revisão e Arquivo) e Configurações no rodapé |
| 02/12/2026 | `canis-app.js` | Grin (D-59): tema e tamanho da fonte saem do menu do usuário e passam ao painel Aparência do Grin, no rodapé da barra lateral; `applyPrefs` deixa de mudar o tema e a fonte |
| 21/10/2026 | `canis-records.js` e `src/ui/Canis.dc.html` | Barra superior recolhível: a seta no canto da barra recolhe, a seta no alto da barra lateral traz de volta, e o navegador lembra a escolha. A tela passa a ser gerada da cópia do template em `src/ui/` (`docs/16` §10, item 31) |
| 03/12/2026 | `canis-core.js`, `canis-lists.js` | Chamados decididos (versão 0.8.1): operador "é qualquer de" nos filtros de texto (RF-GER-005), com vários valores separados por vírgula, ponto e vírgula ou quebra de linha; filtro "País da empresa" no catálogo de soluções (SIR-132) |
| 03/12/2026 | `canis-core.js`, `canis-app.js` | Aviso "Empresa sem CIO" (RN-EMP-012, versão 0.8.2): nível Atenção, calculado pelas pessoas ativas com vínculo atual de tipo CIO, só em empresas ativas com relacionamento Evento |
| 04/12/2026 | `canis-forms.js`, `canis-records.js` | Grin (D-59 item 23, versão 0.8.3): formulário no painel lateral com a largura da gaveta do Grin (480 px) e cabeçalho 20/24 px; campos sem estilo próprio (as classes do Grin dão a aparência); escolha de vários valores marcada como `multi` |
| 04/12/2026 | `canis-records.js` | Grin (D-59 item 24, versão 0.8.4): diálogos com 480 px, cantos `--radius-xl`, cabeçalho 24/20/4/24 px sem linha, corpo 8/24/24 px e rodapé só com botões |
| 04/12/2026 | (nenhum) | Grin 3.14 copiado para `src/grin/` (versão 0.8.5); os módulos do protótipo não mudam |
| 04/12/2026 | `canis-app.js`, `canis-forms.js`, `canis-lists.js` | Grin (D-59 item 27, versão 0.8.6): saúde com `cls` (`.health` + tom) e problemas com `tone`; calendário com `today` e `selected` no lugar de estilo; filtro com `disabled`; opção Criar com `create` e sem ícone |
| 05/12/2026 | `canis-app.js`, `canis-forms.js`, `canis-lists.js`, `canis-records.js` | D-59 item 28 (0.8.7): sem densidade, escopo de status, visualizações e código do registro na lista; Não contatar em vermelho; abas do Grin |
| 05/12/2026 | `canis-core.js`, `canis-app.js`, `canis-forms.js`, `canis-lists.js`, `canis-records.js`, `ui/exit.tsx` | D-59 itens 34 e 35 (0.8.13): verificação por área (`AREAS`, `verificar`, `vf`), ações em cada aba, pessoas que saíram em `details.disclosure`, cartões em `.stat-grid`, Revisão com filtros do módulo, saída animada das camadas e popovers (`ExitList`) |
| 05/12/2026 | `canis-core.js`, `canis-app.js`, `canis-dialogs.js`, `canis-forms.js`, `canis-records.js` | D-59 item 36 (0.8.14): `vfStyle` e `vfAll` (verde da marca e pulso `canis-verified`), diálogo `dupCompare` com campo `table` e `dupCompareData` |

- 0.8.31 (06/12/2026): `canis-lists.js` ganhou `cfg_historico` (tela Histórico, rota `#/historico`); `canis-records.js` põe Histórico no rodapé da barra lateral.
- 0.8.38 (13/12/2026): `canis-app.js` ouve `grin:clear-cache-check` (Grin 3.24) para o diálogo de confirmação do Limpar cache, que agora apaga tudo o que começa com `canis-`.
- 0.8.39 (14/12/2026): regra de tom do Grin (D-59 item 54). Textos da tela reescritos em `canis-app.js`, `canis-core.js`, `canis-data.js`, `canis-dialogs.js`, `canis-forms.js`, `canis-lists.js` e `canis-records.js`, com o mesmo sentido; `pnpm check:tone` confere.
- 0.8.41 (17/12/2026): Duplicados de volta na barra lateral (D-59 item 55). `canis-records.js`: item Duplicados no grupo Gestão, filtro Tipos de duplicado e chip do grupo vindo da Revisão em `dupsVM`; sai `dupCompareData`. `canis-app.js`: ação do aviso de duplicado vira Ver em Duplicados (`verDup`). `canis-dialogs.js`: sai o diálogo `dupCompare`.
- 0.8.42 (17/12/2026): `canis-lists.js`: Ranking por país (D-59 item 56), posição calculada sobre os valores filtrados. `canis-app.js`, `canis-data.js`, `canis-records.js`: saem os registros de preenchimento e o interruptor.
- 0.8.43 (17/12/2026): `canis-records.js`: `rec_edicoes` e `rec_comunidades` (D-59 item 57). `canis-dialogs.js`: `participanteAdd`, `membroAdd` e `edicaoForm`. `canis-lists.js`: Nova edição abre o formulário na gaveta.
- 0.8.44 (17/12/2026): Canis igual ao Laika em Revisão e Duplicados (D-59 item 58). `canis-core.js`: problemas `dup_*` por motivo, `semIdent` com rótulo por país, sai `identND`, `sexoDoNome`. `canis-app.js`: pilha de desfazer e refazer (`mutate`, `undoLast`, `redoLast`, atalhos), ações `mesclar`, `generoTrocar`, `relTirar`, `relAcrescentar`; sai `verDup`. `canis-dialogs.js`: diálogo `mesclar`. `canis-lists.js`: Revisão com Observação; botões de desfazer e refazer. `canis-forms.js`: campo `merge`.
- 0.8.45 (18/12/2026): Segmento e Subsegmento no lugar da Categoria (D-59 item 59). `../lib/segmentos.js`: as tabelas. `canis-core.js`: `segmentos`, `segNomes`, `segTexto`, `segAntigo`, `segDaCnae` e os problemas `segAntigo`, `segmentoPelaCnae`, `segmentoDiferenteCnae`. `canis-app.js`: ação `segPelaCnae` e conversão das empresas salvas. `canis-data.js`: empresas com `segmento`, `subsegmento`, `cnae` e `segmentoRevisar`; sai a lista Categoria. `canis-forms.js`, `canis-lists.js`, `canis-records.js`, `canis-dialogs.js`: segmento nos formulários, colunas, filtros, ficha e mescla.
- 0.8.46 (18/12/2026): `canis-lists.js`: no menu Filtro, o campo em uso mostra o resumo do filtro (`C.filterSummary`) no lugar de "em uso" (D-59 item 60).
- 0.8.47 (18/12/2026): Grin 3.28. `canis-records.js`: `ajudaVM` e o item Ajuda no rodapé (`side.ajuda`); rota `ajuda` em `canis-app.js`; `canis-view.tsx`: `AjudaTexto` (índice à esquerda) e sai o painel `.help-menu` (D-59 item 61).
- 0.8.48 (18/12/2026): logo trocado com o do Vezen em `../ui/canis-view.tsx` (`CanisMark`) e `../app/icon.svg` (D-59 item 62).
- 0.8.49 (19/12/2026): células marcadas (Grin 3.32, D-59 item 63). `canis-lists.js`: `cellText`, `syncCells` e `onCells`, ligados em `../ui/canis-client.tsx`; o nome vira botão que abre o registro e a linha deixa de abrir com um clique. `canis-records.js`: seção Listas e células e atalhos na Ajuda.
- 0.8.50 (19/12/2026): `canis-lists.js`: `cellMenu` (menu do botão direito) e `cellsText`; `rowActions` com grupos `copy` e `more`; saem os ícones da linha ao passar o mouse (D-59 item 64).
- 0.8.51 (19/12/2026): `canis-records.js` e `canis-app.js`: Verificar tudo e ir para o próximo, e Alt+Enter, só na Revisão (D-59 item 65).
- 0.8.52 (19/12/2026): sai `confirmNext` (Verificar tudo e ir para o próximo e Alt+Enter) de todo o app (D-59 item 66).
- 0.8.53 (19/12/2026): `canis-lists.js`: `rowActions` só com ver e editar; `canis-app.js`: `derive` guarda o resultado até o próximo `save` (D-59 item 67).
- 0.8.54 (19/12/2026): `canis-app.js`: `healthVM` com `cell` e `healthPeek`; nas listas, Saúde é texto e não botão (D-59 item 68).
- 0.8.55 (20/12/2026): `canis-lists.js`: a linha do menu do botão direito fica marcada, sem o nome no menu; Ações rápidas só para quem edita (D-59 item 69).
- 0.8.56 (20/12/2026): `canis-lists.js`: a cópia pelo menu chama `Grin.markCopied` (D-59 item 70).
- 0.8.57 (20/12/2026): `canis-lists.js`: sai `cellMenu`; as ações da linha vão para o menu do Grin em `grin:cellmenu` (D-59 item 71).
- 0.8.58 (20/12/2026): `canis-lists.js`: com células de várias linhas marcadas, as ações do menu do botão direito levam o nome do registro (D-59 item 72).
- 0.8.59 (20/12/2026): `canis-lists.js`: a coluna de ações é sempre a última (D-59 item 73).
- 0.8.60 (20/12/2026): `canis-lists.js`: sai a coluna Ações rápidas da Revisão (D-59 item 74).
- 0.8.62 (20/12/2026): `canis-records.js`: sai Contatos no Canis do cabeçalho da empresa; o número fica na aba Pessoas (D-59 item 76).
- 0.8.63 (22/12/2026): `canis-records.js`: o cabeçalho de pessoas e empresas fica sem Última atualização, Porte e o botão Verificar (saem `vfAll` e `ultimaAtu`); `canis-lists.js`: Verificar tudo no topo do menu Mais ações (D-59 item 77).
- 0.8.67 (22/12/2026): `canis-records.js` (`P.B` com a classe do Grin, `cls`, `xs` e `pressed`; `vfStyle` só com a animação), `canis-view.tsx` (botões com `className`, `aria-pressed` e `.help-button`), `globals.css` (botão ligado com o mouse em cima).
- 0.8.66 (22/12/2026): `canis-records.js` (blocos Empresa e cargo e Relacionamento na ficha da pessoa; seções de formulário sem campos não aparecem), `canis-forms.js` (seção Relacionamento com o campo Tipo), `canis-core.js` (área de verificação Relacionamento).
- 0.8.65 (22/12/2026): `canis-records.js` (abas, Eventos com contador, subtítulo único, imagem 52 px, `vfAll` para o ícone Verificar tudo), `canis-lists.js` (Verificar tudo sai do menu), `canis-view.tsx` (ícone Verificar tudo e subtítulo cinza), `globals.css` (ícones do cabeçalho 18 px). D-59 item 80. Também: `premiosBadge` (ícone de prêmio no cabeçalho), Patrocinador com tom info, `tip` com largura opcional.
- 0.8.64 (22/12/2026): `canis-app.js` e `canis-view.tsx`: itens do menu com as classes do Grin (`.menu-item`, `.menu-separator`); `canis-records.js`: menu Mais ações com 260 px; `canis-core.js`: `validateIdent`, `emailOk`, `validateName`, `normLinkedIn` e `normSite` usam as funções de `regras.js` (D-59 itens 78 e 79).
- 0.8.61 (20/12/2026): registro em página inteira do Grin 3.38 (D-59 item 75). `canis-records.js`: `recordLayer` passa `page` (posição, atalhos, Fechar) e `square`; `layer` deixa o cabeçalho e as margens da página para `.record-page` (`bodyCls`). `canis-app.js`: `sheetList`, `moveSheet` e Alt+↑ ↓ valem também na página inteira. Texto da Ajuda sobre Alt+↑ ↓ atualizado.
