# Canis

Resumo da especificação do Canis em 22/10/2026, escrito para o dono do produto. Os detalhes técnicos estão nos documentos da pasta `docs`; se algo aqui divergir deles, valem os documentos.

- **Decidido:** aprovado pelo dono do produto, ou decidido por delegação dele.
- **Proposto:** recomendação técnica que ainda espera a aprovação dele.
- **Lacuna:** necessidade que aparece nos chamados do Sirius e ainda não tem regra.

Este texto substitui a especificação original, de setembro de 2026, escrita antes da análise dos 175 chamados de melhoria do Sirius. O que mudou desde então, e por quê, está na seção 15.

## 1. Resumo
- O Canis é a nova geração do Sirius, o banco de dados operacional de uma organizadora de eventos para executivos. Mantém a finalidade do Sirius e redefine arquitetura, regras de negócio, modelo de dados e experiência de uso. O Sirius é referência de contexto, não modelo a copiar.
- Gerencia empresas, pessoas, vínculos entre elas, soluções das empresas, eventos, comunidades, patrocínios e prêmios, com foco em qualidade de dados e histórico de relacionamento.
- O **Canis** é o sistema da equipe, com banco de dados, login, papéis e auditoria. A ferramenta de limpeza de planilhas, antes Canis Lite, virou o Laika, projeto à parte.
- O primeiro passo é a versão de demonstração, o MVP (decidido): mostra o Canis à empresa e à TI, com código revisável, papéis funcionando e só dados fictícios. Ela também serve para limpar dados: importar no modelo de colunas, corrigir e exportar com as edições.
- A especificação foi cruzada com os 175 chamados de melhoria da equipe de Leads: 77 já previstos, 46 parciais, 37 lacunas, 10 fora do escopo e 5 que não se aplicam.

## 2. Objetivo, escopo e usuários
**Objetivos:**
1. Uma fonte de verdade por tipo de dado.
2. Qualidade: validação antes de salvar, duplicados detectados e dado desatualizado sinalizado.
3. Histórico preservado: vínculos anteriores, participações, dados financeiros anuais e auditoria.
4. Operação rápida: busca, filtros, visualizações e ações em tabela.
5. LGPD por padrão.

**Fora do escopo:** RH, ERP ou CRM completo; venda de ingressos e credenciamento; pontuação de leads; dados sensíveis; acesso de pessoas externas; envio de campanhas e telemarketing (existem no Sirius, mas não são usados).

**Usuários:** só a equipe interna. Cerca de 10 pessoas usam o Sirius com frequência, e até 100 podem ter acesso. Cada pessoa tem um papel por área do sistema (Leitor, Editor ou Gestor), e há o Administrador geral (decidido).

**Plataforma:** aplicação web, para computador e tablet (decidido).

**Volume:** o Sirius tem mais de 20.000 empresas e muito mais pessoas. O Canis é dimensionado para 5 vezes o volume da migração, com referência de 100.000 empresas e 1.000.000 de pessoas.

**Entregas** (proposto, ajustado depois da decisão sobre a demonstração):
- **Demonstração (MVP):** dados fictícios, com importação e mescla manual.
- **Entrega 1:** base completa, integrações, migração do Sirius e virada.
- **Entrega 2:** produtividade, como visualizações pessoais, PDF e avisos de alteração.
- **Entrega 3:** painel, integrações novas e relatórios avançados.

