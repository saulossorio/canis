# 05. UX e UI

Status geral: princípios DECIDIDOS na v0.1. Padrões detalhados PROPOSTOS (D-27, D-33 a D-40).

## 1. Princípios
Da v0.1, mantidos:
1. Experiência corporativa moderna, inspirada em Notion e ClickUp.
2. Paleta corporativa minimalista.
3. Elementos de ação sempre visíveis e consistentes em tamanho e cor.
4. Transições suaves, nunca lentas.
5. Acessibilidade obrigatória, sem sobrecarregar a interface.
6. Tema claro e tema escuro.
7. Erros explicam o problema com clareza.
8. Largura dos campos proporcional ao conteúdo esperado.
9. Campos obrigatórios identificáveis antes de clicar em Salvar.
10. Busca e filtros sempre visíveis e fáceis de desfazer.

Acrescentados:
11. **Desfazer vale mais que confirmar.** Ações reversíveis acontecem na hora com opção de desfazer. Confirmação só para o irreversível.
12. **Um problema, um lugar.** A saúde do registro concentra todos os avisos em um indicador (RN-SAU-001).
13. **O estado da tela vive no endereço.** Filtros, busca, ordenação e registro aberto ficam na URL: dá para compartilhar e o botão voltar funciona.
14. **Teclado primeiro.** Tudo o que se faz com mouse também se faz com teclado.

## 2. Navegação
**PROPOSTO (D-33).** Barra lateral recolhível. A barra superior também pode ser recolhida, a pedido do dono do produto em 21/10/2026: no Canis as duas recolhem, pela seta no canto da barra, que volta pela seta no alto da lateral (16 §10).

| Área | Itens |
|---|---|
| Principal | Pessoas, Empresas, Soluções, Eventos, Comunidades, Painel (R3) |
| Rodapé da barra | Revisão (com contador de Críticos), Importações (R2), Arquivo, Configurações (só Admin) |
| Topo | Busca global e paleta de comandos (Ctrl+K ou Cmd+K), menu do usuário (idioma, tema, tamanho da fonte, avisos de alteração, sessões, sair) |

O Arquivo fica no rodapé, pequeno e discreto, como pede a v0.1 (RN-ARQ-001).

## 3. Listas e tabelas
**PROPOSTO (D-34).**

| Recurso | Comportamento |
|---|---|
| Paginação | No servidor, 50 linhas por página (25, 50 ou 100). Contagem exata até 10.000, acima disso "mais de 10.000" |
| Ordenação | Clique no cabeçalho. Shift+clique adiciona ordenação secundária |
| Colunas | Mostrar, ocultar, reordenar e redimensionar. Preferências salvas por usuário e por lista |
| Cabeçalho e primeira coluna | Fixos ao rolar |
| Densidade | Confortável ou compacta |
| Ações na linha | Ao passar o mouse ou focar: Ver, Editar, Copiar, Vincular ou Desvincular. Menu "Mais" com as demais |
| Copiar | Copia e-mail, link ou código do registro. Nunca duplica o registro, o que quebraria a unicidade |
| Seleção | Caixa de seleção por linha e "selecionar todos os resultados" |
| Ações em lote | R1: arquivar, exportar selecionados. R2: adicionar a evento, adicionar a comunidade |
| Coluna de saúde | Indicador de RN-SAU-003, ordenável e filtrável |
| Visualizações | Pré-definidas no R1 ("Sem empresa", "Críticos", "Verificados há mais de 2 anos"). Pessoais no R2 |
| Ocultar linhas | Pedido da v0.1 sem definição clara. ABERTO (Q-09) |

## 4. Filtros e busca
**PROPOSTO (D-35).**

### Filtros
- Botão "+ Filtro" no topo da tabela abre o painel de filtros (v0.1).
- Cada filtro ativo vira um chip visível: "Status: Ativo ×". O "×" remove só aquele filtro.
- "Limpar tudo" aparece quando há dois ou mais filtros.
- Operadores por tipo de campo:

| Tipo | Operadores |
|---|---|
| Texto | contém, é, não é, é qualquer de (vários valores), está vazio, não está vazio |
| Lista | é qualquer de, não é, está vazio, não está vazio |
| Data | antes de, depois de, entre, últimos N dias, está vazio |
| Número | igual, maior que, menor que, entre, está vazio |

- "Está vazio" atende o requisito da v0.1 de filtrar valores em branco (pessoas sem empresa, sem evento, sem comunidade).
- Cada módulo tem seu conjunto de filtros alinhado ao modelo de dados.

