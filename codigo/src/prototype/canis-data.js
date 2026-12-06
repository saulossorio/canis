// Canis — dados fictícios do Anexo A (doc. 15) e listas controladas (7.7)
// Métricas financeiras (D-59 item 17, 02/12/2026): só o essencial, com os nomes explícitos do Vezen
export const METRICAS = ['Receita líquida', 'Faturamento bruto', 'Investimento em TI (CAPEX e OPEX)', 'Investimento em TI (CAPEX)'];
export const METRICA_ANTIGA = { Faturamento: 'Faturamento bruto', 'Investimento em TI': 'Investimento em TI (CAPEX e OPEX)', CAPEX: 'Investimento em TI (CAPEX)', 'CAPEX de TI': 'Investimento em TI (CAPEX)' };
import { gerarBaseExemplo } from '../lib/exemplo/exemplo-base.js';
export const HOJE = '2026-10-08';
export const MIGRACAO = '2025-01-06T03:12';
export const USUARIO = 'Lia Campos';

export const PAISES = [
  { nome: 'Argentina', moeda: 'ARS', ddi: '54', ident: 'CUIT' },
  { nome: 'Brasil', moeda: 'BRL', ddi: '55', ident: 'CNPJ' },
  { nome: 'Chile', moeda: 'CLP', ddi: '56', ident: 'RUT' },
  { nome: 'Colômbia', moeda: 'COP', ddi: '57', ident: 'NIT' },
  { nome: 'Estados Unidos', moeda: 'USD', ddi: '1', ident: 'EIN' },
  { nome: 'México', moeda: 'MXN', ddi: '52', ident: 'RFC' },
  { nome: 'Peru', moeda: 'PEN', ddi: '51', ident: 'Outro' },
];
export const MOEDAS = ['BRL', 'ARS', 'CLP', 'COP', 'MXN', 'PEN', 'USD'];
export const UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
export const DDD = { 'São Paulo': '11', 'Campinas': '19', 'Rio de Janeiro': '21', 'Belo Horizonte': '31', 'Curitiba': '41', 'Blumenau': '47', 'Florianópolis': '48', 'Porto Alegre': '51', 'Brasília': '61', 'Goiânia': '62', 'Recife': '81' };
export const CEPS = {
  '01310100': { logradouro: 'Avenida Paulista', bairro: 'Bela Vista', cidade: 'São Paulo', uf: 'SP' },
  '13015100': { logradouro: 'Rua Barão de Jaguara', bairro: 'Centro', cidade: 'Campinas', uf: 'SP' },
  '20040020': { logradouro: 'Avenida Rio Branco', bairro: 'Centro', cidade: 'Rio de Janeiro', uf: 'RJ' },
  '30130010': { logradouro: 'Avenida Afonso Pena', bairro: 'Centro', cidade: 'Belo Horizonte', uf: 'MG' },
  '90010000': { logradouro: 'Rua dos Andradas', bairro: 'Centro Histórico', cidade: 'Porto Alegre', uf: 'RS' },
  '69005000': { logradouro: 'Avenida Eduardo Ribeiro', bairro: 'Centro', cidade: 'Manaus', uf: 'AM' },
};

// Listas controladas: 'pt|en|es'
const L = s => s.split(';').map(x => { const [pt, en, es] = x.split('|'); return { pt, en: en || pt, es: es || pt, ativo: true }; });
export const LISTAS_SEED = {
  categoria: { nome: 'Categoria da empresa', valores: L('Agricultura|Agriculture|Agricultura;Automotivo|Automotive|Automotriz;Químicos|Chemicals|Químicos;Construção|Construction|Construcción;Educação|Education|Educación;Energia|Energy|Energía;Entretenimento|Entertainment|Entretenimiento;Finanças|Finance|Finanzas;Alimentos e Bebidas|Food and Beverage|Alimentos y Bebidas;Moda|Fashion|Moda;Saúde|Healthcare|Salud;Hospitalidade|Hospitality|Hospitalidad;Logística|Logistics|Logística;Manufatura|Manufacturing|Manufactura;Mídia|Media|Medios;Outros|Other|Otros;Setor Público|Public Sector|Sector Público;Imóveis|Real Estate|Inmobiliario;Varejo|Retail|Comercio minorista;Serviços|Services|Servicios;Esportes|Sports|Deportes;Tecnologia|Technology|Tecnología;Telecomunicações|Telecommunications|Telecomunicaciones;Viagens|Travel|Viajes') },
  relacionamento: { nome: 'Relacionamento', valores: L('Evento|Event|Evento;Patrocinador|Sponsor|Patrocinador;Fornecedor|Supplier|Proveedor;Parceiro|Partner|Socio') },
  tipoIdent: { nome: 'Tipo de identificação', valores: L('CNPJ;NIT;RUT;CUIT;RFC;EIN;VAT;Outro|Other|Otro') },
  tipoCargo: { nome: 'Tipo de cargo', valores: L('CEO;COO;CFO;CIO;CTO;CISO;CDO;CMO;CHRO;Diretor|Director|Director;Gerente|Manager|Gerente;Coordenador|Coordinator|Coordinador;Especialista|Specialist|Especialista;Outro|Other|Otro') },
  nivel: { nome: 'Nível', valores: L('1 C-level|1 C-level|1 C-level;2 Diretoria|2 Director|2 Dirección;3 Gerência|3 Management|3 Gerencia') },
  alcance: { nome: 'Alcance', valores: L('Nacional|National|Nacional;Internacional|International|Internacional') },
  genero: { nome: 'Gênero', valores: L('Feminino|Female|Femenino;Masculino|Male|Masculino;Outro|Other|Otro;Prefiro não informar|Prefer not to say|Prefiero no informar') },
  saudacao: { nome: 'Saudação', valores: L('Prezada|Dear|Estimada;Prezado|Dear|Estimado;Prezado(a)|Dear|Estimado(a)') },
  idioma: { nome: 'Idioma', valores: L('Português|Portuguese|Portugués;Inglês|English|Inglés;Espanhol|Spanish|Español') },
  motivo: { nome: 'Motivo de status', valores: L('Duplicado|Duplicate|Duplicado;Empresa encerrada|Company closed|Empresa cerrada;Empresa adquirida ou incorporada|Company acquired or merged|Empresa adquirida o fusionada;Saiu do mercado|Left the market|Salió del mercado;Pedido do titular (LGPD)|Data subject request (LGPD)|Solicitud del titular (LGPD);Dado inválido|Invalid data|Dato inválido;Falecido|Deceased|Fallecido;Aposentado|Retired|Jubilado;Outro|Other|Otro') },
  porte: { nome: 'Faixa de porte', valores: L('1 a 49|1 to 49|1 a 49;50 a 249|50 to 249|50 a 249;250 a 999|250 to 999|250 a 999;1.000 a 4.999|1,000 to 4,999|1.000 a 4.999;5.000 ou mais|5,000 or more|5.000 o más') },
  fonte: { nome: 'Fonte do dado financeiro', valores: L('Relatório publicado|Published report|Informe publicado;Informado pela empresa|Provided by the company|Informado por la empresa;Estimativa interna|Internal estimate|Estimación interna;Fonte de mercado|Market source|Fuente de mercado') },
  confianca: { nome: 'Confiança', valores: L('Alta|High|Alta;Média|Medium|Media;Baixa|Low|Baja') },
  papelEvento: { nome: 'Papel em evento', valores: L('Participante|Attendee|Participante;Palestrante|Speaker|Ponente;Moderador|Moderator|Moderador;Convidado|Guest|Invitado;Executivo patrocinador|Sponsor executive|Ejecutivo patrocinador;Jurado|Judge|Jurado;Imprensa|Press|Prensa') },
  presenca: { nome: 'Status de presença', valores: L('Convidado|Invited|Invitado;Inscrito|Registered|Inscrito;Confirmado|Confirmed|Confirmado;Presente|Attended|Presente;Ausente|No-show|Ausente;Cancelado|Cancelled|Cancelado') },
  papelEmpresaEvento: { nome: 'Papel da empresa no evento', valores: L('Patrocinadora|Sponsor|Patrocinadora;Expositora|Exhibitor|Expositora;Parceira|Partner|Socia;Apoiadora|Supporter|Colaboradora') },
  cota: { nome: 'Cota de patrocínio (exemplo)', valores: L('Master|Master|Master;Ouro|Gold|Oro;Prata|Silver|Plata') },
  formato: { nome: 'Formato da edição', valores: L('Presencial|In person|Presencial;Online|Online|En línea;Híbrido|Hybrid|Híbrido') },
  statusEdicao: { nome: 'Status da edição', valores: L('Planejada|Planned|Planificada;Confirmada|Confirmed|Confirmada;Realizada|Held|Realizada;Cancelada|Cancelled|Cancelada') },
  papelComunidade: { nome: 'Papel na comunidade', valores: L('Membro|Member|Miembro;Líder|Leader|Líder;Curador|Curator|Curador') },
  categoriaSolucao: { nome: 'Categoria de solução (exemplo)', valores: L('Cloud Computing|Cloud Computing|Cloud Computing;Dados e analytics|Data and analytics|Datos y analítica;Infraestrutura|Infrastructure|Infraestructura;Segurança da informação|Information security|Seguridad de la información;Telecomunicações|Telecommunications|Telecomunicaciones;ERP e gestão|ERP and management|ERP y gestión') },
};
export const NIVEL_LABEL = { '1': '1 C-level', '2': '2 Diretoria', '3': '3 Gerência' };