## 3. Empresa
| Campo | Regra atual | Chamados e pendências |
|---|---|---|
| Nome comercial e razão social | Nome comercial nas listas; a busca procura os dois | Padrões de escrita da razão social ainda em aberto |
| País | Guardado pelo código do país e mostrado pelo nome | |
| Identificação | Tipo e valor. Um registro por CNPJ, inclusive filiais, sem aviso de mesma raiz (decidido). CNPJ com 14 caracteres, com letras a partir de 31/07/2026, e dígito verificador conferido. Não é obrigatória: empresa sem CNPJ é salva com advertência (decidido). "Não disponível" só fora do Brasil, com motivo. Uma empresa por país, tipo e valor. Empresa do Brasil sem tipo de identificação é tratada como CNPJ (decidido) | O Sirius já consulta o CNPJ automaticamente, provavelmente pelo serviço CNPJá. O Canis também vai consultar por API, com bases como o CNPJá, para preencher o nome e, se possível, a categoria; a especificação vem depois. Em aberto: quem contrata e administra o serviço |
| Categoria | Opcional, uma por empresa, da lista de 25 valores: os 24 da especificação original e Governo. Quando nenhuma serve, o usuário cria uma categoria nova (decidido) | Uma classificação maior (natureza, esfera, segmento, setor) é lacuna |
| Tipo de relacionamento | Um ou mais por empresa, escolhidos à mão: Evento, Patrocinador, Fornecedor e Parceiro, os mesmos valores do novo EVE (decidido). Obrigatório: empresa sem relacionamento é erro (decidido). As relações com eventos também aparecem como selos automáticos, como "Patrocinador 2025" (proposto) | A equipe pediu nos chamados para limpar a lista do Sirius (saem, por exemplo, Pesquisa e Portal) e para ligar o relacionamento da empresa ao das pessoas dela, com erro sinalizado pelo sistema |
| Site e domínios de e-mail | O domínio do site entra nos domínios da empresa | |
| Descrição e resumo interno | Opcionais; notas históricas na linha do tempo (proposto) | |
| Porte | Faixa e ano informados à mão; "Contatos no Canis" é calculado e aparece separado (proposto) | O número exato de funcionários por CNPJ é lacuna |
| Dados financeiros | Um valor por ano e métrica, com moeda do país, fonte e confiança; nada é sobrescrito. Métricas: faturamento e investimento em TI e, do Sirius, receita líquida, valores empenhado, orçado e licitado, OPEX, CAPEX e os valores da pesquisa de faturamento e investimento em TI, como métricas próprias (decidido em 21 e 22/10/2026) | Os chamados trazem a moeda e as regras do histórico do Sirius; "não divulga" vira campo da empresa, e a porcentagem é calculada pelo Canis; a aba mantém o gráfico de evolução (decidido em 22/10/2026). Em aberto: estimativa automática de valores por API ou integração, prevista aos poucos |
| Endereço, telefone e LinkedIn | Endereço em campos separados, CEP com 8 dígitos no Brasil e estado pela sigla ou pelo nome completo, como PR ou Paraná (decidido); telefone no formato internacional, com código do país; LinkedIn com `/company/` | Estados e cidades por país são lacuna |
| Soluções | Várias por empresa, com nome, categoria e descrição; catálogo com busca (proposto) | No Sirius, as soluções são cadastradas por empresa, e faltam levantar os campos. Interesses e abrangência são lacuna |
| Verificado em | Data da última confirmação feita por uma pessoa | A equipe pediu um botão para confirmar o registro sem alterar nada |

Obrigatórios da empresa: nome comercial, razão social, país e relacionamento (decidido). A identificação é opcional: empresa sem CNPJ é salva com advertência (decidido em 21/10/2026). Empresa sem razão social ou sem relacionamento é erro, também no Lite.

Também em aberto: grupo empresarial, matriz e filial; rankings; responsável comercial e Salesforce; e cobertura do público-alvo, como "empresa sem CIO".

