// Canis — estado, rotas, listas, popovers, ações e exportação
export let D, C, H;
export function init(data, core, React) { D = data; C = core; H = React.createElement; }

const LS_DB = 'canis-prototipo-db-v2', LS_DB_V1 = 'canis-prototipo-db-v1', LS_PREF = 'canis-prototipo-prefs-v1';
export const RANK = { Leitor: 1, Editor: 2, Gestor: 3, Administrador: 4 };
export const ROLES = ['Leitor', 'Editor', 'Gestor', 'Administrador'];
const readLS = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const writeLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } };

// ---------- estilos (sempre via variáveis de tema) ----------
const TONES = {
  critico: ['var(--crit-fg)', 'var(--crit-bg)', 'var(--crit-bd)'],
  atencao: ['var(--warn-fg)', 'var(--warn-bg)', 'var(--warn-bd)'],
  info: ['var(--info-fg)', 'var(--info-bg)', 'var(--info-bd)'],
  success: ['var(--ok-fg)', 'var(--ok-bg)', 'var(--ok-bd)'],
  neutral: ['var(--muted-foreground)', 'var(--muted)', 'var(--border)'],
  brand: ['var(--brand-fg)', 'var(--brand-bg)', 'var(--brand-bd)'],
};
export const st = {
  btn(variant = 'outline', size = 'md', extra) {
    // Medidas do .btn do Grin (D-59): altura e texto seguem a densidade do painel Aparência
    const small = size === 'xs' || size === 'iconSm';
    const h = small ? 'var(--size-control-xs)' : 'var(--control-h)';
    const base = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: small ? '6px' : '8px', height: h, minWidth: size.startsWith('icon') ? h : undefined, padding: size.startsWith('icon') ? '0' : size === 'md' ? '0 16px' : size === 'sm' ? '0 12px' : '0 10px', borderRadius: small ? 'var(--radius-sm)' : 'var(--radius-md)', fontSize: small ? 'var(--text-sm)' : 'var(--control-text)', fontWeight: 600, lineHeight: 1, whiteSpace: 'nowrap', cursor: 'pointer', border: '1px solid transparent', transition: 'background-color var(--dur), color var(--dur), border-color var(--dur)', fontFamily: 'inherit', lineHeight: 1, flexShrink: 0, textDecoration: 'none' };
    const v = {
      primary: { background: 'var(--primary)', color: 'var(--primary-foreground)', borderColor: 'oklch(0 0 0 / 0.12)' },
      outline: { background: 'var(--surface)', color: 'var(--foreground)', borderColor: 'var(--border-strong)', boxShadow: 'var(--shadow-control)' },
      ghost: { background: 'transparent', color: 'var(--muted-foreground)' },
      muted: { background: 'transparent', color: 'var(--muted-foreground)' },
      destructive: { background: 'var(--crit-solid)', color: 'var(--crit-on)' },
      link: { background: 'transparent', color: 'var(--link)', padding: '0 2px', height: 'auto', minHeight: '24px', textDecoration: 'underline', textUnderlineOffset: '2px' },
    }[variant];
    return { ...base, ...v, ...(extra || {}) };
  },
  badge(tone = 'neutral', extra) { const [fg, bg, bd] = TONES[tone]; return { display: 'inline-flex', alignItems: 'center', gap: '6px', height: '24px', padding: '0 10px', borderRadius: 'var(--radius-pill)', fontSize: 'var(--text-sm)', fontWeight: 500, lineHeight: 1, whiteSpace: 'nowrap', color: fg, background: bg, border: '1px solid ' + bd, ...(extra || {}) }; },
  tone: t => TONES[t],
  disabled: { opacity: 0.5, cursor: 'not-allowed', pointerEvents: 'none' },
};
export const TONE = { critico: 'crit', atencao: 'warn', info: 'info' };
export const LEVEL_ICON = { critico: 'circleAlert', atencao: 'triangleAlert', info: 'info' };

// ---------- ícones Lucide ----------
const ICON_NAMES = { users: 'Users', userRound: 'UserRound', building: 'Building2', package: 'Package', calendar: 'CalendarDays', usersRound: 'UsersRound', review: 'ClipboardCheck', archive: 'Archive', settings: 'Settings', panelLeft: 'PanelLeft', search: 'Search', plus: 'Plus', x: 'X', chevronDown: 'ChevronDown', chevronRight: 'ChevronRight', chevronLeft: 'ChevronLeft', chevronUp: 'ChevronUp', chevronsLeft: 'ChevronsLeft', chevronsRight: 'ChevronsRight', arrowUp: 'ArrowUp', arrowDown: 'ArrowDown', arrowUpDown: 'ArrowUpDown', arrowLeft: 'ArrowLeft', maximize: 'Maximize2', minimize: 'Minimize2', more: 'Ellipsis', pencil: 'Pencil', eye: 'Eye', copy: 'Copy', check: 'Check', circleCheck: 'CircleCheck', circleAlert: 'CircleAlert', triangleAlert: 'TriangleAlert', info: 'Info', ban: 'Ban', inativo: 'CirclePause', reativar: 'CirclePlay', link: 'Link2', unlink: 'Link2Off', swap: 'ArrowRightLeft', download: 'Download', filter: 'ListFilter', columns: 'Columns3', rows: 'Rows3', grip: 'GripVertical', trash: 'Trash2', undo: 'Undo2', restore: 'ArchiveRestore', lock: 'Lock', key: 'KeyRound', fingerprint: 'Fingerprint', logout: 'LogOut', sun: 'Sun', moon: 'Moon', monitor: 'Monitor', type: 'Type', languages: 'Languages', laptop: 'Laptop', notebook: 'NotebookPen', mail: 'Mail', phone: 'Phone', globe: 'Globe', clock: 'Clock', history: 'History', message: 'MessageSquare', award: 'Award', briefcase: 'Briefcase', power: 'Power', userPlus: 'UserPlus', external: 'ExternalLink', loader: 'LoaderCircle', enter: 'CornerDownLeft', calendarDay: 'Calendar', shield: 'ShieldCheck', handshake: 'Handshake', medal: 'Medal', userCheck: 'UserCheck', eyeOff: 'EyeOff', fileSheet: 'FileSpreadsheet', send: 'Send', layers: 'Layers', trophy: 'Trophy', circleDot: 'CircleDot', listChecks: 'ListChecks', rotate: 'RotateCcw', trendingUp: 'TrendingUp', ranking: 'ListOrdered', inbox: 'Inbox', circleSlash: 'CircleSlash', merge: 'Merge', redo: 'Redo2', wand: 'Wand' };
const ALIAS = { Ellipsis: 'MoreHorizontal', CircleAlert: 'AlertCircle', TriangleAlert: 'AlertTriangle', LoaderCircle: 'Loader2', CircleCheck: 'CheckCircle2', Columns3: 'Columns', ListFilter: 'Filter' };
export function buildIcons(size) {
  const src = window.lucide && (window.lucide.icons || window.lucide); const out = {};
  for (const [k, name] of Object.entries(ICON_NAMES)) {
    const node = src && (src[name] || src[ALIAS[name]]);
    if (!node || !Array.isArray(node)) { out[k] = null; continue; }
    const kids = node[0] === 'svg' ? node[2] : node;
    out[k] = H('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false', style: { flexShrink: 0, display: 'block' } }, kids.map(([tag, attrs], i) => H(tag, { ...attrs, key: i })));
  }
  return out;
}

const MOD_PATH = { inicio: 'inicio', pessoas: 'pessoas', empresas: 'empresas', revisao: 'revisao', arquivo: 'arquivo', historico: 'historico', edicoes: 'eventos', series: 'eventos/series', premios: 'eventos/premios', comunidades: 'comunidades', solucoes: 'solucoes', financeiro: 'ranking', config: 'configuracoes', notas: 'notas', ajuda: 'ajuda', duplicados: 'duplicados', entrar: 'entrar' };
export const MOD_OF = c => ({ PES: 'pessoas', EMP: 'empresas', EVT: 'edicoes', COM: 'comunidades', SER: 'series', SOL: 'solucoes' })[(c || '').slice(0, 3)];
const LIST_MODS = ['pessoas', 'empresas', 'financeiro', 'revisao', 'arquivo', 'historico', 'edicoes', 'series', 'premios', 'comunidades', 'solucoes'];

