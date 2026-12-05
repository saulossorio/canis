# 14. Chamados do Sirius: registro e cruzamento com o Canis

Registro dos 175 chamados de melhoria do Sirius levantados pela equipe de Leads, cruzados com a especificação do Canis. Serve para conferir se o Canis já resolve cada problema e para listar o que ainda precisa de decisão.

* **Fonte:** documento "Chamados Leads, Triangulação: melhorias em sistema (doc geral)", recebido em 29/09/2026, com 176 entradas no índice e 463 capturas de tela. Uma entrada do índice é a continuação do título da anterior, por isso o registro tem 175 itens.
* **Base de comparação:** documentos 00 a 13 deste projeto na versão v0.3.
* **Método:** cada chamado foi lido junto com as capturas. O campo "Imagens" descreve o que elas mostram, sem reproduzi-las. A cobertura foi avaliada contra regras (RN), requisitos (RF), decisões (D), questões (Q), requisitos não funcionais (NFR) e seções dos documentos (por exemplo, 05 §4).
* **Confidencialidade:** seguindo 10 §12 e RN-LGP-009, nomes de pessoas, e-mails, telefones e nomes de empresas clientes não foram transcritos, e as capturas não foram reproduzidas. Os links e números dos chamados no sistema de tarefas foram retirados, porque o repositório é público.
* **Numeração:** SIR-001 a SIR-175, agrupados por tema. Cada registro traz o número do item no documento original.
* **Situação dos chamados:** segundo a equipe de Leads, nenhum chamado está confirmado como resolvido no Sirius, inclusive os marcados como concluídos. A situação que aparece em cada item é a declarada no documento, sem validação, e todos os itens ficam abertos para revisão.
* **Decisão de escopo:** nem todo item será adotado no Canis. Alguns serão discutidos antes, quanto à viabilidade e à conveniência para o projeto. O registro mapeia todos, com campos para a validação e para a decisão de cada um (seções 2 e 7).
* **Status deste documento:** base de insumos para a especificação. Nada aqui altera regras, requisitos ou decisões, e as perguntas propostas na seção 4 ainda não foram levadas a [13-questoes-abertas.md](13-questoes-abertas.md).

## 1. Resumo

Situação declarada no documento, sem validação da equipe: 83 itens marcados como concluídos ou em produção, 3 fechados com ressalva, 50 na fila, 6 priorizados pelo comitê de sistemas, 5 parciais ou em andamento, 1 com cancelamento solicitado e 27 que nunca viraram chamado. Segundo a equipe, nenhum está confirmado como resolvido; para o Canis, todos contam como necessidades em aberto.

Cobertura no Canis: 77 previstos, 46 parciais, 37 lacunas, 10 fora do escopo e 5 que não se aplicam. Decisão de escopo tomada em 02/12/2026 para os 175 itens (D-59 item 18): 89 Adotar, 22 Adotar com ajuste, 30 Adiar para release futura, 6 Resolver fora do Canis e 28 Não adotar. O que o Laika já aplica conta como aprovado. A validação da equipe segue pendente.

Leitura rápida:

* A situação declarada no Sirius não confirma resolução. O próprio documento tem regressões de itens já concluídos (SIR-042, SIR-058, SIR-061, SIR-022), itens fechados com ressalva (SIR-053, SIR-062, SIR-031), item em produção contestado (SIR-096) e teste reprovado em 25/9/26 (SIR-116). Para o Canis, os 175 itens contam como necessidades em aberto.
* O Canis já resolve por desenho a maior parte dos defeitos de implementação do Sirius: máscaras e formatos, cópias de dados entre registros, filtros que não batem com a exportação, relatórios que travam e campos obrigatórios invisíveis.
* As lacunas se concentram em seis frentes: integração com o EVE, substituto do Portal com usuários de contatos, cobertura do público-alvo ("empresa sem CIO"), relacionamento múltiplo e lado patrocinador, taxonomia da empresa e dados financeiros ampliados.
* Três premissas da especificação não se confirmam no material: o EVE não é resto de funções antigas (Q-24), nem todos têm o mesmo acesso no Sirius (fatos de 12, Q-30) e contatos têm, sim, usuários de acesso no Portal (D-04).

### Cobertura no Canis

| Cobertura | Itens | % |
|---|---|---|
| PREVISTO | 77 | 44% |
| PARCIAL | 46 | 26% |
| LACUNA | 37 | 21% |
| FORA DO ESCOPO | 10 | 6% |
| NÃO SE APLICA | 5 | 3% |
| Total | 175 | 100% |

### Situação declarada no documento (sem validação)

| Situação declarada | Itens |
|---|---|
| Concluído ou em produção | 83 |
| Concluído com ressalva | 3 |
| Parcial ou em andamento | 5 |
| Na fila | 50 |
| Priorizado pelo comitê de sistemas | 6 |
| Cancelamento solicitado | 1 |
| Sem chamado aberto | 27 |
| Total | 175 |

### Prioridade dada pela equipe

| Prioridade | Itens |
|---|---|
| Imediata | 133 |
| Média | 24 |
| Longa | 15 |
| Não informada | 3 |

### Por tema

| Tema | Itens | SIR | Previsto | Parcial | Lacuna | Fora do escopo | Não se aplica |
|---|---|---|---|---|---|---|---|
| A. Empresa: cadastro, identificação e nomes | 21 | SIR-001 a SIR-021 | 10 | 4 | 6 | 1 | 0 |
| B. Empresa: situação e cobertura de CIO | 11 | SIR-022 a SIR-032 | 4 | 1 | 6 | 0 | 0 |
| C. Empresa: abas complementares e estrutura de grupo | 8 | SIR-033 a SIR-040 | 0 | 0 | 5 | 3 | 0 |
| D. Endereço, país, estado e cidade | 14 | SIR-041 a SIR-054 | 4 | 10 | 0 | 0 | 0 |
| E. Moeda e dados financeiros | 18 | SIR-055 a SIR-072 | 8 | 5 | 4 | 1 | 0 |
| F. Pessoa: cadastro, contatos e situação | 29 | SIR-073 a SIR-101 | 16 | 5 | 3 | 5 | 0 |
| G. Vínculos, cargos, relacionamentos e inativações | 9 | SIR-102 a SIR-110 | 2 | 6 | 1 | 0 | 0 |
| H. Eventos, participações, premiações e fidelidade | 4 | SIR-111 a SIR-114 | 0 | 3 | 1 | 0 | 0 |
| I. Integrações | 8 | SIR-115 a SIR-122 | 0 | 4 | 4 | 0 | 0 |
| J. Catálogo de soluções, interesses e abrangência | 14 | SIR-123 a SIR-136 | 6 | 2 | 4 | 0 | 2 |
| K. Comunidades | 3 | SIR-137 a SIR-139 | 1 | 0 | 2 | 0 | 0 |
| L. Busca, relatórios, exportação e importação | 30 | SIR-140 a SIR-169 | 23 | 5 | 1 | 0 | 1 |
| M. Interface, desempenho e defeitos gerais | 6 | SIR-170 a SIR-175 | 3 | 1 | 0 | 0 | 2 |

## 2. Como ler cada item e como usar na triagem

Cada item traz: título; número no documento original, prioridade dada pela equipe e situação declarada; a validação da equipe; a linha de decisão (decisão, se já está no Canis hoje e por quê); **Problema**; **Imagens** (o que as capturas mostram); **Pedido** da equipe; **Histórico declarado** no chamado, quando há testes, respostas ou resultados registrados; **Canis**, com a cobertura e as referências; **Ação para a especificação**, quando há algo a decidir ou acrescentar; **Ver também**.

Cobertura no Canis:

* **PREVISTO:** A especificação atual já resolve o problema ou atende o pedido, às vezes com um critério de aceite a acrescentar.
* **PARCIAL:** Resolve em parte: falta regra, campo, lista ou critério de aceite.
* **LACUNA:** A especificação não trata o assunto. Exige decisão.
* **FORA DO ESCOPO:** O Canis não terá o dado ou a função, por decisão alinhada ao próprio pedido (campo descontinuado) ou por regra (LGPD, release).
* **NÃO SE APLICA:** Defeito de implementação do Sirius ou causa externa, sem efeito sobre a especificação.

Situação declarada no documento, sem validação da equipe:

* **Concluído ou em produção:** O chamado foi registrado como atendido e publicado, inclusive os marcados como "concluído no que foi possível". Não confirma que o problema foi resolvido.
* **Concluído com ressalva:** Fechado sem atender tudo (o desenvolvedor informou que não era possível) ou com questionamento pendente.
* **Parcial ou em andamento:** Parte entregue, em desenvolvimento ou em pausa.
* **Na fila:** Chamado aberto e aguardando desenvolvimento.
* **Priorizado pelo comitê de sistemas:** Chamado aberto e classificado como prioridade pelo comitê.
* **Cancelamento solicitado:** A equipe pediu o cancelamento do chamado.
* **Sem chamado aberto:** Pedido registrado no documento, mas nunca enviado à TI.

Cada item tem a validação da equipe e a linha de decisão; a decisão se repete no quadro de triagem da seção 7:

* **Validação da equipe:** hoje "Pendente" em todos. Valores sugeridos: Confirmado resolvido no Sirius, Não resolvido, Resolvido em parte, Regrediu, Não se aplica mais. A validação pesa sobretudo na migração, porque correções que não pegaram deixam defeitos nos dados legados, e na prioridade.
* **Decisão em 02/12/2026:** Adotar, Adotar com ajuste, Não adotar, Resolver fora do Canis (outro sistema ou processo, como o Vezen ou o EVE) ou Adiar para release futura. Itens PREVISTO ficaram como Adotar; FORA DO ESCOPO e NÃO SE APLICA, como Não adotar; integrações, como Adiar para a R3 (D-03); os demais foram decididos um a um, conferindo a especificação atual e o Laika (D-59 item 18). O campo "Canis" de cada item é a avaliação de 29/09/2026 e pode estar desatualizado; a linha de decisão vale sobre ele.
* **No Canis hoje:** Sim (já está no protótipo publicado), Sim, no Laika (o Laika já aplica a regra, que vale para o Canis), Em parte, Ainda não (decidido, falta fazer), Previsto (está na especificação), Não se aplica (não vai entrar).
* **Por quê:** o motivo da decisão, em uma ou duas frases.

A cobertura no Canis foi avaliada pela necessidade por trás de cada chamado, e não pelo status no Sirius. Como o Canis substitui o Sirius, um item declarado como concluído lá continua precisando de cobertura aqui.

Sugestão de ordem para a discussão:

* **Primeiro:** as lacunas de criticidade alta (L-01 a L-06, L-08 e L-14), que podem mudar o modelo, o escopo do R1 e as integrações.
* **Depois:** os itens PARCIAL, decidindo o complemento de cada um.
* **Em bloco:** os itens PREVISTO, conferindo os critérios de aceite sugeridos.
* **Por último:** os itens FORA DO ESCOPO e NÃO SE APLICA, confirmando a exclusão e o destino dos dados na migração.

Cada decisão tomada vai para [12-registro-de-decisoes.md](12-registro-de-decisoes.md), cada pergunta nova para [13-questoes-abertas.md](13-questoes-abertas.md), e a coluna Decisão do quadro de triagem recebe o resultado com o ID correspondente.

## 3. Achados que corrigem ou completam a especificação

1. **O EVE é o sistema de inscrição de eventos, ativo e integrado ao Sirius.** Confiança alta. A tela de inscrições do EVE tem o mesmo fornecedor e o mesmo visual do Sirius. O EVE envia participações ao Sirius com regras explícitas: tipos de convidado permitidos, vínculo e evento existentes no Sirius, situações de convite aceitas e janela de tempo (evento terminado há pelo menos 7 dias e iniciado há no máximo 1 ano), com mapeamento de status (SIR-116). Também guarda telefones, nome e cargo de crachá, mais de 25 tipos de convidado, grau do cargo e a pontuação do Fraterno, e a ficha de inscrição tem dados sensíveis e documentos: restrições alimentares, CPF, RG, passaporte, cônjuge, contato da secretária, tamanhos de camiseta e sapato (SIR-115, SIR-104). Isso contradiz a resposta parcial de Q-24 ("provavelmente restos de funções antigas") e dá conteúdo a Q-14. D-03 prevê no R1 substitutos só para as integrações com Portal e Serpente. RN-LGP-003 já manda esses dados sensíveis para a ferramenta de inscrição, o que é coerente com o EVE continuar existindo. Afeta: 00, 10 §12, 12 (D-03), 13 (Q-14, Q-24).

2. **O Sirius cria usuários do Portal para contatos e envia dados a ele.** Confiança alta para o provisionamento; média para a escrita de volta no Sirius. O diálogo "Integração Sirius/Portal" cria usuário com login igual ao e-mail, senha e tipo (Parceiro, Associado Eventos, Associado Patrocinador, Administrador de Patrocinador, Administrador da organizadora). A caixa "Atualizar dados no Portal" do vínculo envia dados do Sirius para o painel do usuário, e o "Meu painel" do Portal tem senha única para Exclusive Lounge, aplicativo, 4Prospects e páginas de eventos (SIR-117, SIR-103). Um relacionamento "Portal" recriado sozinho em ex-funcionários sugere que o Portal também escreve no Sirius (SIR-110). Isso responde parte de Q-31 e questiona a premissa de D-04: as credenciais de pessoas da v0.1 provavelmente refletiam esse uso real (confiança média). O substituto da integração com o Portal está no R1 (D-03). Afeta: 02, 06, 10 §5 e §12, 12 (D-03, D-04), 13 (Q-31).

3. **O Sirius tem permissões por usuário e por função.** Confiança alta. Edição do catálogo liberada a seis usuários (SIR-135), aba de histórico financeiro liberada para RP (SIR-063), uso do histórico com permissão (SIR-055), gerador de relatórios retirado de todos (SIR-164) e relatórios ocultos para todos, exceto RP (SIR-168). Isso contradiz o fato registrado em 12 e as respostas de Q-18, Q-30 e Q-35 ("todos têm o mesmo acesso"). A matriz de papéis (D-06, 06) continua válida, mas a migração precisa mapear as permissões atuais. Afeta: 06, 12 (fatos registrados, D-06), 13 (Q-18, Q-30, Q-35).

4. **Banco de dados PostgreSQL e servidor em PHP.** Confiança alta. Um erro exposto ao usuário mostra o código SQLSTATE do PostgreSQL ao gravar na tabela de vínculos, siriusempresaspessoas (SIR-103), e outro mostra um erro fatal de PHP no gerador de relatórios (SIR-163). Atualiza Q-17, que registra "banco desconhecido" e PHP com certeza média. Afeta: 10 §12, 13 (Q-17).

5. **O cadastro de pessoa do Sirius tem CPF, RG e data de nascimento.** Confiança alta. O formulário de pessoa tem CPF, RG, data de nascimento, estado civil, naturalidade, foto de 300x300 e nome crachá (SIR-090); contatos de terceiros têm RG e data de nascimento (SIR-073); o EVE tem CPF, RG e passaporte (SIR-115). Resposta parcial a Q-33: o campo existe; falta saber quantos registros o usam. A migração descarta esses dados (RN-LGP-003), com decisão registrada. Afeta: 07, 10, 13 (Q-33).

6. **Modelo do vínculo no Sirius.** Confiança alta. Campos do vínculo: empresa, nível do cargo, nível de alcance, cargo em texto, grau de importância, data de admissão, data de desligamento, situação, "Atualizar dados no Portal" e "Importar telefones da empresa" (SIR-074). O grau de importância é multivalorado (tipo com nível de 1 a 5 e variantes PAT para o lado patrocinador), e os relacionamentos de empresa e de pessoa também são multivalorados (SIR-023, SIR-105, SIR-102). Completa 10 §12 e alimenta Q-08 e Q-21. Afeta: 02, 10 §12, 13 (Q-08, Q-21).

7. **Erros técnicos aparecem para o usuário, e relatórios grandes travam.** Confiança alta. Mensagens de banco de dados e de PHP aparecem na tela (SIR-103, SIR-084, SIR-163); uma exportação gerou arquivo de 52 MB, e a tela mostrava 1.234 linhas enquanto o arquivo trazia 9.159 (SIR-143). Reforça 05 §8 (mensagens sem detalhe técnico, operações longas em segundo plano) e NFR-07. Afeta: 05 §8, 09 (NFR-07).

8. **Relatórios existentes no Sirius.** Confiança alta. O menu Relatórios tem Catálogo de soluções, Log do sistema, Rankings, Responsáveis comercial e Vínculos Empresariais, e existe um gerador de relatórios antigo, hoje desativado (SIR-164, SIR-167, SIR-168). Completa Q-28. Afeta: 13 (Q-28).

9. **A pesquisa avançada atual já oferece filtros de vazios e ocultação de colunas.** Confiança alta. O relatório Vínculos Empresariais tem "Somente resultados com campos vazios", "Resultados com / Resultados sem", ocultação de colunas ("Personalização") e intervalo de datas (SIR-046, SIR-031, SIR-140, SIR-141). É o piso que o R1 precisa igualar; D-35 e 05 §3 e §4 já cobrem. Afeta: 05 §3 e §4, 12 (D-35).

10. **A operação trabalha com 2 anos sem participação como limite de consentimento.** Confiança média. Uma análise LGPD da própria equipe concluiu que pessoas sem participação nos últimos 2 anos não teriam consentimento válido para manter o dado (SIR-148). A proposta de Q-16 e D-43 é de 5 anos, com base em legítimo interesse (RN-LGP-001), e não em consentimento: a divergência precisa ir ao jurídico. Afeta: 07, 12 (D-43), 13 (Q-16).

11. **O pedido de um botão de "refresh" valida D-26.** Confiança alta. A equipe quer registrar a revisão de um dado sem alterá-lo (SIR-144), o que é exatamente "Verificado em" com "Confirmar dados" (RN-ATU-001, RF-PES-007). Afeta: 03, 04, 12 (D-26).

12. **Grande parte dos defeitos vem da cópia de dados da empresa para a pessoa.** Confiança alta. Contatos e endereços da empresa são copiados para as pessoas e depois divergem ou duplicam (SIR-074, SIR-107, SIR-081, SIR-051). RN-GER-001 remove a causa; em troca, listas e exportações de pessoas precisam de colunas derivadas da empresa (lacuna L-19). Afeta: 03 (RN-GER-001), 08 §2.

13. **"Nome crachá" existe no Sirius, no EVE e no Portal.** Confiança alta. A pessoa tem nome crachá no Sirius (SIR-090), no EVE (SIR-115) e no Portal, como apelido do crachá (SIR-103); para a empresa, a equipe quer transformar o nome fantasia em "nome crachá empresa" (SIR-008). O Canis não tem nome de crachá. Afeta: 02.

14. **Listas de situação usadas no Sirius.** Confiança alta. Pessoa: Ativo, Inativo, Demitido, Falecido, Fora de negócio, Bola preta, Pré-seleção, Ex-CIO e Aposentado (SIR-088). Empresa: Ativo, Inativo, Pré-seleção (oculta), Empresa sem CIO, Empresa com TI terceirizada, Empresa em recuperação judicial/inapta/suspensa/falência e Empresa com CIO temporário/interino (SIR-028, SIR-027). Insumo para a lista de motivos (RN-STA-003) e para a migração. Afeta: 02, 03 (RN-STA-003), 10 §5.

15. **A consulta automática de CNPJ pelo CNPJá já está em produção.** Confiança alta. O Sirius consulta o CNPJá, e a mensagem do serviço aparece na tela de inserção (SIR-119, SIR-005). Responde Q-36 em parte; falta saber quem contrata e administra o serviço. Afeta: 13 (Q-36).

16. **O Sirius sincroniza periodicamente com o Portal e com o Serpente.** Confiança alta. O console do navegador mostra chamadas periódicas às rotas de sincronização Sirius e Portal e Sirius e Serpente (SIR-156), coerente com o que Q-31 já registra sobre a comparação de registros a cada 5 minutos. Afeta: 13 (Q-31).

17. **Inconsistências internas da especificação encontradas no cruzamento.** Confiança alta. RF-EMP-001 CA-4 ainda prevê aviso de possível filial por raiz de CNPJ, o que contradiz RN-EMP-004 e D-10, decididos em 25/09/2026 sem aviso por raiz. RF-PES-003 e RF-EMP-004 marcam as abas Eventos (e, na pessoa, Comunidades) como R2, enquanto as seções de Eventos e Comunidades de 04 e D-03 revisado as colocam no R1. Afeta: 04, 12 (D-03, D-10).

18. **Este registro responde em boa parte a Q-22.** Confiança alta. Q-22 pergunta quais telas, filtros e relatórios do Sirius a equipe mais usa e o que mais incomoda. Os 175 itens e o inventário do Anexo A respondem a boa parte dessa pergunta. Afeta: 05 §14, 13 (Q-22).

### Questões existentes que este registro responde ou atualiza

| Questão | O que o registro traz | Itens |
|---|---|---|
| Q-08 | Listas de tipo de cargo por relacionamento (evento em empresa privada ou mista, evento em empresa pública, comercial evento) e por região (Brasil, EUA, países hispânicos); guia de níveis 1 e 2; CMO incluído. | SIR-103, SIR-104 |
| Q-14 | O EVE é a plataforma de inscrição em uso e já troca dados com o Sirius. | SIR-115, SIR-116 |
| Q-16 | A operação usa 2 anos sem participação como limite. | SIR-148 |
| Q-17 | Banco PostgreSQL, servidor em PHP, tabela de vínculos siriusempresaspessoas. | SIR-103, SIR-163 |
| Q-18, Q-30, Q-35 | Há permissões por usuário e por função. | SIR-063, SIR-135, SIR-164, SIR-168 |
| Q-21 | Lista atual de relacionamentos e proposta de limpeza; o novo EVE terá 4 relacionamentos múltiplos. | SIR-102 |
| Q-22 | Os 175 itens mostram o que mais incomoda e quais telas, filtros e relatórios são usados. | Todos |
| Q-24 | O EVE é sistema ativo, não resto de funções antigas. | SIR-026, SIR-115, SIR-116 |
| Q-28 | Menu Relatórios e gerador antigo desativado. | SIR-164, SIR-167, SIR-168 |
| Q-31 | Provisionamento de usuários do Portal, envio de dados e sincronização periódica. | SIR-103, SIR-110, SIR-117, SIR-156 |
| Q-32 | Campos do catálogo: perfil de canal, categorias macro e micro, abrangência e catálogo de interesses. | SIR-123, SIR-126, SIR-127, SIR-129 |
| Q-33 | O cadastro de pessoa tem CPF e RG; o EVE também. | SIR-090, SIR-115 |
| Q-36 | A consulta pelo CNPJá está em produção. | SIR-005, SIR-119 |

## 4. Lacunas consolidadas e perguntas propostas

As lacunas abaixo agrupam os itens com cobertura LACUNA ou PARCIAL que dependem de decisão, inclusive a decisão de não adotar. As perguntas Q-37 a Q-51 são propostas para [13-questoes-abertas.md](13-questoes-abertas.md) e ainda não foram registradas lá.

| Lacuna | Tema | Criticidade | Itens | Encaminhamento |
|---|---|---|---|---|
| L-01 | Integração com o EVE | Alta | SIR-026, SIR-092, SIR-095, SIR-104, SIR-108, SIR-112, SIR-115, SIR-116 | Q-37 |
| L-02 | Substituto do Portal: usuários de contatos, envio de dados, foto e perfil | Alta | SIR-035, SIR-082, SIR-090, SIR-091, SIR-103, SIR-110, SIR-117 | Q-38 |
| L-03 | Cobertura do público-alvo: empresa sem CIO, CIO temporário, TI terceirizada, recuperação judicial | Alta | SIR-022, SIR-023, SIR-024, SIR-025, SIR-026, SIR-027, SIR-032, SIR-120 | Q-39 |
| L-04 | Relacionamento múltiplo e lado patrocinador (PAT) | Alta | SIR-024, SIR-102, SIR-103, SIR-104, SIR-123 | Q-40 |
| L-05 | Taxonomia da empresa: natureza, esfera, poder, segmento, segmento pesquisa e setor | Alta | SIR-011, SIR-012, SIR-158, SIR-162 | Q-41 |
| L-06 | Dados financeiros ampliados | Alta | SIR-055, SIR-056, SIR-060, SIR-061, SIR-064, SIR-065, SIR-066, SIR-067, SIR-068, SIR-070, SIR-071, SIR-072 | Q-42 |
| L-07 | Número exato de funcionários por CNPJ e perfil de TI | Média | SIR-013, SIR-014, SIR-015, SIR-114 | Q-43 |
| L-08 | Contatos de terceiros, contatos múltiplos, ramal e nome crachá | Alta | SIR-073, SIR-074, SIR-075, SIR-090, SIR-108 | Q-44 |
| L-09 | Catálogo de interesses, abrangência geográfica e categorias de solução | Média | SIR-123, SIR-124, SIR-125, SIR-126, SIR-127, SIR-129, SIR-132 | Q-45 |
| L-10 | Comunidades por critério | Média | SIR-137, SIR-138, SIR-139 | Q-46 |
| L-11 | Grupo empresarial, matriz e filial, histórico de nomes | Média | SIR-009, SIR-033, SIR-034, SIR-084, SIR-145 | Q-47 |
| L-12 | Rankings de empresas | Média | SIR-036, SIR-168 | Q-48 |
| L-13 | Responsável comercial e integração com o Salesforce | Média | SIR-038, SIR-118, SIR-122 | Q-49 |
| L-14 | Inativação em cascata | Alta | SIR-087, SIR-107, SIR-108, SIR-109 | Q-50 |
| L-15 | Programa Fraterno | Média | SIR-104, SIR-111 | Q-51 |
| L-16 | Foto e perfil institucional | Média | SIR-035, SIR-090, SIR-091 | Incluída em Q-38 |
| L-17 | Origem do contato e indicação da empresa | Baixa | SIR-021, SIR-076 | Decisão de detalhe: campo "origem" ou nota |
| L-18 | Subdivisões e cidades por país: fonte, rótulo e idioma | Média | SIR-044, SIR-045, SIR-046, SIR-047, SIR-048, SIR-049, SIR-050 | Decisão de detalhe em RN-FMT-002 |
| L-19 | Colunas derivadas nas listas e exportações (telefone da empresa, última participação, notas) e dados como texto | Média | SIR-074, SIR-100, SIR-101, SIR-142, SIR-148, SIR-149 | Decisão de detalhe em 08 §2 |
| L-20 | Avisos de alteração por filtro e para caixa compartilhada | Média | SIR-120, SIR-121 | Revisar D-52 (opção B) e RN-LGP-011 |
| L-21 | Destaque de campos alterados ("Remover marcações de alteração") | Baixa | SIR-112, SIR-170 | Decisão de detalhe (confiança média no significado) |

### Perguntas propostas

