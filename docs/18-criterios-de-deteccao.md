# 18. Critérios de detecção e classificação de problemas

Lista completa dos critérios com que o Canis e o Laika detectam e classificam problemas nos dados, com o nível de cada um e a ferramenta que o aplica. Levantada do código em 22/12/2026 (Canis 0.8.63, Laika 1.29.0).

## 1. Princípio

O Canis é a ferramenta geral. O Laika é uma subferramenta derivada do Canis, dedicada a detectar e limpar problemas num arquivo. O critério de detecção e a classificação devem ser os mesmos nas duas. Onde ainda não são, a diferença está listada na seção 6, com o que falta decidir.

O que só existe no Laika é refinamento da subferramenta e entra no Canis quando o dono do produto decidir. O que só existe no Canis depende do banco de dados (histórico, verificação, vínculos ao longo do tempo) e não se aplica a um arquivo.

Consultas a fontes externas (Receita Federal e outras APIs) não são critério de detecção do Canis nem do Laika. Ficam no Webb e entram no Canis quando decidido.

## 2. Níveis

| Nível | Canis | Laika |
|---|---|---|
| Crítico | O formulário e a importação recusam; num registro já salvo, entra na saúde do registro e na Revisão | A linha passa, e o problema conta no aviso antes de exportar |
| Atenção | Aceita e sinaliza na saúde do registro | Aceita e sinaliza |
| Observação | Nota; não conta como problema | Nota; não conta como problema |

O nível de um registro, ou de uma linha, é o mais grave entre os seus problemas. Os rótulos são os mesmos nas duas ferramentas (Crítico, Atenção, Observação).

## 3. Onde está o código

| Parte | Canis | Laika |
|---|---|---|
| Regras compartilhadas: listas, validação de valor, pessoa, empresa, dados financeiros, duplicados | `codigo/src/lib/regras/regras.js` | Cópia no bloco `<script id="regras">` do `index.html` |
| Validação no formulário | `src/prototype/canis-core.js` (`validateName`, `emailOk`, `validatePhone`, `validateIdent`, `normSite`, `normLinkedIn`) e `canis-forms.js` | Não há formulário com bloqueio; o editor da ficha mostra os mesmos problemas das regras compartilhadas |
| Saúde do registro e Revisão | `canis-core.js` (`PROB`, `healthPessoa`, `healthEmpresa`, `healthFin`) | `verificarLinha` e as funções do bloco de regras |

**Desde a 0.8.64** o Canis valida nome, e-mail, identificação, site e LinkedIn com as funções de `regras.js` (`erroNome`, `emailOk`, `erroIdent`, `erroSite`, `erroLinkedIn`); os textos de `regras.js` são os mesmos nas duas, menos as métricas financeiras (item 6). **Ainda:** o Canis não roda as funções de validação de `regras.js` (`problemasDoValor`, `problemasDaPessoa`, `problemasDaEmpresa`, `problemasDoFinanceiro`). Usa de `regras.js` só segmentos, CNAE e gênero; o resto são validadores próprios em `canis-core.js`, com a mesma intenção. Os textos e os critérios podem se separar sem que um teste acuse. Ver a seção 6, item 1.

## 4. Critérios das duas ferramentas

"Canis" diz onde o critério age: **F** no formulário e na importação (recusa ou avisa ao salvar), **S** na saúde do registro e na Revisão.

### 4.1 Valores de um campo