### Busca avançada (D-56, RF-GER-005)
- O painel de filtros aceita grupos: condições unidas por E dentro do grupo e por OU entre grupos, com um nível de aninhamento.
- Condições sobre entidades relacionadas, no módulo de origem: empresa pelas pessoas e pelos vínculos dela (por exemplo, nenhuma pessoa ativa com cargo de TI de nível 1), pessoa pela empresa atual, ambos pela participação em edições.
- Filtrar por um campo não exige que a coluna esteja visível.
- A condição e o grupo aparecem como chips, e a busca inteira pode ser salva como visualização (RF-GER-003).
- Contagem agrupada por um campo de lista sobre o resultado filtrado (RF-GER-006), exibida acima da tabela e incluída na exportação.
- Não existe campo para escrever SQL: ver D-56.

### Busca na lista
- Campo de busca fixo no topo de cada lista.
- Começa com 2 caracteres, espera cerca de 300 ms após a digitação.
- Ignora acentos e maiúsculas.
- Pessoas: nome, sobrenome, e-mail atual e histórico, empresa atual, código.
- Empresas: nome comercial, razão social, identificação, domínio, código.
- Mostra o número de resultados ("128 pessoas") e destaca o trecho encontrado.
- Busca vazia volta à lista completa, com os filtros mantidos.

### Busca global
Paleta de comandos (RF-GER-001): resultados agrupados por tipo, navegação por setas, Enter abre.

## 5. Detalhe do registro
**PROPOSTO (D-36).**
- Abre como painel lateral a partir da lista (espiar e editar rápido) ou como página inteira (endereço próprio).
- **Cabeçalho:** nome, código, status, saúde, "Atualizado em", "Verificado em", botões Editar, Confirmar dados, Seguir (R2), Mais ações.
- **Abas da pessoa:** Dados, Vínculos, Eventos, Comunidades, Notas, Histórico.
- **Abas da empresa:** Dados, Pessoas, Ex-funcionários, Soluções, Dados financeiros, Eventos, Notas, Histórico.
- Estados vazios explícitos em cada aba (seção 8).

## 6. Formulários
**PROPOSTO (D-36).**

### Regras
- Salvamento explícito com botão Salvar. Sem salvamento automático, porque validação e auditoria acontecem por salvamento.
- Campos obrigatórios com asterisco e a legenda "* obrigatório" no topo do formulário, visíveis antes de qualquer validação (v0.1).
- Validação ao sair do campo e ao salvar. Ao salvar com erros, aparece um resumo no topo com links para cada campo.
- Avisos (não bloqueantes) aparecem abaixo do campo em estilo diferente dos erros.
- Aviso de alterações não salvas ao sair.
- Ctrl+Enter salva.

### Largura dos campos
| Token | Largura | Uso |
|---|---|---|
| xs | 6 caracteres | UF, código do país |
| sm | 12 caracteres | CEP, ano, código do registro |
| md | 24 caracteres | CNPJ, telefone, cidade, datas |
| lg | 40 caracteres | Nome, sobrenome, e-mail, cargo, empresa |
| full | linha inteira | Descrição, resumo, notas, endereço de site |

### Afiliação no cadastro de pessoa
- Controle segmentado com duas opções: "Empresa" e "Sem empresa". Nenhuma vem marcada (RN-VIN-001).
- Escolhendo "Empresa", aparece o campo de busca de empresa e o campo cargo.

### Criação de empresa sem sair do cadastro de pessoa
1. O campo de empresa é uma caixa de busca que mostra resultados por nome comercial, razão social e identificação.
2. A última opção é sempre "Criar empresa '[texto digitado]'".
3. Ela abre um painel lateral com os campos obrigatórios da empresa e a verificação de duplicados.
4. Ao salvar, o painel fecha e a empresa fica selecionada. Os dados da pessoa continuam intactos.

Painel lateral em vez de janela modal: mantém o contexto visível e evita perda de dados.

## 7. Indicador de saúde
**PROPOSTO (D-27).**

| Nível | Cor | Ícone | Texto |
|---|---|---|---|
| Crítico | Vermelho | Círculo com exclamação | Crítico |
| Atenção | Âmbar | Triângulo com exclamação | Atenção |
| Informativo | Neutro ou azul | Círculo com "i" | Observação (D-59 itens 30 e 31) |

- Nunca só cor: sempre ícone e texto (WCAG 1.4.1).
- Ao passar o mouse ou focar, mostra a lista de problemas, cada um com ação direta quando possível ("Vincular empresa", "Confirmar dados").
- Vermelho é reservado para Crítico. Empresa nova sem pessoas nunca fica vermelha.

## 8. Estados de tela e mensagens
**PROPOSTO (D-37).**

### Estados vazios
| Situação | Mensagem | Ação |
|---|---|---|
| Empresa sem pessoas | "Nenhuma pessoa vinculada à Acme." | Adicionar funcionário |
| Pessoa Sem empresa | "Ana está marcada como Sem empresa." | Vincular empresa |
| Pessoa Pendente | "O vínculo de Ana precisa de revisão." | Vincular empresa, Marcar Sem empresa |
| Lista filtrada sem resultado | "Nenhuma pessoa corresponde aos filtros." | Limpar filtros |
| Busca sem resultado | "Nada encontrado para 'xyz'. Tente o e-mail ou parte do nome." | |
| Módulo vazio | "Ainda não há empresas cadastradas." | Criar empresa |