| ID | Pergunta | Por que importa | Relacionada | Dono |
|---|---|---|---|---|
| Q-37 | Como o Canis vai se integrar ao EVE: quais dados entram (participações, telefones, nome e cargo de crachá, tipo de convidado), em que direção, com que frequência, com qual chave de correspondência e qual status do EVE corresponde a cada status do Canis? O EVE continua sendo a ferramenta de inscrição depois da virada? | O EVE alimenta participações e telefones do Sirius. Sem substituto, o fluxo para na virada. | D-03, D-20, Q-14, Q-24 | PO, Dev, Op |
| Q-38 | O substituto da integração com o Portal precisa criar e manter usuários do Portal para contatos (login, tipo de usuário, senha) e enviar dados, foto e perfil institucional? Quem faz isso depois da virada e o que acontece quando o e-mail ou a empresa do contato mudam? | Define o escopo do substituto previsto no R1 e a revisão de D-04. | D-03, D-04, Q-31 | PO, Dev |
| Q-39 | Como o Canis indica a cobertura do público-alvo (empresa sem CIO, CIO temporário, TI terceirizada, recuperação judicial): situação manual, indicador calculado pelos vínculos atuais ou os dois? Quais tipos de cargo contam como liderança de TI e como ficam as empresas patrocinadoras? | Listas de convidados, relatórios e visitas dependem dessa informação hoje. | D-18, D-25, RN-STA-001 | PO, Op |
| Q-40 | O relacionamento da empresa, e da pessoa, deve ser múltiplo, como no Sirius e no novo EVE, ou único com selos derivados (D-18)? O tipo de cargo precisa distinguir o lado patrocinador (PAT) do público (CIO)? | Afeta modelo, filtros, migração dos valores multivalorados e integração com o EVE. | D-18, Q-08, Q-21 | PO, Op |
| Q-41 | Qual taxonomia de empresa o Canis adota: natureza (privada, pública, mista, terceiro setor), esfera e poder para órgãos públicos, e segmento, segmento pesquisa e setor hierárquicos, alinhados ao EVE e às premiações? Ela substitui ou complementa a categoria única de RN-EMP-006? | Define métricas financeiras, filtros, distribuição de salas nos eventos e a tabela de-para da migração. | RN-EMP-006, D-17 | PO, Op |
| Q-42 | Quais dados financeiros o Canis guarda: métricas de órgãos públicos (licitado, orçado, empenhado), receita líquida separada de faturamento, valores da pesquisa própria (Capex, Opex), percentual calculado, link da fonte, "não divulga", "não datado" e dado principal? Anos antigos podem ser editados? | O Sirius tem um histórico financeiro com cerca de 40 regras; RN-EMP-008 cobre só parte. | D-17, RN-EMP-008 | PO, Op |
| Q-43 | O Canis guarda o número exato de funcionários por CNPJ e o perfil de TI da empresa (funcionários de TI próprios e terceirizados, equipamentos, ERP, parceiro SAP), ou só a faixa de porte de RN-EMP-009? | Sem dado financeiro, o número de funcionários ranqueia empresas para eventos e produtos. | D-17, RN-EMP-009 | PO, Op |
| Q-44 | O Canis registra contatos de terceiros ligados a executivos (secretária, assessor, convidado familiar), ramal e nome de crachá? Com qual base legal e com quais campos? | A operação chega aos executivos pela secretária, e o EVE usa esse contato em convites. | D-41, RN-LGP-003, RN-LGP-004 | PO, Jur, Op |
| Q-45 | O Canis terá catálogo de interesses das empresas de CIOs e abrangência geográfica das empresas fornecedoras? As soluções terão categorias macro e micro e perfil de canal? | Esses dados são usados no casamento entre soluções e interesses e são comercializados. | D-53, Q-32 | PO, Op |
| Q-46 | Comunidades terão critérios (setor, investimento, região, nível), com inclusão e exclusão automáticas ou sugeridas e aviso de revisão quando dados relevantes mudam? | Hoje a associação é manual e a operação já pede automação. | D-21, RN-COM-002 | PO, Op |
| Q-47 | O Canis precisa de relação entre empresas (grupo, matriz e filial, controladora e subordinada) e de histórico de nomes pesquisável? Como registrar um executivo que atua em várias empresas do mesmo grupo? | RN-EMP-004 separa cada CNPJ, e RN-VIN-002 permite um vínculo atual por pessoa. | D-10, RN-VIN-002, RN-EMP-011 | PO, Op |
| Q-48 | O Canis guarda rankings de empresas (fonte, ano, posição)? Quem usa e para quê? | A operação decidiu manter a aba, e RP ainda usa o relatório. | D-22 | PO, Op |
| Q-49 | A empresa patrocinadora tem um responsável comercial no Canis? O dado vem do Salesforce, e a integração com o Salesforce entra em qual release? | Há integração com o Salesforce em desenvolvimento no Sirius. | D-03, Q-31 | PO |
| Q-50 | Ao inativar uma empresa, os vínculos das pessoas são encerrados ou mantidos com aviso? Ao inativar uma pessoa, o que acontece com o vínculo atual e com as comunidades? | A regra da operação diverge de RN-VIN-006 e RN-ARQ-003. | D-11, D-29, RN-VIN-006, RN-ARQ-003 | PO, Op |
| Q-51 | O programa Fraterno (categoria e pontos) fica no Canis, no EVE ou em outro sistema? O Canis só exibe ou também calcula? | A categoria está no Sirius e os pontos no EVE. | D-22 | PO, Op |

### Outras decisões pontuais

* Inscrição estadual e municipal entram no modelo da empresa, só para o Brasil e aceitando "ISENTA"? (SIR-001, SIR-007)
* Razão social e endereço passam a ser obrigatórios? (SIR-001, SIR-008, SIR-052)
* Padrões de escrita da razão social: aviso, normalização automática ou nada? (SIR-010)
* O descadastro de newsletter deve se refletir no Canis? (SIR-097)
* "Bola preta" é uma lista de bloqueio de negócio? Qual o destino na migração? (SIR-088)
* A importação de arquivos continua no R2, apesar de a operação tratar o pedido como imediato? (SIR-166)
* Filtro de pessoas pelo país da empresa do vínculo atual, que RF-PES-004 não cita. (SIR-093)
* Adicionar participação a partir da pessoa e da empresa, além da página da edição (RF-EVT-003). (SIR-112)

## 5. Regras gerais do documento original

Regras que o documento pede para considerar em todo chamado:

* Pensar nas ações internacionais possíveis.
* Campos ocultados exigem revisão dos dados e realocação antes de sumir.
* O desenvolvedor deve verificar todas as implicações de cada mudança: telas, relatórios e filtros.
* Alterações devem ser espelhadas nos outros sistemas, especialmente no EVE.

Próximos passos registrados no fim do documento: passar o quadro do Miro a limpo; levantar no manual de Leads tudo que pode ser automatizado, com regras claras por campo (por exemplo, empresa patrocinadora sempre com segmento de tecnologia); fazer um estudo completo dos relatórios; revisar cada botão; depois das correções, tratar o design.

Para o Canis, as duas primeiras regras são critérios da migração (10 §5), a terceira vira critério de aceite com teste automatizado (04, 09) e a quarta depende das integrações das lacunas L-01 e L-02. O levantamento de regras automatizáveis do manual de Leads é insumo direto para as listas controladas e avisos do Canis.

## 6. Insumos para a migração

Complementam 10 §5 (regras de transformação) e 10 §7 (perfilamento).

* Como nenhuma correção está confirmada, o perfilamento (10 §7) deve procurar nos dados os defeitos de todos os chamados, inclusive os declarados como concluídos: CNPJs cortados ao colar, países divergentes, estados inválidos, cópias de contatos e telefones duplicados, graus de importância acumulados, empresas patrocinadoras vazias com nome composto, e-mails ".old" e marcadores de vazio. (SIR-004, SIR-020, SIR-041, SIR-044, SIR-074, SIR-081, SIR-083, SIR-105, SIR-140)
* Marcadores de vazio ("NI", ".", "..", "X", "0000") convertidos em nulo, senão o filtro "está vazio" falha. (SIR-140)
* E-mails com sufixo ".old" vão para o histórico de e-mails. (SIR-083)
* Empresas com vários endereços, inclusive em países diferentes: definir qual endereço fica e se filiais viram empresas separadas ou nota. (SIR-051, SIR-145)
* País do cadastro e país do endereço divergentes: definir qual vence. (SIR-041, SIR-043)
* Estados digitados livremente (códigos, siglas, cidades, grafias diferentes) exigem tabela de-para por país. A lista da Colômbia citada no chamado tem um nome duplicado. (SIR-044, SIR-046)
* Situações de pessoa: Falecido e Aposentado viram Inativo com motivo; Ex-CIO vira Ativo sem vínculo atual; decidir Bola preta, Demitido, Fora de negócio e Pré-seleção. Situações de empresa vão para status, indicador de cobertura ou situação cadastral. (SIR-027, SIR-087, SIR-088)
* Grau de importância e relacionamentos multivalorados precisam de regra de escolha; níveis de 1 a 5 do Sirius passam para 1 a 3 do Canis. (SIR-102, SIR-103, SIR-105)
* Cópias de contatos e endereços da empresa guardadas na pessoa não são migradas: deduplicar e manter só o dado da empresa. (SIR-074, SIR-081, SIR-107)
* Dados financeiros legados: faixas antigas, "Dados anteriores", valores "não datado" (o Canis exige ano) e observações que guardam fontes. (SIR-055, SIR-056, SIR-060)
* Campos descontinuados viram nota ou são descartados: informações extras, abas Comercial, Visitas e Canais, estado civil, naturalidade, receber news, categoria de fidelidade, newsletter CHRO e institucional. (SIR-016, SIR-017, SIR-035, SIR-037, SIR-039, SIR-040, SIR-092, SIR-093, SIR-097, SIR-111, SIR-117)
* CPF, RG, data de nascimento e passaporte são descartados (RN-LGP-003), com decisão registrada em Q-33. (SIR-090, SIR-095, SIR-115)
* Associações a comunidades: situação ("Confirmado" e outras) e texto de critérios precisam de destino. (SIR-137, SIR-139)
* Permissões atuais por usuário mapeadas para os papéis do Canis. (SIR-135)
* Rankings e fotos dependem das decisões das lacunas L-12 e L-02. (SIR-036, SIR-090)
* Datas de admissão e de desligamento do vínculo vão para o início e o fim do vínculo no Canis. (SIR-074)
* Participações vindas do EVE: os status "Negativado" e "Não compareceu" precisam de mapeamento. (SIR-116)

## 7. Quadro de triagem

Uma linha por item, para registrar a validação da equipe e a decisão para o Canis durante a discussão. A validação começa em "Pendente"; as decisões foram tomadas em 02/12/2026 e o motivo de cada uma está no item, na seção 8.

| SIR | Item | Título | Prioridade | Situação declarada | Cobertura | Lacuna | Validação | Decisão |
|---|---|---|---|---|---|---|---|---|
| SIR-001 | 41 | Campos obrigatórios da empresa (país, CNPJ, inscrições estadual e municipal) | Imediata | Concluído ou em produção | PARCIAL |  | Pendente | Adotar |
| SIR-002 | 40 | Campos obrigatórios com asterisco | Média | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-003 | 89 | Novo layout do cadastro de empresas | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-004 | 42 | CNPJ colado com pontuação perdia os dois últimos dígitos | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-005 | 43 | CNPJ: máscara impedia empresa sem CNPJ, duplicidade e rótulo para empresas estrangeiras | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-006 | 44 | CNPJ: máscara não deixava criar empresa sem CNPJ (segundo chamado) | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-007 | 83 | Inscrição estadual e municipal: erro ao salvar | Imediata | Concluído ou em produção | LACUNA |  | Pendente | Não adotar |
| SIR-008 | 97 | Nome fantasia passa a ser "nome crachá empresa" | Imediata | Na fila | PARCIAL |  | Pendente | Adotar |
| SIR-009 | 96 | Histórico de nomes da empresa | Média | Sem chamado aberto | PARCIAL | L-11 | Pendente | Adiar para release futura |
| SIR-010 | 98 | Padrões de escrita da razão social | Média | Sem chamado aberto | LACUNA |  | Pendente | Adotar com ajuste |
| SIR-011 | 137 | Segmentos, segmento pesquisa, setor e estrutura administrativa | Imediata | Sem chamado aberto | LACUNA | L-05 | Pendente | Adiar para release futura |
| SIR-012 | 131 | Setores: corrigir os dados do campo que era texto livre | Imediata | Na fila | PREVISTO | L-05 | Pendente | Adotar |
| SIR-013 | 104 | Número de funcionários: obrigatório e com definição clara | Imediata | Concluído ou em produção | PARCIAL | L-07 | Pendente | Adotar com ajuste |
| SIR-014 | 82 | Novos campos de infraestrutura de TI (notebooks, multifuncionais, servidores virtuais) | Média | Concluído ou em produção | LACUNA | L-07 | Pendente | Resolver fora do Canis |
| SIR-015 | 100 | Nº de notebooks e nº de servidores virtuais (criar campos) | Imediata | Concluído ou em produção | LACUNA | L-07 | Pendente | Resolver fora do Canis |
| SIR-016 | 87 | Retirar o campo "Informações extras (descrição)" | Média | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-017 | 88 | Informações extras: opções duplicadas no combo e nas caixas | Imediata | Concluído ou em produção | FORA DO ESCOPO |  | Pendente | Não adotar |
| SIR-018 | 110 | Opções repetidas nos combos e caixas (optins) | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-019 | 124 | Salvar edição: o sistema não salvava e não dizia o motivo | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-020 | 111 | Empresas patrocinadoras surgindo sozinhas com nome de cota | Imediata | Na fila | PREVISTO |  | Pendente | Adotar |
| SIR-021 | 53 | Caixa "indicação de empresa" | Média | Sem chamado aberto | LACUNA | L-17 | Pendente | Não adotar |
| SIR-022 | 126 | Situação "Empresa sem CIO": a automação parou e deixou empresas em falso ativo | Imediata | Concluído ou em produção | LACUNA | L-03 | Pendente | Adotar com ajuste |
| SIR-023 | 135 | Empresa ativa sem CIO: o sistema não pode permitir | Imediata | Concluído ou em produção | LACUNA | L-03 | Pendente | Adotar com ajuste |
| SIR-024 | 133 | "Sem CIO" em empresas patrocinadoras (relacionamento Comercial Evento) | Imediata | Priorizado pelo comitê de sistemas | LACUNA | L-03, L-04 | Pendente | Adotar com ajuste |
| SIR-025 | 132 | Empresa aparece "sem CIO" mesmo tendo CIO | Imediata | Na fila | LACUNA | L-03 | Pendente | Adotar com ajuste |
| SIR-026 | 134 | Situação da empresa patrocinadora afetava inscrições no EVE | Imediata | Concluído ou em produção | LACUNA | L-01, L-03 | Pendente | Adiar para release futura |
| SIR-027 | 129 | Atualizar as opções de situação da empresa | Longa | Concluído ou em produção | LACUNA | L-03 | Pendente | Adotar com ajuste |
| SIR-028 | 127 | Retirar a opção "Selecione" da situação da empresa | Média | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-029 | 128 | Dizer de qual situação se trata | Longa | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-030 | 130 | Retirar a pré-seleção "Ativas" da pesquisa avançada | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-031 | 125 | Empresa inativa aparecia no relatório filtrado por país | Imediata | Concluído com ressalva | PREVISTO |  | Pendente | Adotar |
| SIR-032 | 56 | Diferenciar por cores empresas patrocinadoras e empresas de CIO | Longa | Sem chamado aberto | PARCIAL | L-03 | Pendente | Adotar |
| SIR-033 | 3 | Nova seção para desenhar a estrutura da empresa | Imediata | Na fila | LACUNA | L-11 | Pendente | Adiar para release futura |
| SIR-034 | 69 | Guarda-chuva de empresas: grupos, matriz e filiais | Imediata | Sem chamado aberto | LACUNA | L-11 | Pendente | Adiar para release futura |
| SIR-035 | 11 | Campo Institucional: esclarecer ou retirar | Imediata | Na fila | LACUNA | L-02, L-16 | Pendente | Adiar para release futura |
| SIR-036 | 12 | Aba Rankings: manter e reestruturar | Imediata | Na fila | LACUNA | L-12 | Pendente | Adiar para release futura |
| SIR-037 | 15 | Ocultar a aba Comercial | Imediata | Na fila | FORA DO ESCOPO |  | Pendente | Não adotar |
| SIR-038 | 16 | Aba Responsável comercial: reestruturar | Imediata | Na fila | LACUNA | L-13 | Pendente | Adiar para release futura |
| SIR-039 | 17 | Abas Visitas efetuadas e Canais: explicar e manter como histórico | Imediata | Na fila | FORA DO ESCOPO |  | Pendente | Não adotar |
| SIR-040 | 25 | Visitas a empresas na pessoa | Imediata | Na fila | FORA DO ESCOPO |  | Pendente | Não adotar |
| SIR-041 | 115 | País diferente entre os dados gerais e o endereço da empresa | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-042 | 114 | Triangulação entre país, país do endereço e moeda parou | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-043 | 116 | Empresas com país divergente: lista para correção | Imediata | Concluído ou em produção | PARCIAL |  | Pendente | Adotar com ajuste |
| SIR-044 | 117 | Estados nulos ou preenchidos incorretamente | Imediata | Concluído ou em produção | PARCIAL | L-18 | Pendente | Adotar com ajuste |
| SIR-045 | 118 | Países sem lista de estados | Imediata | Concluído ou em produção | PARCIAL | L-18 | Pendente | Adiar para release futura |
| SIR-046 | 119 | Colômbia sem lista de departamentos na pesquisa do relatório | Imediata | Concluído ou em produção | PARCIAL | L-18 | Pendente | Adotar com ajuste |
| SIR-047 | 52 | Combo de estados: seleção múltipla e título | Imediata | Concluído ou em produção | PREVISTO | L-18 | Pendente | Adotar |
| SIR-048 | 5 | Pesquisa avançada: estado só do Brasil e sem filtro de país | Imediata | Na fila | PARCIAL | L-18 | Pendente | Adiar para release futura |
| SIR-049 | 31 | Chile: a capital não aparece na lista de estados | Imediata | Concluído ou em produção | PARCIAL | L-18 | Pendente | Adiar para release futura |
| SIR-050 | 62 | México: cidades duplicadas no Distrito Federal | Imediata | Na fila | PARCIAL | L-18 | Pendente | Adotar com ajuste |
| SIR-051 | 13 | Endereço da empresa e da pessoa: tipos, cópias e home office | Imediata | Na fila | PARCIAL |  | Pendente | Não adotar |
| SIR-052 | 63 | Endereço da empresa: campos obrigatórios | Média | Concluído ou em produção | PARCIAL |  | Pendente | Não adotar |
| SIR-053 | 99 | Número do endereço com letras e caracteres especiais | Imediata | Concluído com ressalva | PREVISTO |  | Pendente | Adotar |
| SIR-054 | 45 | CEP preenche o endereço automaticamente | Longa | Sem chamado aberto | PARCIAL |  | Pendente | Adiar para release futura |
| SIR-055 | 65 | Histórico financeiro: faturamento e investimento em TI por ano | Imediata | Concluído ou em produção | PARCIAL | L-06 | Pendente | Adotar com ajuste |
| SIR-056 | 64 | Retirar os campos financeiros em faixa e alinhar a moeda ao país | Imediata | Concluído ou em produção | PREVISTO | L-06 | Pendente | Adotar |
| SIR-057 | 90 | Moeda alinhada ao país | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-058 | 91 | Moeda: a triangulação com o país parou | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-059 | 92 | Conversão automática de moeda | Longa | Sem chamado aberto | FORA DO ESCOPO |  | Pendente | Não adotar |
| SIR-060 | 80 | Percentual de investimento em TI (campo calculado) | Imediata | Concluído ou em produção | LACUNA | L-06 | Pendente | Resolver fora do Canis |
| SIR-061 | 78 | Percentual de investimento de empresa mista parou de calcular | Imediata | Concluído ou em produção | LACUNA | L-06 | Pendente | Resolver fora do Canis |
| SIR-062 | 81 | Maior investimento sempre no topo | Imediata | Concluído com ressalva | PREVISTO |  | Pendente | Adotar |
| SIR-063 | 70 | Liberar a aba Histórico financeiro para RP | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-064 | 71 | Dado anterior vale como principal quando não há outro | Imediata | Concluído ou em produção | PARCIAL | L-06 | Pendente | Adotar |
| SIR-065 | 72 | Correções financeiras no relatório Vínculos Empresariais | Imediata | Concluído ou em produção | PARCIAL | L-06 | Pendente | Não adotar |
| SIR-066 | 73 | Histórico financeiro: melhorias da fase 2 | Imediata | Priorizado pelo comitê de sistemas | PARCIAL | L-06 | Pendente | Adotar |
| SIR-067 | 74 | Pesquisa própria: quatro valores, Capex e Opex | Imediata | Concluído ou em produção | LACUNA | L-06 | Pendente | Adotar com ajuste |
| SIR-068 | 75 e 76 | Relatório financeiro: percentual desconfigurado e moeda errada | Imediata | Concluído ou em produção | PREVISTO | L-06 | Pendente | Adotar |
| SIR-069 | 163 | Relatório com moeda errada e percentual com muitas casas | Média | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-070 | 77 | Fontes e links dos dados financeiros somem | Imediata | Concluído ou em produção | PREVISTO | L-06 | Pendente | Adotar |
| SIR-071 | 79 | Histórico financeiro: melhorias da fase 3 | Média | Sem chamado aberto | PARCIAL | L-06 | Pendente | Adotar com ajuste |
| SIR-072 | 159 | Percentual de investimento também para dados antigos | Imediata | Na fila | LACUNA | L-06 | Pendente | Resolver fora do Canis |
| SIR-073 | 29 | Contatos da empresa, da pessoa e de terceiros | Imediata | Na fila | PARCIAL | L-08 | Pendente | Adiar para release futura |
| SIR-074 | 28 | Contatos da empresa copiados para a pessoa | Imediata | Cancelamento solicitado | PARCIAL | L-08, L-19 | Pendente | Adotar |
| SIR-075 | 46 | Contato da empresa: título e obrigatórios | Média | Concluído ou em produção | PARCIAL | L-08 | Pendente | Não adotar |
| SIR-076 | 47 | Contato vindo de parceria ou site: levar ao relatório | Imediata | Na fila | LACUNA | L-17 | Pendente | Adiar para release futura |
| SIR-077 | 48 | Incluir mais de um contato já na inserção | Longa | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-078 | 32 | Celular do Brasil: copiar e máscara | Imediata | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-079 | 33 | Celular internacional | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-080 | 139 | Telefones dos EUA no formato brasileiro | Não informada | Na fila | PREVISTO |  | Pendente | Adotar |
| SIR-081 | 140 | Telefones duplicados ao levar a pessoa para outra empresa | Média | Na fila | PREVISTO |  | Pendente | Adotar |
| SIR-082 | 60 | Inativar o e-mail deixava a pessoa sem e-mail | Imediata | Na fila | PREVISTO | L-02 | Pendente | Adotar |
| SIR-083 | 105 | E-mails marcados com ".old" | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-084 | 57 | Duplicidade de contatos | Imediata | Sem chamado aberto | PREVISTO | L-11 | Pendente | Adotar |
| SIR-085 | 93 | Mesclar cadastros duplicados | Longa | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-086 | 10 | Sugerir pessoas existentes enquanto se digita o nome | Longa | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-087 | 19 | Situação da pessoa: só Ativo e Inativo | Imediata | Na fila | PREVISTO | L-14 | Pendente | Adotar |
| SIR-088 | 136 | Situação da pessoa: ocultar opções em desuso | Média | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-089 | 6 | Exclusão definitiva de pessoa não era definitiva | Imediata | Na fila | PREVISTO |  | Pendente | Adotar |
| SIR-090 | 21 | Foto: não é possível excluir | Imediata | Na fila | LACUNA | L-02, L-08, L-16 | Pendente | Adiar para release futura |
| SIR-091 | 67 | Foto: não é possível excluir (segundo chamado) | Imediata | Na fila | LACUNA | L-02, L-16 | Pendente | Adiar para release futura |
| SIR-092 | 18 | Estado civil: retirar | Imediata | Na fila | FORA DO ESCOPO | L-01 | Pendente | Não adotar |
| SIR-093 | 22 | Natural de: retirar | Imediata | Na fila | FORA DO ESCOPO |  | Pendente | Não adotar |
| SIR-094 | 55 | Data de nascimento: permitir digitar | Longa | Sem chamado aberto | FORA DO ESCOPO |  | Pendente | Não adotar |
| SIR-095 | 120 | Passaporte | Imediata | Na fila | FORA DO ESCOPO | L-01 | Pendente | Não adotar |
| SIR-096 | 123 | Sexo passa a ser Gênero | Imediata | Parcial ou em andamento | PREVISTO |  | Pendente | Adotar |
| SIR-097 | 27 | Caixa "Receber news": o que faz | Média | Na fila | FORA DO ESCOPO |  | Pendente | Não adotar |
| SIR-098 | 54 | Dados inativos poluem a visualização | Imediata | Na fila | PREVISTO |  | Pendente | Adotar |
| SIR-099 | 107 | Observação da pessoa perde o espaçamento | Longa | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-100 | 108 | Observação da pessoa não sai no relatório | Imediata | Concluído ou em produção | PARCIAL | L-19 | Pendente | Não adotar |
| SIR-101 | 109 | Observação da empresa não sai no relatório | Imediata | Concluído ou em produção | PARCIAL | L-19 | Pendente | Não adotar |
| SIR-102 | 14 | Relacionamento de empresa e pessoa: limpar a lista e criar regras | Imediata | Na fila | PARCIAL | L-04 | Pendente | Adotar |
| SIR-103 | 30 | Vínculos empresariais da pessoa e cargos | Imediata | Na fila | PARCIAL | L-02, L-04 | Pendente | Adotar com ajuste |
| SIR-104 | 68 | Grau de importância e nível do cargo: incluir CMO | Imediata | Parcial ou em andamento | PARCIAL | L-01, L-04, L-15 | Pendente | Adotar |
| SIR-105 | 101 | Nível de cargo: trocar não exclui o anterior | Imediata | Concluído ou em produção | PARCIAL |  | Pendente | Adotar com ajuste |
| SIR-106 | 102 | Nível de cargo: mesmo defeito, novo caso | Imediata | Na fila | PARCIAL |  | Pendente | Adotar com ajuste |
| SIR-107 | 85 | Inativações automáticas de empresa e pessoa | Imediata | Priorizado pelo comitê de sistemas | PARCIAL | L-14 | Pendente | Adotar com ajuste |
| SIR-108 | 84 | Inativar a empresa de um CIO deve inativar o e-mail da secretária | Imediata | Na fila | LACUNA | L-01, L-08, L-14 | Pendente | Não adotar |
| SIR-109 | 86 | Inativar pessoa ou empresa inativa o relacionamento | Imediata | Concluído ou em produção | PREVISTO | L-14 | Pendente | Adotar |
| SIR-110 | 153 | Relacionamento "Portal" reativado sozinho em ex-profissionais | Imediata | Concluído ou em produção | PREVISTO | L-02 | Pendente | Adotar |
| SIR-111 | 20 | Fidelidade: renomear para pontuação Fraterno e retirar a categoria de premiação | Imediata | Na fila | LACUNA | L-15 | Pendente | Resolver fora do Canis |
| SIR-112 | 23 | Participações em eventos: inclusão pela pessoa e ordem | Imediata | Na fila | PARCIAL | L-01, L-21 | Pendente | Adotar com ajuste |
| SIR-113 | 113 | Participações da empresa em ordem cronológica | Imediata | Concluído ou em produção | PARCIAL |  | Pendente | Adotar |
| SIR-114 | 24 | Parceiro SAP, informações de eventos e premiações: explicar a origem | Imediata | Na fila | PARCIAL | L-07 | Pendente | Adotar com ajuste |
| SIR-115 | 66 | Ficha de inscrição do EVE: levar os dados para o Sirius | Imediata | Na fila | LACUNA | L-01 | Pendente | Adiar para release futura |
| SIR-116 | 112 | Participações em eventos: espelhamento em tempo real entre EVE e Sirius | Imediata | Na fila | LACUNA | L-01 | Pendente | Adiar para release futura |
| SIR-117 | 26 | Usuário do Portal: tipo de usuário e caixa de newsletter | Imediata | Parcial ou em andamento | LACUNA | L-02 | Pendente | Adiar para release futura |
| SIR-118 | 1 | Integração com o Salesforce | Não informada | Parcial ou em andamento | LACUNA | L-13 | Pendente | Adiar para release futura |
| SIR-119 | 2 | Consulta automática de CNPJ (CNPJá) | Não informada | Concluído ou em produção | PARCIAL |  | Pendente | Adiar para release futura |
| SIR-120 | 59 | Aviso automático de alterações de CIOs | Média | Na fila | PARCIAL | L-03, L-20 | Pendente | Adiar para release futura |
| SIR-121 | 58 | Avisos para o e-mail geral de Leads | Longa | Sem chamado aberto | PARCIAL | L-20 | Pendente | Adiar para release futura |
| SIR-122 | 154 | Responsáveis comerciais: dados desatualizados | Imediata | Concluído ou em produção | PARCIAL | L-13 | Pendente | Adiar para release futura |
| SIR-123 | 34 | Catálogo de soluções e catálogo de interesses: a aba certa para cada tipo de empresa | Imediata | Concluído ou em produção | LACUNA | L-04, L-09 | Pendente | Adiar para release futura |
| SIR-124 | 35 | Relatório do catálogo de interesses | Imediata | Priorizado pelo comitê de sistemas | LACUNA | L-09 | Pendente | Adiar para release futura |
| SIR-125 | 39 | Script de carga do catálogo de interesses | Imediata | Priorizado pelo comitê de sistemas | LACUNA | L-09 | Pendente | Adiar para release futura |
| SIR-126 | 36 | Catálogo de soluções: abas não selecionadas aparecem na tela | Imediata | Concluído ou em produção | NÃO SE APLICA | L-09 | Pendente | Não adotar |
| SIR-127 | 37 | Catálogo de soluções: macro como micro e idioma por país | Imediata | Na fila | PARCIAL | L-09 | Pendente | Adiar para release futura |
| SIR-128 | 38 | Script de carga do catálogo de soluções | Imediata | Parcial ou em andamento | PREVISTO |  | Pendente | Adotar |
| SIR-129 | 61 | Estados de atuação passa a ser abrangência da atuação | Imediata | Na fila | LACUNA | L-09 | Pendente | Adiar para release futura |
| SIR-130 | 103 | Nichos: retirar da pesquisa avançada e do relatório | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-131 | 141 | Relatório do catálogo: seleção múltipla de serviços | Média | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-132 | 142 | Relatório do catálogo: pessoas da empresa, região e contatos | Média | Na fila | PARCIAL | L-09 | Pendente | Adotar com ajuste |
| SIR-133 | 143 | Relatório "catálogo de soluções outros" publicado por engano | Imediata | Concluído ou em produção | NÃO SE APLICA |  | Pendente | Não adotar |
| SIR-134 | 144 | Relatório do catálogo: razão social como primeira coluna | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-135 | 145 | Catálogo de soluções: liberar a edição para toda a equipe de Leads | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-136 | 146 | Relatório do catálogo: ajustes iniciais | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-137 | 51 | Comunidades: categorizar pessoas automaticamente | Imediata | Na fila | LACUNA | L-10 | Pendente | Não adotar |
| SIR-138 | 49 | Comunidades: revisar ao alterar dado financeiro | Imediata | Concluído ou em produção | LACUNA | L-10 | Pendente | Não adotar |
| SIR-139 | 50 | Comunidades: edição não funciona na pessoa aberta pela empresa | Imediata | Concluído ou em produção | PREVISTO | L-10 | Pendente | Adotar |
| SIR-140 | 168 | Relatório Vínculos Empresariais: filtros para trazer menos dados | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-141 | 169 | Relatório Vínculos Empresariais: seleção múltipla, nulos, limite de linhas e títulos | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-142 | 160 | Relatório Vínculos Empresariais: dados saem do lugar | Média | Sem chamado aberto | PREVISTO | L-19 | Pendente | Adotar |
| SIR-143 | 166 | Exportação trazia resultado diferente da tela | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-144 | 174 | Data da última alteração: alteração de quê? | Imediata | Priorizado pelo comitê de sistemas | PREVISTO |  | Pendente | Adotar |
| SIR-145 | 158 | Filtro por estado trazia empresas de outros estados | Imediata | Concluído ou em produção | PREVISTO | L-11 | Pendente | Adotar |
| SIR-146 | 157 | Empresas estrangeiras com estado do Brasil no relatório | Média | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-147 | 161 | EUA: número antes da rua | Média | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-148 | 162 | Última participação em evento no relatório | Média | Na fila | PARCIAL | L-19 | Pendente | Adotar |
| SIR-149 | 167 | Observações e situação da pessoa no relatório | Imediata | Concluído ou em produção | PARCIAL | L-19 | Pendente | Não adotar |
| SIR-150 | 156 | Relatório mostrava relacionamento antigo | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-151 | 164 | Descrever o conteúdo do relatório na tela de pesquisa | Imediata | Sem chamado aberto | PARCIAL |  | Pendente | Adotar |
| SIR-152 | 165 | Seleção múltipla no filtro de cidade | Imediata | Na fila | PARCIAL |  | Pendente | Adotar |
| SIR-153 | 170 | Relatório do catálogo sem pré-visualização | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-154 | 171 | Relatórios com empresas em ordens diferentes | Longa | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-155 | 172 | Razão social antes do nome fantasia no relatório | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-156 | 173 | Relatório não era gerado | Imediata | Concluído ou em produção | NÃO SE APLICA |  | Pendente | Não adotar |
| SIR-157 | 175 | Filtrar por uma coluna oculta dava erro | Imediata | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-158 | 176 | Seleção múltipla no tipo de empresa | Imediata | Sem chamado aberto | LACUNA | L-05 | Pendente | Adiar para release futura |
| SIR-159 | 4 | Pesquisa avançada de empresa: retirar opções em desuso | Média | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-160 | 121 | Pesquisa avançada de pessoa: retirar o pré-filtro | Longa | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-161 | 122 | Resultados de busca espalhados em muitas páginas | Média | Na fila | PREVISTO |  | Pendente | Adotar |
| SIR-162 | 95 | Nível do poder público: filtro trazia opções não pedidas | Imediata | Na fila | PREVISTO | L-05 | Pendente | Adotar |
| SIR-163 | 147 | Gerador de relatório de participação em eventos | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-164 | 148 | Gerador de relatório: desativar se não funciona | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-165 | 149 | Gerador de relatório: erros diversos | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-166 | 150 | Importação em lote de dados | Imediata | Na fila | PREVISTO |  | Pendente | Adotar |
| SIR-167 | 151 | Log do sistema sem os valores financeiros digitados | Média | Na fila | PREVISTO |  | Pendente | Adotar |
| SIR-168 | 152 | Relatórios de rankings e de responsáveis comerciais | Imediata | Concluído ou em produção | PARCIAL | L-12 | Pendente | Adotar com ajuste |
| SIR-169 | 155 | Barra de rolagem horizontal sumiu nos relatórios | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-170 | 7 | Botão "Remover marcações" não faz nada | Longa | Sem chamado aberto | PARCIAL | L-21 | Pendente | Não adotar |
| SIR-171 | 8 | Botão de chamados de Leads na intranet | Imediata | Concluído ou em produção | NÃO SE APLICA |  | Pendente | Não adotar |
| SIR-172 | 9 | Receita líquida exibida como link de telefone | Imediata | Concluído ou em produção | NÃO SE APLICA |  | Pendente | Não adotar |
| SIR-173 | 94 | Navegador acusava que a página não respondia | Imediata | Concluído ou em produção | PREVISTO |  | Pendente | Adotar |
| SIR-174 | 106 | Ordenar os campos por prioridade de uso | Longa | Sem chamado aberto | PREVISTO |  | Pendente | Adotar |
| SIR-175 | 138 | Tela de visualização incompleta e desordenada | Imediata | Na fila | PREVISTO |  | Pendente | Adotar |

