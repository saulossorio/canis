/* =====================================================================
   SEGMENTOS — o único lugar para mudar segmentos e subsegmentos desta ferramenta.
   Só dados: a ferramenta lê estas quatro tabelas e não guarda segmentos em nenhum outro lugar.

   Como mudar
   - Nome de um segmento ou subsegmento: trocar o texto do nome. O id (primeiro valor, sem acento) fica igual,
     porque é ele que fica gravado nos registros; assim os registros já salvos mudam de nome sozinhos.
   - Segmento ou subsegmento novo: acrescentar uma entrada com um id novo, curto e sem acento.
   - Tirar um segmento ou subsegmento: apagar a entrada e trocar, nas tabelas abaixo, toda linha que apontava para ele.
   - Que atividade cai em qual subsegmento: SEG_ATIVIDADE. A chave é o começo do código CNAE (2 a 7 dígitos);
     vale o prefixo mais longo que existir. O valor é 'segmento/subsegmento' com os ids da lista.
   - Depois de mudar, rodar os testes da ferramenta: eles conferem que toda linha aponta para um segmento que existe.

   As mesmas tabelas existem nas outras ferramentas da família, cada uma com a sua cópia (nenhuma lê a de outra).
   Para mudar em todas, mudar aqui e colar este bloco inteiro no mesmo lugar das outras.
   Só nomes e códigos: os textos que explicam cada segmento são dados da empresa e não entram aqui.
   ===================================================================== */

