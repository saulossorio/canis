// Canis — regras: formatos, validação, saúde, filtros e exportação
export const pad = n => String(n).padStart(2, '0');
export const norm = s => (s ?? '').toString().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export const tokens = q => norm(q).trim().split(/\s+/).filter(Boolean);

let TODAY = (() => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); })(); // data real do navegador (antes fixa em 08/10/2026)
export const setToday = d => { TODAY = d; };
export const todayISO = () => TODAY;
export function nowISO() { const d = new Date(); return TODAY + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
const ymd = iso => { const [y, m, d] = iso.slice(0, 10).split('-').map(Number); return [y, m - 1, d]; };
export const daysBetween = (a, b) => Math.round((Date.UTC(...ymd(b)) - Date.UTC(...ymd(a))) / 864e5);
export function fmtDate(iso) { if (!iso) return ''; const [y, m, d] = iso.slice(0, 10).split('-'); return d + '/' + m + '/' + y; }
export function fmtDateTime(iso) { if (!iso) return ''; return fmtDate(iso) + (iso.length > 10 ? ' ' + iso.slice(11, 16) : ''); }
export function parseBR(s) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((s || '').trim()); if (!m) return null;
  const [, d, mo, y] = m; const dt = new Date(+y, +mo - 1, +d);
  if (dt.getFullYear() !== +y || dt.getMonth() !== +mo - 1 || dt.getDate() !== +d) return null;
  return y + '-' + mo + '-' + d;
}
export function maskDate(v) { const d = (v || '').replace(/\D/g, '').slice(0, 8); return d.length > 4 ? d.slice(0, 2) + '/' + d.slice(2, 4) + '/' + d.slice(4) : d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; }
export function addPeriod(iso, n, unit) {
  const [y, m, d] = ymd(iso); const dt = new Date(Date.UTC(y, m, d));
  if (unit === 'dias') dt.setUTCDate(dt.getUTCDate() + n); else if (unit === 'meses') dt.setUTCMonth(dt.getUTCMonth() + n); else dt.setUTCFullYear(dt.getUTCFullYear() + n);
  return dt.toISOString().slice(0, 10);
}
export function ago(iso) {
  if (!iso) return ''; const days = daysBetween(iso, TODAY);
  if (days <= 0) return 'hoje'; if (days === 1) return 'há 1 dia'; if (days < 31) return 'há ' + days + ' dias';
  const months = Math.floor(days / 30.44); if (months < 12) return months === 1 ? 'há 1 mês' : 'há ' + months + ' meses';
  const y = Math.floor(months / 12), r = months % 12;
  return 'há ' + (y === 1 ? '1 ano' : y + ' anos') + (r ? ' e ' + (r === 1 ? '1 mês' : r + ' meses') : '');
}
export const fmtNum = (n, dec = 2) => Number(n).toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
export const fmtInt = n => Number(n).toLocaleString('pt-BR');
export const fmtMoney = (moeda, v) => (v == null || v === '') ? '' : moeda + ' ' + fmtNum(v, 2);
// Valor curto para cartões (como pede o Grin: "R$ 253,70 mi"); o valor completo fica na dica e na tabela
export const fmtMoneyShort = (moeda, v) => { if (v == null || v === '') return ''; const a = Math.abs(v); const [d, u] = a >= 1e9 ? [1e9, 'bi'] : a >= 1e6 ? [1e6, 'mi'] : a >= 1e3 ? [1e3, 'mil'] : [1, '']; return moeda + ' ' + fmtNum(v / d, d === 1 ? 2 : 2) + (u ? ' ' + u : ''); };
export function parseMoney(s) {
  s = (s ?? '').toString().trim().replace(/\s|[A-Za-z]/g, ''); if (!s) return null;
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if ((s.match(/\./g) || []).length > 1) s = s.replace(/\./g, '');
  const n = Number(s); return isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : NaN;
}
export function countText(n, sing, plur) { if (n > 10000) return 'mais de 10.000 ' + plur; return fmtInt(n) + ' ' + (n === 1 ? sing : plur); }

// Destaque de busca, sem acentos e sem maiúsculas
export function hlParts(text, toks) {
  text = text == null ? '' : String(text); if (!toks || !toks.length || !text) return null;
  let ns = ''; const map = [];
  for (let i = 0; i < text.length; i++) for (const ch of norm(text[i])) { ns += ch; map.push(i); }
  const mark = new Array(text.length).fill(false); let any = false;
  for (const t of toks) { let k = ns.indexOf(t); while (k >= 0 && t) { any = true; for (let j = k; j < k + t.length; j++) mark[map[j]] = true; k = ns.indexOf(t, k + t.length); } }
  if (!any) return null;
  const parts = []; let cur = null;
  for (let i = 0; i < text.length; i++) { if (!cur || cur.hl !== mark[i]) { cur = { t: '', hl: mark[i] }; parts.push(cur); } cur.t += text[i]; }
  return parts;
}