## 4. Pessoa e vínculo
- **Obrigatórios:** nome, sobrenome, e-mail e afiliação, mais o cargo quando há empresa (decidido). Pessoa sem nome é erro.
- **Nome:** nome e sobrenome em campos separados, cada um com pelo menos 2 letras, sem números.
- **E-mail:** um e-mail atual, único, inclusive contra os e-mails antigos de outras pessoas. Ao trocar, o anterior vai para o histórico.
- **E-mails pessoais:** domínios como Gmail e Hotmail são bloqueados, com exceção autorizada para a empresa ou para o registro por um Gestor. E-mail de função, de um setor e não de uma pessoa, gera aviso. E-mail de domínio diferente do da empresa também gera aviso.
- **Gênero:** opcional, com "Prefiro não informar", para saudação e diversidade (proposto). Aviso quando o gênero contraria o primeiro nome, pelos nomes do Censo 2010 (decidido).
- **Contato:** idioma, alcance nacional ou internacional, telefone comercial e celular opcionais e LinkedIn com `/in/`.
- **Afiliação:** o usuário escolhe "Empresa" ou "Sem empresa"; "Pendente" só vem do sistema.
- **Relacionamento:** um ou mais, da mesma lista da empresa. Cada um precisa existir na empresa da pessoa: empresa só de Evento não tem pessoa Patrocinador; empresa de Evento e Patrocinador tem pessoas de um, de outro ou dos dois. Empresa sem relacionamento conta como vazia. É erro, por ser inconsistência: no Canis, impede salvar (decidido).
- **Vínculo:**
  - um vínculo atual por pessoa, com histórico preservado;
  - cargo em texto obrigatório no vínculo;
  - tipo de cargo e nível opcionais, e repetição na mesma empresa só gera aviso. Nível é hierarquia: 1 C-level, 2 Diretoria, 3 Gerência.
- **Funcionários são pessoas:** a empresa não cria funcionários próprios. A empresa nova pode ser criada sem sair do cadastro da pessoa.
- **Não contatar:** marcado a pedido do titular, com data, origem e motivo.

**O que veio dos chamados:**
- No Sirius, os dados da empresa são copiados para a pessoa e depois divergem. O Canis guarda cada dado num lugar só e mostra as colunas da empresa nas listas de pessoas.
- O grau de importância do Sirius tem vários valores, com nível de 1 a 5 e variantes PAT, do lado patrocinador.
- O cadastro do Sirius tem CPF, RG e data de nascimento. O Canis não guarda esses dados.
- Ficam em aberto: nome de crachá e contatos de terceiros, como a secretária.

## 5. Eventos, comunidades e prêmios
- **Eventos:**
  - cada evento é uma série com edições, que têm data, local, formato e status;
  - a participação liga pessoa e edição, com papel e status de presença, e grava a empresa e o cargo da data do evento;
  - executivo patrocinador numa edição em que a empresa não patrocina gera aviso.
- **Empresas no evento:** patrocinadora, expositora, parceira ou apoiadora, com cota. Valores de patrocínio ficam no Canis, com acesso restrito (decidido).
- **Comunidades:** grupo permanente de executivos (decidido), com papel e período por pessoa. Comunidades formadas por critério são lacuna.
- **Prêmios:** nome, categoria, ano e edição opcional; o premiado é pessoa ou empresa. O programa Fraterno é lacuna.
- **Ligações formais:** eventos e comunidades se ligam por registro, nunca por texto livre.
- **O que veio dos chamados:** o EVE é o sistema de inscrição em uso e envia participações ao Sirius com regras próprias. A integração com ele é lacuna.
- **Canis e o novo EVE:** são ferramentas diferentes. O Canis substitui o Sirius: é interno, tem um só espaço de dados e campos fixos. O novo EVE é um diretório de eventos, agenda e empresas, mais leve, com vários espaços e campos personalizáveis, para uso interno e externo, e integra as outras ferramentas. Na entrega 3, o EVE lê os dados do Canis por uma API do Canis. A tecnologia do EVE (Vue) não muda a do Canis.

## 6. Qualidade e atualidade dos dados
- **Detecção de problemas:** as regras ficam num arquivo só. No Canis, o que é crítico impede salvar e importar; o resto é aviso.
- **Duplicados:**
  - e-mail e identificação repetidos impedem salvar;
  - nomes de empresa semelhantes, mesmo nome na mesma empresa, mesmo LinkedIn, mesmo site e mesmo celular geram aviso;
  - "Não é duplicado" fica gravado para o par;
  - a mescla é sempre manual e já entra na demonstração.
- **Dado desatualizado** (decidido): conta a última verificação feita por uma pessoa, não a última alteração. Atenção a partir de 2 anos (730 dias); crítico acima de 4 anos (1.461 dias). Importação e migração não contam como verificação.
- **Saúde do registro** (proposto): três níveis (Crítico, Atenção, Informativo), com cor, ícone e texto juntos, e fila de revisão. Empresa sem pessoas é só Informativo.