export class App {
  constructor(rerender) {
    this.rr = rerender;
    this.prefs = Object.assign({ role: 'Gestor', editorExport: true, theme: 'light', font: '100', collapsed: false, cols: {}, density: {}, simErro: false }, readLS(LS_PREF) || {});
    // Os dados ficam guardados como diferença em relação aos dados de exemplo (06/12/2026): a base de exemplo passa de 2,7 MB,
    // e o localStorage do github.io é dividido entre as ferramentas. Limpar cache (Grin, evento grin:clear-cache) apaga a diferença.
    try { localStorage.removeItem(LS_DB_V1); } catch (e) { }
    const st = readLS(LS_DB);
    this.dbFiller = false; // registros de preenchimento retirados em 17/12/2026: a base de exemplo já tem volume
    this.db = st && st.v === 2 ? this.unpackDb(st) : this.freshDb(this.dbFiller);
    if (!this.prefs.colsVer || this.prefs.colsVer < 2) { delete this.prefs.cols.financeiro; this.prefs.colsVer = 2; } // Ranking ganhou colunas padrão novas (0.8.33)
    if (this.prefs.colsVer < 3) { // Categoria virou Segmento (0.8.45): as colunas escolhidas seguem com o nome novo
      for (const m of ['pessoas', 'empresas', 'financeiro']) if (this.prefs.cols[m]) this.prefs.cols[m] = JSON.parse(JSON.stringify(this.prefs.cols[m]).replace(/"categoria"/g, '"segmento"').replace(/"catEmp"/g, '"segEmp"'));
      this.prefs.colsVer = 3;
    }
    for (const e of this.db.empresas) if (!('segmento' in e)) { // empresa salva antes da 0.8.45: a Categoria vira Segmento pela equivalência das categorias antigas (RN-EMP-006)
      const a = C.segAntigo(e.categoria);
      Object.assign(e, { segmento: a ? a.seg : null, subsegmento: a ? a.sub || null : null, cnae: e.cnae || '', segmentoRevisar: e.categoria && !a ? e.categoria : null });
      delete e.categoria; delete e.categoriaRevisar;
    }
    if (typeof document !== 'undefined') document.addEventListener('grin:clear-cache', () => { this.cleared = true; try { localStorage.removeItem(LS_DB); } catch (e) { } });
    // Grin 3.24: Limpar cache apaga tudo o que o Canis guarda (canis-*, declarado no layout); com alterações nos dados, o diálogo do Grin pede confirmação
    if (typeof document !== 'undefined') document.addEventListener('grin:clear-cache-check', e => { try { if (localStorage.getItem(LS_DB)) e.detail.saved.push('as alterações feitas nos dados'); } catch (x) { } });
    for (const f of this.db.financeiro || []) if (D.METRICA_ANTIGA[f.metrica]) f.metrica = D.METRICA_ANTIGA[f.metrica]; // nomes de antes da 0.7.1
    { const rel = r => r === 'Evento (CxOs)' ? 'Evento' : r; // antes da 0.7.5: um relacionamento por empresa e "Evento (CxOs)" (D-28)
      for (const e of this.db.empresas) e.relacionamento = [].concat(e.relacionamento || []).map(rel);
      const lr = this.db.config.listas.relacionamento; if (lr) for (const x of lr.valores) if (x.pt === 'Evento (CxOs)') Object.assign(x, { pt: 'Evento', en: 'Event', es: 'Evento' }); }
    this.ls = {}; this.r = { mod: 'pessoas', code: null, tab: null, sheet: null, sheetTab: null };
    this.ov = []; this.pop = null; this.cal = null; this.pal = null; this.toasts = []; this.hover = null; this.focusRow = null;
    this.loadingUntil = Date.now() + 450; this.lastAuth = Date.now() - 75 * 60000; this.uid = 0; this.live = '';
    this.I = buildIcons(16); this.Is = buildIcons(14); this.Il = buildIcons(20);
    this.logged = true; this.applyHash(); this.applyPrefs();
    this._onHash = () => { if (location.hash !== this.lastHash) { this.applyHash(); this.render(); } };
    this._onKey = e => this.onKey(e);
    window.addEventListener('hashchange', this._onHash); window.addEventListener('keydown', this._onKey);
    setTimeout(() => this.render(), 460);
  }
  destroy() { window.removeEventListener('hashchange', this._onHash); window.removeEventListener('keydown', this._onKey); }
  iconsReady() { this.I = buildIcons(16); this.Is = buildIcons(14); this.Il = buildIcons(20); this.render(); }
  render() { this.rr(); }
  save() { this.rev = (this.rev || 0) + 1; if (!this.cleared) writeLS(LS_DB, this.packDb()); }
  baseDb(filler) {
    this._base = this._base || {};
    if (!this._base[filler]) { const db = this.freshDb(filler), json = {}; for (const k of Object.keys(db)) if (Array.isArray(db[k]) && db[k].every(x => x && x.id != null)) json[k] = new Map(db[k].map(x => [x.id, JSON.stringify(x)])); this._base[filler] = { db, json }; }
    return this._base[filler];
  }
  // Coleções com id: só os itens novos ou alterados (set), os apagados (del) e a ordem, se mudou. O resto vai inteiro quando difere.
  packDb() {
    const B = this.baseDb(this.dbFiller), out = { v: 2, filler: !!this.dbFiller, cols: {}, rest: {} };
    for (const k of Object.keys(this.db)) {
      const a = this.db[k], bj = B.json[k];
      if (bj && Array.isArray(a) && a.every(x => x && x.id != null)) {
        const has = new Set(a.map(x => x.id)), set = a.filter(x => bj.get(x.id) !== JSON.stringify(x)), del = B.db[k].filter(x => !has.has(x.id)).map(x => x.id);
        const kept = B.db[k].filter(x => has.has(x.id)).map(x => x.id), sameOrder = kept.every((id, i) => a[i] && a[i].id === id);
        if (set.length || del.length || !sameOrder) out.cols[k] = { set, del, order: sameOrder ? undefined : a.map(x => x.id) };
      } else if (JSON.stringify(a) !== JSON.stringify(B.db[k])) out.rest[k] = a;
    }
    return out;
  }
  unpackDb(st) {
    const db = this.freshDb(st.filler);
    for (const [k, c] of Object.entries(st.cols || {})) {
      const del = new Set(c.del || []), set = new Map((c.set || []).map(x => [x.id, x]));
      const base = (db[k] || []).filter(x => !del.has(x.id)).map(x => set.get(x.id) || x), inBase = new Set(base.map(x => x.id));
      const all = base.concat((c.set || []).filter(x => !inBase.has(x.id)));
      if (c.order) { const byId = new Map(all.map(x => [x.id, x])); db[k] = c.order.map(id => byId.get(id)).filter(Boolean); } else db[k] = all;
    }
    for (const [k, v] of Object.entries(st.rest || {})) db[k] = v;
    return db;
  }
  savePrefs() { writeLS(LS_PREF, this.prefs); this.applyPrefs(); }
  freshDb() { return D.seed(C.cnpjDV); }
  restoreSample() { this.db = this.freshDb(this.dbFiller); this.ov = []; this.ls = {}; this.save(); this.go('inicio'); this.toast('Dados de exemplo restaurados.'); }
  applyPrefs() {
    // Tema e tamanho da fonte são do painel Aparência do Grin (D-59); aqui fica só o idioma.
    document.documentElement.lang = 'pt-BR';
  }
  get user() { return D.USUARIO; }
  get can() {
    const r = RANK[this.prefs.role];
    return { edit: r >= 2, restore: r >= 3, authorize: r >= 3, export: r >= 3 || (r === 2 && this.prefs.editorExport), includeNC: r >= 3, values: r >= 3, history: r >= 3, delete: r >= 4, config: r >= 4, notesDelete: r >= 4 };
  }
  nid(p) { return p + '-' + (this.db.seq.n++); }
  code(p) { this.db.seq[p] += 1; return p + '-' + String(this.db.seq[p]).padStart(6, '0'); }
  log(alvo, acao, detalhe, campo, de, para) { this.db.historico.push({ id: this.nid('H'), alvo, em: C.nowISO(), usuario: this.user, acao, detalhe: detalhe || '', campo: campo || null, de: de ?? null, para: para ?? null }); }
  touch(rec) { rec.atualizadoEm = C.nowISO(); rec.atualizadoPor = this.user; } // editar não verifica: a verificação é só pelo botão de cada área ou de todas (D-59 item 35)

