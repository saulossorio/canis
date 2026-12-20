# 03. Regras de negócio

Cada regra tem ID, status e a decisão de origem. As regras de acesso estão em [06-acesso-e-permissoes.md](06-acesso-e-permissoes.md), as de LGPD e auditoria em [07-lgpd-e-governanca.md](07-lgpd-e-governanca.md) e as de importação e exportação em [08-importacao-e-exportacao.md](08-importacao-e-exportacao.md).

As regras de detecção de problemas usadas pelo Canis também estão em código, em `src/lib/regras/regras.js`, que cita o ID de cada regra (D-58).

Legenda de efeito: **Bloqueia** (impede salvar), **Aviso** (salva e sinaliza), **Automático** (o sistema faz).

## Gerais (GER)

**RN-GER-001 Fonte de verdade.** Dados da pessoa vivem em Pessoa, dados corporativos em Empresa, relações em Vínculo, Participação, Empresa no evento e Membro da comunidade. Nenhum dado é duplicado entre eles. Status: DECIDIDO na v0.1.

**RN-GER-002 Datas.** Datas e horas são gravadas em UTC e exibidas em America/Sao_Paulo, no formato dd/mm/aaaa. Status: PROPOSTO (D-39).

**RN-GER-003 Textos.** Espaços no início e no fim são removidos e espaços repetidos viram um só. Acentos são preservados na gravação e ignorados na busca. Status: PROPOSTO.

## Pessoas (PES)

**RN-PES-001 Nome.** Nome e sobrenome são obrigatórios, em campos separados, cada um com pelo menos 2 caracteres. Aceita letras com acento, espaços, apóstrofo e hífen. Números são rejeitados. Efeito: Bloqueia. Status: PROPOSTO (D-09). Substitui a regra "nome com uma palavra não é permitido" da v0.1.

**RN-PES-002 E-mail obrigatório e único.** Todo registro de pessoa tem um e-mail atual, em formato válido. Não pode repetir nenhum e-mail atual ou histórico de outra pessoa, sem distinção de maiúsculas. A mensagem mostra o registro existente com link. Efeito: Bloqueia. Status: PROPOSTO (D-12, D-14).

**RN-PES-003 Domínio de e-mail pessoal.** E-mails de domínios na lista de domínios bloqueados não são aceitos, com duas exceções:
1. O domínio está autorizado para a empresa do vínculo atual (por exemplo, a empresa usa gmail.com). Salva com aviso Informativo.
2. Um Gestor autoriza o registro individualmente, com justificativa escrita. Fica na auditoria.

A lista inicial vem de uma lista pública mantida de provedores gratuitos e é atualizada mensalmente por um Administrador. Os domínios em uso pelo Canis estão em `src/lib/regras/regras.js` (DOMINIOS_PESSOAIS), com a lista ampliada de D-58. Efeito: Bloqueia, com exceções. Status: PROPOSTO (D-13).

**RN-PES-004 E-mail de função.** E-mails cujo usuário é genérico geram aviso "E-mail de função". A lista está em `src/lib/regras/regras.js` (EMAILS_FUNCAO), por exemplo contato, info, eventos, comercial, vendas, sac e faleconosco, ampliada em D-58 e configurável. Efeito: Aviso. Status: PROPOSTO (D-13).

**RN-PES-005 Troca de e-mail.** Ao alterar o e-mail, o anterior vai automaticamente para o histórico de e-mails, com datas. Efeito: Automático. Status: PROPOSTO (D-12).

**RN-PES-006 Gênero.** Campo opcional: Feminino, Masculino, Outro, Prefiro não informar. Serve para a saudação (Prezado, Prezada ou neutra), derivada do gênero e ajustável, e para relatórios de diversidade. Status: PROPOSTO (D-16). Finalidade informada em 25/09/2026 (Q-02).

**RN-PES-007 Campos obrigatórios da pessoa.** Nome, sobrenome, e-mail e afiliação (Empresa ou Sem empresa). Cargo é obrigatório quando houver empresa (RN-VIN-003). Todos os demais são opcionais. Pessoa sem nome é erro também no Canis Lite. Efeito: Bloqueia. Status: DECIDIDO em 20/10/2026 (D-09). Substitui as três versões divergentes da v0.1.