## 8. Registro detalhado por tema

### A. Empresa: cadastro, identificação e nomes

#### SIR-001 · Campos obrigatórios da empresa (país, CNPJ, inscrições estadual e municipal)

**Original:** item 41 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim, no Laika · **Por quê:** Decidido em 20/10/2026 (D-09, RN-EMP-001): nome comercial, razão social, país e relacionamento são obrigatórios; a identificação é opcional, com aviso. O Laika já marca empresa sem razão social e sem relacionamento como Crítico. O protótipo segue a regra desde a 0.7.5. Inscrições estadual e municipal não entram (SIR-007).

**Problema:** A tela de cadastro de empresa não mostrava quais campos eram obrigatórios: só se descobria ao salvar. Havia campos obrigatórios escondidos em tabela auxiliar, que travavam os testes do desenvolvedor sem explicação.

**Imagens:** Anotações indicando cada campo obrigatório; comparação do formulário antigo e do novo de empresa, com seções (Dados gerais, Registros legais do Brasil, SAP, Estrutura administrativa, Dados financeiros, Funcionários, Equipamentos) e mensagens de campo obrigatório.

**Pedido:** Obrigatórios: razão social, nome fantasia, país (nos dados da empresa e no endereço), CNPJ ou identificador equivalente (Brasil com dígitos verificados; exterior em texto com letras e números), tipo, segmento, CEP (Brasil), logradouro, número (texto), situação (sem a opção "Selecione"), contato da empresa (tipo e descrição) e tipo de relacionamento. Inscrição estadual e municipal só para o Brasil. No teste de 16/12/24: título "CNPJ / identificador equivalente"; número não pode aceitar só dígitos; ao trocar o país na edição, avisar que o país do endereço ficou diferente.

**Canis:** **PARCIAL** · RN-EMP-001 define os obrigatórios (nome comercial, país, categoria, tipo de relacionamento e identificação ou "não disponível"); asterisco antes de validar (05 §6); identificação por tipo e país (RN-EMP-002). Diferenças: razão social e endereço são opcionais no Canis; inscrição estadual e municipal não existem no modelo; o país é único na empresa, o que elimina a divergência entre país da empresa e do endereço.

**Ação para a especificação:** Decidir se razão social e endereço passam a ser obrigatórios e se o Canis guarda inscrição estadual e municipal.

**Ver também:** SIR-002, SIR-007, SIR-041, SIR-052

#### SIR-002 · Campos obrigatórios com asterisco

**Original:** item 40 · **Prioridade:** Média · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Sugestão da equipe: campos obrigatórios devem ter asterisco.

**Imagens:** Sem imagens.

**Pedido:** Marcar com asterisco todo campo obrigatório.

**Canis:** **PREVISTO** · 05 §6: asterisco e legenda "* obrigatório" visíveis antes de qualquer validação (princípio da v0.1).

**Ver também:** SIR-001

#### SIR-003 · Novo layout do cadastro de empresas

**Original:** item 89 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O formulário de empresa era confuso e diferente entre inserção e edição.

**Imagens:** Documentação do desenvolvedor com o antes e o depois dos modais de inserção e de edição, agora agrupados em seções (Dados gerais, Funcionários, Equipamentos e ERP, Endereço, Registros legais do Brasil, SAP, Estrutura administrativa, Contato, Relacionamento, Institucional) e com mensagens de obrigatório; aprovação da nova separação de tela.

**Pedido:** Organizar os campos em seções lógicas e usar o mesmo layout na inserção e na edição.

**Canis:** **PREVISTO** · 05 §6 (formulários com seções, resumo de erros no topo, validação ao sair do campo) e formulário único para criar e editar (RF-EMP-001, RF-EMP-003).

**Ver também:** SIR-001, SIR-157

#### SIR-004 · CNPJ colado com pontuação perdia os dois últimos dígitos

**Original:** item 42 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Ao colar um CNPJ formatado, o campo cortava os dois últimos dígitos, porque o limite de caracteres contava pontos, barra e hífen. Era preciso apagar a pontuação e digitar o final à mão, o que gerava erros de cadastro.

**Imagens:** Resposta do desenvolvedor e confirmação do teste pela equipe.

**Pedido:** Aceitar o CNPJ colado com pontuação.

**Histórico declarado:** Concluído e testado.

**Canis:** **PREVISTO** · RN-EMP-002: identificação gravada em maiúsculas e sem pontuação; a máscara aparece só na tela.

**Ação para a especificação:** Incluir critério de aceite: colar identificação com pontuação é aceito e normalizado.

**Ver também:** SIR-005

#### SIR-005 · CNPJ: máscara impedia empresa sem CNPJ, duplicidade e rótulo para empresas estrangeiras

**Original:** item 43 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A máscara de CNPJ impedia cadastrar empresa sem CNPJ. O rótulo "CNPJ" não serve para outros países e a mensagem da consulta automática citava CNPJ também para identificadores estrangeiros. O sistema aceitava duas empresas com o mesmo CNPJ ou identificador equivalente, nacionais e estrangeiras. O relatório Vínculos Empresariais e a tela de visualização continuavam com o título CNPJ e aplicavam a máscara de CNPJ em identificadores estrangeiros.

**Imagens:** Visualização com o rótulo "CNPJ / Identificador equivalente"; inserção com país e campo "Ident. equivalente" ao lado do botão de consulta; mensagem "cnpj inválido ou não encontrado" da consulta automática para um identificador estrangeiro; relatório com máscara de CNPJ aplicada a identificadores de empresas dos EUA; empresa estrangeira exibindo rótulo CNPJ vazio.

**Pedido:** Retirar máscara e validação na inserção, como já era na edição. Rótulo "CNPJ" para Brasil, "identificador equivalente" para outros países e "CNPJ / identificador equivalente" quando não há país. Bloquear a mesma identificação no mesmo país com aviso de que a empresa já existe. Usar a nomenclatura do identificador fiscal de cada país.

**Canis:** **PREVISTO** · RN-EMP-002 (valor sem máscara, validação por tipo), RN-EMP-003 (empresa única por país, tipo e valor, com link para a existente), RN-EMP-005 (não disponível só fora do Brasil), lista de tipos de identificação (CNPJ, NIT, RUT, CUIT, RFC, EIN, VAT, Outro) e exportação com o tipo (08 §2).

**Ver também:** SIR-004, SIR-006, SIR-119

#### SIR-006 · CNPJ: máscara não deixava criar empresa sem CNPJ (segundo chamado)

**Original:** item 44 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Mesmo problema do item anterior, aberto de novo em outro chamado.

**Imagens:** As mesmas imagens do item anterior.

**Pedido:** Mesmo pedido.

**Histórico declarado:** O teste de 9/7/26 aprovou máscara, edição, visualização e relatórios.

**Canis:** **PREVISTO** · Ver o item anterior (RN-EMP-002, RN-EMP-003).

**Ver também:** SIR-005

#### SIR-007 · Inscrição estadual e municipal: erro ao salvar

**Original:** item 83 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Inscrição estadual e municipal não são usadas para falar com executivos nem para eventos. Ficam fora do modelo e não são migradas.

**Problema:** Empresas que já tinham inscrição estadual ou municipal não salvavam outras alterações, porque o campo aparecia como inválido; foi preciso apagar as inscrições. A inscrição estadual não aceitava letras, mas existe o valor "ISENTA".

**Imagens:** Sem imagens.

**Pedido:** Aceitar os valores válidos, inclusive "ISENTA".

**Histórico declarado:** Corrigido e testado em 24/6/25 e 14/1/26.

**Canis:** **LACUNA** · O modelo do Canis não tem inscrição estadual nem municipal (02, Empresa).

**Ação para a especificação:** Decidir se as inscrições entram (só Brasil, aceitando "ISENTA" e com validação por UF) ou ficam fora, e registrar o destino desses dados na migração.

**Ver também:** SIR-001

#### SIR-008 · Nome fantasia passa a ser "nome crachá empresa"

**Original:** item 97 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim, no Laika · **Por quê:** Nome comercial é o nome curto de listas e crachás, e a razão social é obrigatória (D-09, RN-EMP-001), como o Laika já confere.

**Problema:** O campo nome fantasia é aberto, sem padrão, e nem sempre existe nas bases usadas na pesquisa.

**Imagens:** Sem imagens.

**Pedido:** Renomear para "Nome crachá empresa" (nome curto usado nos crachás e listas).

**Canis:** **PARCIAL** · O Canis tem nome comercial obrigatório, exibido em listas e títulos, e razão social opcional (RN-EMP-001, RN-EMP-011).

**Ação para a especificação:** Alinhar rótulo e finalidade do nome comercial (nome curto de crachá) e decidir se a razão social passa a ser obrigatória.

**Ver também:** SIR-001, SIR-009, SIR-010

#### SIR-009 · Histórico de nomes da empresa

**Original:** item 96 · **Prioridade:** Média · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Em parte · **Por quê:** Os nomes anteriores já ficam guardados no Histórico de cada empresa (RN-AUD-001). Buscar pelo nome anterior e o campo de marcas ficam para uma release futura.

**Problema:** Não há histórico de trocas de nome fantasia e razão social; hoje os nomes antigos ficam anotados em observação. O CNPJ correto não muda, só os nomes.

**Imagens:** Sem imagens.

**Pedido:** Guardar o histórico de nomes; saber qual dado foi atualizado; avaliar campo de marcas (nome comercial) e obrigatoriedade quando a empresa pertence a grupo; fazer a busca encontrar nomes antigos.

**Canis:** **PARCIAL** · A auditoria guarda toda troca de campo com o valor anterior (RN-AUD-001), visível na aba Histórico para Gestor e Admin. A busca por nome anterior e o campo de marcas não estão previstos (RN-EMP-011 busca só nomes atuais).

**Ação para a especificação:** Decidir se nomes anteriores entram na busca e se há campo de marcas.

**Ver também:** SIR-033, SIR-034

#### SIR-010 · Padrões de escrita da razão social

**Original:** item 98 · **Prioridade:** Média · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, no Laika · **Por quê:** O Laika já avisa nome todo em maiúsculas, espaços extras e a mesma empresa escrita de formas diferentes, sem corrigir sozinho (D-55). Normalização automática da razão social não entra.

**Problema:** Razões sociais são digitadas sem padrão.

**Imagens:** Sem imagens.

**Pedido:** Avisar ao cadastrar: espaço antes e depois do hífen, "S/A" com barra, "LTDA" sem pontos, sem ponto final.

**Canis:** **LACUNA** · RN-GER-003 só normaliza espaços. Não há regra de padrão de razão social.

**Ação para a especificação:** Avaliar aviso não bloqueante ou normalização automática desses padrões.

**Ver também:** SIR-008

#### SIR-011 · Segmentos, segmento pesquisa, setor e estrutura administrativa

**Original:** item 137 · **Prioridade:** Imediata (pedido da diretoria) · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Uma taxonomia nova (natureza, esfera, poder, segmento de pesquisa) pede uma decisão própria. Até lá vale a categoria única (RN-EMP-006).

**Problema:** A estrutura administrativa tem quatro campos obrigatórios (tipo, administração da empresa, nível do poder público, administração pelo poder) com listas longas e misturadas, que mais confundem do que classificam. Os segmentos estão em reestruturação e não batem com os do EVE nem com os das premiações. A pesquisa de soluções cita o segmento e ele não é cadastrado.

**Imagens:** Estrutura administrativa atual; regra que abre os campos quando o tipo é público; opções de Tipo (estatal, privada, misto), de Nível do poder público (autarquia especial, estadual, estadual/municipal, federal, municipal, empresa privada), de Administração pelo poder (legislativo, judiciário, executivo, empresa privada de capital aberto e fechado) e a lista longa de Administração da empresa; segmento e segmento pesquisa obrigatórios, com o setor abrindo conforme o segmento.

**Pedido:** Tipo: estatal, privada ou mista, com título igual ao do EVE; terceiro setor em campo próprio com explicação (fundações, ONGs, institutos filantrópicos). Esfera do poder (antes nível do poder público): só para públicas, sem "empresa privada", com "regional" no lugar de "estadual/municipal" e com distrital. Poder (antes administração pelo poder): só para públicas, com legislativo, judiciário e executivo. Administração da empresa: administração direta, autarquia, empresas públicas e possivelmente binacional, retirando a lista antiga; alternativa proposta: "natureza da empresa" para privadas e mistas (S/A de capital aberto, S/A de capital fechado, limitada). Segmentos: segmento, segmento pesquisa e setor hierárquicos (o pai define as opções do filho), alinhados aos segmentos das premiações e ao EVE e usados no ensalamento dos eventos.

**Canis:** **LACUNA** · O Canis tem só a categoria (24 setores numa lista única, RN-EMP-006). Não há natureza da empresa, esfera, poder, segmento pesquisa nem hierarquia de segmentos.

**Ação para a especificação:** Decidir a taxonomia de empresa do Canis: natureza (privada, pública, mista, terceiro setor), esfera e poder para órgãos públicos e segmentação hierárquica compatível com eventos, premiações e EVE. Impacta RN-EMP-006, os dados financeiros (métricas de órgãos públicos) e a tabela de-para da migração.

**Ver também:** SIR-012, SIR-055, SIR-158, SIR-162

#### SIR-012 · Setores: corrigir os dados do campo que era texto livre

**Original:** item 131 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O setor era digitado livremente e ficou despadronizado.

**Imagens:** Sem imagens.

**Pedido:** Padronizar os valores existentes.

**Canis:** **PREVISTO** · Categoria em lista controlada (RN-EMP-006); migração com tabela de-para e problema "Categoria a revisar" quando não houver correspondência (10 §5).

**Ver também:** SIR-011

#### SIR-013 · Número de funcionários: obrigatório e com definição clara

**Original:** item 104 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim · **Por quê:** O porte em faixas, com ano de referência e opcional (RN-EMP-009), já está no Canis. Número exato e funcionários de TI não entram.

**Problema:** O "Nº global de funcionários" é essencial: sem dado financeiro, é ele que ranqueia as empresas para eventos e produtos. A palavra "global" confunde. Para listas de convidados vale o tamanho da empresa no local do convite, e não o total mundial.

**Imagens:** Formulário de empresa com o campo "Nº global de funcionários" destacado e a situação "Empresa sem CIO" selecionada.

**Pedido:** Tornar o campo obrigatório. Definições com "i" explicativo: número global = total de colaboradores próprios e terceirizados, de qualquer área, local ou regime, interpretado por país ou sede (sugestão de título: "por CNPJ ou identificador equivalente"); nº de funcionários de TI em faixa = total de profissionais de TI próprios e terceirizados, quando não há número exato; nº de funcionários de TI terceirizados; nº de funcionários de TI próprios.

**Canis:** **PARCIAL** · RN-EMP-009 prevê porte em faixa manual (1 a 49, 50 a 249, 250 a 999, 1.000 a 4.999, 5.000 ou mais) com ano de referência, opcional, e "contatos no Canis" calculado. Não há número exato, obrigatoriedade, definição por CNPJ nem funcionários de TI.

**Ação para a especificação:** Decidir entre número exato e faixa, a obrigatoriedade, a definição por CNPJ e se entram os funcionários de TI próprios e terceirizados (ver perfil de TI).

**Ver também:** SIR-014, SIR-015

#### SIR-014 · Novos campos de infraestrutura de TI (notebooks, multifuncionais, servidores virtuais)

**Original:** item 82 · **Prioridade:** Média (incluído por ser simples) · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Resolver fora do Canis · **No Canis hoje:** Não se aplica · **Por quê:** O perfil de TI da empresa (notebooks, servidores, ERP) é dado de pesquisa, não do cadastro de contatos.

**Problema:** A pesquisa pergunta número de notebooks e o Sirius não tinha o campo; impressoras não incluíam multifuncionais; servidores não separavam físicos e virtuais.

**Imagens:** Descrição do chamado com os campos novos e os ajustes (servidores passa a ser servidores físicos; PCs se mantém).

**Pedido:** Criar nº de notebooks e nº de servidores virtuais, renomear servidores para físicos e incluir multifuncionais.

**Canis:** **LACUNA** · O Canis não tem campos de perfil de TI da empresa: funcionários de TI próprios e terceirizados, mainframes, PCs, notebooks, impressoras, servidores físicos e virtuais, ERP e parceiro SAP.

**Ação para a especificação:** Decidir se o Canis guarda o perfil de TI da empresa, usado na pesquisa e na qualificação para eventos, e com quais campos.

**Ver também:** SIR-013, SIR-015

#### SIR-015 · Nº de notebooks e nº de servidores virtuais (criar campos)

**Original:** item 100 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Resolver fora do Canis · **No Canis hoje:** Não se aplica · **Por quê:** Mesmo motivo de SIR-014.

**Problema:** Mesmo pedido do item anterior, em outro chamado.

**Imagens:** Sem imagens.

**Pedido:** Criar os campos nas telas de inserção e edição.

**Canis:** **LACUNA** · Ver o item anterior: perfil de TI não previsto.

**Ver também:** SIR-014

#### SIR-016 · Retirar o campo "Informações extras (descrição)"

**Original:** item 87 · **Prioridade:** Média · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O campo não saía em nenhum relatório e duplicava o papel das observações, em empresa e pessoa. Depois da retirada, ficou a dúvida sobre o destino dos dados que estavam nele. O bloco de observações ficou no meio do formulário.

**Imagens:** Campo de texto "Informações extras (descrição)" riscado; formulários antes e depois, com "Observações empresa" mantido.

**Pedido:** Extrair relatório para Leads, descontinuar o campo e manter só observações, no fim do formulário.

**Canis:** **PREVISTO** · Notas com autor e data e resumo fixo (RN-NOT-001, RN-NOT-002) substituem os campos livres.

**Ação para a especificação:** Na migração, levar o conteúdo de "Informações extras" para uma nota, como está previsto para observações (10 §5).

**Ver também:** SIR-017

#### SIR-017 · Informações extras: opções duplicadas no combo e nas caixas

**Original:** item 88 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** O combo "Informações extras" (TI terceirizada, CHRO terceirizado, CFO terceirizado, CIO em transição, CHRO em transição, CFO em transição, TI em outro local, CHRO em outro local, CFO em outro local) repetia as caixas do rodapé (empresa com CIO em transição, TI terceirizado, CHRO em transição, CHRO terceirizado, CFO em transição, CFO terceirizado).

**Imagens:** Combo e caixas lado a lado; documentação do desenvolvedor mostrando a remoção e o bloco "Visualizar informações antigas" que exibe dados legados na edição até serem realocados.

**Pedido:** Ocultar o combo e as caixas, depois de extrair relatório para migrar os dados ao campo correto.

**Canis:** **FORA DO ESCOPO** · Campos descontinuados não entram no Canis (10 §12, impactos, item 1). Parte do significado ("CIO em transição", "TI terceirizada") reaparece na situação da empresa (ver o tema B).

**Ação para a especificação:** Na migração, decidir se esses dados viram nota ou são descartados.

**Ver também:** SIR-016, SIR-027

#### SIR-018 · Opções repetidas nos combos e caixas (optins)

**Original:** item 110 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Havia opções repetidas entre combos e caixas de seleção.

**Imagens:** Sem imagens.

**Pedido:** Não repetir opções.

**Canis:** **PREVISTO** · Listas controladas mantidas por Administradores, com valores únicos (02, listas controladas; RF-CFG-002).

#### SIR-019 · Salvar edição: o sistema não salvava e não dizia o motivo

**Original:** item 124 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Ao apagar as observações de uma empresa, o sistema não salvava a alteração nem indicava o que estava errado.

**Imagens:** Formulário de edição de empresa estrangeira com dados financeiros, funcionários e SAP; observação usada para registrar um e-mail de convites.

**Pedido:** Salvar ou explicar o erro.

**Canis:** **PREVISTO** · Mensagens de erro no formato "o que aconteceu, por quê, o que fazer" e resumo de erros com link para cada campo (05 §6, §8).

#### SIR-020 · Empresas patrocinadoras surgindo sozinhas com nome de cota

**Original:** item 111 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Aparecem no Sirius empresas patrocinadoras vazias, com nome composto (duas empresas separadas por barra ou traço vertical), sem saber se foi um usuário ou defeito. Vendas reclamou porque elas aparecem no Serpente ao incluir cotas.

**Imagens:** Autocomplete do Serpente mostrando uma dessas empresas com a situação "Empresa sem CIO"; cadastros no Sirius com nome composto, sem dados e sem CNPJ; empresa duplicada com a situação "Empresa com TI terceirizada".

**Pedido:** Rastrear a origem e impedir a criação.

**Canis:** **PREVISTO** · Campos obrigatórios bloqueiam empresa vazia (RN-EMP-001); origem e autor de cada registro ficam guardados (data_source, created_by e auditoria, RN-AUD-001).

**Ação para a especificação:** O substituto da integração com o Serpente (Q-31) não pode criar empresas sem passar pelas validações do Canis.

**Ver também:** SIR-122, SIR-156

#### SIR-021 · Caixa "indicação de empresa"

**Original:** item 53 · **Prioridade:** Média · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Quem indicou a empresa fica numa nota da empresa (RN-NOT-001), sem campo próprio.

**Problema:** Empresas muito pequenas acabam inativadas mesmo quando um cliente pediu que estivessem no evento.

**Imagens:** Sem imagens.

**Pedido:** Caixa "indicação" que abre um campo para descrever de onde veio a indicação.

**Canis:** **LACUNA** · Não há campo de indicação nem regra que impeça inativar empresa indicada.

**Ação para a especificação:** Avaliar um campo "indicada por" ou tratar como nota e motivo de status.

**Ver também:** SIR-076

### B. Empresa: situação e cobertura de CIO

#### SIR-022 · Situação "Empresa sem CIO": a automação parou e deixou empresas em falso ativo

**Original:** item 126 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, desde 03/12/2026 (versão 0.8.2, RN-EMP-012; só o tipo de cargo CIO conta) · **Por quê:** Entra como aviso calculado pelas pessoas com vínculo atual, nunca marcado à mão, usando as condições pela empresa das pessoas (RF-GER-005, D-56). A definição de quem conta como CIO fecha a lacuna L-03.

**Problema:** A automação que alterna a situação entre "Ativa" e "Empresa sem CIO" parou de funcionar e deixou empresas marcadas como ativas sem ter CIO (caso visto no México). O erro afeta listas de convidados, relatórios e visitas, que usam essa situação para saber se a empresa tem liderança de TI cadastrada.

**Imagens:** Regra documentada pelo desenvolvedor e telas de teste: na inserção, a situação nasce como "Sem CIO"; na edição, empresa sem CIO cadastrado não pode ficar "Ativa" nem "CIO temporário/interino", e empresa com CIO não pode ficar "Sem CIO" nem "TI terceirizada"; as opções travadas aparecem desabilitadas no combo.

**Pedido:** Restaurar a automação.

**Histórico declarado:** Concluído, com teste aprovado em 18/6/26.

**Canis:** **LACUNA** · O Canis não tem o conceito de cobertura do público-alvo. O status da empresa é só Ativo, Inativo ou Arquivado, com motivo (RN-STA-001, RN-STA-003), e nenhuma regra olha os vínculos atuais para dizer se a empresa tem CIO.

**Ação para a especificação:** Criar um indicador calculado a partir dos vínculos atuais (por exemplo, "Sem liderança de TI", "CIO temporário", "TI terceirizada"), em vez de uma situação manual mantida por automação. Definir quais tipos de cargo contam como liderança de TI, como tratar empresas patrocinadoras e como o indicador aparece em filtros, exportação e integração com o EVE. Ver a lacuna L-03.

**Ver também:** SIR-013, SIR-023, SIR-024, SIR-025, SIR-026, SIR-027, SIR-088

#### SIR-023 · Empresa ativa sem CIO: o sistema não pode permitir

**Original:** item 135 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, desde 03/12/2026 (versão 0.8.2, RN-EMP-012; só o tipo de cargo CIO conta) · **Por quê:** Faz parte do aviso calculado de SIR-022. CSO não conta como liderança de TI; a pessoa com dois cargos conta pelo cargo de TI.

**Problema:** O sistema deixava empresa "Ativa" sem CIO e empresa com pessoas cadastradas como "sem CIO". Nos testes de março e abril de 2025: incluir um CFO ou CSO ativava a empresa; inativar o CIO com outras pessoas na empresa não mudava a situação; a regra do CSO duplicava o CIO ou agregava CIO nível 1 em vez de nível 2.

**Imagens:** Listas de pessoas da empresa usadas nos testes, com relacionamentos múltiplos por pessoa (por exemplo, "Evento | Pesquisa | Portal") e graus de importância múltiplos (por exemplo, "CIO Nível 1 | CSO Nível 1").

**Pedido:** Bloquear as combinações inválidas e rotular o campo como "Situação cadastro empresa". Regra do CSO: para todo CSO, agregar CIO nível 2, salvo se a empresa já tiver CIO de qualquer nível.

**Histórico declarado:** Aprovado em 24/4/25.

