# 08. Importação e exportação

Status geral: **PROPOSTO (D-30 a D-32).** Regra da v0.1 mantida: a importação aceita a mesma estrutura de colunas da exportação.

## 1. Formatos
| Formato | Importar | Exportar | Release |
|---|---|---|---|
| CSV | ✓ | ✓ | MVP |
| XLSX | ✓ | ✓ | MVP |
| PDF | | ✓ | R2 |
| Markdown | | fora de escopo (D-30) | |

- PDF e Markdown não são aceitos na importação: não é possível ler tabelas desses formatos com confiabilidade. Isso resolve a contradição da v0.1.
- CSV exportado usa ponto e vírgula como separador e UTF-8 com BOM, para abrir corretamente no Excel em português. Opção de vírgula para outras ferramentas.
- CSV importado: separador e codificação detectados automaticamente, com confirmação na tela.

## 2. Layout de colunas
Cabeçalhos em português, sem acentos, em minúsculas. Colunas marcadas "só exportação" são ignoradas na importação. As colunas importáveis também estão em `src/lib/regras/regras.js` (CAMPOS), a fonte usada pelo Canis; o teste das regras compara as duas (D-58).

### Pessoas
| Coluna | Observação |
|---|---|
| `codigo` | Se preenchido na importação, identifica o registro existente |
| `nome`, `sobrenome`, `email` | Obrigatórios (D-09) |
| `afiliacao` | "Empresa" ou "Sem empresa". Vazio sem empresa informada vira Pendente |
| `empresa_codigo` | Referência preferencial à empresa |
| `empresa_pais`, `empresa_identificacao_tipo`, `empresa_identificacao` | Referência alternativa |
| `empresa_nome` | Última alternativa: aceito só se corresponder a exatamente uma empresa |
| `cargo`, `tipo_cargo`, `nivel` | Cargo obrigatório quando há empresa |
| `relacionamento` | Um ou mais da lista de relacionamentos, separados por vírgula. Cada um precisa existir na empresa (RN-PES-012) |
| `idioma`, `alcance`, `telefone_comercial`, `celular`, `linkedin` | |
| `genero` | Feminino, Masculino, Outro, Prefiro não informar |
| `nao_contatar` | Só exportação, e só quando um Gestor inclui esses registros |
| `status`, `motivo_status` | |
| `resumo` | |
| `verificado_em`, `atualizado_em`, `saude` | Só exportação |

### Empresas
| Coluna | Observação |
|---|---|
| `codigo` | Identifica o registro existente |
| `nome_comercial`, `razao_social`, `pais`, `tipo_relacionamento` | Obrigatórios (D-09). `tipo_relacionamento` aceita um ou mais valores, separados por vírgula (RN-EMP-007) |
| `segmento`, `subsegmento` | Opcionais. Valor que não está na lista gera erro. Categoria da lista antiga do Sirius vira o segmento equivalente, mostrado na simulação; sem equivalente, a empresa entra sem segmento e com o aviso Categoria antiga. A coluna antiga `categoria` é lida como `segmento` (RN-EMP-006) |
| `cnae` | Opcional. CNAE principal (7 dígitos; a CIIU da Colômbia, 4). Guardada como ligação: indica o segmento quando ele falta e avisa quando o informado é outro (RN-EMP-006) |
| `identificacao_tipo`, `identificacao`, `identificacao_status`, `motivo_sem_identificacao` | Opcionais: empresa sem identificação entra com advertência (RN-EMP-001, 21/10/2026). Formato e unicidade: RN-EMP-002 a RN-EMP-005 |
| `site`, `dominios_email`, `descricao`, `resumo` | Domínios separados por vírgula |
| `porte`, `porte_ano` | |
| `nao_divulga_financeiro` | Sim ou Não. No relatório do Sirius, o “✗” da coluna Não Divulga Dados Financeiros vale Sim (D-17) |
| `logradouro`, `numero`, `complemento`, `bairro`, `cidade`, `uf_estado`, `cep` | UF do Brasil pela sigla ou pelo nome do estado, por exemplo PR ou Paraná (RN-FMT-002) |
| `telefone`, `linkedin`, `status`, `motivo_status` | |
| `contatos_no_canis`, `verificado_em`, `atualizado_em`, `saude` | Só exportação |