### Carregamento
- Tabelas: linhas esqueleto.
- Botões: indicador dentro do botão e botão desabilitado durante o envio.
- Nunca bloquear a tela inteira.
- Operações longas (importação, exportação grande) rodam em segundo plano e avisam ao terminar.

### Padrão de mensagem de erro
Formato: **o que aconteceu, por quê, o que fazer**, e um código para suporte quando o erro é do sistema.

| Situação | Mensagem |
|---|---|
| E-mail duplicado | "E-mail já cadastrado: pertence a Ana Souza (PES-000123). Abra o registro existente ou use outro e-mail." |
| Domínio pessoal | "Use o e-mail corporativo. gmail.com é um provedor pessoal." |
| CNPJ inválido | "CNPJ inválido: dígito verificador não confere. Confira os dois últimos dígitos." |
| Sem permissão | "Você não tem permissão para restaurar registros. Peça a um Gestor de Pessoas." |
| Erro do sistema | "Não foi possível salvar agora. Seus dados continuam no formulário. Tente de novo em instantes. Código: ERR-7F3A" |

### Confirmar ou desfazer
| Ação | Tratamento |
|---|---|
| Arquivar, desvincular, remover de evento | Executa na hora e mostra "Desfazer" por cerca de 8 segundos |
| Excluir permanentemente | Diálogo explicando o impacto e exigindo digitar o nome |
| Alterar papéis de usuário | Diálogo de confirmação com resumo da mudança |
| Importar | A simulação funciona como confirmação (ver 08) |

## 9. Design system

**Desde 02/12/2026 (D-59):** o Canis usa o Grin. As cores, fontes e temas abaixo eram os do protótipo; valem agora os tokens do Grin, que mantêm o verde da marca `#8dc63f`.
**DECIDIDO em 13/10/2026 (D-38).** A base de componentes depende da decisão de D-45.
- **Base de componentes:** shadcn/ui sobre Radix, que já trazem acessibilidade de teclado e leitores de tela. O código dos componentes fica no repositório do Canis.
- **Tokens:** cores, espaçamentos, raios, sombras, tipografia e duração de animação definidos como variáveis. Nenhuma cor escrita direto no componente.
- **Cores do app:** os tokens ficam em `src/app/globals.css`, nos dois temas (20/10/2026). O protótipo em `design/` fica com o roxo original, só como referência.
- **Cores:** a marca é o verde da marca da organizadora, `#8dc63f`, verificado em 13/10/2026 na folha de estilo do site da organizadora (uso: item de menu ativo, botão ativo, barra de 6 px), com o quase preto `#1e2324` e o azul petróleo `#084c51` do mesmo site. Verde claro não serve para texto nem para contorno em fundo branco: `#8dc63f` sobre branco dá 2,04:1, abaixo do mínimo de 3:1 para elemento de interface e de 4,5:1 para texto. Por isso a marca entra como preenchimento com texto escuro em cima, e os tons escuros do mesmo matiz cuidam de texto e contorno.

| Token | Tema claro | Contraste | Tema escuro | Contraste |
|---|---|---|---|---|
| Fundo | `#ffffff` | referência | `#1e2324` | referência |
| Superfície | `#f6f8f3` | referência | `#262c2d` | referência |
| Texto principal | `#1e2324` | 15,9:1 | `#e8ecea` | 13,3:1 |
| Texto secundário | `#4a5250` | 8,0:1 | `#a8b2ae` | 7,3:1 |
| Marca, preenchimento | `#8dc63f` com texto `#1e2324` | 7,8:1 do texto sobre o verde | `#8dc63f` com texto `#1e2324` | 7,8:1 |
| Marca, texto e link | `#4d7c0f` | 5,0:1 | `#8dc63f` | 7,8:1 |
| Marca, ícone, contorno e foco | `#5c8f22` | 3,9:1 | `#8dc63f` | 7,8:1 |
| Sucesso | `#0f766e` | 5,5:1 | `#5eead4` | 10,8:1 |
| Informação | `#1d4ed8` | 6,7:1 | `#93c5fd` | 8,8:1 |
| Atenção | `#b45309` | 5,0:1 | `#fcd34d` | 11,0:1 |
| Crítico | `#b91c1c` | 6,5:1 | `#fca5a5` | 8,4:1 |