  // ---------- desfazer genérico: restaura só as entidades alteradas ----------
  index() { const out = {}; for (const [k, arr] of Object.entries(this.db)) if (Array.isArray(arr)) out[k] = new Map(arr.map(x => [x.id, JSON.stringify(x)])); return out; }
  // Pilha de desfazer e refazer como no Laika (17/12/2026): até 300 passos, Ctrl+Z, Ctrl+Shift+Z ou Ctrl+Y, e botões no alto das listas
  mutate(fn) {
    const before = this.index(); fn(); const after = this.index(); const ch = [];
    for (const k of Object.keys(after)) { const b = before[k] || new Map(), a = after[k]; for (const [id, j] of a) if (b.get(id) !== j) ch.push([k, id, b.get(id) ?? null, j]); for (const [id, j] of b) if (!a.has(id)) ch.push([k, id, j, null]); }
    this.save();
    const H = this.hist_(); const step = { ch }; if (ch.length) { H.undo.push(step); if (H.undo.length > 300) H.undo.shift(); H.redo = []; }
    return () => { const i = H.undo.indexOf(step); if (i >= 0) H.undo.splice(i, 1); this.applySteps(ch, 2); H.redo.push(step); };
  }
  hist_() { return this._h || (this._h = { undo: [], redo: [] }); }
  applySteps(ch, col) { for (const c of ch) { const [k, id] = c, j = c[col]; const arr = this.db[k]; const i = arr.findIndex(x => x.id === id); if (j == null) { if (i >= 0) arr.splice(i, 1); } else { const o = JSON.parse(j); if (i >= 0) arr[i] = o; else arr.push(o); } } this.save(); this.render(); }
  undoLast() { const H = this.hist_(), st_ = H.undo.pop(); if (!st_) { this.toast('Nada para desfazer.', { tone: 'info' }); return; } this.applySteps(st_.ch, 2); H.redo.push(st_); this.toast('Ação desfeita.', { tone: 'info' }); }
  redoLast() { const H = this.hist_(), st_ = H.redo.pop(); if (!st_) { this.toast('Nada para refazer.', { tone: 'info' }); return; } this.applySteps(st_.ch, 3); H.undo.push(st_); this.toast('Ação refeita.', { tone: 'info' }); }
  toast(text, opt = {}) {
    const id = ++this.uid; const ms = opt.undo ? 8000 : (opt.ms || 5000);
    const t = { id, text, tone: opt.tone || 'success', action: opt.undo ? { label: 'Desfazer', run: () => { opt.undo(); this.toast(opt.undoText || 'Ação desfeita.', { tone: 'info' }); } } : opt.action || null };
    this.toasts = [...this.toasts.slice(-3), t]; this.live = text; this.render();
    setTimeout(() => { this.toasts = this.toasts.filter(x => x.id !== id); this.render(); }, ms);
  }

  // ---------- índices derivados ----------
  // Refeitos só quando os dados mudam: toda mudança passa por save(), que aumenta rev. A busca de duplicados compara todas as
  // empresas entre si e custava cerca de 100 ms em cada desenho da tela
  derive() {
    if (this.X && this._xRev === this.rev && this._xDb === this.db) return this.X;
    const db = this.db, X = {};
    X.emp = new Map(db.empresas.map(e => [e.id, e])); X.pes = new Map(db.pessoas.map(p => [p.id, p]));
    X.vinc = new Map(); for (const v of db.vinculos) if (!v.fim) X.vinc.set(v.pessoaId, v);
    X.cont = new Map(); X.cio = new Set(); for (const [pid, v] of X.vinc) { const p = X.pes.get(pid); if (p && p.status === 'Ativo') { X.cont.set(v.empresaId, (X.cont.get(v.empresaId) || 0) + 1); if (v.tipo === 'CIO') X.cio.add(v.empresaId); } }
    // Duplicados calculados pelos critérios de RN-DUP-001 e RN-DUP-002; os pares marcados como Não é duplicado ficam de fora (RN-DUP-003)
    X.pares = C.dupPares(db.pessoas, db.empresas, pid => X.vinc.get(pid), new Set((db.naoDuplicados || []).map(d => d.id)), db.config.limites.similaridade || 0.6);
    X.grupos = C.dupGrupos(X.pares);
    X.dup = new Map(); for (const pr of X.pares.values()) for (const [a, b] of [[pr.a, pr.b], [pr.b, pr.a]]) { if (!X.dup.has(a)) X.dup.set(a, []); for (const k of pr.ks) X.dup.get(a).push({ k, rec: X.pes.get(b) || X.emp.get(b) }); }
    const ctx = { lim: db.config.limites, emp: id => X.emp.get(id), vinc: pid => X.vinc.get(pid), contatos: id => X.cont.get(id) || 0, temCio: id => X.cio.has(id), pessoais: new Set(db.config.dominiosPessoais.map(d => d.dominio)), funcao: new Set(db.config.emailsFuncao), dups: id => X.dup.get(id) || [] };
    X.ctx = ctx; X.h = new Map();
    for (const p of db.pessoas) X.h.set(p.id, C.healthPessoa(p, ctx));
    for (const e of db.empresas) X.h.set(e.id, C.healthEmpresa(e, ctx));
    for (const f of db.financeiro) { const e = X.emp.get(f.empresaId); X.h.set(f.id, C.healthFin(f, e, e && (D.PAISES.find(x => x.nome === e.pais) || {}).moeda)); }
    X.selos = new Map();
    const papelSelo = { Patrocinadora: 'Patrocinador', Expositora: 'Expositor', Parceira: 'Parceiro', Apoiadora: 'Apoiador' };
    for (const ee of db.empresasEvento) { const ed = db.edicoes.find(x => x.id === ee.edicaoId); if (!ed) continue; const y = ed.inicio.slice(0, 4), key = papelSelo[ee.papel] + ' ' + y; if (!X.selos.has(ee.empresaId)) X.selos.set(ee.empresaId, new Map()); const m = X.selos.get(ee.empresaId); if (!m.has(key)) m.set(key, { label: key, year: y, eds: [] }); m.get(key).eds.push(ed.nome + (ee.cota ? ' · ' + ee.cota : '')); }
    X.criticos = [...X.h].filter(([id, h]) => { const r = X.pes.get(id) || X.emp.get(id); return r && r.status === 'Ativo' && h.level === 'critico'; }).length;
    this.X = X; this._xRev = this.rev; this._xDb = this.db; return X;
  }
  rec(code) { return this.X.pes.get(code) || this.X.emp.get(code) || this.db.edicoes.find(x => x.id === code) || this.db.comunidades.find(x => x.id === code) || this.db.series.find(x => x.id === code) || this.db.solucoes.find(x => x.id === code) || this.db.financeiro.find(x => x.id === code); }
  pname(p) { return p ? [p.nome, p.sobrenome].filter(Boolean).join(' ') : 'Participante removido'; }
  title(code) { const r = this.rec(code); if (!r) return code; if (r.metrica) return r.metrica + ' ' + r.ano + ' · ' + this.title(r.empresaId); return MOD_OF(code) === 'pessoas' ? this.pname(r) : r.nome; }
  fem(code) { const r = this.rec(code); if (MOD_OF(code) === 'pessoas') return r && r.genero === 'Feminino'; return MOD_OF(code) === 'empresas' || MOD_OF(code) === 'comunidades' || MOD_OF(code) === 'edicoes' || MOD_OF(code) === 'solucoes'; }
  sel() { return this.X; }