/* 1. Os 20 segmentos e os subsegmentos: [id, nome] */
const SEGMENTOS = [
  { id: 'legislativa', nome: 'Atividade Legislativa', subs: [['camaras', 'Câmaras Municipais'], ['assembleias', 'Assembleias Legislativas e Câmara Legislativa do DF'], ['congresso', 'Congresso Nacional'], ['contas', 'Tribunais de Contas'], ['gestao', 'Gestão Atividade Legislativa']] },
  { id: 'juridico', nome: 'Jurídico / Funções Essenciais à Justiça / Advocacias', subs: [['judiciario', 'Poder Judiciário'], ['mp', 'Ministério Público'], ['defensorias', 'Defensorias e Advocacia Pública'], ['advocacia', 'Escritórios de Advocacia'], ['cartorios', 'Cartórios'], ['gestao', 'Gestão Jurídico']] },
  { id: 'agro', nome: 'Agropecuária', subs: [['cultivo', 'Cultivo Florestal / Agricultura / Pecuária / Extrativismo Biológico / Atividades de pós-colheita'], ['insumos', 'Insumos Agrícolas'], ['meteorologia', 'Meteorologia'], ['gestao', 'Gestão Agropecuária']] },
  { id: 'comercio', nome: 'Comércio', subs: [['ecommerce', 'Comércio Eletrônico'], ['atacado', 'Atacado'], ['varejo', 'Varejo'], ['gestao', 'Gestão Comércio']] },
  { id: 'educacao', nome: 'Educação', subs: [['ensino', 'Ensino'], ['pesquisa', 'Pesquisa'], ['gestao', 'Gestão Educação']] },
  { id: 'cultura', nome: 'Cultura e Artes', subs: [['eventos', 'Serviços para Eventos'], ['produtoras', 'Produtoras de Eventos / Instalação Cultural e Artística'], ['gestao', 'Gestão Cultura e Artes']] },
  { id: 'financas', nome: 'Finanças', subs: [['tradicionais', 'Bancos Tradicionais'], ['digitais', 'Bancos Digitais'], ['cartoes', 'Cartões e Benefícios / Câmbio / Cobranças e Informações cadastrais'], ['trading', 'Trading / Aposentadoria'], ['financeiras', 'Financeiras / Investidoras / Financiadoras / Seguradoras / Consórcios'], ['gestao', 'Gestão Finanças']] },
  { id: 'leve', nome: 'Indústria Leve', subs: [['alimentos', 'Alimentos e Bebidas (processamento)'], ['textil', 'Têxtil / Calçados / Indústria Papeleira / Brinquedos'], ['farma', 'Indústria Farmacêutica / Laboratórios industriais / Higiene Pessoal / Produtos de limpeza'], ['tabaco', 'Cigarro/Tabaco / Ferramentas / Eletrodomésticos'], ['moveis', 'Móveis / Cerâmica / Indústria Madeireira / Indústria do Vidro'], ['gestao', 'Gestão Indústria Leve']] },
  { id: 'pesada', nome: 'Indústria Pesada', subs: [['automotiva', 'Indústria Automotiva / Tratores / Colheitadeiras'], ['veiculos', 'Aquaviário / Ferroviário / Aeroviários'], ['construcao', 'Construção'], ['metalurgia', 'Metalurgia e Siderurgia'], ['quimica', 'Química / Refino de combustíveis'], ['gestao', 'Gestão Indústria Pesada']] },
  { id: 'saude', nome: 'Saúde', subs: [['hospitais', 'Hospitais / Clínicas Médicas / Assistência em saúde / Laboratórios de análises clínicas'], ['animal', 'Saúde animal'], ['planos', 'Planos de saúde e odontológicos'], ['gestao', 'Gestão Saúde']] },
  { id: 'oleo', nome: 'Óleo, Gás e Mineração', subs: [['extracao', 'Extração de recursos não-renováveis'], ['gestao', 'Gestão Óleo, Gás, Mineração']] },
  { id: 'tecnologia', nome: 'Tecnologia', subs: [['fornecedoras', 'Fornecedoras de Soluções de Tecnologia'], ['prod', 'PROD'], ['techfins', 'Techfins'], ['gestao', 'Gestão Tecnologia']] },
  { id: 'utility', nome: 'Utility', subs: [['distribuicao', 'Distribuição de Energia'], ['geracao', 'Geração de energia / Bioenergético / Sucroenergético'], ['saneamento', 'Saneamento / Resíduos / Descontaminação'], ['gestao', 'Gestão Utility']] },
  { id: 'transito', nome: 'Trânsito, Transporte e Logística', subs: [['armazenamento', 'Armazenamento'], ['transporte', 'Transporte de pessoas e cargas'], ['departamentos', 'Departamentos de Trânsito, Despachantes, Clínicas Credenciadas, Centros de Formação de Condutores'], ['gestao', 'Gestão Trânsito, Transporte e Logística']] },
  { id: 'infocom', nome: 'Informação e Comunicação', subs: [['callcenter', 'Sistemas de Call Center / Telemarketing'], ['tvs', 'TVs / Rádio / Streamings / Provedores de Conteúdo'], ['graficas', 'Gráficas, Editoras'], ['jornais', 'Jornais, Revistas'], ['telecom', 'Operadoras de Telecomunicações'], ['gestao', 'Gestão Informação e Comunicação']] },
  { id: 'administrativo', nome: 'Administrativo', subs: [['holdings', 'Holdings'], ['controladoria', 'Controladoria / Contabilidade / Urbanismo / Imóveis'], ['rh', 'RH / Aluguel de máquinas e equipamentos / envase / limpeza'], ['funerarios', 'Serviços Funerários / Despachantes Aduaneiros / Loterias'], ['gestao', 'Gestão Administrativo']] },
  { id: 'turismo', nome: 'Turismo', subs: [['alojamentos', 'Alojamentos Turísticos'], ['agencias', 'Agências de Turismo'], ['lazer', 'Lazer e Recreação'], ['gestao', 'Gestão Turismo']] },
  { id: 'alimentacao', nome: 'Serviços de Alimentação', subs: [['estabelecimentos', 'Estabelecimentos e Serviços de alimentação e bebidas'], ['gestao', 'Gestão Serviços Alimentação']] },
  { id: 'esportes', nome: 'Esportes / Bem-estar', subs: [['academias', 'Academias'], ['jogos', 'Jogos'], ['clubes', 'Clubes Esportivos / Estádios'], ['esteticas', 'Clínicas Estéticas / Medicina Alternativa'], ['gestao', 'Gestão Esportes / Bem-Estar']] },
  { id: 'seguranca', nome: 'Segurança', subs: [['patrimonial', 'Segurança Patrimonial / espaços públicos / Pessoal'], ['defesa', 'Defesa'], ['gestao', 'Gestão Segurança']] },
];