// Identificação
export const cleanIdent = s => (s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
export function cnpjDV(s) {
  const v = [...s.slice(0, 12)].map(c => c.charCodeAt(0) - 48);
  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const a = v.reduce((t, x, i) => t + x * w1[i], 0) % 11; const d1 = a < 2 ? 0 : 11 - a;
  const b = [...v, d1].reduce((t, x, i) => t + x * w2[i], 0) % 11; const d2 = b < 2 ? 0 : 11 - b;
  return '' + d1 + d2;
}
const nitDV = n => { const w = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71]; const s = [...n].reverse().reduce((t, x, i) => t + Number(x) * w[i], 0) % 11; return String(s > 1 ? 11 - s : s); };
const rutDV = n => { let s = 0, m = 2; for (const c of [...n].reverse()) { s += Number(c) * m; m = m === 7 ? 2 : m + 1; } const r = 11 - (s % 11); return r === 11 ? '0' : r === 10 ? 'K' : String(r); };
const groupDots = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export function fmtIdent(tipo, v) {
  if (!v) return '';
  if (tipo === 'CNPJ' && v.length === 14) return v.slice(0, 2) + '.' + v.slice(2, 5) + '.' + v.slice(5, 8) + '/' + v.slice(8, 12) + '-' + v.slice(12);
  if ((tipo === 'NIT' || tipo === 'RUT') && v.length > 1) return groupDots(v.slice(0, -1)) + '-' + v.slice(-1);
  return v;
}
export function identLabel(e) { if (e.identND) return 'Não disponível'; if (!e.ident) return ''; const f = fmtIdent(e.idTipo, e.ident); return e.idTipo === 'CNPJ' ? f : e.idTipo + ' ' + f; }
export function identKey(tipo, v) { return tipo + ':' + cleanIdent(v); }
export function validateIdent(tipo, raw) {
  const c = cleanIdent(raw);
  if (!c) return { error: tipo === 'CNPJ' ? 'Falta o CNPJ.' : 'Falta a identificação (ou Não disponível).' };
  if (tipo === 'CNPJ') {
    if (c.length !== 14 || !/^[0-9A-Z]{12}\d{2}$/.test(c)) return { value: c, error: 'CNPJ inválido: são 14 caracteres, por exemplo 48.291.735/0001-48.' };
    if (/^(\d)\1{13}$/.test(c) || c.slice(12) !== cnpjDV(c)) return { value: c, error: 'CNPJ inválido: os dois últimos dígitos não conferem.' };
    return { value: c };
  }
  if (tipo === 'NIT') { if (!/^\d{9,10}$/.test(c.slice(0, -1)) || !/^\d$/.test(c.slice(-1)) || nitDV(c.slice(0, -1)) !== c.slice(-1)) return { value: c, error: 'NIT inválido: dígito verificador não confere.' }; return { value: c }; }
  if (tipo === 'RUT') { if (!/^\d{7,8}[0-9K]$/.test(c) || rutDV(c.slice(0, -1)) !== c.slice(-1)) return { value: c, error: 'RUT inválido: dígito verificador não confere.' }; return { value: c }; }
  return { value: raw.trim().toUpperCase() };
}
export function identInvalid(e) { if (e.identND || !e.ident) return false; return !!validateIdent(e.idTipo, e.ident).error; }

// Telefone (E.164)
const DDI = { 'Brasil': '55', 'Argentina': '54', 'Chile': '56', 'Colômbia': '57', 'Estados Unidos': '1', 'México': '52', 'Peru': '51' };
export const PHONE_PAISES = Object.keys(DDI);
const LEN = { 'Brasil': [10, 11], 'Argentina': [10, 11], 'Chile': [9, 9], 'Colômbia': [10, 10], 'Estados Unidos': [10, 10], 'México': [10, 10], 'Peru': [8, 9] };
export function splitE164(e164) {
  if (!e164) return { pais: 'Brasil', num: '' };
  const d = e164.replace(/\D/g, '');
  const hit = Object.entries(DDI).sort((a, b) => b[1].length - a[1].length).find(([, c]) => d.startsWith(c));
  return hit ? { pais: hit[0], num: d.slice(hit[1].length) } : { pais: 'Brasil', num: d };
}
export function parsePhoneInput(raw, pais) {
  const s = (raw || '').trim(); let d = s.replace(/\D/g, '');
  if (s.startsWith('+') || s.startsWith('00')) {
    if (s.startsWith('00')) d = d.slice(2);
    const hit = Object.entries(DDI).sort((a, b) => b[1].length - a[1].length).find(([, c]) => d.startsWith(c));
    if (hit) return { pais: hit[0], num: d.slice(hit[1].length) };
  }
  return { pais, num: d };
}
export function fmtNational(pais, n) {
  if (!n) return '';
  if (pais === 'Brasil' && n.length >= 10) { const dd = n.slice(0, 2), r = n.slice(2); return dd + ' ' + (r.length === 9 ? r.slice(0, 5) + '-' + r.slice(5) : r.slice(0, 4) + '-' + r.slice(4)); }
  if (pais === 'Estados Unidos' && n.length === 10) return n.slice(0, 3) + '-' + n.slice(3, 6) + '-' + n.slice(6);
  if (pais === 'Colômbia' && n.length === 10) return n.slice(0, 3) + ' ' + n.slice(3, 6) + ' ' + n.slice(6);
  if (pais === 'Chile' && n.length === 9) return n.slice(0, 1) + ' ' + n.slice(1, 5) + ' ' + n.slice(5);
  if (pais === 'México' && n.length === 10) return n.slice(0, 2) + ' ' + n.slice(2, 6) + ' ' + n.slice(6);
  if (pais === 'Argentina' && n.length >= 10) return n.slice(0, 2) + ' ' + n.slice(2, n.length - 4) + '-' + n.slice(-4);
  if (pais === 'Peru' && n.length === 9) return n.slice(0, 3) + ' ' + n.slice(3, 6) + ' ' + n.slice(6);
  return n;
}
export function fmtPhone(e164) { if (!e164) return ''; const { pais, num } = splitE164(e164); return '+' + DDI[pais] + ' ' + fmtNational(pais, num); }
export function validatePhone(pais, num) {
  if (!num) return { value: null };
  const [a, b] = LEN[pais] || [6, 15];
  if (num.length < a || num.length > b) return { error: 'Telefone inválido: código de área e número somam ' + (a === b ? a : a + ' a ' + b) + ' dígitos, sem o código do país.' };
  return { value: '+' + DDI[pais] + num };
}
export const ddi = pais => DDI[pais] || '';

