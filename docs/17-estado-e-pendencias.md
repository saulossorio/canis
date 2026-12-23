# 17. Estado do projeto e pendências

Atualizado em 02/12/2026: o Canis Lite saiu desta pasta (virou o Laika, projeto à parte) e o Canis foi para o GitHub, com publicação no GitHub Pages. Leitura completa dos documentos 00 a 16 e do código em 23/10/2026.

Ponto de partida de cada sessão: leia este arquivo e o `CLAUDE.md`. Daqui se sabe o que existe, o que falta, o que bloqueia e onde está cada assunto, sem reler o projeto inteiro. Os detalhes continuam nos arquivos de origem; em divergência, valem eles. Ao terminar uma tarefa que mude o estado, atualize este arquivo.

## 1. Onde ler cada assunto

| Assunto | Onde |
|---|---|
| Visão, usuários, escopo, volume; papel do Canis e do novo EVE | 00 (seção "Canis e o EVE") |
| Nomes no código | 01 |
| Critérios de detecção do Canis e do Laika, lado a lado | 18 |
| Família de ferramentas (Canis, Laika, Vezen, Webb): o que é compartilhado, inconsistências abertas, achados e próximas revisões | 19 |
| Entidades, campos, listas controladas, restrições do banco | 02 |
| Regras de negócio (RN) e nível de cada problema de saúde | 03 (saúde em RN-SAU-002) |
| Requisitos e critérios de aceite | 04 |
| Navegação, listas, filtros, formulários, mensagens, tokens de cor, acessibilidade | 05 (cores em §9) |
| Login, papéis, matriz de permissões | 06 (matriz em §4) |
| LGPD, auditoria, incidentes | 07 |
| Layout de colunas, fluxo de importação, exportação | 08 |
| Stack, arquitetura, NFR, testes, ambientes | 09 |
| Migração do Sirius | 10 |
| Fatias S0 a S11, definição de pronto, revisão humana | 11 (§6, §7, §8) |
| Decisões e o status de cada uma | 12 (painel no topo) |
| Perguntas abertas | 13 |
| Chamados do Sirius e lacunas L-01 a L-21 | 14 (não ler inteiro: §1, §3, §4 e §6 bastam; o resto por ID). Os 175 têm decisão desde 02/12/2026 (D-59 item 18), com o motivo em cada item |
| Telas, campos, mensagens e dados fictícios do protótipo | 15 (telas em §6, campos e mensagens em §7, dados no Anexo A) |
| Plano do MVP, lotes de pendências, inconsistências | 16 (§2 fases, §9 lotes, §10 inconsistências, §14 método de porte) |
| Resumo para o dono do produto, sem siglas | `briefing/canis.md` |

## 2. Estado em 02/12/2026

| Parte | Situação |
|---|---|
| Especificação | Fundação DECIDIDA (Lote 1). Muitas regras do dia a dia seguem PROPOSTAS: ver seção 4 |
| Protótipo (`design/`) | Completo, em roxo, com os dados do Anexo A. Referência; não se edita |
| Laika (antes Canis Lite) | Projeto à parte desde 29/10/2026 (`Archive/Projects/laika`, repositório próprio). A pasta `lite/` saiu do Canis em 02/12/2026 |
| Regras (`codigo/src/lib/regras/regras.js`) | Listas, colunas, detecção de problemas, duplicados, gênero pelo nome, CNPJ, NIT, RUT, leitura de valores financeiros. Teste: 77 de 77 em 02/12/2026 (saíram as duas verificações do Lite) |
| App do Canis (`codigo/`) | Publicado em https://saulossorio.github.io/canis/ (site estático, a cada push na `main`). Só mostra o protótipo dentro do Next.js, com o Grin 3.14 (D-59): tokens, fontes e temas desde a 0.2.0; barra lateral, Ajuda, Tema e Aparência do Grin desde a 0.3.0; telas de lista com as medidas do Grin e sem barra superior desde a 0.4.0; painel e página do registro com as medidas do Grin, problemas no alto e navegação pela lista desde a 0.5.2 (formulários e diálogos ainda com o estilo do protótipo) (Next.js 16.4.6 desde 02/12/2026, versão com a correção de segurança). Sem banco, login, papéis, serviços, auditoria, idiomas, importação ou exportação reais. Não usa `regras.js` ainda |