export const DOMINIOS_PESSOAIS = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'yahoo.com.br', 'icloud.com', 'live.com', 'bol.com.br', 'uol.com.br', 'terra.com.br'];
export const EMAILS_FUNCAO = ['contato', 'info', 'eventos', 'comercial', 'marketing', 'rh', 'financeiro', 'suporte', 'atendimento', 'noreply'];
export const SENHAS_VAZADAS = ['123456789012', 'senha1234567', 'password1234', 'qwertyuiop12', 'organizadora2026'];

const USUARIOS = [
  { id: 'USR-1', nome: 'Lia Campos', email: 'lia.campos@organizadora.example', status: 'Ativo', papeis: { pessoas: 'Gestor', empresas: 'Gestor', eventos: 'Gestor', comunidades: 'Gestor' }, admin: false, exportar: true, ultimoAcesso: '2026-10-08T08:02' },
  { id: 'USR-2', nome: 'Marcelo Tavares', email: 'marcelo.tavares@organizadora.example', status: 'Ativo', papeis: { pessoas: 'Editor', empresas: 'Editor', eventos: 'Editor', comunidades: 'Editor' }, admin: false, exportar: true, ultimoAcesso: '2026-10-07T18:40' },
  { id: 'USR-3', nome: 'Bianca Duarte', email: 'bianca.duarte@organizadora.example', status: 'Ativo', papeis: { pessoas: 'Leitor', empresas: 'Leitor', eventos: 'Leitor', comunidades: 'Leitor' }, admin: false, exportar: false, ultimoAcesso: '2026-10-06T11:15' },
  { id: 'USR-4', nome: 'Renato Oliveira', email: 'renato.oliveira@organizadora.example', status: 'Ativo', papeis: { pessoas: 'Gestor', empresas: 'Gestor', eventos: 'Gestor', comunidades: 'Gestor' }, admin: true, exportar: true, ultimoAcesso: '2026-10-01T09:30' },
  { id: 'USR-5', nome: 'Camila Nogueira', email: 'camila.nogueira@organizadora.example', status: 'Convidado', papeis: { pessoas: 'Leitor', empresas: 'Leitor', eventos: 'Editor', comunidades: 'Leitor' }, admin: false, exportar: false, ultimoAcesso: null, convidadoEm: '2026-10-07T10:00' },
  { id: 'USR-6', nome: 'Fábio Mattos', email: 'fabio.mattos@organizadora.example', status: 'Desativado', papeis: { pessoas: 'Editor', empresas: 'Editor', eventos: 'Editor', comunidades: 'Editor' }, admin: false, exportar: false, ultimoAcesso: '2026-05-20T17:05' },
];

