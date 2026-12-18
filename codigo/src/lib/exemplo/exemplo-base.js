/* Base de exemplo compartilhada do Canis e do Laika (pedido do dono do produto, 06/12/2026).
   Fonte única: este arquivo. O Laika leva uma cópia idêntica no bloco <script id="exemplo-base"> do index.html.
   Gera sempre os mesmos dados (semente fixa): até 400 empresas e 2.000 pessoas fictícias, com domínios .example.
   Cada ferramenta usa a base do seu jeito: o Canis cadastra os registros; o Laika monta a planilha de inscritos e
   acrescenta os erros que ela precisa mostrar. Nada aqui é dado real (RN-LGP-009). */
function gerarBaseExemplo() {
  let s = 20261206;
  const rnd = () => { s |= 0; s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const pega = a => a[Math.floor(rnd() * a.length)];
  const semAcento = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const FEM = 'Adriana Alice Aline Amanda Ana Beatriz Bianca Bruna Camila Carolina Cecília Clara Daniela Débora Eduarda Elaine Fabiana Fernanda Gabriela Giovana Helena Isabela Joana Júlia Karina Larissa Laura Letícia Lívia Luana Luciana Manuela Mariana Natália Patrícia Paula Priscila Raquel Renata Sabrina Simone Sofia Tatiana Vanessa Viviane'.split(' ');
  const MAS = 'Alexandre André Antônio Arthur Bernardo Bruno Caio Carlos Daniel Davi Diego Eduardo Felipe Fernando Gabriel Guilherme Gustavo Henrique Igor João Jorge José Leandro Leonardo Lucas Luís Marcelo Marcos Mateus Maurício Miguel Nicolas Otávio Paulo Pedro Rafael Renato Ricardo Rodrigo Samuel Sérgio Thiago Vinícius Vítor'.split(' ');
  const SOB = 'Almeida Alves Andrade Araújo Barbosa Barros Batista Bezerra Braga Campos Cardoso Carvalho Castro Correia Costa Cunha Dias Duarte Esteves Farias Fernandes Ferreira Fonseca Freitas Gomes Gonçalves Guimarães Lacerda Leal Lima Lopes Machado Magalhães Marques Martins Medeiros Melo Mendes Miranda Monteiro Moraes Moreira Moura Nascimento Neves Nogueira Nunes Oliveira Pacheco Peixoto Pereira Pinheiro Pinto Prado Queiroz Ramos Rezende Ribeiro Rocha Rodrigues Sales Santana Santos Silva Siqueira Soares Souza Tavares Teixeira Toledo Torres Valente Vasconcelos Vieira Xavier'.split(' ');
  const PRE = 'Aurora Boreal Cedro Dínamo Estrela Farol Granito Horizonte Ipê Jade Lótus Marés Nexo Orion Prisma Quasar Rubi Safira Tâmisa Urbe Vértice Zênite Âmbar Bambu Carvalho Atlas Brisa Cobalto Duna Eixo Fronteira Girassol Hélice Índigo Jatobá Lince Magma Norte Oásis Pampa Quartzo Riacho Sertão Topázio Unidas Vale Verde Vento Alvorada Bússola Cristal Diamante Equador Floresta Gávea Ilhabela Jacarandá Litoral Mirante Nativa Palmeira Sol Nascente Serra Azul'.split(' ');
  // setor do nome: [sufixo, categoria antiga do Sirius, segmento/subsegmento novo (ids do arquivo de segmentos), CNAE principal]
  const SUF = [['Energia', 'Energia', 'utility/geracao', '3511501'], ['Seguros', 'Finanças', 'financas/financeiras', '6512000'], ['Logística', 'Logística', 'transito/transporte', '4930202'], ['Saúde', 'Saúde', 'saude/hospitais', '8610101'], ['Alimentos', 'Alimentos e Bebidas', 'leve/alimentos', '1099699'], ['Telecom', 'Telecomunicações', 'infocom/telecom', '6110801'], ['Tecnologia', 'Tecnologia', 'tecnologia/fornecedoras', '6201501'], ['Engenharia', 'Construção', 'pesada/construcao', '4120400'], ['Varejo', 'Varejo', 'comercio/varejo', '4711302'], ['Educação', 'Educação', 'educacao/ensino', '8531700'], ['Química', 'Químicos', 'pesada/quimica', '2029100'], ['Agro', 'Agricultura', 'agro/cultivo', '0111301'], ['Motors', 'Automotivo', 'pesada/automotiva', '2910701'], ['Investimentos', 'Finanças', 'financas/trading', '6630400'], ['Hospitalar', 'Saúde', 'saude/hospitais', '8610101']];
  const CID_BR = [['São Paulo', 'SP', '11'], ['São Paulo', 'SP', '11'], ['São Paulo', 'SP', '11'], ['Campinas', 'SP', '19'], ['Rio de Janeiro', 'RJ', '21'], ['Rio de Janeiro', 'RJ', '21'], ['Belo Horizonte', 'MG', '31'], ['Curitiba', 'PR', '41'], ['Blumenau', 'SC', '47'], ['Florianópolis', 'SC', '48'], ['Porto Alegre', 'RS', '51'], ['Brasília', 'DF', '61'], ['Goiânia', 'GO', '62'], ['Recife', 'PE', '81'], ['Salvador', 'BA', '71'], ['Fortaleza', 'CE', '85'], ['Manaus', 'AM', '92'], ['Vitória', 'ES', '27']];
  const PORTES = [['50 a 249', 40e6, 180e6], ['250 a 999', 150e6, 900e6], ['1.000 a 4.999', 800e6, 4e9], ['5.000 ou mais', 3e9, 2e10]];
  const CARGOS = [['Diretor de TI', 'Diretor', '2', 'Diretora de TI'], ['Gerente de TI', 'Gerente', '3', 'Gerente de TI'], ['CTO', 'CTO', '1'], ['CFO', 'CFO', '1'], ['CISO', 'CISO', '1'], ['Diretor Financeiro', 'CFO', '1', 'Diretora Financeira'], ['Gerente de Infraestrutura', 'Gerente', '3'], ['Gerente de Sistemas', 'Gerente', '3'], ['Gerente de Segurança da Informação', 'Gerente', '3'], ['Coordenador de Dados', 'Coordenador', '', 'Coordenadora de Dados'], ['Head de Dados', 'Diretor', '2'], ['Gerente de Compras', 'Gerente', '3'], ['Arquiteto de Soluções', 'Especialista', '', 'Arquiteta de Soluções'], ['Diretor de Operações', 'COO', '1', 'Diretora de Operações'], ['CEO', 'CEO', '1'], ['CDO', 'CDO', '1']];
  const REL = () => { const x = rnd(); return x < 0.72 ? ['Evento'] : x < 0.86 ? ['Evento', 'Patrocinador'] : x < 0.93 ? ['Fornecedor'] : ['Parceiro']; };
  // nomes de empresa únicos: prefixo e setor sorteados sem repetir
  const combos = []; for (const p of PRE) for (const f of SUF) combos.push([p, f]);
  for (let i = combos.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [combos[i], combos[j]] = [combos[j], combos[i]]; }
  // Sem falsos duplicados: nenhum nome parecido (trigramas, como a regra de duplicados) com outro gerado ou com as empresas feitas à mão
  const tri = n => { const t = '  ' + semAcento(n).toLowerCase() + ' ', g = new Set(); for (let k = 0; k < t.length - 2; k++) g.add(t.slice(k, k + 3)); return g; };
  const parece = (a, b) => { let c = 0; for (const g of a) if (b.has(g)) c++; return c / (a.size + b.size - c) >= 0.45; };
  const vistos = ['Acme Energia', 'Beta Cloud', 'Gama Seguros', 'Delta Saúde', 'Fênix Telecom', 'Kappa Segurança', 'Lumen Dados', 'Vale Solar Energia', 'Íris Educação', 'Cometa Alimentos', 'Ômega Têxtil', 'Andes Retail', 'Pacífico Logística', 'Lakeview Analytics', 'Rede Gestores TI', 'Zeta Construções', 'Nova Fintech'].map(tri);
  const nomesOk = [];
  for (const c of combos) { if (nomesOk.length === 400) break; const g = tri(c[0] + ' ' + c[1][0]); if (vistos.some(v => parece(g, v))) continue; vistos.push(g); nomesOk.push(c); }
  // valores gerados em reais e passados para a moeda do país (cotação aproximada e fixa, só para a escala do exemplo)
  const naMoeda = (v, pais) => pais === 'Brasil' ? v : pais === 'Colômbia' ? Math.round(v * 750 / 1e8) * 1e8 : Math.round(v * 0.18 / 1e4) * 1e4;
  const empresas = [], pessoas = [], linkedins = new Set(), nomesUsados = new Set(); // nome completo único na base: senão a regra de duplicados acusa homônimos
  for (let i = 0; i < nomesOk.length; i++) {
    const [pre, [suf, seg, segNovo, cnae]] = nomesOk[i], nome = pre + ' ' + suf, x = rnd();
    const pais = x < 0.92 ? 'Brasil' : x < 0.96 ? 'Colômbia' : 'Estados Unidos';
    const [cidade, uf, ddd] = pais === 'Brasil' ? pega(CID_BR) : pais === 'Colômbia' ? ['Bogotá', 'Bogotá D.C.', '601'] : ['Austin', 'TX', '512'];
    const [porte, rMin, rMax] = pega(PORTES), receita25 = Math.round((rMin + rnd() * (rMax - rMin)) / 1e5) * 1e5, receita24 = Math.round(receita25 * (0.85 + rnd() * 0.12) / 1e5) * 1e5;
    const dominio = semAcento(nome).toLowerCase().replace(/[^a-z0-9]+/g, '') + '.example';
    const sa = rnd() < 0.35;
    empresas.push({
      i, nome, razao: nome + (sa ? ' S.A.' : ' Ltda.'), pais, cidade, uf, ddd, segmento: seg, seg: segNovo, cnae: pais === 'Brasil' ? cnae : '', relacionamento: REL(), dominio,
      idTipo: pais === 'Brasil' ? 'CNPJ' : pais === 'Colômbia' ? 'NIT' : 'EIN',
      ident: pais === 'Brasil' ? String(60000000 + i * 7919).slice(0, 8) + '0001' : pais === 'Colômbia' ? String(900100000 + i * 37) : String(74 + (i % 20)) + '-' + String(1000000 + i * 4111).slice(0, 7),
      moeda: pais === 'Brasil' ? 'BRL' : pais === 'Colômbia' ? 'COP' : 'USD', porte, porteAno: rnd() < 0.7 ? 2025 : 2024,
      naoDivulga: rnd() < 0.06, receita: rnd() < 0.62 ? { 2024: naMoeda(receita24, pais), 2025: naMoeda(receita25, pais) } : null,
      investTI: rnd() < 0.4 ? { 2025: naMoeda(Math.round(receita25 * (0.015 + rnd() * 0.035) / 1e5) * 1e5, pais) } : null,
    });
    const nPes = 2 + Math.floor(rnd() * 8); // 2 a 9 pessoas por empresa
    const usados = new Set();
    for (let k = 0; k < nPes; k++) {
      const fem = rnd() < 0.42, nm = pega(fem ? FEM : MAS); let sb = pega(SOB); if (rnd() < 0.18) sb = sb + ' ' + pega(SOB);
      const chave = x => nm + ' ' + x.split(' ').slice(-1)[0];
      while (nomesUsados.has(chave(sb)) || nomesUsados.has(nm + ' ' + sb.split(' ')[0])) { sb = pega(SOB); if (rnd() < 0.18) sb = sb + ' ' + pega(SOB); }
      nomesUsados.add(chave(sb)); nomesUsados.add(nm + ' ' + sb.split(' ')[0]);
      let base = semAcento(nm + '.' + sb.split(' ').slice(-1)[0]).toLowerCase(); while (usados.has(base)) base += Math.floor(rnd() * 9);
      usados.add(base);
      const c = k === 0 && rnd() < 0.72 ? ['CIO', 'CIO', '1', 'CIO'] : pega(CARGOS), cargo = fem && c[3] ? c[3] : c[0];
      let li = base.replace(/\./g, '-'); while (linkedins.has(li)) li += '-' + Math.floor(rnd() * 90 + 10);
      linkedins.add(li);
      const num = String(90000000 + Math.floor(rnd() * 9999999)).slice(0, 8);
      const celular = pais === 'Brasil' ? '+55' + ddd + '9' + num : pais === 'Colômbia' ? '+57' + '3' + num.slice(0, 9) + '1' : '+1' + ddd + num.slice(0, 7);
      pessoas.push({
        i: pessoas.length, empresa: i, nome: nm, sobrenome: sb, genero: fem ? 'Feminino' : 'Masculino', cargo, tipo: c[1], nivel: c[2],
        email: base + '@' + dominio, celular, cidade, linkedin: rnd() < 0.38 ? 'https://www.linkedin.com/in/' + li + '-exemplo' : '',
        verif: rnd(), // 0 a 1: as ferramentas usam para espalhar datas de verificação e erros de forma estável
      });
    }
  }
  return { empresas, pessoas };
}
if (typeof module !== 'undefined' && module.exports) module.exports = { gerarBaseExemplo };