### Dados financeiros (arquivo separado)
Um valor por empresa, métrica e ano (RN-EMP-008, D-17).

| Coluna | Observação |
|---|---|
| `empresa_codigo`, `empresa_pais`, `empresa_identificacao_tipo`, `empresa_identificacao`, `empresa_nome` | A empresa do valor, como nas pessoas: pelo código; sem ele, por país, tipo e identificação; sem identificação, pelo nome |
| `metrica` | Receita líquida, Faturamento bruto, Investimento em TI (CAPEX e OPEX), Investimento em TI (CAPEX) |
| `ano`, `valor` | Ano com 4 dígitos. Valor no formato brasileiro, por exemplo 1.200.000,00; a leitura usa as regras compartilhadas, que também aceitam ponto decimal, moeda antes do número e "mil", "mi" e "bi" |
| `moeda` | Código, por exemplo BRL. Vazia, a do país da empresa (Q-20) |
| `fonte`, `confianca` | Obrigatórias (D-17). Do Sirius: "Migração Sirius" e Baixa (10) |
| `observacoes` | |

### Soluções (arquivo separado)
`empresa_codigo` (ou país, tipo e identificação), `nome`, `categoria`, `descricao`, `status`.

### Participações
`edicao_codigo`, `pessoa_codigo` ou `email`, `papel`, `status_presenca`, `observacoes`.

### Valores de listas controladas
Comparados pelo rótulo, sem diferenciar acentos e maiúsculas. Valor desconhecido gera erro na linha, com a lista de valores aceitos (em Segmento e Subsegmento, sem a lista, que é longa; RN-EMP-006). Nas colunas com vários valores (`tipo_relacionamento` e `relacionamento`), cada valor é comparado, e ponto e vírgula ou quebra de linha também separam valores.

## 3. Fluxo de importação
**PROPOSTO (D-31). Release R2.** Só Gestores importam (06).

1. **Enviar arquivo.** Até 50.000 linhas ou 20 MB por arquivo.
2. **Mapear colunas.** Mapeamento automático pelo cabeçalho, editável. O mapeamento pode ser salvo como modelo. Modelos de arquivo vazios ficam disponíveis para download.
3. **Simular (dry run).** Nada é gravado. A tela mostra:

| Contagem | Significado |
|---|---|
| Novos | Serão criados |
| Existentes | Já existem, tratados conforme a opção do passo 4 |
| Com erro | Rejeitados, com motivo por linha |
| Duplicados no arquivo | Repetidos dentro do próprio arquivo: só a primeira ocorrência é considerada |
| Bloqueados por supressão | E-mails na lista de supressão (RN-LGP-006) |
| Com aviso | Serão gravados com aviso (possível duplicado, e-mail de função) |

4. **Escolher o tratamento de existentes.**

| Opção | Efeito | Quem |
|---|---|---|
| Pular existentes (padrão) | Não altera registros existentes | Gestor |
| Preencher campos vazios | Só completa campos em branco do registro existente | Gestor |
| Sobrescrever campos informados | Substitui valores pelos do arquivo, nas colunas presentes | Gestor |

   Caixa opcional "Dados verificados na fonte": atualiza "Verificado em" dos registros tocados (RN-ATU-002). Desmarcada por padrão.

5. **Confirmar.** A importação roda em segundo plano. O usuário pode sair da tela.
6. **Resumo.** Contagens finais, link para os registros criados e **arquivo de erros para download**: as linhas originais com uma coluna `erros`, prontas para corrigir e reenviar.

## 4. Regras de correspondência
| Entidade | Como o registro existente é encontrado |
|---|---|
| Pessoa | `codigo`. Se vazio, e-mail atual ou histórico |
| Empresa | `codigo`. Se vazio, país, tipo e identificação |

