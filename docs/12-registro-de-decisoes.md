# 12. Registro de decisões

Memória das decisões do Canis. Cada item traz o problema, as opções consideradas, a recomendação e o status. Os números D-01 a D-51 são os mesmos da análise de 24/09/2026, para manter a referência da conversa.

## Como registrar uma decisão
1. Mudar o status para **DECIDIDO em dd/mm/aaaa** e indicar a opção escolhida.
2. Anotar ajustes feitos na discussão.
3. Atualizar os arquivos listados em "Afeta" e remover a marca PROPOSTO das regras correspondentes.
4. Registrar no changelog do [README.md](README.md).

## Fatos registrados
| Data | Fato |
|---|---|
| 24/09/2026 | O Canis será construído com ferramentas de IA (Claude Design e Claude Code) |
| 24/09/2026 | A empresa não usa provedor de identidade corporativo para a equipe |
| 24/09/2026 | O Sirius é uma aplicação própria |
| 25/09/2026 | O Sirius tem mais de 20.000 empresas e um número bem maior de pessoas |
| 25/09/2026 | Existe uma captura da página inicial do Sirius para análise (Q-22) |
| 25/09/2026 | No Sirius todos os usuários têm o mesmo acesso, sem perfis |
| 25/09/2026 | Cerca de 10 pessoas usam o Sirius com frequência. Até 100 pessoas da empresa podem ter acesso |
| 25/09/2026 | Listas de convite, envio de e-mail, teleatendimento, Classificar e Consolidar existem no Sirius, mas não são usados |
| 25/09/2026 | O Sirius troca dados com o Portal e com o Serpente, sistema financeiro interno legado |
| 25/09/2026 | Eventos e participações estão no Sirius e possivelmente em outros sistemas legados |
| 25/09/2026 | Empresas têm soluções cadastradas no Sirius (Catálogo de Soluções) |
| 25/09/2026 | Não há restrição de hospedagem nem de orçamento |
| 25/09/2026 | Princípio: o Sirius é referência de contexto, não modelo a copiar |
| 09/10/2026 | O MVP será apresentado à empresa e principalmente ao departamento de TI, que poderá revisar o código e sugerir mudanças (D-54) |
| 13/10/2026 | A TI da empresa não é a equipe que mantém o Sirius e trabalha com stack web moderna, em JavaScript e TypeScript (Q-52) |
| 13/10/2026 | O dono do produto delegou ao Claude Code as decisões do Lote 1 (16 §9) que não dependem de informação dele, pedindo que sigam as recomendações registradas e as diretrizes do projeto. Ele revisa o resultado no uso e pede mudanças quando quiser |
| 14/10/2026 | A primeira construção (13/10/2026) partiu do texto de 15 e refez as telas, seguindo o `CLAUDE.md` de então, que tratava o protótipo só como referência visual. Foi descartada (D-57) |
| 13/10/2026 | O código e a documentação ficam, por enquanto, num repositório na conta do dono do produto. A pasta local do projeto passa a ser a fonte de verdade da documentação |
| 20/10/2026 | O dono do produto respondeu às pendências: relacionamento da pessoa é crítico, por ser inconsistência, e a empresa não pode ficar sem relacionamento (D-28); Categoria é opcional, com lista fixa e criação de novas pelo usuário (RN-EMP-006); aprovou os campos obrigatórios (D-09). Depois pediu estado pela sigla ou pelo nome (RN-FMT-002), erro vermelho para pessoa sem nome e empresa sem razão social, e o Canis com as cores do Lite (D-38). Deixou a critério do Claude as siglas dos documentos (ficam nos documentos técnicos), o tipo de identificação vazio (D-10) e as ações do Lite |
| 21/10/2026 | O dono do produto decidiu que empresa sem identificação (o CNPJ, no Brasil) não é erro: o Canis salva com advertência e o Lite só adverte (RN-EMP-001, D-09). Avisou que o Canis vai consultar o CNPJ por API, com bases como o CNPJá, para preencher o nome e, se possível, a categoria, com especificação depois (Q-36) |
| 21/10/2026 | O dono do produto aprovou as métricas financeiras do Sirius no Canis, ao lado de faturamento e investimento em TI: receita líquida, valores empenhado, orçado e licitado, OPEX e CAPEX (D-17). Pediu que as barras lateral e superior possam ser recolhidas, nos dois produtos (05 §2) |
| 22/10/2026 | O dono do produto definiu que os valores da pesquisa do Sirius (faturamento e investimento em TI) são métricas próprias, dentro da aba de dados financeiros, sem misturar com as demais (D-17) |
| 22/10/2026 | O dono do produto deixou a critério do Claude o "não divulga" e a porcentagem: o "não divulga" vira campo da empresa, e a porcentagem é calculada pelo Canis (D-17). Pediu para manter o gráfico de evolução na aba financeira e avisou que quer, aos poucos, uma API ou integração que estime valores de forma automática (Q-56) |

## Painel
Fundacionais (discutir primeiro): D-01, D-04, D-06, D-08, D-09, D-11, D-18, D-26, D-45, D-50.

| ID | Tema | Status |
|---|---|---|
| D-01 | Plataforma | DECIDIDO |
| D-02 | Estrutura da documentação | DECIDIDO em parte |
| D-03 | Releases | PROPOSTO (revisado) |
| D-04 | Usuário separado de Pessoa | DECIDIDO em 13/10/2026 |
| D-05 | Autenticação | DECIDIDO em 13/10/2026 |
| D-06 | Papéis e permissões | DECIDIDO em 13/10/2026 |
| D-07 | Aprovações | PROPOSTO |
| D-08 | Modelo de entidades | DECIDIDO em 13/10/2026 |
| D-09 | Campos obrigatórios | DECIDIDO |
| D-10 | Identificação da empresa e CNPJ | DECIDIDO |
| D-11 | Vínculos e afiliação | PROPOSTO |
| D-12 | E-mail corporativo e histórico | PROPOSTO |
| D-13 | Domínios de e-mail pessoal | PROPOSTO |
| D-14 | Duplicados e mescla | PROPOSTO |
| D-15 | Tipo e nível do cargo | PROPOSTO (revisado) |
| D-16 | Gênero ou forma de tratamento | PROPOSTO |
| D-17 | Dados financeiros e porte | PROPOSTO (revisado) |
| D-18 | Relacionamento e patrocínio | PROPOSTO |
| D-19 | Séries e edições de eventos | PROPOSTO |
| D-20 | Participação em eventos | PROPOSTO |
| D-21 | Comunidades | DECIDIDO |
| D-22 | Prêmios | PROPOSTO (revisado) |
| D-23 | Notas | PROPOSTO |
| D-24 | Formatos de dados de contato | PROPOSTO |
| D-25 | Status e ciclo de vida | PROPOSTO |
| D-26 | Dado desatualizado | DECIDIDO em 13/10/2026 |
| D-27 | Saúde do registro | PROPOSTO |
| D-28 | Regra de incompatibilidade pessoa e empresa | DECIDIDO |
| D-29 | Arquivo, exclusão e cascata | PROPOSTO |
| D-30 | Formatos de importação e exportação | DECIDIDO em 13/10/2026 |
| D-31 | Fluxo de importação | DECIDIDO em 13/10/2026 |
| D-32 | Regras de exportação | PROPOSTO |
| D-33 | Navegação | PROPOSTO |
| D-34 | Tabelas | PROPOSTO |
| D-35 | Filtros e busca | PROPOSTO |
| D-36 | Detalhe e formulários | PROPOSTO |
| D-37 | Mensagens, confirmação e desfazer | PROPOSTO |
| D-38 | Design system e acessibilidade | DECIDIDO em 13/10/2026 |
| D-39 | Idioma da interface | DECIDIDO |
| D-40 | Protótipo antes de construir | PROPOSTO |
| D-41 | Base legal e minimização | PROPOSTO |
| D-42 | Direitos do titular e supressão | PROPOSTO |
| D-43 | Retenção | PROPOSTO |
| D-44 | Auditoria e incidentes | DECIDIDO em 13/10/2026 |
| D-45 | Stack | DECIDIDO em 13/10/2026 |
| D-46 | Arquitetura e padrões de código | DECIDIDO em 13/10/2026 |
| D-47 | Testes | DECIDIDO em 13/10/2026 |
| D-48 | Ambientes e entrega | DECIDIDO em 13/10/2026 |
| D-49 | Requisitos não funcionais | DECIDIDO em 13/10/2026 |
| D-50 | Migração do Sirius | PROPOSTO |
| D-51 | Fluxo de desenvolvimento com IA | DECIDIDO em 13/10/2026 |
| D-52 | Avisos de alteração por e-mail | PROPOSTO |
| D-53 | Catálogo de soluções | PROPOSTO |
| D-54 | Escopo e finalidade do MVP | DECIDIDO |
| D-55 | Uso como ferramenta de limpeza | DECIDIDO |
| D-56 | Consultas livres e busca avançada | DECIDIDO |
| D-57 | Construção a partir do protótipo | DECIDIDO |
| D-58 | Canis Lite e regras compartilhadas | DECIDIDO |
| D-59 | Canis usa o Grin | DECIDIDO |

## Origem: problemas da v0.1
| Problema encontrado em `canis.md` v0.1 | Tratado em |
|---|---|
| Campos obrigatórios de pessoa em três versões diferentes | D-09 |
| Campos obrigatórios de empresa em duas versões diferentes | D-09 |
| Exportação com e sem Markdown | D-30 |
| Importação "no mesmo formato da exportação" incluindo PDF | D-30 |
| Status da empresa sem Arquivado em uma seção | D-25 |
| "Pertence a apenas uma empresa" e "um vínculo ativo por vez" | D-11 |
| Eventos centrais no v1 e "Should Have" no MVP | D-03 |
| Tema escuro obrigatório e "Should Have" | D-03, D-38 |
| Painel como aba e "Later" no MVP | D-03 |
| Restaurar por perfis autorizados ou só por administradores | D-06 |
| Auditoria opcional e permissões auditáveis | D-44 |
| Credenciais de login para toda pessoa, senha padrão por idioma | D-04, D-05 |
| Tipo e nível sem repetição, sem escopo definido | D-15 |
| "Relação da pessoa não coincide com a empresa" sem campo para comparar | D-28 |
| Dado desatualizado com três redações e base em "última atualização" | D-26 |
| Vermelho para "sem vínculo" e para "mais de 4 anos" | D-27 |
| Três estados de afiliação, apenas dois alcançáveis | D-11 |
| Número de funcionários "derivado ou manual" | D-17 |
| Domínios pessoais definidos só por exemplos | D-13 |
| Nome de uma palavra | D-09 |
| Ação rápida "copiar" sem definição | D-34 |
| Aprovação para "cargas sensíveis" sem definição | D-07 |
| "Gestores de empresa" sem perfil | D-06 |
| CPF citado apenas na seção em inglês | D-41 |
| Gênero obrigatório sem finalidade | D-16 |
| Eventos e Comunidades sem campos | D-19, D-20, D-21 |
| Patrocínio como atributo fixo da empresa | D-18 |
| Prêmios sem estrutura | D-22 |
| Dados financeiros sem moeda e fonte | D-17 |
| Endereço, telefone e país sem formato | D-24 |
| LGPD ausente | D-41 a D-44 |
| Stack, arquitetura, testes e ambientes ausentes | D-45 a D-48 |
| Requisitos não funcionais sem números | D-49 |
| Migração do Sirius ausente | D-50 |
| Seções duplicadas, dois idiomas, resto do nome Sirius v2, sem IDs | D-02 |

---

## A. Fundação do produto

### D-01 Plataforma · fundacional
- **Status:** DECIDIDO em 25/09/2026.
- **Opções:** A. Aplicação web. B. Aplicativo desktop (Electron ou Tauri). C. Web instalável (PWA).
- **Decisão:** A, somente web por enquanto. PWA e desktop podem ser reavaliados no futuro.
- **Afeta:** 00, 09.

### D-02 Estrutura da documentação, idioma e IDs
- **Status:** DECIDIDO em parte em 25/09/2026: documentação dividida em arquivos por tema, com estrutura definida na v0.2. Formato de IDs e critérios de aceite: PROPOSTO.
- **Opções:** A. Arquivo único revisado. B. Pasta com arquivos pequenos por tema. C. Ferramenta de documentos.
- **Recomendação:** B, com IDs (RN, RF, CA, D, Q, NFR), cada regra escrita uma vez, documentação em português e código em inglês, critérios Dado/Quando/Então. Arquivos pequenos são o que ferramentas de IA carregam melhor.
- **Afeta:** todos.