// code, nome, razão, país, tipo, ident, categoria, relacionamento, porte, ano, cidade, uf, domínio, verificado, extra
const EMP = [
  ['EMP-000045', 'Acme Energia', 'Acme Energia S.A.', 'Brasil', 'CNPJ', '48291735000148', 'Energia', ['Evento', 'Patrocinador'], '5.000 ou mais', 2025, 'São Paulo', 'SP', 'acmeenergia.example', '2026-09-01'],
  ['EMP-000046', 'Beta Cloud', 'Beta Cloud Tecnologia Ltda.', 'Brasil', 'CNPJ', '12ABC34501DE35', 'Tecnologia', 'Patrocinador', '1.000 a 4.999', 2025, 'Campinas', 'SP', 'betacloud.example', '2026-09-05'],
  ['EMP-000047', 'Gama Seguros', 'Gama Seguros S.A.', 'Brasil', 'CNPJ', '30958417000122', 'Finanças', 'Evento', '1.000 a 4.999', 2024, 'Rio de Janeiro', 'RJ', 'gamaseguros.example', '2026-07-22'],
  ['EMP-000048', 'Delta Saúde', 'Delta Saúde Ltda.', 'Brasil', 'CNPJ', '61520398000181', 'Saúde', 'Evento', '250 a 999', 2021, 'Belo Horizonte', 'MG', 'deltasaude.example', '2022-02-02'],
  ['EMP-000049', 'Fênix Telecom', 'Fênix Telecomunicações S.A.', 'Brasil', 'CNPJ', '77401625000190', 'Telecomunicações', 'Patrocinador', '5.000 ou mais', 2025, 'São Paulo', 'SP', 'fenixtelecom.example', '2026-04-30'],
  ['EMP-000050', 'Kappa Segurança', 'Kappa Segurança Digital Ltda.', 'Brasil', 'CNPJ', '20873641000168', 'Tecnologia', 'Patrocinador', '250 a 999', 2025, 'Curitiba', 'PR', 'kappaseguranca.example', '2025-12-10'],
  ['EMP-000051', 'Lumen Dados', 'Lumen Dados e Analytics Ltda.', 'Brasil', 'CNPJ', '53719082000195', 'Tecnologia', 'Patrocinador', '50 a 249', 2025, 'Florianópolis', 'SC', 'lumendados.example', '2026-08-01'],
  ['EMP-000052', 'Vale Solar Energia', 'Vale Solar Energia S.A.', 'Brasil', 'CNPJ', '84625103000137', 'Energia', 'Evento', '250 a 999', 2025, 'Recife', 'PE', 'valesolar.example', '2026-06-20'],
  ['EMP-000053', 'Íris Educação', 'Instituto Íris de Educação Ltda.', 'Brasil', 'CNPJ', '19384756000100', 'Outros', 'Evento', '50 a 249', 2023, 'Porto Alegre', 'RS', 'iriseducacao.example', '2026-02-14', { categoriaRevisar: true }],
  ['EMP-000054', 'Cometa Alimentos', 'Cometa Alimentos Ltda.', 'Brasil', 'CNPJ', '41827365000181', 'Alimentos e Bebidas', 'Evento', null, null, 'Goiânia', 'GO', 'cometaalimentos.example', null],
  ['EMP-000055', 'Ômega Têxtil', 'Ômega Têxtil Ltda.', 'Brasil', 'CNPJ', '70265914000160', 'Moda', 'Evento', '250 a 999', 2023, 'Blumenau', 'SC', 'omegatextil.example', '2025-03-20', { status: 'Arquivado', statusAnterior: 'Ativo', statusMotivo: 'Empresa encerrada', arquivadoEm: '2025-08-15T10:20', arquivadoPor: 'Marcelo Tavares' }],
  ['EMP-000056', 'Andes Retail', 'Andes Retail S.A.S.', 'Colômbia', 'NIT', '9001234568', 'Varejo', 'Evento', '1.000 a 4.999', 2025, 'Bogotá', 'Bogotá D.C.', 'andesretail.example', '2026-07-07', { telefone: '+576013000056' }],
  ['EMP-000057', 'Pacífico Logística', 'Pacífico Logística SpA', 'Chile', 'RUT', '761234560', 'Logística', 'Evento', '250 a 999', 2025, 'Santiago', 'Región Metropolitana', 'pacificologistica.example', '2026-01-15', { telefone: null }],
  ['EMP-000058', 'Lakeview Analytics', 'Lakeview Analytics LLC', 'Estados Unidos', 'EIN', '', 'Tecnologia', 'Fornecedor', '50 a 249', 2025, 'Austin', 'TX', 'lakeviewanalytics.example', '2025-09-19', { identND: 'Empresa não informou o EIN', telefone: '+15125550158', origem: 'Manual', criadoEm: '2025-09-19T11:05' }],
  ['EMP-000059', 'Rede Gestores TI', 'Associação Rede de Gestores de TI', 'Brasil', 'CNPJ', '35790826000186', 'Outros', 'Parceiro', '1 a 49', 2025, 'Brasília', 'DF', 'redegestoresti.example', '2026-03-03', { origem: 'Manual', criadoEm: '2026-03-03T15:20' }],
  ['EMP-000060', 'Zeta Construções', 'Zeta Construções Ltda.', 'Brasil', 'CNPJ', '61589023000178', 'Construção', 'Evento', '50 a 249', 2022, 'Campinas', 'SP', 'zetaconstrucoes.example', '2025-04-11', { status: 'Inativo', statusMotivo: 'Empresa encerrada' }],
];