### Como o app funciona hoje
- `src/app/page.tsx` carrega `src/ui/canis-client.tsx` só no navegador.
- `canis-client.tsx` instala os módulos de `src/prototype/` (React sem JSX, estado no navegador) na classe `App` e passa o modelo de tela para `src/ui/canis-view.tsx`.
- `canis-view.tsx` (186 KB) nasceu gerado de `src/ui/Canis.dc.html` por `tools/dc-to-tsx.py`; desde a 0.3.0 é editado à mão com as classes do Grin (D-59), sem o conversor. `src/ui/dc.ts` repete os ajudantes do runtime do Claude Design.
- Diferenças aprovadas em relação a `design/`: cores da marca, identificação da empresa opcional, barra superior recolhível (`src/prototype/README.md`).
- Dados de exemplo (06/12/2026): os registros do Anexo A mais a base gerada de `src/lib/exemplo/exemplo-base.js`, a mesma do Laika (cerca de 400 empresas e 2.200 pessoas). O navegador guarda só a diferença em relação ao exemplo (`canis-prototipo-db-v2`); Limpar cache a apaga (evento `grin:clear-cache`, Grin 3.22).
- Os dados do protótipo ainda usam "Evento (CxOs)" e um relacionamento por empresa, e só duas métricas financeiras (16 §10, itens 27 e 30).

### Ambiente desta máquina (02/12/2026)
| Item | Situação |
|---|---|
| Node.js | v26.12.1 |
| pnpm | Instalado |
| Dependências do projeto | Instaladas na cópia com git (`~/OpenClaw/OpenClawWorkspace-Lerdo/repos/canis/codigo`), nunca no Proton |
| Git | Repositório público `saulossorio/canis`. A cópia com git fica em `~/OpenClaw/OpenClawWorkspace-Lerdo/repos/canis`; os commits chegam sozinhos ao Proton, e o que muda no Proton o agente Lerdo leva ao GitHub depois de perguntar (`~/OpenClaw/CLAUDE.md`) |
| Docker | Não instalado. Necessário para Postgres local, Mailpit e testes de integração |
| psql | Instalado (só o cliente confirmado) |
| Playwright | Não instalado |
| Pasta | Proton Drive é a base dos documentos; build e dependências só na cópia com git |

### Estrutura da pasta (reorganizada em 23/10/2026)
`docs/` especificação; `briefing/` resumo e especificação v0.1; `design/` protótipo; `codigo/` app, regras e ferramentas; `.github/workflows/pages.yml` publica no GitHub Pages. Comandos rodam dentro de `codigo/`. `src/lib/regras/testar.cjs` lê `../docs` a partir de `codigo/`.

## 3. O que falta para o MVP

Ordem de 16 §2 e 11 §6. Nada abaixo começou, salvo onde indicado.

| Fase | Conteúdo | Situação |
|---|---|---|
| F1 Repositório e ambientes | Git, repositório remoto, integração contínua, ambiente local com um comando (app, tarefas, Postgres, Mailpit), demonstração hospedada | Em parte (02/12/2026): repositório no GitHub, publicação automática no Pages com o teste das regras. Falta Docker, Postgres e Mailpit |
| F2 Fundação (S0) | Estrutura de módulos, Drizzle e migrações, Better Auth com convite, chave de acesso e senha com segundo fator, papéis por módulo, auditoria por campo, idiomas (pt-BR, en, es), tokens, hooks de 11 §5 | Liberada: todas as decisões dela estão DECIDIDAS |
| F3 Núcleo (S1 a S9) | Empresas, pessoas, vínculos, busca e filtros, saúde e revisão, ciclo de vida, notas e histórico, exportação, configurações | Bloqueada pelas decisões da seção 4 |
| F4 Complementares (S9a a S9c) | Soluções, comunidades, eventos e prêmios | Bloqueada em parte (seção 4) |
| F5 Importação e mescla | Assistente do Gestor, carga completa do Admin, mescla manual | Decidida; depende de F3 e F4 |
| F6 Endurecimento | Desempenho, acessibilidade, segurança, pacote da TI | Depende de F3 a F5 |
| F7 Demonstração | Apresentação à empresa e à TI | Depende de F6 |