**Canis:** **LACUNA** · Não há regra equivalente (ver SIR-022). O material mostra que, no Sirius, relacionamento da pessoa e grau de importância são multivalorados, enquanto no Canis tipo e nível são únicos por vínculo (RN-VIN-005).

**Ação para a especificação:** Na definição do indicador de cobertura, decidir se CSO conta como liderança de TI e como tratar a pessoa com mais de um papel. Registrar a regra de migração dos graus múltiplos.

**Ver também:** SIR-022, SIR-024, SIR-105

#### SIR-024 · "Sem CIO" em empresas patrocinadoras (relacionamento Comercial Evento)

**Original:** item 133 · **Prioridade:** Imediata · **Situação declarada:** Priorizado pelo comitê de sistemas

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, desde 03/12/2026 (versão 0.8.2, RN-EMP-012; só o tipo de cargo CIO conta) · **Por quê:** No aviso calculado de SIR-022, empresas patrocinadoras ficam fora, e o cargo do lado patrocinador não conta como CIO.

**Problema:** A automação de "sem CIO" também agia sobre empresas patrocinadoras, para as quais o conceito não faz sentido.

**Imagens:** Regras vigentes para empresas com relacionamento Evento: PAT CIO conta como "sem CIO"; CSO conta como liderança de TI (agrega CIO nível 2, salvo se já houver CIO); inativar o CIO, pela empresa ou pela pessoa, muda a empresa para "Empresa sem CIO"; CFO e CSO não podem ativar a empresa como se fossem CIO.

**Pedido:** Decisão tomada com Vendas, RP e Contratos: empresa com relacionamento Comercial Evento só tem Ativo e Inativo, escolhidos à mão, sem automação. As regras de empresas com relacionamento Evento continuam.

**Canis:** **LACUNA** · Não há cobertura de CIO nem distinção entre empresa patrocinadora e empresa do público-alvo além do tipo de relacionamento único (RN-EMP-007) e dos selos derivados de eventos (D-18).

**Ação para a especificação:** Incluir na regra do indicador que empresas patrocinadoras ficam fora do cálculo e que o lado patrocinador (PAT) não conta como CIO. Ver as lacunas L-03 e L-04.

**Ver também:** SIR-022, SIR-023, SIR-026, SIR-102

#### SIR-025 · Empresa aparece "sem CIO" mesmo tendo CIO

**Original:** item 132 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, desde 03/12/2026 (versão 0.8.2, RN-EMP-012; só o tipo de cargo CIO conta) · **Por quê:** Vira caso de teste do aviso calculado: quem é CFO e CIO conta como CIO.

**Problema:** Empresa marcada como "sem CIO" apesar de ter CIO ativo. Suspeita da equipe: o primeiro grau de importância da pessoa interfere (pessoa com CFO nível 1 e CIO nível 1).

**Imagens:** Sem imagens.

**Pedido:** Corrigir a automação.

**Canis:** **LACUNA** · Não há regra equivalente (ver SIR-022). A regra calculada precisará considerar a pessoa com mais de um papel na mesma empresa.

**Ação para a especificação:** Incluir caso de teste: pessoa com dois papéis (por exemplo, CFO e CIO) conta como CIO.

**Ver também:** SIR-022, SIR-023, SIR-105

#### SIR-026 · Situação da empresa patrocinadora afetava inscrições no EVE

**Original:** item 134 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** Chamado aberto por duas usuárias sobre um possível defeito: empresa patrocinadora marcada como "sem CIO" afetava, no EVE, a inscrição de executivos e staffs e o responsável pela cota. O EVE também não trazia alguns patrocinadores na lista de acompanhantes para o tipo "Staff Marketing Revezamento".

**Imagens:** Sem imagens.

**Pedido:** Corrigir.

**Canis:** **LACUNA** · Depende da integração com o EVE, prevista para o R3 pela API do Canis (00, seção "Canis e o EVE"), e da regra de cobertura (SIR-024).

**Ação para a especificação:** Registrar na especificação da integração com o EVE que a situação da empresa e o lado patrocinador condicionam as inscrições. Ver a lacuna L-01.

**Ver também:** SIR-024, SIR-115, SIR-116

#### SIR-027 · Atualizar as opções de situação da empresa

**Original:** item 129 · **Prioridade:** Longa (incluído por ser simples) · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Em parte · **Por quê:** Ficam três coisas separadas. O status do registro (Ativo, Inativo, Arquivado) já existe. O aviso de cobertura de CIO é calculado (SIR-022). A situação cadastral oficial depende da consulta de CNPJ (SIR-119).

**Problema:** As opções de situação estavam desatualizadas: "Pré-seleção" sem uso; faltavam situações para empresa em recuperação judicial, inapta, suspensa ou falida e para CIO temporário ou em transição; "TI terceirizada" existia em dois campos e a caixa não saía no relatório.

**Imagens:** Documentação do desenvolvedor: caixas e combo antigos removidos; dados antigos exibidos em "Reposicionar informações!" na edição até serem realocados; novas situações no combo (Ativo, Inativo, Empresa sem CIO, Empresa com TI terceirizada, Empresa em recuperação judicial/inapta/suspensa/falência, Empresa com CIO temporário/interino).

**Pedido:** Ocultar "Pré-seleção", incluir as novas situações e eliminar a duplicidade. A equipe sugeriu pensar em três ou quatro categorias de empresas falidas porém ativas.

**Canis:** **LACUNA** · O status do Canis é Ativo, Inativo ou Arquivado, com motivo da lista controlada (RN-STA-001, RN-STA-003). Não há situações de negócio (sem CIO, TI terceirizada, CIO temporário) nem situação cadastral oficial (ativa, inapta, suspensa, baixada, recuperação judicial).

**Ação para a especificação:** Separar três conceitos: status do registro no Canis; cobertura de liderança de TI, calculada (SIR-022); situação cadastral oficial, que pode vir da consulta automática de CNPJ (Q-36). Na migração, mapear cada situação do Sirius para um desses destinos.

**Ver também:** SIR-017, SIR-022, SIR-028, SIR-119

#### SIR-028 · Retirar a opção "Selecione" da situação da empresa

**Original:** item 127 · **Prioridade:** Média · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O campo situação é obrigatório e ainda oferece "Selecione" como opção.

**Imagens:** Combo de situação com Ativo, Inativo, Empresa sem CIO, Empresa com TI terceirizada, Empresa em recuperação judicial/inapta/suspensa/falência e Empresa com CIO temporário/interino.

**Pedido:** Retirar "Selecione" de campo obrigatório.

**Canis:** **PREVISTO** · O status é obrigatório e nasce Ativo (02, Empresa; RN-STA-001).

**Ver também:** SIR-027

#### SIR-029 · Dizer de qual situação se trata

**Original:** item 128 · **Prioridade:** Longa (incluído por ser simples) · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Há vários campos chamados "Situação" (relacionamento, empresa, endereço) e não se sabe a qual cada um se refere.

**Imagens:** Sem imagens.

**Pedido:** Rotular cada campo de situação.

**Canis:** **PREVISTO** · Uma situação por registro (status). Endereço e relacionamento não têm situação própria no Canis, e os rótulos seguem o glossário (01).

**Ver também:** SIR-027, SIR-141

#### SIR-030 · Retirar a pré-seleção "Ativas" da pesquisa avançada

**Original:** item 130 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A pesquisa avançada vinha sempre com Situação = Ativo, e a usuária não percebia o filtro aplicado.

**Imagens:** Documentação do desenvolvedor mostrando a remoção das pré-seleções automáticas.

**Pedido:** Começar sem filtro ("Selecione") e deixar a usuária aplicar a situação.

**Canis:** **PREVISTO** · Listas mostram só Ativos por padrão (RN-STA-004), mas todo filtro ativo aparece como chip removível, com "Limpar tudo" (D-35, RF-PES-004).

**Ação para a especificação:** Validar no teste com usuários (D-40) se o padrão "Ativos" fica evidente. Se não ficar, começar sem filtro, como pede a operação.

**Ver também:** SIR-130, SIR-160

#### SIR-031 · Empresa inativa aparecia no relatório filtrado por país

**Original:** item 125 · **Prioridade:** Imediata · **Situação declarada:** Concluído, com questionamento adicional ao desenvolvedor

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Empresa inativa e sem endereço aparecia no relatório de ativas. Depois da correção restou uma diferença: inativas sem endereço não aparecem por região, estado ou cidade, só por país, porque no Sirius o país vem do cadastro da empresa e o estado vem do endereço (questionamento de 24/9/26).

**Imagens:** Empresa inativa sem endereço; pesquisa avançada do relatório Vínculos Empresariais com filtros de empresa e de pessoa, "Somente resultados com campos vazios", "Data da última atualização cadastral" e "Personalização" para ocultar colunas.

**Pedido:** Não trazer empresas inativas quando o filtro é de ativas.

**Canis:** **PREVISTO** · O status vale igualmente para qualquer filtro (RN-STA-004), e país e estado ficam na mesma entidade Empresa (RN-FMT-001, RN-FMT-002), o que elimina a diferença entre filtrar por país e por estado.

**Ação para a especificação:** Critério de aceite: a contagem de uma lista filtrada por status é a mesma com qualquer combinação de filtros geográficos.

**Ver também:** SIR-041, SIR-143, SIR-145

#### SIR-032 · Diferenciar por cores empresas patrocinadoras e empresas de CIO

**Original:** item 56 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim · **Por quê:** Os selos de patrocinador ("Patrocinador 2025") já aparecem nas listas e no cabeçalho, com texto além da cor (D-18).

**Problema:** Não se identifica de imediato se a empresa é patrocinadora ou do público-alvo.

**Imagens:** Sugestão de usar cores como nos cordões de crachá dos eventos.

**Pedido:** Diferenciar por cor empresas PAT e empresas de CIO.

**Canis:** **PARCIAL** · Tipo de relacionamento manual e selos derivados de eventos, por exemplo "Patrocinador 2025" (RN-EMP-007, D-18). Nenhuma informação é transmitida só por cor (05 §10).

**Ação para a especificação:** Garantir que o selo ou rótulo de patrocinador apareça nas listas e no cabeçalho, com ícone e texto além da cor. Depende da lista de relacionamentos (Q-21).

**Ver também:** SIR-024, SIR-102

### C. Empresa: abas complementares e estrutura de grupo

#### SIR-033 · Nova seção para desenhar a estrutura da empresa

**Original:** item 3 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Ligar empresas em grupo (controladora, filiais) é uma mudança grande no modelo. Até lá, a estrutura fica numa nota da empresa.

**Problema:** Não há como registrar a estrutura organizacional ou societária da empresa, por exemplo um órgão público com organizações subordinadas, cada uma com CNPJ próprio.

**Imagens:** Conversa com a TI sobre um órgão público com três organizações subordinadas, cada uma com CNPJ próprio e um contato nível 1; a TI pediu um chamado detalhado e ficou decidido um campo único, sem triangulação.

**Pedido:** Seção "Estrutura" no fim do perfil da empresa, com texto e imagem sem o limite de 250x250, no mesmo layout da seção Institucional e com "i" explicativo ("Insira aqui, em texto ou imagem, a estrutura de relações desta empresa: grupo, controle, subordinação, vinculação"). Protótipo em Figma. Acréscimo de 27/7/26: o ideal é correlacionar os CNPJs no desenho, para ter a visão de grupo.

**Canis:** **LACUNA** · Cada CNPJ é uma empresa separada, sem aviso por raiz (RN-EMP-004, D-10). Não existe relação entre empresas (grupo, controladora, subordinada). Notas e resumo (RN-NOT-001, RN-NOT-002) guardam só texto.

**Ação para a especificação:** Decidir se o Canis terá relação entre empresas (grupo, controladora, subordinada), com navegação entre elas, ou se a estrutura fica em nota. Ver a lacuna L-11.

**Ver também:** SIR-009, SIR-034, SIR-084

#### SIR-034 · Guarda-chuva de empresas: grupos, matriz e filiais

**Original:** item 69 · **Prioridade:** Imediata · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Mesmo motivo de SIR-033. O faturamento do grupo só faz sentido com a ligação entre empresas.

**Problema:** Não há visão de grupos para entender organogramas nem de empresas relacionadas.

**Imagens:** Anotações: "i" com regras de cadastro de nomes; fluxo de histórico de razão social e nome fantasia; sinalizar mudança de razão social; nomes antigos na busca; árvore de grupos; conversa sobre uma aba Grupos/Holdings com empresas relacionadas em hierarquia (empresa-mãe, matriz, vínculo de TI, faturamento consolidado).

**Pedido:** Aba de empresas relacionadas (matriz e filiais, grupo) e histórico de nomes.

**Canis:** **LACUNA** · Sem relação entre empresas e sem histórico de nomes pesquisável: a busca cobre só nome comercial e razão social atuais (RN-EMP-011).

**Ação para a especificação:** Mesma decisão de SIR-033. Faturamento consolidado de grupo só faz sentido se a relação for criada.

**Ver também:** SIR-009, SIR-010, SIR-033

#### SIR-035 · Campo Institucional: esclarecer ou retirar

**Original:** item 11 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** Ninguém sabe de onde vem nem para que serve o campo Institucional (texto e imagem de 250x250).

**Imagens:** Seção Institucional com editor de texto e imagem; comentário de que seria para empresas patrocinadoras, espelhando o perfil da empresa no Exclusive Lounge.

**Pedido:** Pedir ao desenvolvedor que mapeie a origem e o uso; decidir entre manter com "i" explicativo ou retirar.

**Canis:** **LACUNA** · Não há perfil institucional nem logotipo da empresa; há descrição e resumo (RN-EMP-001, RN-NOT-002).

**Ação para a especificação:** Decidir junto com o substituto da integração com o Portal (Q-31) se o Canis guarda perfil institucional de patrocinador (texto e logotipo). Ver as lacunas L-02 e L-16.

**Ver também:** SIR-033, SIR-117

#### SIR-036 · Aba Rankings: manter e reestruturar

**Original:** item 12 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Rankings de empresas ainda são usados por RP, mas não fazem parte do cadastro básico. Ficam para uma release futura.

**Problema:** A aba Rankings estava abandonada, com colunas sem uso e tipos de ranking desatualizados.

**Imagens:** Aba Rankings (Ranking, Ano, Posição, Posição Pesquisa, Situação, Atualização); comentário sobre rankings nacionais e internacionais anuais e o fim do ranking interno; formulário de cadastro de ranking com Situação e Posição (Pesquisa de Tendências) riscados.

**Pedido:** Manter a aba, com Leads voltando a preencher quando a empresa vier de ranking, e "i" no título ("Responsável pelo preenchimento: Leads"). Retirar Situação e Posição (Pesquisa de Tendências). Renomear os tipos no padrão "fonte: nome do ranking" (por exemplo, Exame, Valor 1000, IstoÉ Dinheiro, Amanhã, América Economía, Merco, Expansión, IT Forum e os rankings internos 3000, 4000 e 5000), acrescentar "Ranking informal" (Google, IAs, LinkedIn, plataformas verificadoras, fonte terceirizada) e retirar tipos sem uso.

**Canis:** **LACUNA** · Não há entidade de ranking de empresa. Prêmios (RN-PRE-001, D-22) premiam pessoa ou empresa, o que é outra coisa.

**Ação para a especificação:** Decidir se o Canis guarda rankings de empresas (fonte, ano, posição), usados para priorizar empresas e ainda consumidos por RP. Ver a lacuna L-12.

**Ver também:** SIR-140, SIR-168

#### SIR-037 · Ocultar a aba Comercial

**Original:** item 15 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** A aba Comercial (Empresas parceiras, Eventos de interesse, Participações em eventos concorrentes) está desatualizada e sem uso.

**Imagens:** Aba Comercial com os três blocos.

**Pedido:** Ocultar a aba.

**Canis:** **FORA DO ESCOPO** · O Canis não tem esses dados, o que está alinhado com o pedido.

**Ação para a especificação:** Na migração, decidir se o conteúdo existente vira nota ou é descartado.

**Ver também:** SIR-038, SIR-039

#### SIR-038 · Aba Responsável comercial: reestruturar

**Original:** item 16 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** O responsável comercial depende da integração com o Salesforce, que ficou para a R3.

**Problema:** Ninguém usa a aba; a lista de responsáveis está desatualizada (há registros de 2014) e a aba aparece para empresas convidadas, quando só faz sentido para patrocinadoras.

**Imagens:** Aba com Nome, Situação e Atualização; combo com nomes da equipe.

**Pedido:** Atualizar os nomes; mostrar a aba só para patrocinadoras; Leads preenche o responsável comercial que pediu o cadastro da empresa, com "i". No futuro, trazer o dado do Salesforce por integração.

**Canis:** **LACUNA** · Não há responsável comercial (dono da conta) na empresa.

**Ação para a especificação:** Decidir se a empresa patrocinadora tem um usuário responsável e se o dado vem da integração com o Salesforce. Ver a lacuna L-13.

**Ver também:** SIR-118, SIR-122, SIR-168

#### SIR-039 · Abas Visitas efetuadas e Canais: explicar e manter como histórico

**Original:** item 17 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** As abas não são preenchidas por Leads e não dizem quem é o responsável.

**Imagens:** Aba Visitas efetuadas da empresa.

**Pedido:** Pôr "i" em cada aba: Visitas efetuadas é responsabilidade de Relacionamento, não é mais alimentada e fica como histórico; Canais é responsabilidade do Projeto Canais e pode ser retomada.

**Canis:** **FORA DO ESCOPO** · O Canis não tem visitas nem canais.

**Ação para a especificação:** Na migração, decidir se o histórico de visitas vira nota (RN-NOT-001) ou é descartado, e se o Projeto Canais precisa de algo no R1.

**Ver também:** SIR-037, SIR-040

#### SIR-040 · Visitas a empresas na pessoa

**Original:** item 25 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** A pessoa tem uma aba de visitas a empresas, possivelmente replicada da empresa.

**Imagens:** Abas vazias: Visitas a empresas (pessoa) e Visitas efetuadas (empresa).

**Pedido:** Extrair relatório antes de ocultar. Decisão: ocultar.

**Canis:** **FORA DO ESCOPO** · O Canis não tem visitas.

**Ação para a especificação:** Mesmo destino de migração de SIR-039.

**Ver também:** SIR-039

### D. Endereço, país, estado e cidade

#### SIR-041 · País diferente entre os dados gerais e o endereço da empresa

**Original:** item 115 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A empresa podia ter um país nos dados gerais e outro no endereço. Estados digitados livremente agravavam as divergências.

**Imagens:** Telas de inserção e edição com país nos dois lugares; destaque de cor quando o país do endereço muda junto; relatório com as duas colunas de país.

**Pedido:** País obrigatório nos dois lugares; bloquear divergência ao criar a empresa; não bloquear ao incluir outro endereço (filial em outro país); padrão "Selecione" e não "Brasil"; relatório mostra o país do cadastro, mas a busca considera os dois; tarefa de revisão dos países divergentes.

**Histórico declarado:** O desenvolvedor fez o país do endereço mudar junto com o da empresa.

**Canis:** **PREVISTO** · Um único país por empresa (RN-FMT-001); o endereço não tem país próprio; filial é outra empresa (RN-EMP-004).

**Ação para a especificação:** País da empresa sem valor padrão, para evitar "Brasil" por engano.

**Ver também:** SIR-001, SIR-042, SIR-043, SIR-145

#### SIR-042 · Triangulação entre país, país do endereço e moeda parou

**Original:** item 114 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Regressão: escolher o país deixou de preencher a moeda e o país do endereço.

**Imagens:** As mesmas capturas de SIR-058: formulário com os campos em erro e a correção.

**Pedido:** Restaurar.

**Histórico declarado:** Concluído (mesmo conteúdo de SIR-058).

**Canis:** **PREVISTO** · País único por empresa (RN-FMT-001) e moeda padrão pelo país em cada valor financeiro (RN-EMP-008, Q-20).

**Ver também:** SIR-041, SIR-057, SIR-058

#### SIR-043 · Empresas com país divergente: lista para correção

**Original:** item 116 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Em parte · **Por quê:** O Canis não deixa a empresa ter dois países. O legado é corrigido na limpeza com o Laika antes da importação e no perfilamento da migração (10 §7).

**Problema:** Havia empresas com país diferente entre o cadastro e o endereço.

**Imagens:** Sem imagens.

**Pedido:** Gerar lista para correção.

**Canis:** **PARCIAL** · O modelo impede a divergência daqui para frente, mas o legado precisa ser tratado.

**Ação para a especificação:** Incluir no perfilamento da migração (10 §7) as empresas com país divergente e definir qual país vence.

**Ver também:** SIR-041, SIR-044

#### SIR-044 · Estados nulos ou preenchidos incorretamente

**Original:** item 117 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, no Laika · **Por quê:** O Laika já avisa UF inválida no Brasil e corrige com "Trocar valores" antes da importação.

**Problema:** Há estados vazios ou com valores errados.

**Imagens:** Sem imagens.

**Pedido:** Gerar tabela de estados nulos e incorretos para correção.

**Canis:** **PARCIAL** · Endereço estruturado com "UF ou estado" (RN-FMT-002), sem lista de referência por país.

**Ação para a especificação:** Incluir no perfilamento da migração os estados fora da lista de referência, com tabela de-para.

**Ver também:** SIR-045, SIR-046

#### SIR-045 · Países sem lista de estados

**Original:** item 118 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Fora do Brasil, o estado segue como texto. Uma lista oficial por país fica para uma release futura.

**Problema:** Sem lista de estados, os usuários digitam errado. O volume é relevante: Colômbia 1.015, Argentina 693, Chile 686, Peru 523 e EUA 308 cadastros.

**Imagens:** Contagem de cadastros por país.

**Pedido:** Listar os estados em combo; seleção múltipla de estados no relatório; título "Estados / Departamentos".

**Histórico declarado:** Testes aprovados em 26/6/25 e 9/7/25.

**Canis:** **PARCIAL** · RN-FMT-002 prevê "UF ou estado" sem lista por país. Filtros com seleção múltipla estão previstos (05 §4).

**Ação para a especificação:** Definir a fonte das subdivisões por país (por exemplo, ISO 3166-2), o rótulo por país (estado, departamento, região, província) e se o campo é lista ou texto fora do Brasil. Ver a lacuna L-18.

**Ver também:** SIR-046, SIR-047, SIR-048, SIR-049

#### SIR-046 · Colômbia sem lista de departamentos na pesquisa do relatório

**Original:** item 119 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, no Laika · **Por quê:** Os departamentos escritos de formas diferentes são corrigidos com "Trocar valores" no Laika antes da importação. A lista por país segue SIR-045.

**Problema:** Faltava o combo de departamentos da Colômbia na pesquisa avançada do relatório. O combo montado a partir de valores digitados trouxe opções erradas: códigos, siglas, cidades e variações de grafia da capital e do departamento dela.

**Imagens:** Pesquisa avançada do relatório Vínculos Empresariais com filtros de pessoa, "Resultados com/sem", "Somente resultados com campos vazios" e "Personalização" para ocultar colunas; combos com valores errados.

**Pedido:** Cada país abre os próprios estados, sem separar "Estados Brasil e México" de "Outros estados"; usar fonte confiável e lista completa; regra de correção "se X, vira Y"; países e estados na língua de cada país (22/5/25).

**Histórico declarado:** Teste aprovado em 22/5/25; cidade continua texto livre.

**Canis:** **PARCIAL** · O país é exibido pelo nome em português (RN-FMT-001) e as listas seguem o idioma da interface (D-39). Não há lista de subdivisões.

**Ação para a especificação:** Decidir se nomes de estados aparecem na língua do país ou na da interface. Na migração, normalizar estados digitados com tabela de-para. Observação para a tabela de-para: o chamado fala em 33 departamentos mais o distrito capital e lista 33 nomes, mas um deles ("Guindía") parece duplicar Quindío; a Colômbia tem 32 departamentos e o distrito capital (confiança alta).

**Ver também:** SIR-044, SIR-045

#### SIR-047 · Combo de estados: seleção múltipla e título

**Original:** item 52 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** No relatório Vínculos Empresariais só se escolhia um estado, e o título "Estado" não serve para países com departamentos, como a Colômbia.

**Imagens:** Sem imagens.

**Pedido:** Seleção múltipla e título "Estados / Departamentos".

**Canis:** **PREVISTO** · Filtros de lista com "é qualquer de" (05 §4).

**Ação para a especificação:** O rótulo da subdivisão por país fica na decisão de SIR-045.

**Ver também:** SIR-045, SIR-152

#### SIR-048 · Pesquisa avançada: estado só do Brasil e sem filtro de país

**Original:** item 5 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Em parte · **Por quê:** O filtro por país já existe. O filtro por estado fora do Brasil segue SIR-045.

**Problema:** O combo Estado da pesquisa avançada só tem estados brasileiros (e "BRA Nacional"), enquanto a cidade é texto e funciona para todos os países.

**Imagens:** Pesquisa avançada com Razão social, Cidade (texto), Estado (combo), Relacionamento, Situação e Integrado ao SAP; combo com as UFs.

**Pedido:** Estado em texto descritivo e inclusão do filtro País.

**Canis:** **PARCIAL** · País ISO por empresa (RN-FMT-001) e filtro por país (RF-EMP-006). Falta a regra de estado ou província fora do Brasil.

**Ação para a especificação:** Ver SIR-045.

**Ver também:** SIR-045, SIR-159

#### SIR-049 · Chile: a capital não aparece na lista de estados

**Original:** item 31 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Segue SIR-045.

**Problema:** Ao gerar o relatório do Chile, a lista não oferecia "Santiago", só "Santiago del Estero" (província da Argentina). O título do chamado fala em celular, mas o conteúdo trata de estado e região.

**Imagens:** Resposta do desenvolvedor: não é erro; o campo lista divisões administrativas, e Santiago pertence à Región Metropolitana de Santiago; listar cidades seria mudança de regra.

**Pedido:** Corrigir a lista.

**Canis:** **PARCIAL** · Endereço com "UF ou estado" (RN-FMT-002), sem fonte de subdivisões nem rótulo por país.

**Ação para a especificação:** Ver SIR-045: fonte oficial das subdivisões e rótulo por país, deixando claro na tela que o campo é a subdivisão e não a cidade.

**Ver também:** SIR-045, SIR-050

#### SIR-050 · México: cidades duplicadas no Distrito Federal

**Original:** item 62 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, no Laika · **Por quê:** A cidade segue como texto. As escritas duplicadas são corrigidas com "Trocar valores" no Laika antes da importação.

**Problema:** Para o Distrito Federal, o combo de cidades lista a Ciudad de México e as 16 alcaldías como cidades separadas, o que distorce filtros, segmentação, relatórios e a seleção de empresas para eventos.

**Imagens:** Tabela de equivalência entre México e Brasil: estado, município, alcaldía (subprefeitura) e colonia (bairro).

**Pedido:** Tratar as alcaldías como parte da Ciudad de México.

**Canis:** **PARCIAL** · RN-FMT-002 não define fonte de cidades nem regra para casos especiais; cidade é texto.

**Ação para a especificação:** Se a cidade virar lista, usar fonte oficial e regra para capitais divididas; se ficar texto, normalizar na migração.

**Ver também:** SIR-049, SIR-152

#### SIR-051 · Endereço da empresa e da pessoa: tipos, cópias e home office

**Original:** item 13 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Sim · **Por quê:** O endereço fica só na empresa, e a pessoa usa o da empresa do vínculo atual (RN-GER-001). Endereço residencial não é guardado (RN-LGP-003). Cada CNPJ já é uma empresa.

**Problema:** Empresa: o relatório não mostra o tipo de endereço; o mesmo endereço pode ser vinculado várias vezes; o tipo só aparece na edição. Pessoa: vincular o endereço da empresa usa um ícone de lápis, que sugere edição; há endereço residencial e botão "+" de endereço próprio. A lista de convidados é puxada por pessoa, então o endereço precisa estar certo.

**Imagens:** Combo de tipo de endereço da empresa (Matriz, Filial, Cobrança, Pessoal) com Cobrança e Pessoal marcados para retirar; ícone de importação; combo da pessoa (Residencial, Comercial); tela da pessoa com "Endereços da pessoa" e "Endereços da empresa".

**Pedido:** Empresa: coluna de tipo no relatório; tipo obrigatório, também na inserção e na visualização; manter só Matriz e Filial; mostrar matriz ou filial na tela principal; avisar ao remover a última pessoa ativa que usa um endereço. Pessoa: renomear para "vincular endereço empresa" e trocar os ícones; marcar "Comercial" ao importar da empresa; trocar "Residencial" por uma caixa "home office/remoto" que abre endereço com só o estado obrigatório; retirar o "+", porque o endereço vem sempre da empresa, exceto em home office.

**Canis:** **PARCIAL** · Endereço só na empresa (RN-FMT-002), herdado pela pessoa pelo vínculo (RN-GER-001); endereço residencial proibido (RN-LGP-003); cada CNPJ é uma empresa (RN-EMP-004). Faltam o indicador de matriz ou filial, a ligação da filial com a matriz e o estado da pessoa em home office.

**Ação para a especificação:** Decidir se a empresa tem indicador matriz ou filial e se a pessoa em trabalho remoto pode ter só o estado, à luz de RN-LGP-003 (o estado sozinho não identifica a residência).

**Ver também:** SIR-052, SIR-074, SIR-107, SIR-145