- **Sucesso não é verde da marca:** com a marca em verde amarelado, usar verde também para "deu certo" confunde identidade com estado. O sucesso fica em azul petróleo esverdeado, que vem do próprio site da organizadora, e segue valendo a regra de cor mais ícone mais texto (RN-SAU-003).
- **Verde apenas como acento:** barra de 6 px no topo, item de menu ativo, chip de filtro ativo, botão primário e anel de foco. Fundo de tela e tabela ficam neutros: numa tela cheia de dados, verde em área grande cansa e rouba atenção dos estados.
- **Temas:** claro, escuro e "seguir o sistema". Existem desde o R1 porque, com tokens, custam pouco no início e muito depois.
- **Tipografia e escala:** unidades rem em tudo. Três tamanhos de fonte na preferência do usuário: 100%, 112,5% e 125%.
- **Movimento:** transições de 150 a 200 ms. Com "reduzir movimento" ativado no sistema, sem animações.
- **Sincronização com o Claude Design:** o design system do repositório é importado no Claude Design para que protótipos usem os componentes reais (ver 11).

## 10. Acessibilidade
**DECIDIDO em 13/10/2026 (D-38). Alvo: WCAG 2.2 nível AA.**

Checklist mínimo por tela:
- [ ] Toda ação acessível por teclado, em ordem lógica.
- [ ] Foco sempre visível e nunca escondido por cabeçalhos fixos ou painéis.
- [ ] Alvos de clique com pelo menos 24 por 24 px.
- [ ] Contraste AA em texto, ícones e bordas de campos, nos dois temas.
- [ ] Nenhuma informação transmitida só por cor.
- [ ] Campos com rótulo visível e associado; erros ligados ao campo e anunciados por leitores de tela.
- [ ] Tabelas com cabeçalhos corretos e ordenação anunciada.
- [ ] Atalhos de uma tecla só, se existirem, podem ser desativados. Os atalhos padrão usam Ctrl ou Cmd.
- [ ] Interface utilizável com zoom de 200%.
- [ ] Respeita a preferência de reduzir movimento.

Testes: verificação automática com axe em cada teste de ponta a ponta, e revisão manual com teclado e leitor de tela (NVDA) antes de cada release.

## 11. Idioma e formatos
**DECIDIDO (D-39):** interface em português do Brasil, inglês e espanhol desde o lançamento.
- Todos os textos da interface, mensagens de erro e e-mails ficam em arquivos de tradução, um por idioma.
- O idioma inicial segue o navegador. O usuário troca no menu do usuário.
- Formatos seguem o idioma escolhido: em português, datas dd/mm/aaaa e números 1.234,56; em inglês e espanhol, o padrão local.
- Valores de listas controladas têm rótulo nos três idiomas.
- Valores monetários exibidos na moeda do registro, com código (BRL, USD).

## 12. Dispositivos
- Desktop a partir de 1280 px: experiência principal.
- Tablet a partir de 768 px: totalmente utilizável.
- Celular: fora de escopo no R1. A interface não pode quebrar, mas não é otimizada.

## 13. Telas do R1
| Tela | Observação |
|---|---|
| Entrar e primeiro acesso | Convite, chave de acesso, senha com segundo fator |
| Lista de pessoas | Seções 3 e 4 |
| Detalhe e formulário de pessoa | Seções 5 e 6 |
| Lista de empresas | Seções 3 e 4 |
| Detalhe e formulário de empresa | Inclui dados financeiros |
| Painel lateral "Criar empresa" | Seção 6 |
| Revisão | RN-SAU-004 |
| Arquivo | RN-ARQ-001 |
| Diálogo de exportação | Ver 08 |
| Configurações | Usuários, listas, domínios, limites |
| Menu do usuário | Idioma, tema, tamanho da fonte, sessões |
| Soluções | Aba na empresa e catálogo com busca e filtros |
| Eventos e comunidades | Listas, detalhes e formulários (D-03 revisado) |

## 14. Prototipação e teste com usuários
**PROPOSTO (D-40).**
1. Antes de prototipar, decidir D-09, D-11 e D-27, porque mudam as telas.
2. Usar as telas do Sirius (Q-22) para inventariar campos, filtros e relatórios usados hoje.
3. Prototipar no Claude Design seis fluxos: lista de pessoas com filtros, cadastro de pessoa com criação de empresa, detalhe da empresa com vínculos, fila de revisão, assistente de importação, arquivo.
4. Testar com 3 a 5 pessoas da operação, com tarefas reais:
   - "Encontre os CIOs sem empresa e vincule um deles."
   - "Cadastre uma pessoa cuja empresa ainda não existe."
   - "Descubra quais empresas patrocinaram a última edição." (R2)
   - "Restaure um registro arquivado por engano."
   - "Exporte as pessoas da categoria Energia verificadas nos últimos 2 anos."
5. Critério para seguir: cada tarefa concluída sem ajuda por pelo menos 4 de 5 participantes.
6. Ajustar e só então entregar ao Claude Code.