**RN-PES-008 Telefones.** Dois campos opcionais: telefone comercial e celular (inclusive WhatsApp). Status: DECIDIDO em 25/09/2026 (Q-19).

**RN-PES-009 Empresa criada durante o cadastro da pessoa.** Se a empresa não existe, o usuário cria a empresa sem sair do formulário da pessoa, e todos os dados já digitados são preservados. Status: DECIDIDO na v0.1. Fluxo em [05-ux-ui.md](05-ux-ui.md).

**RN-PES-010 Domínio do e-mail diferente da empresa.** Quando a pessoa tem vínculo atual e a empresa tem domínios conhecidos, um e-mail de outro domínio gera aviso "Domínio do e-mail não corresponde à empresa". Efeito: Aviso. Status: PROPOSTO (D-28). Substitui a regra "relação da pessoa não coincide com a empresa" da v0.1, que não era implementável. A regra por relacionamento da pessoa é a RN-PES-012.

**RN-PES-011 Gênero diferente do nome.** Quando o gênero é o oposto do sexo de 95% ou mais das pessoas com o mesmo primeiro nome no Censo 2010 do IBGE, a pessoa recebe aviso "Gênero diferente do nome". Só entram nomes com 1.000 pessoas ou mais no Censo. Não geram aviso: nomes usados pelos dois sexos, nomes raros ou ausentes do Censo, gênero vazio, Outro e Prefiro não informar. Títulos como Dr. e Sra. antes do nome são ignorados. Nada muda sozinho: quem revisa troca o gênero ou marca que está certo, e o aviso não volta para aquela pessoa. Nomes em `src/lib/regras/regras.js` (NOMES_SEXO), com as contagens do IBGE do pacote br-gender (licença MIT). Efeito: Aviso. Status: DECIDIDO em 18/10/2026 (D-58), a partir do pedido do dono do produto de 15/10/2026 para o Canis Lite.

**RN-PES-012 Relacionamento que a empresa não tem.** A pessoa tem um ou mais relacionamentos da mesma lista da empresa (RN-EMP-007), e cada um precisa existir na empresa do vínculo atual. Empresa só de Evento não tem pessoa Patrocinador; empresa de Evento e Patrocinador tem pessoas de um, de outro ou dos dois. Empresa sem relacionamento conta como vazia. Pessoa sem relacionamento, ou sem empresa, não é comparada. A comparação não diferencia maiúsculas nem acentos. O problema diz quais valores faltam na empresa; quem revisa tira o valor da pessoa ou acrescenta na empresa. Efeito: Bloqueia. Status: DECIDIDO em 20/10/2026 (D-28, opção D): regra do dono do produto de 18/10/2026; em 20/10/2026 ele definiu que é crítico, por ser inconsistência, e que a empresa não pode ficar sem relacionamento (RN-EMP-007). Ações por delegação. A equipe pediu o mesmo no chamado SIR-102, com erro sinalizado pelo sistema.

## Vínculos (VIN)

**RN-VIN-001 Afiliação.** No cadastro, o usuário escolhe explicitamente "Empresa" ou "Sem empresa". Nenhuma opção vem marcada. "Sem empresa" é um estado válido e intencional. "Pendente" nunca é escolhido pelo usuário: o sistema aplica quando a pessoa foi importada sem empresa, veio da migração sem vínculo, ou foi desvinculada com a opção "Revisar depois". Status: PROPOSTO (D-11).

**RN-VIN-002 Um vínculo atual.** Uma pessoa tem no máximo um vínculo atual. Trocar de empresa encerra o vínculo atual (data de fim igual a hoje, editável) e cria o novo. Efeito: Automático. Status: DECIDIDO na v0.1 (uma empresa ativa por vez). Mecanismo PROPOSTO (D-11).

**RN-VIN-003 Cargo.** O vínculo atual exige cargo em texto livre. Efeito: Bloqueia. Status: PROPOSTO (D-09).

**RN-VIN-004 Histórico de vínculos.** Vínculos encerrados permanecem visíveis na aba Vínculos da pessoa e na aba de ex-funcionários da empresa. Não são apagados, exceto na exclusão permanente da pessoa. Status: DECIDIDO na v0.1.

