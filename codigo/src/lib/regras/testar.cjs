/* Testes das regras do Canis (D-58), sem bibliotecas e sem navegador.
   Uso, na pasta canis: node src/lib/regras/testar.cjs
   Confere: as regras rodam no Node; exemplos das regras do doc 03; listas iguais à tabela do doc 02;
   campos iguais ao layout do doc 08 §2; IDs citados existentes nos docs.
   Só dados fictícios (RN-LGP-009). */
'use strict';
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..', '..', '..');
const DOCS = path.join(RAIZ, '..', 'docs');
const R = require('./regras.js');
const doc = n => fs.readFileSync(path.join(DOCS, fs.readdirSync(DOCS).find(f => f.startsWith(n + '-'))), 'utf8');

let total = 0, falhas = 0;
function ok(cond, nome, detalhe) {
  total++;
  if (cond) console.log('  ✓ ' + nome);
  else { falhas++; console.log('  ✗ ' + nome + (detalhe !== undefined ? '  →  ' + JSON.stringify(detalhe).slice(0, 400) : '')); }
}
const secao = t => console.log('\n' + t);
const campo = (ent, k) => R.CAMPOS[ent].find(f => f.key === k);
const rotulos = (ent, k, v, ctx) => R.problemasDoValor(campo(ent, k), v, ctx).map(p => p.rotulo + ':' + p.nivel);

secao('Regras de valores (doc 03)');
ok(!R.erroIdent('CNPJ', '48.291.735/0001-48'), 'RN-EMP-002: CNPJ numérico válido');
ok(/dígito verificador/.test(R.erroIdent('CNPJ', '48.291.735/0001-49')), 'RN-EMP-002: dígito verificador errado');
ok(/zeros à esquerda/.test(R.erroIdent('CNPJ', '8291735000148')) && !/Ferramentas/.test(R.erroIdent('CNPJ', '8291735000148')), 'RN-EMP-002: CNPJ sem zeros à esquerda, sem dica de ferramenta');
ok(R.problemasDoValor(campo('empresas', 'identificacao'), '8291735000148').some(p => p.acao === 'zeros'), 'a falta de zeros indica a ferramenta (acao zeros)');
ok(!R.problemasDoValor(campo('empresas', 'identificacao'), '123', { tipoIdent: '', brasil: false }).length, 'empresa de fora sem tipo: identificação não é validada como CNPJ');
ok(rotulos('pessoas', 'email', 'ana.lima@gmail.com', { emPessoas: true }).includes('E-mail pessoal:critico'), 'RN-PES-003: e-mail pessoal é crítico na pessoa');
ok(rotulos('pessoas', 'email', 'contato@empresa.example').includes('E-mail de função:atencao'), 'RN-PES-004: e-mail de função é aviso');
ok(rotulos('pessoas', 'email', 'ana.lima@proton.me', { emPessoas: true }).includes('E-mail pessoal:critico'), 'lista ampliada de domínios pessoais (D-58)');
ok(rotulos('pessoas', 'nome', 'An4').includes('Nome fora da regra:critico'), 'RN-PES-001: nome com número');
ok(rotulos('pessoas', 'nome', 'ANA').includes('Nome em maiúsculas:info'), 'nome todo em maiúsculas é nota');
ok(!rotulos('empresas', 'uf_estado', 'Paraná').length && !rotulos('empresas', 'uf_estado', 'PR').length && !rotulos('empresas', 'uf_estado', 'são paulo').length, 'RN-FMT-002: estado pela sigla ou pelo nome completo');
ok(rotulos('empresas', 'uf_estado', 'XX').includes('UF inválida:atencao'), 'estado que não é sigla nem nome é aviso');
ok(!rotulos('empresas', 'uf_estado', 'Ontario', { brasil: false }).length, 'UF de fora do Brasil não é validada');
ok(rotulos('pessoas', 'genero', 'Masc').includes('Valor fora da lista:critico'), '08 §2: valor fora da lista é recusado no Canis');
ok(!rotulos('empresas', 'segmento', 'Comércio').length && rotulos('empresas', 'segmento', 'Varejo').join() === 'Categoria antiga:atencao', 'RN-EMP-006: segmento da lista; categoria antiga é aviso, com o segmento novo');
ok(rotulos('empresas', 'segmento', 'Utilidades').join() === 'Valor fora da lista:critico', 'RN-EMP-006: segmento fora da lista e das categorias antigas é erro');
ok(JSON.stringify(R.segmentoDaAtividade('6201-5/01')) === '{"seg":"tecnologia","sub":"fornecedoras"}' && R.segmentoDaAtividade('8411-6/00', 'Tribunal de Contas do Estado').sub === 'contas', 'RN-EMP-006: segmento pela CNAE (prefixo mais longo) e, no órgão público, pelo nome');
ok(!rotulos('empresas', 'tipo_relacionamento', 'Evento, Patrocinador').length && !rotulos('empresas', 'tipo_relacionamento', 'Evento\nPatrocinador').length, 'RN-EMP-007: empresa com mais de um relacionamento');
ok(rotulos('empresas', 'tipo_relacionamento', 'Evento\nPesquisa').join() === 'Valor fora da lista:critico', 'relacionamento fora da lista é crítico, um problema por célula');
ok(rotulos('pessoas', 'email', 'a@x.example\nb@x.example').includes('Mais de um valor:atencao'), 'vários valores na célula');
ok(rotulos('pessoas', 'cargo', '  Diretora ').includes('Espaços extras:info'), 'RN-GER-003: espaços extras');
ok(!R.problemasDoValor(campo('empresas', 'nome_comercial'), '').length, 'valor vazio não gera problema (obrigatório é regra de uso, D-09)');
ok(R.ehMarcador(' - ') && R.ehMarcador('N/A') && !R.ehMarcador('Ana'), 'marcadores de vazio do Sirius');