## 7. Status, arquivo e exclusão
- **Status:** Ativo, Inativo e Arquivado. Inativar e arquivar exigem um motivo da lista. As listas mostram só ativos por padrão, e os arquivados ficam só na área Arquivo.
- **Arquivo:** área compacta e discreta, fora da navegação principal. Arquivar tem Desfazer; depois, quem restaura é o Gestor. Arquivar um registro não arquiva os registros ligados a ele.
- **Exclusão permanente:** só o Administrador. A pessoa é anonimizada nas participações e o e-mail entra na lista de supressão. A empresa só pode ser excluída sem vínculos nem participações.
- **O que veio dos chamados:** a operação quer inativação em cascata, que é lacuna. As situações usadas no Sirius, como Falecido e Aposentado, alimentam a lista de motivos.

## 8. Acesso, papéis e auditoria
- **Usuário e pessoa:** são cadastros separados. Os contatos não têm login no Canis (decidido).
- **Entrada:** só por convite, com chave de acesso (passkey) como forma principal e senha com segundo fator como alternativa (decidido).
- **Papéis:** papel por área do sistema, conferido no servidor em toda operação. Valores de patrocínio são campo restrito.
- **Auditoria:** registro de cada alteração, campo a campo, que só recebe inclusões, desde o primeiro dia (decidido).
- **O que veio dos chamados:** o Sirius tem permissões por usuário e por função, e a migração precisa mapear essas permissões. Os contatos têm usuário no Portal, e o substituto dessa integração é lacuna.

## 9. Importação e exportação
- **Formatos** (decidido): importar e exportar em CSV e XLSX na demonstração; PDF na entrega 2; Markdown fica fora.
- **Importação** (decidido):
  - modelo de colunas com instruções e simulação obrigatória;
  - o assistente do Gestor grava em lotes, com arquivo de erros;
  - a carga completa é só do Administrador e grava tudo ou nada;
  - problemas nas células entram sinalizados;
  - duplicados exatos continuam bloqueados.
- **Colunas:** descritas no documento de importação e exportação.
- **Exportação** (proposto): visualização atual ou tabela completa, respeitando permissões, campos restritos e auditoria; acima de 10.000 linhas, roda em segundo plano.
- **O que veio dos chamados:**
  - a equipe pediu a importação como prioridade imediata, e ela entrou na demonstração;
  - a exportação do Sirius não batia com a tela: 1.234 linhas na tela e 9.159 no arquivo. No Canis, a exportação sai igual ao resultado da tela.

## 10. Busca, filtros e visualizações
- **Filtros:** ficam no topo da tabela, como etiquetas removíveis, com "Limpar tudo", operadores por tipo de campo e "está vazio" e "não está vazio" para todo campo.
- **Busca:** sem diferenciar acentos, com contagem de resultados.
- **Busca avançada na demonstração** (decidido):
  - grupos E e OU;
  - condições sobre registros ligados, por exemplo achar empresas pelas pessoas delas;
  - contagem agrupada e visualizações salvas.
- **Sem consulta livre em SQL:** passaria por cima dos papéis, dos campos restritos e da auditoria.
- **O que veio dos chamados:**
  - 94 dos 175 chamados tratam de busca, filtros, relatórios ou exportação;
  - o gerador de relatórios do Sirius foi desativado por não funcionar;
  - a pesquisa atual já filtra vazios e oculta colunas, e esse é o mínimo a igualar.

## 11. Interface e acessibilidade
- **Base:** o protótipo do Claude Design (pasta `design`) dá telas, fluxos, funcionalidades, textos e visual (decidido). Melhorias sobre ele só com aprovação do dono do produto.
- **Visual** (decidido): cores da marca da organizadora, tema claro e escuro desde a entrega 1 e acessibilidade no padrão internacional (WCAG 2.2, nível AA). O verde da marca nunca é usado como texto sobre branco.
- **Idiomas** (decidido): português, inglês e espanhol no lançamento.
- **Mensagens:** dizem o que aconteceu, por quê e o que fazer, sem detalhe técnico. Ações que podem ser desfeitas têm Desfazer; confirmação só para as que não têm volta.
- **Formulários:** campos obrigatórios visíveis antes de salvar, largura dos campos conforme o conteúdo e criação de empresa num painel lateral.
- **Telas:** computador a partir de 1280 px de largura e tablet a partir de 768 px, nas 2 últimas versões dos navegadores principais.
- **O que veio dos chamados:** o Sirius mostra erros técnicos de banco de dados e de programação na tela.