### D-03 Releases
- **Status:** PROPOSTO.
- **Opções:** A. Tudo no v1. B. Só o núcleo, eventos depois. C. Três releases.
- **Recomendação original:** C (R1 Base confiável, R2 Eventos, R3 Inteligência).
- **Revisão em 25/09/2026:** o Sirius tem eventos, participações, comunidades e soluções. Regra nova: tudo que tem dados no Sirius entra no R1, para a migração ter onde gravar.
  - **R1:** Pessoas, Empresas, Vínculos, Comunidades, Eventos e participações, Empresas no evento, Soluções, Prêmios (se houver dados no Sirius), substituto das integrações com Portal e Serpente, validações, saúde e revisão, arquivo, papéis, busca e filtros, exportação CSV e XLSX, auditoria, notas, temas, três idiomas, migração.
  - **R2:** assistente de importação, mescla de duplicados, visualizações pessoais, exportação PDF, avisos de alteração por e-mail, direitos do titular completos.
  - **R3:** painel, integrações novas, relatórios avançados.
- **Revisão em 09/10/2026 (D-54):** antes do R1 vem o MVP, um demonstrador sem dados reais. O assistente de importação sai do R2 e entra no MVP. Integrações e migração continuam no R1; as integrações, depois de entrevistas com os setores que as usam. Proposta para a migração: usar a carga completa da importação (16 §3).
- **Afeta:** 00, 04, 11, 16.

## B. Identidade e acesso

### D-04 Usuário separado de Pessoa · fundacional
- **Status:** DECIDIDO em 13/10/2026: opção A, entidades separadas, com Usuário podendo apontar para uma Pessoa. Resposta do dono do produto.
- **Opções:** A. Entidades separadas, Usuário pode apontar para uma Pessoa. B. Uma entidade com marca "tem login".
- **Recomendação:** A. Remove credenciais de contatos e a senha padrão por idioma.
- **Afeta:** 02, 06, 10.

### D-05 Autenticação
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: somente por convite, chave de acesso (opção B) como método principal e senha com segundo fator (opção A) como alternativa, com política de senha conforme NIST SP 800-63B rev. 4. A biblioteca de autenticação segue a decisão de D-45; o domínio de e-mail dos convites e da recuperação de acesso depende de Q-53.
- **Opções:** A. Senha com segundo fator obrigatório. B. Chave de acesso (passkey) com link por e-mail como alternativa. C. Serviço gerenciado (Clerk, Auth0, WorkOS). D. Adotar Google Workspace ou Microsoft 365 e usar SSO.
- **Recomendação:** somente por convite, B como principal e A como alternativa, com Better Auth. Política de senha conforme NIST SP 800-63B rev. 4. D fica possível no futuro.
- **Afeta:** 06, 09.

### D-06 Papéis e permissões · fundacional
- **Status:** DECIDIDO em 13/10/2026: opção B, papel por módulo mais Administrador global, com a matriz de 06 e permissão verificada no servidor em toda operação. Resposta do dono do produto.
- **Ponto de partida:** no Sirius todos têm o mesmo acesso. Papéis continuam necessários porque valores de patrocínio são restritos (Q-12) e porque restaurar e excluir precisam de controle. Na implantação, a maioria dos usuários pode receber Editor em todos os módulos.
- **Opções:** A. Papéis globais fixos. B. Papel por módulo (Leitor, Editor, Gestor) mais Administrador global. C. Editor de perfis personalizados.
- **Recomendação:** B, com a matriz de 06. Permissão verificada no servidor em toda operação.
- **Afeta:** 06, 09.

### D-07 Aprovações
- **Status:** PROPOSTO.
- **Opções:** A. Sem aprovações: papéis, simulação de importação e auditoria. B. Fila de aprovação para importações grandes e exclusões. C. Duas pessoas para excluir.
- **Recomendação:** A no R1.
- **Afeta:** 06, 08.

## C. Modelo de dados

### D-08 Modelo de entidades · fundacional
- **Status:** DECIDIDO em 13/10/2026: modelo de 02, com restrições no banco, UUID v7 e códigos legíveis. Resposta do dono do produto. Ficam fora desta decisão, e seguem abertos, o tipo de relacionamento múltiplo (L-04) e a taxonomia da empresa (L-05), do Lote 4.
- **Recomendação:** modelo de 02, com restrições no banco, UUID v7 e códigos legíveis (PES-000123).
- **Afeta:** 02, 09.

### D-09 Campos obrigatórios · fundacional
- **Status:** DECIDIDO em 20/10/2026: opção C, aprovada pelo dono do produto, sem a categoria, que ele definiu como opcional (RN-EMP-006), e com a razão social, que ele pediu como obrigatória no mesmo dia (RN-EMP-001). No Canis Lite, os obrigatórios vazios entram no aviso da exportação, com a contagem por campo (D-58). Em 21/10/2026, o dono do produto tirou a identificação dos obrigatórios: empresa sem ela é salva com advertência, nos dois produtos (RN-EMP-001).
- **Opções:** A. União de todas as versões da v0.1. B. Mínimo (nomes e e-mail). C. Conjunto de RN-PES-007 e RN-EMP-001.
- **Recomendação:** C. Descrição da empresa deixa de ser obrigatória. Gênero depende de D-16.
- **Afeta:** 02, 03, 04, 05.

### D-10 Identificação da empresa e CNPJ
- **Status:** DECIDIDO em 25/09/2026 para filiais: opção A, um registro por CNPJ. Sem aviso de mesma raiz. Demais itens (unicidade por país, tipo e valor, "Não disponível" só fora do Brasil): PROPOSTO.
- **Contexto:** a Receita emitiu o primeiro CNPJ com letras em 31/07/2026. Doze caracteres alfanuméricos e dois dígitos numéricos, verificador em módulo 11 com valor ASCII menos 48.
- **Opções para filiais:** A. Um registro por estabelecimento. B. Um registro por raiz. C. CNPJ completo com aviso de mesma raiz.
- **Recomendação original:** C. Substituída pela decisão A.
- **Tipo de identificação vazio:** empresa do Brasil, ou sem país, sem tipo de identificação tem a identificação tratada como CNPJ, como as regras compartilhadas já fazem. Decidido por delegação em 20/10/2026 (08 §4).
- **Empresa sem identificação:** permitida, com advertência e saúde Atenção, nos dois produtos. Decidido pelo dono do produto em 21/10/2026 (RN-EMP-001, D-09). A consulta automática do CNPJ por API, com bases como o CNPJá, vai ser especificada depois (Q-36).
- **Afeta:** 02, 03, 08, 10. Relacionado: Q-07.

### D-11 Vínculos e afiliação · fundacional
- **Status:** PROPOSTO.
- **Opções:** A. Três estados escolhidos pelo usuário. B. Usuário escolhe Empresa ou Sem empresa; Pendente só pelo sistema.
- **Recomendação:** B. Um vínculo atual por pessoa, histórico preservado, cargo no vínculo. Empresa arquivada mantém o vínculo com aviso.
- **Afeta:** 02, 03, 04, 05.

### D-12 E-mail corporativo e histórico
- **Status:** PROPOSTO.
- **Opções:** A. E-mail na pessoa, sobrescrito. B. E-mail no vínculo. C. E-mail atual na pessoa e histórico de e-mails.
- **Recomendação:** C. E-mails antigos continuam bloqueando duplicados em importações.
- **Afeta:** 02, 03.

### D-13 Domínios de e-mail pessoal
- **Status:** PROPOSTO.
- **Opções:** A. Bloqueio rígido por lista. B. Só aviso. C. Bloqueio com exceção por empresa e por registro (Gestor, com justificativa).
- **Recomendação:** C, com lista pública mantida de provedores gratuitos. Aviso para e-mails de função.
- **Afeta:** 03, 06, 09.

### D-14 Duplicados e mescla
- **Status:** PROPOSTO.
- **Opções:** A. Só bloqueios exatos. B. Bloqueios e avisos por semelhança. C. B mais ferramenta de mescla.
- **Recomendação:** B no R1 e mescla no R2.
- **Revisão em 13/10/2026 (D-55):** a mescla, sempre manual, sai do R2 e entra no MVP. O sistema só detecta e avisa.
- **Afeta:** 03, 04, 09, 10, 16.

### D-15 Tipo e nível do cargo
- **Status:** PROPOSTO.
- **Opções:** A. Remover a regra. B. Único por empresa. C. Aviso por empresa.
- **Recomendação:** C. Nível indica hierarquia (resposta de 25/09/2026): 1 C-level, 2 Diretoria, 3 Gerência, demais a definir (Q-08).
- **Afeta:** 02, 03.

### D-16 Gênero ou forma de tratamento
- **Status:** PROPOSTO. Finalidade informada em 25/09/2026: provavelmente saudação e diversidade (Q-02).
- **Opções:** A. Remover. B. Gênero opcional com "Prefiro não informar". C. Forma de tratamento opcional (Sr., Sra., neutro).
- **Recomendação:** B, com a saudação derivada do gênero e ajustável. Um campo atende as duas finalidades. Sempre opcional.
- **Afeta:** 02, 03, 07.

### D-17 Dados financeiros e porte
- **Status:** PROPOSTO.
- **Opções financeiras:** A. Duas tabelas. B. Uma tabela com métrica. C. Tabela genérica chave e valor.
- **Opções de porte:** A. Manual. B. Calculado. C. Porte manual (faixa e ano) e contatos no Canis calculado, separados.
- **Recomendação:** B e C. Moeda, fonte e confiança obrigatórias. Moeda padrão é a do país da empresa (resposta de 25/09/2026, Q-20). Sem conversão no R1.
- **Métricas:** faturamento e investimento em TI e, desde 21/10/2026, as do Sirius: receita líquida, valor empenhado, valor orçado, valor licitado, OPEX e CAPEX; desde 22/10/2026, também faturamento e investimento em TI da pesquisa do Sirius, como métricas próprias na aba de dados financeiros. Decidido pelo dono do produto. Em 22/10/2026, por delegação do dono do produto: "não divulga dados financeiros" vira campo da empresa, e a porcentagem de investimento em TI não é guardada, porque o Canis calcula (investimento em TI dividido pelo faturamento do mesmo ano). Os dois entram no layout de importação junto com os dados financeiros do Lite. No Lite, feito em 22/10/2026: tabela Dados financeiros e terceiro arquivo, com a leitura dos valores nas regras compartilhadas (08 §8). A aba mantém o gráfico de evolução de cada métrica, a pedido dele. Estimativa automática de valores: Q-56.
- **Afeta:** 02, 03.

### D-18 Relacionamento e patrocínio · fundacional
- **Status:** PROPOSTO.
- **Opções:** A. Rótulos fixos na empresa. B. Tudo derivado de eventos. C. Tipo de relacionamento manual mais selos derivados de eventos.
- **Recomendação:** C. Patrocínio é por edição e por ano. Valores de patrocínio ficam no Canis com acesso restrito (resposta de 25/09/2026, Q-12).
- **Afeta:** 02, 03. Relacionado: Q-12, Q-21.

### D-19 Séries e edições de eventos
- **Status:** PROPOSTO.
- **Opções:** A. Um evento por ocorrência. B. Série mais edição.
- **Recomendação:** B.
- **Afeta:** 02, 03, 04.

### D-20 Participação em eventos
- **Status:** PROPOSTO.
- **Opções:** A. Só referência atual à empresa. B. Gravar empresa e cargo na data do evento.
- **Recomendação:** B, com papéis e status de presença controlados e empresas no evento em relação própria.
- **Afeta:** 02, 03, 04.

### D-21 Comunidades
- **Status:** DECIDIDO em 25/09/2026: opção A. Comunidade é um grupo permanente de executivos, sem data de fim (Q-03).
- **Opções:** A. Catálogo com associação e papel. B. Comunidade com encontros recorrentes, reutilizando eventos. C. Etiquetas na pessoa.
- **Recomendação:** A, ou B se houver encontros recorrentes. C contraria a regra de vínculos formais.
- **Afeta:** 02, 03, 04.

### D-22 Prêmios
- **Status:** PROPOSTO (revisado). Prêmios são centrais (resposta de 25/09/2026, Q-04).
- **Opções:** A. Lista de texto na pessoa. B. Entidade prêmio com premiados (pessoa ou empresa) e edição opcional.
- **Recomendação:** B, na mesma release dos eventos. R1 se houver prêmios registrados no Sirius.
- **Afeta:** 02, 03.

### D-23 Notas
- **Status:** PROPOSTO.
- **Opções:** A. Campo único. B. Linha do tempo. C. Resumo curto mais linha do tempo.
- **Recomendação:** C.
- **Afeta:** 02, 03.

### D-24 Formatos de dados de contato
- **Status:** PROPOSTO.
- **Recomendação:** ISO 3166 para país, endereço estruturado, telefone E.164, LinkedIn validado e normalizado, domínio do site alimentando os domínios da empresa, idioma ISO 639-1.
- **UF do Brasil:** vale a sigla ou o nome completo do estado, por exemplo PR ou Paraná. Decidido pelo dono do produto em 20/10/2026 (RN-FMT-002).
- **Afeta:** 02, 03.