secao('Pessoa e duplicados');
const genero = R.problemasDaPessoa({ nome: 'Marina Souza', genero: 'Masculino' });
ok(genero.length === 1 && genero[0].rotulo === 'Gênero diferente do nome' && genero[0].acao === 'generoCerto', 'RN-PES-011: Marina com Masculino avisa', genero);
ok(!R.problemasDaPessoa({ nome: 'Íris Costa', genero: 'Masculino' }).length, 'RN-PES-011: nome usado pelos dois sexos não avisa');
ok(!R.problemasDaPessoa({ nome: 'Marina Souza', genero: 'Masculino' }, ['genero']).length, 'RN-PES-011: gênero conferido não avisa de novo');
ok(R.problemasDaPessoa({ afiliacao: 'Sem empresa', empresa_nome: 'Acme' }).some(p => p.rotulo === 'Afiliação a revisar'), 'RN-VIN-001: Sem empresa com empresa informada');
const rel = (p, e) => R.problemasDaPessoa({ nome: 'Ana', relacionamento: p }, [], { tipo_relacionamento: e });
ok(rel('Patrocinador', 'Evento').some(p => p.tipo === 'relacionamento' && p.nivel === 'critico'), 'RN-PES-012: empresa só de Evento não tem pessoa Patrocinador');
ok(!rel('Evento', 'Evento, Patrocinador').length && !rel('Patrocinador', 'Evento, Patrocinador').length && !rel('Evento, Patrocinador', 'Patrocinador\nEvento').length, 'RN-PES-012: empresa de Evento e Patrocinador aceita pessoa de um, de outro ou dos dois');
ok(rel('Evento', '').some(p => /vazio/.test(p.texto)), 'RN-PES-012: empresa sem relacionamento conta como vazia');
ok(!rel('', 'Evento').length && !R.problemasDaPessoa({ nome: 'Ana', relacionamento: 'Patrocinador' }).length, 'RN-PES-012: pessoa sem relacionamento, ou sem empresa ligada, não é comparada');
ok(!rel('evento', 'EVENTO').length, 'RN-PES-012: compara sem diferenciar maiúsculas e acentos');
ok(R.problemasDaEmpresa({ razao_social: 'Acme S.A.', tipo_relacionamento: ' ' }).some(p => p.tipo === 'semRelacionamento' && p.nivel === 'critico') && !R.problemasDaEmpresa({ razao_social: 'Acme S.A.', tipo_relacionamento: 'Evento', identificacao: '48.291.735/0001-48' }).length, 'RN-EMP-007: empresa sem relacionamento é crítica');
ok(R.problemasDaEmpresa({ razao_social: '', tipo_relacionamento: 'Evento' }).some(p => p.tipo === 'semRazaoSocial' && p.nivel === 'critico'), 'RN-EMP-001: empresa sem razão social é crítica');
ok(!R.problemasDaEmpresa({ tipo_relacionamento: 'Evento', identificacao: '48.291.735/0001-48' }, k => k !== 'razao_social').length, 'sem a coluna de razão social, a falta não vira problema');
ok(R.problemasDaPessoa({ nome: ' ', email: 'ana@acme.example' }).some(p => p.tipo === 'semNome' && p.nivel === 'critico') && !R.problemasDaPessoa({ email: 'a@acme.example' }, [], null, k => k !== 'nome').length, 'RN-PES-007: pessoa sem nome é crítica, quando a tabela tem a coluna');
ok(R.obrigatoriosVazios('pessoas', { nome: 'Ana', email: 'ana@acme.example', empresa_nome: 'Acme' }).join() === 'sobrenome,cargo', 'D-09: pessoa sem sobrenome e sem cargo, com empresa');
ok(!R.obrigatoriosVazios('empresas', { nome_comercial: 'Acme', razao_social: 'Acme SpA', pais: 'Chile', tipo_relacionamento: 'Evento', identificacao_status: 'Não disponível', motivo_sem_identificacao: 'Sem registro' }).length, 'D-09: empresa de fora sem identificação, com motivo, e sem categoria');
ok(R.obrigatoriosVazios('empresas', { nome_comercial: 'Acme', pais: 'Chile', tipo_relacionamento: 'Evento', identificacao: '123' }).join() === 'razao_social', 'D-09: razão social é obrigatória');
ok(!R.obrigatoriosVazios('empresas', { nome_comercial: 'Acme', razao_social: 'Acme S.A.', pais: 'Brasil', tipo_relacionamento: 'Evento' }).length, 'RN-EMP-001: identificação não é obrigatória (21/10/2026)');
const semId = (v, tem) => R.problemasDaEmpresa({ razao_social: 'Acme S.A.', tipo_relacionamento: 'Evento', ...v }, tem).filter(p => p.tipo === 'semIdentificacao').map(p => p.rotulo + ':' + p.nivel).join();
ok(semId({ pais: 'Brasil' }) === 'Empresa sem CNPJ:atencao' && semId({}) === 'Empresa sem CNPJ:atencao', 'RN-EMP-001: empresa do Brasil, ou sem país, sem CNPJ é advertência');
ok(semId({ pais: 'Chile' }) === 'Empresa sem identificação:atencao', 'RN-EMP-001: empresa de fora sem identificação é advertência');
ok(semId({ pais: 'Chile', identificacao_status: 'Não disponível', motivo_sem_identificacao: 'Sem registro' }) === '' && semId({ pais: 'Brasil', identificacao_status: 'Não disponível', motivo_sem_identificacao: 'x' }) === 'Empresa sem CNPJ:atencao', 'RN-EMP-005: "Não disponível" com motivo tira a advertência só fora do Brasil');
ok(semId({ identificacao: '48.291.735/0001-48' }) === '' && semId({}, k => k !== 'identificacao') === '', 'com identificação, ou sem a coluna, não há advertência');
secao('Dados financeiros (D-17)');
ok(R.numeroFinanceiro('R$ 1.200.000,00') === 1200000 && R.numeroFinanceiro('1.200') === 1200 && R.numeroFinanceiro('1200.50') === 1200.5 && R.numeroFinanceiro('1,2 bi') === 1.2e9 && R.numeroFinanceiro('980 mil') === 980000, 'valores escritos à brasileira, com ponto decimal, moeda e "mil", "bi"');
ok(R.numeroFinanceiro('$ 45,000,000.00') === 45000000 && R.moedaDoValor('$ 45') === '', 'valor com “$” e separadores em inglês; o “$” sozinho não diz a moeda');
ok(R.numeroFinanceiro('abc') === null && R.numeroFinanceiro('2,5%') === null && R.numeroFinanceiro('') === null, 'texto que não é número não vira valor');
ok(R.formatarValor(1200000) === '1.200.000,00', 'valor sai no formato brasileiro, com duas casas', R.formatarValor(1200000));
ok(R.moedaDoValor('R$ 1.200,00') === 'BRL' && R.moedaDoValor('USD 5000') === 'USD' && R.moedaDoValor('1.200') === '' && R.moedaDeTexto('Real') === 'BRL' && R.moedaDeTexto('Dólar') === 'USD', 'moeda pelo símbolo, pelo código ou por extenso');
ok(R.moedaDoPais('') === 'BRL' && R.moedaDoPais('Chile') === 'CLP' && R.moedaDoPais('Japão') === '', 'moeda padrão pelo país da empresa (Q-20)');
ok(JSON.stringify(R.partesDaCelula('2025\n2026', true)) === '["2025","2026"]' && JSON.stringify(R.partesDaCelula('R$ 1,00\n-\nR$ 2,00')) === '["R$ 1,00","R$ 2,00"]', 'vários anos ou valores na mesma célula, um por linha, sem os marcadores de vazio');
ok(R.simNaoDe('✗') === 'Sim' && R.simNaoDe('Não') === 'Não' && R.simNaoDe('-') === '' && R.simNaoDe('talvez') === null, 'Não divulga: o “✗” do Sirius vale Sim');
const fin = v => R.problemasDoFinanceiro({ metrica: 'Faturamento bruto', ano: '2025', valor: '1.000,00', moeda: 'BRL', empresa_pais: 'Brasil', ...v }).map(p => p.rotulo + ':' + p.nivel).join();
ok(fin({}) === '' && fin({ ano: '' }) === 'Valor sem ano:critico' && fin({ ano: '25' }) === 'Ano inválido:critico' && fin({ valor: 'muito' }) === 'Valor inválido:critico' && fin({ moeda: 'USD' }) === 'Moeda diferente da do país:atencao', 'RN-EMP-008: sem ano, ano inválido e valor que não é número são erro; moeda de outro país é aviso');
ok(R.obrigatoriosVazios('financeiro', { empresa_nome: 'Acme', metrica: 'Faturamento bruto', ano: '2025', valor: '1,00', moeda: 'BRL' }).join() === 'fonte,confianca', 'D-17: fonte e confiança obrigatórias no arquivo financeiro');
ok(R.problemasDoValor(R.CAMPOS.empresas.find(c => c.key === 'nao_divulga_financeiro'), 'talvez').some(p => p.rotulo === 'Sim ou Não') && !R.problemasDoValor(R.CAMPOS.empresas.find(c => c.key === 'nao_divulga_financeiro'), '✗').length, 'Não divulga aceita Sim, Não e o “✗” do Sirius');
ok(R.DUPLICIDADE.email.nivel === 'critico' && R.DUPLICIDADE.ident.nivel === 'critico', 'RN-DUP-001: e-mail e identificação repetidos são críticos');
ok(R.DUPLICIDADE.ident.chave('48.291.735/0001-48') === R.DUPLICIDADE.ident.chave('48291735000148'), 'identificação compara sem máscara');
const a = R.trigramas(R.chaveEmpresa('Acme Energia S.A.')), b = R.trigramas(R.chaveEmpresa('ACME Energia Ltda'));
ok(R.semelhanca(a, b) >= R.DUPLICIDADE.empresa.semelhancaMinima, 'RN-DUP-002: nomes de empresa semelhantes');