## 12. LGPD e dados
- **Base legal:** legítimo interesse, com teste de balanceamento, a validar com o jurídico.
- **Minimização:** sem dados sensíveis, sem CPF e sem RG.
- **Direitos do titular:** Não contatar, lista de supressão e registro de solicitações.
- **Retenção:** pessoa sem verificação e sem participação há 5 anos vira candidata a eliminação. A equipe usa 2 anos, e a diferença precisa ir ao jurídico.
- **Dados reais:** nenhum dado real do Sirius vai para ferramentas de IA, em prompt ou em arquivo. Desenvolvimento e homologação usam dados anonimizados. Hospedagem preferencial no Brasil.
- **Incidentes:** roteiro para cumprir o prazo de 3 dias úteis da ANPD.

## 13. Arquitetura, construção e migração
- **Tecnologia** (decidido): Next.js, TypeScript estrito, banco PostgreSQL, Drizzle, Better Auth, shadcn/ui, TanStack Table e Query, Zod.
- **Arquitetura** (decidido): um sistema único dividido por área, com as regras e as permissões conferidas no servidor. Listas, colunas e validações vêm do arquivo de regras compartilhadas, sem cópia.
- **Testes** (decidido): de cada função, de integração com banco PostgreSQL real e de ponta a ponta, com acessibilidade e desempenho no volume de projeto.
- **Ambientes** (decidido): local, pré-visualização, homologação e produção. Mudanças na estrutura do banco só avançam, nunca voltam.
- **Desempenho:**
  - lista em menos de 1 s, registro em menos de 0,5 s e salvar em menos de 1 s;
  - 10.000 linhas importadas em menos de 2 minutos;
  - disponibilidade de 99,5% em dias úteis.
- **Desenvolvimento com IA** (decidido): construção em partes completas, uma por vez, com instruções curtas para o Claude Code (`CLAUDE.md`), revisão humana nas áreas sensíveis e teste de invasão antes do lançamento.
- **Migração do Sirius** (proposto): dois ensaios, conferência dos números e Sirius só para leitura por 60 a 90 dias. Fica no caminho da entrega 1, não na demonstração. Os chamados trazem os insumos, como os marcadores de vazio usados no Sirius, por exemplo ".", "X" e "NI".

## 14. Laika (antes Canis Lite)
- O Canis Lite, a ferramenta que limpa planilhas no layout do Canis, virou o **Laika**, um projeto à parte desde 29/10/2026, com repositório e documentação próprios. Usa as mesmas colunas e listas do Canis, numa cópia própria das regras.