## D. Regras e ciclo de vida

### D-25 Status e ciclo de vida
- **Status:** PROPOSTO.
- **Recomendação:** definições, transições, motivo obrigatório e visibilidade de RN-STA-001 a RN-STA-004.
- **Afeta:** 03, 06.

### D-26 Dado desatualizado · fundacional
- **Status:** DECIDIDO em 13/10/2026: opção B, pela última verificação humana. Resposta do dono do produto.
- **Opções:** A. Pela última atualização. B. Pela última verificação humana. C. Por campo.
- **Recomendação:** B. Limites da v0.1 mantidos em dias (730 e 1.461). Migrados sem data confiável ficam "Nunca verificado".
- **Afeta:** 02, 03, 05, 10.

### D-27 Saúde do registro
- **Status:** PROPOSTO.
- **Opções:** A. Selo por problema. B. Indicador único com lista de problemas. C. Pontuação numérica.
- **Recomendação:** B, com três níveis, cor mais ícone mais texto e fila de revisão. Empresa sem pessoas é Informativo.
- **Afeta:** 03, 04, 05.

### D-28 Regra de incompatibilidade pessoa e empresa
- **Status:** DECIDIDO em 20/10/2026 para a opção D (RN-PES-012). B e C seguem PROPOSTO.
- **Opções:** A. Remover. B. Domínio do e-mail diferente dos domínios da empresa. C. Executivo patrocinador em edição onde a empresa não patrocina.
- **Recomendação:** B e C, como avisos.
- **Opção D, proposta pelo dono do produto em 18/10/2026:** cada relacionamento da pessoa precisa existir na empresa dela. Empresa só patrocinadora não tem empregado convidado; empresa patrocinadora e convidada tem empregados de um, de outro ou dos dois. Pede relacionamento na pessoa e vários por empresa. Em 20/10/2026, o dono do produto definiu que é erro crítico, por ser inconsistência, como o gênero errado, e que a empresa não pode ficar sem relacionamento (RN-EMP-007, Q-55); o chamado SIR-102 também pede erro. Por delegação: no Lite, o problema oferece "Tirar da pessoa" e "Acrescentar na empresa". A lista passa a ser Evento, Patrocinador, Fornecedor e Parceiro, os valores do novo EVE, com um ou mais por empresa e por pessoa (RN-EMP-007, Q-21).
- **Afeta:** 03.

### D-29 Arquivo, exclusão e cascata
- **Status:** PROPOSTO.
- **Opções:** A. Excluir em cascata. B. Bloquear quando houver vínculos. C. Anonimizar.
- **Recomendação:** C para pessoas, B para empresas. Arquivar não cascateia. Arquivados há mais de 12 meses destacados, sem exclusão automática.
- **Afeta:** 03, 04, 07.

## E. Importação e exportação

### D-30 Formatos de importação e exportação
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: importar CSV e XLSX; exportar CSV e XLSX no MVP, PDF no R2. Markdown fica fora: ninguém apontou uso concreto (Q-06), e o formato volta à mesa se alguém pedir.
- **Afeta:** 08.

### D-31 Fluxo de importação
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: a recomendação abaixo, com as duas entradas de 16 §3 (assistente para o Gestor do módulo, carga completa só para Administrador). A carga completa grava tudo ou nada; o assistente grava em lotes com arquivo de erros.
- **Opções para existentes:** A. Pular. B. Preencher vazios. C. Sobrescrever informados.
- **Recomendação:** o Gestor escolhe a cada importação, com A como padrão. Simulação obrigatória, segundo plano, arquivo de erros, supressão verificada. Limite ajustado para o volume: 50.000 linhas ou 20 MB.
- **Revisão em 09/10/2026 (D-54):** a importação entra no MVP. Proposta em 16 §3: o mesmo motor de validação com duas entradas, este assistente e uma carga completa de todas as entidades, só para Administrador.
- **Revisão em 13/10/2026 (D-55):** a importação segue um modelo de colunas com instruções; dentro do modelo, problemas nas células entram sinalizados em vez de rejeitados.
- **Afeta:** 08, 16.

### D-32 Regras de exportação
- **Status:** PROPOSTO.
- **Recomendação:** visualização atual ou tabela completa, permissões e campos restritos respeitados, Não contatar fora por padrão, auditoria, segundo plano acima de 10.000 linhas, CSV acima do limite do XLSX.
- **Revisão em 13/10/2026 (D-55):** a exportação traz as edições feitas no Canis. Proposta para a limpeza: o ID do Sirius, a situação de cada linha e a lista de mesclas (16 §13).
- **Afeta:** 08, 16.

## F. UX e UI

### D-33 Navegação
- **Status:** PROPOSTO.
- **Opções:** A. Abas no topo. B. Barra lateral.
- **Recomendação:** B, com Revisão, Arquivo e Configurações no rodapé e paleta de comandos.
- **Afeta:** 05.

### D-34 Tabelas
- **Status:** PROPOSTO.
- **Recomendação:** tudo no servidor, colunas configuráveis, ações na linha, "copiar" sem duplicar registro, ações em lote, estado na URL, visualizações pré-definidas no R1 e pessoais no R2. "Ocultar linhas" depende de Q-09.
- **Afeta:** 05.

### D-35 Filtros e busca
- **Status:** PROPOSTO.
- **Recomendação:** chips removíveis, "Limpar tudo", operadores por tipo com "está vazio", busca sem acentos com contagem de resultados.
- **Afeta:** 05.

### D-36 Detalhe e formulários
- **Status:** PROPOSTO.
- **Opções de salvamento:** A. Automático. B. Explícito.
- **Recomendação:** B, com painel lateral e página inteira, larguras por token, criação de empresa em painel lateral.
- **Afeta:** 04, 05.

### D-37 Mensagens, confirmação e desfazer
- **Status:** PROPOSTO.
- **Recomendação:** mensagem "o que, por quê, o que fazer", desfazer para ações reversíveis, confirmação só para irreversíveis.
- **Afeta:** 03, 05.

### D-38 Design system e acessibilidade
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: tokens, temas desde o R1 e alvo WCAG 2.2 AA. A base de componentes (opção C, shadcn/ui sobre Radix) depende da decisão de D-45.
- **Opções:** A. Componentes próprios. B. MUI. C. shadcn/ui sobre Radix.
- **Recomendação:** C, com tokens, temas desde o R1 e alvo WCAG 2.2 AA.
- **Refinamento em 13/10/2026:** pedido do dono do produto de aproximar as cores da marca da organizadora. Verde `#8dc63f`, quase preto `#1e2324` e azul petróleo `#084c51`, verificados na folha de estilo do site da organizadora em 13/10/2026. O verde entra como preenchimento com texto escuro e como acento, nunca como texto ou contorno sobre branco (2,04:1 contra o mínimo de 3:1). Sucesso sai do verde para o azul petróleo esverdeado, para não competir com a marca. Tokens e contrastes medidos em 05 §9.
- **Em 20/10/2026:** o app do Canis ainda usava o roxo do protótipo. A pedido do dono do produto, passou a usar os mesmos tokens do Canis Lite, e o teste das regras compara os dois (05 §9).
- **Afeta:** 05, 09.

### D-39 Idioma da interface
- **Status:** DECIDIDO em 25/09/2026: opção C, português, inglês e espanhol no lançamento (Q-15).
- **Opções:** A. Português com textos no código. B. Português com textos externos, pronto para tradução. C. Português, inglês e espanhol no lançamento.
- **Recomendação original:** B. Substituída pela decisão C. A documentação continua em português.
- **Afeta:** 05, 09.

### D-40 Protótipo antes de construir
- **Status:** PROPOSTO.
- **Recomendação:** seis fluxos no Claude Design, teste com 3 a 5 usuários, depois entrega ao Claude Code.
- **Afeta:** 05, 11.

## G. LGPD e governança

### D-41 Base legal e minimização
- **Status:** PROPOSTO. Validar com jurídico.
- **Recomendação:** legítimo interesse com teste de balanceamento documentado, sem dados sensíveis nem CPF no Canis.
- **Afeta:** 07.

### D-42 Direitos do titular e supressão
- **Status:** PROPOSTO.
- **Recomendação:** Não contatar, exportação dos dados do titular, exclusão com lista de supressão, registro de solicitações.
- **Afeta:** 03, 04, 07.

### D-43 Retenção
- **Status:** PROPOSTO (Q-16).
- **Opções:** A. Guardar para sempre. B. Revisão após N anos sem verificação nem participação. C. Exclusão automática.
- **Recomendação:** B, com N inicial de 5 anos.
- **Afeta:** 07.

### D-44 Auditoria e incidentes
- **Status:** DECIDIDO em 13/10/2026: opção B, registro por campo, somente inserção. Resposta do dono do produto.
- **Opções:** A. Só criado e atualizado por e em. B. Registro por campo, somente inserção. C. Event sourcing.
- **Recomendação:** B, obrigatório desde o R1, particionado por mês. Roteiro de incidentes para o prazo de três dias úteis da ANPD.
- **Afeta:** 07, 09.

## H. Engenharia

### D-45 Stack · fundacional
- **Status:** DECIDIDO em 13/10/2026: opção A, Next.js, TypeScript, PostgreSQL, Drizzle, Better Auth e shadcn/ui. Resposta do dono do produto a Q-52: a TI não é a equipe que mantém o Sirius e trabalha com stack web moderna, então o código fica legível para ela (D-54). Confiança média, porque a informação vem do dono do produto e não da própria TI; Q-53 (padrões obrigatórios de hospedagem, repositório e integração contínua) segue aberta e pode ajustar D-48 sem mudar a linguagem.
- **Opções:** A. Next.js, TypeScript, PostgreSQL, Drizzle, Better Auth, shadcn/ui. B. Supabase com Next.js. C. Django. D. Low-code.
- **Recomendação:** A. PostgreSQL em qualquer caso. Com mais de 20.000 empresas e muito mais pessoas, low-code fica ainda menos adequado.
- **Afeta:** 09, 11.

### D-46 Arquitetura e padrões de código
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: opção B, monólito modular, com camadas, regras no serviço, permissão no servidor, tarefas em segundo plano e os padrões de código de 09. Vale em qualquer linguagem, então não depende de D-45.
- **Opções:** A. Microsserviços. B. Monólito modular.
- **Recomendação:** B, com camadas, regras no serviço, permissão no servidor, tarefas em segundo plano e padrões de código de 09.
- **Afeta:** 09, 11.

### D-47 Testes
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: os quatro níveis de teste, integração contra Postgres real, ponta a ponta com acessibilidade, desempenho no volume de NFR-01 e CA ligados a testes pelo ID. As ferramentas da tabela de 09 §7 seguem a decisão de D-45.
- **Recomendação:** unidade, integração com Postgres real, ponta a ponta com acessibilidade, desempenho com 1.000.000 de pessoas, CA ligados a testes.
- **Afeta:** 09, 11.

### D-48 Ambientes e entrega
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: os quatro ambientes, integração contínua, migrações só para frente, observabilidade e teste de restauração trimestral. Hospedagem, repositório e integração contínua confirmados com a TI em Q-53; o ambiente de homologação com cópia anonimizada só existe no caminho do R1, já que o MVP não recebe dados reais (D-55).
- **Recomendação:** local, pré-visualização, homologação com dados anonimizados, produção. Integração contínua, migrações só para frente, observabilidade, teste de restauração trimestral.
- **Afeta:** 09.

### D-49 Requisitos não funcionais
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: NFR-01 a NFR-15 de 09, com projeto para 5 vezes o volume da migração. Atualizado em 25/09/2026 com o volume real, cerca de 10 usuários frequentes e até 100 com acesso. Os valores seguem provisórios até Q-01 ser respondida.
- **Recomendação:** NFR-01 a NFR-15 de 09. Projeto para 5 vezes o volume da migração, referência de 100.000 empresas e 1.000.000 de pessoas até Q-01.
- **Afeta:** 00, 09.

### D-50 Migração do Sirius · fundacional
- **Status:** PROPOSTO (Q-05, Q-17).
- **Opções:** A. Rigorosa. B. Tolerante. C. Tolerante com limpeza planejada.
- **Recomendação:** C, com dois ensaios, reconciliação, Sirius somente leitura por 60 a 90 dias.
- **Revisão em 09/10/2026 (D-54):** a carga dos dados do Sirius sai do caminho do MVP e fica no do R1. A escolha entre A e C passa a definir se a carga completa rejeita a linha fora das regras ou a grava sinalizada (16 §3).
- **Afeta:** 10, 16.

### D-51 Fluxo de desenvolvimento com IA
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto: o método como recomendado, com as três camadas de revisão de 11 §8. A escolha do profissional da revisão humana segue aberta em Q-13.
- **Recomendação:** CLAUDE.md curto, regras por caminho, hooks para o obrigatório, fatias verticais por ID, revisão humana nas áreas sensíveis. Revisão em três camadas: verificações automáticas em todo pull request, desenvolvedor sênior contratado por hora para as áreas sensíveis e teste de invasão antes do lançamento (11, seção 8).
- **Afeta:** 11.