secao('Listas iguais à tabela do doc 02');
const LINHA_02 = { afiliacao: 'Afiliação', relacionamento: 'Tipo de relacionamento', tipoIdent: 'Tipo de identificação', tipoCargo: 'Tipo de cargo', nivel: 'Nível', alcance: 'Alcance', genero: 'Gênero', idioma: 'Idioma', status: 'Status', motivo: 'Motivo de status', porte: 'Faixa de porte', metrica: 'Métrica financeira', moeda: 'Moeda', fonte: 'Fonte do dado financeiro', confianca: 'Confiança do dado financeiro' };
const d02 = doc('02'), tabela = d02.slice(d02.indexOf('## Listas controladas'), d02.indexOf('\n## ', d02.indexOf('## Listas controladas') + 5));
const linhas02 = new Map(tabela.split('\n').filter(l => l.startsWith('| ') && !l.startsWith('| Lista') && !l.startsWith('|---')).map(l => { const c = l.split('|').map(x => x.trim()); return [c[1], c[2]]; }));
for (const [k, valores] of Object.entries(R.LISTAS)) {
  if (k === 'segmento' || k === 'subsegmento') continue; // vêm de src/lib/segmentos.js, conferido abaixo
  const nome = LINHA_02[k], celula = linhas02.get(nome);
  if (!nome || celula === undefined) { ok(false, 'lista ' + k + ' tem linha no doc 02', nome); continue; }
  const doDoc = celula.split(', ').map(v => v.replace(/^(\d+): /, '$1 ')).filter(v => v !== 'demais a definir');
  ok(JSON.stringify(doDoc) === JSON.stringify(valores), 'lista ' + nome + ' igual nos docs e nas regras', { doc: doDoc, regras: valores });
}

