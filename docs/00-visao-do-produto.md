# 00. Visão do produto

## O que é o Canis
Canis é a nova geração do Sirius, o banco de dados operacional de uma empresa organizadora de eventos. Ele mantém a finalidade do Sirius e redefine arquitetura, regras de negócio, modelo de dados e experiência de uso.

O Canis gerencia empresas, pessoas, vínculos entre elas, soluções das empresas, eventos, comunidades, patrocínios e prêmios, com foco em qualidade de dados e rastreabilidade de relacionamentos. O Sirius é referência de contexto, não modelo a copiar.

## Contexto de negócio
- A empresa organiza eventos corporativos recorrentes e se relaciona com empresas como patrocinadoras, expositoras, parceiras e participantes.
- A equipe precisa saber quem é quem em cada empresa, quem participou de quais eventos e em qual papel, quais empresas patrocinaram quais edições e quão confiáveis e atuais são esses dados.
- Na v1, todo o conteúdo é tratado como dado de relacionamento (leads e contatos) organizado em Empresas, Pessoas, Eventos e Comunidades.

## Canis e o EVE
Contexto dado pelo dono do produto em 04/12/2026. Em dúvida sobre o papel de cada sistema, vale esta seção.

| | Canis | Novo EVE |
|---|---|---|
| O que é | Substituto do Sirius, focado nele | Ferramenta nova, separada do Canis, em construção por outra equipe. Diretório escalável de eventos, agenda e empresas |
| Estrutura | Um só espaço de dados, com campos e regras fixos, definidos nesta especificação | Vários espaços de dados ("containers"), cada um com campos personalizáveis |
| Quem usa | Só a equipe interna (D-04) | Uso interno e externo |
| Peso | Completo para o cadastro do Sirius: qualidade, histórico, revisão e migração | Mais leve e configurável |
| Papel entre os sistemas | Uma das ferramentas que alimentam o EVE | Junta funções úteis do Sirius e do EVE antigo e integra as ferramentas (Sirius, hoje; Serpente; EVE antigo) |

- **EVE antigo:** o sistema de inscrição em eventos, ativo e integrado ao Sirius (14, achado 1). O novo EVE é outra ferramenta.
- **O Canis não é cópia do EVE** nem concorre com ele. O Canis não terá containers, campos personalizáveis nem acesso externo.
- **Integração (R3, D-03):** o Canis oferece uma API própria, documentada e estável (empresas, pessoas, vínculos, relacionamentos e participações), e o EVE a consome, como fará com as outras ferramentas. Se o EVE tiver um formato padrão para as ferramentas que integra, o Canis o segue. O formato e os dados trocados se definem com a equipe do EVE (Q-14, L-01).
- **Tecnologia:** o novo EVE usa Vue.js, Vuetify, Tailwind CSS e Nginx (visto no ambiente de testes em 03/12/2026). Isso não define a tecnologia do Canis: a integração é por API, e a stack do Canis segue D-45, com o visual do Grin (D-59). Só muda se a TI exigir outra (Q-53).

## Objetivos
1. Unificar dados de empresas e pessoas em um cadastro coeso, com uma única fonte de verdade por tipo de dado.
2. Garantir qualidade: campos obrigatórios claros, validação antes de salvar, detecção de duplicados e sinalização de dados desatualizados.
3. Preservar histórico: vínculos anteriores, participações passadas, dados financeiros anuais e trilha de auditoria.
4. Acelerar a operação diária com busca, filtros, visualizações e ações rápidas em tabela.
5. Cumprir a LGPD por padrão (ver [07-lgpd-e-governanca.md](07-lgpd-e-governanca.md)).