**RN-VIN-005 Tipo e nível.** Tipo de cargo e nível são opcionais e ficam no vínculo. Nível indica hierarquia: 1 C-level, 2 Diretoria, 3 Gerência, demais a definir (Q-08). Se outra pessoa com vínculo atual na mesma empresa já tem o mesmo tipo e nível, o sistema mostra aviso com o nome e link dessa pessoa e permite salvar. Efeito: Aviso. Status: PROPOSTO (D-15). Substitui a regra de bloqueio de "tipo e nível duplicados" da v0.1.

**RN-VIN-006 Empresa arquivada ou inativa.** O vínculo é mantido. A pessoa recebe aviso "Empresa arquivada" ou "Empresa inativa". Se a empresa for restaurada ou reativada, o aviso some. Efeito: Automático. Status: PROPOSTO (D-11).

**RN-VIN-007 Desvincular.** Ao desvincular uma pessoa, o usuário escolhe entre "Sem empresa" e "Revisar depois" (vira Pendente). O vínculo é encerrado com data de fim. Status: PROPOSTO (D-11).

**RN-VIN-008 Funcionários existem como Pessoa.** A empresa não cria funcionários próprios. "Adicionar funcionário" na empresa abre a busca de pessoas existentes ou o cadastro de pessoa com a empresa já preenchida. Status: DECIDIDO na v0.1.

## Empresas (EMP)

**RN-EMP-001 Campos obrigatórios da empresa.** Nome comercial, razão social, país e tipo de relacionamento. A identificação é opcional: empresa sem ela é salva com advertência e saúde Atenção, porque é ela que reconhece a mesma empresa e evita duplicados. Categoria, descrição e demais campos são opcionais. Empresa sem razão social é erro também no Canis Lite. Efeito: Bloqueia; identificação vazia só avisa. Status: DECIDIDO em 20/10/2026 (D-09); razão social obrigatória e categoria opcional por decisão do dono do produto (RN-EMP-006); identificação opcional por decisão dele em 21/10/2026. Substitui as versões divergentes da v0.1. Descrição deixa de ser obrigatória porque campos de texto obrigatórios são preenchidos com conteúdo vazio.

**RN-EMP-002 Formato da identificação.** O valor é gravado em maiúsculas, sem pontuação, e a máscara aparece só na tela.
- **CNPJ:** 14 caracteres. Os 12 primeiros são letras maiúsculas ou números, os 2 últimos são dígitos. Os dígitos verificadores usam módulo 11, com o valor de cada caractere igual ao seu código ASCII menos 48. Pesos do primeiro dígito: 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2. Pesos do segundo: 6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2. Resto menor que 2 gera 0, senão 11 menos o resto. CNPJs numéricos antigos continuam válidos pela mesma regra. Sequências com todos os caracteres iguais são rejeitadas.
- **NIT (Colômbia):** dígito verificador pelo algoritmo oficial da DIAN.
- **Demais tipos:** validação de formato configurável por tipo.

Efeito: Bloqueia. Status: PROPOSTO (D-10).

**RN-EMP-003 Empresa única.** Não pode existir outra empresa com o mesmo país, tipo e valor de identificação. A mensagem mostra a empresa existente com link. Efeito: Bloqueia. Status: DECIDIDO na v0.1 (ID único). Chave composta PROPOSTA (D-10).

**RN-EMP-004 Filiais.** Cada CNPJ é uma empresa separada, inclusive filiais do mesmo grupo. Não há aviso por raiz de CNPJ. Status: DECIDIDO em 25/09/2026 (D-10, Q-07).

**RN-EMP-005 Identificação não disponível.** Permitida apenas para empresas fora do Brasil, com motivo obrigatório. O registro recebe saúde Atenção. Como a identificação é opcional (RN-EMP-001), serve para registrar por que ela não existe; marcada com motivo, substitui a advertência de empresa sem identificação. Status: PROPOSTO (D-10).

