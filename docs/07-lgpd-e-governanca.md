# 07. LGPD e governança

Status geral: **PROPOSTO (D-41 a D-43); D-44 DECIDIDO em 13/10/2026.** Este arquivo registra requisitos de produto e engenharia. Não é parecer jurídico: base legal, textos e prazos devem ser validados pelo jurídico ou pelo encarregado da empresa (Q-10).

## 1. Contexto
- Nome, e-mail corporativo, telefone, cargo e LinkedIn de um contato são dados pessoais, mesmo em contexto B2B. O CNPJ e os dados da empresa não são.
- Cada Pessoa no Canis é um titular de dados. A empresa organizadora é a controladora.
- A ANPD comunicou em 2024 um guia sobre legítimo interesse, com teste de balanceamento em três fases: finalidade, necessidade, e balanceamento com salvaguardas. Essa base legal não se aplica a dados sensíveis.

## 2. Regras

**RN-LGP-001 Base legal.** O tratamento de dados de contato no Canis se apoia em legítimo interesse, com o teste de balanceamento documentado antes do lançamento. Status: PROPOSTO (D-41), validar com jurídico.

**RN-LGP-002 Finalidades.** Relacionamento com empresas e pessoas para organização de eventos, patrocínio, comunidades, convites e histórico de participação. Uso fora dessas finalidades exige nova avaliação. Status: PROPOSTO (D-41).

**RN-LGP-003 Dados fora do Canis.** O Canis não armazena:
- dados sensíveis, incluindo saúde (restrições alimentares, necessidades de acessibilidade), religião, origem racial, opinião política, filiação sindical, biometria;
- CPF, RG e outros documentos pessoais;
- endereço residencial e data de nascimento.

Se a operação de eventos precisar desses dados (por exemplo, para credenciamento ou alimentação), eles ficam na ferramenta de inscrição, com base legal própria. Status: PROPOSTO (D-41). Remove o CPF citado na seção de duplicidade da v0.1.

**RN-LGP-004 Minimização.** Só entram campos com uso definido. Gênero é opcional, com finalidade de saudação e diversidade (D-16). Celular é opcional (Q-19). Status: PROPOSTO (D-16, D-41).

**RN-LGP-005 Não contatar.** Quando o titular pede para não ser contatado (oposição):
- a pessoa recebe a marca "Não contatar", com data, origem e motivo;
- fica fora de exportações e ações em lote por padrão;
- o pedido é atendido com prontidão e registrado como solicitação do titular.

Status: PROPOSTO (D-42).

**RN-LGP-006 Lista de supressão.** Quando uma pessoa é excluída a pedido do titular ou por oposição, o e-mail normalizado vira um hash com chave secreta e entra na lista de supressão. Cadastros e importações com esse e-mail são bloqueados com a mensagem "Este contato pediu para não ser cadastrado." O e-mail em si não fica guardado. Status: PROPOSTO (D-42).

**RN-LGP-007 Direitos do titular.**

| Direito | Como o Canis atende | Release |
|---|---|---|
| Confirmação e acesso | Exportar todos os dados da pessoa em um arquivo. No R1, feito manualmente pelo Admin | R2 |
| Correção | Edição normal do registro | R1 |
| Anonimização ou eliminação | Exclusão permanente com supressão (RN-ARQ-004) | R1 |
| Oposição | "Não contatar" (RN-LGP-005) | R1 |
| Informação sobre compartilhamento | Resposta pelo encarregado, com base no registro de operações | Processo |

Toda solicitação entra no registro de solicitações (tipo, data de recebimento, canal, responsável, data de conclusão). No R1, o registro pode ser uma planilha controlada pelo Admin. No R2, fica no Canis (RF-LGP-004). Prazos de resposta a validar com o jurídico. Status: PROPOSTO (D-42).

**RN-LGP-008 Retenção.** Pessoas sem verificação e sem nenhuma participação em eventos há N anos entram na fila de revisão com o problema "Candidato a eliminação". Um Gestor decide entre confirmar os dados, arquivar ou pedir exclusão ao Admin. Não há exclusão automática. Valor de N: ABERTO (Q-16), proposta inicial de 5 anos. Status: PROPOSTO (D-43).