// code, nome, sobrenome, e-mail, empresa ('sem' | 'pend'), cargo, tipo, nível, verificado, extra
const PES = [
  ['PES-000123', 'Ana', 'Souza', 'ana.souza@acmeenergia.example', 'EMP-000045', 'Diretora de Tecnologia', 'CIO', '1', '2026-08-12T14:32', { relacionamento: ['Evento'], inicio: '2021-01-04', linkedin: 'https://www.linkedin.com/in/ana-souza-exemplo', siriusId: '10482', verificadoPor: 'Lia Campos', atualizadoEm: '2026-08-12T14:32', atualizadoPor: 'Lia Campos', emailsAnteriores: [{ email: 'ana.souza@gamaseguros.example', ate: '2020-12-18' }] }],
  ['PES-000124', 'Bruno', 'Lima', 'bruno.lima@acmeenergia.example', 'EMP-000045', 'Diretor Financeiro', 'CFO', '1', '2025-02-03', { relacionamento: ['Evento', 'Patrocinador'], genero: 'Feminino', inicio: '2019-03-01' }],
  ['PES-000125', 'Carla', 'Mendes', 'carla.mendes@acmeenergia.example', 'EMP-000045', 'Gerente de Infraestrutura', 'Gerente', '3', '2024-03-15'],
  ['PES-000126', 'Diego', 'Rocha', 'diego.rocha@acmeenergia.example', 'EMP-000045', 'Coordenador de Dados', 'Coordenador', null, null, { siriusId: '20417' }],
  ['PES-000130', 'Ricardo', 'Barros', 'ricardo.barros@betacloud.example', 'EMP-000046', 'Diretor Comercial', 'Diretor', '2', '2026-09-05', { origem: 'Manual', criadoEm: '2026-03-12T10:40' }],
  ['PES-000131', 'Marina', 'Alves', 'contato@betacloud.example', 'EMP-000046', 'Analista de Marketing', 'Outro', null, '2026-01-10'],
  ['PES-000140', 'Carlos', 'Dias', 'carlos.dias@gamaseguros.example', 'EMP-000047', 'Superintendente de TI', 'CIO', '1', '2026-07-22', { relacionamento: ['Evento', 'Patrocinador'] }],
  ['PES-000141', 'Carlos', 'Dias', 'cdias@gamaseguros.example', 'EMP-000047', 'Gerente de Sistemas', 'Gerente', '3', '2026-07-22'],
  ['PES-000150', 'Felipe', 'Araújo', 'felipe.araujo@deltasaude.example', 'EMP-000048', 'CTO', 'CTO', '1', '2026-05-18', { inicio: '2020-08-03' }],
  ['PES-000160', 'Pedro', 'Santos', 'pedro.santos@fenixgrupo.example', 'EMP-000049', 'Diretor de TI', 'Diretor', '2', '2026-04-30'],
  ['PES-000161', 'Roberto', '', 'roberto@fenixtelecom.example', 'EMP-000049', 'Gerente de Redes', 'Gerente', '3', null, { siriusId: '18833' }],
  ['PES-000170', 'Luana', 'Ribeiro', 'luana.ribeiro@kappaseguranca.example', 'EMP-000050', 'Head de Parcerias', 'Outro', null, null, { siriusId: '21590' }],
  ['PES-000171', 'Otávio', 'Lopes', 'otavio.lopes@kappaseguranca.example', 'EMP-000050', 'CEO', 'CEO', '1', '2021-05-10'],
  ['PES-000180', 'Rafael', 'Gomes', 'rafael.gomes@lumendados.example', 'EMP-000051', 'Diretor de Vendas', 'Diretor', '2', '2026-08-01', { origem: 'Manual', criadoEm: '2026-05-20T09:12' }],
  ['PES-000190', 'Elisa', 'Prado', 'elisa.prado@valesolar.example', 'EMP-000052', 'CIO', 'CIO', '1', '2026-06-20'],
  ['PES-000191', 'Helena', 'Costa', 'helena.costa@valesolar.example', 'EMP-000052', 'Diretora Financeira', 'CFO', '1', '2025-09-01', { naoContatar: { data: '2026-03-10', origem: 'Pedido do titular por e-mail', motivo: 'Não quer receber convites', por: 'Lia Campos' } }],
  ['PES-000200', 'Juliana', 'Freitas', 'juliana.freitas@gmail.com', 'EMP-000053', 'Gerente de TI', 'Gerente', '3', '2026-02-14', { emailPessoal: { por: 'Lia Campos', em: '2026-02-14', justificativa: 'Usa só o e-mail pessoal; confirmado por telefone.' } }],
  ['PES-000210', 'Sérgio', 'Moura', 'sergio.moura@cometaalimentos.example', 'EMP-000054', 'CIO', 'CIO', '1', '2025-11-11'],
  ['PES-000220', 'Gustavo', 'Pires', 'gustavo.pires@omegatextil.example', 'EMP-000055', 'Diretor de Operações', 'COO', '1', '2025-03-20'],
  ['PES-000230', 'Valentina', 'Gómez', 'valentina.gomez@andesretail.example', 'EMP-000056', 'Directora de Tecnología', 'CIO', '1', '2026-07-07', { idioma: 'Espanhol', alcance: 'Internacional', celular: '+573100000230', telefone: null }],
  ['PES-000240', 'Emily', 'Carter', 'emily.carter@lakeviewanalytics.example', 'EMP-000058', 'Chief Technology Officer', 'CTO', '1', '2025-09-19', { idioma: 'Inglês', alcance: 'Internacional', telefone: '+15125550140', celular: null, origem: 'Manual', criadoEm: '2025-09-19T11:20' }],
  ['PES-000250', 'Paula', 'Reis', 'paula.reis@reisconsultoria.example', 'sem', null, null, null, '2026-06-02'],
  ['PES-000251', 'Marcos', 'Teixeira', 'marcos.teixeira@vertexlog.example', 'pend', null, null, null, null, { siriusId: '15208' }],
  ['PES-000252', 'Sofia', 'Martins', 'sofia.martins@gamaseguros.example', 'pend', null, null, null, '2026-09-30'],
  ['PES-000253', 'Jorge', 'Batista', 'jorge.batista@valesolar.example', 'sem', null, null, null, '2026-06-30', { status: 'Inativo', statusMotivo: 'Aposentado' }],
  ['PES-000260', 'Rita', 'Fonseca', 'rita.fonseca@deltasaude.example', 'EMP-000048', 'Gerente de Compras', 'Gerente', '3', '2026-05-12', { status: 'Arquivado', statusAnterior: 'Ativo', statusMotivo: 'Saiu do mercado', arquivadoEm: '2026-10-06T16:45', arquivadoPor: 'Marcelo Tavares' }],
  ['PES-000270', 'Lúcia', 'Andrade', 'lucia.andrade@redegestoresti.example', 'EMP-000059', 'Presidente', 'CEO', '1', '2026-03-03', { origem: 'Manual', criadoEm: '2026-03-03T15:40' }],
];
const FEM = 'Ana Carla Marina Luana Elisa Helena Juliana Valentina Emily Paula Sofia Rita Lúcia'.split(' ');
const SEM_GENERO = ['PES-000161', 'PES-000251'];

const ENCERRADOS = [
  ['PES-000123', 'EMP-000047', 'Gerente de TI', 'Gerente', '3', '2016-03-01', '2020-12-18'],
  ['PES-000124', 'EMP-000049', 'Gerente Financeiro', 'Gerente', '3', '2015-01-15', '2019-02-28'],
  ['PES-000250', 'EMP-000048', 'CIO', 'CIO', '1', '2017-04-10', '2023-07-31'],
  ['PES-000252', 'EMP-000047', 'Analista de Sistemas', 'Especialista', null, '2019-05-06', '2026-09-30'],
  ['PES-000253', 'EMP-000052', 'Diretor de Operações', 'COO', '1', '2012-02-02', '2026-06-30'],
];

const FIN = [
  ['EMP-000045', 'Receita líquida', 2024, 8650000000, 'BRL', 'Relatório publicado', 'Alta'],
  ['EMP-000045', 'Receita líquida', 2025, 9050000000, 'BRL', 'Relatório publicado', 'Alta'],
  ['EMP-000045', 'Investimento em TI (CAPEX)', 2025, 96000000, 'BRL', 'Informado pela empresa', 'Média'],
  ['EMP-000045', 'Faturamento bruto', 2022, 8400000000, 'BRL', 'Relatório publicado', 'Alta'],
  ['EMP-000045', 'Faturamento bruto', 2023, 9100000000, 'BRL', 'Relatório publicado', 'Alta'],
  ['EMP-000045', 'Faturamento bruto', 2024, 9750000000, 'BRL', 'Relatório publicado', 'Alta'],
  ['EMP-000045', 'Faturamento bruto', 2025, 10200000000, 'BRL', 'Relatório publicado', 'Alta'],
  ['EMP-000045', 'Investimento em TI (CAPEX e OPEX)', 2023, 182000000, 'BRL', 'Informado pela empresa', 'Média'],
  ['EMP-000045', 'Investimento em TI (CAPEX e OPEX)', 2024, 201500000, 'BRL', 'Informado pela empresa', 'Média'],
  ['EMP-000045', 'Investimento em TI (CAPEX e OPEX)', 2025, 214000000, 'BRL', 'Estimativa interna', 'Baixa'],
  ['EMP-000056', 'Faturamento bruto', 2025, 1850000000000, 'COP', 'Fonte de mercado', 'Média'],
  ['EMP-000054', 'Faturamento bruto', 2019, 320000000, 'BRL', 'Migração Sirius', 'Baixa'],
  ['EMP-000054', 'Investimento em TI (CAPEX e OPEX)', 1985, 4100000, 'BRL', 'Migração Sirius', 'Baixa'],
  ['EMP-000048', 'Faturamento bruto', 2024, 52000000, 'USD', 'Migração Sirius', 'Baixa'],
  ['EMP-000048', 'Faturamento bruto', 2023, 238000000, 'BRL', 'Relatório publicado', 'Alta'],
];