**RN-EMP-006 Segmento e subsegmento.** Opcionais, um de cada por empresa, dos 20 segmentos oficiais e os subsegmentos de cada um, os mesmos em todas as ferramentas da família, cada uma com a sua cópia. No Canis ficam em `src/lib/segmentos.js`, o único lugar para mudá-los, que explica como no começo. O subsegmento é do segmento escolhido. A CNAE principal (CIIU na Colômbia), lida na importação ou na consulta do CNPJ, é guardada como ligação e não aparece na tela: pela tabela CNAE → subsegmento, ela indica o segmento quando ele falta (aviso Informativo, com a ação Preencher pela CNAE) e avisa quando o escolhido é outro (Informativo); o escolhido fica, quem cadastra decide. Substitui a Categoria: as categorias antigas do Sirius viram o segmento equivalente; Outros, Serviços, Manufatura, Setor Público e Governo não têm equivalente, e a empresa fica sem segmento e com o aviso Categoria antiga (Atenção). Na importação, valor fora da lista é erro. Status: DECIDIDO em 17/12/2026 pelo dono do produto (segmentos da ferramenta ligados à CNAE, a CNAE é lida e o segmento é mostrado, troca manual com aviso).

**RN-EMP-007 Relacionamento.** Um ou mais tipos de relacionamento, manuais e obrigatórios, da lista Evento, Patrocinador, Fornecedor e Parceiro. Relações com eventos aparecem também como selos derivados de Empresa no evento, por exemplo "Patrocinador 2025" e "Expositor 2026", e não são digitados. As pessoas da empresa seguem RN-PES-012. Empresa sem relacionamento é erro que bloqueia, também no Canis Lite, onde os outros campos vazios não viram problema. Status: lista, vários por empresa e empresa sem relacionamento como erro DECIDIDOS em 20/10/2026 (D-28, Q-21, dono do produto); selos derivados PROPOSTOS (D-18).

**RN-EMP-008 Dados financeiros anuais.** Receita líquida, faturamento bruto, investimento em TI (CAPEX e OPEX) e Investimento em TI (CAPEX) são registrados como um valor por ano e métrica, com moeda, fonte e confiança. Em 02/12/2026 o dono do produto reduziu a lista ao essencial, com os nomes explícitos do Vezen, que faz os cálculos financeiros (D-59 item 17); saíram valores empenhado, orçado e licitado, os valores da pesquisa e OPEX sozinho, aprovados em 21 e 22/10/2026 (D-17). Adicionar um ano nunca apaga outro. É possível editar e remover uma linha, sempre com auditoria. A moeda padrão é a do país da empresa (Q-20). Sem conversão de moeda no R1. Status: histórico anual DECIDIDO na v0.1. Moeda, fonte e confiança PROPOSTAS (D-17).

**RN-EMP-009 Porte e contatos.** "Porte" é uma faixa informada manualmente, com ano de referência. "Contatos no Canis" é calculado pelos vínculos atuais. Os dois aparecem separados e com rótulos distintos; na ficha da empresa, o Porte fica no cabeçalho, e o número de contatos, na aba Pessoas (D-59 item 76). Status: PROPOSTO (D-17). Substitui o campo "número de funcionários" da v0.1.

**RN-EMP-010 Empresa sem contatos.** Empresa sem vínculos atuais recebe saúde Informativo, não alerta vermelho. Status: PROPOSTO (D-27). Substitui o destaque em vermelho da v0.1.

**RN-EMP-011 Nomes da empresa.** A busca considera nome comercial e razão social. Listas e títulos exibem o nome comercial. Status: PROPOSTO.

**RN-EMP-012 Empresa sem CIO.** Empresa ativa com o relacionamento Evento recebe o aviso "Empresa sem CIO" (Atenção) quando nenhuma pessoa ativa tem o tipo de cargo CIO no vínculo atual com ela. Só o tipo de cargo CIO conta como liderança de TI; CTO, CISO, CDO e CSO não contam. O aviso é calculado, nunca marcado à mão. Empresas só de Patrocinador, Fornecedor ou Parceiro ficam fora. Fecha a lacuna L-03 na parte "empresa sem CIO" (SIR-022 a SIR-025). Status: DECIDIDO em 03/12/2026 (D-59 item 22).

## Duplicidade (DUP)