**RN-LGP-009 Dados reais fora da produção.** Ambientes de desenvolvimento e homologação usam dados anonimizados. Dados pessoais reais não são enviados a ferramentas de IA, nem em prompts, nem em arquivos de exemplo. Amostras do Sirius compartilhadas para análise devem ser anonimizadas ou ter os dados pessoais ocultos. Status: PROPOSTO.

**RN-LGP-011 Avisos de alteração.** Os avisos por e-mail (D-52) vão só para usuários do Canis e mostram apenas os campos que o destinatário pode ver. Status: PROPOSTO.

**RN-LGP-010 Localização dos dados.** Preferência por hospedagem em região no Brasil (São Paulo). Se algum serviço armazenar dados pessoais fora do país, a transferência internacional precisa de avaliação do jurídico. Status: PROPOSTO (D-45, Q-11).

## 3. Auditoria
**DECIDIDO em 13/10/2026 (D-44).** Obrigatória desde o R1. Na v0.1 era "opcional, mas recomendada", o que conflitava com as regras de atualidade e com a exigência de permissões auditáveis.

**RN-AUD-001 O que é registrado.**

| Evento | Detalhe |
|---|---|
| Criação, edição | Campo, valor anterior, valor novo |
| Mudança de status e motivo | Inclui arquivar, restaurar, desfazer |
| Vínculos | Criar, encerrar, trocar de empresa |
| Participações e empresas em eventos | Criar, alterar, remover |
| Confirmação de dados | "Confirmar dados" e edições que atualizam "Verificado em" |
| Exceções de validação | Justificativas de e-mail pessoal e de domínio |
| Importações | Arquivo, opções, contagens, usuário |
| Exportações | Módulo, filtros, colunas, número de linhas, usuário |
| Acesso | Entrada, falha de entrada, saída, redefinição de credencial |
| Administração | Convites, mudanças de papel, desativações, mudanças em listas e limites |
| Exclusão permanente | Tipo e código do registro, sem dados pessoais |
| Solicitações de titulares | Tipo, datas, responsável |

**RN-AUD-002 Imutável.** A aplicação só insere registros de auditoria. Não existe edição nem exclusão pela interface ou pela aplicação.

**RN-AUD-003 Visibilidade.** Aba Histórico de cada registro para Gestor e Admin. Consulta geral de auditoria só para Admin.

**RN-AUD-004 Retenção da auditoria.** Proposta: 5 anos. Validar com o jurídico.

**RN-AUD-005 Volume.** Com o volume do Canis, a tabela de auditoria cresce rápido e é particionada por mês (ver 09).

## 4. Incidentes de segurança
**DECIDIDO em 13/10/2026 (D-44).**
- A Resolução CD/ANPD nº 15/2024 exige comunicar à ANPD e aos titulares afetados em até três dias úteis após saber que o incidente atingiu dados pessoais. Para agentes de pequeno porte, o prazo é contado em dobro (Q-10).
- Esse prazo só é viável com auditoria, logs de acesso, backups testados e um roteiro pronto.

Roteiro mínimo (documento separado, a escrever antes do lançamento):
1. Detectar e registrar data e hora do conhecimento.
2. Conter: bloquear acessos, revogar sessões e chaves.
3. Avaliar: quais dados, quantos titulares, qual risco.
4. Comunicar: ANPD e titulares no prazo, via encarregado.
5. Corrigir e registrar lições aprendidas.

## 5. Documentos a produzir antes do lançamento
- [ ] Teste de balanceamento do legítimo interesse (RN-LGP-001).
- [ ] Entrada no registro de operações de tratamento.
- [ ] Aviso de privacidade no site da empresa cobrindo contatos de eventos.
- [ ] Procedimento de atendimento a titulares (RN-LGP-007).
- [ ] Política de retenção (RN-LGP-008, RN-AUD-004).
- [ ] Roteiro de resposta a incidentes (seção 4).
- [ ] Nomeação ou confirmação do encarregado (Q-10).