| Critério | Nível | Canis | Laika | Exemplo |
|---|---|---|---|---|
| Nome fora da regra: menos de 2 letras, números ou símbolos | Crítico | F; S como "Dado legado inválido" | "Nome fora da regra" | `An4` |
| E-mail inválido | Crítico | F; S como "Dado legado inválido" | "E-mail inválido" | `ana.lima` |
| Identificação inválida (CNPJ com dígito verificador, NIT, RUT) | Crítico | F; S como "Dado legado inválido" | "Identificação inválida" | CNPJ com dígito errado |
| Valor fora da lista controlada | Crítico | F (o campo é uma lista) | "Valor fora da lista" | Relacionamento `Pesquisa` |
| Valor novo em lista aberta | Observação | F (entra como valor novo) | "Valor novo na lista" | |
| E-mail de função (contato@, vendas@…) | Atenção | S | "E-mail de função" | `contato@empresa.com` |
| Telefone a conferir (quantidade de dígitos) | Atenção | F | "Telefone a conferir" | `123` |
| CEP inválido | Atenção | F | "CEP inválido" | `8010000` |
| UF inválida | Atenção | F | "UF inválida" | `XX` |
| Site inválido | Atenção | F | "Site inválido" | `abc` |
| LinkedIn fora do padrão | Atenção | F | "LinkedIn fora do padrão" | `facebook.com/ana` |
| Domínio de e-mail da empresa inválido | Atenção | F | "Domínio inválido" | `empresa` |
| CNAE inválida | Atenção | F | "CNAE inválida" | `62.01-5` |
| Ano do porte inválido | Atenção | F | "Ano inválido" | `99` |
| Código fora do padrão (PES-000123, EMP-000123) | Atenção | gerado pelo sistema | "Código fora do padrão" | `PES-12` |
| Nome todo em maiúsculas | Observação | S | "Nome em maiúsculas" | `ANA` |

### 4.2 Pessoa

| Critério | Nível | Canis | Laika |
|---|---|---|---|
| Pessoa sem nome | Crítico | F (obrigatório) | "Pessoa sem nome" |
| Relacionamento que a empresa da pessoa não tem | Crítico | S | "Relacionamento que a empresa não tem" |
| Gênero diferente do nome (Censo 2010 do IBGE, 95% ou mais) | Atenção | S | "Gênero diferente do nome" |
| E-mail pessoal (gmail, hotmail e outros 19 domínios) | Crítico no Laika; no Canis, F recusa sem autorização | F | "E-mail pessoal" |
| Afiliação | ver 6.3 | S "Afiliação Pendente" | "Afiliação a revisar" |

### 4.3 Empresa

| Critério | Nível | Canis | Laika |
|---|---|---|---|
| Empresa sem razão social | Crítico | F (obrigatório) | "Empresa sem razão social" |
| Empresa sem relacionamento | Crítico | F (obrigatório) | "Empresa sem relacionamento" |
| Empresa sem CNPJ / sem identificação (Não disponível com motivo, fora do Brasil, substitui o aviso) | Atenção | S | "Empresa sem CNPJ" |
| Categoria antiga de segmento, do Sirius | Atenção | S | "Categoria antiga" |
| Subsegmento de outro segmento | Atenção | F (o subsegmento depende do segmento) | "Subsegmento de outro segmento" |
| Segmento pela CNAE (CNAE sem segmento) | Observação | S | "Segmento pela CNAE" |
| Segmento diferente da CNAE | Observação | S | "Segmento diferente da CNAE" |

### 4.4 Dados financeiros

| Critério | Nível | Canis | Laika |
|---|---|---|---|
| Valor sem ano | Crítico | F | "Valor sem ano" |
| Ano fora de 1990 até o ano atual | Crítico | F; S | "Ano inválido" |
| Sem valor | Crítico | F | "Sem valor" |
| Valor que não é número | Crítico | F | "Valor inválido" |
| Moeda diferente da do país | Atenção | S | "Moeda diferente da do país" |
| Mesma métrica e ano duas vezes | Crítico | F (um valor por métrica e ano) | "Duplicado: mesma métrica e ano" |

### 4.5 Duplicados

| Critério | Nível | Canis | Laika |
|---|---|---|---|
| Mesmo e-mail | Crítico | S | sim |
| Mesma identificação | Crítico | S, comparando país, tipo e valor | sim, comparando só o valor |
| Mesmo LinkedIn | Atenção | S | sim |
| Mesmo site (domínio sem www) | Atenção | S | sim |
| Mesmo celular (11 últimos dígitos) | Atenção | S | sim |
| Mesmo nome e sobrenome | Atenção | S, só com vínculo atual na mesma empresa | sim, em todo o arquivo |
| Nome de empresa semelhante (trigramas, 0,6 ou mais) | Atenção | S | sim |

Nas duas, a pessoa pode marcar "Não é duplicado", e o grupo não volta.

## 5. Critérios de uma ferramenta só

### 5.1 Só no Laika (entram no Canis quando decidido)