**RN-DUP-001 Bloqueios rígidos.** Impedem salvar: e-mail de pessoa (atual ou histórico, RN-PES-002) e identificação de empresa (RN-EMP-003). Status: DECIDIDO na v0.1. Inclusão do histórico PROPOSTA (D-12).

**RN-DUP-002 Avisos de possível duplicado.** Não impedem salvar:
- Empresas com nome comercial ou razão social semelhantes (similaridade de trigramas acima de um limite configurável, inicial 0,6).
- Pessoa com mesmo nome e sobrenome e vínculo atual na mesma empresa.
- Pessoa ou empresa com o mesmo endereço de LinkedIn de outra.
- Empresa com o mesmo site de outra.
- Pessoa com o mesmo celular de outra.

O aviso mostra o candidato com link. Critérios em `src/lib/regras/regras.js` (DUPLICIDADE). No Laika (antes Canis Lite, projeto à parte), o mesmo nome e sobrenome é procurado em todo o arquivo, sem exigir a mesma empresa (D-58). Status: PROPOSTO (D-14). Site, celular e LinkedIn de empresa acrescentados em 18/10/2026 (D-58).

**RN-DUP-003 Não é duplicado.** O usuário pode marcar um par como "Não é duplicado". A decisão é gravada e o aviso não volta para esse par. Status: PROPOSTO (D-14).

**RN-DUP-004 Mescla (R2).** Um Gestor mescla dois registros: escolhe o sobrevivente, escolhe o valor de cada campo, e todos os vínculos, participações, notas e histórico passam para o sobrevivente. O código do registro eliminado passa a redirecionar para o sobrevivente. A operação fica na auditoria. Status: DECIDIDO em 17/12/2026 pelo dono do produto, igual ao Laika: "Comparar e mesclar" na tela Duplicados e no aviso de duplicado; o principal é o registro mais completo (no empate, o código menor) e pode ser trocado; o valor de cada campo é escolhido; os outros ficam Arquivados com motivo Duplicado e apontam para o principal; tudo num passo com Desfazer (D-59 item 58).

## Atualidade dos dados (ATU)

**RN-ATU-001 Data de verificação.** Cada pessoa e empresa tem "Verificado em", a data da última confirmação humana dos dados principais. É a base de todas as regras de dado desatualizado. Status: DECIDIDO em 13/10/2026 (D-26). Substitui o uso de "última atualização" da v0.1.

**RN-ATU-002 O que conta como verificação.** A verificação é por área do registro (D-59 item 35).
- Áreas da empresa: Identificação, Classificação, Contato e endereço, Descrição, Pessoas, Dados financeiros.
- Áreas da pessoa: Identificação, Contato, Afiliação, Vínculos, Resumo.
- Conta: clicar no ícone de verificar de uma área (verifica só ela) ou no ícone do cabeçalho, ou na ação em lote da Revisão (verificam todas).
- "Verificado em" do registro é a data da área verificada há mais tempo. Área nunca verificada deixa o registro como "Nunca verificado".
- Não conta: editar dados (desde 05/12/2026), importações (exceto quando um Gestor marca "Dados verificados na fonte"), migração, vínculos com eventos e comunidades, notas, mesclas e mudanças de status.

Status: DECIDIDO em 13/10/2026 (D-26); por área desde 05/12/2026 (D-59 item 35).

**RN-ATU-003 Limites.**
- **Atenção:** verificado há 2 anos ou mais (730 dias ou mais).
- **Crítico:** verificado há mais de 4 anos (mais de 1.461 dias).
- Os limites podem ser ajustados por Administradores.

Status: limites DECIDIDOS na v0.1. Contagem em dias e configuração PROPOSTAS.

**RN-ATU-004 Nunca verificado.** Registro sem data de verificação conhecida aparece como "Nunca verificado" e tem saúde Crítica. Registros migrados recebem esse estado, a menos que o Sirius tenha uma data de revisão confiável (Q-17). A data da migração nunca é usada como data de verificação. Status: DECIDIDO em 13/10/2026 (D-26); o tratamento dos registros migrados depende de D-50.

**RN-ATU-005 Exibição.** O cabeçalho do registro mostra "Última atualização em", a data mais recente entre editar e verificar qualquer área; a dica mostra a verificação de cada área. Cada área mostra a própria data de verificação. "Atualizado em" e "Verificado em" (a área verificada há mais tempo) podem ser exibidos como colunas nas listas. Status: DECIDIDO em 05/12/2026 (D-59 item 38).