/* 2. Atividade principal → 'segmento/subsegmento'. CNAE de 7 dígitos; a CIIU (Colômbia) tem os mesmos 4 primeiros.
   '@publico' e '@terceiro' marcam órgão público e terceiro setor; sozinhos, não dão segmento. */
const SEG_ATIVIDADE = {
  '01': 'agro/cultivo', '02': 'agro/cultivo', '03': 'agro/cultivo', '05': 'oleo/extracao', '06': 'oleo/extracao', '07': 'oleo/extracao', '08': 'oleo/extracao', '09': 'oleo/extracao',
  '10': 'leve/alimentos', '11': 'leve/alimentos', '12': 'leve/tabaco', '13': 'leve/textil', '14': 'leve/textil', '15': 'leve/textil', '16': 'leve/moveis', '17': 'leve/textil',
  '18': 'infocom/graficas', '19': 'pesada/quimica', '20': 'pesada/quimica', '2013': 'agro/insumos', '2051': 'agro/insumos', '206': 'leve/farma', '21': 'leve/farma', '22': 'leve/textil',
  '23': 'leve/moveis', '232': 'pesada/quimica', '24': 'pesada/metalurgia', '25': 'pesada/metalurgia', '2543': 'leve/tabaco', '26': 'leve/tabaco', '27': 'pesada/automotiva', '275': 'leve/tabaco',
  '28': 'pesada/automotiva', '29': 'pesada/automotiva', '30': 'pesada/veiculos', '31': 'leve/moveis', '32': 'leve/textil', '33': 'pesada/automotiva', '35': 'utility/geracao', '3512': 'utility/distribuicao',
  '3513': 'utility/distribuicao', '3514': 'utility/distribuicao', '352': 'utility/distribuicao', '36': 'utility/saneamento', '37': 'utility/saneamento', '38': 'utility/saneamento', '39': 'utility/saneamento', '41': 'pesada/construcao',
  '4110': 'administrativo/controladoria', '42': 'pesada/construcao', '43': 'pesada/construcao', '45': 'comercio/varejo', '46': 'comercio/atacado', '4683': 'agro/insumos', '47': 'comercio/varejo', '49': 'transito/transporte',
  '50': 'transito/transporte', '51': 'transito/transporte', '52': 'transito/armazenamento', '5250802': 'administrativo/funerarios', '53': 'transito/transporte', '55': 'turismo/alojamentos', '56': 'alimentacao/estabelecimentos', '58': 'infocom/jornais',
  '5811': 'infocom/graficas', '5821': 'infocom/graficas', '59': 'infocom/tvs', '60': 'infocom/tvs', '61': 'infocom/telecom', '62': 'tecnologia/fornecedoras', '63': 'tecnologia/fornecedoras', '6319': 'infocom/tvs',
  '6391': 'infocom/jornais', '64': 'financas/tradicionais', '6435': 'financas/financeiras', '6436': 'financas/financeiras', '6437': 'financas/financeiras', '6438': 'financas/cartoes', '644': 'financas/financeiras', '645': 'financas/financeiras',
  '646': 'administrativo/holdings', '647': 'financas/trading', '649': 'financas/financeiras', '65': 'financas/financeiras', '6511102': 'administrativo/funerarios', '652': 'saude/planos', '654': 'financas/trading', '655': 'saude/planos',
  '66': 'financas/cartoes', '661': 'financas/trading', '6613': 'financas/cartoes', '6619': 'financas/cartoes', '662': 'financas/financeiras', '663': 'financas/trading', '68': 'administrativo/controladoria', '6911': 'juridico/advocacia',
  '6912': 'juridico/cartorios', '6920': 'administrativo/controladoria', '70': 'administrativo/controladoria', '7010': 'administrativo/holdings', '71': 'administrativo/controladoria', '72': 'educacao/pesquisa', '73': 'infocom/tvs', '74': 'administrativo/controladoria',
  '75': 'saude/animal', '77': 'administrativo/rh', '771': 'transito/transporte', '7721': 'turismo/lazer', '7729203': 'saude/hospitais', '7731': 'agro/insumos', '7732': 'pesada/construcao', '7733': 'tecnologia/fornecedoras',
  '7739001': 'oleo/extracao', '7739002': 'saude/hospitais', '7739003': 'cultura/eventos', '78': 'administrativo/rh', '79': 'turismo/agencias', '80': 'seguranca/patrimonial', '81': 'administrativo/rh', '82': 'administrativo/rh',
  '8220': 'infocom/callcenter', '8230': 'cultura/eventos', '8291': 'financas/cartoes', '8299706': 'administrativo/funerarios', '84': '@publico', '8411': '@publico administrativo/gestao', '8421': '@publico administrativo/gestao', '8422': '@publico seguranca/defesa',
  '8423': '@publico juridico/judiciario', '8424': '@publico seguranca/patrimonial', '8425': '@publico seguranca/patrimonial', '8430': '@publico financas/trading', '85': 'educacao/ensino', '86': 'saude/hospitais', '87': 'saude/hospitais', '88': '@terceiro',
  '90': 'cultura/produtoras', '91': 'cultura/produtoras', '9103': 'turismo/lazer', '92': 'esportes/jogos', '93': 'esportes/clubes', '9313': 'esportes/academias', '932': 'turismo/lazer', '94': '@terceiro',
  '95': 'administrativo/rh', '951': 'tecnologia/fornecedoras', '96': 'administrativo/rh', '9602': 'esportes/esteticas', '9603': 'administrativo/funerarios', '97': 'administrativo/rh', '99': 'administrativo/gestao',
};