const EDICOES = [
  ['EVT-000010', 'SER-000001', 'Summit de CIOs 2025', '2025-09-10', '2025-09-11', 'São Paulo', 'Brasil', 'Presencial', 'Realizada'],
  ['EVT-000011', 'SER-000001', 'Summit de CIOs 2026', '2026-09-15', '2026-09-16', 'São Paulo', 'Brasil', 'Presencial', 'Realizada'],
  ['EVT-000012', 'SER-000001', 'Summit de CIOs 2027', '2027-09-14', '2027-09-15', 'São Paulo', 'Brasil', 'Presencial', 'Planejada'],
  ['EVT-000013', 'SER-000002', 'Fórum Latam de Tecnologia 2026', '2026-04-22', '2026-04-22', 'Bogotá', 'Colômbia', 'Híbrido', 'Realizada'],
];
const EMP_EVT = [
  ['EVT-000010', 'EMP-000050', 'Patrocinadora', 'Master', 450000, 'BRL'],
  ['EVT-000010', 'EMP-000046', 'Patrocinadora', 'Ouro', 280000, 'BRL'],
  ['EVT-000010', 'EMP-000051', 'Expositora', null, null, null],
  ['EVT-000011', 'EMP-000046', 'Patrocinadora', 'Master', 500000, 'BRL'],
  ['EVT-000011', 'EMP-000050', 'Patrocinadora', 'Ouro', 300000, 'BRL'],
  ['EVT-000011', 'EMP-000049', 'Patrocinadora', 'Prata', 180000, 'BRL'],
  ['EVT-000011', 'EMP-000051', 'Expositora', null, null, null],
  ['EVT-000011', 'EMP-000059', 'Apoiadora', null, null, null],
  ['EVT-000013', 'EMP-000046', 'Patrocinadora', 'Prata', 40000, 'USD'],
];
// edição, pessoa (null = removido), papel, status, cargo na data (quando difere do vínculo atual)
const PART = [
  ['EVT-000010', 'PES-000123', 'Palestrante', 'Presente', 'Gerente Executiva de TI'],
  ['EVT-000010', 'PES-000190', 'Participante', 'Presente'],
  ['EVT-000010', 'PES-000150', 'Participante', 'Ausente'],
  ['EVT-000010', 'PES-000260', 'Participante', 'Presente'],
  ['EVT-000010', 'PES-000171', 'Executivo patrocinador', 'Presente'],
  ['EVT-000010', null, 'Participante', 'Presente'],
  ['EVT-000011', 'PES-000123', 'Participante', 'Presente'],
  ['EVT-000011', 'PES-000140', 'Palestrante', 'Presente'],
  ['EVT-000011', 'PES-000190', 'Moderador', 'Presente'],
  ['EVT-000011', 'PES-000230', 'Participante', 'Ausente'],
  ['EVT-000011', 'PES-000210', 'Participante', 'Cancelado'],
  ['EVT-000011', 'PES-000130', 'Executivo patrocinador', 'Presente'],
  ['EVT-000011', 'PES-000180', 'Executivo patrocinador', 'Presente'],
  ['EVT-000012', 'PES-000123', 'Participante', 'Convidado'],
  ['EVT-000012', 'PES-000190', 'Participante', 'Convidado'],
  ['EVT-000013', 'PES-000230', 'Palestrante', 'Presente'],
  ['EVT-000013', 'PES-000240', 'Participante', 'Presente'],
];