// E-mail, nomes, URLs
export const emailOk = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((e || '').trim());
export const domainOf = e => ((e || '').split('@')[1] || '').toLowerCase().trim();
export const localOf = e => ((e || '').split('@')[0] || '').toLowerCase().trim();
export function validateName(v, rotulo = 'Nome') {
  v = (v || '').trim();
  if (/\d/.test(v)) return rotulo + ' não pode ter números.';
  if (v.replace(/[\s'’-]/g, '').length < 2) return 'Informe pelo menos 2 letras.';
  if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s'’-]+$/.test(v)) return rotulo + ' só aceita letras, espaço, apóstrofo e hífen.';
  return null;
}
export function normLinkedIn(v, kind) {
  v = (v || '').trim(); if (!v) return { value: '' };
  const pre = 'linkedin.com/' + kind + '/';
  let s = v.replace(/^(https?:\/\/)?([a-z]{2,3}\.)?/i, '');
  if (!s.toLowerCase().startsWith(pre)) return { error: 'LinkedIn inválido: o endereço começa com ' + pre + '.' };
  s = s.split(/[?#]/)[0].replace(/\/+$/, ''); const slug = s.slice(pre.length);
  if (!slug) return { error: 'LinkedIn inválido: falta o nome do perfil depois de ' + pre + '.' };
  return { value: 'https://www.' + pre + slug };
}
export function normSite(v) {
  v = (v || '').trim(); if (!v) return { value: '', domain: '' };
  const url = /^https?:\/\//i.test(v) ? v : 'https://' + v;
  try { const u = new URL(url); if (!u.hostname.includes('.')) throw 0; return { value: u.origin + (u.pathname === '/' ? '' : u.pathname.replace(/\/+$/, '')), domain: u.hostname.replace(/^www\./, '').toLowerCase() }; }
  catch (e) { return { error: 'Site inválido: confira o endereço, por exemplo https://www.empresa.com.' }; }
}

// Saúde do registro (7.8)
export const PROB = {
  nunca: { label: 'Nunca verificado', level: 'critico', actions: ['confirmar'] },
  verif4: { label: 'Verificado há mais de 4 anos', level: 'critico', actions: ['confirmar'] },
  pendente: { label: 'Afiliação Pendente', level: 'critico', actions: ['vincular', 'marcarSem'] },
  legado: { label: 'Dado legado inválido', level: 'critico', actions: ['editar'] },
  verif2: { label: 'Verificado há 2 a 4 anos', level: 'atencao', actions: ['confirmar'] },
  empStatus: { label: 'Empresa do vínculo arquivada ou inativa', level: 'atencao', actions: ['trocar', 'desvincular'] },
  dominio: { label: 'Domínio do e-mail diferente da empresa', level: 'atencao', actions: ['editar'] },
  funcao: { label: 'E-mail de função', level: 'atencao', actions: ['editar'] },
  generoNome: { label: 'Gênero diferente do nome', level: 'atencao', actions: ['generoTrocar', 'generoCerto'] },
  caixa: { label: 'Nome em maiúsculas', level: 'info', actions: ['editar'] },
  relEmp: { label: 'Relacionamento que a empresa não tem', level: 'critico', actions: ['relTirar', 'relAcrescentar'] },
  // Duplicados como no Laika (17/12/2026): um problema por motivo, com o nível do motivo; Comparar e mesclar e Não é duplicado
  dup_email: { label: 'Duplicado: mesmo e-mail', level: 'critico', actions: ['mesclar', 'naoDup'] },
  dup_ident: { label: 'Duplicado: mesma identificação', level: 'critico', actions: ['mesclar', 'naoDup'] },
  dup_linkedin: { label: 'Possível duplicado: mesmo LinkedIn', level: 'atencao', actions: ['mesclar', 'naoDup'] },
  dup_site: { label: 'Possível duplicado: mesmo site', level: 'atencao', actions: ['mesclar', 'naoDup'] },
  dup_celular: { label: 'Possível duplicado: mesmo celular', level: 'atencao', actions: ['mesclar', 'naoDup'] },
  dup_nome: { label: 'Possível duplicado: mesmo nome na mesma empresa', level: 'atencao', actions: ['mesclar', 'naoDup'] },
  dup_empresa: { label: 'Possível duplicado: nome semelhante', level: 'atencao', actions: ['mesclar', 'naoDup'] },
  // Identificação "Não disponível" com motivo substitui o aviso, como no Laika (17/12/2026)
  semIdent: { label: 'Empresa sem identificação', level: 'atencao', actions: ['editar'] },
  // Segmento (RN-EMP-006), como no Laika: categoria antiga sem equivalente; a CNAE indica o segmento que falta ou avisa quando o informado é outro
  segAntigo: { label: 'Categoria antiga', level: 'atencao', actions: ['editar'] },
  segmentoPelaCnae: { label: 'Segmento pela CNAE', level: 'info', actions: ['segmentoPelaCnae'] },
  segmentoDiferenteCnae: { label: 'Segmento diferente da CNAE', level: 'info', actions: [] },
  sem: { label: 'Sem empresa', level: 'info', actions: ['vincular'] },
  pessoal: { label: 'E-mail pessoal autorizado', level: 'info', actions: [] },
  naoContatar: { label: 'Não contatar', level: 'info', actions: [] },
  semContatos: { label: 'Sem contatos no Canis', level: 'info', actions: ['addFuncionario'] },
  semCio: { label: 'Empresa sem CIO', level: 'atencao', actions: ['addFuncionario'] },
  // Dados financeiros: as mesmas regras do Laika (problemasDoFinanceiro, D-17 e Q-20)
  finAno: { label: 'Ano inválido', level: 'critico', actions: ['editarFin'] },
  finMoeda: { label: 'Moeda diferente da do país', level: 'atencao', actions: ['editarFin'] },
};
export const PROB_PESSOA = ['nunca', 'verif4', 'pendente', 'relEmp', 'generoNome', 'caixa', 'legado', 'verif2', 'empStatus', 'dominio', 'funcao', 'dup_email', 'dup_celular', 'dup_linkedin', 'dup_nome', 'sem', 'pessoal', 'naoContatar'];
export const PROB_EMPRESA = ['nunca', 'verif4', 'caixa', 'legado', 'verif2', 'dup_ident', 'dup_site', 'dup_linkedin', 'dup_empresa', 'semIdent', 'segAntigo', 'semCio', 'semContatos', 'segmentoPelaCnae', 'segmentoDiferenteCnae'];
export const PROB_FIN = ['finAno', 'finMoeda'];
export const LEVELS = { critico: { label: 'Crítico', rank: 3 }, atencao: { label: 'Atenção', rank: 2 }, info: { label: 'Observação', rank: 1 } };
function summarize(pr) {
  pr.sort((a, b) => LEVELS[b.level].rank - LEVELS[a.level].rank);
  return { level: pr.length ? pr[0].level : null, problems: pr };
}
const mk = (key, detail, extra) => ({ key, label: PROB[key].label, level: PROB[key].level, actions: PROB[key].actions, detail: detail || '', ...(extra || {}) });
function verifProblems(rec, lim, pr) {
  if (!rec.verificadoEm) { pr.push(mk('nunca')); return; }
  const age = daysBetween(rec.verificadoEm, TODAY);
  if (age > lim.critico) pr.push(mk('verif4', 'Última verificação em ' + fmtDate(rec.verificadoEm) + ', há ' + fmtInt(age) + ' dias.'));
  else if (age >= lim.atencao) pr.push(mk('verif2', 'Última verificação em ' + fmtDate(rec.verificadoEm) + ', há ' + fmtInt(age) + ' dias.'));
}
/* RN-PES-012: relacionamentos da pessoa que a empresa do vínculo atual não tem. Sem acentos nem maiúsculas */
// Regras compartilhadas com o Laika (src/lib/regras/regras.js), ligadas por canis-client
let R = null; export const setRegras = r => { R = r; };
// Segmento e subsegmento (RN-EMP-006, 18/12/2026): a empresa guarda os ids; os nomes e a tabela da CNAE vêm de src/lib/segmentos.js, pelas funções de regras.js
export const segmentos = () => R ? R.TS.SEGMENTOS : [];
export const segNomes = e => R ? R.nomeSegmento(e.segmento, e.subsegmento) : { segmento: '', subsegmento: '' };
export const segTexto = e => { const n = segNomes(e); return n.subsegmento ? n.segmento + ' · ' + n.subsegmento : n.segmento; };
export const segAntigo = v => R && v ? R.segmentoAntigo(v) : undefined;
export const segDaCnae = e => R && e && e.cnae ? R.segmentoDaAtividade(e.cnae, e.razao) : null; export const sexoDoNome = n => R ? R.sexoDoNome(n) : null;
/* RN-PES-011: gênero oposto ao sexo de 95% ou mais das pessoas com o mesmo primeiro nome no Censo 2010. Gênero marcado como certo não avisa */
export function generoDiferente(p) {
  if (!R || p.generoConferido) return null; const gen = R.sexoDoGenero(p.genero); if (!gen) return null;
  const n = R.sexoDoNome(p.nome); if (!n || n.sexo === gen) return null;
  return 'No Censo 2010 do IBGE, ' + (n.pct >= 99 ? '99% ou mais' : n.pct + '%') + ' das pessoas com o nome ' + n.nome + ' são do sexo ' + (n.sexo === 'F' ? 'feminino' : 'masculino') + ', e o gênero aqui está ' + p.genero + '.';
}
/* Nota do Laika: nome válido escrito todo em maiúsculas */
export const emMaiusculas = v => !!v && v === v.toLocaleUpperCase('pt-BR') && /\p{L}{2}/u.test(v);
export function relFaltando(rels, e) { const tem = new Set((e.relacionamento || []).map(norm)); return (rels || []).filter(r => !tem.has(norm(r))); }
// Um problema por motivo de duplicidade (como no Laika): "Mesmo e-mail que Fulano." com os outros registros do motivo
function dupProblems(list, nome, pr) {
  const por = new Map(); for (const d of list) { if (!por.has(d.k)) por.set(d.k, []); por.get(d.k).push(d.rec); }
  for (const [k, regs] of por) pr.push(mk('dup_' + k, DUP_MOTIVOS[k][0] + ' que ' + regs.map(nome).join(', ') + '.', { outros: regs.map(r => r.id) }));
}
export function healthPessoa(p, X) {
  const pr = []; verifProblems(p, X.lim, pr);
  if (p.afiliacao === 'pendente') pr.push(mk('pendente', 'A pessoa não tem empresa nem a marcação Sem empresa.'));
  const bad = validateName(p.nome) ? 'nome' : validateName(p.sobrenome, 'Sobrenome') ? 'sobrenome' : !emailOk(p.email) ? 'e-mail' : null;
  if (bad) pr.push(mk('legado', 'Campo ' + bad + ' fora das regras, vindo da migração.'));
  const v = X.vinc(p.id); const e = v && X.emp(v.empresaId);
  if (e && (e.status === 'Arquivado' || e.status === 'Inativo')) pr.push({ ...mk('empStatus', e.nome + (e.status === 'Arquivado' ? ' está arquivada.' : ' está inativa.')), label: e.status === 'Arquivado' ? 'Empresa do vínculo arquivada' : 'Empresa do vínculo inativa' });
  { const falta = e ? relFaltando(p.relacionamento, e) : []; if (falta.length) pr.push(mk('relEmp', 'A ' + e.nome + ' não tem ' + falta.join(', ') + '. Tire da pessoa ou acrescente na empresa.')); } // RN-PES-012
  { const g = generoDiferente(p); if (g) pr.push(mk('generoNome', g)); } // RN-PES-011
  if (!bad && (emMaiusculas(p.nome) || emMaiusculas(p.sobrenome))) pr.push(mk('caixa', 'Escrito todo em maiúsculas: ' + p.nome + ' ' + p.sobrenome + '.'));
  const dom = domainOf(p.email), local = localOf(p.email);
  const pessoal = X.pessoais.has(dom);
  const autorizado = pessoal && (!!p.emailPessoal || !!(e && (e.dominiosAutorizados || []).some(d => d.dominio === dom)));
  if (e && dom && !autorizado && (e.dominios || []).length && !(e.dominios || []).includes(dom)) pr.push(mk('dominio', 'A ' + e.nome + ' usa ' + e.dominios.join(', ') + '.'));
  if (X.funcao.has(local)) pr.push(mk('funcao', local + '@ é um endereço de função.'));
  dupProblems(X.dups(p.id), d => d.nome + ' ' + d.sobrenome, pr);
  if (p.afiliacao === 'sem') pr.push(mk('sem'));
  if (autorizado) pr.push(mk('pessoal', p.emailPessoal ? 'Autorizado por ' + p.emailPessoal.por + ' em ' + fmtDate(p.emailPessoal.em) + '.' : 'Domínio aceito pela empresa.'));
  if (p.naoContatar) pr.push(mk('naoContatar', 'Desde ' + fmtDate(p.naoContatar.data) + '.'));
  return summarize(pr);
}
export function healthFin(f, e, moedaDoPais) {
  const pr = [], atual = new Date().getFullYear();
  if (!/^\d{4}$/.test(String(f.ano)) || f.ano < 1990 || f.ano > atual) pr.push(mk('finAno', 'O ano precisa estar entre 1990 e ' + atual + '. Veio ' + f.ano + '.'));
  if (e && moedaDoPais && f.moeda && f.moeda !== moedaDoPais) pr.push(mk('finMoeda', f.moeda + ' não é a moeda de ' + e.pais + ' (' + moedaDoPais + '). O país ou a moeda pode estar errado.'));
  return summarize(pr);
}
export function healthEmpresa(e, X) {
  const pr = []; verifProblems(e, X.lim, pr);
  if (identInvalid(e)) pr.push(mk('legado', 'Identificação ' + identLabel(e) + ' não passa na validação.'));
  if (!e.ident && !e.identND) pr.push({ ...mk('semIdent', e.pais === 'Brasil' ? 'Sem CNPJ, fica mais difícil achar duplicados.' : 'Sem identificação, fica mais difícil achar duplicados.'), label: e.pais === 'Brasil' ? 'Empresa sem CNPJ' : 'Empresa sem identificação' }); // RN-EMP-001, 21/10/2026
  dupProblems(X.dups(e.id), d => d.nome, pr);
  if (emMaiusculas(e.nome)) pr.push(mk('caixa', 'Escrito todo em maiúsculas: ' + e.nome + '.'));
  if (e.segmentoRevisar && !e.segmento) pr.push(mk('segAntigo', 'Veio da migração como ' + e.segmentoRevisar + ', categoria antiga sem segmento novo equivalente.'));
  const sc = segDaCnae(e), nc = sc && R.nomeSegmento(sc.seg, sc.sub);
  if (nc && !e.segmento) pr.push(mk('segmentoPelaCnae', 'A CNAE indica ' + nc.segmento + (nc.subsegmento ? ', subsegmento ' + nc.subsegmento : '') + '.'));
  else if (nc && e.segmento !== sc.seg) pr.push(mk('segmentoDiferenteCnae', 'A CNAE indica ' + nc.segmento + '. O segmento informado fica.'));
  if (X.contatos(e.id) === 0) pr.push(mk('semContatos'));
  // RN-EMP-012 (L-03): empresa ativa com relacionamento Evento precisa de uma pessoa ativa com tipo de cargo CIO no vínculo atual.
  // Calculado, nunca marcado à mão; empresas só de Patrocinador, Fornecedor ou Parceiro ficam fora
  if (e.status === 'Ativo' && (e.relacionamento || []).includes('Evento') && !X.temCio(e.id)) pr.push(mk('semCio', 'Nenhuma pessoa ativa tem o tipo de cargo CIO no vínculo atual com a empresa.'));
  return summarize(pr);
}

// Duplicados (RN-DUP-001, RN-DUP-002, RN-DUP-003): os mesmos critérios de DUPLICIDADE em src/lib/regras/regras.js,
// com as diferenças do Canis: identificação compara país, tipo e valor (RN-EMP-003) e o mesmo nome só conta com vínculo atual na mesma empresa
const chavePessoa = (n, s) => { const t = norm(n + ' ' + s).replace(/[^a-z\s'-]+/g, ' ').split(/\s+/).filter(Boolean); return t.length >= 2 ? t.join(' ') : ''; };
const chaveEmpresa = s => norm(s).replace(/[^a-z0-9]+/g, ' ').replace(/\b(s a|ltda|ltd|me|epp|eireli|sa|inc|llc|corp|co|cia)\b/g, ' ').replace(/\s+/g, ' ').trim();
const chaveLinkedIn = s => { const m = /linkedin\.com\/(in|company)\/([^/?#\s]+)/i.exec(s || ''); if (!m) return ''; try { return m[1].toLowerCase() + '/' + decodeURIComponent(m[2]).toLowerCase(); } catch (e) { return m[1].toLowerCase() + '/' + m[2].toLowerCase(); } };
const chaveSite = s => { if (!s) return ''; try { return new URL(/^https?:\/\//i.test(s) ? s : 'https://' + s).hostname.replace(/^www\./, '').toLowerCase(); } catch (e) { return ''; } };
const chaveCelular = v => { const x = (v || '').replace(/\D/g, ''); return x.length >= 10 ? x.slice(-11) : ''; };
const trigramas = s => { const t = new Set(); for (const w of s.split(' ')) { if (!w) continue; const p = '  ' + w + ' '; for (let i = 0; i < p.length - 2; i++) t.add(p.slice(i, i + 3)); } return t; };
const semelhanca = (a, b) => { let inter = 0; for (const g of a) if (b.has(g)) inter++; return inter / (a.size + b.size - inter); };
export const DUP_MOTIVOS = { email: ['Mesmo e-mail', 'critico'], ident: ['Mesma identificação', 'critico'], linkedin: ['Mesmo LinkedIn', 'atencao'], site: ['Mesmo site', 'atencao'], celular: ['Mesmo celular', 'atencao'], nome: ['Mesmo nome na mesma empresa', 'atencao'], empresa: ['Nome semelhante', 'atencao'] };
export const parKey = (a, b) => a < b ? a + '|' + b : b + '|' + a;
/* Pares de possíveis duplicados entre registros não arquivados. naoDup: Set de pares marcados como "Não é duplicado".
   Devolve Map parKey → { a, b, motivos: Map(motivo → nível) } */
export function dupPares(pessoas, empresas, vincDe, naoDup, limite = 0.6) {
  const pares = new Map();
  const add = (a, b, k) => { if (a === b) return; const key = parKey(a, b); if (naoDup.has(key)) return; if (!pares.has(key)) pares.set(key, { a: a < b ? a : b, b: a < b ? b : a, motivos: new Map() }); const [m, n] = DUP_MOTIVOS[k]; pares.get(key).motivos.set(m, n); pares.get(key).ks = pares.get(key).ks || new Set(); pares.get(key).ks.add(k); };
  const porChave = (regs, k, chaves) => { const m = new Map(); for (const r of regs) for (const c of new Set(chaves(r).filter(Boolean))) { if (!m.has(c)) m.set(c, []); m.get(c).push(r.id); } for (const ids of m.values()) if (ids.length > 1) { const lig = ids.length > 25 ? ids.slice(1).map(x => [ids[0], x]) : ids.flatMap((x, i) => ids.slice(i + 1).map(y => [x, y])); for (const [x, y] of lig) add(x, y, k); } };
  const P = pessoas.filter(p => p.status !== 'Arquivado'), E = empresas.filter(e => e.status !== 'Arquivado');
  porChave(P, 'email', p => [p.email, ...(p.emailsAnteriores || []).map(x => x.email || x)].map(x => (x || '').trim().toLowerCase()));
  porChave(P, 'celular', p => [chaveCelular(p.celular)]);
  porChave(P, 'linkedin', p => [chaveLinkedIn(p.linkedin)]);
  porChave(P, 'nome', p => { const v = vincDe(p.id), k = chavePessoa(p.nome, p.sobrenome); return [v && k ? v.empresaId + ':' + k : '']; });
  porChave(E, 'ident', e => [e.ident && !e.identND && cleanIdent(e.ident).length >= 5 ? e.pais + ':' + identKey(e.idTipo, e.ident) : '']);
  porChave(E, 'site', e => [chaveSite(e.site)]);
  porChave(E, 'linkedin', e => [chaveLinkedIn(e.linkedin)]);
  const nomes = E.map(e => ({ id: e.id, ts: [e.nome, e.razao].map(chaveEmpresa).filter(k => k.length >= 3).map(trigramas) }));
  for (let i = 0; i < nomes.length; i++) for (let j = i + 1; j < nomes.length; j++) if (nomes[i].ts.some(a => nomes[j].ts.some(b => semelhanca(a, b) >= limite))) add(nomes[i].id, nomes[j].id, 'empresa');
  return pares;
}
/* Grupos: se A repete B e B repete C, os três ficam juntos. Nível do grupo: o mais grave dos motivos */
export function dupGrupos(pares) {
  const pai = new Map(), raiz = x => { while (pai.get(x) !== x) { pai.set(x, pai.get(pai.get(x))); x = pai.get(x); } return x; };
  for (const { a, b } of pares.values()) { for (const x of [a, b]) if (!pai.has(x)) pai.set(x, x); pai.set(raiz(a), raiz(b)); }
  const g = new Map();
  for (const pr of pares.values()) { const r = raiz(pr.a); if (!g.has(r)) g.set(r, { ids: new Set(), motivos: new Map(), pares: [] }); const G = g.get(r); G.ids.add(pr.a); G.ids.add(pr.b); G.pares.push(parKey(pr.a, pr.b)); for (const [m, n] of pr.motivos) if (!G.motivos.has(m) || n === 'critico') G.motivos.set(m, n); }
  return [...g.values()].map(G => ({ ids: [...G.ids].sort(), motivos: G.motivos, pares: G.pares, nivel: [...G.motivos.values()].includes('critico') ? 'critico' : 'atencao' }))
    .sort((x, y) => (y.nivel === 'critico') - (x.nivel === 'critico') || x.ids[0].localeCompare(y.ids[0]));
}

// Filtros (6.1)
export const OPS = {
  text: [['contains', 'contém'], ['is', 'é'], ['anyOf', 'é qualquer de'], ['isNot', 'não é'], ['empty', 'está vazio'], ['notEmpty', 'não está vazio']],
  list: [['any', 'é qualquer de'], ['not', 'não é'], ['empty', 'está vazio'], ['notEmpty', 'não está vazio']],
  date: [['before', 'antes de'], ['after', 'depois de'], ['between', 'entre'], ['last', 'últimos'], ['empty', 'está vazio']],
  number: [['eq', 'igual'], ['gt', 'maior que'], ['lt', 'menor que'], ['between', 'entre'], ['empty', 'está vazio']],
};
export const opLabel = (type, op) => (OPS[type].find(o => o[0] === op) || [, op])[1];
// Vários valores num filtro de texto (RF-GER-005): vírgula, ponto e vírgula ou quebra de linha separam.
export const splitValues = v => String(v || '').split(/[,;\n]/).map(x => x.trim()).filter(Boolean);
const isEmpty = v => v == null || v === '' || (Array.isArray(v) && v.length === 0);
export function matchFilter(val, f, type) {
  const op = f.op;
  if (op === 'empty') return isEmpty(val);
  if (op === 'notEmpty') return !isEmpty(val);
  if (type === 'text') {
    const s = norm(val), q = norm(f.value);
    if (op === 'contains') return s.includes(q); if (op === 'is') return s === q; if (op === 'isNot') return s !== q;
    if (op === 'anyOf') return splitValues(f.value).some(x => norm(x) === s);
  }
  if (type === 'list') {
    const arr = Array.isArray(val) ? val : (isEmpty(val) ? [] : [val]); const sel = f.values || [];
    if (op === 'any') return arr.some(x => sel.includes(x)); if (op === 'not') return !arr.some(x => sel.includes(x));
  }
  if (type === 'date') {
    if (isEmpty(val)) return false; const d = String(val).slice(0, 10);
    if (op === 'before') return d < f.value; if (op === 'after') return d > f.value;
    if (op === 'between') return d >= f.value && d <= f.value2;
    if (op === 'last') return d >= addPeriod(TODAY, -Number(f.n || 0), f.unit || 'dias') && d <= TODAY;
  }
  if (type === 'number') {
    if (isEmpty(val)) return false; const n = Number(val), a = Number(f.value), b = Number(f.value2);
    if (op === 'eq') return n === a; if (op === 'gt') return n > a; if (op === 'lt') return n < a; if (op === 'between') return n >= a && n <= b;
  }
  return true;
}
export function filterSummary(f, def) {
  const t = def.type, op = f.op;
  if (op === 'empty' || op === 'notEmpty') return opLabel(t, op);
  if (t === 'list') { const labs = (f.values || []).map(v => (def.labelOf ? def.labelOf(v) : v)); return (op === 'not' ? 'não é ' : '') + labs.join(', '); }
  if (t === 'text') { if (op === 'anyOf') return 'é qualquer de ' + splitValues(f.value).map(x => '“' + x + '”').join(', '); return (op === 'contains' ? 'contém' : op === 'is' ? 'é' : 'não é') + ' “' + (f.value || '') + '”'; }
  if (t === 'date') { if (op === 'last') return 'últimos ' + f.n + ' ' + (Number(f.n) === 1 ? { dias: 'dia', meses: 'mês', anos: 'ano' }[f.unit] : f.unit); if (op === 'between') return 'entre ' + fmtDate(f.value) + ' e ' + fmtDate(f.value2); return opLabel(t, op) + ' ' + fmtDate(f.value); }
  if (t === 'number') { if (op === 'between') return 'entre ' + f.value + ' e ' + f.value2; return opLabel(t, op) + ' ' + f.value; }
  return '';
}

// Exportação: CSV e XLSX (zip sem compressão)
export function toCSV(headers, rows, sep) {
  const q = v => { v = v == null ? '' : String(v); return (v.includes(sep) || /["\n\r]/.test(v)) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  return '\uFEFF' + [headers, ...rows].map(r => r.map(q).join(sep)).join('\r\n');
}
const crcTable = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(buf) { let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zipStore(files, type) {
  const enc = new TextEncoder(); const chunks = [], central = []; let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name), data = enc.encode(f.data), crc = crc32(data), size = data.length;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true); lh.setUint16(10, 0, true); lh.setUint16(12, 0x21, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, size, true); lh.setUint32(22, size, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
    chunks.push(new Uint8Array(lh.buffer), name, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true); ch.setUint16(12, 0, true); ch.setUint16(14, 0x21, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, name.length, true);
    ch.setUint16(30, 0, true); ch.setUint16(32, 0, true); ch.setUint16(34, 0, true); ch.setUint16(36, 0, true); ch.setUint32(38, 0, true); ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), name);
    offset += 30 + name.length + size;
  }
  const cdSize = central.reduce((s, c) => s + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], { type });
}
const xesc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');
const colL = i => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
export function toXLSX(headers, rows, sheet) {
  const NS = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main', R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', P = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const cell = (v, r, c, s) => '<c r="' + colL(c) + r + '" t="inlineStr" s="' + s + '"><is><t xml:space="preserve">' + xesc(v) + '</t></is></c>';
  const all = [headers, ...rows];
  const data = all.map((row, i) => '<row r="' + (i + 1) + '">' + row.map((v, j) => cell(v, i + 1, j, i === 0 ? 1 : 2)).join('') + '</row>').join('');
  const widths = headers.map((h, j) => Math.min(60, Math.max(10, ...all.map(r => String(r[j] ?? '').length + 2))));
  const cols = '<cols>' + widths.map((w, j) => '<col min="' + (j + 1) + '" max="' + (j + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols>';
  const files = [
    { name: '[Content_Types].xml', data: H + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>' },
    { name: '_rels/.rels', data: H + '<Relationships xmlns="' + P + '"><Relationship Id="rId1" Type="' + R + '/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
    { name: 'xl/workbook.xml', data: H + '<workbook xmlns="' + NS + '" xmlns:r="' + R + '"><sheets><sheet name="' + xesc(sheet).slice(0, 31) + '" sheetId="1" r:id="rId1"/></sheets></workbook>' },
    { name: 'xl/_rels/workbook.xml.rels', data: H + '<Relationships xmlns="' + P + '"><Relationship Id="rId1" Type="' + R + '/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="' + R + '/styles" Target="styles.xml"/></Relationships>' },
    { name: 'xl/styles.xml', data: H + '<styleSheet xmlns="' + NS + '"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="49" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyNumberFormat="1"/><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs></styleSheet>' },
    { name: 'xl/worksheets/sheet1.xml', data: H + '<worksheet xmlns="' + NS + '"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' + cols + '<sheetData>' + data + '</sheetData></worksheet>' },
  ];
  return zipStore(files, 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
}
export function download(blob, name) {
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = name; a.style.display = 'none'; document.body.appendChild(a); a.click();
  setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 1500);
}
export async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (e) {
    const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { } ta.remove(); return ok;
  }
}

// Áreas de verificação (D-59 item 35): cada área tem a própria data; "Verificado em" do registro é a mais antiga
export const AREAS = {
  pessoas: [['identificacao', 'Identificação'], ['contato', 'Contato'], ['afiliacao', 'Afiliação'], ['vinculos', 'Vínculos'], ['resumo', 'Resumo']],
  empresas: [['identificacao', 'Identificação'], ['classificacao', 'Classificação'], ['contato', 'Contato e endereço'], ['descricao', 'Descrição'], ['pessoas', 'Pessoas'], ['financeiro', 'Dados financeiros']],
};