/* 3. Órgão público (Brasil): a natureza jurídica (4 dígitos) e o nome separam o que a CNAE não separa (poderes, tribunais de contas, Ministério Público) */
const SEG_NATUREZA = { '1031': 'administrativo/gestao', '1040': 'legislativa/congresso', '1058': 'legislativa/assembleias', '1066': 'legislativa/camaras', '1074': 'juridico/judiciario', '1082': 'juridico/judiciario', '1244': 'administrativo/gestao' };
const SEG_NOME_ORGAO = [[/tribunal de contas/, 'legislativa/contas'], [/ministerio publico|procuradoria(-| )geral de justica|procuradoria da republica/, 'juridico/mp'],
  [/defensoria|advocacia(-| )geral|procuradoria(-| )geral do (estado|municipio)|procuradoria do municipio/, 'juridico/defensorias'], [/prefeitura|municipio de/, 'administrativo/gestao'],
  [/camara municipal|camara de vereadores/, 'legislativa/camaras'], [/assembleia legislativa|camara legislativa/, 'legislativa/assembleias'], [/senado federal|camara dos deputados/, 'legislativa/congresso']];

/* 4. Valores antigos de Categoria (lista do Sirius) → 'segmento' ou 'segmento/subsegmento'. '' = não dá para saber: fica para revisar. */
const SEG_ANTIGOS = {
  'Agricultura': 'agro', 'Automotivo': 'pesada/automotiva', 'Químicos': 'pesada/quimica', 'Construção': 'pesada/construcao', 'Educação': 'educacao',
  'Energia': 'utility', 'Entretenimento': 'cultura', 'Finanças': 'financas', 'Alimentos e Bebidas': 'leve/alimentos', 'Moda': 'leve/textil', 'Saúde': 'saude',
  'Hospitalidade': 'turismo/alojamentos', 'Logística': 'transito', 'Manufatura': '', 'Mídia': 'infocom', 'Outros': '', 'Setor Público': '', 'Imóveis': 'administrativo/controladoria',
  'Varejo': 'comercio/varejo', 'Serviços': '', 'Esportes': 'esportes', 'Tecnologia': 'tecnologia', 'Telecomunicações': 'infocom/telecom', 'Viagens': 'turismo/agencias', 'Governo': '',
};

/* No navegador, module não existe e nada acontece; no Node e no Canis, require e import devolvem as tabelas. */
if (typeof module !== 'undefined' && module.exports) module.exports = { SEGMENTOS, SEG_ATIVIDADE, SEG_NATUREZA, SEG_NOME_ORGAO, SEG_ANTIGOS };