#### SIR-052 · Endereço da empresa: campos obrigatórios

**Original:** item 63 · **Prioridade:** Média · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Sim · **Por quê:** O endereço segue opcional (RN-EMP-001): o contato com executivos não depende dele.

**Problema:** O número do endereço não conseguia ser obrigatório e só aceitava dígitos; o CEP devia ser obrigatório só no Brasil.

**Imagens:** Formulário de endereço: Tipo, País, CEP, Logradouro, Nº (descritivo), Complemento, Bairro, Estado, Cidade e Situação do endereço, sem "Selecione".

**Pedido:** Definir os obrigatórios do endereço.

**Canis:** **PARCIAL** · Endereço opcional (RN-EMP-001); número em texto; CEP de 8 dígitos para o Brasil (RN-FMT-002).

**Ação para a especificação:** Decidir se o endereço é obrigatório (o Sirius exige CEP no Brasil, logradouro e número).

**Ver também:** SIR-001, SIR-053

#### SIR-053 · Número do endereço com letras e caracteres especiais

**Original:** item 99 · **Prioridade:** Imediata · **Situação declarada:** Concluído com ressalva: não foi possível resolver

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O número do endereço só aceitava dígitos, mas há números com letras e símbolos.

**Imagens:** Campo de número com a mensagem de validação.

**Pedido:** Abrir o campo para letras e caracteres especiais.

**Histórico declarado:** O desenvolvedor não conseguiu resolver.

**Canis:** **PREVISTO** · Número do endereço é texto (02, Empresa).

**Ver também:** SIR-052

#### SIR-054 · CEP preenche o endereço automaticamente

**Original:** item 45 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Sim · **Por quê:** O CEP brasileiro já preenche o endereço. Outros países ficam para uma release futura.

**Problema:** O endereço é digitado inteiro à mão.

**Imagens:** Sem imagens.

**Pedido:** Preencher o endereço a partir do CEP ou do código postal do país.

**Canis:** **PARCIAL** · Preenchimento automático opcional só para o CEP brasileiro (RN-FMT-002).

**Ação para a especificação:** Decidir se outros países terão preenchimento por código postal (candidato a release futura).

**Ver também:** SIR-052

### E. Moeda e dados financeiros

#### SIR-055 · Histórico financeiro: faturamento e investimento em TI por ano

**Original:** item 65 · **Prioridade:** Imediata · **Situação declarada:** Versão 1.0 em produção desde 11/2025; versão 2.0 priorizada pelo comitê de sistemas

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim · **Por quê:** Um valor por ano e métrica, com moeda, fonte e confiança, sem apagar anos anteriores, já está no Canis. As métricas foram reduzidas ao essencial em 02/12/2026 (D-59 item 17), e os cálculos financeiros ficam no Vezen.

**Problema:** Chamado aberto desde agosto de 2023. Os dados financeiros eram um valor único, sem ano nem fonte, e as fontes ficavam anotadas em observações.

**Imagens:** Campos excluídos; desenho das linhas por tipo de empresa (investimento em TI e pesquisa para todas; faturamento só para privada e mista; licitado, orçado e empenhado só para pública); combos de fonte; botões; modal de cadastro de dados financeiros (ano com "Não datado", valores, fonte, link); aba Histórico Financeiro com ano, campo, valor, tipo de fonte, link, "Dados anteriores" e observação legada.

**Pedido:** Regras pedidas e implantadas na versão 1.0 (cerca de 40). Principais: histórico na aba Histórico Financeiro, com várias linhas de valor e ano, e relatório com uma coluna por ano e métrica (N/A quando não se aplica; sem dado novo, repete o anterior); fonte e link por linha; órgãos públicos com licitado, orçado e empenhado; privadas e mistas com faturamento (no Brasil, "Receita líquida / Faturamento anual"); todas com investimento em TI e valor da pesquisa própria; percentual de investimento calculado (privada e mista: investimento dividido pelo faturamento; pública: investimento dividido pelo empenhado); fontes Bolsa de valores, Notícias, Estimativa, Portal da Transparência e LOA; só os últimos 5 anos editáveis, com os anteriores congelados em "Dados anteriores"; opção "Não datado"; caixa "Não divulga dados financeiros"; botão para escolher o dado principal exibido na tela; retirada de Repasse federal, Vendas anuais, Receita líquida e Patrimônio líquido de fontes antigas; vírgula e ponto formatados sozinhos; uso do histórico com permissão; estrutura simples para empresas do exterior; dado principal enviado ao EVE.

**Histórico declarado:** Versão 1.0 em produção desde 11/2025, com cerca de 40 regras. A versão 2.0 está em elaboração.

**Canis:** **PARCIAL** · Um valor por ano, com moeda, fonte e confiança, sem apagar anos anteriores (RN-EMP-008, RF-EMP-005). Faltam: métricas de órgãos públicos; valor da pesquisa própria; natureza da empresa, que define métricas e fórmula; percentual calculado; link da fonte; lista de fontes da operação (o modelo propõe Relatório publicado, Informado pela empresa, Estimativa interna e Fonte de mercado); "Não datado", já que o Canis exige ano; "Não divulga"; dado principal no cabeçalho; relatório com colunas por ano, enquanto a exportação do Canis tem uma linha por valor; envio ao EVE. O Canis permite editar qualquer ano, com auditoria, e o Sirius só os últimos 5.

**Ação para a especificação:** Revisar RN-EMP-008 e D-17 com este material (lacuna L-06) e decidir a regra de edição de anos antigos.

**Ver também:** SIR-011, SIR-056, SIR-060, SIR-064, SIR-065, SIR-066, SIR-067, SIR-071

#### SIR-056 · Retirar os campos financeiros em faixa e alinhar a moeda ao país

**Original:** item 64 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Faturamento anual e gasto anual com TI tinham campos em faixa (por exemplo, "menos de 10 milhões"), obsoletos, ao lado dos valores. A moeda não acompanhava o país.

**Imagens:** Conversas; combos de faixa riscados e suas opções; pergunta da pesquisa (em mil, milhões ou bilhões); seção de dados financeiros; lista de moedas; estrutura administrativa.

**Pedido:** Manter só valores, sem cifrão no título. Moeda obrigatória e preenchida pelo país: Brasil, Real (R$); Colômbia, Peso colombiano ($); Argentina, Peso argentino ($); Chile, Peso chileno (CLP$); Peru, Nuevo Sol (S/.); México, Peso mexicano (MXN); EUA, Dólar (US$). Na edição, trocar o país não troca a moeda (sem alerta); na inserção, a moeda continua editável. Empresa com endereços em dois países mantém o dado.

**Canis:** **PREVISTO** · Valores sem faixa, cada um com moeda ISO 4217 e moeda padrão do país (RN-EMP-008, Q-20); exibição com código de moeda (05 §11).

**Ação para a especificação:** Na migração, decidir se as faixas antigas são descartadas ou viram nota. Não confundir com o porte, que é uma faixa de funcionários (RN-EMP-009).

**Ver também:** SIR-042, SIR-055, SIR-057, SIR-058

#### SIR-057 · Moeda alinhada ao país

**Original:** item 90 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Mesmo pedido de SIR-056: a moeda não aparecia automaticamente conforme o país.

**Imagens:** Anotação "aparecer a moeda correspondente automaticamente".

**Pedido:** Moeda automática pelo país, obrigatória.

**Canis:** **PREVISTO** · Moeda padrão pelo país da empresa (RN-EMP-008, Q-20).

**Ver também:** SIR-056, SIR-058

#### SIR-058 · Moeda: a triangulação com o país parou

**Original:** item 91 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Regressão: o país deixou de preencher a moeda, e o país do endereço preenchido continuava marcado em vermelho.

**Imagens:** Formulário com os campos em erro e a correção.

**Pedido:** A mensagem de erro some ao preencher, sem novo envio; na edição, trocar o país atualiza a moeda.

**Histórico declarado:** Teste aprovado em 10/7/26.

**Canis:** **PREVISTO** · Moeda padrão pelo país (RN-EMP-008) e validação ao sair do campo (05 §6).

**Ação para a especificação:** Incluir teste automatizado da moeda padrão, porque a regra quebrou mais de uma vez no Sirius.

**Ver também:** SIR-042, SIR-056, SIR-057

#### SIR-059 · Conversão automática de moeda

**Original:** item 92 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** Não há como comparar valores em moedas diferentes.

**Imagens:** Ideia de usar uma API de câmbio com escolha da moeda de destino.

**Pedido:** Converter valores para qualquer moeda automaticamente.

**Canis:** **FORA DO ESCOPO** · Sem conversão de moeda no R1 (RN-EMP-008, D-17).

**Ação para a especificação:** Registrar como candidato a release futura.

**Ver também:** SIR-056

#### SIR-060 · Percentual de investimento em TI (campo calculado)

**Original:** item 80 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Resolver fora do Canis · **No Canis hoje:** Não se aplica · **Por quê:** O percentual de investimento em TI é um cálculo financeiro, e quem calcula dados financeiros é o Vezen (D-59 item 17).

**Problema:** Não havia o percentual de investimento em TI sobre o faturamento.

**Imagens:** Formulários com o novo campo; nível do poder público e administração pelo poder obrigatórios; observações usadas para registrar fontes de dados financeiros.

**Pedido:** Campo calculado, só leitura: investimento em TI dividido pelo faturamento; zero quando algum valor é zero; na inserção, edição, visualização e no relatório Vínculos Empresariais.

**Histórico declarado:** Testado em fevereiro e março de 2025.

**Canis:** **LACUNA** · Não há indicador calculado nos dados financeiros.

**Ação para a especificação:** Definir o percentual (fórmula por natureza da empresa, ano de referência quando os anos das métricas diferem, arredondamento) e incluí-lo na tela e na exportação. Ver a lacuna L-06.

**Ver também:** SIR-055, SIR-061, SIR-068, SIR-072

#### SIR-061 · Percentual de investimento de empresa mista parou de calcular

**Original:** item 78 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Resolver fora do Canis · **No Canis hoje:** Não se aplica · **Por quê:** Mesmo motivo de SIR-060.

**Problema:** Regressão: o cálculo parou só para empresas mistas no Brasil; estatais e privadas funcionavam.

**Imagens:** Sem imagens.

**Pedido:** Corrigir.

**Canis:** **LACUNA** · O percentual não está especificado (ver SIR-060).

**Ação para a especificação:** Ao especificar o percentual, incluir testes automatizados por natureza de empresa.

**Ver também:** SIR-060

#### SIR-062 · Maior investimento sempre no topo

**Original:** item 81 · **Prioridade:** Imediata · **Situação declarada:** Concluído com ressalva: o desenvolvedor informou que não é possível

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A coluna de investimento não vinha ordenada do maior para o menor.

**Imagens:** Sem imagens.

**Pedido:** Ordenar automaticamente.

**Histórico declarado:** O desenvolvedor informou que não era possível.

**Canis:** **PREVISTO** · Ordenação por qualquer coluna, guardada na URL (05 §3, D-34).

**Ver também:** SIR-060

#### SIR-063 · Liberar a aba Histórico financeiro para RP

**Original:** item 70 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Só algumas pessoas tinham acesso à aba de histórico financeiro.

**Imagens:** Sem imagens.

**Pedido:** Liberar para toda a equipe de RP.

**Canis:** **PREVISTO** · Dados financeiros ficam no módulo Empresas, com acesso por papel em cada módulo (06, D-06).

**Ação para a especificação:** Decidir se dados financeiros precisam de restrição própria. O pedido mostra que o Sirius tem permissão por usuário e por função, o que contradiz o fato registrado de que todos têm o mesmo acesso (ver SIR-135).

**Ver também:** SIR-055, SIR-135, SIR-164

#### SIR-064 · Dado anterior vale como principal quando não há outro

**Original:** item 71 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim · **Por quê:** A aba Dados financeiros mostra o valor mais recente de cada métrica, com o ano visível.

**Problema:** Sem dado principal escolhido, os valores de "Dados anteriores" não apareciam na tela principal, e quem não acessa a aba não via nenhum valor.

**Imagens:** Tela da empresa sem o valor financeiro.

**Pedido:** Usar os dados anteriores como principal quando não houver outro, em todos os tipos de empresa, inclusive o percentual.

**Canis:** **PARCIAL** · O Canis não define qual valor aparece no cabeçalho ou resumo da empresa.

**Ação para a especificação:** Definir a regra de exibição, por exemplo o ano mais recente de cada métrica, com o ano visível.

**Ver também:** SIR-055, SIR-065, SIR-066

#### SIR-065 · Correções financeiras no relatório Vínculos Empresariais

**Original:** item 72 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Sim · **Por quê:** A exportação mantém uma linha por valor (08 §2); quem precisa só do mais recente filtra pelo ano na planilha.

**Problema:** O relatório mostrava faturamento e investimento zerados quando só havia dado antigo; a coluna "Não divulga" marcava X sem a caixa estar marcada; "não datado" não aparecia; o valor da pesquisa saía zerado.

**Imagens:** Relatório com as colunas financeiras e os erros.

**Pedido:** Corrigir nos relatórios Vínculos Empresariais e Rankings.

**Canis:** **PARCIAL** · Exportação dos dados financeiros em arquivo separado, com uma linha por valor (08 §2).

**Ação para a especificação:** Decidir se a exportação oferece também a visão com o valor principal por empresa (ver SIR-064).

**Ver também:** SIR-055, SIR-064, SIR-066

#### SIR-066 · Histórico financeiro: melhorias da fase 2

**Original:** item 73 · **Prioridade:** Imediata · **Situação declarada:** Priorizado pelo comitê de sistemas

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim, no Laika · **Por quê:** Fonte, ano, moeda e confiança de cada valor já existem, e o valor principal é o mais recente (SIR-064). "Não divulga dados financeiros" é campo da empresa (D-17) e o Laika já confere a coluna. Falta no protótipo do Canis.

**Problema:** Pendências da versão 1.0 do histórico financeiro.

**Imagens:** "Dado financeiro não datado" e "Dados anteriores" (faturamento, investimento, vendas, receita líquida, patrimônio líquido, repasse federal); fonte para empresa estrangeira; combos de fonte de empresa pública; percentual com casas decimais demais.

**Pedido:** Dados antigos com ano, fonte e link, editáveis; fonte e data do dado principal na página principal; "Bolsa de valores" para empresas estrangeiras; LOA para pública nacional; "Não divulga" posicionado abaixo das informações financeiras e exibido só quando marcado; só o dado principal na visualização; relatório com opção de trazer só o dado principal e com colunas separadas para ano e valor; campo "importar dados principais" aceitando digitação.

**Canis:** **PARCIAL** · Cada valor tem fonte e ano, e a exportação separa ano e valor (RN-EMP-008, 08 §2). Faltam dado principal, link da fonte, "não divulga", "não datado" e a lista de fontes da operação.

**Ação para a especificação:** Tratar na revisão de RN-EMP-008 (lacuna L-06).

**Ver também:** SIR-055, SIR-064, SIR-065, SIR-070

#### SIR-067 · Pesquisa própria: quatro valores, Capex e Opex

**Original:** item 74 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim · **Por quê:** Investimento em TI (CAPEX) entra como métrica (D-59 item 17). OPEX sozinho e os valores da pesquisa não entram, e não há carga automática.

**Problema:** A pesquisa própria traz quatro valores (investimento em TI, faturamento, Capex e Opex), base para estimar o investimento em TI, e o Sirius só guardava parte deles.

**Imagens:** Telas e relatório com os novos campos e títulos.

**Pedido:** Guardar os quatro valores; títulos sem "de" e sem símbolo; "Pesquisa" no lugar de "Pesquisa de Tendências"; pesquisa por último na tela; investimento e faturamento da pesquisa juntos na visualização; vale para empresas nacionais e internacionais (hoje só o México tem pesquisa fora do Brasil). Avaliar importar também a pesquisa de interesses.

**Histórico declarado:** Teste aprovado em 25/8/26.

**Canis:** **LACUNA** · As métricas são só faturamento e investimento em TI (RN-EMP-008).

**Ação para a especificação:** Decidir se a pesquisa própria entra como fonte distinta ou como métricas próprias (Capex, Opex) e se haverá carga automática. Ver a lacuna L-06.

**Ver também:** SIR-055, SIR-071, SIR-124

#### SIR-068 · Relatório financeiro: percentual desconfigurado e moeda errada

**Original:** itens 75 e 76 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O percentual de investimento saía desconfigurado no relatório (valores como 30129862153935,0%). A moeda do relatório diferia do cadastro em uma minoria de casos, em todos os países: empresas argentinas com Real no relatório e Peso argentino no Sirius; empresas dos EUA com R$ no relatório e dólar no cadastro. O título deste chamado aparece dividido em duas entradas no índice do documento original.

**Imagens:** Relatórios com o percentual e as moedas errados, comparados ao cadastro.

**Pedido:** Corrigir.

**Canis:** **PREVISTO** · A moeda é gravada em cada valor (RN-EMP-008) e a exportação lê o mesmo dado (08).

**Ação para a especificação:** Critério de aceite: a exportação usa a moeda do registro e o percentual com casas decimais fixas.

**Ver também:** SIR-060, SIR-069

#### SIR-069 · Relatório com moeda errada e percentual com muitas casas

**Original:** item 163 · **Prioridade:** Média · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Mesmo conteúdo de SIR-068, registrado em outro chamado.

**Imagens:** As mesmas capturas de SIR-068: relatórios com o percentual e as moedas errados.

**Pedido:** Corrigir.

**Canis:** **PREVISTO** · Ver SIR-068.

**Ver também:** SIR-068

#### SIR-070 · Fontes e links dos dados financeiros somem

**Original:** item 77 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Ao escolher as fontes, o sistema apagava uma sozinho, e a visualização mostrava só uma.

**Imagens:** Campo de link usado para registrar um nome de pessoa em vez de um endereço.

**Pedido:** Corrigir.

**Canis:** **PREVISTO** · Fonte guardada em cada valor (RN-EMP-008).

**Ação para a especificação:** Se o link da fonte entrar no modelo, validar que é um endereço web, como RN-FMT-005 faz para o site.

**Ver também:** SIR-055, SIR-066

#### SIR-071 · Histórico financeiro: melhorias da fase 3

**Original:** item 79 · **Prioridade:** Média · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim · **Por quê:** Receita líquida separada do faturamento bruto e Investimento em TI (CAPEX) entraram na 0.7.1 (D-59 item 17). Regime tributário e estimativas ficam no Vezen.

**Problema:** Pendências levantadas depois da fase 2.

**Imagens:** Caixa de dados financeiros só com faturamento e investimento, enquanto a tela principal mostra receita líquida; filtro "não divulga" do relatório; distribuição de empresas por regime tributário.

**Pedido:** Receita líquida também para empresas hispânicas; fonte "DRE" do faturamento no relatório; Opex e Capex de TI; excluir dado financeiro já salvo; com "não divulga" marcado, trazer só empresas sem histórico; recuperar o dado antigo de "divulga"; ordem orçado, empenhado, investimento; estimar a receita líquida pela alíquota média do regime tributário quando só houver receita bruta (Simples cerca de 12%, Presumido cerca de 16%, Real cerca de 26%); estrutura setorial depois da reestruturação de segmentos; ideias de gráfico de evolução, filtros tipo Excel e ocultar histórico com mais de 10 anos; mais filtros no sistema, porque o relatório não para de crescer.

**Canis:** **PARCIAL** · Previstos: gráfico com 3 anos ou mais (RF-EMP-005), editar e remover valor com auditoria (RN-EMP-008) e filtros no sistema (D-35). Faltam receita líquida separada de faturamento, regime tributário e estimativa, Capex e Opex.

**Ação para a especificação:** Tratar na revisão de RN-EMP-008 (lacuna L-06).

**Ver também:** SIR-055, SIR-066, SIR-067

#### SIR-072 · Percentual de investimento também para dados antigos

**Original:** item 159 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Resolver fora do Canis · **No Canis hoje:** Não se aplica · **Por quê:** Mesmo motivo de SIR-060.

**Problema:** O relatório não mostra o percentual de investimento para dados anteriores.

**Imagens:** Sem imagens.

**Pedido:** Calcular e exibir o percentual também para dados antigos.

**Canis:** **LACUNA** · O percentual não está especificado (ver SIR-060).

**Ver também:** SIR-060, SIR-064

### F. Pessoa: cadastro, contatos e situação

#### SIR-073 · Contatos da empresa, da pessoa e de terceiros

**Original:** item 29 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Contatos de terceiros (secretária, assessor) pedem análise de LGPD antes. Ficam para uma release futura.

**Problema:** A aba Contatos mistura contatos da empresa, da pessoa e de terceiros ligados à pessoa, com títulos repetidos e tipos obsoletos.

**Imagens:** Abas e formulários de contatos da empresa e da pessoa; tipos de contato (E-mail, Telefone, Fax, Celular, Site, LinkedIn, Twitter, Telefone exterior, Facebook login, LinkedIn login, Skype); tipos de contato de terceiros (Secretária, Cônjuge ou namorada, Criança, Acompanhante, Assessor, Pessoal, Staff, MKT patrocinador, Apoio patrocinador); formulário de terceiro com Nome, Cargo (lista enorme), RG, Data de nascimento e Situação.

**Pedido:** Empresa: aba "Contatos empresa", sem os contatos pessoais; retirar Fax e Twitter; manter Site só na empresa; esclarecer por que há LinkedIn duplicado (login). Pessoa: "Contatos pessoa" para os contatos próprios, com celular sem distinção entre pessoal e corporativo e remoção a pedido pelo canal LGPD. Terceiros: "Contatos de terceiros vinculados à pessoa", com Secretária e Assessor mantidos; Cônjuge, Criança e Acompanhante viram "Convidado familiar do CxO" (felicitações e aniversários); Pessoal, Staff, MKT patrocinador e Apoio patrocinador saem, porque são a própria pessoa; situação só Ativo e Inativo (hoje também Restrição, Afastamento e Temporário).

**Canis:** **PARCIAL** · A pessoa tem e-mail com histórico, telefone comercial, celular e LinkedIn (RN-PES-002, RN-PES-008, RN-FMT-004); a empresa tem telefone, site e LinkedIn. Não há lista de contatos múltiplos nem contatos de terceiros. RG e data de nascimento não são guardados (RN-LGP-003).

**Ação para a especificação:** Decidir se o Canis registra contatos de terceiros (secretária, assessor), que a operação usa para chegar aos executivos, e com qual base legal; "convidado familiar" exige análise LGPD. Ver a lacuna L-08.

**Ver também:** SIR-074, SIR-075, SIR-077, SIR-107, SIR-108

#### SIR-074 · Contatos da empresa copiados para a pessoa

**Original:** item 28 · **Prioridade:** Imediata · **Situação declarada:** Cancelamento do chamado solicitado ao desenvolvedor

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim · **Por quê:** Nada é copiado entre registros (RN-GER-001). A lista de Pessoas já tem a coluna "Telefone da empresa", tirada do vínculo atual.

**Problema:** Caixas pré-marcadas copiam os contatos da empresa para as pessoas vinculadas ("Exportar contato às pessoas vinculadas" e "Importar os telefones da empresa"). Os testes mostraram que funciona como desenhado.

**Imagens:** Formulários de contato adicional, de pessoa (com "Contato vindo de parceria/site" e Fonte) e de vínculo empresarial (Empresa, Nível do cargo, Nível de alcance, Cargo, Grau de importância, Data de admissão, Data de desligamento, Situação, Atualizar dados no Portal, Importar telefones da empresa).

**Pedido:** A equipe decidiu manter a pré-seleção, porque os contatos da empresa precisam aparecer na pessoa nos relatórios de ligação para convidados, e avaliar quais contatos faz sentido copiar.

**Canis:** **PARCIAL** · Nenhum dado é copiado entre registros (RN-GER-001): o telefone da empresa fica na empresa, o que elimina a causa dos defeitos de cópia.

**Ação para a especificação:** Garantir que listas e exportação de pessoas possam mostrar o telefone da empresa do vínculo atual como coluna derivada; o layout de Pessoas (08 §2) não tem essa coluna. Ver a lacuna L-19.

**Ver também:** SIR-051, SIR-073, SIR-081, SIR-107

#### SIR-075 · Contato da empresa: título e obrigatórios

**Original:** item 46 · **Prioridade:** Média · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Um telefone por empresa basta. E-mails de função já geram aviso (RN-PES-004).

**Problema:** O bloco de contato da empresa não tinha título claro nem campos obrigatórios.

**Imagens:** Bloco de contato com Tipo, Descrição e Ramal.

**Pedido:** Título "Contato empresa", com tipo e descrição obrigatórios.

**Canis:** **PARCIAL** · A empresa tem um telefone (E.164), site e LinkedIn (RN-FMT-003 a RN-FMT-005).

**Ação para a especificação:** Decidir se entram ramal e e-mail geral da empresa.

**Ver também:** SIR-073

#### SIR-076 · Contato vindo de parceria ou site: levar ao relatório

**Original:** item 47 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** A origem de negócio do contato (parceria, site, indicação) fica para uma release futura.

**Problema:** O campo "Contato vindo de parceria/site" (sim ou não, com fonte) não sai no relatório Vínculos Empresariais.

**Imagens:** Sem imagens.

**Pedido:** Incluir coluna com a informação e a observação.

**Canis:** **LACUNA** · A origem registrada no Canis é técnica (manual, importação, migração); não há origem de negócio do contato.

**Ação para a especificação:** Avaliar um campo de origem do contato (parceria, site, indicação), exportável. Ver a lacuna L-17.

**Ver também:** SIR-021, SIR-074

#### SIR-077 · Incluir mais de um contato já na inserção

**Original:** item 48 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Só se inclui um contato ao cadastrar, e depois ninguém volta para completar.

**Imagens:** Tela de inserção com um único contato.

**Pedido:** Botão "+" para incluir outros contatos na própria tela de inserção.

**Canis:** **PREVISTO** · Telefones, e-mail e LinkedIn já estão no formulário de criação (RF-PES-001, RF-EMP-001).

**Ver também:** SIR-073

#### SIR-078 · Celular do Brasil: copiar e máscara

**Original:** item 32 · **Prioridade:** Imediata · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Copiar um celular do Sirius não funciona (só com celular), pior com o código do país, e a máscara desloca o hífen.

**Imagens:** Celular de 9 dígitos com o hífen fora do lugar.

**Pedido:** Permitir copiar e corrigir a máscara.

**Canis:** **PREVISTO** · Telefone em E.164 com seletor de país (RN-FMT-003).

**Ação para a especificação:** Critério de aceite: copiar e colar preserva os dígitos; a máscara aparece só na exibição.

**Ver também:** SIR-079, SIR-080

#### SIR-079 · Celular internacional

**Original:** item 33 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Não havia opção de celular estrangeiro.

**Imagens:** Sem imagens.

**Pedido:** Permitir celular internacional.

**Canis:** **PREVISTO** · E.164 com seletor de país (RN-FMT-003).

**Ver também:** SIR-078, SIR-080

#### SIR-080 · Telefones dos EUA no formato brasileiro

**Original:** item 139 · **Prioridade:** Não informada · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O formato brasileiro, com DDD entre parênteses, é fixo em todo o sistema; números dos EUA seguem outro padrão.

**Imagens:** Telefone dos EUA exibido no formato brasileiro.

**Pedido:** Formato por país.

**Canis:** **PREVISTO** · E.164 com seletor de país (RN-FMT-003).

**Ação para a especificação:** Exibir cada número no formato do seu país.

**Ver também:** SIR-078, SIR-079

#### SIR-081 · Telefones duplicados ao levar a pessoa para outra empresa

**Original:** item 140 · **Prioridade:** Média · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Ao importar uma pessoa para uma nova empresa, o sistema copia telefones repetidos.

**Imagens:** Lista de contatos com vários telefones iguais inativos.

**Pedido:** Não duplicar.

**Canis:** **PREVISTO** · Sem cópia de dados entre registros (RN-GER-001); a pessoa tem só dois campos de telefone (RN-PES-008).

**Ver também:** SIR-074, SIR-107

#### SIR-082 · Inativar o e-mail deixava a pessoa sem e-mail

**Original:** item 60 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Ao inativar o e-mail na edição, a pessoa ficava ativa sem e-mail. O usuário do Portal é ligado pelo e-mail, e o sistema inativava o e-mail sem inativar esse usuário.

**Imagens:** Sem imagens.

**Pedido:** Obrigar novo e-mail ao inativar o atual.

**Canis:** **PREVISTO** · E-mail atual obrigatório (RN-PES-002); a troca leva o anterior ao histórico (RN-PES-005).

**Ação para a especificação:** A consistência com os usuários do Portal depende do substituto da integração (Q-31, lacuna L-02).

**Ver também:** SIR-083, SIR-117

#### SIR-083 · E-mails marcados com ".old"

**Original:** item 105 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** E-mails antigos eram guardados com o sufixo ".old" para não conflitar com o atual (interpretação com confiança média).

**Imagens:** Sem imagens.

**Pedido:** Relatório de todos os e-mails com ".old"; Leads corrigindo.

**Canis:** **PREVISTO** · O histórico de e-mails (RN-PES-005) substitui o contorno.

**Ação para a especificação:** Na migração, detectar e-mails com ".old" e movê-los para o histórico.

**Ver também:** SIR-082

#### SIR-084 · Duplicidade de contatos