secao('Segmentos (src/lib/segmentos.js)');
{
  const T = R.TS, existe = x => { const [s, b] = x.split('/'), g = T.SEGMENTOS.find(y => y.id === s); return !!g && (b === undefined || g.subs.some(y => y[0] === b)); };
  const ruins = [...Object.values(T.SEG_ATIVIDADE).flatMap(v => v.split(' ').filter(x => x[0] !== '@')), ...T.SEG_NOME_ORGAO.map(x => x[1]), ...Object.values(T.SEG_ANTIGOS).filter(Boolean)].filter(x => !existe(x));
  ok(!ruins.length, 'toda linha das tabelas aponta para um segmento e subsegmento que existem', ruins);
  const ids = T.SEGMENTOS.map(x => x.id);
  ok(new Set(ids).size === ids.length && T.SEGMENTOS.every(g => new Set(g.subs.map(x => x[0])).size === g.subs.length), 'ids de segmento e de subsegmento sem repetir');
}

secao('Campos iguais ao layout do doc 08 §2');
const d08 = doc('08');
for (const [ent, titulo] of [['pessoas', '### Pessoas'], ['empresas', '### Empresas'], ['financeiro', '### Dados financeiros']]) {
  const i = d08.indexOf(titulo), parte = d08.slice(i, d08.indexOf('\n###', i + 5));
  const chaves = parte.split('\n').filter(l => l.startsWith('| `') && !/Só exportação/.test(l)).flatMap(l => [...l.split('|')[1].matchAll(/`([a-z_]+)`/g)].map(m => m[1]));
  const nossas = R.CAMPOS[ent].map(f => f.key);
  const faltam = chaves.filter(k => !nossas.includes(k)), sobram = nossas.filter(k => !chaves.includes(k));
  ok(chaves.length && !faltam.length && !sobram.length, titulo.slice(4) + ': mesmas colunas no doc 08 e nas regras', { faltam, sobram });
}

secao('IDs citados nas regras existem nos docs');
const fonte = fs.readFileSync(path.join(__dirname, 'regras.js'), 'utf8');
const docs = fs.readdirSync(DOCS).filter(f => f.endsWith('.md')).map(f => fs.readFileSync(path.join(DOCS, f), 'utf8')).join('\n');
const ids = [...new Set(fonte.match(/\b(RN-[A-Z]{3}-\d{3}|RF-[A-Z]{3}-\d{3}|D-\d{2}|Q-\d{2}|L-\d{2}|SIR-\d{3})\b/g))];
const semDoc = ids.filter(id => !docs.includes(id));
ok(ids.length && !semDoc.length, ids.length + ' IDs citados, todos nos docs', semDoc);


console.log('\n' + (total - falhas) + ' de ' + total + ' verificações passaram.');
process.exit(falhas ? 1 : 0);