| Critério | Nível | O que confere |
|---|---|---|
| Mais de um valor | Atenção | Campo de um valor só com vários valores na célula, como o Sirius exporta telefones e e-mails |
| Espaços extras | Observação | Espaços no início, no fim ou repetidos |
| Anos e valores não batem | Atenção | Célula do Sirius com mais anos que valores, ou o contrário |
| Valor diferente no arquivo | Atenção | A mesma empresa com valores diferentes na mesma métrica em linhas diferentes |
| Escrita diferente no arquivo | Atenção | A mesma empresa escrita de formas diferentes em linhas diferentes |
| Empresa excluída | Atenção | A empresa ligada à pessoa ou ao valor foi excluída ou mesclada |

"Mais de um valor" e "Espaços extras" já estão em `regras.js`, mas o Canis não os aplica porque não roda essas funções (seção 3).

### 5.2 Só no Canis (dependem do banco)

| Critério | Nível | O que confere |
|---|---|---|
| Nunca verificado | Crítico | O registro nunca teve uma verificação |
| Verificado há mais de 4 anos | Crítico | Última verificação com mais de 4 anos |
| Verificado há 2 a 4 anos | Atenção | Última verificação entre 2 e 4 anos |
| Empresa do vínculo arquivada ou inativa | Atenção | A pessoa está ligada a uma empresa arquivada ou inativa |
| Domínio do e-mail diferente da empresa | Atenção | O domínio do e-mail não está entre os domínios da empresa |
| Empresa sem CIO | Atenção | Empresa ativa com relacionamento Evento sem pessoa ativa com tipo de cargo CIO |
| Sem contatos no Canis | Observação | Empresa sem nenhuma pessoa vinculada |
| Sem empresa | Observação | Pessoa marcada como Sem empresa |
| E-mail pessoal autorizado | Observação | E-mail pessoal aceito por autorização |
| Não contatar | Observação | Pessoa com a marca Não contatar |

"Domínio do e-mail diferente da empresa" e "Empresa sem CIO" também podem ser conferidos num arquivo, quando ele traz os domínios da empresa e o tipo de cargo. Hoje o Laika não os aplica.

## 6. Diferenças a decidir

1. **Validadores duplicados.** Resolvido na 0.8.64 para nome, e-mail, identificação, site e LinkedIn; falta telefone, CEP, UF e as funções por linha. O Canis valida com funções próprias em `canis-core.js`, e o Laika com as de `regras.js`. Proposta: o Canis passa a chamar as funções de `regras.js`, como o Laika, e os validadores próprios saem. Um teste único passa a garantir o mesmo critério nas duas.
2. **Nome do problema de valor no Canis.** Na saúde do registro, nome, e-mail e identificação inválidos aparecem juntos como "Dado legado inválido". O Laika mostra o problema exato ("E-mail inválido", "Nome fora da regra", "Identificação inválida").
3. **Afiliação.** No Canis, "Afiliação Pendente" é Crítico: pessoa sem empresa e sem a marca Sem empresa. No Laika, "Afiliação a revisar" é Atenção e confere outra coisa: Sem empresa com empresa informada, ou Empresa sem empresa informada.
4. **Duplicados por nome e por identificação.** O Canis exige a mesma empresa para o mesmo nome e compara país, tipo e valor da identificação. O Laika compara o nome em todo o arquivo e só o valor da identificação.
5. **Textos das mensagens.** Resolvido na 0.8.64: os do Laika nas duas. O critério é o mesmo, mas a redação difere entre `regras.js` do Canis e a cópia do Laika (por exemplo, "Informe o ano com 4 dígitos." e "O ano precisa de 4 dígitos."). Proposta: um texto só, o mesmo nas duas.
6. **Métricas financeiras aceitas.** O Canis aceita 4 (Receita líquida, Faturamento bruto, Investimento em TI CAPEX e OPEX, Investimento em TI CAPEX). O Laika aceita as 10 do Sirius (Faturamento, Investimento em TI, Receita líquida, Valor empenhado, Valor orçado, Valor licitado, Faturamento e Investimento em TI da pesquisa, OPEX, CAPEX).

## 7. Manutenção

- Mudança de critério: primeiro este documento, depois `regras.js` no Canis, a cópia no Laika e os testes das duas (`node src/lib/regras/testar.cjs` no Canis, `node tests/regras.test.cjs` no Laika).
- O `docs/regras.md` do Laika detalha cada regra como o Laika a aplica e remete a este documento para a comparação com o Canis.