**RN-ATU-006 Cálculo.** A idade da verificação é calculada no momento da consulta. Não existe rotina noturna que altera registros. Status: PROPOSTO.

## Saúde do registro (SAU)

**RN-SAU-001 Níveis.** Cada pessoa e empresa tem um indicador de saúde com três níveis: Crítico, Atenção e Informativo. O nível exibido é o mais grave entre os problemas do registro. Sem problemas, o indicador fica vazio. Status: PROPOSTO (D-27).

**RN-SAU-002 Problemas e níveis.**

| Problema | Pessoa | Empresa | Nível |
|---|---|---|---|
| Nunca verificado ou verificado há mais de 4 anos | ✓ | ✓ | Crítico |
| Afiliação Pendente | ✓ | | Crítico |
| Pessoa sem nome (RN-PES-007) | ✓ | | Crítico |
| Empresa sem razão social (RN-EMP-001) | | ✓ | Crítico |
| Relacionamento que a empresa não tem (RN-PES-012) | ✓ | | Crítico |
| Empresa sem relacionamento (RN-EMP-007) | | ✓ | Crítico |
| Dado legado inválido (e-mail, identificação ou nome fora das regras) | ✓ | ✓ | Crítico |
| Verificado há 2 a 4 anos | ✓ | ✓ | Atenção |
| Empresa do vínculo arquivada ou inativa | ✓ | | Atenção |
| Domínio do e-mail diferente da empresa | ✓ | | Atenção |
| E-mail de função | ✓ | | Atenção |
| Gênero diferente do nome (RN-PES-011) | ✓ | | Atenção |
| Possível duplicado não resolvido | ✓ | ✓ | Atenção |
| Identificação não disponível | | ✓ | Atenção |
| Empresa sem identificação (RN-EMP-001) | | ✓ | Atenção |
| Categoria antiga sem segmento equivalente (RN-EMP-006, ver 10) | | ✓ | Atenção |
| Segmento pela CNAE, ou diferente da CNAE (RN-EMP-006) | | ✓ | Informativo |
| Candidato a eliminação (RN-LGP-008) | ✓ | | Atenção |
| Sem empresa (intencional) | ✓ | | Informativo |
| E-mail pessoal autorizado (RN-PES-003) | ✓ | | Informativo |
| Não contatar | ✓ | | Informativo |
| Empresa sem CIO (RN-EMP-012) | | ✓ | Atenção |
| Sem contatos no Canis | | ✓ | Informativo |

Status: PROPOSTO (D-27).

**RN-SAU-003 Exibição acessível.** O indicador usa cor, ícone e texto juntos. Um resumo ao passar o mouse ou focar lista todos os problemas. A coluna de saúde pode ser ordenada e filtrada. Status: PROPOSTO (D-27); a exigência de cor, ícone e texto juntos vem de D-38, DECIDIDO em 13/10/2026.

**RN-SAU-004 Fila de revisão.** A tela Revisão lista registros com saúde Crítica ou de Atenção, com filtro por tipo de problema e por módulo. Resolver o problema tira o registro da fila automaticamente. Status: PROPOSTO (D-27). Atende a "visão de avisos" da v0.1.

## Status e ciclo de vida (STA)

**RN-STA-001 Definições.** Ativo, Inativo e Arquivado, conforme o [01-glossario.md](01-glossario.md). Status: valores DECIDIDOS na v0.1. Definições PROPOSTAS (D-25).

**RN-STA-002 Transições.**

| De | Para | Quem | Observação |
|---|---|---|---|
| Ativo | Inativo | Editor | Motivo obrigatório |
| Inativo | Ativo | Editor | |
| Ativo ou Inativo | Arquivado | Editor | Motivo obrigatório. Ação com Desfazer |
| Arquivado | Status anterior | Gestor | Pela área Arquivo |
| Arquivado | Excluído | Admin | RN-ARQ-004 e RN-ARQ-005 |

Status: PROPOSTO (D-25).

**RN-STA-003 Motivo.** Inativar e arquivar exigem um motivo da lista controlada. "Outro" exige texto. Status: PROPOSTO (D-25).