## I. Novas decisões

### D-52 Avisos de alteração por e-mail
- **Status:** PROPOSTO. Pedido do dono do produto em 25/09/2026: receber e-mail, de forma opcional, quando um dado é atualizado, mostrando o que mudou.
- **Opções de alcance:** A. Seguir registros escolhidos. B. Seguir por filtro (por exemplo, empresas de Energia). C. Todas as alterações da base.
- **Opções de frequência:** na hora, resumo diário, ou o usuário escolhe.
- **Recomendação:** A, com o usuário escolhendo entre na hora e resumo diário (padrão: resumo diário). Desligado por padrão. O aviso mostra campo, valor anterior, valor novo, autor e data. B pode vir depois. C gera volume alto demais para ser útil.
- **Release:** R2.
- **Afeta:** 02, 03, 04, 05, 07, 09.

### D-53 Catálogo de soluções
- **Status:** PROPOSTO. Empresas têm soluções cadastradas no Sirius (resposta de 25/09/2026, Q-32).
- **Recomendação:** entidade Solução ligada à empresa, com nome, categoria e descrição. Campos finais definidos a partir do Sirius (Q-32). Aba Soluções na empresa e lista de catálogo com busca e filtros.
- **Release:** R1, por ter dados no Sirius.
- **Afeta:** 01, 02, 03, 04, 05, 08, 10.

### D-54 Escopo e finalidade do MVP
- **Status:** DECIDIDO em 09/10/2026.
- **Contexto:** a versão 1 de 16 tratava o MVP como o R1, que desliga o Sirius e depende das integrações e da extração dos dados.
- **Decisão do dono do produto:**
  1. O Canis funciona sem o banco do Sirius. Pode começar vazio, com cadastro manual, ou receber em lote todos os dados do Sirius que estiverem limpos e compatíveis.
  2. O foco são as funções novas do produto e os usos conhecidos do Sirius, não a obtenção exata dos dados do Sirius.
  3. As integrações usadas por outros setores (Portal, Serpente, EVE e outras) ficam para uma versão próxima, depois de entrevistas com quem as usa. Funções extrapoladas para esses setores podem entrar, mas não são prioridade.
  4. O MVP mostra à empresa, e principalmente à TI, como o Canis seria implementado. O código precisa ser limpo, fácil de entender e de manter, e revisável pela TI para pequenas mudanças ou sugestões.
  5. Os papéis de usuário funcionam no MVP, provavelmente com login real.
- **Consequências propostas (16 §1):** MVP antes do R1, só com dados fictícios; importação com carga completa no MVP (16 §3); login real conforme 06 (16 §4); integrações, dados reais e virada no caminho do R1.
- **Afeta:** 00, 04, 06, 08, 10, 11, 16. Relacionadas: D-03, D-31, D-50.

### D-55 Uso como ferramenta de limpeza
- **Status:** DECIDIDO em 13/10/2026. Os itens 1 a 3 são resposta do dono do produto; os itens 4 a 6 foram decididos por delegação dele, no fechamento do Lote 1.
- **Contexto:** pergunta do dono do produto: e se o Canis nunca substituir o Sirius e for usado para limpar os dados, importando, corrigindo e exportando? Análise em 16 §13.
- **Decidido em 13/10/2026:**
  1. O Canis também serve para limpar dados: importar, corrigir e exportar com as edições feitas nele.
  2. A importação segue um modelo de colunas, com instruções para quem prepara o arquivo. Dentro do modelo, problemas nas células entram sinalizados em vez de rejeitados.
  3. A mescla de duplicados é sempre manual e entra no MVP. O sistema só detecta e avisa; nada é mesclado nem excluído automaticamente.
  4. Duplicados exatos vindos de importação continuam bloqueados: RN-DUP-001 não muda. A segunda cópia vai para o arquivo de erros e é resolvida na planilha antes da reimportação. Dentro da base seguem valendo o aviso por semelhança (RN-DUP-002) e a mescla manual (RN-DUP-004). Confiança média: se a limpeza real mostrar muitos duplicados exatos no mesmo arquivo, a opção B volta à mesa.
  5. O MVP não recebe dados reais do Sirius. Só dados fictícios (RN-LGP-009, RN-LGP-010); os de 15, Anexo A, são a base. A limpeza com dados reais acontece no caminho do R1, depois da base de segurança de 16 §7 e dos itens do Lote 9.
  6. A ordem das fatias continua a de 16 §2: núcleo, complementares, depois importação e mescla. Importação e mescla gravam em empresas, pessoas e vínculos, então dependem do modelo das fatias de núcleo.
- **Proposto:** exportação de limpeza com o ID do Sirius, a situação de cada linha (sem mudança, editada, mesclada, arquivada) e a lista de mesclas; modelo para download com as abas Instruções e Valores aceitos (16 §3).
- **Afeta:** 03, 04, 08, 10, 15, 16. Relacionadas: D-14, D-31, D-32, D-50, D-54.
### D-56 Consultas livres e busca avançada
- **Status:** DECIDIDO em 13/10/2026, por delegação do dono do produto.
- **Contexto:** pedido do dono do produto em 13/10/2026: deixar o usuário escrever SQL para as buscas que os filtros não cobrem. A leitura dos 175 chamados de 14 mostrou que 94 tratam de busca, filtros, relatórios ou exportação, e que o gerador de relatórios do Sirius foi desativado por não funcionar (SIR-163 a SIR-165). O pedido tem causa real; a forma pedida é que não se sustenta.
- **Opções:** A. Console de SQL livre para o usuário. B. Construtor de condições (busca avançada) com visualizações salvas. C. Consultas salvas com parâmetros, escritas por quem desenvolve e executadas pelo usuário.
- **Decisão:** B no MVP, com as capacidades da tabela abaixo. C no R1, se a operação ainda sentir falta. A não entra.
- **Por que A não entra:** SQL livre passa por cima do papel por módulo (D-06) e dos campos restritos, como valores de patrocínio (Q-12); a auditoria registraria "alguém rodou uma consulta" em vez do que foi visto (D-44); e a LGPD exige demonstrar finalidade e minimização do acesso (07), o que um campo de texto livre torna impossível. Soma-se o risco operacional: uma consulta pesada trava o banco para todos, e uma escrita errada apaga dados entre dois backups. Confiança alta.
- **Se um dia entrar:** somente para Administrador, em conexão de banco somente leitura, com tempo máximo por consulta, limite de linhas e registro de cada consulta na auditoria, com contagem de linhas devolvidas. Custo estimado de 1 a 2 semanas só para a parte de contenção. Confiança média.
- **O que os chamados realmente pedem:**

| Necessidade | Chamados | Situação |
|---|---|---|
| "Está vazio" e "não está vazio" em todo tipo de campo | SIR-140, SIR-141, SIR-165 | Já previsto (05 §4) |
| Seleção múltipla em todo filtro de lista | SIR-047, SIR-131, SIR-141, SIR-158 | Já previsto (05 §4) |
| Vários valores num campo de texto (cidade) | SIR-152 | Novo: operador "é qualquer de" também para texto (RF-GER-005) |
| Grupos E / OU na mesma busca | SIR-136, SIR-165 | Novo (RF-GER-005) |
| Condições sobre entidades relacionadas: empresa pelas pessoas e vínculos dela, ou pela participação | SIR-022, SIR-023, SIR-025, SIR-132, SIR-141, SIR-148 | Novo (RF-GER-005). A definição de "empresa sem CIO" depende de L-03 |
| Contagem agrupada, por exemplo patrocinadoras com soluções por estado | SIR-132 | Novo (RF-GER-006) |
| Consultas flexíveis guardadas, no lugar do gerador de relatórios | SIR-163, SIR-164, SIR-168 | RF-GER-003 sobe de R2 para o MVP |
| Filtrar por um campo cuja coluna está oculta | SIR-157 | Novo critério de aceite em 04 |
| Exportação igual ao resultado da tela | SIR-142, SIR-143 | Novo critério de aceite em 04 |
| Colunas derivadas (última participação, telefone da empresa, notas) | SIR-100, SIR-101, SIR-148, SIR-149 | Segue em L-19 |
| Histórico financeiro com uma coluna por ano e métrica | SIR-055, SIR-067, SIR-071 | Fora do construtor: é formato de relatório, segue em L-06 |
| Rankings, ainda usados por RP | SIR-036, SIR-168 | Segue em L-12 |
| Marcadores de vazio no legado (".", "..", "X", "NI", "0000") | SIR-140 | Nova regra de transformação em 10 §5, senão "está vazio" mente |

- **Afeta:** 04, 05, 10, 16. Relacionadas: D-32, D-34, D-35, L-03, L-06, L-12, L-19.

### D-57 Construção a partir do protótipo
- **Status:** DECIDIDO em 14/10/2026. Pedido do dono do produto; os itens 2 a 5 foram propostos por Claude e aceitos por ele.
- **Contexto:** a primeira construção, em 13/10/2026, partiu do texto de 15 e refez as telas, porque o `CLAUDE.md` de então tratava o protótipo só como referência visual e mandava não copiar o código dele. O resultado não seguiu nem o visual nem as funcionalidades do protótipo: as telas só consultam dados, sem criar, editar, vincular, arquivar ou exportar.
- **Decisão:**
  1. A construção parte do código do protótipo do Claude Design (`design/`): telas, fluxos, funcionalidades, textos e visual vêm dele.
  2. O que o protótipo não mostra vem dos documentos: banco, login e papéis reais no lugar do "Ver como", permissões no servidor, auditoria, importação e exportação reais.
  3. Melhorias sobre o protótipo entram primeiro numa lista e só são feitas com aprovação do dono do produto. Já aprovadas: as cores da marca da organizadora (refinamento de D-38), aplicadas em 14/10/2026, e a busca avançada (D-56).
  4. A primeira construção foi descartada. Nada dela é reaproveitado.
  5. Trabalho em passos pequenos: uma tela por vez, com plano curto aprovado antes e comparação lado a lado com o protótipo antes de dar por pronta.
- **Consequência para D-38 e D-45:** onde o protótipo tem estilo próprio, vale o estilo dele; shadcn/ui e Radix entram para comportamento e acessibilidade (diálogos, menus, foco), sem mudar a aparência.
- **Afeta:** `CLAUDE.md`, `.claude/rules/interface.md`, 16. Relacionadas: D-38, D-40, D-45, D-54, D-56.

### D-58 Canis Lite e regras compartilhadas
- **Atualização em 02/12/2026:** o Canis Lite virou o Laika, projeto à parte desde 29/10/2026, com repositório, documentação e cópia própria das regras. A pasta `lite/` saiu do Canis, e o teste das regras deixou de comparar o Lite. O texto abaixo é o registro de 18/10/2026.
- **Status:** DECIDIDO em 18/10/2026. Os itens 1 e 3, menos os dois últimos marcadores, e o aviso de gênero do item 4 vêm de pedidos do dono do produto entre 13 e 18/10/2026. O restante foi decidido por delegação dele, no pedido de 18/10/2026 para resolver as divergências entre o Canis e o Lite.
- **Contexto:** o Canis Lite (`lite/canis-lite.html`) foi criado em 13 e 14/10/2026 para abrir, limpar e exportar no layout do Canis as planilhas importadas, principalmente o relatório "Vínculos Empresariais" do Sirius. Ele copiava as listas e as validações do protótipo, ganhou regras próprias em 15/10/2026 e não estava nos documentos. Em 18/10/2026 o dono do produto definiu que o Canis e o Lite são produtos diferentes, que compartilham colunas, listas e detecção de erros e diferem no uso, na portabilidade e na implantação.
- **Decisão:**
  1. **Dois produtos.** O Canis é o sistema da equipe, com banco, login, papéis e auditoria. O Canis Lite é um arquivo HTML único, que abre no navegador sem internet e sem instalar nada, para analisar, limpar e exportar planilhas no layout de 08 §2. Os dados ficam só no navegador de quem usa, e RN-LGP-009 vale também para ele.
  2. **Fonte única do que é comum.** `src/lib/regras/regras.js` tem as listas controladas (02), as colunas de importação e exportação (08 §2), a detecção de problemas nos valores com o nível de cada um (03), os critérios de duplicados (RN-DUP-001, RN-DUP-002) e o aviso de gênero (RN-PES-011). `node lite/montar.cjs` copia o arquivo para dentro do Lite, que continua um arquivo único; os validadores do Canis usam o mesmo arquivo, sem cópia. `node src/lib/regras/testar.cjs` falha se as listas divergirem de 02, se as colunas divergirem de 08 §2, se um ID citado não existir nos documentos ou se o Lite estiver montado com outra versão. Procedimento em `src/lib/regras/README.md`.
  3. **Diferenças de uso do Lite:**
     - nenhum campo é obrigatório: uma linha pode ter só a empresa ou só a pessoa (15/10/2026). Exceções, erros críticos desde 20/10/2026: pessoa sem nome, empresa sem razão social e empresa sem relacionamento (RN-PES-007, RN-EMP-001, RN-EMP-007). Linha só com dado de pessoa, sem nome, e-mail, celular, LinkedIn nem cargo, não vira pessoa, e o aviso da importação conta (08 §8);
     - Categoria fora da lista vira nota (Info) e o valor fica (15/10/2026), como no Canis, onde entra como categoria nova (RN-EMP-006, 20/10/2026); as outras listas continuam travadas;
     - ferramentas de limpeza, histórico com o resumo da limpeza, exportado sempre em XLSX, e conferência de linhas, que o Canis não tem (15/10/2026);
     - o aviso da exportação conta as linhas que a importação do Canis recusa: problema crítico ou campo obrigatório vazio (D-09), com a contagem por campo;
     - o mesmo nome e sobrenome é procurado em todo o arquivo, e a identificação repetida compara só o valor; no Canis valem RN-DUP-002 e RN-EMP-003.
  4. **Detecção que passa a valer nos dois:** o aviso "Gênero diferente do nome" (RN-PES-011), pedido em 15/10/2026 para o Lite; as listas ampliadas de domínios de e-mail pessoal e de e-mails de função (RN-PES-003, RN-PES-004), com 11 domínios e 6 usuários a mais que o protótipo; e os avisos de mesmo site, mesmo celular e mesmo LinkedIn de empresa (RN-DUP-002).
  5. **Listas de 02 iguais às dos produtos:** Tipo de relacionamento com os valores da operação (SIR-102), provisórios até Q-21; Motivo de status com Falecido e Aposentado; Afiliação, Idioma e Status na tabela.