- Nome de empresa semelhante a outra existente não bloqueia: a empresa é criada com aviso de possível duplicado (RN-DUP-002).
- Empresa sem código e sem identificação não tem como ser encontrada: entra como nova, com o mesmo aviso quando o nome se parece com o de outra (RN-EMP-001, RN-DUP-002).
- Referência de empresa ambígua (nome igual a mais de uma empresa) gera erro na linha.
- Empresa do Brasil (ou sem país) sem tipo de identificação: a identificação é tratada como CNPJ, como nas regras compartilhadas. Decidido em 20/10/2026, por delegação (D-10).
- Todo registro criado ou alterado recebe origem `import:IMP-000078` (02, campos comuns).
- As validações de cadastro valem igualmente na importação (03). Exceções de e-mail pessoal não podem ser concedidas em massa.

## 5. Desfazer importação
**PROPOSTO, R2.** Durante 24 horas, um Gestor pode desfazer uma importação: registros criados por ela são arquivados com motivo "Importação desfeita". Alterações em registros existentes não são revertidas automaticamente, mas ficam listadas na auditoria para correção.

## 6. Exportação
**PROPOSTO (D-32). Release R1.**

| Regra | Detalhe |
|---|---|
| Escopo | O usuário escolhe "Visualização atual" (filtros, colunas visíveis e ordenação) ou "Tabela completa" (todas as colunas do layout, todos os registros não arquivados). Atende à v0.1 |
| Permissão | Só usuários com permissão de exportar. Campos restritos são removidos (RN-ACE-005) |
| Não contatar | Fora por padrão. Só Gestor inclui, marcando a opção |
| Arquivados | Exportados apenas a partir da área Arquivo, por Admin |
| Tamanho | Até 10.000 linhas: download imediato. Acima: processamento em segundo plano, aviso ao terminar e link válido por 24 horas |
| Limite do XLSX | Uma planilha comporta até 1.048.576 linhas. Acima disso, apenas CSV |
| Reautenticação | "Tabela completa" exige autenticação recente (06) |
| Auditoria | Toda exportação registra usuário, módulo, filtros, colunas e número de linhas (RN-AUD-001) |
| Nome do arquivo | `canis_pessoas_2026-09-25_1530.xlsx` |
| PDF (R2) | Visualização atual, até 1.000 linhas, orientação paisagem, cabeçalho com filtros aplicados, data e usuário |

## 7. Critérios de aceite
- **RF-IMP-001 CA-1** Dado um arquivo com 100 linhas, sendo 90 válidas, 5 com e-mail pessoal e 5 repetidas dentro do arquivo, quando o Gestor simula, então vê 90 novos, 5 com erro e 5 duplicados no arquivo, e nada é gravado.
- **RF-IMP-001 CA-2** Dado a importação confirmada, quando termina, então o arquivo de erros tem exatamente as 10 linhas rejeitadas, com as colunas originais e o motivo.
- **RF-IMP-001 CA-3** Dado uma linha com e-mail de pessoa excluída a pedido do titular, quando simulada, então aparece em "Bloqueados por supressão" e nunca é gravada.
- **RF-IMP-001 CA-4** Dado a opção "Pular existentes", quando uma linha corresponde a um registro existente com cargo diferente, então o registro existente não muda.
- **RF-EXP-001 CA-1** Dado uma lista filtrada pelo segmento Utility com 3 colunas visíveis, quando o usuário exporta "Visualização atual" em XLSX, então o arquivo tem só as pessoas filtradas e só as 3 colunas.
- **RF-EXP-001 CA-2** Dado um Leitor, então a opção Exportar não aparece, e uma requisição direta ao servidor é recusada.
- **RF-EXP-001 CA-3** Dado uma exportação de 200.000 linhas em XLSX, quando solicitada, então roda em segundo plano e o usuário é avisado ao terminar.

## 8. Laika (antes Canis Lite)
O Laika, que nasceu como Canis Lite, é um projeto à parte desde 29/10/2026, com repositório e documentação próprios: abre, limpa e exporta planilhas no layout da seção 2. Os arquivos que ele gera e as diferenças de uso estão na documentação dele (D-58).