**RN-STA-004 Visibilidade.**
- Listas mostram Ativos e Inativos; o status se filtra pelo Filtro, como qualquer campo (D-59 item 28, 05/12/2026).
- Arquivados aparecem apenas na área Arquivo, nunca em buscas, painéis ou visualizações padrão.
- Painéis e indicadores contam apenas Ativos.

Status: exclusão dos arquivados DECIDIDA na v0.1. Restante PROPOSTO (D-25).

## Arquivo e exclusão (ARQ)

**RN-ARQ-001 Área Arquivo.** Área compacta e discreta, fora da navegação principal, para revisar, restaurar ou excluir registros arquivados. Status: DECIDIDO na v0.1.

**RN-ARQ-002 Arquivar é reversível.** A ação acontece na hora e mostra "Desfazer" por cerca de 8 segundos. Depois disso, restaurar exige um Gestor. Status: PROPOSTO (D-37).

**RN-ARQ-003 Sem cascata.** Arquivar uma empresa não arquiva suas pessoas (ver RN-VIN-006). Arquivar uma pessoa não altera suas participações. Status: PROPOSTO (D-29).

**RN-ARQ-004 Exclusão permanente de pessoa.** Somente Administrador, digitando o nome da pessoa para confirmar. Remove todos os dados pessoais. As participações ficam anônimas ("Participante removido") para manter contagens de eventos corretas. O hash do e-mail entra na lista de supressão. A auditoria registra a exclusão sem dados pessoais. Status: PROPOSTO (D-29, D-42).

**RN-ARQ-005 Exclusão permanente de empresa.** Somente Administrador. Bloqueada enquanto a empresa tiver vínculos (atuais ou encerrados) ou participação em eventos. O caminho normal para empresas é arquivar. Exclusão serve para registros criados por engano, e duplicados devem ser mesclados (RN-DUP-004). Status: PROPOSTO (D-29).

**RN-ARQ-006 Arquivados antigos.** Registros arquivados há mais de 12 meses são destacados na área Arquivo para decisão de um Administrador. Não há exclusão automática no R1. Status: PROPOSTO (D-29, D-43).

## Eventos (EVT)

**RN-EVT-001 Série e edição.** Todo evento pertence a uma série e acontece em edições com datas, local, formato e status. Status: PROPOSTO (D-19).

**RN-EVT-002 Participação.** Liga uma pessoa a uma edição com papel e status de presença obrigatórios. A mesma pessoa pode ter papéis diferentes na mesma edição (por exemplo, Palestrante e Participante), mas não o mesmo papel duas vezes. Status: PROPOSTO (D-20).

**RN-EVT-003 Empresa na data do evento.** Ao criar a participação, o sistema grava a empresa e o cargo do vínculo atual da pessoa. Esses valores não mudam quando a pessoa troca de empresa depois. Um Editor pode corrigi-los. Efeito: Automático. Status: PROPOSTO (D-20).

**RN-EVT-004 Executivo patrocinador.** Uma participação com papel "Executivo patrocinador" em uma edição onde a empresa da pessoa não é patrocinadora gera aviso. Efeito: Aviso. Status: PROPOSTO (D-28).

**RN-EVT-005 Comunidades do participante.** As comunidades de um participante são derivadas das suas associações, nunca digitadas na participação. Status: PROPOSTO (D-20).

**RN-EVT-006 Vínculos formais.** Eventos e comunidades existem como registros e são ligados por referência, nunca por texto livre. Status: DECIDIDO na v0.1.

**RN-EVT-007 Empresas no evento.** Uma empresa se liga a uma edição como Patrocinadora, Expositora, Parceira ou Apoiadora, com cota opcional. Valores de patrocínio ficam no Canis com acesso restrito (DECIDIDO em 25/09/2026, Q-12). Proposta: visíveis só para Gestor e Admin. Status: PROPOSTO (D-18, D-20).

**RN-EVT-008 Registros arquivados em eventos.** Participações de pessoas arquivadas continuam na edição, com identificação visual de arquivado. Status: PROPOSTO.

## Comunidades (COM)