## 15. O que mudou desde a especificação original e por quê
| Na especificação original | Hoje | Por quê |
|---|---|---|
| Arquivo único, com seções repetidas e dois idiomas | Documentos por tema na pasta `docs`, com cada regra num lugar só | Arquivos menores são mais fáceis de manter e de usar com IA |
| Obrigatórios de pessoa e de empresa em versões diferentes | Um conjunto só; razão social obrigatória; descrição, categoria e identificação opcionais, a identificação com advertência (decidido) | As versões se contradiziam, texto obrigatório acaba preenchido com conteúdo vazio, e nem toda empresa cabe numa categoria da lista |
| Nome de uma palavra proibido | Nome e sobrenome separados, cada um com 2 letras ou mais | Regra testável e igual em todas as telas |
| Gênero obrigatório | Opcional, com "Prefiro não informar" | Finalidade definida (saudação e diversidade) e menos dados pessoais, como pede a LGPD |
| Login para toda pessoa, com senha padrão por idioma | Usuário separado de pessoa; só a equipe entra, por convite e chave de acesso | Senha padrão é falha de segurança, e contatos não usam o Canis |
| Gmail, Outlook e Hotmail proibidos, só por exemplos | Lista mantida de domínios pessoais, com exceção autorizada | Exemplos não formam uma regra, e há empresas que usam domínio gratuito |
| Tipo e importância sem repetição | Repetição na mesma empresa gera só aviso | Uma empresa pode ter dois CIOs ou duas diretorias; no Sirius o grau tem vários valores |
| Desatualizado pela última atualização | Pela última verificação feita por uma pessoa | Qualquer edição renovava a data; a equipe pediu para confirmar sem alterar |
| Vermelho para "sem vínculo" e para "mais de 4 anos" | Indicador de saúde com três níveis; empresa sem pessoas é Informativo | A mesma cor para problemas de gravidade diferente esconde o que é urgente |
| Relacionamento da empresa com vários valores | Um ou mais por empresa: Evento, Patrocinador, Fornecedor e Parceiro, mais selos automáticos dos eventos | A lista do Sirius estava obsoleta, e o novo EVE usa esses quatro valores, com mais de um por empresa |
| Aviso quando a relação da pessoa não bate com a empresa | Erro quando um relacionamento da pessoa não existe na empresa dela, mais os avisos de domínio do e-mail e de executivo patrocinador | A pessoa ganhou o campo de relacionamento, e a equipe pediu nos chamados que o sistema sinalize o erro |
| Número de funcionários derivado ou manual | Porte em faixa e ano, separado de "Contatos no Canis" | Misturava dado da empresa com contagem do cadastro; o número exato segue como lacuna |
| Faturamento e investimento sem moeda | Um valor por ano, com moeda, fonte e confiança | O Sirius tem erros de moeda e de percentual |
| Exportação em CSV, XLSX, PDF e Markdown | CSV e XLSX na demonstração, PDF na entrega 2, Markdown fora | Ninguém usava Markdown, e PDF não se lê de volta numa importação |
| Importação ignora duplicados sozinha | Simulação, arquivo de erros e duplicado exato bloqueado; mescla manual | Nada some sem alguém decidir |
| Perfis Administrador, Usuário padrão e Visualizador | Papel por área (Leitor, Editor, Gestor) mais Administrador | Patrocínio é restrito, e restaurar e excluir pedem controle; o Sirius já tem permissões por usuário |
| Auditoria opcional | Auditoria campo a campo, só com inclusões, desde o primeiro dia | LGPD e rastreio do que mudou |
| Eventos e comunidades sem campos | Séries, edições, participação com papel e empresa na data, comunidades permanentes, prêmios | Os dados existem no Sirius, e o EVE envia participações |
| Busca e filtros por campo, com vazio filtrável | Mantidos, mais busca avançada com E e OU, registros ligados e contagem agrupada | 94 chamados tratam de busca, filtros, relatórios e exportação, e o gerador de relatórios do Sirius foi desativado |
| LGPD, tecnologia, testes, ambientes e migração ausentes | Documentos próprios para LGPD, arquitetura e migração, com as decisões tomadas | Base para lançar com dados reais |
| Sem ferramenta de limpeza | Laika (antes Canis Lite), projeto à parte com as mesmas colunas e listas | O relatório do Sirius precisa ser limpo antes de qualquer importação |

## 16. Em aberto
- **Pergunta para o dono do produto:** as cotas de patrocínio usadas hoje.
- **Lacunas dos chamados:** 21 necessidades ainda sem regra, com 15 perguntas propostas que ainda não entraram na lista de perguntas. As mais importantes:
  - integração com o EVE e substituto do Portal;
  - empresa sem CIO;
  - lado patrocinador do grau de importância (variantes PAT);
  - classificação da empresa;
  - dados financeiros ampliados: decididos em 21 e 22/10/2026; falta só a estimativa automática, que vem depois;
  - contatos de terceiros;
  - inativação em cascata.
- **Onde está o resto:** a ordem para fechar as pendências e as inconsistências conhecidas estão no plano do MVP (`docs/16-plano-do-mvp.md`); as perguntas, em `docs/13-questoes-abertas.md`.