  // ---------- rotas no fragmento (#) ----------
  // Ranking abre comparando: Receita líquida no ano mais recente com valor, por posição (06/12/2026). Sem f no endereço vale este padrão; f=[] é a escolha de tirar todos.
  filtrosPadrao(mod) {
    if (mod !== 'financeiro' || !this.db) return [];
    const anos = this.db.financeiro.filter(f => f.metrica === 'Receita líquida').map(f => f.ano);
    return anos.length ? [{ key: 'metrica', op: 'any', values: ['Receita líquida'] }, { key: 'ano', op: 'eq', value: String(Math.max(...anos)) }] : [];
  }
  ls_(mod) {
    if (this.ls[mod]) return this.ls[mod];
    const f = this.filtrosPadrao(mod);
    return (this.ls[mod] = { q: '', qIn: '', f, inativos: false, sort: [], page: 1, size: 50, sel: new Set(), selAll: false, view: 'Todas' });
  }
  applyHash() {
    const raw = decodeURIComponent((location.hash || '').replace(/^#\/?/, '')); const [path, qs] = raw.split('?');
    const seg = (path || 'inicio').split('/').filter(Boolean); const p = new URLSearchParams(qs || '');
    let mod = 'inicio', code = null;
    if (seg[0] === 'eventos') { mod = seg[1] === 'series' ? 'series' : seg[1] === 'premios' ? 'premios' : 'edicoes'; if (seg[1] && /^EVT-/.test(seg[1])) code = seg[1]; }
    else { mod = Object.keys(MOD_PATH).find(k => MOD_PATH[k] === seg[0]) || 'inicio'; if (seg[1]) code = seg[1]; }
    if (mod === 'entrar') { this.logged = false; this.loginStep = p.get('passo') || 'entrar'; }
    this.r = { mod, code, tab: p.get('aba'), sheet: code ? null : p.get('abrir'), sheetTab: code ? null : p.get('aba') };
    if (LIST_MODS.includes(mod)) {
      const s = this.ls_(mod); s.q = p.get('q') || ''; s.qIn = s.q; s.inativos = p.get('inativos') === '1'; s.page = +(p.get('p') || 1); s.size = +(p.get('n') || 50);
      try { s.f = p.get('f') ? JSON.parse(p.get('f')) : []; } catch (e) { s.f = []; }
      if (!p.has('f')) s.f = this.filtrosPadrao(mod); // sem f no endereço: filtros padrão da lista (f=[] quando a pessoa tira todos)
      s.sort = (p.get('o') || '').split(',').filter(Boolean).map(x => { const [key, dir] = x.split(':'); return { key, dir: dir || 'asc' }; });
      s.view = p.get('vis') || s.view || 'Todas';
    }
    this.lastHash = location.hash;
  }
  hashFor() {
    const { mod, code, sheet } = this.r; let path = MOD_PATH[mod];
    if (code) path = (mod === 'edicoes' ? 'eventos' : MOD_PATH[mod]) + '/' + code;
    const p = new URLSearchParams();
    if (LIST_MODS.includes(mod) && !code) {
      const s = this.ls_(mod);
      if (s.q) p.set('q', s.q); if (s.f.length || mod === 'financeiro') p.set('f', JSON.stringify(s.f)); if (s.inativos) p.set('inativos', '1');
      if (s.sort.length) p.set('o', s.sort.map(x => x.key + ':' + x.dir).join(',')); if (s.page > 1) p.set('p', s.page); if (s.size !== 50) p.set('n', s.size);
      if (s.view && s.view !== 'Todas') p.set('vis', s.view);
    }
    if (sheet) p.set('abrir', sheet);
    if (code && this.r.tab) p.set('aba', this.r.tab); if (sheet && this.r.sheetTab) p.set('aba', this.r.sheetTab);
    if (mod === 'entrar' && this.loginStep && this.loginStep !== 'entrar') p.set('passo', this.loginStep);
    const q = p.toString(); return '#/' + path + (q ? '?' + q : '');
  }
  sync(push) { const h = this.hashFor(); if (h === location.hash) return; this.lastHash = h; if (push) history.pushState(null, '', h); else history.replaceState(null, '', h); }
  go(mod, opt = {}) {
    if (mod === 'config' && !this.can.config) mod = 'pessoas';
    this.r = { mod, code: opt.code || null, tab: opt.tab || null, sheet: null, sheetTab: null };
    this.ov = []; this.pop = null; this.pal = null; this.cal = null; this.loadingUntil = Date.now() + 300; setTimeout(() => this.render(), 320);
    this.sync(true); this.render(); const m = document.getElementById('canis-main'); if (m) m.scrollTop = 0;
  }
  open(code, opt = {}) {
    if (!code) return; const mod = MOD_OF(code);
    if (mod === 'series') { this.go('edicoes'); this.ls_('edicoes').f = [{ key: 'serie', op: 'any', values: [this.rec(code).nome] }]; this.sync(false); return; }
    if (mod === 'solucoes') { const s = this.rec(code); return this.open(s.empresaId, { tab: 'solucoes' }); }
    if (opt.peek) { this.ov.push({ t: 'record', code, tab: opt.tab || null, peek: true }); this.render(); return; }
    if (opt.page || this.r.code) { this.r = { mod, code, tab: opt.tab || null, sheet: null, sheetTab: null }; this.ov = []; this.pop = null; this.pal = null; this.sync(true); this.render(); return; }
    if (!LIST_MODS.includes(this.r.mod) && this.r.mod !== 'duplicados') this.r.mod = mod; // em Duplicados o painel abre por cima da tela
    this.r.sheet = code; this.r.sheetTab = opt.tab || null; this.ov = this.ov.filter(o => o.t !== 'record'); this.pop = null; this.pal = null; this.sync(true); this.render();
  }
  closeSheet() { this.r.sheet = null; this.r.sheetTab = null; this.sync(true); this.render(); }
  // Como na gaveta do Laika (D-59): o painel aberto a partir de uma lista, e a página inteira, andam pela lista na ordem da tela
  sheetList() { const mod = this.r.mod, cur = this.r.code || this.r.sheet; if (!cur || !LIST_MODS.includes(mod)) return null; const codes = this.computeList(mod, this.cfg(mod), this.ls_(mod)).rows.map(r => r.id); return { codes, idx: codes.indexOf(cur) }; }
  moveSheet(d) { const L = this.sheetList(); if (!L || L.idx < 0) return; const code = L.codes[L.idx + d]; if (!code) return; if (this.r.code) this.r.code = code; else this.r.sheet = code; this.sync(false); this.render(); this.focus('canis-sheet-' + (d < 0 ? 'prev' : 'next'), 0); }
  expand() { const code = this.r.sheet; const tab = this.r.sheetTab; this.r = { mod: MOD_OF(code), code, tab, sheet: null, sheetTab: null }; this.sync(true); this.render(); }
  collapse() { const code = this.r.code; const mod = MOD_OF(code); this.r = { mod, code: null, tab: null, sheet: code, sheetTab: this.r.tab }; this.sync(true); this.render(); }
  setTab(tab, isPage, peekIdx) { if (peekIdx != null) this.ov[peekIdx].tab = tab; else if (isPage) this.r.tab = tab; else this.r.sheetTab = tab; this.sync(false); this.render(); }
  link(code) { return location.href.split('#')[0] + '#/' + (MOD_OF(code) === 'edicoes' ? 'eventos' : MOD_PATH[MOD_OF(code)]) + '/' + code; }
  async copy(text, what) { const ok = await C.copyText(text); this.toast(ok ? what + ' copiado.' : 'Não foi possível copiar. Ctrl+C copia o texto selecionado.', { tone: ok ? 'success' : 'atencao' }); }

  // ---------- teclado ----------
  onKey(e) {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); this.openPalette(); return; }
    if (mod && !e.altKey && (e.key === 'z' || e.key === 'Z' || e.key === 'y' || e.key === 'Y')) { const t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)); if (!typing && !this.ov.some(o => o.t === 'form' || o.t === 'dialog')) { e.preventDefault(); if ((e.key === 'z' || e.key === 'Z') && !e.shiftKey) this.undoLast(); else this.redoLast(); return; } }
    if (mod && e.key === 'Enter') { const top = this.ov[this.ov.length - 1]; if (top && (top.t === 'form' || top.t === 'dialog')) { e.preventDefault(); this.submit(top); } return; }
    if (e.altKey && !mod && (this.r.sheet || this.r.code) && !this.ov.length && !this.pop && !this.pal) { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); this.moveSheet(e.key === 'ArrowUp' ? -1 : 1); return; } }
    if (e.key === 'Escape') {
      if (e.defaultPrevented) return;
      if (this.cal) { this.cal = null; this.render(); return; }
      if (this.pop) { this.closePop(); return; }
      if (this.pal) { this.pal = null; this.render(); return; }
      if (this.ov.length) { this.closeTop(); return; }
      if (this.r.sheet) { this.closeSheet(); return; }
    }
  }
  closeTop() { const top = this.ov[this.ov.length - 1]; if (!top) return; if ((top.t === 'form' || top.t === 'dialog') && top.F && top.F.dirty && top.kind !== 'discard') { this.dialog('discard', { target: top }); return; } this.ov.pop(); this.render(); }
  removeOv(o) { this.ov = this.ov.filter(x => x !== o); this.render(); }
  focus(id, delay = 40) { setTimeout(() => { const el = document.getElementById(id); if (el) el.focus(); }, delay); }

  // ---------- popovers (posição fixa) ----------
  anchor(e, w = 260, alignRight) {
    const r = (e && e.currentTarget && e.currentTarget.getBoundingClientRect) ? e.currentTarget.getBoundingClientRect() : { left: 200, right: 460, top: 80, bottom: 100 };
    const vw = window.innerWidth, vh = window.innerHeight; let left = alignRight ? r.right - w : r.left; left = Math.max(8, Math.min(left, vw - w - 8));
    const below = vh - r.bottom; const top = below > 260 ? r.bottom + 6 : null; const bottom = top == null ? vh - r.top + 6 : null;
    return { position: 'fixed', left: left + 'px', width: w + 'px', top: top != null ? top + 'px' : 'auto', bottom: bottom != null ? bottom + 'px' : 'auto', maxHeight: (top != null ? vh - top - 12 : r.top - 18) + 'px' };
  }
  openPop(kind, e, data, w, alignRight) { this.pop = { kind, style: this.anchor(e, w || 260, alignRight), ...data }; clearTimeout(this._tipT); this.render(); }
  closePop() { this.pop = null; this.render(); }
  menu(e, items, w, alignRight) { if (e && e.stopPropagation) e.stopPropagation(); this.openPop('menu', e, { items }, w || 240, alignRight); setTimeout(() => { const b = document.querySelector('[data-pop-first]'); if (b) b.focus(); }, 30); }
  tip(e, lines) { clearTimeout(this._tipT); const s = this.anchor(e, 280); this.pop = { kind: 'tip', style: s, lines: Array.isArray(lines) ? lines : [lines], hover: true }; this.render(); }
  untip() { clearTimeout(this._tipT); this._tipT = setTimeout(() => { if (this.pop && (this.pop.kind === 'tip' || this.pop.kind === 'health') && this.pop.hover && !this.pop.inside) { this.pop = null; this.render(); } }, 160); }
  healthPeek(e, code) {
    clearTimeout(this._tipT); if (e.buttons || this.pop) return;
    const el = e.currentTarget; this._tipT = setTimeout(() => { if (!el.isConnected || this.pop) return; this.pop = { kind: 'health', style: { ...this.anchor({ currentTarget: el }, 340), pointerEvents: 'none' }, code, hover: true, flat: true }; this.render(); }, 500);
  }
  healthPeekEnd() { clearTimeout(this._tipT); if (this.pop && this.pop.flat) { this.pop = null; this.render(); } }
  healthPop(e, code, pin) { if (e && e.stopPropagation) e.stopPropagation(); clearTimeout(this._tipT); this.pop = { kind: 'health', style: this.anchor(e, 340), code, hover: !pin }; this.render(); if (pin) setTimeout(() => { const b = document.querySelector('[data-pop-first]'); if (b) b.focus(); }, 30); }

  // ---------- calendário ----------
  openCal(e, iso, onPick) { if (e && e.stopPropagation) e.stopPropagation(); const d = iso || C.todayISO(); this.cal = { style: this.anchor(e, 320, true), y: +d.slice(0, 4), m: +d.slice(5, 7) - 1, value: iso, onPick }; this.render(); }
  calVM() {
    if (!this.cal) return { show: false };
    const c = this.cal, MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
    const first = new Date(c.y, c.m, 1).getDay(), days = new Date(c.y, c.m + 1, 0).getDate(), weeks = []; let wk = [];
    for (let i = 0; i < first; i++) wk.push({ label: '', blank: true, style: { width: '32px', height: '32px' } });
    for (let d = 1; d <= days; d++) {
      const iso = c.y + '-' + C.pad(c.m + 1) + '-' + C.pad(d), selected = iso === c.value, today = iso === C.todayISO();
      wk.push({ label: String(d), aria: C.fmtDate(iso), today, selected, onClick: () => { const fn = c.onPick; this.cal = null; fn(iso); } }); // Grin (D-59): .calendar-day, hoje com aria-current e escolhido com aria-selected
      if (wk.length === 7) { weeks.push({ days: wk }); wk = []; }
    }
    if (wk.length) weeks.push({ days: wk });
    const mv = n => () => { let m = c.m + n, y = c.y; while (m < 0) { m += 12; y--; } while (m > 11) { m -= 12; y++; } c.m = m; c.y = y; this.render(); };
    return { show: true, style: { ...c.style, maxHeight: 'none', zIndex: 95 }, title: MESES[c.m] + ' de ' + c.y, prev: mv(-1), next: mv(1), prevY: mv(-12), nextY: mv(12), weeks, wd: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'], close: () => { this.cal = null; this.render(); }, today: () => { const fn = c.onPick; this.cal = null; fn(C.todayISO()); } };
  }

  // ---------- paleta de comandos ----------
  openPalette() { this.pop = null; this.pal = { q: '', idx: 0 }; this.render(); this.focus('canis-pal-input', 30); }
  palVM() {
    if (!this.pal) return { open: false };
    const q = this.pal.q, toks = C.tokens(q), X = this.X, can = this.can, groups = [], scope = this.pal.scope || 'Tudo';
    const cmds = [
      can.edit && { label: 'Nova pessoa', icon: 'userPlus', run: () => this.newPessoa() },
      can.edit && { label: 'Nova empresa', icon: 'building', run: () => this.newEmpresa() },
      { label: 'Ir para Revisão', icon: 'review', run: () => this.go('revisao') },
      { label: 'Ir para Arquivo', icon: 'archive', run: () => this.go('arquivo') },
    ].filter(Boolean).filter(c => !toks.length || toks.every(t => C.norm(c.label).includes(t)));
    if (cmds.length) groups.push({ title: 'Comandos', items: cmds.map(c => ({ ...c, sub: '', code: '' })) });
    if (toks.length) {
      const hit = s => { const h = C.norm(s); return toks.every(t => h.includes(t)); };
      const ps = this.db.pessoas.filter(p => p.status !== 'Arquivado' && hit([this.pname(p), p.email, ...p.emailsAnteriores.map(x => x.email), p.id].join(' '))).slice(0, 6);
      if (ps.length) groups.push({ title: 'Pessoas', items: ps.map(p => { const v = X.vinc.get(p.id), e = v && X.emp.get(v.empresaId); return { label: this.pname(p), code: p.id, sub: e ? e.nome : p.afiliacao === 'sem' ? 'Sem empresa' : 'Pendente', icon: 'userRound', run: () => this.open(p.id) }; }) });
      const es = this.db.empresas.filter(e => e.status !== 'Arquivado' && hit([e.nome, e.razao, e.ident, C.fmtIdent(e.idTipo, e.ident), e.id, ...(e.dominios || [])].join(' '))).slice(0, 6);
      if (es.length) groups.push({ title: 'Empresas', items: es.map(e => ({ label: e.nome, code: e.id, sub: [e.cidade, e.uf].filter(Boolean).join(', '), icon: 'building', run: () => this.open(e.id) })) });
      const eds = this.db.edicoes.filter(x => hit(x.nome + ' ' + x.id)).slice(0, 5);
      if (eds.length) groups.push({ title: 'Edições', items: eds.map(x => ({ label: x.nome, code: x.id, sub: [x.cidade, x.pais].filter(Boolean).join(', '), icon: 'calendar', run: () => this.open(x.id) })) });
      const cs = this.db.comunidades.filter(x => hit(x.nome + ' ' + x.id)).slice(0, 5);
      if (cs.length) groups.push({ title: 'Comunidades', items: cs.map(x => ({ label: x.nome, code: x.id, sub: 'Responsável: ' + x.responsavel, icon: 'usersRound', run: () => this.open(x.id) })) });
    }
    if (this.pal.inline) { // página inicial: só registros, filtrados pelo tipo escolhido
      const keep = { Tudo: null, Pessoas: 'Pessoas', Empresas: 'Empresas', Eventos: 'Edições', Comunidades: 'Comunidades' }[scope];
      const cnt = t => (groups.find(g => g.title === t) || { items: [] }).items.length; this._homeCounts = { Pessoas: cnt('Pessoas'), Empresas: cnt('Empresas'), Eventos: cnt('Edições'), Comunidades: cnt('Comunidades') }; this._homeCounts.Tudo = this._homeCounts.Pessoas + this._homeCounts.Empresas + this._homeCounts.Eventos + this._homeCounts.Comunidades;
      for (let i = groups.length - 1; i >= 0; i--) if (groups[i].title === 'Comandos' || (keep && groups[i].title !== keep)) groups.splice(i, 1);
    }
    const flat = groups.flatMap(g => g.items); const idx = Math.min(this.pal.idx, Math.max(0, flat.length - 1));
    let k = 0; const I = this.Is;
    const run = it => () => { const qq = (this.pal.q || '').trim(); if (qq.length >= 2) { const R = (this.prefs.recentQ || []).filter(x => C.norm(x) !== C.norm(qq)); R.unshift(qq); this.prefs.recentQ = R.slice(0, 5); this.savePrefs(); } this.pal = null; it.run(); };
    return {
      open: true, inline: !!this.pal.inline, q, empty: toks.length > 0 && !flat.length, emptyText: 'Nada encontrado para “' + q + '”. A busca aceita e-mail ou parte do nome.',
      onQ: e => { this.pal.q = e.target.value; this.pal.idx = 0; this.render(); },
      onKey: e => {
        if (e.key === 'ArrowDown') { e.preventDefault(); this.pal.idx = Math.min(idx + 1, flat.length - 1); this.render(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); this.pal.idx = Math.max(idx - 1, 0); this.render(); }
        else if (e.key === 'Enter') { e.preventDefault(); if (flat[idx]) run(flat[idx])(); }
        else if (e.key === 'Escape') { e.preventDefault(); if (this.pal.inline) { this.pal.q = ''; this.pal.idx = 0; } else this.pal = null; this.render(); }
      },
      close: () => { this.pal = null; this.render(); }, activeId: flat.length ? 'pal-opt-' + idx : '',
      groups: groups.map(g => ({ title: g.title, items: g.items.map(it => { const i = k++; return { n: i, id: 'pal-opt-' + i, label: it.label, code: it.code, sub: it.sub, icon: I[it.icon], active: i === idx, onClick: run(it), onEnter: () => { this.pal.idx = i; this.render(); }, style: { display: 'flex', alignItems: 'center', gap: '10px', width: '100%', textAlign: 'left', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: 0, cursor: 'pointer', fontFamily: 'inherit', fontSize: '.875rem', color: 'var(--foreground)', background: i === idx ? 'var(--accent)' : 'transparent' } }; }) })),
    };
  }

  // ---------- ações de registro ----------
  areasOf(code) { const m = MOD_OF(code); return C.AREAS[m] || []; }
  // Data de cada área; registros sem dados por área herdam a verificação geral de antes
  verifOf(rec, area) { return (rec.verif && rec.verif[area]) || (rec.verificadoEm ? { em: rec.verificadoEm, por: rec.verificadoPor } : null); }
  verificar(code, area) {
    const r = this.rec(code); if (!r) return; const areas = this.areasOf(code); const now = C.nowISO(); const alvo = area ? areas.filter(a => a[0] === area) : areas;
    const undo = this.mutate(() => {
      const v = {}; for (const [k] of areas) v[k] = this.verifOf(r, k); for (const [k] of alvo) v[k] = { em: now, por: this.user }; r.verif = v;
      const vals = areas.map(([k]) => v[k]); const old = vals.some(x => !x) ? null : vals.reduce((a, b) => (a.em <= b.em ? a : b));
      r.verificadoEm = old ? old.em : null; r.verificadoPor = old ? old.por : null;
      this.log(code, area ? 'Verificou ' + alvo[0][1] : 'Verificou todas as áreas', 'Sem alterar dados');
    });
    this._justVerified = { code, area: area || null, t: Date.now() }; setTimeout(() => this.render(), 950);
    this.toast(area ? alvo[0][1] + ' verificad' + (/ção$|ões$|Afiliação|Identificação|Classificação|Descrição/.test(alvo[0][1]) ? 'a' : 'o') + '.' : 'Todas as áreas verificadas.', { undo }); this.closePop();
  }
  confirmar(code) { this.verificar(code, null); }
  confirmarVarios(codes) { // ação em lote da Revisão: verifica todas as áreas, sem alterar dados
    const list = codes.map(c => this.rec(c)).filter(Boolean); if (!list.length) return; const now = C.nowISO();
    const undo = this.mutate(() => { for (const r of list) { const v = {}; for (const [k] of this.areasOf(r.id)) v[k] = { em: now, por: this.user }; r.verif = v; r.verificadoEm = now; r.verificadoPor = this.user; this.log(r.id, 'Verificou todas as áreas', 'Sem alterar dados'); } });
    for (const m of ['revisao', 'pessoas', 'empresas']) { const s = this.ls_(m); s.sel = new Set(); s.selAll = false; }
    this.toast(list.length === 1 ? 'Todas as áreas verificadas.' : list.length + ' registros verificados em todas as áreas.', { undo });
  }

  setStatus(codes, to, motivo) {
    const list = codes.map(c => this.rec(c)).filter(Boolean); if (!list.length) return;
    const undo = this.mutate(() => {
      for (const r of list) {
        if (to === 'Arquivado') { r.statusAnterior = r.status; r.arquivadoEm = C.nowISO(); r.arquivadoPor = this.user; }
        r.status = to; r.statusMotivo = motivo || null; this.touch(r, false);
        this.log(r.id, to === 'Arquivado' ? 'Arquivou' : to === 'Inativo' ? 'Inativou' : 'Reativou', motivo ? 'Motivo: ' + motivo : '', 'Status', null, to);
      }
    });
    const verb = { Arquivado: 'arquivad', Inativo: 'inativad', Ativo: 'reativad' }[to];
    const txt = list.length === 1 ? this.title(list[0].id) + ' foi ' + verb + (this.fem(list[0].id) ? 'a.' : 'o.') : list.length + ' registros foram ' + verb + 'os.';
    if (to === 'Arquivado' && codes.includes(this.r.sheet)) { this.r.sheet = null; this.sync(false); }
    if (to === 'Arquivado' && codes.includes(this.r.code)) { this.r.code = null; this.sync(false); }
    this.toast(txt, { undo });
  }
  restaurar(code) {
    const r = this.rec(code); if (!this.can.restore) { this.toast('Restaurar registros é permissão do Gestor de Pessoas.', { tone: 'atencao' }); return; }
    this.mutate(() => { r.status = r.statusAnterior || 'Ativo'; r.statusAnterior = null; r.arquivadoEm = null; r.arquivadoPor = null; r.statusMotivo = r.status === 'Ativo' ? null : r.statusMotivo; this.touch(r, false); this.log(code, 'Restaurou', 'Voltou ao status ' + r.status, 'Status', 'Arquivado', r.status); });
    this.toast(this.title(code) + ' foi restaurad' + (this.fem(code) ? 'a' : 'o') + ' e voltou ao status ' + r.status + '.', { action: { label: 'Abrir', run: () => this.open(code) } });
  }
  restaurarVarios(codes) { // ação em lote do Arquivo
    if (!this.can.restore) return; const list = codes.map(c => this.rec(c)).filter(r => r && r.status === 'Arquivado'); if (!list.length) return;
    const undo = this.mutate(() => { for (const r of list) { r.status = r.statusAnterior || 'Ativo'; r.statusAnterior = null; r.arquivadoEm = null; r.arquivadoPor = null; if (r.status === 'Ativo') r.statusMotivo = null; this.touch(r, false); this.log(r.id, 'Restaurou', 'Voltou ao status ' + r.status, 'Status', 'Arquivado', r.status); } });
    const s = this.ls_('arquivo'); s.sel = new Set(); s.selAll = false;
    this.toast(list.length === 1 ? this.title(list[0].id) + ' foi restaurad' + (this.fem(list[0].id) ? 'a.' : 'o.') : list.length + ' registros foram restaurados.', { undo });
  }
  excluir(code) {
    const mod = MOD_OF(code), r = this.rec(code), nome = this.title(code);
    this.mutate(() => {
      if (mod === 'pessoas') {
        this.db.participacoes.forEach(p => { if (p.pessoaId === code) { p.pessoaId = null; p.empresaNaData = null; p.cargoNaData = ''; } });
        this.db.supressao.push({ id: r.email.toLowerCase(), email: r.email.toLowerCase(), em: C.nowISO() });
        for (const pe of r.emailsAnteriores || []) this.db.supressao.push({ id: pe.email.toLowerCase(), email: pe.email.toLowerCase(), em: C.nowISO() });
        this.db.vinculos = this.db.vinculos.filter(v => v.pessoaId !== code); this.db.membros = this.db.membros.filter(m => m.pessoaId !== code);
        this.db.premios.forEach(p => { p.premiados = p.premiados.filter(x => x.id !== code); });
        this.db.duplicados = (this.db.duplicados || []).filter(d => d.a !== code && d.b !== code);
        this.db.pessoas = this.db.pessoas.filter(p => p.id !== code);
      } else if (mod === 'empresas') { this.db.empresas = this.db.empresas.filter(e => e.id !== code); this.db.solucoes = this.db.solucoes.filter(s => s.empresaId !== code); this.db.financeiro = this.db.financeiro.filter(f => f.empresaId !== code); }
      else if (mod === 'solucoes') this.db.solucoes = this.db.solucoes.filter(s => s.id !== code);
      this.db.notas = this.db.notas.filter(n => n.alvo !== code); this.db.historico = this.db.historico.filter(h => h.alvo !== code);
    });
    this.toast(nome + ' foi excluíd' + (this.fem(code) ? 'a' : 'o') + ' permanentemente.');
  }
  desvincular(pid, escolha, fim) {
    const v = this.X.vinc.get(pid), p = this.X.pes.get(pid), e = v && this.X.emp.get(v.empresaId);
    const undo = this.mutate(() => { v.fim = fim; p.afiliacao = escolha; this.touch(p, true); this.log(pid, 'Desvinculou', e.nome + '; fim em ' + C.fmtDate(fim) + '; opção: ' + (escolha === 'sem' ? 'Sem empresa' : 'Revisar depois'), 'Afiliação', 'Empresa', escolha === 'sem' ? 'Sem empresa' : 'Pendente'); });
    this.toast('Vínculo com a ' + e.nome + ' encerrado. ' + this.pname(p) + (escolha === 'sem' ? ' está como Sem empresa.' : ' ficou Pendente e entrou na Revisão.'), { undo });
  }
  vincular(pid, d, fimAnterior) {
    const p = this.X.pes.get(pid), old = this.X.vinc.get(pid), e = this.X.emp.get(d.empresaId), oe = old && this.X.emp.get(old.empresaId);
    const undo = this.mutate(() => {
      if (old) { old.fim = fimAnterior || C.todayISO(); }
      this.db.vinculos.push({ id: this.nid('V'), pessoaId: pid, empresaId: d.empresaId, cargo: d.cargo.trim(), tipo: d.tipo || null, nivel: d.nivel || null, inicio: d.inicio || null, fim: null });
      p.afiliacao = 'empresa'; this.touch(p, true);
      this.log(pid, old ? 'Trocou de empresa' : 'Vinculou empresa', (oe ? oe.nome + ' (fim em ' + C.fmtDate(old.fim) + ') para ' : '') + e.nome + ', ' + d.cargo, 'Empresa', oe ? oe.nome : (p.afiliacao === 'sem' ? 'Sem empresa' : ''), e.nome);
    });
    this.toast(old ? this.pname(p) + ' agora está na ' + e.nome + '. O vínculo com a ' + oe.nome + ' foi encerrado em ' + C.fmtDate(fimAnterior || C.todayISO()) + '.' : this.pname(p) + ' foi vinculad' + (p.genero === 'Feminino' ? 'a' : 'o') + ' à ' + e.nome + '.', { undo });
  }
  generoTrocar(pid, g) { // como no Laika: troca o gênero (e a saudação, quando segue o gênero) para o do nome
    const p = this.X.pes.get(pid), de = p.genero;
    const undo = this.mutate(() => { p.genero = g; if (/^Prezad[oa]$/.test(p.saudacao || '')) p.saudacao = g === 'Feminino' ? 'Prezada' : 'Prezado'; this.touch(p, true); this.log(pid, 'Trocou o gênero', '', 'Gênero', de, g); });
    this.toast('Gênero de ' + this.pname(p) + ' trocado para ' + g + '.', { undo }); this.closePop();
  }
  relAjustar(pid, onde) { // relacionamento que a empresa não tem: tirar da pessoa ou acrescentar na empresa (como no Laika)
    const p = this.X.pes.get(pid), v = this.X.vinc.get(pid), e = v && this.X.emp.get(v.empresaId); if (!e) return; const falta = C.relFaltando(p.relacionamento, e); if (!falta.length) return;
    const undo = this.mutate(() => { if (onde === 'pessoa') { const de = p.relacionamento.join(', '); p.relacionamento = p.relacionamento.filter(r => !falta.includes(r)); this.touch(p, true); this.log(pid, 'Tirou relacionamento', '', 'Relacionamento', de, p.relacionamento.join(', ')); } else { const de = (e.relacionamento || []).join(', '); e.relacionamento = [...(e.relacionamento || []), ...falta]; this.touch(e, true); this.log(e.id, 'Acrescentou relacionamento', 'Pedido pela pessoa ' + this.pname(p), 'Relacionamento', de, e.relacionamento.join(', ')); } });
    this.toast(onde === 'pessoa' ? falta.join(', ') + ' saiu de ' + this.pname(p) + '.' : falta.join(', ') + ' entrou na ' + e.nome + '.', { undo }); this.closePop();
  }
  segPelaCnae(eid) { // como no Laika: segmento vazio recebe o segmento e o subsegmento que a CNAE indica (RN-EMP-006)
    const e = this.X.emp.get(eid), a = e && !e.segmento && C.segDaCnae(e); if (!a) return;
    const undo = this.mutate(() => { e.segmento = a.seg; e.subsegmento = a.sub || null; e.segmentoRevisar = null; this.touch(e); this.log(eid, 'Preencheu o segmento pela CNAE', '', 'Segmento', '', C.segTexto(e)); });
    this.toast('Segmento de ' + e.nome + ': ' + C.segTexto(e) + '.', { undo }); this.closePop();
  }
  generoCerto(pid) { // RN-PES-011: quem revisa marca que está certo, e o aviso não volta para esta pessoa
    const p = this.X.pes.get(pid);
    const undo = this.mutate(() => { p.generoConferido = true; this.log(pid, 'Confirmou o gênero', 'Gênero ' + p.genero + ' conferido; o aviso de gênero diferente do nome não volta'); });
    this.toast('Gênero confirmado. O aviso não volta para ' + this.pname(p) + '.', { undo }); this.closePop();
  }
  marcarSem(pid) {
    const p = this.X.pes.get(pid);
    const undo = this.mutate(() => { p.afiliacao = 'sem'; this.touch(p, true); this.log(pid, 'Marcou Sem empresa', '', 'Afiliação', 'Pendente', 'Sem empresa'); });
    this.toast(this.pname(p) + ' foi marcad' + (p.genero === 'Feminino' ? 'a' : 'o') + ' como Sem empresa.', { undo }); this.closePop();
  }
  naoDup(pid, chaves) { // RN-DUP-003: o par fica gravado e o aviso não volta. Sem chaves, todos os pares do registro
    const pr = chaves || [...this.X.pares.keys()].filter(k => k.split('|').includes(pid)); if (!pr.length) return;
    const n = new Set(pr.flatMap(k => k.split('|'))).size;
    const undo = this.mutate(() => { this.db.naoDuplicados = this.db.naoDuplicados || []; for (const k of pr) { const [a, b] = k.split('|'); this.db.naoDuplicados.push({ id: k, a, b, em: C.nowISO(), por: this.user }); this.log(a, 'Marcou Não é duplicado', 'Par com ' + b); this.log(b, 'Marcou Não é duplicado', 'Par com ' + a); } });
    this.toast(n > 2 ? 'Marcados como Não são duplicados. O aviso saiu dos ' + n + ' registros.' : 'Marcado como Não é duplicado. O aviso saiu dos dois registros.', { undo }); this.closePop();
  }
  desmarcarNC(pid) {
    const p = this.X.pes.get(pid);
    const undo = this.mutate(() => { p.naoContatar = null; this.touch(p, false); this.log(pid, 'Removeu Não contatar', '', 'Não contatar', 'Sim', 'Não'); });
    this.toast('Não contatar removido de ' + this.pname(p) + '.', { undo });
  }
  // Ação direta de um problema de saúde (7.8)
  probAction(key, code, prob) {
    const mod = MOD_OF(code), p = this.rec(code), name = this.title(code);
    const sx = mod === 'pessoas' && C.sexoDoNome(p.nome), gAlvo = sx ? (sx.sexo === 'F' ? 'Feminino' : 'Masculino') : '';
    const L0 = { mesclar: ['Comparar e mesclar', 'merge', () => this.dialog('mesclar', { ids: [code, ...(prob.outros || [])] })], generoTrocar: gAlvo && ['Trocar para ' + gAlvo, 'swap', () => this.generoTrocar(code, gAlvo)], relTirar: ['Tirar da pessoa', 'x', () => this.relAjustar(code, 'pessoa')], relAcrescentar: ['Acrescentar na empresa', 'building', () => this.relAjustar(code, 'empresa')], segmentoPelaCnae: mod === 'empresas' && ['Preencher pela CNAE', 'wand', () => this.segPelaCnae(code)], confirmar: ['Verificar tudo', 'circleCheck', () => this.confirmar(code)], vincular: ['Vincular empresa', 'link', () => this.dialog('vincular', { pid: code })], marcarSem: ['Marcar Sem empresa', 'circleSlash', () => this.marcarSem(code)], editar: ['Editar', 'pencil', () => mod === 'pessoas' ? this.editPessoa(code) : this.editEmpresa(code)], trocar: ['Trocar de empresa', 'swap', () => this.dialog('trocar', { pid: code })], desvincular: ['Desvincular', 'unlink', () => this.dialog('desvincular', { pid: code })], abrirDup: ['Abrir', 'eye', () => this.open(prob.outros[0], { peek: this.ov.length > 0 })], naoDup: ['Não é duplicado', 'check', () => this.naoDup(code, (prob.outros || []).map(o => C.parKey(code, o)).filter(k => this.X.pares.has(k)))], generoCerto: ['O gênero está certo', 'check', () => this.generoCerto(code)], addFuncionario: ['Adicionar pessoa', 'userPlus', () => this.dialog('funcionario', { eid: code })], editarFin: ['Editar valor', 'pencil', () => this.dialog('financeiro', { eid: p.empresaId, id: code })] }, L = L0[key];
    if (!L) return null; if (key !== 'abrirDup' && !this.can.edit) return null;
    return { label: L[0], icon: this.Is[L[1]], style: st.btn('outline', 'xs'), onClick: e => { if (e && e.stopPropagation) e.stopPropagation(); this.pop = null; L[2](); }, title: L[0] + ': ' + name };
  }
  // Grin (D-59, versão 0.8.6): indicador de saúde do Grin (.health e .health-list); nível do Canis → tom do Grin
  healthVM(code, opts = {}) {
    const h = this.X.h.get(code); if (!h || !h.level) return null;
    // Nas listas o nível é texto da célula: o clique só marca. A lista de problemas aparece depois de uma pausa, só para leitura e sem receber o ponteiro
    if (opts.cell) return { label: C.LEVELS[h.level].label, icon: this.Is[LEVEL_ICON[h.level]], flat: true, cls: 'health ' + TONE[h.level], onEnter: e => this.healthPeek(e, code), onLeave: () => this.healthPeekEnd() };
    return { label: C.LEVELS[h.level].label, icon: this.Is[LEVEL_ICON[h.level]], aria: 'Saúde: ' + C.LEVELS[h.level].label + '. ' + h.problems.length + (h.problems.length === 1 ? ' problema' : ' problemas') + '. Pressione Enter para ver.', // Grin (D-59), como no Laika: na tabela, o nível é só ícone e texto na cor dele; no cabeçalho do registro (big), selo com fundo
      cls: opts.big ? 'badge ' + TONE[h.level] : 'health ' + TONE[h.level], onEnter: e => this.healthPop(e, code), onLeave: () => this.untip(), onClick: e => this.healthPop(e, code, true) };
  }
  popVM() {
    const p = this.pop; if (!p) return { show: false };
    const base = { show: true, key: p._k || (p._k = ++this._popSeq || (this._popSeq = 1)), style: { ...p.style, zIndex: 90 }, catcher: !p.hover, onCatch: () => this.closePop(), onEnter: () => { clearTimeout(this._tipT); if (this.pop) this.pop.inside = true; }, onLeave: () => { if (this.pop) this.pop.inside = false; this.untip(); } };
    if (p.kind === 'tip') return { ...base, isTip: true, lines: p.lines };
    if (p.kind === 'health') base.style = { ...base.style, padding: '8px', width: 'min(360px, calc(100vw - 24px))' };
    if (p.kind === 'health') {
      const h = this.X.h.get(p.code); if (!h || !h.level) return { show: false };
      let first = true;
      return { ...base, isHealth: true, title: 'Saúde do registro: ' + C.LEVELS[h.level].label, sub: this.title(p.code), problems: h.problems.map(pr => { return { label: pr.label, detail: pr.detail, level: C.LEVELS[pr.level].label, tone: TONE[pr.level], icon: this.Is[LEVEL_ICON[pr.level]], actions: (p.flat ? [] : pr.actions).map(a => this.probAction(a, p.code, pr)).filter(Boolean).map(b => { if (first) { b.first = 'true'; first = false; } return b; }) }; }) };
    }
    if (p.kind === 'menu') {
      let first = true;
      return { ...base, isMenu: true, items: p.items.filter(Boolean).filter((it, i, a) => !(it.sep && (i === 0 || i === a.length - 1 || (a[i - 1] && a[i - 1].sep)))).map(it => it.sep ? { isSep: true } : it.header ? { isHeader: true, label: it.header, icon: it.level ? this.Is[LEVEL_ICON[it.level]] : null, color: it.level ? st.tone(it.level)[0] : undefined } : ({ isItem: true, label: it.label, hint: it.hint || '', icon: it.icon ? this.Is[it.icon] : null, check: it.checked === true ? this.Is.check : null, first: (first && !(first = false)) ? 'true' : undefined, onClick: e => { if (it.disabled) return; if (!it.keep) this.pop = null; it.onClick(e); this.render(); }, style: { display: 'flex', alignItems: 'center', gap: '8px', width: '100%', minHeight: '32px', padding: '6px 8px', border: 0, borderRadius: 'var(--radius-sm)', background: 'transparent', cursor: it.disabled ? 'not-allowed' : 'pointer', textAlign: 'left', fontFamily: 'inherit', fontSize: '.8125rem', color: it.danger ? 'var(--crit-fg)' : it.disabled ? 'var(--muted-foreground)' : 'var(--foreground)', opacity: it.disabled ? 0.6 : 1 } })) };
    }
    if (p.kind === 'filter') return { ...base, isFilter: true, fl: this.filterVM() };
    if (p.kind === 'columns') return { ...base, isColumns: true, cl: this.columnsVM() };
    return { show: false };
  }

  // ---------- usuário ----------
  userMenu(e) {
    const P = this.prefs; const set = (k, v) => () => { P[k] = v; this.savePrefs(); if (k === 'role' && !this.can.config && this.r.mod === 'config') this.go('pessoas'); this.userMenu(this._umE); };
    this._umE = { currentTarget: e.currentTarget };
    this.menu(this._umE, [
      { header: 'Lia Campos · lia.campos@organizadora.example' }, { sep: true },
      { header: 'Ver como (só no protótipo)' },
      ...ROLES.map(r => ({ label: r, checked: P.role === r, keep: true, onClick: set('role', r) })),
      P.role === 'Editor' && { label: 'Editor pode exportar', hint: P.editorExport ? 'Ligado' : 'Desligado', checked: P.editorExport, keep: true, onClick: () => { P.editorExport = !P.editorExport; this.savePrefs(); this.userMenu(this._umE); } },
      { sep: true }, { header: 'Idioma' },
      { label: 'Português', checked: true, keep: true, onClick: () => { } },
      { label: 'English', hint: 'Só no produto final', disabled: true, onClick: () => { } },
      { label: 'Español', hint: 'Só no produto final', disabled: true, onClick: () => { } },
      { sep: true },
      { label: 'Sessões ativas', icon: 'laptop', onClick: () => this.dialog('sessoes', {}) },
      { label: 'Notas do protótipo', icon: 'notebook', onClick: () => this.go('notas') },
      { sep: true },
      { label: 'Sair', icon: 'logout', onClick: () => { this.logged = false; this.loginStep = 'entrar'; this.go('entrar'); } },
    ], 290, true);
  }

  // ---------- exportação ----------
  exportFile(cfg, cols, rows, fmt, sep) {
    const headers = cols.map(c => c.label), data = rows.map(r => cols.map(c => c.exp ? c.exp(r) : ''));
    const d = new Date(); const stamp = C.todayISO() + '_' + C.pad(d.getHours()) + C.pad(d.getMinutes());
    const name = 'canis_' + cfg.file + '_' + stamp + '.' + (fmt === 'csv' ? 'csv' : 'xlsx');
    if (rows.length > 10000) { this.toast('A exportação vai rodar em segundo plano. Avisaremos quando o arquivo estiver pronto.', { tone: 'info' }); setTimeout(() => this.toast('Arquivo pronto: ' + name + '. O link vale por 24 horas.', { action: { label: 'Baixar', run: () => C.download(fmt === 'csv' ? new Blob([C.toCSV(headers, data, sep)], { type: 'text/csv;charset=utf-8' }) : C.toXLSX(headers, data, cfg.title), name) } }), 2500); return; }
    const blob = fmt === 'csv' ? new Blob([C.toCSV(headers, data, sep)], { type: 'text/csv;charset=utf-8' }) : C.toXLSX(headers, data, cfg.title);
    C.download(blob, name); this.toast('Arquivo ' + name + ' gerado com ' + C.countText(rows.length, 'linha', 'linhas') + ' e ' + cols.length + ' colunas.');
  }
}