**RN-COM-001 Comunidade.** Grupo permanente de executivos, sem data de fim. Status: DECIDIDO em 25/09/2026 (D-21, Q-03).

**RN-COM-002 Associação.** Uma pessoa pode pertencer a várias comunidades, com papel e período de participação. Papéis propostos: Membro, Líder, Curador. Status: vínculo formal DECIDIDO na v0.1. Papéis PROPOSTOS.

## Prêmios (PRE)

**RN-PRE-001 Prêmios.** Um prêmio tem nome, categoria, ano e edição opcional. O premiado é uma pessoa ou uma empresa. Prêmios são centrais (Q-04) e entram na mesma release dos eventos. Status: PROPOSTO (D-22).

## Soluções (SOL)

**RN-SOL-001 Soluções da empresa.** Uma empresa pode ter várias soluções (produtos ou serviços) cadastradas, cada uma com nome, categoria e descrição. Campos finais a definir a partir do Sirius (Q-32). Status: PROPOSTO (D-53).

**RN-SOL-002 Catálogo.** O catálogo lista todas as soluções de empresas ativas, com busca por nome e filtros por categoria e empresa. Status: PROPOSTO (D-53).

## Avisos de alteração (NTF)

**RN-NTF-001 Opcional.** Avisos por e-mail de alterações são desligados por padrão. Cada usuário ativa se quiser. Status: PROPOSTO (D-52).

**RN-NTF-002 Seguir registros.** O usuário segue pessoas, empresas, edições ou comunidades específicas e recebe aviso quando algo muda nelas. Status: PROPOSTO (D-52).

**RN-NTF-003 Frequência.** Cada usuário escolhe receber na hora ou em resumo diário. Padrão: resumo diário. Status: PROPOSTO (D-52).

**RN-NTF-004 Conteúdo.** O aviso mostra registro, campo, valor anterior, valor novo, quem alterou e quando, com link para o registro. Campos restritos só aparecem para quem pode vê-los. Status: PROPOSTO (D-52).

**RN-NTF-005 Sem eco.** Alterações feitas pelo próprio usuário não geram aviso para ele. Importações geram um aviso resumido por importação, não um por registro. Status: PROPOSTO (D-52).

## Notas (NOT)

**RN-NOT-001 Linha do tempo de notas.** Pessoa, empresa, edição e comunidade têm notas com autor e data, da mais recente para a mais antiga. O autor pode editar a própria nota por 15 minutos. Apenas Administradores excluem notas. Notas não alteram "Verificado em". Status: PROPOSTO (D-23). Substitui o campo único de observações da v0.1.

**RN-NOT-002 Resumo.** Pessoa e empresa têm também um campo curto de resumo fixo, para o contexto que deve estar sempre visível. Status: PROPOSTO (D-23).

## Formatos (FMT)

**RN-FMT-001 País.** Código ISO 3166-1 alfa-2, exibido pelo nome em português. Status: PROPOSTO (D-24).

**RN-FMT-002 Endereço.** Estruturado em logradouro, número, complemento, bairro, cidade, UF ou estado, CEP ou código postal. Para o Brasil, CEP com 8 dígitos e preenchimento automático opcional, e UF pela sigla ou pelo nome completo do estado, por exemplo PR ou Paraná; valor que não é nenhum dos dois gera aviso. Status: PROPOSTO (D-24); UF pela sigla ou pelo nome DECIDIDO em 20/10/2026 pelo dono do produto.

**RN-FMT-003 Telefone.** Formato internacional E.164, com seletor de país (Brasil por padrão) e tipo (comercial ou celular). Status: PROPOSTO (D-24).

**RN-FMT-004 LinkedIn.** Pessoa: endereço com `linkedin.com/in/`. Empresa: endereço com `linkedin.com/company/`. O sistema normaliza para https, remove parâmetros de rastreio e a barra final. Status: PROPOSTO (D-24).

**RN-FMT-005 Site e domínios.** O site é normalizado e seu domínio entra automaticamente nos domínios da empresa. Domínios extras podem ser adicionados manualmente. Status: PROPOSTO (D-24, D-28).

**RN-FMT-006 Idioma.** Código ISO 639-1, escolhido de uma lista curta configurável. Status: PROPOSTO (D-24).