export function seed(cnpjDV) {
  const db = { pessoas: [], empresas: [], vinculos: [], financeiro: [], series: [], edicoes: [], participacoes: [], empresasEvento: [], comunidades: [], membros: [], solucoes: [], premios: [], notas: [], historico: [], naoDuplicados: [], duplicados: [{ id: 'PES-000140|PES-000141', a: 'PES-000140', b: 'PES-000141' }], supressao: [], usuarios: JSON.parse(JSON.stringify(USUARIOS)) };
  db.seq = { PES: 5000, EMP: 1500, EVT: 13, SER: 2, COM: 3, SOL: 16, n: 1 };
  db.config = {
    limites: { atencao: 730, critico: 1461, similaridade: 0.6 },
    dominiosPessoais: DOMINIOS_PESSOAIS.map(d => ({ id: d, dominio: d, origem: 'Lista pública' })),
    emailsFuncao: EMAILS_FUNCAO.slice(),
    listas: JSON.parse(JSON.stringify(LISTAS_SEED)),
  };
  let n = 1; const id = p => p + '-' + (n++);
  const hist = (alvo, em, usuario, acao, detalhe, extra) => db.historico.push({ id: id('H'), alvo, em, usuario, acao, detalhe: detalhe || '', ...(extra || {}) });
  const siriusId = code => String(10000 + (parseInt(code.slice(-4), 10) * 7919) % 89999);

  for (const r of EMP) {
    const [code, nome, razao, pais, idTipo, ident, categoria, rel, porte, porteAno, cidade, uf, dom, verif, x = {}] = r;
    const pa = PAISES.find(p => p.nome === pais);
    const manual = x.origem === 'Manual';
    const e = {
      id: code, nome, razao, pais, idTipo, ident: ident || '', identND: x.identND || null, categoria, relacionamento: Array.isArray(rel) ? rel : [rel], porte, porteAno,
      site: 'https://www.' + dom, dominios: [dom], dominiosAutorizados: [],
      telefone: 'telefone' in x ? x.telefone : (pais === 'Brasil' ? '+55' + DDD[cidade] + '30000' + code.slice(-3) : null),
      linkedin: '', cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade, uf, descricao: '', resumo: '', moeda: pa.moeda,
      categoriaRevisar: !!x.categoriaRevisar, status: x.status || 'Ativo', statusMotivo: x.statusMotivo || null, statusAnterior: x.statusAnterior || null,
      arquivadoEm: x.arquivadoEm || null, arquivadoPor: x.arquivadoPor || null,
      origem: manual ? 'Manual' : 'Migração Sirius', siriusId: manual ? null : siriusId(code),
      criadoEm: manual ? x.criadoEm : MIGRACAO, criadoPor: manual ? 'Marcelo Tavares' : 'Migração Sirius',
      verificadoEm: verif, verificadoPor: verif ? (verif < '2025-01-06' ? 'Sirius (data migrada)' : 'Marcelo Tavares') : null,
    };
    e.atualizadoEm = verif && verif > e.criadoEm.slice(0, 10) ? verif : e.criadoEm;
    e.atualizadoPor = e.atualizadoEm === e.criadoEm ? e.criadoPor : e.verificadoPor;
    db.empresas.push(e);
    if (manual) hist(code, e.criadoEm, e.criadoPor, 'Registro criado', 'Cadastro manual');
    else hist(code, MIGRACAO, 'Migração Sirius', 'Registro migrado', 'ID Sirius ' + e.siriusId);
    if (x.status === 'Arquivado') hist(code, x.arquivadoEm, x.arquivadoPor, 'Arquivou', 'Motivo: ' + x.statusMotivo);
    if (x.status === 'Inativo') hist(code, verif + 'T09:00', 'Marcelo Tavares', 'Inativou', 'Motivo: ' + x.statusMotivo);
  }
  const empById = Object.fromEntries(db.empresas.map(e => [e.id, e]));

  for (const r of PES) {
    const [code, nome, sobrenome, email, emp, cargo, tipo, nivel, verif, x = {}] = r;
    const manual = x.origem === 'Manual';
    const e = empById[emp];
    const dd = e && e.pais === 'Brasil' ? DDD[e.cidade] : null;
    const genero = x.genero || (SEM_GENERO.includes(code) ? null : (FEM.includes(nome) ? 'Feminino' : 'Masculino')); // x.genero: exemplo do aviso de RN-PES-011
    const p = {
      id: code, nome, sobrenome, genero, saudacao: genero === 'Feminino' ? 'Prezada' : genero === 'Masculino' ? 'Prezado' : 'Prezado(a)',
      idioma: x.idioma || 'Português', alcance: x.alcance || 'Nacional', email, emailsAnteriores: x.emailsAnteriores || [],
      telefone: 'telefone' in x ? x.telefone : (dd ? '+55' + dd + '30000' + code.slice(-3) : null),
      celular: 'celular' in x ? x.celular : (dd ? '+55' + dd + '990000' + code.slice(-3) : null),
      relacionamento: x.relacionamento || [], linkedin: x.linkedin || '', afiliacao: emp === 'sem' ? 'sem' : emp === 'pend' ? 'pendente' : 'empresa',
      naoContatar: x.naoContatar || null, emailPessoal: x.emailPessoal || null, resumo: '',
      status: x.status || 'Ativo', statusMotivo: x.statusMotivo || null, statusAnterior: x.statusAnterior || null,
      arquivadoEm: x.arquivadoEm || null, arquivadoPor: x.arquivadoPor || null,
      origem: manual ? 'Manual' : 'Migração Sirius', siriusId: manual ? null : (x.siriusId || siriusId(code)),
      criadoEm: manual ? x.criadoEm : MIGRACAO, criadoPor: manual ? 'Marcelo Tavares' : 'Migração Sirius',
      verificadoEm: verif, verificadoPor: x.verificadoPor || (verif ? (verif < '2025-01-06' ? 'Sirius (data migrada)' : 'Marcelo Tavares') : null),
    };
    p.atualizadoEm = x.atualizadoEm || (verif && verif > p.criadoEm.slice(0, 10) ? verif : p.criadoEm);
    p.atualizadoPor = x.atualizadoPor || (p.atualizadoEm === p.criadoEm ? p.criadoPor : p.verificadoPor);
    db.pessoas.push(p);
    if (e) db.vinculos.push({ id: id('V'), pessoaId: code, empresaId: emp, cargo, tipo, nivel, inicio: x.inicio || null, fim: null });
    if (manual) hist(code, p.criadoEm, p.criadoPor, 'Registro criado', 'Cadastro manual');
    else hist(code, MIGRACAO, 'Migração Sirius', 'Registro migrado', 'ID Sirius ' + p.siriusId);
    if (x.naoContatar) hist(code, x.naoContatar.data + 'T10:30', x.naoContatar.por, 'Marcou Não contatar', 'Origem: ' + x.naoContatar.origem + '; motivo: ' + x.naoContatar.motivo);
    if (x.emailPessoal) hist(code, x.emailPessoal.em + 'T14:10', x.emailPessoal.por, 'Autorizou e-mail pessoal', 'Justificativa: ' + x.emailPessoal.justificativa);
    if (x.status === 'Arquivado') hist(code, x.arquivadoEm, x.arquivadoPor, 'Arquivou', 'Motivo: ' + x.statusMotivo);
    if (x.status === 'Inativo') hist(code, '2026-06-30T17:00', 'Marcelo Tavares', 'Inativou', 'Motivo: ' + x.statusMotivo);
  }
  for (const [pid, eid, cargo, tipo, nivel, inicio, fim] of ENCERRADOS) db.vinculos.push({ id: id('V'), pessoaId: pid, empresaId: eid, cargo, tipo, nivel, inicio, fim });

  // Histórico de Ana Souza (A.10) e Sofia Martins
  hist('PES-000123', '2026-03-02T10:05', 'Marcelo Tavares', 'Editou', 'Verificado em atualizado', { campo: 'Celular', de: '', para: '+55 11 99000-0123' });
  hist('PES-000123', '2026-08-12T14:32', 'Lia Campos', 'Editou o vínculo', 'Verificado em atualizado', { campo: 'Cargo', de: 'Gerente Executiva de TI', para: 'Diretora de Tecnologia' });
  hist('PES-000123', '2026-08-12T14:32', 'Lia Campos', 'Editou o vínculo', '', { campo: 'Nível', de: '2', para: '1' });
  hist('PES-000123', '2026-09-16T18:20', 'Marcelo Tavares', 'Participação alterada', 'Summit de CIOs 2026', { campo: 'Status de presença', de: 'Confirmado', para: 'Presente' });
  hist('PES-000123', '2026-10-02T09:14', 'Lia Campos', 'Nota adicionada', '');
  hist('PES-000252', '2026-09-30T11:30', 'Marcelo Tavares', 'Desvinculou', 'Gama Seguros; escolha: Revisar depois', { campo: 'Afiliação', de: 'Empresa', para: 'Pendente' });
  hist('EMP-000045', '2026-09-20T16:40', 'Marcelo Tavares', 'Nota adicionada', '');

  for (const [eid, metrica, ano, valor, moeda, fonte, confianca] of FIN) db.financeiro.push({ id: id('F'), empresaId: eid, metrica, ano, valor, moeda, fonte, confianca, obs: '' });

  db.series.push({ id: 'SER-000001', nome: 'Summit de CIOs', descricao: '' }, { id: 'SER-000002', nome: 'Fórum Latam de Tecnologia', descricao: '' });
  for (const [code, serieId, nome, inicio, fim, cidade, pais, formato, status] of EDICOES) db.edicoes.push({ id: code, serieId, nome, inicio, fim, cidade, pais, local: '', formato, status, descricao: '' });
  for (const [ed, eid, papel, cota, valor, moeda] of EMP_EVT) db.empresasEvento.push({ id: id('EE'), edicaoId: ed, empresaId: eid, papel, cota, valor, moeda, obs: '' });
  const vincAt = (pid, data) => db.vinculos.filter(v => v.pessoaId === pid).find(v => (!v.inicio || v.inicio <= data) && (!v.fim || v.fim >= data)) || db.vinculos.find(v => v.pessoaId === pid && !v.fim);
  for (const [ed, pid, papel, presenca, cargoData] of PART) {
    const edi = db.edicoes.find(x => x.id === ed); const v = pid ? vincAt(pid, edi.inicio) : null;
    db.participacoes.push({ id: id('PA'), edicaoId: ed, pessoaId: pid, papel, presenca, empresaNaData: v ? v.empresaId : null, cargoNaData: cargoData || (v ? v.cargo : ''), obs: '' });
  }

  db.comunidades.push(
    { id: 'COM-000001', nome: 'CIOs de Energia', descricao: '', responsavel: 'Lia Campos', status: 'Ativo' },
    { id: 'COM-000002', nome: 'CFOs Brasil', descricao: '', responsavel: 'Lia Campos', status: 'Ativo' },
    { id: 'COM-000003', nome: 'Conselho de Segurança Digital', descricao: '', responsavel: 'Marcelo Tavares', status: 'Ativo' },
  );
  for (const [c, pid, papel, desde, ate] of [
    ['COM-000001', 'PES-000123', 'Líder', '2024-03-01'], ['COM-000001', 'PES-000190', 'Membro', '2025-06-01'], ['COM-000001', 'PES-000125', 'Membro', '2023-02-10'],
    ['COM-000002', 'PES-000124', 'Membro', '2024-05-15'], ['COM-000002', 'PES-000191', 'Membro', '2023-08-20'],
    ['COM-000003', 'PES-000140', 'Curador', '2025-02-01'], ['COM-000003', 'PES-000171', 'Membro', '2025-02-01', '2026-06-30'],
  ]) db.membros.push({ id: id('M'), comunidadeId: c, pessoaId: pid, papel, desde, ate: ate || null });

  for (const [code, nome, eid, cat] of [
    ['SOL-000010', 'Beta Cloud Backup', 'EMP-000046', 'Cloud Computing'], ['SOL-000011', 'Beta Cloud Edge', 'EMP-000046', 'Infraestrutura'],
    ['SOL-000012', 'Kappa SOC', 'EMP-000050', 'Segurança da informação'], ['SOL-000013', 'Kappa Zero Trust', 'EMP-000050', 'Segurança da informação'],
    ['SOL-000014', 'Fênix Fibra Empresarial', 'EMP-000049', 'Telecomunicações'], ['SOL-000015', 'Lumen Insights', 'EMP-000051', 'Dados e analytics'],
    ['SOL-000016', 'Lakeview Forecast', 'EMP-000058', 'Dados e analytics'],
  ]) db.solucoes.push({ id: code, empresaId: eid, nome, categoria: cat, descricao: '', status: 'Ativo' });

  db.premios.push(
    { id: id('PR'), nome: 'Prêmio Inovação em TI', categoria: 'Transformação digital', ano: 2026, edicaoId: 'EVT-000011', entidade: '', premiados: [{ tipo: 'pessoa', id: 'PES-000123' }] },
    { id: id('PR'), nome: 'Prêmio Inovação em TI', categoria: 'Segurança da informação', ano: 2025, edicaoId: 'EVT-000010', entidade: '', premiados: [{ tipo: 'empresa', id: 'EMP-000047' }] },
  );
  db.notas.push(
    { id: id('N'), alvo: 'PES-000123', texto: 'Confirmou interesse no Summit 2027.\nPrefere contato por e-mail, não por telefone.', autor: 'Lia Campos', em: '2026-10-02T09:14' },
    { id: id('N'), alvo: 'EMP-000045', texto: 'Nova diretoria de TI desde agosto. Revisar o organograma depois do Summit.', autor: 'Marcelo Tavares', em: '2026-09-20T16:40' },
  );
  // Base de exemplo compartilhada com o Laika (06/12/2026): cerca de 400 empresas e 2.000 pessoas a mais, todas fictícias.
  // As datas de verificação se espalham entre nunca, crítico, atenção e em dia, para a Revisão ter volume.
  const base = gerarBaseExemplo();
  const dia = (v, de, ate) => { const a = Date.parse(de), b = Date.parse(ate); return new Date(a + Math.floor(v * (b - a) / 864e5) * 864e5).toISOString().slice(0, 10); };
  const verifDe = v => v < 0.1 ? null : v < 0.24 ? dia((v - 0.1) / 0.14, '2020-03-01', '2022-10-31') : v < 0.42 ? dia((v - 0.24) / 0.18, '2023-01-10', '2024-11-20') : dia((v - 0.42) / 0.58, '2025-01-06', '2026-11-30');
  const porVerif = d => d ? (d < '2025-01-06' ? 'Sirius (data migrada)' : ['Marcelo Tavares', 'Lia Campos'][d.charCodeAt(9) % 2]) : null;
  const empCode = b => 'EMP-' + String(1000 + b.i).padStart(6, '0');
  for (const b of base.empresas) {
    const code = empCode(b), verif = verifDe((b.i * 0.6180339887) % 1);
    const ident = b.idTipo === 'CNPJ' && cnpjDV ? b.ident + cnpjDV(b.ident) : b.ident;
    const e = {
      id: code, nome: b.nome, razao: b.razao, pais: b.pais, idTipo: b.idTipo, ident, identND: null, categoria: b.segmento, relacionamento: b.relacionamento.slice(), porte: b.porte, porteAno: b.porteAno,
      naoDivulga: b.naoDivulga, site: 'https://www.' + b.dominio, dominios: [b.dominio], dominiosAutorizados: [],
      telefone: (b.pais === 'Brasil' ? '+55' : b.pais === 'Colômbia' ? '+57' : '+1') + b.ddd + '3' + String(2000000 + b.i * 173).slice(0, 7),
      linkedin: '', cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade: b.cidade, uf: b.uf, descricao: '', resumo: '', moeda: b.moeda,
      categoriaRevisar: false, status: 'Ativo', statusMotivo: null, statusAnterior: null, arquivadoEm: null, arquivadoPor: null,
      origem: 'Migração Sirius', siriusId: String(20000 + b.i), criadoEm: MIGRACAO, criadoPor: 'Migração Sirius', verificadoEm: verif, verificadoPor: porVerif(verif),
    };
    e.atualizadoEm = verif && verif > MIGRACAO.slice(0, 10) ? verif : MIGRACAO; e.atualizadoPor = e.atualizadoEm === MIGRACAO ? 'Migração Sirius' : e.verificadoPor;
    db.empresas.push(e);
    hist(code, MIGRACAO, 'Migração Sirius', 'Registro migrado', 'ID Sirius ' + e.siriusId);
    if (b.receita) for (const ano of [2024, 2025]) db.financeiro.push({ id: id('F'), empresaId: code, metrica: 'Receita líquida', ano, valor: b.receita[ano], moeda: b.moeda, fonte: 'Relatório publicado', confianca: 'Alta', obs: '' });
    if (b.investTI) db.financeiro.push({ id: id('F'), empresaId: code, metrica: 'Investimento em TI (CAPEX e OPEX)', ano: 2025, valor: b.investTI[2025], moeda: b.moeda, fonte: 'Informado pela empresa', confianca: 'Média', obs: '' });
  }
  for (const b of base.pessoas) {
    const code = 'PES-' + String(2000 + b.i).padStart(6, '0'), emp = base.empresas[b.empresa], verif = verifDe(b.verif);
    const p = {
      id: code, nome: b.nome, sobrenome: b.sobrenome, genero: b.genero, saudacao: b.genero === 'Feminino' ? 'Prezada' : 'Prezado',
      idioma: emp.pais === 'Brasil' ? 'Português' : emp.pais === 'Colômbia' ? 'Espanhol' : 'Inglês', alcance: emp.pais === 'Brasil' ? 'Nacional' : 'Internacional',
      email: b.email, emailsAnteriores: [], telefone: null, celular: b.celular, relacionamento: [], linkedin: b.linkedin, afiliacao: 'empresa',
      naoContatar: null, emailPessoal: null, resumo: '', status: 'Ativo', statusMotivo: null, statusAnterior: null, arquivadoEm: null, arquivadoPor: null,
      origem: 'Migração Sirius', siriusId: String(40000 + b.i), criadoEm: MIGRACAO, criadoPor: 'Migração Sirius', verificadoEm: verif, verificadoPor: porVerif(verif),
    };
    p.atualizadoEm = verif && verif > MIGRACAO.slice(0, 10) ? verif : MIGRACAO; p.atualizadoPor = p.atualizadoEm === MIGRACAO ? 'Migração Sirius' : p.verificadoPor;
    db.pessoas.push(p);
    db.vinculos.push({ id: id('V'), pessoaId: code, empresaId: empCode(emp), cargo: b.cargo, tipo: b.tipo, nivel: b.nivel, inicio: null, fim: null });
    hist(code, MIGRACAO, 'Migração Sirius', 'Registro migrado', 'ID Sirius ' + p.siriusId);
  }
  db.seq.n = n;
  return db;
}