## Fora de escopo
- Não substitui RH, ERP ou CRM completo.
- Não gerencia vendas de ingressos, credenciamento ou check-in de eventos. Esses dados podem ser importados no futuro (Q-14).
- Não possui fluxo de qualificação de leads nem pontuação de leads.
- Não guarda dados sensíveis (por exemplo, saúde, restrições alimentares, necessidades de acessibilidade de participantes). Ver RN-LGP-003.
- Não oferece acesso para pessoas externas (patrocinadores, participantes). Somente a equipe interna usa o sistema (D-04).
- Não envia campanhas nem convites por e-mail e não tem módulo de telemarketing. Essas funções existem no Sirius, mas não são usadas (25/09/2026). Avisos internos de alteração estão no escopo (D-52).

## Usuários
Somente a equipe interna acessa o Canis. Cerca de 10 pessoas usam o Sirius com frequência, e até 100 pessoas da empresa podem ter acesso. No Sirius todos têm o mesmo acesso. No Canis, cada usuário recebe um papel por módulo (D-06, [06-acesso-e-permissoes.md](06-acesso-e-permissoes.md)).

| Perfil | O que faz no dia a dia |
|---|---|
| Administrador | Gerencia usuários, papéis, listas controladas, domínios bloqueados, configurações e exclusões permanentes |
| Gestor | Supervisiona a qualidade de um módulo: restaura arquivados, importa, aprova exceções de validação, trata a fila de revisão |
| Editor | Cadastra e atualiza pessoas, empresas, vínculos, participações e notas |
| Leitor | Consulta registros sem alterar nada |

Perfis operacionais típicos (a validar com a equipe, Q-18): equipe comercial e de patrocínio, equipe de produção de eventos, equipe de comunidades e conteúdo, liderança.

## Plataforma
**DECIDIDO (D-01):** aplicação web, acessada pelo navegador, com foco em desktop e uso completo em tablet. Aplicativo instalável (PWA) e aplicativo desktop ficam fora de escopo por enquanto.

## Volume e escala
- **Fato (25/09/2026):** o Sirius já tem mais de 20.000 empresas e um número bem maior de pessoas.
- Número exato de pessoas, usuários simultâneos e crescimento anual: ABERTO (Q-01).
- O sistema é dimensionado para 5 vezes o volume medido na migração. Referência provisória: 100.000 empresas e 1.000.000 de pessoas (NFR-01, [09-arquitetura-tecnica.md](09-arquitetura-tecnica.md)).
- Consequências de escala para produto: toda lista é paginada no servidor, exportações grandes rodam em segundo plano, a detecção de duplicados usa índices, e a migração precisa de etapas de limpeza planejadas.

## Releases
**PROPOSTO (D-03, revisado em 25/09/2026).** Regra: tudo que tem dados no Sirius entra no R1, para a migração ter onde gravar.

| Release | Nome | Conteúdo |
|---|---|---|
| R1 | Base completa | Pessoas, Empresas, vínculos com histórico, soluções, comunidades, séries e edições de eventos, participações, empresas no evento e patrocínio, prêmios (se houver no Sirius), substituto das integrações com Portal e Serpente, validações, duplicidade exata, saúde do registro, fila de revisão, arquivo e restauração, papéis e permissões, busca e filtros, visualizações pré-definidas, exportação CSV e XLSX, auditoria, notas, tema claro e escuro, português, inglês e espanhol, migração do Sirius |
| R2 | Produtividade | Assistente de importação, mescla de duplicados, visualizações salvas pessoais, exportação PDF, avisos de alteração por e-mail, direitos do titular completos |
| R3 | Inteligência | Painel com gráficos, integrações novas com plataformas de eventos, relatórios avançados |

## Indicadores de sucesso
**PROPOSTO.** Medidos mensalmente a partir do R1.
- Percentual de registros com saúde Crítica (meta: queda contínua após a migração).
- Percentual de pessoas com vínculo atual e e-mail corporativo válido.
- Duplicados detectados e resolvidos por mês.
- Tempo médio para cadastrar uma pessoa com empresa nova (meta: menos de 90 segundos).
- Usuários ativos semanais sobre usuários com acesso.