**Original:** item 57 · **Prioridade:** Imediata · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Não se sabia se o sistema deixava duplicar pessoas. Em produção não duplicou (o mesmo patrocinador em várias empresas de um grupo); em desenvolvimento duplicou a pessoa, mas não o usuário do Portal.

**Imagens:** Conversa sobre o teste; erro de banco de dados exposto ao cadastrar pessoa.

**Pedido:** Testar e impedir duplicidade.

**Canis:** **PREVISTO** · E-mail bloqueia duplicidade (RN-DUP-001) e há avisos de possível duplicado (RN-DUP-002).

**Ação para a especificação:** O mesmo executivo em várias empresas de um grupo conflita com um vínculo atual por pessoa (RN-VIN-002). Decidir como registrar (lacuna L-11).

**Ver também:** SIR-034, SIR-085, SIR-086

#### SIR-085 · Mesclar cadastros duplicados

**Original:** item 93 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Mesclar duplicados à mão é demorado.

**Imagens:** Sem imagens.

**Pedido:** Botão para mesclar cadastros.

**Canis:** **PREVISTO** · Mescla por Gestor, escolhendo o sobrevivente e os valores (RN-DUP-004, RF-DUP-003), no R2.

**Ação para a especificação:** A mescla deve levar também prêmios e comunidades, que RN-DUP-004 não cita.

**Ver também:** SIR-084, SIR-114

#### SIR-086 · Sugerir pessoas existentes enquanto se digita o nome

**Original:** item 10 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A duplicidade só aparece ao salvar.

**Imagens:** Sem imagens.

**Pedido:** Ao digitar o nome no cadastro de pessoa dentro da empresa, sugerir pessoas já existentes.

**Canis:** **PREVISTO** · "Adicionar funcionário" busca pessoas existentes antes de criar (RN-VIN-008, RF-EMP-007), e o formulário avisa possível duplicado (RN-DUP-002, RF-PES-001).

**Ação para a especificação:** Critério de aceite: as sugestões aparecem durante a digitação do nome, a partir de 2 caracteres.

**Ver também:** SIR-084

#### SIR-087 · Situação da pessoa: só Ativo e Inativo

**Original:** item 19 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A situação da pessoa tem opções que misturam motivo e estado (Falecido, Aposentado, Ex-CIO).

**Imagens:** Combo com Ativo, Inativo, Falecido, Ex-CIO e Aposentado; comentário "deixaria só ativo ou inativo".

**Pedido:** Deixar só Ativo e Inativo. Falecido e Aposentado viram Inativo, com o vínculo inativado automaticamente e justificativa em observação (relatório do desenvolvedor para a troca manual). Ex-CIO sai: a pessoa sem vínculo continua ativa até se recolocar (hoje, inativar o vínculo torna a pessoa Ex-CIO automaticamente).

**Canis:** **PREVISTO** · Status Ativo, Inativo ou Arquivado com motivo (RN-STA-001, RN-STA-003); afiliação Sem empresa ou Pendente (RN-VIN-001, RN-VIN-007); histórico de vínculos (RN-VIN-004).

**Ação para a especificação:** Incluir "Falecido" e "Aposentado" na lista de motivos e definir se inativar a pessoa encerra o vínculo atual. Migração: Falecido e Aposentado para Inativo com motivo; Ex-CIO para Ativo sem vínculo atual.

**Ver também:** SIR-022, SIR-088, SIR-107

#### SIR-088 · Situação da pessoa: ocultar opções em desuso

**Original:** item 136 · **Prioridade:** Média · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O combo tinha opções sem uso.

**Imagens:** Combo com Ativo, Inativo, Demitido, Falecido, Fora de negócio, Bola preta, Pré-seleção, Ex-CIO e Aposentado.

**Pedido:** Deixar só as opções marcadas. Relacionado à troca automática da empresa para "sem CIO" quando o CIO é inativado.

**Canis:** **PREVISTO** · Status com motivo (RN-STA-001, RN-STA-003).

**Ação para a especificação:** Migração: mapear Demitido, Falecido, Fora de negócio, Bola preta, Pré-seleção, Ex-CIO e Aposentado. "Bola preta" parece uma lista de bloqueio de negócio, diferente de "Não contatar" (RN-LGP-005): decidir o destino.

**Ver também:** SIR-022, SIR-087

#### SIR-089 · Exclusão definitiva de pessoa não era definitiva

**Original:** item 6 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Ex-funcionários da própria organizadora ficam inativos, e por LGPD pedem exclusão definitiva. O botão Excluir avisa que a perda é irreversível, mas a pessoa volta a aparecer. Dúvida da equipe: depois da exclusão, o dado fica no log?

**Imagens:** Sem imagens.

**Pedido:** Exclusão definitiva de fato.

**Canis:** **PREVISTO** · Exclusão permanente por Administrador, com participações anonimizadas, lista de supressão e auditoria sem dados pessoais (RN-ARQ-004, RN-LGP-006, RN-AUD-001).

**Ação para a especificação:** A resposta à dúvida do log já está na especificação: a auditoria registra a exclusão sem dados pessoais.

**Ver também:** SIR-110

#### SIR-090 · Foto: não é possível excluir

**Original:** item 21 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** Não é possível excluir a foto de um cadastro, o que a LGPD exige a pedido. Clientes trocam a foto pelo Portal ou pelo Exclusive Lounge; RP às vezes troca pelo Sirius e a foto vai automaticamente ao Portal. Leads não adiciona foto.

**Imagens:** Cadastro de pessoa com Nome, Nome crachá, Sexo, Natural de, CPF, RG, Data de nascimento, Foto 300x300, Situação, Receber news, Contato vindo de parceria/site, Estado civil, E-mail, Relacionamentos, Observações e campos de fidelidade.

**Pedido:** Permitir excluir a foto.

**Canis:** **LACUNA** · O Canis não tem foto.

**Ação para a especificação:** Depende do substituto da integração com o Portal (Q-31): se o Canis alimentar o Portal, precisa de foto com exclusão; senão, a foto fica no Portal. Foto é dado pessoal. Ver as lacunas L-02 e L-16.

**Ver também:** SIR-091, SIR-117

#### SIR-091 · Foto: não é possível excluir (segundo chamado)

**Original:** item 67 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** Duplicado de SIR-090.

**Imagens:** Tela da foto sem opção de exclusão.

**Pedido:** Mesmo pedido.

**Canis:** **LACUNA** · Ver SIR-090.

**Ver também:** SIR-090

#### SIR-092 · Estado civil: retirar

**Original:** item 18 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** Campo sem uso.

**Imagens:** Opções Casado, Divorciado, Separado, Solteiro, União estável e Viúvo.

**Pedido:** Excluir ou ocultar, verificando com a TI se isso não quebra a inscrição de cônjuge pelo EVE.

**Canis:** **FORA DO ESCOPO** · O Canis não guarda estado civil: só entram campos com uso definido (RN-LGP-004), o que está alinhado.

**Ação para a especificação:** Registrar a dependência do EVE (inscrição de cônjuge) na especificação da integração.

**Ver também:** SIR-115

#### SIR-093 · Natural de: retirar

**Original:** item 22 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** Campo sem uso. Para convidar por nacionalidade, usa-se o país do endereço da empresa.

**Imagens:** Formulário com Natural de, Nível de alcance do cargo, Cargo e Graus de importância do cargo.

**Pedido:** Retirar o campo.

**Canis:** **FORA DO ESCOPO** · O Canis não guarda naturalidade, o que está alinhado.

**Ação para a especificação:** Garantir o filtro de pessoas pelo país da empresa do vínculo atual, que não está explícito em RF-PES-004.

**Ver também:** SIR-051

#### SIR-094 · Data de nascimento: permitir digitar

**Original:** item 55 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** A data de nascimento não aceitava digitação.

**Imagens:** Sem imagens.

**Pedido:** Permitir digitar a data.

**Canis:** **FORA DO ESCOPO** · Data de nascimento não é guardada (RN-LGP-003).

**Ação para a especificação:** Como princípio geral, garantir que todo campo de data do Canis aceite digitação pelo teclado.

**Ver também:** SIR-115

#### SIR-095 · Passaporte

**Original:** item 120 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** O EVE tem passaporte, usado pela agência de viagens para passagens e seguro, preenchido pela inscrição e não editável. Estrangeiros inscritos por formulário externo precisam de registro manual, e não há campo no EVE nem no Sirius.

**Imagens:** Sem imagens.

**Pedido:** Incluir passaporte na pessoa.

**Canis:** **FORA DO ESCOPO** · Documentos pessoais não são guardados, e RN-LGP-003 já prevê que dados desse tipo fiquem na ferramenta de inscrição, com base legal própria.

**Ação para a especificação:** A necessidade é do EVE ou da ferramenta de inscrição e viagem, não do Canis.

**Ver também:** SIR-115

#### SIR-096 · Sexo passa a ser Gênero

**Original:** item 123 · **Prioridade:** Imediata · **Situação declarada:** Em produção, mas questionado porque a alteração não apareceu no Sirius

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O título "Sexo" não corresponde ao uso.

**Imagens:** Sem imagens.

**Pedido:** Trocar o título para "Gênero".

**Canis:** **PREVISTO** · Gênero opcional com "Prefiro não informar" (RN-PES-006).

**Ver também:** SIR-115

#### SIR-097 · Caixa "Receber news": o que faz

**Original:** item 27 · **Prioridade:** Média · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Fora do escopo do Canis; o campo "Canis" abaixo explica.

**Problema:** Não se sabe o que acontece ao marcar "Receber news". Conversas: o campo não é usado; quando chega descadastro de newsletter, a comunicação desmarca a caixa; a lista de envio é gerada ao agendar, provavelmente a partir das listas de convidados; Leads não marca porque não sabe se o cliente aceita.

**Imagens:** Conversas sobre o campo.

**Pedido:** Esclarecer a função do campo.

**Canis:** **FORA DO ESCOPO** · O Canis não envia campanhas (00, fora de escopo; Q-23), e a oposição a contato fica em "Não contatar" (RN-LGP-005).

**Ação para a especificação:** Decidir se o descadastro de newsletter deve se refletir no Canis.

**Ver também:** SIR-117

#### SIR-098 · Dados inativos poluem a visualização

**Original:** item 54 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** E-mails, telefones e vínculos inativos aparecem misturados com os ativos.

**Imagens:** Sem imagens.

**Pedido:** Mostrar dados inativos em outra cor.

**Canis:** **PREVISTO** · Histórico de e-mail separado (RN-PES-005); vínculos encerrados na aba Vínculos e em Ex-funcionários (RN-VIN-004); listas só com Ativos por padrão (RN-STA-004).

**Ver também:** SIR-107

#### SIR-099 · Observação da pessoa perde o espaçamento

**Original:** item 107 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Parágrafos existem na edição e somem na visualização.

**Imagens:** Sem imagens.

**Pedido:** Manter o espaçamento.

**Canis:** **PREVISTO** · Notas em linha do tempo (RN-NOT-001).

**Ação para a especificação:** Critério de aceite: quebras de linha da nota são preservadas na exibição.

**Ver também:** SIR-100

#### SIR-100 · Observação da pessoa não sai no relatório

**Original:** item 108 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Sim · **Por quê:** As notas não saem na exportação, porque podem ter informação interna. O resumo da pessoa já sai e serve para o que precisa ir ao relatório.

**Problema:** A observação da pessoa não aparecia no relatório Vínculos Empresariais.

**Imagens:** Sem imagens.

**Pedido:** Incluir no relatório.

**Canis:** **PARCIAL** · A exportação de pessoas traz o resumo, mas não as notas (08 §2).

**Ação para a especificação:** Decidir se as notas, ou a última nota, entram na exportação.

**Ver também:** SIR-101, SIR-149

#### SIR-101 · Observação da empresa não sai no relatório

**Original:** item 109 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Sim · **Por quê:** Mesmo motivo de SIR-100, para a empresa.

**Problema:** Mesmo tema de SIR-100, para empresa.

**Imagens:** Sem imagens.

**Pedido:** Incluir no relatório.

**Canis:** **PARCIAL** · Ver SIR-100.

**Ver também:** SIR-100, SIR-149

### G. Vínculos, cargos, relacionamentos e inativações

#### SIR-102 · Relacionamento de empresa e pessoa: limpar a lista e criar regras

**Original:** item 14 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim, no Laika · **Por quê:** Decidido em 20/10/2026 (D-28, Q-21): Evento, Patrocinador, Fornecedor e Parceiro, um ou mais por empresa (RN-EMP-007) e por pessoa (RN-PES-012), e cada relacionamento da pessoa precisa existir na empresa. O Laika já aplica. O protótipo tem vários por empresa desde a 0.7.5 e o relacionamento da pessoa, conferido com a empresa, desde a 0.7.9.

**Problema:** A lista de relacionamentos tem valores obsoletos, e nenhuma regra liga o relacionamento da empresa ao tipo de pessoa cadastrada nela.

**Imagens:** Combo com Canal, Comercial Evento, Comercial Portal, Evento, Fabricante, Fornecedor, Ggti, Gu, Não participante de eventos, Outros, Pesquisa, Portal e Sucesu, com os valores a excluir riscados.

**Pedido:** Excluir Comercial Portal, Ggti, Gu, Não participante de eventos, Outros, Pesquisa, Portal e Sucesu. Renomear: Comercial Evento (patrocinadores), Evento (CxOs), Canal (em estudo: canal fabricante, fornecedor ou distribuidor). Criar Fornecedor (fornecedores de serviço da organizadora) e Parceiro (por exemplo, associações). Regras: ao adicionar um CIO, a empresa precisa ter Evento (empresa patrocinadora pode ter CIO); ao adicionar um patrocinador, precisa ter Comercial Evento; a empresa pode ficar sem pessoas; o sistema sinaliza erro; a empresa pode ter dois relacionamentos. O novo EVE terá 4 relacionamentos múltiplos, usados como filtro: Fornecedor, Parceiro, Patrocinador e Evento. Empresa e pessoa funcionam igual.

**Canis:** **PARCIAL** · Tipo de relacionamento manual e único na empresa, com selos derivados de eventos (RN-EMP-007, D-18); lista em aberto (Q-21); a pessoa não tem relacionamento. Há aviso para executivo patrocinador em edição onde a empresa não patrocina (RN-EVT-004).

**Ação para a especificação:** Resolver o conflito: o Sirius e o novo EVE usam relacionamento múltiplo, na empresa e na pessoa, e o Canis propõe um único. Fechar Q-21 com esta lista e definir as regras que ligam relacionamento e papel da pessoa. Ver a lacuna L-04.

**Ver também:** SIR-024, SIR-032, SIR-109, SIR-123, SIR-150

#### SIR-103 · Vínculos empresariais da pessoa e cargos

**Original:** item 30 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, no Laika · **Por quê:** Cargo em texto, com tipo e nível em listas (RN-VIN-005). Os vários graus juntos numa célula do Sirius são separados no Laika ("Mais de um valor" e "Separar valores") antes da importação.

**Problema:** Seis problemas: (1) criar vínculo na pessoa aberta pela empresa dava erro técnico exposto ao usuário, um erro do banco PostgreSQL na tabela de vínculos; (2) a caixa "Atualizar dados no Portal" vem marcada, e muitos dados atualizados no Sirius não chegavam ao Exclusive Lounge; (3) o nível do cargo só aparece no vínculo, não sai no relatório e tem uma lista única para todos os casos; (4) o grau de importância não tem explicação; (5) o cargo é texto no vínculo, mas lista fechada enorme no contato de terceiros; (6) o formulário de pessoa muda conforme o caminho (pela empresa ou por Pessoas).

**Imagens:** Erro técnico na tela; caixa do Portal; painel "Meu painel" do Portal (nome completo, apelido do crachá, e-mail, telefone e senha única para Exclusive Lounge, aplicativo, 4Prospects e páginas de eventos); cartão no aplicativo com empresa e e-mail antigos; administração do Portal com empresa errada; combos de nível do cargo e de graus de importância (CANAL, CEO, CFO, CHRO, CIO e CSO, níveis 1 a 5, e as variantes PAT); listas de cargos.

**Pedido:** (1) Corrigir o erro. (2) Pôr "i" explicando que a caixa envia dados ao painel do usuário nos sites dos eventos, só do Sirius para o Portal; o desenvolvedor deve confirmar a automação. (3) Nível do cargo também na inserção pela empresa e no relatório, com opções dependentes do relacionamento (evento em empresa privada ou mista, evento em empresa pública, comercial evento) e da região (Brasil, EUA, países hispânicos), com digitação para filtrar; o chamado traz listas propostas para cada caso. (4) Explicação ao passar o mouse, retirada de CHRO e PAT CHRO e guia de níveis: no Brasil, nível 1 para CEO, CFO, CIO, CISO, CTO, diretor, presidente, superintendente, vice-presidente e secretário, e nível 2 para CSO, CDO, chefe, consultor, coordenador, encarregado, gerente, gestor, líder, supervisor e subsecretário; guia equivalente para os EUA; revisão anual dos níveis. (5) Cargo em texto não obrigatório também no contato de terceiros. (6) Formulário único.

**Canis:** **PARCIAL** · Vínculo com cargo em texto e tipo e nível em listas (RN-VIN-003, RN-VIN-005); formulário único (RF-PES-001) e criação pela empresa (RF-EMP-007, RN-VIN-008); erros sem detalhe técnico (05 §8). Faltam: listas de tipo dependentes de relacionamento e região (Q-08); distinção entre lado patrocinador e público; níveis de 1 a 5 no Sirius contra 1 a 3 no Canis; o alcance fica no vínculo no Sirius e na pessoa no Canis; integração com o Portal.

**Ação para a especificação:** Fechar Q-08 com estas listas; decidir a dimensão patrocinador ou público no tipo de cargo; definir a tabela de migração dos níveis; tratar o envio ao Portal na lacuna L-02.

**Ver também:** SIR-084, SIR-102, SIR-104, SIR-105, SIR-117

#### SIR-104 · Grau de importância e nível do cargo: incluir CMO

**Original:** item 68 · **Prioridade:** Imediata · **Situação declarada:** Em produção no Sirius; demais sistemas aguardando

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim · **Por quê:** CMO já está na lista de tipos de cargo. A correspondência com os tipos de convidado do EVE fica para a integração, na R3.

**Problema:** Pedido urgente da diretoria para montar uma base de CMOs até setembro.

**Imagens:** EVE com caixas de grau do cargo (CIO, PAT CIO, CFO, CHRO, PAT CFO, PAT CHRO, CEO, CSO, níveis 1 a 5); filtros do relatório de participantes do EVE (incluindo categoria, pontos e saldo do Fraterno, gasto anual com TI, gênero e inscrições estadual e municipal); lista de tipos de convidado do EVE (mais de 25, como Acompanhante, Apoio patrocinador, CIO, CIO Public, CIO Virtual, Executivo revezamento, Imprensa, Palestrantes, Patrocinador e Staff marketing); gestão de participantes por evento.

**Pedido:** Sirius: nível do cargo ganha "CMO, diretor de marketing"; grau de importância ganha CMO níveis 1 a 5 (empresas de evento) e PAT CMO níveis 1 a 5 (comercial evento). EVE: grau e tipo de convidado CMO em relatórios, campos e gestão. Exclusive Lounge: avaliar critérios de acesso e novos tipos de usuário. Depois, Leads revisa cadastros inserindo CMOs; possível evento em outubro de 2027.

**Canis:** **PARCIAL** · A lista proposta de tipo de cargo já inclui CMO, com nível separado (RN-VIN-005, Q-08).

**Ação para a especificação:** Faltam a dimensão patrocinador (PAT), o mapeamento dos níveis 1 a 5 para 1 a 3 e o mapeamento dos papéis de evento do Canis para os mais de 25 tipos de convidado do EVE, necessários na migração e na integração. O Fraterno (pontos e saldo) vive no EVE.

**Ver também:** SIR-103, SIR-111, SIR-116

#### SIR-105 · Nível de cargo: trocar não exclui o anterior

**Original:** item 101 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, no Laika · **Por quê:** Tipo e nível são únicos em cada vínculo, o que evita o defeito. Os graus juntos do Sirius são separados no Laika antes da importação; vale o grau de CIO, não o de patrocinador.

**Problema:** Trocar CIO nível 2 por CSO nível 2 mantinha os dois.

**Imagens:** Grau exibido como "CIO Nível 2 | CSO Nível 2".

**Pedido:** Substituir em vez de acumular.

**Canis:** **PARCIAL** · Tipo e nível são únicos por vínculo (RN-VIN-005), o que evita o defeito.

**Ação para a especificação:** Regra de migração: no Sirius o grau de importância é multivalorado (por exemplo, "CIO Nível 1 | PAT CIO Nível 1"); definir qual valor prevalece.

**Ver também:** SIR-023, SIR-103, SIR-106

#### SIR-106 · Nível de cargo: mesmo defeito, novo caso

**Original:** item 102 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim, no Laika · **Por quê:** Mesmo motivo de SIR-105.

**Problema:** Mudar o nível de um CSO acrescenta um nível de CIO (fica CIO nível 2 e CSO nível 2).

**Imagens:** Sem imagens.

**Pedido:** Corrigir.

**Canis:** **PARCIAL** · Ver SIR-105.

**Ver também:** SIR-105

#### SIR-107 · Inativações automáticas de empresa e pessoa

**Original:** item 85 · **Prioridade:** Imediata · **Situação declarada:** Priorizado pelo comitê de sistemas

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim · **Por quê:** Empresa inativa ou arquivada mantém os vínculos, com aviso na pessoa (RN-VIN-006). Nada é inativado em cascata sem alguém ver.

**Problema:** Situação 1: inativar endereço ou contato da empresa não inativa as cópias na pessoa. Situação 2: inativar a empresa deixava contatos, endereços e pessoas ativos. Situação 3: inativar a pessoa precisa inativar os contatos e endereços dela.

**Imagens:** Contatos da pessoa inativados, exceto LinkedIn; combo de endereço da pessoa; endereços da pessoa e da empresa; empresa com contatos inativados e pessoa com as cópias ainda ativas.

**Pedido:** Regra final (13/11/25): inativar a empresa inativa endereços e contatos da empresa e, nas pessoas, endereços, contatos, relacionamento, usuário do Portal e vínculo empresarial; a pessoa não é inativada; aviso com "Confirma?". Inativar a pessoa inativa contatos e endereços dela, exceto o LinkedIn, e as comunidades. Outras regras: vínculo ativo deixa a pessoa ativa; CIO com vínculo ativo exige e-mail ativo; e-mail usado no Portal fica ativo; inativar vínculo inativa o relacionamento da pessoa; ao criar vínculo novo, avisar que existe outro ativo; endereço da empresa puxado sem duplicar; tipo de endereço obrigatório; renomear "Contatos pessoais" para "Contato de terceiro"; avaliar guarda e expurgo periódico de endereço pessoal.

**Histórico declarado:** Defeito encontrado: pessoas sumiam em vez de aparecer inativas.

**Canis:** **PARCIAL** · A pessoa não guarda cópia de telefone e endereço da empresa (RN-GER-001), o que elimina a situação 1. Trocar de empresa encerra o vínculo atual (RN-VIN-002). Divergência: empresa inativa ou arquivada mantém o vínculo com aviso (RN-VIN-006, RF-EMP-008) e não há cascata (RN-ARQ-003), enquanto a operação quer encerrar os vínculos e manter a pessoa ativa. O efeito da inativação da pessoa sobre comunidades e vínculo não está definido.

**Ação para a especificação:** Decidir a política de cascata: encerrar ou manter vínculos quando a empresa é inativada; efeito da inativação da pessoa sobre vínculo e comunidades. Ver a lacuna L-14.

**Ver também:** SIR-051, SIR-074, SIR-087, SIR-108, SIR-109, SIR-137

#### SIR-108 · Inativar a empresa de um CIO deve inativar o e-mail da secretária

**Original:** item 84 · **Prioridade:** Imediata · **Situação declarada:** Chamado aberto, sem status informado

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** O Canis não guarda contatos de terceiros (SIR-073).

**Problema:** Quando a empresa de um CIO é inativada, o e-mail da secretária continua ativo, e o EVE pode disparar convites para o endereço errado.

**Imagens:** Sem imagens.

**Pedido:** Inativar também o contato da secretária.

**Canis:** **LACUNA** · O Canis não tem contatos de terceiros (SIR-073).

**Ação para a especificação:** Só se aplica se contatos de terceiros entrarem (lacuna L-08); nesse caso, incluir a regra na política de cascata (lacuna L-14).

**Ver também:** SIR-073, SIR-107

#### SIR-109 · Inativar pessoa ou empresa inativa o relacionamento

**Original:** item 86 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relacionamento continuava ativo depois de inativar a pessoa ou a empresa.

**Imagens:** Sem imagens.

**Pedido:** Inativar a pessoa inativa o relacionamento da pessoa; inativar a empresa inativa o da empresa.

**Canis:** **PREVISTO** · O relacionamento é atributo da empresa, sem registro próprio com situação, e a pessoa não tem relacionamento (RN-EMP-007).

**Ver também:** SIR-102, SIR-107

#### SIR-110 · Relacionamento "Portal" reativado sozinho em ex-profissionais

**Original:** item 153 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Depois de inativar cadastros de ex-funcionários da organizadora e da agência de viagens, o sistema criava sozinho, no dia seguinte, um relacionamento "Portal" ativo. A equipe tratou como problema de segurança de dados.

**Imagens:** Sem imagens.

**Pedido:** Impedir a reativação.

**Canis:** **PREVISTO** · Nenhuma escrita automática sem regra explícita, e toda alteração fica na auditoria (RN-AUD-001).

**Ação para a especificação:** Indício de que a integração com o Portal escreve de volta no Sirius: registrar a direção dos dados na definição do substituto (Q-31).

**Ver também:** SIR-089, SIR-117

### H. Eventos, participações, premiações e fidelidade

#### SIR-111 · Fidelidade: renomear para pontuação Fraterno e retirar a categoria de premiação

**Original:** item 20 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Resolver fora do Canis · **No Canis hoje:** Não se aplica · **Por quê:** O Fraterno vive no EVE.

**Problema:** Os campos de fidelidade têm nomes confusos, e um deles está em desuso.

**Imagens:** Campos "Fidelidade: último prêmio entregue" e "Fidelidade: categoria premiação" (Ouro, Platina, Diamante, Não categorizado).

**Pedido:** Renomear "último prêmio entregue" para "Pontuação Fraterno", com "i": novos CIOs sempre na categoria 1; patrocinadores "não se aplica", porque não pontuam. O Fraterno é o programa em que o CIO começa na categoria 1 e sobe automaticamente com a participação em eventos; sem categoria 1, a pessoa não pontua. Excluir a categoria de premiação.

**Canis:** **LACUNA** · Não há programa de fidelidade; prêmios (D-22) são outra coisa.

**Ação para a especificação:** Decidir onde vive o Fraterno: a categoria está no Sirius e os pontos no EVE. Se ficar fora do Canis, basta exibir ou integrar. Ver a lacuna L-15.

**Ver também:** SIR-104, SIR-114

#### SIR-112 · Participações em eventos: inclusão pela pessoa e ordem

**Original:** item 23 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim · **Por quê:** As participações já aparecem da mais recente para a mais antiga. A inclusão continua pela página da edição.

**Problema:** Pelo caminho Pessoas, Participações em eventos, "+", nada acontecia (agosto de 2024); pela empresa funcionava. Corrigido no teste de 17/3/26. Depois: a ordem das participações na pessoa está bagunçada.

**Imagens:** Aba Participações em eventos (Evento, Participação: Convidado, Confirmado, Não compareceu) em ordem alfabética; botão "Remover marcações de alteração" no rodapé.

**Pedido:** Incluir pela pessoa; ordenar da mais recente para a mais antiga; verificar a automação vinda do EVE; "i" informando que o dado é automático, vem do EVE, não é preenchido por Leads, e que RP alimenta as participações de patrocinadores.

**Canis:** **PARCIAL** · Participantes são adicionados pela página da edição ou em lote a partir da lista de pessoas (RF-EVT-003), e a aba Eventos na pessoa e na empresa mostra o histórico (RF-EVT-006). Adicionar pela própria pessoa não está previsto, e a ordem não está definida.

**Ação para a especificação:** Critérios de aceite: ordem decrescente pela data da edição; decidir se a pessoa e a empresa também permitem adicionar participação. A origem automática (EVE) depende da lacuna L-01.

**Ver também:** SIR-113, SIR-116, SIR-170

#### SIR-113 · Participações da empresa em ordem cronológica

**Original:** item 113 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim · **Por quê:** A aba Eventos da empresa já mostra da mais recente para a mais antiga.

**Problema:** A aba de participações da empresa estava em ordem alfabética, difícil de consultar em empresas com muitas participações.

**Imagens:** Sem imagens.

**Pedido:** Ordem cronológica.

**Canis:** **PARCIAL** · Aba Eventos com histórico por edição (RF-EVT-006), sem ordenação definida.

**Ação para a especificação:** Critério de aceite: ordem decrescente pela data da edição, na pessoa e na empresa.

**Ver também:** SIR-112

#### SIR-114 · Parceiro SAP, informações de eventos e premiações: explicar a origem

**Original:** item 24 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Sim · **Por quê:** Prêmios são cadastrados à mão (D-22). A origem automática entra com a integração, na R3. Parceiro SAP fica fora (SIR-014).