// Registros de preenchimento (opcional): todos Ativos, verificados em 2026, sem problemas, fora de Energia e de eventos.
export function preenchimento(db, cnpjDV) {
  const nomesE = ['Aurora Varejo', 'Boreal Logística', 'Cedro Engenharia', 'Dínamo Mídia', 'Estrela Turismo', 'Farol Seguros', 'Granito Imóveis', 'Horizonte Saúde', 'Ipê Alimentos', 'Jade Moda', 'Lótus Serviços', 'Marés Hotelaria', 'Nexo Software', 'Orion Química', 'Prisma Educação', 'Quasar Telecom', 'Rumo Agro', 'Sigma Automotiva', 'Tucano Esportes', 'Urbe Construtora'];
  const cats = ['Varejo', 'Logística', 'Construção', 'Mídia', 'Viagens', 'Finanças', 'Imóveis', 'Saúde', 'Alimentos e Bebidas', 'Moda', 'Serviços', 'Hospitalidade', 'Tecnologia', 'Químicos', 'Educação', 'Telecomunicações', 'Agricultura', 'Automotivo', 'Esportes', 'Construção'];
  const cid = [['São Paulo', 'SP'], ['Campinas', 'SP'], ['Rio de Janeiro', 'RJ'], ['Belo Horizonte', 'MG'], ['Curitiba', 'PR'], ['Porto Alegre', 'RS'], ['Recife', 'PE'], ['Brasília', 'DF']];
  const nomes = ['Adriana', 'Beatriz', 'Caio', 'Daniela', 'Eduardo', 'Fernanda', 'Gabriel', 'Heloísa', 'Igor', 'Joana', 'Karina', 'Leonardo', 'Mariana', 'Nicolas', 'Olívia', 'Paulo', 'Renata', 'Samuel', 'Tatiana', 'Vinícius'];
  const sobren = ['Almeida', 'Barbosa', 'Cardoso', 'Duarte', 'Esteves', 'Ferraz', 'Guimarães', 'Henriques', 'Ibrahim', 'Jardim', 'Leal', 'Machado', 'Nascimento', 'Oliveira', 'Peixoto', 'Queiroz', 'Ramos', 'Siqueira', 'Toledo', 'Vasconcelos'];
  const cargos = [['Diretora de TI', 'Diretor', '2'], ['Gerente de Sistemas', 'Gerente', '3'], ['CIO', 'CIO', '1'], ['Diretor Financeiro', 'CFO', '1']];
  nomesE.forEach((nome, i) => {
    const code = 'EMP-' + String(700 + i).padStart(6, '0');
    const base = String(51000000 + i * 137).padStart(8, '0') + '0001';
    const [cidade, uf] = cid[i % cid.length];
    const dom = nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '') + '.example';
    db.empresas.push({ id: code, nome, razao: nome + ' Ltda.', pais: 'Brasil', idTipo: 'CNPJ', ident: base + cnpjDV(base), identND: null, categoria: cats[i], relacionamento: ['Evento'], porte: '250 a 999', porteAno: 2025, site: 'https://www.' + dom, dominios: [dom], dominiosAutorizados: [], telefone: '+55' + DDD[cidade] + '3000' + String(700 + i).slice(-4), linkedin: '', cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade, uf, descricao: '', resumo: '', moeda: 'BRL', categoriaRevisar: false, status: 'Ativo', statusMotivo: null, statusAnterior: null, arquivadoEm: null, arquivadoPor: null, origem: 'Manual', siriusId: null, criadoEm: '2026-02-10T10:00', criadoPor: 'Marcelo Tavares', verificadoEm: '2026-0' + (1 + i % 9) + '-15', verificadoPor: 'Marcelo Tavares', atualizadoEm: '2026-0' + (1 + i % 9) + '-15', atualizadoPor: 'Marcelo Tavares', preenchimento: true });
    for (let k = 0; k < 2; k++) {
      const j = i * 2 + k; const pc = 'PES-' + String(700 + j).padStart(6, '0');
      const nm = nomes[j % 20], sb = sobren[(j * 7) % 20]; const [cargo, tipo, nivel] = cargos[(i + k) % 4];
      const fem = /a$/.test(nm) || ['Heloísa', 'Olívia'].includes(nm);
      db.pessoas.push({ id: pc, nome: nm, sobrenome: sb, genero: fem ? 'Feminino' : 'Masculino', saudacao: fem ? 'Prezada' : 'Prezado', idioma: 'Português', alcance: 'Nacional', email: (nm + '.' + sb).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') + '@' + dom, emailsAnteriores: [], telefone: null, celular: null, linkedin: '', afiliacao: 'empresa', naoContatar: null, emailPessoal: null, resumo: '', status: 'Ativo', statusMotivo: null, statusAnterior: null, arquivadoEm: null, arquivadoPor: null, origem: 'Manual', siriusId: null, criadoEm: '2026-02-10T10:00', criadoPor: 'Marcelo Tavares', verificadoEm: '2026-0' + (1 + j % 9) + '-20', verificadoPor: 'Marcelo Tavares', atualizadoEm: '2026-0' + (1 + j % 9) + '-20', atualizadoPor: 'Marcelo Tavares', preenchimento: true });
      db.vinculos.push({ id: 'V-F' + j, pessoaId: pc, empresaId: code, cargo, tipo, nivel, inicio: null, fim: null });
    }
  });
}