Método de cada tela (16 §14): plano curto aprovado, porte para TypeScript com a mesma marcação, dados fictícios primeiro, comparação lado a lado com o protótipo, depois serviço e banco com permissão e auditoria.

## 4. Decisões que bloqueiam a construção

Só se implementa o que está DECIDIDO (`CLAUDE.md`). Situação no painel de 12 em 23/10/2026:

| Fatia | Decididas | Ainda PROPOSTAS |
|---|---|---|
| S0 Fundação | D-04, D-05, D-06, D-38, D-39, D-44, D-45, D-46, D-47, D-48, D-51 | Nenhuma |
| S1 Empresas | D-08, D-09, D-10 | D-17 (moeda, fonte, confiança e porte; as métricas estão decididas), D-18 (selos derivados), D-24 (formatos) |
| S2 Pessoas | D-09, D-28 (relacionamento da pessoa) | D-11 (afiliação e vínculo), D-12 (histórico de e-mail), D-13 (domínios pessoais), D-16 (gênero e saudação) |
| S3 Vínculos | | D-11, D-15 (aviso de tipo e nível) |
| S4 Busca e filtros | D-56 (busca avançada) | D-34 (tabelas), D-35 (filtros) |
| S5 Saúde e revisão | D-26 | D-14 (duplicados), D-27 (saúde) |
| S6 Ciclo de vida | | D-25 (status), D-29 (arquivo e exclusão), D-42 (supressão) |
| S7 Notas e histórico | D-44 | D-23 (notas) |
| S8 Exportação | D-30 | D-32 (regras de exportação) |
| S9 Configurações | D-26 | D-13 |
| S9a Soluções | | D-53 (campos dependem de Q-32) |
| S9b Comunidades | D-21 | |
| S9c Eventos e prêmios | | D-19, D-20, D-22 |
| Telas em geral | D-57 (protótipo é a base) | D-33, D-36, D-37 (navegação, formulários, mensagens). O protótipo já segue as recomendações; falta a aprovação formal |
| Outras | D-01, D-02 em parte, D-54, D-55, D-58 | D-03 (releases), D-07 (aprovações), D-40, D-41, D-43, D-50 (migração), D-52 (avisos por e-mail: entra no MVP?) |

Proposta registrada em 23/10/2026: apresentar ao dono do produto um lote com as PROPOSTAS de S1 a S8 e das telas em geral, em tabela (item, opções, recomendação, impacto), para aprovação em bloco com exceções (16 §9, Lote 5).

## 5. Outras pendências

### Em teste desde 22/12/2026 (versão 0.8.67)
- Padronização com o Laika, o Vezen e o Webb: o que já está igual, as inconsistências abertas (Canis ↔ Laika no 19, seção 5; Vezen e Webb na seção 6), as lacunas do Grin e os diagnósticos que faltam estão em `docs/19`. O Laika 1.34.0 (no ar em 22/12/2026) tem os botões das abas do Canis. O que mudou nas gavetas está registrado no `BACKLOG.md` do Grin, sem publicar. Próxima a decidir: posição de "Verificado em". Plano para 23/12/2026: seguir corrigindo e, ao fim do dia, o dono do produto sobe as versões finais e refina o Grin.
- Botões com o .btn do Grin e estado verificado com aria-pressed, iguais ao Laika 1.33.0 (D-59 item 82). Levar ao Grin a regra do botão ligado com o mouse em cima.
- Ficha da pessoa com os blocos Empresa e cargo e Relacionamento (campo Tipo, com o relacionamento da empresa abaixo), igual ao Laika 1.32.0 (D-59 item 81).
- Ficha igual à do Laika 1.31.0: Verificar tudo como ícone ao lado de Mais ações, subtítulo único, imagem de 52 px, abas com contador (Eventos inclusive) e textos curtos (D-59 item 80).
- Menus com o item do Grin e Site no tamanho dos valores, iguais ao Laika 1.30.0 (D-59 item 78). Validação de nome, e-mail, identificação, site e LinkedIn pelas regras compartilhadas, com os textos do Laika (item 79). Diferenças de critério que faltam: `docs/18`, seção 6, itens 2, 3, 4 e 6.
- Cabeçalho de pessoas e empresas sem Última atualização, Porte e Verificar; Verificar tudo no menu Mais ações (D-59 item 77). Igual no Laika 1.29.0.
- Cabeçalho da empresa sem Contatos no Canis (D-59 item 76): o número fica na aba Pessoas.
- Registro em página inteira com o componente do Grin 3.38 (D-59 item 75): falta o dono do produto ver no site.
- Menu do botão direito (D-59 itens 64, 67 e 69): no Grin 3.34, no Canis, no Laika e no Vezen desde 20/12/2026 (item 71). Com várias linhas marcadas, as ações levam o nome do registro, só no Canis (item 72).
- Borda animada das células copiadas (item 70): falta o dono do produto ver no site.
- A perguntar: fora da Revisão, a ficha ainda mostra Verificar tudo em Problemas (o Verificar do cabeçalho foi para o menu Mais ações na 0.8.63). O dono do produto disse que o Canis é uma base de dados e não deve empurrar a pessoa a limpar dados, mas só pediu a retirada do botão do rodapé (itens 65 e 66).
- Ações rápidas: congeladas e fora da Revisão desde 20/12/2026 (item 74). Não retomar sem pedido do dono do produto.
- Eventos: faltam a presença em lote e a retirada de participante.
- Tour guiado: com falhas, não mexer até o dono do produto pedir.