**Problema:** Três campos sem explicação de quem preenche. Antes era possível incluir premiações manualmente, o que ajudava a unificar duplicados; hoje só se inclui "Laureado" ou "Pico da Neblina".

**Imagens:** Combo Parceiro SAP; aba Informações de eventos vazia; aba Premiações com "Outras premiações" (Premiação, Evento, Ano; tipo Laureado); conversa sobre inclusão manual e duplicidade.

**Pedido:** Pôr "i" em cada campo: Parceiro SAP é preenchido pelo Administrador, não por Leads; Informações de eventos é alimentada por setores diversos em ações específicas; Premiações vem automaticamente de outros sistemas.

**Canis:** **PARCIAL** · Prêmios com premiado pessoa ou empresa (RN-PRE-001, D-22). Parceiro SAP e informações de eventos não têm equivalente. A origem automática dos prêmios não está prevista, e a mescla (RN-DUP-004) não cita prêmios.

**Ação para a especificação:** Definir a origem dos prêmios (manual ou integração) e incluir prêmios e comunidades na mescla. Parceiro SAP entra na decisão do perfil de TI (lacuna L-07).

**Ver também:** SIR-014, SIR-085, SIR-111

### I. Integrações

#### SIR-115 · Ficha de inscrição do EVE: levar os dados para o Sirius

**Original:** item 66 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** Não se sabe quais campos da inscrição no EVE chegam ao Sirius. Os telefones não estão chegando: a data de atualização no Sirius fica antiga enquanto a ficha tem data nova.

**Imagens:** Tela de inscrições do EVE, do mesmo fornecedor e com o mesmo visual do Sirius: situação da importação, datas, evento, tipo e situação do convidado, nome, nome crachá, CNPJ, inscrições estadual e municipal, segmento, cargo, e-mail, telefone, celular, CPF, RG, passaporte, data de nascimento, sexo, tamanho de camiseta e de sapato, cônjuge, formato da inscrição, gênero, nome, e-mail e telefone da secretária, restrições alimentares (celíaco, lactose), endereço e acompanhantes; contatos da pessoa no Sirius com datas antigas.

**Pedido:** Fazer funcionar a carga, só para CIOs (não para patrocinadores), de: nome crachá, data de nascimento, RG, CPF ou passaporte (cuidando de valores inválidos como 11111111), cargo do crachá, sexo, gênero ou forma de tratamento, e-mail e telefone.

**Canis:** **LACUNA** · O material mostra que o EVE antigo é o sistema de inscrição de eventos, ativo, que alimenta o Sirius (Q-24 corrigida em 04/12/2026; papel de cada sistema em 00, seção "Canis e o EVE"). Q-14, aberta, pergunta justamente por integrações com plataformas de inscrição. Documentos, data de nascimento e dados de saúde não são guardados, e RN-LGP-003 prevê que fiquem na ferramenta de inscrição, o que é coerente. Nome crachá e cargo do crachá não existem no modelo.

**Ação para a especificação:** Especificar a integração com o EVE: campos, direção, frequência, chave de correspondência (e-mail), regra de atualização por data (o telefone mais recente vence) e o que o Canis descarta por LGPD. D-03 põe no R1 o substituto das integrações com Portal e Serpente, mas não cita o EVE. Ver a lacuna L-01.

**Ver também:** SIR-026, SIR-092, SIR-095, SIR-104, SIR-116

#### SIR-116 · Participações em eventos: espelhamento em tempo real entre EVE e Sirius

**Original:** item 112 · **Prioridade:** Imediata · **Situação declarada:** Na fila; o teste de 25/9/26 falhou

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** A participação só aparece no Sirius depois do evento, e a equipe quer vê-la assim que a pessoa é convidada, para pessoas e empresas. O teste de 25/9/26 falhou: o convite de um evento nos EUA não apareceu na pessoa nem na empresa.

**Imagens:** Aba de participações da empresa (Evento, Participante, Participação: Convidado, Negativado); relatório de participantes do EVE (status, evento, nome, empresa, tipo e situação do convidado, situação e data de inscrição no Portal); telas de desenvolvimento.

**Pedido:** Espelhamento em tempo real. Regra atual informada pelo desenvolvedor: sincroniza só se (1) o tipo de convidado for Staff marketing, CIO, Executivo, CFO, Executivo revezamento, Staff marketing revezamento, RH, CEO, Staff palestra, Staff palestra revezamento, CIO Virtual ou CIO Public; (2) o vínculo existir no Sirius; (3) o evento existir no Sirius; (4) a situação do convidado for envio de convite (impresso ou e-mail), confirmado (em qualquer das variantes), negado ou cancelado; (5) o evento tiver terminado há pelo menos 7 dias; (6) o evento tiver começado há no máximo 1 ano. Mapeamento: envio de convite vira Convidado; qualquer Confirmado vira Confirmado se houver check-in, senão Não compareceu; Negativou vira Negativado; Cancelado vira Cancelado.

**Histórico declarado:** Em desenvolvimento: sincronizar o status automaticamente, manter Confirmado até o fim do evento e não sincronizar pré-convidados.

**Canis:** **LACUNA** · Participação com papel e status de presença (RN-EVT-002), sem integração com o EVE. "Negativado" não tem equivalente nos status do Canis, e "Não compareceu" corresponde a Ausente.

**Ação para a especificação:** Usar estas regras e este mapeamento como insumo direto da especificação da integração (lacuna L-01), definindo frequência, filtros e a tabela de status.

**Ver também:** SIR-104, SIR-112, SIR-115

#### SIR-117 · Usuário do Portal: tipo de usuário e caixa de newsletter

**Original:** item 26 · **Prioridade:** Imediata · **Situação declarada:** Na fila, parcialmente concluído

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** O Sirius cria usuários do Portal para os contatos, pelo diálogo "Integração Sirius/Portal", com tipos confusos e uma caixa sem uso.

**Imagens:** Diálogo com dados da pessoa (nome, vínculo e situação), dados do usuário do Portal (usuário igual ao e-mail, senha e tipo) e caixa "Aceita receber newsletters CHRO"; combo de tipo (Parceiro, Associado Eventos, Associado Patrocinador, Administrador de Patrocinador, Administrador da organizadora).

**Pedido:** Excluir a caixa de newsletter CHRO (não existe newsletter de RH); retirar "Administrador de Patrocinador"; renomear o título para "Tipo usuário"; automatizar a inserção, editando só quando preciso; "i" explicando os tipos: Associado Eventos para CIOs; Associado Patrocinador para patrocinadores e executivos; Parceiro para palestrantes, painelistas, colunistas, conferencistas e associados de associações parceiras (inclusive ex-CIOs e pessoas em transição); Administrador da organizadora para profissionais da organizadora e da agência de viagens.

**Histórico declarado:** Parte concluída: relatório dos administradores e ajuste dos tipos.

**Canis:** **LACUNA** · D-04 remove as credenciais de contatos (Usuário separado de Pessoa), e 10 §5 não migra credenciais de pessoas. Mas o Sirius provisiona usuários do Portal para contatos (login pelo e-mail, senha e tipo) e envia dados ao Portal. D-03 prevê no R1 o substituto da integração com o Portal, cujo funcionamento ainda é desconhecido (Q-31).

**Ação para a especificação:** Definir o substituto da integração com o Portal: provisionamento de usuário, tipo de usuário, envio de dados e o que acontece quando o e-mail ou a empresa mudam. Revisar a premissa de D-04. Ver a lacuna L-02.

**Ver também:** SIR-035, SIR-082, SIR-090, SIR-103, SIR-110

#### SIR-118 · Integração com o Salesforce

**Original:** item 1 · **Prioridade:** Não informada · **Situação declarada:** Em desenvolvimento pelo projeto de API

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** O sistema comercial (Salesforce) e o Sirius não conversam; houve caso de contato com e-mail e telefone desatualizados no Salesforce enquanto o Sirius estava correto.

**Imagens:** Sem imagens. O exemplo do original contém dados pessoais e não foi transcrito.

**Pedido:** Integrar os sistemas, trazendo telefone, endereço, CNPJ e razão social (só Brasil).

**Canis:** **LACUNA** · Não há integração com CRM comercial; 10 §12 e Q-31 tratam apenas do Portal e do Serpente.

**Ação para a especificação:** Decidir se a integração com o Salesforce entra no escopo e em qual release (D-03 põe integrações novas no R3), e qual sistema é a fonte de verdade de cada campo. Ver a lacuna L-13.

**Ver também:** SIR-038, SIR-122

#### SIR-119 · Consulta automática de CNPJ (CNPJá)

**Original:** item 2 · **Prioridade:** Não informada · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** A consulta automática de CNPJ é opcional (D-10) e entra com as integrações, na R3.

**Problema:** Preencher dados cadastrais à mão gera erros.

**Imagens:** Sem imagens.

**Pedido:** Consulta de CNPJ pelo serviço CNPJá, desenvolvida pelo projeto de API.

**Canis:** **PARCIAL** · Q-36, aberta, pergunta se o Sirius consulta CNPJ automaticamente; D-10 trata a consulta como opcional.

**Ação para a especificação:** Responder Q-36: o Sirius já consulta pelo CNPJá, em produção (a mensagem "API CNPJA: cnpj inválido ou não encontrado" aparece em SIR-005). Se a consulta entrar no Canis, ela pode trazer também a situação cadastral oficial (SIR-027).

**Ver também:** SIR-005, SIR-027

#### SIR-120 · Aviso automático de alterações de CIOs

**Original:** item 59 · **Prioridade:** Média · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Os avisos de alteração vêm na R2, seguindo registros escolhidos (D-52). Seguir por filtro e mandar para uma caixa compartilhada pedem revisar a regra de LGPD (RN-LGP-011).

**Problema:** Hoje a equipe avisa as alterações à mão.

**Imagens:** Sem imagens.

**Pedido:** Enviar aviso automático para uma caixa de atualizações sempre que qualquer dado de CIO (níveis 1 a 3) mudar; principais: empresa marcada "sem CIO", novo CIO, ex-CIO, troca de vínculo, inativação e troca de e-mail.

**Canis:** **PARCIAL** · Avisos de alteração por usuário, seguindo registros escolhidos (RN-NTF-001 a RN-NTF-005; D-52, opção A; R2). RN-LGP-011 limita os avisos a usuários do Canis.

**Ação para a especificação:** O pedido real é seguir por filtro (todos os CIOs de níveis 1 a 3, opção B de D-52) e enviar para uma caixa compartilhada, o que exige revisar RN-LGP-011. Depende da classificação de CIO e do indicador de cobertura. Ver a lacuna L-20.

**Ver também:** SIR-022, SIR-121

#### SIR-121 · Avisos para o e-mail geral de Leads

**Original:** item 58 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Mesmo motivo de SIR-120.

**Problema:** Habilitar pessoas uma a uma para receber avisos (fechamento de cotas, atualizações de fabricantes) é trabalhoso.

**Imagens:** Sem imagens.

**Pedido:** Usar o e-mail geral de Leads como destinatário (interpretação com confiança baixa).

**Canis:** **PARCIAL** · Avisos vão para o usuário (D-52), e RN-LGP-011 os limita a usuários do Canis.

**Ação para a especificação:** Avaliar caixa compartilhada como destinatária dos avisos (lacuna L-20).

**Ver também:** SIR-120

#### SIR-122 · Responsáveis comerciais: dados desatualizados

**Original:** item 154 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Depende da integração com outro sistema (EVE, Portal, Salesforce ou Serpente). Integrações novas ficam para a R3 (D-03), como o dono do produto confirmou em 02/12/2026.

**Problema:** O relatório de responsáveis comerciais tinha atualizações só até 2022.

**Imagens:** Sem imagens.

**Pedido:** Sincronizar com a venda de cotas em tempo real.

**Histórico declarado:** Resultado: relatório descontinuado e estudo repassado à controladoria.

**Canis:** **PARCIAL** · Cotas e valores de patrocínio ficam em Empresa no evento (RN-EVT-007); a origem da venda de cotas (Serpente ou controladoria) não está definida.

**Ação para a especificação:** Definir na integração com o Serpente (Q-31) de onde vêm cotas e responsáveis.

**Ver também:** SIR-038, SIR-118, SIR-168

### J. Catálogo de soluções, interesses e abrangência

#### SIR-123 · Catálogo de soluções e catálogo de interesses: a aba certa para cada tipo de empresa

**Original:** item 34 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** O catálogo de interesses (o que a empresa quer comprar) fica para uma release futura. O catálogo de soluções já existe.

**Problema:** O catálogo de soluções aparecia tanto para patrocinadores quanto para empresas de CIOs.

**Imagens:** Fluxo: empresa com Comercial Evento abre a aba Catálogo de soluções; empresa com Evento abre a aba Catálogo de interesses. Atas de reunião: campo de observação no catálogo; relatório no menu Relatórios; dados vindos da pesquisa; colunas última atualização, último evento e empresa ativa; tipos de participação de patrocinador; decisão de cadastrar primeiro a empresa e depois a solução; última participação editável por causa de duplicados e fusões.

**Pedido:** Soluções para patrocinadores (Comercial Evento) e interesses em soluções para CIOs (Evento); com os dois relacionamentos, os dois catálogos.

**Canis:** **LACUNA** · Soluções da empresa e catálogo (RN-SOL-001, RN-SOL-002, D-53) cobrem a oferta. Não há catálogo de interesses, a demanda das empresas de CIOs.

**Ação para a especificação:** Decidir se o Canis terá interesses em soluções, com a mesma taxonomia das soluções, e a regra de exibição por relacionamento (depende de Q-21). Ver a lacuna L-09.

**Ver também:** SIR-102, SIR-124, SIR-125

#### SIR-124 · Relatório do catálogo de interesses

**Original:** item 35 · **Prioridade:** Imediata · **Situação declarada:** Priorizado pelo comitê de sistemas

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Segue SIR-123.

**Problema:** Não há relatório do catálogo de interesses.

**Imagens:** Sem imagens.

**Pedido:** Criar o relatório, como o de soluções, depois da aba e da carga por script.

**Canis:** **LACUNA** · Ver SIR-123.

**Ver também:** SIR-123, SIR-125

#### SIR-125 · Script de carga do catálogo de interesses

**Original:** item 39 · **Prioridade:** Imediata · **Situação declarada:** Priorizado pelo comitê de sistemas

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Segue SIR-123.

**Problema:** Os interesses vêm da pesquisa e não há carga automática.

**Imagens:** Sem imagens.

**Pedido:** Script de importação do catálogo de interesses (há um script antigo que pode servir de base).

**Canis:** **LACUNA** · Não há interesses (ver SIR-123); importação de arquivos só no R2 (RF-IMP-001).

**Ver também:** SIR-123, SIR-128

#### SIR-126 · Catálogo de soluções: abas não selecionadas aparecem na tela

**Original:** item 36 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Não se aplica ao Canis; o campo "Canis" abaixo explica.

**Problema:** O conteúdo de outras abas aparecia embaixo de qualquer aba selecionada.

**Imagens:** Blocos exibidos indevidamente: Estados de atuação, Visitas efetuadas, perfil de operação de revenda (automação, revenda de volume, representante comercial, integradores ou VAR, provedor), perfil de distribuição (exclusivo, seletivo, intensivo), atendimento de mercado (e-commerce, físico, ambos), perfil do cliente corporativo (público, privado, ambos) e Empresas parceiras; também campos financeiros, segmentos e as abas Pessoas, Endereços e Relacionamentos.

**Pedido:** Corrigir.

**Canis:** **NÃO SE APLICA** · Defeito de implementação do Sirius.

**Ação para a especificação:** Os campos de perfil de canal (revenda, distribuição, atendimento, perfil de cliente) pertencem ao catálogo de soluções e precisam de destino no modelo de Solução (Q-32).

**Ver também:** SIR-127, SIR-129

#### SIR-127 · Catálogo de soluções: macro como micro e idioma por país

**Original:** item 37 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Categorias com níveis (macro e micro) dependem da lista de categorias de solução (Q-32).

**Problema:** Não é possível marcar a categoria macro (por exemplo, Cloud Computing) como solução, só as micro. O catálogo existe só em português.

**Imagens:** Sem imagens.

**Pedido:** Toda macro também como opção micro; no futuro, catálogo no idioma do país (19/6/26).

**Canis:** **PARCIAL** · Categoria de solução a definir (Q-32); valores de listas controladas têm rótulo nos três idiomas da interface (05 §11, D-39).

**Ação para a especificação:** Definir a hierarquia macro e micro e se a macro pode ser marcada.

**Ver também:** SIR-126, SIR-136

#### SIR-128 · Script de carga do catálogo de soluções

**Original:** item 38 · **Prioridade:** Imediata · **Situação declarada:** Em pausa

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** As soluções vêm da pesquisa, em planilhas, e eram digitadas à mão.

**Imagens:** Ata: script baseado na tabela tratada da pesquisa, teste nos 3 idiomas, formato de planilha simplificado, ideia de botão de importação para não depender do desenvolvedor; retomar com um validador que não seja o CNPJ, por causa da América Latina; hoje o e-mail corporativo bloqueia cadastro existente.

**Pedido:** Importar a planilha da pesquisa para o Sirius, incluindo soluções de fabricantes.

**Canis:** **PREVISTO** · Importação de soluções por arquivo (RF-IMP-001, 08 §2) no R2, com correspondência de empresa por país, tipo e identificação, o que resolve empresas sem CNPJ (08 §4).

**Ver também:** SIR-125, SIR-166

#### SIR-129 · Estados de atuação passa a ser abrangência da atuação

**Original:** item 61 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** Onde a empresa atua (países e estados) fica para uma release futura, junto com SIR-123.

**Problema:** Os estados de atuação são digitados sem combo e com erros, e não há relatório da aba. CIOs procuram fornecedores pela solução e descobrem que eles não atendem a sua região.

**Imagens:** Aba com "BRA Nacional"; combo misturando estados do Brasil e do México (Distrito Federal duplicado).

**Pedido:** Renomear para "Abrangência da atuação" (como no Exclusive Lounge). Opções: Nacional (Brasil) abre os estados; Internacional abre EUA, LATAM e Outros; LATAM abre os países; opção "todos" em cada nível. Espelhar a pesquisa (nacional, LATAM, EUA), permitir relatório e manter coerência com a esfera de atuação. A informação é usada no match com soluções e é comercializada.

**Canis:** **LACUNA** · Não há abrangência geográfica da empresa fornecedora.

**Ação para a especificação:** Decidir a abrangência por país e estado, ligada às soluções e exportável. Ver a lacuna L-09.

**Ver também:** SIR-011, SIR-123, SIR-132

#### SIR-130 · Nichos: retirar da pesquisa avançada e do relatório

**Original:** item 103 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório tinha "Nicho da empresa" e "Possui nicho cadastrado" sem lugar para cadastrar, e nicho pertence ao catálogo de soluções. Filtros pré-selecionados no relatório (País, Receber news) induziam a erro.

**Imagens:** Sem imagens.

**Pedido:** Retirar os filtros de nicho e as pré-seleções.

**Canis:** **PREVISTO** · A lista padrão tem só o recorte de Ativos, sem outros filtros (RF-PES-004); categoria de solução em definição (Q-32).

**Ver também:** SIR-030, SIR-160

#### SIR-131 · Relatório do catálogo: seleção múltipla de serviços

**Original:** item 141 · **Prioridade:** Média · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A pesquisa do relatório aceitava um só serviço.

**Imagens:** Sem imagens.

**Pedido:** Selecionar mais de um serviço.

**Canis:** **PREVISTO** · Filtros "é qualquer de" (05 §4) no catálogo (RF-SOL-002).

**Ver também:** SIR-132

#### SIR-132 · Relatório do catálogo: pessoas da empresa, região e contatos

**Original:** item 142 · **Prioridade:** Média · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Ainda não · **Por quê:** Decidido em 13/10/2026 (D-56): condições pela empresa das pessoas (RF-GER-005) e contagem agrupada, como patrocinadoras com soluções por estado (RF-GER-006). O filtro por país da empresa entrou no catálogo em 03/12/2026 (versão 0.8.1); as condições pelas pessoas e a contagem agrupada dependem da busca avançada.

**Problema:** O relatório não traz as pessoas da empresa nem permite filtrar por região.

**Imagens:** Sem imagens.

**Pedido:** Trazer as pessoas da empresa (nome e grau de importância), filtro por país e estado (quantas patrocinadoras têm soluções por região) e contatos (e-mail e telefone).

**Canis:** **PARCIAL** · O catálogo filtra por categoria e empresa (RF-SOL-002); região e contatos das pessoas não estão previstos.

**Ação para a especificação:** Incluir filtros por país e estado da empresa no catálogo e decidir se a exportação do catálogo traz as pessoas da empresa.

**Ver também:** SIR-129, SIR-131

#### SIR-133 · Relatório "catálogo de soluções outros" publicado por engano

**Original:** item 143 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Não se aplica ao Canis; o campo "Canis" abaixo explica.

**Problema:** Uma opção de relatório publicada por engano aparecia para muitos usuários, zerada.

**Imagens:** Ata de reunião sobre o cadastro do catálogo: previa 11 campos "outros" (10 nas macrocategorias e 1 geral), depois abandonados em favor de coletar essa informação pela pesquisa; registra também que o gerador de relatórios seria ocultado para todos e que o catálogo de interesses ainda não existia.

**Pedido:** Retirar.

**Canis:** **NÃO SE APLICA** · Defeito de publicação do Sirius.

**Ver também:** SIR-136

#### SIR-134 · Relatório do catálogo: razão social como primeira coluna

**Original:** item 144 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Faltava o nome fantasia no relatório.

**Imagens:** Sem imagens.

**Pedido:** Incluir a coluna de nome fantasia, mantendo a razão social primeiro.

**Canis:** **PREVISTO** · Exportação com nome comercial e razão social (08 §2); colunas reordenáveis (05 §3).

**Ação para a especificação:** O Canis exibe o nome comercial nas listas (RN-EMP-011), mas os relatórios operacionais usam a razão social primeiro: permitir essa ordem na exportação.

**Ver também:** SIR-155

#### SIR-135 · Catálogo de soluções: liberar a edição para toda a equipe de Leads

**Original:** item 145 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Só uma pessoa podia editar e salvar soluções.

**Imagens:** Permissão "Cadastro, Empresas, Inserir/Editar serviços (Salvar)" concedida a seis usuários.

**Pedido:** Liberar para a equipe de Leads.

**Canis:** **PREVISTO** · Papel por módulo; o módulo Empresas inclui Soluções (D-06).

**Ação para a especificação:** Achado: o Sirius tem permissões por usuário e por ação (também em SIR-055, SIR-063 e SIR-164), o que contradiz o fato registrado de que todos têm o mesmo acesso (12, fatos registrados; D-06; Q-18, Q-30, Q-35). Mapear as permissões atuais antes da migração.

**Ver também:** SIR-063, SIR-164, SIR-168

#### SIR-136 · Relatório do catálogo: ajustes iniciais

**Original:** item 146 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório baixava direto, sem visualização; o CNPJ saía desconfigurado no Excel; faltavam filtros; vinha só uma solução por empresa.

**Imagens:** Telas do relatório e do arquivo; testes com empresas sem CNPJ.

**Pedido:** Visualizar antes de "Gerar Excel"; CNPJ correto; filtros por nome, CNPJ e solução (macro e micro); repetir a empresa em cada solução.

**Canis:** **PREVISTO** · Lista filtrada antes de exportar (08 §6); identificação sem máscara (RN-EMP-002); arquivo de soluções com uma linha por solução (08 §2).

**Ação para a especificação:** Critério de aceite: a identificação é exportada como texto, preservando zeros à esquerda.

**Ver também:** SIR-127, SIR-133, SIR-153

### K. Comunidades

#### SIR-137 · Comunidades: categorizar pessoas automaticamente

**Original:** item 51 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Comunidade é um grupo com membros escolhidos à mão (D-21). Não há entrada automática.

**Problema:** As pessoas são colocadas nas comunidades à mão, embora cada comunidade tenha critérios descritos.

**Imagens:** Tela da comunidade com código, nome, descritivo de critérios, situação e data da última atualização.

**Pedido:** Categorizar pelos critérios de cada comunidade (setor, investimento em TI, convidados, região, nível do CIO, combinados); incluir automaticamente ao ativar pessoa ou vínculo; excluir ao inativar empresa, pessoa ou vínculo; considerar mudanças nos campos dos critérios; mostrar a informação no relatório Vínculos Empresariais ou em relatório próprio. Já existe aviso de revisão quando dados da pessoa que afetam comunidades mudam.

**Canis:** **LACUNA** · Comunidade é grupo permanente (RN-COM-001, D-21), com associação manual (RN-COM-002, RF-COM-002).

**Ação para a especificação:** Decidir se comunidades terão critérios (associação calculada ou sugerida), o efeito da inativação sobre a associação e o relatório de membros. Ver a lacuna L-10.

**Ver também:** SIR-107, SIR-138, SIR-139

#### SIR-138 · Comunidades: revisar ao alterar dado financeiro

**Original:** item 49 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Mesmo motivo de SIR-137.

**Problema:** Mudanças de faturamento ou investimento podem tirar a empresa dos critérios de uma comunidade sem que ninguém revise.

**Imagens:** Tarefa do chamado; diálogos "Analise as comunidades".

**Pedido:** Ao alterar e salvar faturamento ou investimento de empresa com pessoas ativas, exigir o aviso "Revise as comunidades das pessoas desta empresa" antes de seguir. Para pessoas, aplicar depois.

**Canis:** **LACUNA** · Não há critérios de comunidade nem aviso de revisão.

**Ação para a especificação:** Incluir na decisão de SIR-137.

**Ver também:** SIR-137

#### SIR-139 · Comunidades: edição não funciona na pessoa aberta pela empresa

**Original:** item 50 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Pelo caminho Empresa, pessoa, aba Comunidades, o lápis não funciona; por outro caminho funciona.

**Imagens:** Aba de comunidades da pessoa com comunidade, situação "Confirmado" e atualização.

**Pedido:** Corrigir.

**Canis:** **PREVISTO** · Associação a comunidades (RN-COM-002, RF-COM-002) no detalhe único da pessoa, igual por qualquer caminho (05 §5).

**Ação para a especificação:** Migração: a situação da associação ("Confirmado" e outras) não existe no Canis, que tem papel e período; definir o mapeamento.

**Ver também:** SIR-137

### L. Busca, relatórios, exportação e importação

#### SIR-140 · Relatório Vínculos Empresariais: filtros para trazer menos dados

**Original:** item 168 · **Prioridade:** Imediata · **Situação declarada:** Concluído no que foi possível implementar

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório é lento e trava; há células mescladas; nomes e telefones saem fora da coluna no Excel; campos saem no relatório sem aparecer na pesquisa; o filtro por segmento sai zerado; os títulos diferem entre pesquisa e relatório; "Somente resultados com campos vazios" ignora campos preenchidos com ".", ".." ou "X".

**Imagens:** Pesquisa avançada e relatório, com o aviso "O país cadastrado no endereço está divergente!".

**Pedido:** Filtro de vazios em cada campo, como no Excel, porque o trabalho muitas vezes é com os vazios; opção de não trazer cada informação; Segmento, Segmento pesquisa e Setor no relatório e no filtro, com as opções do cadastro; títulos iguais, sem preposições.

**Canis:** **PREVISTO** · Operador "está vazio" em todo tipo de campo (05 §4, D-35); mostrar e ocultar colunas (05 §3); exportação plana e em segundo plano (08 §6); rótulos únicos pelo glossário (01).

**Ação para a especificação:** Migração: converter marcadores de vazio ("NI", ".", "..", "X", "0000") em nulo, senão o filtro "está vazio" falha.

**Ver também:** SIR-141, SIR-142, SIR-143

#### SIR-141 · Relatório Vínculos Empresariais: seleção múltipla, nulos, limite de linhas e títulos

**Original:** item 169 · **Prioridade:** Imediata · **Situação declarada:** Concluído no que foi possível implementar

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Faltava seleção múltipla na situação da empresa; não havia como buscar empresas sem CIO (grau de importância vazio); os arquivos ficavam grandes demais; observações longas e linhas vazias causavam células mescladas; os títulos diferiam entre cadastro e relatório.

**Imagens:** Pesquisa e arquivo exportado com os problemas.

**Pedido:** Seleção múltipla em Situação (feito); busca de nulos pelo grau de importância (feito com "Resultados com / Resultados sem"); limite de 5.000 linhas por arquivo ou abas de 5.000 (não foi possível); títulos iguais no cadastro e no relatório, diferenciando empresa e pessoa ("Relacionamento empresa", "Situação endereço empresa"); lista de todos os campos do relatório.

**Canis:** **PREVISTO** · "Está vazio" e "não está vazio", seleção múltipla (05 §4), exportação sem mesclagem, arquivos grandes em segundo plano e CSV acima do limite do XLSX (08 §6, D-32).

**Ver também:** SIR-029, SIR-140, SIR-151

#### SIR-142 · Relatório Vínculos Empresariais: dados saem do lugar

**Original:** item 160 · **Prioridade:** Média · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Os dados continuam mudando de coluna na exportação, e mesmo com muitos filtros o tempo de resposta trava.

**Imagens:** Planilha com células mescladas, pessoas embaixo da empresa e telefones em notação científica.

**Pedido:** Marcar só as informações desejadas em vez de gerar tudo e apagar depois; todos os filtros com seleção múltipla; sem células mescladas.