- **Pendentes:** nenhum. Q-54 e Q-55 respondidas em 20/10/2026: Governo na lista de Categoria e regra de relacionamento da pessoa (RN-PES-012), nos dois produtos.
- **Afeta:** `CLAUDE.md`, `README.md`, `.claude/rules/`, 01, 02, 03, 08, 09, 13, 16, `lite/`, `src/lib/regras/`. Relacionadas: D-09, D-13, D-14, D-16, D-18, D-28, D-55, D-57.

### D-59 Canis usa o Grin
- **Status:** DECIDIDO em 02/12/2026 pelo dono do produto, com aplicação por etapas.
- **Contexto:** o Grin (https://saulossorio.github.io/grin/) é o design system usado pelo Laika e pelo Vezen. O protótipo (D-57) tem estilo próprio, escrito direto em cada elemento.
- **Decisão:**
  1. O Canis passa a usar o Grin: tokens, fontes, temas e, por etapas, os componentes. O protótipo segue como referência de telas, fluxos, funcionalidades e textos.
  2. Entra só o que não quebra nada do Canis. Elementos e funções do Canis feitos a partir do Sirius não são trocados pelo Grin sem discussão com o dono do produto: alguns podem ir para o Grin e, de lá, para as outras ferramentas.
  3. Etapa 1 (02/12/2026, versão 0.2.0): Grin 3.10 copiado da release em `codigo/src/grin/` e carregado antes de `globals.css`; os nomes de token do protótipo apontam para os tokens do Grin; fonte Geist no lugar de Public Sans e JetBrains Mono. A marcação das telas não mudou.
  4. Etapa 2 (02/12/2026, versão 0.3.0): barra lateral do Grin (logo com a versão, botão redondo de recolher do `sidebar.js`, rodapé com Revisão, Arquivo, Ajuda, Tema e Aparência). Tema e tamanho da fonte saem do menu do usuário e vão para o painel Aparência, que também traz alto contraste e densidade. A tela passa a ser editada à mão, sem o conversor. A barra superior, a busca, o menu do usuário e as listas seguem como no protótipo.
  5. Etapa 3 (02/12/2026, versão 0.4.0): medidas do Grin nas telas de lista, conferidas com o exemplo Lista de dados do Grin, o Laika e o Vezen (título de 32 px a 48 px do topo e 56 px da lateral, botões, busca, chips, tabela e paginação com as classes do Grin). Sem barra superior, como manda o Grin: a busca (que abre a paleta de comandos) vai para o alto da barra lateral e o usuário vira o cartão de conta no rodapé, com o mesmo menu (Ver como, idioma, sessões, notas do protótipo, sair). Revisão e Arquivo vão para o grupo Gestão, no alto da barra. Exportar vira ação secundária no cabeçalho. A densidade da lista segue a do painel Aparência até a pessoa escolher outra na lista. Os botões e selos montados pelos módulos do protótipo (`st.btn`, `st.badge`) passam a ter as medidas do Grin. Filtros, indicador de saúde, colunas e visualizações continuam com o comportamento do protótipo. A marca do logo é provisória (a do Grin) até o dono do produto escolher a do Canis.
  6. Logo (02/12/2026, versão 0.4.1): o dono do produto escolheu, por enquanto, a marca Sirius: três triângulos equiláteros verdes de um hexágono, em volta do centro (Sirius é a estrela mais brilhante da constelação Canis Maior). Vale no logo da barra lateral, na tela de entrada, na de carregamento e no ícone da aba (`src/app/icon.svg`). As outras propostas eram Lobo e Pegada.
  7. Versão 0.4.2 (02/12/2026): a busca sai da barra lateral, a pedido do dono do produto, para a barra não rolar; a paleta de comandos continua no atalho ⌘K (Ctrl K).
  8. Versão 0.4.3 (02/12/2026): a marca segue a regra do Grin em todas as telas: `.app-logo-mark`, quadrado de 24 × 24 px, desenho centralizado e sem distorcer, com o viewBox do próprio desenho (antes, 28 px na entrada e no carregamento e viewBox com margem).
  9. Versão 0.5.0 (02/12/2026), a pedido do dono do produto, trazendo o que o Laika já tinha melhorado: na Revisão, os tipos de problema ficam num menu só ("Tipos de problema"), agrupados por nível, com escolha múltipla e a quantidade de cada tipo, no lugar dos botões por nível e por tipo; abas Pessoas e Empresas com a quantidade, no lugar da coluna Módulo; a coluna Problemas sai do padrão (continua em Colunas). Em todas as listas, a Saúde na tabela vira só ícone e texto na cor do nível (a lista de problemas abre ao passar o mouse, como antes), a célula do campo com problema fica marcada (borda e cor do nível) e o cabeçalho da coluna mostra quantas linhas têm problema nela; o clique filtra por esses tipos. Colunas marcadas: E-mail, Empresa, Identificação, Categoria e Verificado em. Próximos, na ordem combinada: o painel do registro como no Laika (problemas primeiro, com a ação direta, e Conferir e ir para a próxima); depois as quantidades na barra lateral, a tela Dados financeiros e a tela Duplicados.
  10. Versão 0.5.1 (02/12/2026): sai o botão de tema do rodapé da barra lateral; o tema se escolhe no painel Aparência. O dono do produto esclareceu que o botão não precisa estar sempre visível, e o Grin 3.11 passou a tratá-lo como opcional.
  11. Versão 0.5.2 (02/12/2026): o logo continua como está. Ele cumpre a regra do Grin (cabe no quadrado de 24 × 24 px), e o dono do produto aceitou que pareça maior que o triângulo do Grin por usar a altura toda. O painel do registro passa a seguir a gaveta do Laika e do Grin: flutua a 12 px das bordas, com cantos arredondados e as medidas do Grin (cabeçalho 20/24 px, título de 20 px). No alto da aba Dados aparecem os problemas do registro, cada um com a ação que o resolve; ficam de fora os que já têm aviso no alto. Quando o painel é aberto a partir de uma lista, tem setas para o registro anterior e o próximo (Alt+↑ e Alt+↓), a posição na lista ("3 de 16") e o botão Confirmar e ir para o próximo (Alt+Enter). Esse botão registra Confirmar dados, que no Canis equivale ao Conferida do Laika, e abre o registro seguinte. A largura do painel continua a do Canis (860 px), porque as abas têm tabelas largas; a gaveta do Grin tem 480 px. A página inteira do registro foi corrigida: ela ainda reservava espaço para a barra superior, que saiu, e para a barra lateral antiga, de 232 px. Agora segue o cabeçalho de página do Grin (48 px no alto, 56 px dos lados, título de 32 px) e começa onde termina a barra lateral, aberta ou recolhida.
  12. Versão 0.5.3 (02/12/2026): como no Laika, a barra lateral mostra ao lado de cada lugar quantos registros a lista tem sem filtros (só os ativos, nas listas com status), com a classe nav-count do Grin. A Revisão continua com o contador vermelho de críticos (classe count do Grin, para o que pede ação) e só mostra o total quando não há críticos. Com a barra recolhida, os números somem, como define o Grin.
  13. Versão 0.5.4 (02/12/2026): as quantidades da 0.5.3 saíram da barra lateral, a pedido do dono do produto. O Canis foi feito para ter milhares de cadastros, e um número total desse tamanho não ajuda. No Laika a quantidade serve porque mede erros e observações. Na barra fica só o contador vermelho de críticos da Revisão, porque pede uma ação.
  14. Versão 0.5.5 (02/12/2026): o contador de críticos da Revisão vira um ponto vermelho (classe dot crit do Grin, 8 px), escolhido pelo dono do produto entre três opções (ponto à direita, ponto no ícone, ponto com a palavra Críticos). O ponto fica onde estava o número e, com a barra recolhida, passa para o canto do ícone. Como o Grin pede que nada dependa só da cor, o ponto tem o rótulo "Há registros críticos na Revisão" para leitores de tela e ao passar o mouse.
  15. Versão 0.6.0 (02/12/2026): nova tela Dados financeiros, como a tabela do Laika, na barra lateral logo depois de Empresas. Ela lista todos os valores de todas as empresas, um por empresa, métrica e ano (D-17), com Saúde, Empresa, País, Métrica, Ano, Valor, Moeda, Fonte e Confiança. Tem filtros, visões (Com problema, Confiança baixa) e exportação. O clique abre a aba Dados financeiros da empresa, onde o valor continua sendo cadastrado. Os problemas usam as regras do Laika (problemasDoFinanceiro): ano fora de 1990 até o ano atual é crítico, e moeda diferente da do país da empresa é atenção (Q-20), cada um com a ação Editar valor. "Sem valor" não entra, porque o formulário do Canis já exige o valor. Esses problemas não contam no ponto vermelho da Revisão, que continua só com pessoas e empresas. Os dados de exemplo ganharam três valores, dois deles com problema (a versão no navegador só os mostra depois de Restaurar dados de exemplo). As métricas continuam Faturamento e Investimento em TI; as outras do Laika (OPEX, CAPEX e as de pesquisa) ficam para uma decisão à parte. Na mesma versão, os números das listas passaram a ficar à direita, alinhados com o cabeçalho; antes ficavam à esquerda.
  16. Versão 0.7.0 (02/12/2026): nova tela Duplicados, como a do Laika, no grupo Gestão entre Revisão e Arquivo. Os possíveis duplicados passam a ser calculados pelos critérios de RN-DUP-001 e RN-DUP-002 (mesmo e-mail, atual ou anterior, e mesma identificação com país e tipo, como Crítico; mesmo celular, LinkedIn, site, nome e sobrenome com vínculo atual na mesma empresa e nome de empresa semelhante, como Atenção), em vez da lista fixa do Anexo A. Registros arquivados ficam de fora. Pares ligados formam grupos; a tela separa Pessoas e Empresas, filtra por motivo e mostra os registros lado a lado com as diferenças marcadas (cell-diff do Grin). “Não são duplicados” grava os pares (RN-DUP-003) e tem Desfazer. Empresas também passam a mostrar o aviso de possível duplicado. A mescla continua para a R2 (RN-DUP-004). Com os dados de exemplo, o único grupo continua sendo o dos dois Carlos Dias.
  17. Versão 0.7.1 (02/12/2026): o dono do produto reduziu as métricas financeiras ao essencial, porque o Vezen é quem calcula dados financeiros: Receita líquida, Faturamento bruto, Investimento em TI (CAPEX e OPEX), Investimento em TI (CAPEX), com os nomes explícitos do Vezen. Saem Valor empenhado, Valor orçado, Valor licitado, Faturamento (pesquisa), Investimento em TI (pesquisa) e OPEX sozinho, aprovados em 21 e 22/10/2026 (D-17); essas colunas do Sirius deixam de ser importadas. Faturamento passa a se chamar Faturamento bruto, Investimento em TI ganha "(CAPEX e OPEX)" e CAPEX vira Investimento em TI (CAPEX) (lido da coluna "pesquisa valor capex" do Sirius). Valores já gravados com os nomes antigos são renomeados ao abrir o protótipo.
  18. Versão 0.7.3 (02/12/2026): decisão de escopo para os 175 chamados do Sirius (14). O dono do produto disse que a maioria já está no Canis, decidiu que as integrações ficam para a R3 (D-03) e deixou o resto a critério do Claude, pedindo que cada chamado diga se foi aplicado e por quê. O que o Laika já aplica conta como aprovado (pedido do dono do produto em 02/12/2026), e a decisão considera a especificação atual, não só a avaliação de 29/09/2026. Resultado: 89 Adotar, 22 Adotar com ajuste, 30 Adiar para release futura, 6 Resolver fora do Canis e 28 Não adotar. Ficou registrado que o protótipo está atrás da especificação em dois pontos já decididos: razão social obrigatória com categoria opcional (D-09) e relacionamento múltiplo na empresa e na pessoa (D-28). Entre as decisões: "empresa sem CIO" vira aviso calculado pelos vínculos atuais, sem marcação manual (SIR-022 a SIR-025); o percentual de investimento em TI fica no Vezen, que é quem calcula dados financeiros (SIR-060), o que muda o item de D-17 que punha esse cálculo no Canis; inscrições estadual e municipal, perfil de TI e entrada automática em comunidades não entram.
  19. Versão 0.7.5 (02/12/2026): o protótipo alcança a especificação em dois pontos já decididos. Empresa: razão social obrigatória e categoria opcional (D-09, RN-EMP-001, RN-EMP-006), também no painel "Criar empresa"; relacionamento com um ou mais valores, Evento, Patrocinador, Fornecedor e Parceiro (D-28, RN-EMP-007), escolhidos com botões que ligam e desligam. "Evento (CxOs)" passa a "Evento", como na lista de 02. Dados já gravados no navegador são convertidos ao abrir. Na 0.7.9 entrou o relacionamento da pessoa (RN-PES-012): campo opcional com vários valores, erro ao salvar e problema Crítico quando a empresa não tem o relacionamento, coluna e filtro na lista de Pessoas. Exemplo nos dados: Carlos Dias (PES-000140) é Patrocinador numa empresa só de Evento.
  20. Versão 0.8.0 (02/12/2026): o dono do produto confirmou que tudo o que o Laika aplica já foi revisado e vale para o Canis. Conferidas as regras de `laika/docs/regras.md`, entraram no protótipo as que faltavam: aviso "Gênero diferente do nome" (RN-PES-011), com a ação "O gênero está certo", que grava a conferência e não deixa o aviso voltar; nota Info "Nome em maiúsculas", na pessoa e na empresa; e o campo "Não divulga dados financeiros" da empresa (D-17), no formulário, na ficha e nos cartões da aba Dados financeiros. O protótipo passa a usar `src/lib/regras/regras.js`, a mesma fonte do Laika, para o gênero pelo nome. Ficam de fora, por decisão anterior: as ferramentas de limpeza do Laika (o Canis não tem, D-58) e a mescla (R2, RN-DUP-004). As regras de leitura de planilha (vários valores numa célula, anos e valores do Sirius, escrita diferente no arquivo) só fazem sentido na importação.
  21. Versão 0.8.1 (03/12/2026): dois chamados já decididos entram no protótipo. Filtro de texto com o operador "é qualquer de" (RF-GER-005, SIR-152): vários valores separados por vírgula, ponto e vírgula ou quebra de linha, comparados sem acentos e maiúsculas, como na cidade da empresa. Catálogo de soluções com o filtro "País da empresa" (SIR-132).
  22. Versão 0.8.2 (03/12/2026): aviso "Empresa sem CIO" (RN-EMP-012, SIR-022 a SIR-025). O dono do produto decidiu que só o tipo de cargo CIO conta como liderança de TI. O aviso vale para empresas ativas com o relacionamento Evento e é calculado pelas pessoas ativas com vínculo atual; empresas só de Patrocinador, Fornecedor ou Parceiro ficam fora. Nível Atenção, com a ação de acrescentar funcionário. Fecha a parte "empresa sem CIO" da lacuna L-03 e de Q-39; CIO temporário, TI terceirizada e recuperação judicial seguem abertos.
  23. Versão 0.8.3 (04/12/2026): formulários com o Grin. O dono do produto escolheu o painel lateral para os formulários de Pessoa e Empresa: eles passam à gaveta do Grin, com 480 px (`--size-drawer`) e cabeçalho de 20/24 px, como no Laika. Os campos de todos os formulários e diálogos usam as classes do Grin: `.field`, `.field-label`, `.required`, `.input`, `.select`, `.textarea`, `.field-hint`, `.field-message`, `.segmented` (escolha única), botões que ficam pressionados (vários valores, como o relacionamento), `.switch`, `.checkbox`, rádio do Grin, combobox do Grin (`.combobox-list`, `.combobox-option`) e etiquetas `.combobox-tag`. Campos, textos e regras não mudam. O painel do registro continua com 860 px (item 11). Diálogos: medidas e largura do Grin ficam para a etapa seguinte.
  24. Versão 0.8.4 (04/12/2026): diálogos com o Grin, por decisão delegada pelo dono do produto. Os 17 diálogos passam a ter 480 px, a largura do diálogo do Grin; nenhum tem tabela ou comparação, então nenhum usa o largo (880 px). Cantos de `--radius-xl`, cabeçalho de 24/20/4/24 px sem linha embaixo, corpo de 8/24/24 px e rodapé só com os botões, como `.dialog-header`, `.dialog-body` e `.dialog-footer`. Os atalhos Ctrl+Enter e Esc continuam valendo. Com isso, formulários e diálogos seguem o Grin.
  25. Recursos do Canis que vão para o Grin (04/12/2026): o dono do produto aprovou levar ao Grin os filtros com operadores por tipo de campo e a busca avançada E/OU, o indicador de saúde com a lista de problemas e a ação de cada um, os campos com máscara por país (telefone e identificação), o campo de data com calendário, a opção "Criar" no fim do combobox e, na tabela, colunas redimensionáveis, segunda ordenação com Shift+clique, linhas esqueleto e o trecho buscado destacado. A paleta de comandos não vai para o Grin, por decisão do dono do produto (atalho pensado para Mac); continua no Canis. Os painéis laterais empilhados ficam só no Canis. Ordem: cada recurso entra primeiro no Grin, numa versão publicada, e depois o Canis passa a usar o do Grin.
  26. Versão 0.8.5 (04/12/2026): o Canis passa ao Grin 3.14, a mesma versão do Laika (1.9.2) e do Vezen (4.35.1). O Grin 3.12 a 3.14 trouxe os recursos do item 25, salvo a busca avançada E/OU; o Canis ainda usa as próprias versões deles, e a troca pelas do Grin é a etapa seguinte. A tela não muda.
  27. Versão 0.8.6 (04/12/2026): o Canis usa a aparência dos componentes do Grin 3.14 que vieram dele: indicador de saúde (`.health`, `.health-list`, `.health-item`), calendário (`.calendar`, `.calendar-day`, com os botões de ano e Hoje que são só do Canis), painel de filtro (`.field-filter-panel`, operadores em `.select`, valores em `.filter-option`), número da ordenação (`.sort-order`), linhas de carregamento (`tr.skeleton`, sem animação), telefone (`.phone-field`) e opção Criar (`.combobox-create`). O comportamento e as regras continuam os do Canis, porque os scripts do Grin mexem direto na página e brigam com o React; as funções puras do Grin podem substituir as do Canis numa etapa futura. A busca avançada E/OU segue pendente, com variantes a mostrar ao dono do produto.
  28. Versão 0.8.7 (05/12/2026), correções do dono do produto ao revisar a 0.8.6: (a) a densidade da tabela sai da barra da lista e fica só no painel Aparência; (b) o botão Colunas mostra só o ícone; (c) o botão Filtro usa o ícone de filtro, não o de adição, e fica logo ao lado da busca; (d) saem o chip "Status: Ativo" e o botão "Incluir inativos": as listas de pessoas e empresas mostram ativos e inativos, e o status se filtra pelo Filtro como qualquer campo; (e) sai o botão de visualizações ("Todas"); (f) as abas do registro passam a ser as do Grin (`.tabs`, `.tab`, `.nav-count`), com folga e quebra de linha em painel estreito; (g) Não contatar é bloqueio e aparece em vermelho (ícone na lista e aviso no registro), nunca azul; (h) o código do registro (PES-000123, EMP-000045 etc.) sai da interface: cabeçalho, aba Dados, colunas, menu Copiar, paleta, busca e duplicados. Fica só como identificador interno, sem uso para quem opera.
  29. Versão 0.8.8 (05/12/2026): as regras gerais do item 28 foram primeiro para o Grin 3.15 (Colunas só com ícone, Filtro logo depois da busca, sem escopo fixo de status, bloqueio sempre `crit`, sem códigos internos na interface; densidade só em Aparência já era regra do Grin). Canis, Laika (1.9.3) e Vezen (4.35.2) estão no Grin 3.15.
  30. Versão 0.8.9 (05/12/2026), pedido do dono do produto, primeiro no Grin 3.16: o terceiro nível de saúde passa de Info para Obs (não é erro, é um dado que vale observar, como Não contatar); os indicadores da linha ficam à esquerda do nome, só com ícone: inativo com `CirclePause` em cinza (no lugar do selo com o ícone de energia) e Não contatar com `Ban` em vermelho. O selo do cabeçalho do registro também usa o ícone novo. Laika (1.9.4) e Vezen (4.35.3) no Grin 3.16.
  31. Versão 0.8.10 (05/12/2026): correção do dono do produto ao item 30: o nível se chama Observação, por extenso, não Obs (Grin 3.17). A coluna Saúde passa a 132 px para caber o nome. Laika (1.9.5) e Vezen (4.35.4) no Grin 3.17.
  32. Versão 0.8.11 (05/12/2026), pedido do dono do produto: na marca do Canis, cada um dos três triângulos gira no próprio centro e fica com a ponta para cima. As posições continuam as do hexágono original. Vale para a barra lateral e para o ícone da aba.
  33. Versão 0.8.12 (05/12/2026): correção do item 32. O pedido era girar a marca inteira, não cada triângulo: o desenho original gira um quarto de volta, e as três pontas ficam para cima. O dono do produto aprovou a imagem antes da publicação.
  34. Versão 0.8.13 (05/12/2026), correções do dono do produto: (a) a aba Ex-funcionários sai; as pessoas que saíram ficam num bloco discreto e fechado (`details.disclosure` do Grin) no fim da aba Pessoas; (b) cada ação fica num lugar só, junto do que ela muda: Adicionar pessoa só na aba Pessoas, Adicionar valor só na aba Dados financeiros, Editar no cabeçalho de cada área da aba Dados (o formulário de edição fica só com os dados da empresa); (c) a métrica "CAPEX de TI" passa a se chamar "Investimento em TI (CAPEX)", com conversão dos dados salvos; (d) os cartões da aba Dados financeiros usam `.stat-grid` do Grin (4 em uma linha ou 2 por 2, sem linha incompleta); (e) Inativar usa o ícone `CirclePause` e Reativar `CirclePlay`; (f) "funcionário" vira "pessoa" na interface (Adicionar pessoa); (g) menus e popovers abrem e fecham com o movimento do Grin, e as camadas (registro, formulário, diálogo) saem com a animação de entrada ao contrário, como pede o Grin 3.18; (h) na Revisão, um módulo fica sempre escolhido no alto (Pessoas ou Empresas), o Filtro mostra os mesmos campos da lista desse módulo, Tipos de problema usa o ícone de alerta e o filtro escolhido aparece à direita do botão; (i) Duplicados sai da barra lateral (o que ele tem e a Revisão não tem fica para decidir com o dono do produto); (j) saem os códigos que ainda apareciam (subtítulo do formulário, Revisão, Arquivo, aviso de duplicado e de e-mail já cadastrado).
  35. Versão 0.8.13 (05/12/2026), pedido do dono do produto: verificação por área. Cada área do registro tem a própria data de verificação e um botão de verificar só com ícone. Empresa: Identificação, Classificação, Contato e endereço, Descrição, Pessoas, Dados financeiros. Pessoa: Identificação, Contato, Afiliação, Vínculos, Resumo. O ícone do cabeçalho verifica todas as áreas de uma vez (o mesmo fazem "Verificar tudo e ir para o próximo" e a ação em lote da Revisão). "Verificado em" do registro é a data da área verificada há mais tempo, e a dica mostra a data de cada área; as regras de dado desatualizado (RN-ATU-003 e 004) seguem usando essa data. Editar deixa de contar como verificação: a área só é verificada pelo botão. Registros sem data por área herdam a verificação geral anterior. Substitui RN-ATU-002.
  36. Versão 0.8.14 (05/12/2026), pedido do dono do produto: (a) o ícone de verificar fica verde (verde da marca, `--brand-fg` sobre `--brand-bg`; o "ok" do Grin é verde-azulado e parece azul) quando a área foi verificada nos últimos 30 dias, com um pulso logo depois do clique; o ícone do cabeçalho fica verde quando todas as áreas estão em dia; (b) Duplicados entra na Revisão: o problema "Possível duplicado" tem a ação Comparar, que abre a comparação lado a lado do grupo (diálogo largo de 880 px, diferenças marcadas com `.cell-diff`, Abrir em cada registro) e "Não são duplicados", que tira o aviso do grupo inteiro. A tela Duplicados não volta para a barra lateral.
  37. Versão 0.8.15 (05/12/2026), pedido do dono do produto: (a) o protótipo usa a data real do navegador como "hoje" (antes era fixa em 08/10/2026, e a verificação gravava essa data); as idades dos dados de exemplo passam a contar até hoje; (b) cabeçalho do registro: logo abaixo do cargo e da empresa, o botão Verificar (ícone e texto; "Verificado", em verde, quando todas as áreas estão em dia) à esquerda e, à direita, Verificado em, Atualizado em e os demais dados do registro; Mais ações vira ícone no alto à direita, antes das setas de registro anterior e próximo.
  38. Versão 0.8.16 (05/12/2026), correções do dono do produto: (a) o lápis de cada área abre um formulário só com os campos daquela área ("Editar contato"), e erros de outras áreas não travam o salvar; (b) na pessoa, as abas Eventos e Comunidades ganham o lápis em cada linha: editar participação (papel, presença, observações) e editar participação na comunidade (papel, desde, saiu em); adicionar já existia; (c) o cabeçalho mostra uma data só, "Última atualização em" (a mais recente entre editar e verificar qualquer área), logo ao lado do botão Verificar; a dica lista a data de verificação de cada área; (d) em cada área, a ordem é: data de verificação, ícone de verificar, ícone de editar.
  39. Versão 0.8.17 (05/12/2026): nos cartões da aba Dados financeiros o valor aparece curto, como pede o Grin ("BRL 9,05 bi", "BRL 214,00 mi"), porque o valor inteiro era cortado na gaveta; o valor completo fica na dica do cartão e na tabela da métrica.
  40. Versão 0.8.18 (05/12/2026), escolha do dono do produto entre 4 modelos (A1): página inicial do Canis em `#/inicio`, aberta ao entrar e pelo logo da barra lateral. No centro da tela, na vertical e na horizontal: o logo, a busca (nome, e-mail, empresa, CNPJ ou cidade, com o tipo de registro ao lado) com os resultados logo abaixo, as buscas recentes e os atalhos para Pessoas, Empresas, Eventos, Comunidades, Soluções e Dados financeiros com o total de cada um. O Canis é antes de tudo a base de dados principal; a Revisão não aparece na página inicial, só na barra lateral. A paleta de comandos perde "Ir para Duplicados".
  41. Versão 0.8.19 (05/12/2026), correções do dono do produto: (a) a busca da página inicial já vem com o cursor; (b) o seletor de tipo ao lado da busca sai; os tipos (Tudo, Pessoas, Empresas, Eventos, Comunidades) aparecem como abas no alto dos resultados, com a quantidade de cada um, como num buscador; (c) toda troca de tela entra com o movimento do Grin (`grin-fade`), e a página inicial aparece com `grin-rise`; (d) "Dados financeiros" na barra lateral vira **Ranking** (`#/ranking`): a lista ganha a coluna Posição (lugar da empresa entre as que têm valor na mesma métrica e no mesmo ano, do maior para o menor), ordena por métrica, ano e posição, e mostra o valor logo depois da empresa. A aba Dados financeiros da empresa continua com esse nome.
  42. Versão 0.8.20 (05/12/2026), ajustes do dono do produto na página inicial: (a) a página ocupa só a altura da janela; com muitos resultados, a lista rola dentro do próprio painel, e a busca não sai do lugar ao digitar (atalhos e buscas recentes somem por transparência, sem mudar o layout); (b) os atalhos viram botões com borda, ícone e nome, sem o total, com resposta ao passar o mouse e ao clicar; (c) os resultados aparecem com abertura mais lenta do painel (260 ms) e cada linha entra em seguida, com um pequeno atraso entre elas.
  43. Versão 0.8.21 (05/12/2026): Ranking sai dos atalhos da página inicial e, na barra lateral, passa para o grupo Gestão, acima de Revisão. Na 0.8.22, Ranking volta ao ícone que Dados financeiros tinha (a troca de ícone na 0.8.19 não foi pedida).
  44. Versão 0.8.23 (05/12/2026), pedido do dono do produto: Ajuda > Limpar cache, como no Webb, primeiro no Grin 3.19 (`.menu-item[data-clear-cache]`, `clearCache()`, ícone `brush-cleaning`). Apaga a cópia da página guardada pelo navegador e recarrega; os dados salvos no navegador ficam. Laika (1.9.7) e Vezen (4.35.6) no Grin 3.19 com o mesmo item.
  45. Versão 0.8.24 (05/12/2026), correção: nas listas, a coluna de ações da linha (fixa à direita, 190 px) tinha fundo mesmo vazia e cobria as últimas colunas da tabela. Agora fica transparente e sem clique enquanto o mouse não está na linha; com o mouse, os botões aparecem com o fundo da linha.
  46. Versão 0.8.25 (05/12/2026), correção: com o menu de uma linha aberto (Mais), a linha continua destacada e os botões dela continuam visíveis, em vez de sumirem quando o mouse vai para o menu; menus não começam nem terminam com linha separadora vazia.
  47. Versão 0.8.26 (05/12/2026), escolha do dono do produto: os botões da linha (ver, editar, copiar, mais) aparecem com o mouse dentro da coluna do nome, à direita dela, em vez de ficarem numa coluna presa ao lado direito da tabela. A coluna de ações e os 190 px reservados para ela saem.
  48. Versão 0.8.29 (06/12/2026), pedido do dono do produto: dados de exemplo maiores e iguais aos do Laika. A base de exemplo, gerada sempre igual por `codigo/src/lib/exemplo/exemplo-base.js` (o Laika leva cópia idêntica), soma cerca de 400 empresas e 2.200 pessoas fictícias aos registros do Anexo A, com vínculos, receita e investimento em TI e datas de verificação espalhadas entre nunca, crítico, atenção e em dia. Os nomes gerados não se parecem entre si nem com os do Anexo A, para não criar duplicados falsos; cada nome completo aparece uma vez só (0.8.30). O navegador guarda só a diferença em relação ao exemplo (a base inteira passa de 2,7 MB, e o espaço do github.io é dividido entre as ferramentas), e o Limpar cache do Grin apaga essa diferença: o exemplo volta ao estado inicial.
  49. Versão 0.8.31 (06/12/2026), pedido do dono do produto: rodapé da barra lateral como o do Laika, com Histórico, Ajuda, tema claro ou escuro e Aparência. Histórico é uma lista de todas as alterações (sem os registros da migração do Sirius), das mais novas às mais antigas, com Quando, Registro, Módulo, Ação, Detalhe e Usuário, busca e filtros por módulo, usuário e ação; clicar na linha abre o registro.
  50. Versão 0.8.33 (06/12/2026), pedido do dono do produto: (a) colunas de número nunca ficam mais estreitas que o maior valor da página (antes o valor era cortado pela esquerda); a borda de redimensionar ficou maior e o duplo clique nela ajusta a coluna ao conteúdo; (b) Ranking abre pronto para comparar: filtro Métrica Receita líquida e Ano igual ao ano mais recente com valor, ordem por Posição, colunas Posição, Empresa, Valor, Moeda, Métrica, Ano, País e Confiança (Fonte, Saúde e Observações ficam no seletor de colunas). Sem filtro no endereço vale esse padrão; tirar todos os filtros grava f=[] e fica assim. As colunas do Ranking salvas antes no navegador foram descartadas uma vez para o padrão novo aparecer.
  51. Versão 0.8.34 (06/12/2026), pedido do dono do produto: a conta do usuário sai do rodapé da barra lateral e fica no canto superior direito de todas as telas. Na 0.8.36 virou só o avatar redondo, na linha do título, alinhado à margem direita da página, à direita das ações; nome e papel ficam no tooltip e no menu que ele abre.
  52. Versão 0.8.35 (06/12/2026), pedido do dono do produto: o filtro do Ranking traz os dados completos da empresa, com UF ou estado, Cidade, Categoria e Porte, além de País e Empresa. As mesmas quatro informações entram como colunas opcionais no seletor de colunas.
  53. Versão 0.8.37 (06/12/2026), escolha do dono do produto entre três opções (opção C): a conta do usuário fica na linha do título, à direita, com avatar, nome, papel e seta, e abre o menu do usuário. Exportar e a ação principal (Nova pessoa, Nova edição...) descem para a linha da busca, à direita, depois do botão Colunas. A linha do título fica só com o título e a conta.
  54. Versão 0.8.39 (14/12/2026), decisões do dono do produto: (a) a regra de tom do Grin vale para o Canis: textos da tela secos e impessoais, sem "você", sem imperativo e sem "ainda"; os textos do protótipo que a quebravam foram reescritos com o mesmo sentido (validações no formato "Falta o CNPJ.", estados vazios "Sem pessoas cadastradas.", resumo "2 campos com erro:"), e `codigo/tools/check-tone.cjs`, cópia do Grin 3.25, confere `src/ui` e `src/prototype` (`pnpm check:tone`); (b) a regra de página inicial do Grin vale para o Canis: o cabeçalho (título Canis) fica na posição de todas as telas, a 48 px do topo, e a busca e os atalhos ficam logo abaixo, alinhados à esquerda, sem centralizar na vertical e sem o logo; substitui a posição central do item 40; (c) Grin 3.25; a Ajuda fica como nas outras ferramentas, com Limpar cache sem a linha de explicação.
  55. Versão 0.8.41 (17/12/2026), pedido do dono do produto de 06/12/2026: Duplicados volta à barra lateral, no grupo Gestão logo abaixo de Revisão, como no Laika: grupos lado a lado com as diferenças marcadas, Pessoas e Empresas, filtro "Tipos de duplicado" (menu de escolha múltipla por nível, como Tipos de problema, com os escolhidos em chips) e "Não são duplicados" com Desfazer. Sai o diálogo "Comparar possíveis duplicados" da Revisão (item 36); a ação do aviso de duplicado passa a ser "Ver em Duplicados", que abre a tela só com o grupo do registro, num chip que se tira para ver todos. A mescla continua PROPOSTA (RN-DUP-004) e não entra sem decisão. Também saem os espaços em branco dentro das tabelas da tela, que geravam avisos do React no modo de desenvolvimento.
  56. Versão 0.8.42 (17/12/2026), decisões do dono do produto: (a) o Ranking compara empresas de um mesmo país, porque esses rankings se fazem dentro de uma cidade, um estado ou um país; um país fica sempre escolhido no filtro (Brasil por padrão), e a posição conta só os valores que passam pelos filtros, na mesma métrica, ano e país. Não há conversão de moeda. (b) Na base de exemplo, receita e investimento em TI das empresas da Colômbia e dos Estados Unidos passam para a escala da moeda delas (cotação aproximada e fixa, só para o exemplo); a mesma base vai para o Laika. (c) Sai o interruptor "registros de preenchimento" das Notas do protótipo e os 40 registros de preenchimento: a base de exemplo já tem volume.
  57. Versão 0.8.43 (17/12/2026), aprovado pelo dono do produto: ficha da edição e ficha da comunidade, no formato das fichas de pessoa e empresa (docs/15, 6.14 e 6.15). Edição: cabeçalho com série, datas, local, formato, status e contadores (participantes, presentes, empresas); abas Participantes (pessoa, empresa e cargo na data, papel, presença, aviso de executivo patrocinador sem patrocínio da empresa, editar e "Adicionar participante"), Empresas (valor restrito a Gestor e Administrador), Prêmios, Dados, Notas e Histórico. Comunidade: abas Membros (atuais e ex-membros recolhidos, editar e "Adicionar membro"), Dados, Notas e Histórico. "Nova edição" ganha o formulário na gaveta (antes mostrava aviso de etapa P2). Ficam para depois: mudar a presença de vários participantes de uma vez e remover participante.
  58. Versão 0.8.44 (17/12/2026), decisão do dono do produto: o Canis e o Laika funcionam exatamente igual nas telas que os dois têm (Revisão, Duplicados): mesmas ações, filtros, indicadores e ordem; a organização da interface pode variar conforme a finalidade de cada ferramenta; o Grin é a fonte do visual. Em cada diferença ficou a melhor versão das duas. No Canis entram, vindos do Laika: (a) a mescla (RN-DUP-004, agora DECIDIDO), com "Comparar e mesclar" no cartão do grupo e no aviso de duplicado, no lugar de "Ver em Duplicados"; (b) um aviso de duplicado por motivo, com o nível do motivo ("Duplicado: mesmo e-mail" Crítico; "Possível duplicado: ..." Atenção), e "Não é duplicado" só com os registros daquele motivo; (c) desfazer e refazer com pilha de 300 passos, Ctrl+Z e Ctrl+Shift+Z ou Ctrl+Y, e botões logo depois do título das listas (posição escolhida pelo dono do produto); (d) Revisão também com os registros só de Observação, e Observação no menu Tipos de problema; (e) identificação "Não disponível" com motivo substitui o aviso (sai o problema "Identificação não disponível"); o aviso sem identificação passa a "Empresa sem CNPJ" ou "Empresa sem identificação"; (f) ações "Trocar para Feminino/Masculino" no gênero diferente do nome e "Tirar da pessoa" e "Acrescentar na empresa" no relacionamento que a empresa não tem; (g) textos de Duplicados iguais aos do Laika. Vão do Canis para o Laika (1.15.0): botão Tipos de problema, coluna Ações rápidas e ordem por gravidade na Revisão.
  59. Versão 0.8.45 (18/12/2026), decisão do dono do produto de 17/12/2026: Segmento e Subsegmento no lugar da Categoria (RN-EMP-006). Os 20 segmentos oficiais, os subsegmentos, a tabela CNAE → subsegmento e a equivalência das categorias antigas ficam em `codigo/src/lib/segmentos.js`, o único lugar para mudá-los, com as instruções no começo; o Laika e o Webb têm o mesmo bloco, cada um com a sua cópia. A empresa guarda os ids e a CNAE principal, que não aparece na tela: ela indica o segmento que falta (Preencher pela CNAE) e avisa quando o escolhido é outro, que fica. Categoria antiga sem equivalente (Outros, Serviços, Manufatura, Setor Público, Governo) fica sem segmento, com o aviso Categoria antiga. Os mesmos avisos e ações no Laika 1.16.0. Empresas salvas no navegador antes da versão passam pela mesma equivalência. Corrigido: o switch Não divulga dados financeiros aparecia duas vezes em Editar classificação.
  60. Versão 0.8.46 (18/12/2026), pedido do dono do produto: no menu Filtro, o campo com filtro em uso mostra o que foi escolhido (por exemplo, "Brasil · Lista"), no lugar de "em uso". O mesmo no Laika 1.17.0, que também passa a ter o Histórico igual ao do Canis (tabela com busca e filtros).
  61. Versão 0.8.47 (18/12/2026), pedido do dono do produto: Grin 3.28. Ajuda deixa de ser o painel do Grin e vira uma página, último item do rodapé da barra lateral, depois de Aparência, com texto de documentação e índice à esquerda (`.with-toc.toc-start`): visão geral, uma seção por módulo, saúde e verificação, segmento e subsegmento, atalhos de teclado e Sobre (versão, autor, Grin, Código e documentação, Limpar cache). Igual no Laika 1.18.
  62. Versão 0.8.48 (18/12/2026), pedido do dono do produto: o Canis e o Vezen trocam de logo. O Canis passa a usar os quatro triângulos que eram do Vezen, na barra lateral e no ícone da aba; o Vezen 4.49.1 já usa os três triângulos que eram do Canis.
  63. Versão 0.8.49 (19/12/2026), pedido do dono do produto: células marcadas como numa planilha em todas as listas, iguais às do Laika (1.19) e do Vezen (4.52), com o componente do Grin 3.32 (`table[data-cells]`). Um clique marca a célula; arrastar ou Shift+clique marca um retângulo; o título marca a coluna, com todas as linhas dos filtros em uso; Ctrl+C copia em tabulações, com os números sem formato; o pé mostra a contagem ou a soma e a média. O clique na linha deixa de abrir o registro: ele abre pelo nome, pelo clique duplo ou com Enter. O ícone ao lado do título ordena. Sem permissão de exportar, a coluna marcada cobre só a página, para a cópia não valer como exportação.
  64. Versão 0.8.50 (19/12/2026), pedido do dono do produto, em teste: os ícones que apareciam sobre o nome ao passar o mouse (item 47) saem, porque atrapalhavam a marcação das células. As ações da linha ficam no menu do botão direito, em qualquer célula, junto com a cópia das células marcadas. Um clique com o botão direito fora do bloco marcado marca antes a célula. Só no Canis por enquanto; se aprovado, o comportamento vai para o Grin.
  65. Versão 0.8.51 (19/12/2026), pedido do dono do produto: "Verificar tudo e ir para o próximo", e o atalho Alt+Enter, ficam só na ficha aberta pela Revisão. Nas outras listas o rodapé da ficha mostra só a posição: o Canis é uma base de dados, não uma ferramenta de limpeza, e as telas de consulta não empurram a pessoa a verificar em sequência.
  66. Versão 0.8.52 (19/12/2026), pedido do dono do produto: "Verificar tudo e ir para o próximo" e Alt+Enter saem também da Revisão (revê o item 65), que já tem as ações próprias para resolver cada problema.
  67. Versão 0.8.53 (19/12/2026), pedido do dono do produto: o menu do botão direito (item 64) fica só com ver, editar e copiar células. Arquivar, inativar, desvincular, verificar e as demais ações continuam na ficha. O menu abre sem animação, e saúde e duplicados passam a ser calculados só quando os dados mudam, não a cada desenho da tela: a abertura caiu de cerca de 340 ms para cerca de 40 ms.
  68. Versão 0.8.54 (19/12/2026), pedido do dono do produto: nas listas, o nível da coluna Saúde deixa de ser botão, porque o painel atrapalhava a marcação das células. O clique só marca a célula; com o ponteiro parado por meio segundo, a lista de problemas aparece só para leitura. As ações de cada problema ficam na ficha, em Problemas, e na Revisão.
  69. Versão 0.8.55 (20/12/2026), pedido do dono do produto: o menu do botão direito não mostra mais o nome do registro; a linha inteira do clique fica com um fundo leve enquanto o menu está aberto. Na Revisão, a coluna Ações rápidas não aparece para o Leitor, que não edita e a via vazia.
  70. Versão 0.8.56 (20/12/2026), pedido do dono do produto: Grin 3.33. Depois da cópia, os traços da borda correm em volta das células marcadas, como no Excel, também na cópia pelo menu do botão direito.
  71. Versão 0.8.57 (20/12/2026), pedido do dono do produto: o menu do botão direito e a coluna Saúde sem clique (itens 64 a 69) passam para o Grin 3.34 e, com ele, para o Laika 1.20.0 e o Vezen 4.53.0. O Canis usa o menu do Grin no lugar do próprio.
  72. Versão 0.8.58 (20/12/2026), pedido do dono do produto: com células de várias linhas marcadas, Ver, Editar e Abrir no menu do botão direito levam o nome do registro em que o clique caiu (Ver Adriana Costa). Com uma linha só, o menu continua sem o nome e a linha fica marcada (item 69).
  73. Versão 0.8.59 (20/12/2026), pedido do dono do produto: a coluna de ações (Ações rápidas na Revisão, Ações no Arquivo) é sempre a última, mesmo com a ordem das colunas mudada. No meio da tabela, partia em dois um bloco de células marcadas. O mesmo no Laika 1.21.0, com a coluna presa à direita.
  74. Versão 0.8.60 (20/12/2026), decisão do dono do produto: as Ações rápidas ficam congeladas e saem da Revisão do Canis e do Laika (1.23.0). Motivo: quase todas pedem uma decisão (o registro certo ao mesclar, o valor certo ao trocar) e as que sobram não justificam uma coluna. As ações de cada problema continuam na ficha do registro. A coluna Ações do Arquivo (Restaurar) não muda. Só voltam a pedido dele.
  75. Versão 0.8.61 (20/12/2026), layout aprovado pelo dono do produto: o registro em página inteira (pessoa, empresa, evento, comunidade) usa o componente Registro em página inteira do Grin 3.38 (`.record-page`). Barra no alto com a volta à lista à esquerda e, à direita, a posição na lista (2 de 2.154), as setas, Mais ações, Abrir em painel lateral e Fechar (volta à lista). Cabeçalho em duas colunas: avatar de 56 px (quadrado para empresas), nome, selos e linha de contexto à esquerda; dados do registro (Última atualização em, Porte, Contatos no Canis, com a ajuda ⓘ) e Verificar à direita. Abas, conteúdo e rodapé na mesma margem. A página aberta a partir da lista anda pela lista, como o painel: setas e Alt+↑ ↓. A conta do usuário fica escondida enquanto a página está aberta (cobria os botões da barra). No celular, os dados e Verificar descem para baixo do nome e a posição vai para o rodapé. O painel lateral não muda.
  76. Versão 0.8.62 (20/12/2026), pedido do dono do produto: o cabeçalho da empresa (painel e página inteira) deixa de mostrar Contatos no Canis, que repetia o número da aba Pessoas. O número continua na aba Pessoas e na coluna e no filtro da lista de empresas.
  77. Versão 0.8.63 (22/12/2026), pedido do dono do produto: o cabeçalho de pessoas e empresas (painel e página inteira) deixa de mostrar Última atualização e Porte, que já estão na ficha (o porte no bloco Classificação, as datas em cada área e no Histórico). O botão Verificar sai do cabeçalho e vira Verificar tudo, primeiro item do menu Mais ações, só para quem edita. A verificação de cada área continua no ícone ao lado do título dela. O mesmo vale no Laika 1.29.0.
  78. Versão 0.8.64 (22/12/2026), pedido do dono do produto (a ficha do Canis e a do Laika são o mesmo componente e ficam idênticas): o menu Mais ações e os demais menus usam o item de menu do Grin, como no Laika (texto de 14 px, linha de 34 px, 260 px de largura no registro); o link do Site tem o tamanho dos demais valores. O Laika 1.30.0 passa a usar os selos de relacionamento do Canis, com ícone, e o Site como link.
  82. Versão 0.8.67 (22/12/2026): botões feitos à mão passam ao .btn do Grin (classe em vez de estilo em linha): os de cada bloco (verificar, editar), Fechar, Abrir em página inteira, páginas da lista, sugestões e ações em lote; a ajuda (i) usa o .help-button do Grin. Com isso, hover, transição de 140 ms, cantos e ícones iguais aos do resto e do Laika. O estado verificado usa o estado ligado do Grin (aria-pressed): fundo e ícone verdes, com pulso e anel ao clicar. Regra nova, nas duas ferramentas: botão ligado mantém a cor com o mouse em cima (levar ao Grin). Igual no Laika 1.33.0.
  81. Versão 0.8.66 (22/12/2026): na ficha da pessoa, o bloco Afiliação passa a se chamar Empresa e cargo (Afiliação fica só como campo) e o relacionamento da pessoa sai dele para um bloco próprio, Relacionamento, com o campo Tipo, a ajuda e, abaixo, o relacionamento da empresa (A empresa: ...). O bloco sempre aparece, com — quando vazio. No formulário, a mesma divisão; a área de verificação Relacionamento entra depois de Empresa e cargo. Igual no Laika 1.32.0. A regra RN-PES-012 (Crítico) não muda.
  80. Versão 0.8.65 (22/12/2026): ficha igual à do Laika 1.31.0: Verificar tudo como ícone à esquerda de Mais ações (sai do menu); ícones do cabeçalho com 18 px; imagem com 52 px; subtítulo único em cinza (empresa: razão social · identificação · país; pessoa: cargo · empresa), 10 px abaixo do título; aba Dados financeiros passa a Financeiro; Eventos da empresa conta as edições da empresa e das pessoas dela, sem repetir; aba Eventos com títulos curtos (Participações, Pessoas em eventos) e sem descrição; listas vazias com Nenhum(a)... Selo Patrocinador em azul. No cabeçalho saem os selos de evento; entra um só ícone verde de prêmio (empresa e pessoa), com a lista dos prêmios ao passar o mouse.
  79. Versão 0.8.64 (22/12/2026): o Canis valida nome, e-mail, identificação, site e LinkedIn com as funções de `src/lib/regras/regras.js` (D-58), em vez de cópias próprias em `canis-core.js`. Os textos das regras passam a ser os do Laika, impessoais como pede o Grin. Efeito novo: CNPJ com 11 a 13 dígitos avisa que o Excel pode ter tirado os zeros. Comparação dos critérios em `docs/18`.
- **Em aberto, sem decisão:** barra superior (o Grin não a usa nas telas de um app), paleta de comandos, o conversor `tools/dc-to-tsx.py` (a partir da etapa em que a tela for reescrita com classes do Grin, ele deixa de servir) e quais elementos do Canis vão para o Grin (filtros com operadores, paleta de comandos, indicador de saúde, campos com máscara, campo de data, busca com criação, recursos da tabela, painéis empilhados).
- **Afeta:** `CLAUDE.md`, 05 §9, `codigo/src/app/`, `codigo/src/grin/`. Relacionadas: D-38, D-57.