### Inconsistências abertas de 16 §10
Abertas: 1 a 5, 7 a 13, 15, 17 a 23, 27 e 30. Fechadas: 6, 14, 16, 24, 25, 26, 28, 29 e 31.
- 27: o protótipo usa "Evento (CxOs)" e um relacionamento por empresa. Ao portar, usar as listas de `regras.js`.
- 30: aba Dados financeiros e diálogo de valor com só duas métricas. Ajustar com plano aprovado.
- 12: Q-37 a Q-51, propostas em 14 §4, ainda não estão em 13 (Lote 8).

### Perguntas abertas que importam para o MVP
| Pergunta | Bloqueia |
|---|---|
| Q-08 Lista de tipos de cargo | Lista inicial; sai provisória e editável (16 §1, item 6) |
| Q-21 Cotas de patrocínio | Lista inicial de eventos; sai provisória |
| Q-53 Padrões da TI e domínio de e-mail | Hospedagem da demonstração e envio de convites |
| Q-13 Quem faz a revisão humana | Áreas sensíveis antes da demonstração |
| Q-32 Campos das soluções | S9a |
| Q-09 "Ocultar linhas" | Detalhe de tabela |
| Q-36 Consulta de CNPJ por API | R1, não o MVP |
| Q-56 Estimativa automática de valores financeiros | Depois do MVP |

Lacunas de criticidade alta de 14 §4 (L-01 a L-06, L-08, L-14) seguem abertas; só bloqueiam as fatias que tocam cada tema (16 §1, item 7). L-04 e L-06 já foram em parte resolvidas por D-28 e D-17.

### Lote 2 (teste do protótipo com a equipe)
Não há registro de que o teste de 15 §8 tenha sido feito. Anotações, quando vierem, são classificadas em ajuste de tela, regra nova ou fora do escopo.

### Onde se trabalha
Só no Claude Code, nesta pasta. Desde 23/10/2026, por decisão do dono do produto, não se mantém cópia no projeto do claude.ai, e nada precisa ser subido lá.

## 6. Perguntas feitas ao dono do produto em 23/10/2026, sem resposta

1. Respondida em 02/12/2026: o projeto inteiro vai para o GitHub, com publicação no Pages, e a cópia com git fica com o agente Lerdo, como os outros projetos.
2. Dependências: instaladas em 02/12/2026 na cópia com git. Docker Desktop: falta autorização.
3. O teste do protótipo com a equipe foi feito? Há anotações?
4. Ordem proposta: ambiente, lote de decisões do núcleo, alinhar o protótipo ao que já foi decidido (itens 27 e 30), fundação, depois a tela de Empresas.

## 7. Próximos passos

Decisão do dono do produto em 04/12/2026: o Canis segue em fase de teste, só no GitHub (código e Pages), com dados fictícios. Servidor e banco ficam para depois; se um dia precisar, o dono do produto tem hospedagem na Hostinger (plano a confirmar).