**Canis:** **PREVISTO** · Exportar a visualização atual só com as colunas escolhidas (08 §6, RF-EXP-001); uma linha por registro, sem mesclagem (08 §2); segundo plano para volumes grandes (NFR-07); filtros com seleção múltipla (05 §4).

**Ação para a especificação:** Critério de aceite: telefones e identificações exportados como texto.

**Ver também:** SIR-140, SIR-141, SIR-143

#### SIR-143 · Exportação trazia resultado diferente da tela

**Original:** item 166 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A tela mostrava 103 resultados e o Excel 2.368; em teste, 1.234 na tela e 9.159 no arquivo, com exportação muito lenta e arquivo .xls de 52 MB.

**Imagens:** Colunas do relatório (razão social, nome fantasia, CNPJ, situação, tipo, segmento, segmento pesquisa, setor, relacionamento, país dos dados gerais, país do endereço, estado, cidade, CEP, logradouro) e o arquivo gerado.

**Pedido:** Exportar exatamente o resultado da tela.

**Canis:** **PREVISTO** · A exportação usa os mesmos filtros da visualização (RF-EXP-001).

**Ação para a especificação:** Critério de aceite: o número de linhas exportadas é igual à contagem exata do filtro aplicado na tela.

**Ver também:** SIR-031, SIR-142

#### SIR-144 · Data da última alteração: alteração de quê?

**Original:** item 174 · **Prioridade:** Imediata · **Situação declarada:** Priorizado pelo comitê de sistemas

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório tem uma só coluna de "última atualização", sem dizer de quê; o desenvolvedor explicou que ela considera alterações na empresa e na pessoa vinculada. Os testes mostraram datas diferentes entre dados da empresa, endereços, contatos, relacionamentos, pessoa e vínculo. O sistema não indica qual dado mudou. O filtro "Data inicial / final de alteração" é genérico e não é usado.

**Imagens:** Telas e relatório com as várias datas.

**Pedido:** Duas colunas (última atualização da empresa e da pessoa) com títulos claros; data de cadastro e de atualização por dado; registrar revisão sem mudar o dado, com um botão de "refresh" ao lado de cada dado e nos e-mails; ao menos a data prioritária e a das pessoas da empresa.

**Canis:** **PREVISTO** · "Atualizado em" e "Verificado em" separados, e o botão "Confirmar dados" registra revisão sem alterar dado (RN-ATU-001 a RN-ATU-006, RF-PES-007); auditoria por campo (RN-AUD-001); exportação com as duas datas por entidade (08 §2).

**Ação para a especificação:** O pedido valida D-26. A data por campo na tela não está prevista (fica na aba Histórico, só para Gestor e Admin): decidir se basta.

**Ver também:** SIR-009

#### SIR-145 · Filtro por estado trazia empresas de outros estados

**Original:** item 158 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O filtro "São Paulo" trazia empresas com endereço em outro estado quando a empresa tinha dois endereços, e o relatório mostrava só um. Caso extremo: matriz no Peru e filiais na Colômbia e na Espanha no mesmo cadastro.

**Imagens:** Relatório e cadastros com vários endereços.

**Pedido:** Trazer só empresas com endereço no estado filtrado e mostrar o endereço que corresponde ao filtro.

**Histórico declarado:** O desenvolvedor passou a retornar empresas com ao menos um endereço no filtro, mostrando um só, e acrescentou colunas com o país dos dados da empresa e o do endereço.

**Canis:** **PREVISTO** · Um endereço por empresa; filial é outra empresa (RN-EMP-004).

**Ação para a especificação:** Migração: definir a regra para empresas com vários endereços, inclusive em países diferentes (qual endereço fica; se filiais viram empresas separadas ou nota).

**Ver também:** SIR-041, SIR-051, SIR-146

#### SIR-146 · Empresas estrangeiras com estado do Brasil no relatório

**Original:** item 157 · **Prioridade:** Média · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Empresas estrangeiras apareciam com estado brasileiro ou em branco, porque alguns países não tinham combo de estados. Outros casos: relatórios da Colômbia e do Chile trazendo endereço de São Paulo.

**Imagens:** Relatórios com os estados errados; cadastro de endereço da pessoa com "CEP (Exterior)", "Estado (Exterior)" em texto, "Atualizar endereço no Portal" e "Importar endereço para as empresas vinculadas".

**Pedido:** Corrigir.

**Histórico declarado:** O estado passou a sair em branco quando não há combo.

**Canis:** **PREVISTO** · Endereço único na empresa, com o país da empresa (RN-FMT-001, RN-FMT-002).

**Ação para a especificação:** Listas de estados por país: ver SIR-045.

**Ver também:** SIR-045, SIR-145

#### SIR-147 · EUA: número antes da rua

**Original:** item 161 · **Prioridade:** Média · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório junta rua e número em um campo, e nos EUA o número vem antes.

**Imagens:** Sem imagens.

**Pedido:** Se o país for EUA, número primeiro.

**Histórico declarado:** Teste aprovado em 25/4/25.

**Canis:** **PREVISTO** · Endereço estruturado e exportado em colunas separadas (RN-FMT-002, 08 §2).

**Ação para a especificação:** Definir o formato de exibição do endereço por país (detalhe de interface).

**Ver também:** SIR-146

#### SIR-148 · Última participação em evento no relatório

**Original:** item 162 · **Prioridade:** Média · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim · **Por quê:** A lista de Pessoas já tem a coluna "Última participação".

**Problema:** O relatório não traz a última participação em evento da empresa e da pessoa.

**Imagens:** Sem imagens.

**Pedido:** Incluir a coluna. Depois, uma análise LGPD da equipe concluiu que pessoas sem participação nos últimos 2 anos não teriam consentimento válido para manter o dado.

**Canis:** **PARCIAL** · Participações previstas (RF-EVT-006), mas a coluna derivada "última participação" não está no layout de exportação (08 §2). A retenção prevê revisão após N anos sem verificação nem participação (RN-LGP-008), com proposta de 5 anos (Q-16).

**Ação para a especificação:** Incluir "última participação" nas listas e na exportação (lacuna L-19). Levar a Q-16 que a operação trabalha com 2 anos.

**Ver também:** SIR-112, SIR-123

#### SIR-149 · Observações e situação da pessoa no relatório

**Original:** item 167 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Sim · **Por quê:** Situação e resumo já saem na exportação; as notas não (SIR-100).

**Problema:** Observações da empresa e da pessoa e a situação da pessoa não saíam no relatório.

**Imagens:** Sem imagens.

**Pedido:** Incluir, com opção de ocultar.

**Histórico declarado:** Testes em 25/4/25 e 28/4/25.

**Canis:** **PARCIAL** · A exportação traz status e resumo (08 §2), mas não as notas.

**Ação para a especificação:** Ver SIR-100.

**Ver também:** SIR-100, SIR-101

#### SIR-150 · Relatório mostrava relacionamento antigo

**Original:** item 156 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório mostrava "Comercial evento" depois de a empresa passar para "Evento".

**Imagens:** Relatório com o valor antigo.

**Pedido:** Mostrar o valor atual.

**Canis:** **PREVISTO** · A exportação lê o dado atual, sem cópias (RN-GER-001, 08).

**Ver também:** SIR-102

#### SIR-151 · Descrever o conteúdo do relatório na tela de pesquisa

**Original:** item 164 · **Prioridade:** Imediata · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim · **Por quê:** A tela de exportação já lista as colunas que vão sair, com uma descrição curta de cada uma.

**Problema:** O usuário não sabe o que o relatório vai trazer antes de gerá-lo.

**Imagens:** Sem imagens.

**Pedido:** Descrever todo o conteúdo do relatório já na pesquisa avançada.

**Canis:** **PARCIAL** · Escolha de colunas na tabela (05 §3); a descrição das colunas não está especificada.

**Ação para a especificação:** Mostrar a lista de colunas que serão exportadas, com descrição curta de cada uma.

**Ver também:** SIR-141

#### SIR-152 · Seleção múltipla no filtro de cidade

**Original:** item 165 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Sim, desde 03/12/2026 (versão 0.8.1) · **Por quê:** Decidido em 13/10/2026 (D-56): o operador "é qualquer de" vale também para texto, como cidade (RF-GER-005).

**Problema:** O filtro de cidade aceita um só valor.

**Imagens:** Sem imagens.

**Pedido:** Selecionar várias cidades.

**Canis:** **PARCIAL** · Cidade é texto; o operador "é qualquer de" existe só para listas (05 §4).

**Ação para a especificação:** Resolve-se se a cidade virar lista (SIR-050) ou se o filtro de texto aceitar vários valores.

**Ver também:** SIR-047, SIR-050

#### SIR-153 · Relatório do catálogo sem pré-visualização

**Original:** item 170 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório do catálogo baixava direto em Excel, sem visualizar no sistema.

**Imagens:** Sem imagens.

**Pedido:** Visualizar antes de baixar.

**Canis:** **PREVISTO** · Lista filtrada antes da exportação (08 §6).

**Ver também:** SIR-136

#### SIR-154 · Relatórios com empresas em ordens diferentes

**Original:** item 171 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Vínculos Empresariais e Catálogo de soluções não trazem as empresas na mesma ordem.

**Imagens:** Sem imagens.

**Pedido:** Explicar ou padronizar a ordem.

**Canis:** **PREVISTO** · Ordenação explícita, guardada na URL e respeitada na exportação (05 §3, D-34, RF-EXP-001).

**Ver também:** SIR-155

#### SIR-155 · Razão social antes do nome fantasia no relatório

**Original:** item 172 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A ordem das colunas de nome não seguia o uso da equipe.

**Imagens:** Relatório com as colunas de nome.

**Pedido:** Razão social antes do nome fantasia.

**Canis:** **PREVISTO** · Colunas reordenáveis e exportação com os dois nomes (05 §3, 08 §2).

**Ver também:** SIR-134

#### SIR-156 · Relatório não era gerado

**Original:** item 173 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Não se aplica ao Canis; o campo "Canis" abaixo explica.

**Problema:** O relatório Vínculos Empresariais não gerava arquivo.

**Imagens:** Console do navegador com erro de script e chamadas periódicas às rotas de sincronização do Sirius com o Portal e com o Serpente; filtros antigos (estado, país, possui nicho, situação e relacionamento da pessoa, grau de importância, receber news, datas de alteração, "Exibir campos adicionais", caixas de CIO, TI, CHRO e CFO).

**Pedido:** Corrigir.

**Canis:** **NÃO SE APLICA** · Defeito de implementação. No Canis, exportações grandes rodam em segundo plano e avisam ao terminar (05 §8, 08 §6).

**Ação para a especificação:** As chamadas periódicas confirmam integrações ativas com o Portal e o Serpente (Q-31).

**Ver também:** SIR-020, SIR-117

#### SIR-157 · Filtrar por uma coluna oculta dava erro

**Original:** item 175 · **Prioridade:** Imediata · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório dava erro quando se filtrava por um campo e se ocultava a mesma coluna (por exemplo, país Brasil com a coluna país oculta).

**Imagens:** Sem imagens.

**Pedido:** Permitir as duas coisas.

**Canis:** **PREVISTO** · Filtros independentes das colunas visíveis (05 §3, §4).

**Ação para a especificação:** Critério de aceite: filtrar por coluna oculta é permitido.

**Ver também:** SIR-151

#### SIR-158 · Seleção múltipla no tipo de empresa

**Original:** item 176 · **Prioridade:** Imediata · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adiar para release futura · **No Canis hoje:** Ainda não · **Por quê:** A seleção múltipla em filtros já está prevista (05 §4, D-56), mas o tipo de empresa depende da taxonomia de SIR-011.

**Problema:** Não se consegue selecionar privada e mista juntas, para bases em que o evento não separa por tipo.

**Imagens:** Filtro de tipo de empresa.

**Pedido:** Seleção múltipla, lembrando que dados financeiros e segmentos dependem do tipo.

**Canis:** **LACUNA** · O tipo de empresa (natureza) não existe no Canis; filtros com seleção múltipla estão previstos (05 §4).

**Ação para a especificação:** Depende da decisão sobre a natureza da empresa (SIR-011, lacuna L-05).

**Ver também:** SIR-011

#### SIR-159 · Pesquisa avançada de empresa: retirar opções em desuso

**Original:** item 4 · **Prioridade:** Média · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** A busca avançada de empresas tem filtros sem uso.

**Imagens:** Busca avançada com Estado, Relacionamento, Situação, "Integrado ao SAP" e as caixas de CIO em transição, TI terceirizada e CHRO e CFO em transição ou terceirizados, marcadas para retirar.

**Pedido:** Retirar as opções em desuso; a digitação de cidade deve existir também no relatório Vínculos Empresariais, como na pesquisa avançada.

**Canis:** **PREVISTO** · Filtros por tipo de campo, próprios de cada módulo (D-35, RF-EMP-006).

**Ação para a especificação:** Não recriar filtros herdados sem uso.

**Ver também:** SIR-017, SIR-048

#### SIR-160 · Pesquisa avançada de pessoa: retirar o pré-filtro

**Original:** item 121 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O pré-filtro Situação = Ativo induz a erro. Talvez seja preciso exigir algum critério para não trazer resultados demais.

**Imagens:** Pesquisa avançada de pessoas com e-mail, cidade, estado, relacionamento e situação pré-selecionada.

**Pedido:** Retirar o pré-filtro.

**Canis:** **PREVISTO** · A lista mostra Ativos por padrão (RN-STA-004), mas todo filtro ativo aparece como chip removível, com "Limpar tudo" (D-35, RF-PES-004).

**Ação para a especificação:** Validar no teste com usuários (D-40) se o padrão "Ativos" fica claro.

**Ver também:** SIR-030, SIR-130

#### SIR-161 · Resultados de busca espalhados em muitas páginas

**Original:** item 122 · **Prioridade:** Média · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Os resultados ficam em várias páginas (por exemplo, 5 páginas para um nome).

**Imagens:** Sem imagens.

**Pedido:** Ver tudo em uma página.

**Canis:** **PREVISTO** · Paginação no servidor com 25, 50 ou 100 linhas e contagem de resultados (05 §3, §4); a paginação é necessária pelo volume (NFR-01).

#### SIR-162 · Nível do poder público: filtro trazia opções não pedidas

**Original:** item 95 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** No gerador de relatórios, o filtro "Estadual/Municipal" trazia empresas estaduais e municipais, e o filtro de ativas trouxe empresa inativa.

**Imagens:** Sem imagens.

**Pedido:** Corrigir os filtros.

**Canis:** **PREVISTO** · Filtros e contagens corretos por construção (D-35, RN-STA-004).

**Ação para a especificação:** O campo nível do poder público não existe no Canis (ver SIR-011, lacuna L-05).

**Ver também:** SIR-011, SIR-164

#### SIR-163 · Gerador de relatório de participação em eventos

**Original:** item 147 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório não funcionava e mostrava um erro técnico de PHP na tela.

**Imagens:** Erro fatal de PHP exposto na tela de relatórios.

**Pedido:** Excluir o relatório.

**Canis:** **PREVISTO** · Sem gerador de relatórios no R1: filtros e exportação o substituem (RF-EXP-001), e relatórios avançados ficam no R3 (D-03).

**Ver também:** SIR-164, SIR-165

#### SIR-164 · Gerador de relatório: desativar se não funciona

**Original:** item 148 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O gerador trazia dados incorretos e nunca foi concluído.

**Imagens:** Permissões do gerador retiradas de todos os usuários.

**Pedido:** Tirar do menu de produção ou torná-lo funcional.

**Histórico declarado:** O desenvolvedor retirou as permissões de todos.

**Canis:** **PREVISTO** · Ver SIR-163. A necessidade real, consultas flexíveis, é atendida por filtros com "está vazio" (D-35) e por visualizações salvas (RF-GER-003, R2).

**Ver também:** SIR-135, SIR-163, SIR-165

#### SIR-165 · Gerador de relatório: erros diversos

**Original:** item 149 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório "fabricantes sem país" trazia empresas inativas e empresas com país.

**Imagens:** Relatório inativado pelo desenvolvedor.

**Pedido:** Corrigir.

**Histórico declarado:** O desenvolvedor inativou o relatório.

**Canis:** **PREVISTO** · Filtro "País está vazio" combinado com status (05 §4, RN-STA-004).

**Ver também:** SIR-163, SIR-164

#### SIR-166 · Importação em lote de dados

**Original:** item 150 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Não há importação de arquivos: tudo é digitado ou depende de script do desenvolvedor.

**Imagens:** Sem imagens.

**Pedido:** Importar dados em lote de arquivo (.csv, .xlsx), com arquivo modelo.

**Canis:** **PREVISTO** · Importação com modelos para download (RF-IMP-001, 08 §3), no R2.

**Ação para a especificação:** A operação trata o pedido como imediato: avaliar a data do R2.

**Ver também:** SIR-125, SIR-128

#### SIR-167 · Log do sistema sem os valores financeiros digitados

**Original:** item 151 · **Prioridade:** Média · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O relatório de log não traz faturamento e investimento digitados, só o campo em faixa, que já foi pedido para retirar.

**Imagens:** Sem imagens.

**Pedido:** Registrar os valores no log.

**Canis:** **PREVISTO** · Auditoria de todo campo com valor anterior e novo, inclusive dados financeiros (RN-AUD-001, RN-EMP-008), na aba Histórico (RF-AUD-001).

**Ver também:** SIR-056

#### SIR-168 · Relatórios de rankings e de responsáveis comerciais

**Original:** item 152 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar com ajuste · **No Canis hoje:** Ainda não · **Por quê:** As visualizações salvas substituem o gerador de relatórios do Sirius (RF-GER-003, D-56). Os relatórios de rankings e de responsáveis comerciais dependem de SIR-036 e SIR-038.

**Problema:** Os relatórios de rankings e de responsáveis comerciais não funcionam, mas continuam no menu.

**Imagens:** Menu Relatórios do Sirius, que ainda mostra os dois relatórios: Catálogo de soluções, Log do sistema, Rankings, Responsáveis comercial e Vínculos Empresariais.

**Pedido:** Ocultar para todos, exceto RP, que ainda usa.

**Canis:** **PARCIAL** · Não há esses relatórios; rankings e responsável comercial são lacunas (SIR-036, SIR-038).

**Ação para a especificação:** Levar em conta que RP ainda usa rankings (lacuna L-12). O pedido é mais um exemplo de permissão por usuário no Sirius.

**Ver também:** SIR-036, SIR-038, SIR-135

#### SIR-169 · Barra de rolagem horizontal sumiu nos relatórios

**Original:** item 155 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Sem a barra de rolagem horizontal, as colunas à direita ficam inacessíveis.

**Imagens:** Sem imagens.

**Pedido:** Restaurar a barra.

**Canis:** **PREVISTO** · Tabelas com cabeçalho e primeira coluna fixos e rolagem (05 §3).

### M. Interface, desempenho e defeitos gerais

#### SIR-170 · Botão "Remover marcações" não faz nada

**Original:** item 7 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** O Canis não marca campos alterados. "Limpar tudo" nos filtros e desmarcar a seleção já cobrem o resto.

**Problema:** O botão "Remover marcações" não tem efeito.

**Imagens:** Sem imagens. O botão "Remover marcações de alteração" aparece em capturas de outros itens.

**Pedido:** Fazer o botão funcionar ou retirá-lo.

**Canis:** **PARCIAL** · Seleção por linha com "selecionar todos" (05 §3) e "Limpar tudo" nos filtros (D-35). Não está claro se o botão desmarca seleções ou remove destaques de campos alterados (confiança média).

**Ação para a especificação:** Se o botão remove destaques de alteração, o Canis não tem esse recurso; decidir se entra (lacuna L-21).

**Ver também:** SIR-112

#### SIR-171 · Botão de chamados de Leads na intranet

**Original:** item 8 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Não se aplica ao Canis; o campo "Canis" abaixo explica.

**Problema:** Não havia atalho na intranet para abrir chamados de Leads.

**Imagens:** Sem imagens.

**Pedido:** Criar o botão.

**Canis:** **NÃO SE APLICA** · Pedido sobre a intranet, não sobre o Sirius.

#### SIR-172 · Receita líquida exibida como link de telefone

**Original:** item 9 · **Prioridade:** Imediata · **Situação declarada:** Concluído, em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Não adotar · **No Canis hoje:** Não se aplica · **Por quê:** Não se aplica ao Canis; o campo "Canis" abaixo explica.

**Problema:** A receita líquida aparecia como link de ligação telefônica na tela da empresa e no histórico financeiro. A causa era uma extensão do navegador (click to call), e a solução foi desativá-la.

**Imagens:** Tela de visualização da empresa, útil como inventário de campos, e aba Histórico financeiro de 2025 com o valor transformado em telefone.

**Pedido:** Corrigir.

**Canis:** **NÃO SE APLICA** · Causa externa ao sistema.

**Ação para a especificação:** Exibir valores monetários com código de moeda (05 §11) reduz a chance de detecção indevida.

#### SIR-173 · Navegador acusava que a página não respondia

**Original:** item 94 · **Prioridade:** Imediata · **Situação declarada:** Em produção

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** O navegador mostrava "Esta página não está respondendo" com o Sirius; a TI local disse que o sistema consumia muitos recursos. Parou de ocorrer.

**Imagens:** Tela de relatório com opções "Ocultar setor" e "Ocultar relacionamento empresa".

**Pedido:** Corrigir.

**Canis:** **PREVISTO** · Metas de desempenho (NFR-03 a NFR-05), paginação no servidor e exportação grande em segundo plano (NFR-07, 08 §6).

**Ver também:** SIR-142, SIR-143

#### SIR-174 · Ordenar os campos por prioridade de uso

**Original:** item 106 · **Prioridade:** Longa · **Situação declarada:** Sem chamado aberto

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Campos pouco usados aparecem antes dos mais usados.

**Imagens:** Sem imagens.

**Pedido:** Ordenar por prioridade de uso, com os pouco usados por último, e verificar depois do redesenho.

**Canis:** **PREVISTO** · Protótipo e teste com usuários (D-40, 05 §14).

**Ver também:** SIR-175

#### SIR-175 · Tela de visualização incompleta e desordenada

**Original:** item 138 · **Prioridade:** Imediata · **Situação declarada:** Na fila

**Validação da equipe:** Pendente

**Decisão em 02/12/2026:** Adotar · **No Canis hoje:** Previsto · **Por quê:** Já está na especificação do Canis; o campo "Canis" abaixo diz em qual regra.

**Problema:** Depois das mudanças, a visualização da empresa não mostra itens que existem na edição (por exemplo, administração da empresa) e está desordenada: funcionários no meio dos dados financeiros, percentual duplicado, setor longe dos segmentos. O campo "Última atualização TMK" não tem explicação.

**Imagens:** Telas de visualização e de edição comparadas.

**Pedido:** Agrupar a visualização como os blocos da edição.

**Canis:** **PREVISTO** · Detalhe e formulário a partir do mesmo modelo, com abas e seções (05 §5, §6).

**Ação para a especificação:** "Última atualização TMK" (telemarketing) fica fora do escopo, coerente com Q-25.

**Ver também:** SIR-003, SIR-174

## Anexo A. Inventário das telas do Sirius vistas nas capturas

Campos e listas observados nas capturas do documento, para apoiar o protótipo (05 §14) e o mapeamento da migração (10). Não inclui dados de registros.

### Empresa

* **Abas:** Dados, Pessoas, Rankings, Endereços, Contatos, Relacionamentos, Participações em eventos, Responsável comercial, Estados de atuação, Visitas efetuadas, Catálogo de soluções ou Catálogo de interesses (conforme o relacionamento), Comercial, Canais e Histórico financeiro.
* **Formulário, depois do novo layout:** Dados gerais (razão social, nome fantasia, país, CNPJ ou identificador equivalente, tipo, segmento, segmento pesquisa, setor, situação); Funcionários (número global, funcionários de TI em faixa, de TI próprios e de TI terceirizados); Equipamentos e ERP (mainframes, PCs, notebooks, impressoras e multifuncionais, servidores físicos e virtuais, nome do ERP); Registros legais do Brasil (inscrições estadual e municipal); SAP (parceiro SAP, integrado ao SAP); Estrutura administrativa (tipo, administração da empresa, nível do poder público, administração pelo poder); Dados financeiros (moeda, patrimônio líquido, receita líquida, repasse federal, vendas anuais, faturamento anual, gasto anual com TI, percentual de investimento, não divulga); Endereço; Contato; Relacionamento; Institucional; Observações.
* **Visualização:** inclui o campo "Última atualização TMK".
* **Endereço:** tipo (Matriz, Filial, Cobrança, Pessoal), país, CEP, logradouro, número, complemento, bairro, estado, cidade e situação do endereço.
* **Tipos de contato:** E-mail, Telefone, Fax, Celular, Site, LinkedIn, Twitter, Telefone (Exterior), Facebook (Login), LinkedIn (Login) e Skype, com tipo, descrição e ramal.
* **Relacionamentos:** Canal, Comercial Evento, Comercial Portal, Evento, Fabricante, Fornecedor, Ggti, Gu, Não participante de eventos, Outros, Pesquisa, Portal e Sucesu.
* **Rankings:** ranking, ano, posição, posição pesquisa, situação e atualização.
* **Histórico financeiro (versão 1.0):** ano, com "Não datado"; campo (faturamento, receita líquida, investimento em TI, licitado, orçado, empenhado, pesquisa); valor; tipo de fonte; link; bloco "Dados anteriores".
* **Catálogo de soluções:** categorias macro e micro, observação, perfil de operação de revenda, perfil de distribuição, atendimento de mercado, perfil do cliente corporativo e empresas parceiras.
* **Comercial:** empresas parceiras, eventos de interesse e participações em eventos concorrentes.

### Pessoa

* **Abas:** Dados, Vínculos empresariais, Contatos (contatos adicionais e contatos pessoais de terceiros), Endereços (da pessoa e da empresa), Participações em eventos, Comunidades, Premiações, Informações de eventos e Visitas a empresas.
* **Formulário:** nome, nome crachá, sexo, natural de, CPF, RG, data de nascimento, foto de 300x300, situação, receber news, contato vindo de parceria/site com fonte, estado civil, e-mail, relacionamentos, observações e campos de fidelidade (categoria de premiação e último prêmio entregue); também código, data de cadastro e data de atualização.
* **Vínculo:** empresa, nível do cargo, nível de alcance, cargo, grau de importância, data de admissão, data de desligamento, situação, "Atualizar dados no Portal" e "Importar telefones da empresa".
* **Contato de terceiro:** nome, cargo (lista longa), RG, data de nascimento e situação (Ativo, Inativo, Restrição, Afastamento, Temporário); tipos Secretária, Cônjuge ou namorada, Criança, Acompanhante, Assessor, Pessoal, Staff, MKT patrocinador e Apoio patrocinador.
* **Endereço da pessoa:** tipo (Residencial, Comercial), "CEP (Exterior)", "Estado (Exterior)", "Atualizar endereço no Portal" e "Importar endereço para as empresas vinculadas".
* **Integração Sirius/Portal:** usuário (e-mail), senha, tipo (Parceiro, Associado Eventos, Associado Patrocinador, Administrador de Patrocinador, Administrador da organizadora) e "Aceita receber newsletters CHRO".
* **Listas:** nível do cargo (lista única, de Analista a Outros); graus de importância (CANAL, CEO, CFO, CHRO, CIO e CSO, níveis 1 a 5, e PAT CANAL, PAT CFO, PAT CHRO e PAT CIO, níveis 1 a 5, com CMO e PAT CMO acrescentados); situação da pessoa (ver achado 14).

### Comunidade

* Código, nome, descritivo de critérios, situação e data da última atualização; associação da pessoa com situação ("Confirmado") e data de atualização.

### Relatório Vínculos Empresariais

* **Filtros:** de empresa e de pessoa (estado, país, cidade, relacionamento, situação, grau de importância, receber news, datas de alteração), "Resultados com / Resultados sem", "Somente resultados com campos vazios", "Data da última atualização cadastral", "Personalização" para ocultar colunas e "Exibir campos adicionais".
* **Colunas:** razão social, nome fantasia, CNPJ, situação, tipo, segmento, segmento pesquisa, setor, relacionamento, país dos dados gerais, país do endereço, estado, cidade, CEP, logradouro, dados financeiros por ano e observações.

### Menu Relatórios

* Catálogo de soluções, Log do sistema, Rankings, Responsáveis comercial e Vínculos Empresariais; gerador de relatórios antigo desativado.

### EVE

* **Ficha de inscrição:** situação da importação, evento, tipo e situação do convidado, nome, nome crachá, CNPJ, inscrições estadual e municipal, segmento, cargo, e-mail, telefone, celular, CPF, RG, passaporte, data de nascimento, sexo, gênero, tamanhos de camiseta e sapato, cônjuge, formato da inscrição, dados da secretária, restrições alimentares, endereço e acompanhantes.
* **Relatório de participantes:** status, evento, nome, empresa, tipo e situação do convidado, situação e data de inscrição no Portal, grau do cargo, gasto anual com TI e categoria, pontos e saldo do Fraterno.

### Portal

* **Meu painel:** nome completo, apelido do crachá, e-mail, telefone e senha única.
* **Administração:** tipo, situação, aceita newsletters, empresa, segmento, cargo, nível do cargo, alcance, endereço, telefone, celular e sexo.