0. Grin (D-59): etapas seguintes, tela por tela, separando o que o Grin já tem, o que pode ir para o Grin e o que fica só no Canis, discutido antes com o dono do produto.
   Chamados decididos que faltavam no protótipo (03/12/2026): "é qualquer de" no filtro de texto e país da empresa no catálogo de soluções entraram na 0.8.1, e o aviso "Empresa sem CIO" (RN-EMP-012, só o tipo de cargo CIO conta) na 0.8.2. Seguem abertos: formulários e diálogos no estilo do Grin, os 8 recursos do Canis que podem ir para o Grin, e na lacuna L-03 o CIO temporário, a TI terceirizada e a recuperação judicial.
   Formulários no Grin (04/12/2026, versão 0.8.3): Pessoa e Empresa na gaveta do Grin (480 px) e campos de formulários e diálogos com as classes do Grin (D-59 item 23). Diálogos com as medidas do Grin (480 px) na 0.8.4 (D-59 item 24). Próximo: a conversa sobre os 8 recursos do Canis que podem ir para o Grin.
   Recursos do Canis que vão para o Grin (aprovado em 04/12/2026, D-59 item 25): filtros por tipo de campo e busca avançada E/OU; indicador de saúde; máscaras por país (telefone, identificação); campo de data com calendário; opção "Criar" no combobox; na tabela, colunas redimensionáveis, segunda ordenação, linhas esqueleto e trecho buscado destacado. Ficam só no Canis: paleta de comandos (o dono do produto não a quer no Grin), painéis empilhados, selos de eventos, aviso no alto do registro, vínculos e "Ver como". No Grin desde 04/12/2026: 3.12 (opção Criar no combobox, campo de data, segunda ordenação, largura das colunas e linhas de carregamento) e 3.13 (máscaras de telefone e identificação, filtro por campo com operadores por tipo, indicador de saúde). A busca avançada E/OU foi deixada de lado pelo dono do produto em 04/12/2026, depois de ver três variantes (blocos, filtros na barra, frase): não seguir com ela sem novo pedido. O Canis está no Grin 3.38 (0.8.61, 20/12/2026) e usa a aparência desses componentes do Grin desde a 0.8.6 (D-59 item 27); o comportamento continua o do Canis. Na 0.8.7 (05/12/2026) entraram as correções do dono do produto na lista e no registro (D-59 item 28). Página inicial: a do Canis está feita (busca e atalhos, D-59 item 40; desde a 0.8.39 com o cabeçalho na posição de todas as telas, D-59 item 54). Desde a 0.8.39 vale a regra de tom do Grin, conferida por `pnpm check:tone` (D-59 item 54); faltam a recomendação de página inicial e do movimento na troca de tela nos padrões do Grin e as páginas do Laika, do Vezen e do Webb, ainda em escolha de modelo com o dono do produto. Duplicados saiu da barra lateral na 0.8.13 e voltou na 0.8.41, abaixo de Revisão, como no Laika, com filtro Tipos de duplicado; o diálogo de comparação da Revisão (0.8.14, D-59 item 36) foi retirado e o aviso leva à tela (D-59 item 55). A mescla foi decidida em 17/12/2026 e está na 0.8.44 (D-59 item 58). As regras gerais dessas correções foram para o Grin 3.15, e Canis (0.8.8), Laika e Vezen estão nessa versão (D-59 item 29). O redesenho do Vezen Personalizado segue pausado pelo dono do produto.
   Melhorias trazidas do Laika, na ordem combinada: Revisão (0.5.0), painel do registro (0.5.2) e tela Dados financeiros (0.6.0) e Duplicados (0.7.0) feitos; quantidades na barra lateral testadas na 0.5.3 e retiradas na 0.5.4 (D-59 item 13). A lista combinada está completa.

   Padronização da família (22/12/2026): seguir `docs/19`, seções 5, 6.3 e 8, uma inconsistência por vez, com comparação e decisão do dono do produto antes de corrigir.

1. Receber as respostas da seção 6 (2 a 4).
2. F1: Docker e ambiente local com um comando.
3. Lote de decisões do núcleo (seção 4), registrado em 12, 13 e nos arquivos afetados.
4. Alinhar os dados e listas do protótipo em `src/prototype/` às decisões de relacionamento e métricas (itens 27 e 30), com plano aprovado.
5. F2 Fundação, em paralelo ao lote de decisões, porque não depende dele.
6. Porte da tela de Empresas (S1), depois Pessoas (S2) e seguintes, uma por vez.
