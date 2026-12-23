// Canis — formulários (pessoa, empresa, criar empresa) e diálogos
export function install(App, K) {
  const { D, C, st, MOD_OF } = K; const P = App.prototype;
  const W = { xs: 'calc(6ch + 34px)', sm: 'calc(12ch + 34px)', md: 'calc(24ch + 34px)', lg: 'calc(40ch + 34px)', full: '100%' };
  const INPUT = { width: '100%', height: '36px', padding: '0 10px', border: '1px solid var(--input)', borderRadius: 'var(--radius-sm)', background: 'var(--field)', color: 'var(--foreground)', fontFamily: 'inherit', fontSize: '.875rem', boxSizing: 'border-box' };
  K.INPUT = INPUT;
  const opts = (arr, empty) => [...(empty != null ? [{ value: '', label: empty }] : []), ...arr.map(x => typeof x === 'string' ? { value: x, label: x } : x)];
  const today = () => C.fmtDate(C.todayISO());
  K.opts = opts;

  P.cfg = function (mod) { return this['cfg_' + mod](); };
  P.newF = function (kind, v, extra) { return Object.assign({ uid: 'f' + (++this.uid), kind, v, touched: {}, submitted: false, saving: false, sysError: false, dirty: false, combo: null, comboIdx: 0 }, extra || {}); };
  P.pushForm = function (kind, F, focusKey) { this.pop = null; this.pal = null; this.ov.push({ t: 'form', kind, F }); this.render(); if (focusKey) this.focus(F.uid + '-' + focusKey, 90); };
  P.dialog = function (kind, args) {
    const init = this['init_' + kind]; if (!init) { this.toast('Esta tela entra na etapa P2 do protótipo.', { tone: 'info' }); return; }
    const F = init.call(this, args || {}); if (!F) return; this.pop = null; this.pal = null; this.ov.push({ t: 'dialog', kind, F }); this.render();
    setTimeout(() => { const el = document.querySelector('[data-layer-top="true"] [data-autofocus="true"]') || document.querySelector('[data-layer-top="true"] input:not([type=checkbox]), [data-layer-top="true"] select, [data-layer-top="true"] textarea'); if (el) el.focus(); }, 90);
  };
  P.validate = function (o) {
    const fn = this['val_' + o.kind]; const V = fn ? fn.call(this, o.F, o) : { errs: {}, warns: {} };
    if (!o.F.only) return V; // edição de uma área só: erros e avisos das outras áreas não travam o salvar (D-59 item 38)
    const spec = this['view_' + o.kind].call(this, o.F, { errs: {}, warns: {} }, o); const keys = new Set((spec.sections || []).filter(x => x.title === o.F.only).flatMap(s => s.fields.filter(Boolean).map(f => f.key)));
    const pick = m => Object.fromEntries(Object.entries(m || {}).filter(([k]) => keys.has(k))); return { ...V, errs: pick(V.errs), warns: pick(V.warns) };
  };
  P.submit = function (o) {
    const fn = this['save_' + o.kind]; if (!fn || o.F.saving) return; const V = this.validate(o);
    if (Object.keys(V.errs).length) { o.F.submitted = true; this.render(); this.focus(o.F.uid + '-summary', 40); return; }
    if (o.t === 'dialog' && !o.F.slow) { fn.call(this, o.F, o); this.render(); return; }
    o.F.saving = true; o.F.sysError = false; this.render();
    setTimeout(() => { o.F.saving = false; if (o.t === 'form' && this.prefs.simErro) { this.prefs.simErro = false; this.savePrefs(); o.F.sysError = true; this.render(); this.focus(o.F.uid + '-summary', 40); return; } fn.call(this, o.F, o); this.render(); }, 500);
  };
  P.bn = function (tone, title, text, actions) { const [fg, bg, bd] = st.tone(tone); const ic = { critico: 'circleAlert', atencao: 'triangleAlert', info: 'info', success: 'circleCheck', neutral: 'info', brand: 'info' }[tone]; return { title: title || '', text: text || '', hasTitle: !!title, hasText: !!text, icon: this.Is[ic], iconStyle: { display: 'inline-flex', color: fg, marginTop: '2px' }, style: { display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '10px 12px', borderRadius: 'var(--radius)', border: '1px solid ' + bd, background: bg, color: 'var(--foreground)', fontSize: '.8125rem' }, actions: (actions || []).filter(Boolean).map(a => ({ label: a.label, icon: a.icon ? this.Is[a.icon] : null, style: st.btn('outline', 'xs'), onClick: a.onClick, title: a.label })) }; };

  // ---------- campos ----------
  P.fv = function (F, V, key, d) {
    const Is = this.Is, id = F.uid + '-' + key, show = F.submitted || F.touched[key];
    const err = show ? V.errs[key] : null, warn = V.warns[key] || null;
    const lk = arr => (arr || []).map(l => ({ label: l.label, icon: null, style: st.btn('link', 'xs'), onClick: e => { e.preventDefault(); l.onClick(); }, title: l.label }));
    const b = { id, key, label: d.label || '', hasLabel: !!d.label && d.kind !== 'notice', req: !!d.req, help: d.help ? { onEnter: e => this.tip(e, d.help), onLeave: () => this.untip(), aria: 'Ajuda sobre ' + d.label } : null, wrapStyle: { width: W[d.w || 'lg'], maxWidth: '100%', flex: (d.w || 'lg') === 'full' ? '1 1 100%' : '0 1 auto', minWidth: 0 }, error: err ? err.text : null, errorLinks: err ? lk(err.links) : [], warn: warn ? warn.text : null, warnLinks: warn ? lk(warn.links) : [], hint: d.hint || null, describedBy: [err && id + '-err', warn && id + '-warn', d.hint && id + '-hint'].filter(Boolean).join(' ') || undefined, invalid: err ? 'true' : 'false', autofocus: d.autofocus ? 'true' : undefined };
    const inputStyle = {}; // Grin (D-59): .input, .select e .textarea dão a aparência; o erro vem de aria-invalid
    const set = (val, k2 = key) => { F.v[k2] = val; F.dirty = true; if (d.onSet) d.onSet(val); this.render(); };
    const blur = () => { F.touched[key] = true; if (d.onBlur) d.onBlur(); this.render(); };
    const k = d.kind || 'text';
    if (k === 'text') return { ...b, isText: true, value: F.v[key] ?? '', onChange: e => set(e.target.value), onBlur: blur, inputStyle: d.mono ? { ...inputStyle, fontVariantNumeric: 'tabular-nums' } : inputStyle, placeholder: d.placeholder || '', maxLength: d.max || 200, type: d.type || 'text', inputMode: d.inputMode || undefined, onPaste: d.onPaste || undefined, onKeyDown: d.onKeyDown || undefined };
    if (k === 'textarea') { const val = F.v[key] || ''; return { ...b, isTextarea: true, value: val, onChange: e => set(e.target.value.slice(0, d.max || 5000)), onBlur: blur, rows: String(d.rows || 3), maxLength: d.max || 5000, counter: C.fmtInt(val.length) + '/' + C.fmtInt(d.max || 5000), inputStyle: {} }; }
    if (k === 'select') return { ...b, isSelect: true, value: F.v[key] ?? '', onChange: e => { set(e.target.value); F.touched[key] = true; }, onBlur: blur, options: d.placeholder ? [{ value: '', label: d.placeholder, disabled: true }, ...d.options] : d.options, inputStyle: {} };
    if (k === 'multiseg') { const cur = F.v[key] || []; return { ...b, isSeg: true, multi: true, segs: d.options.map(o => { const on = cur.includes(o.value); return { label: o.label, icon: on ? Is.check : null, pressed: on ? 'true' : 'false', onClick: () => { set(on ? cur.filter(x => x !== o.value) : [...cur, o.value]); F.touched[key] = true; }, style: { display: 'inline-flex', alignItems: 'center', gap: '6px', height: '32px', padding: '0 12px', border: '1px solid ' + (on ? 'var(--brand-border)' : 'var(--border)'), borderRadius: 'var(--radius-pill)', cursor: 'pointer', fontFamily: 'inherit', fontSize: '.875rem', fontWeight: 500, background: on ? 'var(--brand-bg)' : 'transparent', color: on ? 'var(--brand-fg)' : 'var(--muted-foreground)' } }; }), segWrap: { display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '2px 0', outline: err ? '1px solid var(--crit-solid)' : 'none', outlineOffset: '4px', borderRadius: 'var(--radius-sm)' } }; } // vários valores, cada botão liga e desliga (RN-EMP-007)
    if (k === 'seg') return { ...b, isSeg: true, segs: d.options.map(o => { const on = F.v[key] === o.value; return { label: o.label, icon: o.icon ? Is[o.icon] : null, pressed: on ? 'true' : 'false', onClick: () => { set(o.value); F.touched[key] = true; }, style: { display: 'inline-flex', alignItems: 'center', gap: '6px', height: '34px', padding: '0 14px', border: 0, borderRadius: 'calc(var(--radius-sm) - 2px)', cursor: 'pointer', fontFamily: 'inherit', fontSize: '.875rem', fontWeight: 500, background: on ? 'var(--background)' : 'transparent', color: on ? 'var(--foreground)' : 'var(--muted-foreground)', boxShadow: on ? 'var(--shadow-sm), 0 0 0 1px var(--border-strong)' : 'none' } }; }), segWrap: { display: 'inline-flex', gap: '2px', padding: '3px', borderRadius: 'var(--radius-sm)', background: 'var(--muted)', border: '1px solid ' + (err ? 'var(--crit-solid)' : 'var(--border)') } };
    if (k === 'combo') {
      const open = F.combo === key; const items = d.items(); const idx = Math.min(F.comboIdx || 0, Math.max(0, items.length - 1));
      const pick = it => { if (it.isCreate) { F.combo = null; d.onCreate(it.value); return; } F.v[key] = it.value; F.v[d.qKey] = it.label; F.combo = null; F.touched[key] = true; F.dirty = true; if (d.onPick) d.onPick(it.value); this.render(); };
      return { ...b, isCombo: true, value: F.v[d.qKey] || '', inputStyle, placeholder: d.placeholder || 'Buscar por nome, razão social ou identificação', open: open && items.length > 0, listId: id + '-list', activeId: open && items.length ? id + '-opt-' + idx : undefined, expanded: open ? 'true' : 'false',
        onChange: e => { F.v[d.qKey] = e.target.value; F.v[key] = null; F.combo = key; F.comboIdx = 0; F.dirty = true; this.render(); },
        onFocus: () => { if (F.combo !== key) { F.combo = key; F.comboIdx = 0; this.render(); } },
        onBlur: () => setTimeout(() => { if (F.combo === key) { F.combo = null; F.touched[key] = true; this.render(); } }, 160),
        onKeyDown: e => { if (e.key === 'ArrowDown') { e.preventDefault(); F.combo = key; F.comboIdx = Math.min(idx + 1, items.length - 1); this.render(); } else if (e.key === 'ArrowUp') { e.preventDefault(); F.comboIdx = Math.max(idx - 1, 0); this.render(); } else if (e.key === 'Enter') { if (open && items[idx]) { e.preventDefault(); pick(items[idx]); } } else if (e.key === 'Escape' && open) { e.preventDefault(); F.combo = null; this.render(); } },
        options: items.map((it, i) => ({ id: id + '-opt-' + i, label: it.label, sub: it.sub || '', hasSub: !!it.sub, icon: it.isCreate ? null : (it.icon || null), selected: i === idx ? 'true' : 'false', onMouseDown: e => { e.preventDefault(); pick(it); }, active: i === idx, create: !!it.isCreate })),
        selHint: F.v[key] && d.selHint ? d.selHint(F.v[key]) : '' };
    }
    if (k === 'phone') {
      const pk = d.paisKey;
      return { ...b, isPhone: true, pais: F.v[pk], paises: C.PHONE_PAISES.map(p => ({ value: p, label: p + ' +' + C.ddi(p) })), onPais: e => set(e.target.value, pk), value: F.v[key] || '', inputStyle: { ...inputStyle, fontVariantNumeric: 'tabular-nums' }, selStyle: { width: '170px', flex: '0 0 auto' }, paisLabel: 'País do ' + d.label.toLowerCase(),
        onChange: e => set(e.target.value), onPaste: e => { const t = (e.clipboardData && e.clipboardData.getData('text')) || ''; if (!t) return; e.preventDefault(); const r = C.parsePhoneInput(t, F.v[pk]); F.v[pk] = r.pais; F.v[key] = C.fmtNational(r.pais, r.num); F.dirty = true; this.render(); },
        onBlur: () => { const raw = F.v[key] || ''; const r = C.parsePhoneInput(raw, F.v[pk]); F.v[pk] = r.pais; if (r.num) F.v[key] = C.fmtNational(r.pais, r.num); F.touched[key] = true; this.render(); }, placeholder: F.v[pk] === 'Brasil' ? '11 99000-0123' : '' };
    }
    if (k === 'date') return { ...b, isDate: true, value: F.v[key] || '', onChange: e => set(C.maskDate(e.target.value)), onBlur: blur, inputStyle: { fontVariantNumeric: 'tabular-nums', paddingRight: '44px' }, placeholder: 'dd/mm/aaaa', calLabel: 'Abrir calendário de ' + (d.label || 'data').toLowerCase(), onCal: e => this.openCal(e, C.parseBR(F.v[key]), iso => { F.v[key] = C.fmtDate(iso); F.dirty = true; F.touched[key] = true; this.render(); this.focus(id, 20); }) };
    if (k === 'switch') { const on = !!F.v[key]; return { ...b, isSwitch: true, checked: on ? 'true' : 'false', onToggle: () => set(!on), text: d.text || (on ? 'Sim' : 'Não'), swStyle: { position: 'relative', width: '40px', height: '24px', borderRadius: '999px', border: '1px solid ' + (on ? 'var(--primary)' : 'var(--input)'), background: on ? 'var(--primary)' : 'var(--muted)', cursor: 'pointer', padding: 0, flex: '0 0 auto', transition: 'background-color var(--dur)' }, knobStyle: { position: 'absolute', top: '2px', left: on ? '18px' : '2px', width: '18px', height: '18px', borderRadius: '999px', background: on ? 'var(--primary-foreground)' : 'var(--background)', boxShadow: 'var(--shadow-sm)', transition: 'left var(--dur)' } }; }
    if (k === 'check') return { ...b, hasLabel: false, isCheck: true, checked: !!F.v[key], onToggle: () => set(!F.v[key]), text: d.text || d.label };
    if (k === 'radio') return { ...b, isRadio: true, radios: d.options.map(o => { const on = F.v[key] === o.value; return { label: o.label, desc: o.desc || '', hasDesc: !!o.desc, checked: on ? 'true' : 'false', onClick: () => { set(o.value); F.touched[key] = true; }, style: { display: 'flex', alignItems: 'flex-start', gap: '10px', width: '100%', textAlign: 'left', padding: '10px 12px', borderRadius: 'var(--radius)', border: '1px solid ' + (on ? 'var(--primary)' : 'var(--border-strong)'), background: on ? 'var(--brand-bg)' : 'var(--background)', cursor: 'pointer', fontFamily: 'inherit', color: 'var(--foreground)' }, dot: { flex: '0 0 auto', width: '16px', height: '16px', marginTop: '1px', borderRadius: '999px', border: (on ? '5px' : '1.5px') + ' solid ' + (on ? 'var(--primary)' : 'var(--input)'), background: 'var(--background)', boxSizing: 'border-box' } }; }), radioStyle: { display: 'grid', gridTemplateColumns: d.cols === 2 ? 'repeat(2, minmax(0, 1fr))' : '1fr', gap: '8px' } };
    if (k === 'chips') {
      const arr = F.v[key] || []; const add = () => { const t = (F.v[d.inKey] || '').trim().toLowerCase().replace(/^@/, ''); if (t && !arr.includes(t)) F.v[key] = [...arr, t]; F.v[d.inKey] = ''; F.dirty = true; this.render(); };
      return { ...b, isChips: true, chips: arr.map((c, i) => ({ label: c, removeLabel: 'Remover ' + c, onRemove: () => { F.v[key] = arr.filter((_, j) => j !== i); F.dirty = true; this.render(); } })), chipValue: F.v[d.inKey] || '', onChipChange: e => { F.v[d.inKey] = e.target.value; this.render(); }, onChipKey: e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); } else if (e.key === 'Backspace' && !F.v[d.inKey] && arr.length) { F.v[key] = arr.slice(0, -1); this.render(); } }, onChipBlur: add, chipWrap: { position: 'relative', padding: '4px 10px' }, placeholder: d.placeholder || '' };
    }
    if (k === 'notice') return { ...b, isNotice: true, nt: this.bn(d.tone || 'info', d.title, d.text, d.actions), items: (d.items || []).map(it => ({ text: it.text || '', title: it.title || '', hasTitle: !!it.title, actions: (it.actions || []).map(a => ({ label: a.label, icon: null, style: st.btn('outline', 'xs'), onClick: a.onClick, title: a.label })) })) };
    if (k === 'merge') return { ...b, isMergeField: true, heads: d.heads || [], rows: d.rows || [] };
    if (k === 'read') return { ...b, isRead: true, text: d.text || '—', sub: d.sub || '', hasSub: !!d.sub };
    if (k === 'button') return { ...b, hasLabel: false, isButton: true, btn: { label: d.text, icon: d.icon ? Is[d.icon] : null, cls: 'btn ' + ({ outline: '', ghost: 'ghost', primary: 'primary', destructive: 'danger' }[d.variant || 'primary'] ?? ''), xs: d.loading ? st.disabled : undefined, style: st.btn(d.variant || 'primary', 'md', d.loading ? st.disabled : {}), onClick: d.onClick, loading: !!d.loading, disabled: d.loading ? true : undefined, title: d.text } };
    if (k === 'people') {
      const sel = F.v[key] || []; const q = F.v[d.qKey] || ''; const open = F.combo === key; const items = d.items(); const idx = Math.min(F.comboIdx || 0, Math.max(0, items.length - 1));
      const pick = it => { if (!sel.includes(it.value)) F.v[key] = [...sel, it.value]; F.v[d.qKey] = ''; F.comboIdx = 0; F.dirty = true; F.touched[key] = true; this.render(); this.focus(id, 10); };
      return { ...b, isPeople: true, chips: sel.map(pid => ({ label: this.title(pid), removeLabel: 'Remover ' + this.title(pid), onRemove: () => { F.v[key] = sel.filter(x => x !== pid); this.render(); } })), value: q, inputStyle, placeholder: 'Buscar pessoa por nome, e-mail ou código', open: open && items.length > 0, listId: id + '-list', activeId: open && items.length ? id + '-opt-' + idx : undefined, expanded: open ? 'true' : 'false',
        onChange: e => { F.v[d.qKey] = e.target.value; F.combo = key; F.comboIdx = 0; this.render(); }, onFocus: () => { F.combo = key; this.render(); }, onBlur: () => setTimeout(() => { if (F.combo === key) { F.combo = null; this.render(); } }, 160),
        onKeyDown: e => { if (e.key === 'ArrowDown') { e.preventDefault(); F.comboIdx = Math.min(idx + 1, items.length - 1); this.render(); } else if (e.key === 'ArrowUp') { e.preventDefault(); F.comboIdx = Math.max(idx - 1, 0); this.render(); } else if (e.key === 'Enter') { if (items[idx]) { e.preventDefault(); pick(items[idx]); } } else if (e.key === 'Escape' && open) { e.preventDefault(); F.combo = null; this.render(); } },
        options: items.map((it, i) => ({ id: id + '-opt-' + i, label: it.label, sub: it.sub || '', hasSub: !!it.sub, icon: null, selected: i === idx ? 'true' : 'false', onMouseDown: e => { e.preventDefault(); pick(it); }, active: i === idx })) };
    }
    return b;
  };
  P.peopleItems = function (q, exclude, onlyActive = true) {
    const toks = C.tokens(q || ''); const X = this.X;
    return this.db.pessoas.filter(p => (onlyActive ? p.status === 'Ativo' : p.status !== 'Arquivado') && !(exclude || []).includes(p.id) && (!toks.length || toks.every(t => C.norm([this.pname(p), p.email, p.id].join(' ')).includes(t)))).sort((a, b) => this.pname(a).localeCompare(this.pname(b))).slice(0, 7).map(p => { const v = X.vinc.get(p.id), e = v && X.emp.get(v.empresaId); return { value: p.id, label: this.pname(p) + (p.naoContatar ? ' · Não contatar' : ''), sub: [p.id, e ? e.nome : p.afiliacao === 'sem' ? 'Sem empresa' : 'Pendente', p.email].join(' · ') }; });
  };
  P.empresaCombo = function (F, key, qKey) {
    const X = this.X, can = this.can;
    return {
      items: () => {
        const q = (F.v[qKey] || '').trim(), toks = C.tokens(q);
        const list = this.db.empresas.filter(e => e.status === 'Ativo' && (!toks.length || toks.every(t => C.norm([e.nome, e.razao, e.ident, C.fmtIdent(e.idTipo, e.ident), e.id].join(' ')).includes(t)))).sort((a, b) => a.nome.localeCompare(b.nome)).slice(0, 6).map(e => ({ value: e.id, label: e.nome, sub: [e.razao, C.identLabel(e), e.id].filter(Boolean).join(' · ') }));
        if (q && can.edit) list.push({ isCreate: true, label: 'Criar empresa “' + q + '”', value: q });
        return list;
      },
      onCreate: q => this.quickEmpresa(F, key, qKey, q),
      selHint: id => { const e = X.emp.get(id); return e ? [e.id, [e.cidade, e.uf].filter(Boolean).join(', '), e.pais].filter(Boolean).join(' · ') : ''; },
    };
  };
  P.similares = function (F) {
    const v = F.v; if ((v.nome || '').trim().length < 2 || (v.sobrenome || '').trim().length < 2) return [];
    const a = C.norm(v.nome.trim()), b = C.norm(v.sobrenome.trim()), X = this.X;
    return this.db.pessoas.filter(p => p.id !== F.id && p.status !== 'Arquivado' && C.norm(p.nome).startsWith(a) && C.norm(p.sobrenome).startsWith(b)).slice(0, 4).map(p => { const vv = X.vinc.get(p.id), e = vv && X.emp.get(vv.empresaId); return { id: p.id, text: 'Já existe ' + this.pname(p) + (e ? ' na ' + e.nome : p.afiliacao === 'sem' ? ', Sem empresa,' : ', com vínculo Pendente,') + ' (' + p.id + '). Pode ser a mesma pessoa.' }; });
  };

  // ---------- Pessoa: formulário (6.4) ----------
  const blankP = () => ({ relacionamento: [], nome: '', sobrenome: '', genero: '', saudacao: 'Prezado(a)', saudAuto: true, idioma: '', alcance: '', email: '', telPais: 'Brasil', tel: '', celPais: 'Brasil', cel: '', linkedin: '', afiliacao: null, empresaId: null, empresaQ: '', cargo: '', tipo: '', nivel: '', inicio: '', fimAnterior: today(), nc: false, ncData: today(), ncOrigem: '', ncMotivo: '', autorizar: false, justificativa: '', resumo: '' });
  P.newPessoa = function (pre = {}) {
    const v = blankP(); if (pre.empresaId) { v.afiliacao = 'empresa'; v.empresaId = pre.empresaId; v.empresaQ = this.X.emp.get(pre.empresaId).nome; }
    this.pushForm('pessoa', this.newF('pessoa', v, { mode: 'create' }), 'nome');
  };
  P.editPessoa = function (pid, only) {
    const p = this.rec(pid), vin = this.X.vinc.get(pid), v = blankP(); const tel = C.splitE164(p.telefone), cel = C.splitE164(p.celular);
    Object.assign(v, { relacionamento: (p.relacionamento || []).slice(), nome: p.nome, sobrenome: p.sobrenome, genero: p.genero || '', saudacao: p.saudacao || 'Prezado(a)', saudAuto: false, idioma: p.idioma || '', alcance: p.alcance || '', email: p.email, telPais: tel.pais, tel: C.fmtNational(tel.pais, tel.num), celPais: cel.pais, cel: C.fmtNational(cel.pais, cel.num), linkedin: p.linkedin || '', afiliacao: p.afiliacao === 'pendente' ? null : p.afiliacao, resumo: p.resumo || '', nc: !!p.naoContatar });
    if (p.naoContatar) Object.assign(v, { ncData: C.fmtDate(p.naoContatar.data), ncOrigem: p.naoContatar.origem, ncMotivo: p.naoContatar.motivo });
    if (vin) Object.assign(v, { empresaId: vin.empresaId, empresaQ: this.X.emp.get(vin.empresaId).nome, cargo: vin.cargo || '', tipo: vin.tipo || '', nivel: vin.nivel || '', inicio: vin.inicio ? C.fmtDate(vin.inicio) : '' });
    this.pushForm('pessoa', this.newF('pessoa', v, { mode: 'edit', id: pid, only: only || null, oldEmp: vin ? vin.empresaId : null, oldVinc: vin ? vin.id : null }), only ? null : 'nome');
  };
  P.val_pessoa = function (F) {
    const v = F.v, errs = {}, warns = {}, X = this.X, can = this.can, others = this.db.pessoas.filter(p => p.id !== F.id), p0 = F.id ? this.rec(F.id) : null;
    const e1 = C.validateName(v.nome, 'Nome'); if (e1) errs.nome = { text: e1 };
    { const em_ = v.afiliacao === 'empresa' && v.empresaId ? X.emp.get(v.empresaId) : null, falta = em_ ? C.relFaltando(v.relacionamento, em_) : []; if (falta.length) errs.relacionamento = { text: (em_.relacionamento || []).length ? 'A ' + em_.nome + ' não tem o relacionamento ' + falta.join(', ') + ', que a pessoa tem.' : 'A ' + em_.nome + ' não tem relacionamento.' }; } // RN-PES-012
    const e2 = C.validateName(v.sobrenome, 'Sobrenome'); if (e2) errs.sobrenome = { text: e2 };
    const em = v.email.trim().toLowerCase(), dom = C.domainOf(em), local = C.localOf(em);
    const emp = v.afiliacao === 'empresa' && v.empresaId ? X.emp.get(v.empresaId) : null;
    if (!em) errs.email = { text: 'Falta o e-mail.' };
    else if (!C.emailOk(em)) errs.email = { text: 'E-mail inválido: formato nome@empresa.com.' };
    else {
      const dono = others.find(p => p.email.toLowerCase() === em || (p.emailsAnteriores || []).some(x => x.email.toLowerCase() === em));
      const pessoal = X.ctx.pessoais.has(dom), excecao = emp && (emp.dominiosAutorizados || []).some(x => x.dominio === dom), jaAut = p0 && p0.emailPessoal && p0.email.toLowerCase() === em;
      if (dono) errs.email = { text: 'E-mail já cadastrado: pertence a ' + this.pname(dono) + '.', links: [{ label: 'Abrir ' + this.pname(dono) + ' (' + dono.id + ')', onClick: () => this.open(dono.id, { peek: true }) }] };
      else if (this.db.supressao.some(s => s.email === em)) errs.email = { text: 'Este contato pediu para não ser cadastrado.' };
      else if (pessoal && !excecao && !jaAut && !(v.autorizar && can.authorize)) errs.email = { text: dom + ' é um provedor pessoal; o e-mail precisa ser corporativo.', links: can.authorize ? [{ label: 'Autorizar e-mail pessoal', onClick: () => { v.autorizar = true; F.dirty = true; this.render(); this.focus(F.uid + '-justificativa', 40); } }] : [] };
      else {
        const w = [];
        if (X.ctx.funcao.has(local)) w.push('E-mail não é de uma pessoa: ' + local + '@ é um endereço de função.');
        if (emp && !pessoal && (emp.dominios || []).length && !emp.dominios.includes(dom)) w.push('Domínio do e-mail não corresponde à empresa. A ' + emp.nome + ' usa ' + emp.dominios.join(', ') + '.');
        if (w.length) warns.email = { text: w.join(' ') };
      }
    }
    for (const [k, pk] of [['tel', 'telPais'], ['cel', 'celPais']]) { const dg = (v[k] || '').replace(/\D/g, ''); if (dg) { const r = C.validatePhone(v[pk], dg); if (r.error) errs[k] = { text: r.error }; } }
    if (v.linkedin.trim()) { const r = C.normLinkedIn(v.linkedin, 'in'); if (r.error) errs.linkedin = { text: r.error }; }
    if (!v.afiliacao) errs.afiliacao = { text: 'Falta a empresa (ou Sem empresa).' };
    if (v.afiliacao === 'empresa') {
      if (!v.empresaId) errs.empresa = { text: 'Falta a empresa (ou Sem empresa).' };
      if (!v.cargo.trim()) errs.cargo = { text: 'Falta o cargo da pessoa nesta empresa.' };
      if (v.inicio && !C.parseBR(v.inicio)) errs.inicio = { text: 'Data inválida: formato dd/mm/aaaa.' };
      if (emp && v.tipo && v.nivel) { const o = [...X.vinc.values()].find(x => x.empresaId === emp.id && x.pessoaId !== F.id && x.tipo === v.tipo && x.nivel === v.nivel && X.pes.get(x.pessoaId) && X.pes.get(x.pessoaId).status === 'Ativo'); if (o) { const op = X.pes.get(o.pessoaId); warns.nivel = { text: 'Já existe ' + v.tipo + ' nível ' + v.nivel + ' na ' + emp.nome + ': ' + this.pname(op) + ' (' + op.id + '). Salvar continua possível.', links: [{ label: 'Abrir ' + this.pname(op), onClick: () => this.open(op.id, { peek: true }) }] }; } }
    }
    if (F.mode === 'edit' && F.oldEmp && (v.afiliacao !== 'empresa' || (v.empresaId && v.empresaId !== F.oldEmp)) && !C.parseBR(v.fimAnterior)) errs.fimAnterior = { text: 'Data inválida: formato dd/mm/aaaa.' };
    if (v.nc) { if (!C.parseBR(v.ncData)) errs.ncData = { text: 'Data inválida: formato dd/mm/aaaa.' }; if (!v.ncOrigem.trim()) errs.ncOrigem = { text: 'Falta a origem do pedido.' }; if (!v.ncMotivo.trim()) errs.ncMotivo = { text: 'Falta o motivo.' }; }
    if (v.autorizar && can.authorize && !v.justificativa.trim() && C.domainOf(v.email) && X.ctx.pessoais.has(C.domainOf(v.email))) errs.justificativa = { text: 'Falta a justificativa da autorização.' };
    return { errs, warns };
  };
  P.view_pessoa = function (F) {
    const v = F.v, X = this.X, can = this.can, p0 = F.id ? this.rec(F.id) : null;
    const emp = v.empresaId ? X.emp.get(v.empresaId) : null, sim = this.similares(F);
    const changed = F.mode === 'edit' && F.oldEmp && (v.afiliacao !== 'empresa' || (v.empresaId && v.empresaId !== F.oldEmp)); const oldE = F.oldEmp && X.emp.get(F.oldEmp);
    const dom = C.domainOf(v.email), pessoal = C.emailOk(v.email) && X.ctx.pessoais.has(dom), excecao = emp && (emp.dominiosAutorizados || []).some(x => x.dominio === dom), jaAut = p0 && p0.emailPessoal && p0.email.toLowerCase() === v.email.trim().toLowerCase();
    const isE = v.afiliacao === 'empresa';
    return {
      title: F.mode === 'create' ? 'Nova pessoa' : F.only ? 'Editar ' + F.only.toLowerCase() : 'Editar pessoa', sub: F.mode === 'edit' ? this.pname(p0) : '', width: 720, only: F.only,
      banners: F.mode === 'edit' && p0.afiliacao === 'pendente' && !v.afiliacao ? [this.bn('atencao', 'O vínculo de ' + this.pname(p0) + ' precisa de revisão.', 'Opções: Empresa, para vincular, ou Sem empresa.')] : [],
      sections: [
        { title: 'Identificação', fields: [
          { key: 'nome', label: 'Nome', req: true, w: 'lg', max: 80, autofocus: true }, { key: 'sobrenome', label: 'Sobrenome', req: true, w: 'lg', max: 120 },
          sim.length && { key: 'similares', kind: 'notice', w: 'full', tone: 'info', title: sim.length === 1 ? 'Pessoa parecida' : 'Pessoas parecidas', items: sim.map(s => ({ text: s.text, actions: [{ label: 'Abrir', onClick: () => this.open(s.id, { peek: true }) }] })) },
          { key: 'genero', label: 'Gênero', kind: 'select', w: 'md', options: opts(this.lv('genero'), '—'), onSet: g => { if (v.saudAuto) v.saudacao = g === 'Feminino' ? 'Prezada' : g === 'Masculino' ? 'Prezado' : 'Prezado(a)'; } },
          { key: 'saudacao', label: 'Saudação', kind: 'select', w: 'md', options: opts(this.lv('saudacao')), help: 'Calculada pelo gênero.', onSet: () => { v.saudAuto = false; } },
          { key: 'idioma', label: 'Idioma', kind: 'select', w: 'md', options: opts(this.lv('idioma'), '—') },
          { key: 'alcance', label: 'Alcance', kind: 'select', w: 'md', options: opts(this.lv('alcance'), '—') },
        ] },
        { title: 'Contato', fields: [
          { key: 'email', label: 'E-mail', req: true, w: 'lg', type: 'email', max: 160, placeholder: 'nome@empresa.com' },
          { key: 'tel', label: 'Telefone comercial', kind: 'phone', paisKey: 'telPais', w: 'lg' },
          { key: 'cel', label: 'Celular', kind: 'phone', paisKey: 'celPais', w: 'lg', hint: 'Inclui WhatsApp. Pode colar com espaços e símbolos.' },
          { key: 'linkedin', label: 'LinkedIn', w: 'full', max: 300, placeholder: 'https://www.linkedin.com/in/…', onBlur: () => { const r = C.normLinkedIn(v.linkedin, 'in'); if (r.value) v.linkedin = r.value; } },
        ] },
        { title: 'Empresa e cargo', fields: [
          { key: 'afiliacao', label: 'Afiliação', req: true, kind: 'seg', w: 'full', help: 'Empresa: a pessoa trabalha em uma empresa cadastrada. Sem empresa: não trabalha em nenhuma, como uma consultora independente.', options: [{ value: 'empresa', label: 'Empresa', icon: 'building' }, { value: 'sem', label: 'Sem empresa', icon: 'circleSlash' }] },
          isE && { key: 'empresa', label: 'Empresa', req: true, kind: 'combo', qKey: 'empresaQ', w: 'lg', ...this.empresaCombo(F, 'empresa', 'empresaQ') },
          isE && { key: 'cargo', label: 'Cargo', req: true, w: 'lg', max: 120, help: 'O cargo como a pessoa o descreve.' },
          isE && { key: 'tipo', label: 'Tipo de cargo', kind: 'select', w: 'md', options: opts(this.lv('tipoCargo'), '—'), help: 'Função padronizada, usada em filtros e listas.' },
          isE && { key: 'nivel', label: 'Nível', kind: 'select', w: 'md', options: opts(['1', '2', '3'].map(x => ({ value: x, label: D.NIVEL_LABEL[x] })), '—'), help: 'Hierarquia: 1 C-level, 2 Diretoria, 3 Gerência.' },
          isE && { key: 'inicio', label: 'Início do vínculo', kind: 'date', w: 'md' },
          changed && { key: 'fimAnterior', label: v.afiliacao === 'empresa' ? 'Fim do vínculo anterior' : 'Fim do vínculo', req: true, kind: 'date', w: 'md' },
          changed && { key: 'avisoTroca', kind: 'notice', w: 'full', tone: 'atencao', text: 'Ao salvar, o vínculo com a ' + oldE.nome + ' será encerrado na data de fim indicada.' },
        ] },
        { title: 'Relacionamento', fields: [
          isE && { key: 'relacionamento', label: 'Tipo', kind: 'multiseg', w: 'full', options: opts(this.lv('relacionamento')), help: 'Opcional. Cada relacionamento da pessoa precisa existir na empresa dela: numa empresa só de Evento, a pessoa não pode ser Patrocinador.' },
        ] },
        { title: 'Privacidade', fields: [
          { key: 'nc', label: 'Não contatar', kind: 'switch', w: 'full', help: 'Pedido da pessoa para não ser contatada. Ela fica fora de exportações e ações em lote.' },
          v.nc && { key: 'ncData', label: 'Data do pedido', req: true, kind: 'date', w: 'md' }, v.nc && { key: 'ncOrigem', label: 'Origem', req: true, w: 'lg', placeholder: 'Ex.: Pedido do titular por e-mail' }, v.nc && { key: 'ncMotivo', label: 'Motivo', req: true, w: 'lg' },
          jaAut && { key: 'autInfo', kind: 'read', label: 'E-mail pessoal autorizado', w: 'full', text: 'Por ' + p0.emailPessoal.por + ' em ' + C.fmtDate(p0.emailPessoal.em) + '.', sub: 'Justificativa: ' + p0.emailPessoal.justificativa },
          pessoal && !excecao && !jaAut && can.authorize && { key: 'autorizar', kind: 'check', w: 'full', text: 'Autorizar e-mail pessoal (' + dom + ') para esta pessoa' },
          pessoal && !excecao && !jaAut && can.authorize && v.autorizar && { key: 'justificativa', label: 'Justificativa', req: true, kind: 'textarea', w: 'full', max: 500, rows: 2, hint: 'Fica registrada no histórico, com seu nome e a data.' },
        ] },
        { title: 'Resumo', fields: [{ key: 'resumo', label: 'Resumo', kind: 'textarea', w: 'full', max: 500, rows: 3, help: 'Contexto curto que precisa estar sempre visível. Fatos com data vão em Notas.' }] },
      ],
      primary: F.mode === 'create' ? 'Salvar pessoa' : 'Salvar alterações',
    };
  };
  const phoneOf = (pais, raw) => { const dg = (raw || '').replace(/\D/g, ''); return dg ? C.validatePhone(pais, dg).value : null; };
  P.save_pessoa = function (F, o) {
    const v = F.v, now = C.nowISO(), u = this.user; const lnk = v.linkedin.trim() ? C.normLinkedIn(v.linkedin, 'in').value : '';
    const nc = v.nc ? { data: C.parseBR(v.ncData), origem: v.ncOrigem.trim(), motivo: v.ncMotivo.trim(), por: u } : null;
    const dados = { nome: v.nome.trim(), sobrenome: v.sobrenome.trim(), genero: v.genero || null, saudacao: v.saudacao, idioma: v.idioma || null, alcance: v.alcance || null, email: v.email.trim(), telefone: phoneOf(v.telPais, v.tel), celular: phoneOf(v.celPais, v.cel), linkedin: lnk, resumo: v.resumo.trim(), relacionamento: v.afiliacao === 'empresa' ? v.relacionamento.slice() : [] };
    const vinc = v.afiliacao === 'empresa' ? { empresaId: v.empresaId, cargo: v.cargo.trim(), tipo: v.tipo || null, nivel: v.nivel || null, inicio: C.parseBR(v.inicio) || null } : null;
    if (F.mode === 'create') {
      const pid = this.code('PES');
      this.mutate(() => {
        this.db.pessoas.push({ id: pid, ...dados, emailsAnteriores: [], afiliacao: v.afiliacao, naoContatar: nc, emailPessoal: v.autorizar && this.can.authorize ? { por: u, em: C.todayISO(), justificativa: v.justificativa.trim() } : null, status: 'Ativo', statusMotivo: null, statusAnterior: null, arquivadoEm: null, arquivadoPor: null, origem: 'Manual', siriusId: null, criadoEm: now, criadoPor: u, atualizadoEm: now, atualizadoPor: u, verificadoEm: now, verificadoPor: u });
        if (vinc) this.db.vinculos.push({ id: this.nid('V'), pessoaId: pid, ...vinc, fim: null });
        this.log(pid, 'Registro criado', 'Cadastro manual' + (vinc ? '; vínculo com ' + this.X.emp.get(vinc.empresaId).nome : ''));
        if (v.autorizar && this.can.authorize) this.log(pid, 'Autorizou e-mail pessoal', 'Justificativa: ' + v.justificativa.trim());
      });
      this.removeOv(o); this.toast('Pessoa criada: ' + dados.nome + ' ' + dados.sobrenome + '.', { action: { label: 'Abrir', run: () => this.open(pid) } });
      return;
    }
    const p = this.rec(F.id), X = this.X; const oldV = F.oldVinc ? this.db.vinculos.find(x => x.id === F.oldVinc) : null;
    const LBL = { relacionamento: 'Relacionamento', nome: 'Nome', sobrenome: 'Sobrenome', genero: 'Gênero', saudacao: 'Saudação', idioma: 'Idioma', alcance: 'Alcance', email: 'E-mail', telefone: 'Telefone comercial', celular: 'Celular', linkedin: 'LinkedIn', resumo: 'Resumo' };
    const PRINC = ['nome', 'sobrenome', 'email', 'telefone', 'celular', 'linkedin'];
    let any = false, principal = false;
    this.mutate(() => {
      for (const k of Object.keys(dados)) { const arrK = Array.isArray(dados[k]), a = arrK ? ((p[k] || []).join(', ') || null) : (p[k] ?? null), b = arrK ? (dados[k].join(', ') || null) : (dados[k] ?? null); if ((a || null) !== (b || null)) { any = true; if (PRINC.includes(k)) principal = true; const fmt = x => (k === 'telefone' || k === 'celular') ? C.fmtPhone(x) : (x || ''); this.log(p.id, 'Editou', '', LBL[k], fmt(a), fmt(b)); if (k === 'email') p.emailsAnteriores = [...(p.emailsAnteriores || []), { email: a, ate: C.todayISO() }]; p[k] = arrK ? dados[k].slice() : b; } }
      const fimAnt = C.parseBR(v.fimAnterior) || C.todayISO();
      if (oldV) {
        if (vinc && vinc.empresaId === oldV.empresaId) { for (const [k, l] of [['cargo', 'Cargo'], ['tipo', 'Tipo de cargo'], ['nivel', 'Nível'], ['inicio', 'Início do vínculo']]) if ((oldV[k] || null) !== (vinc[k] || null)) { any = true; if (k === 'cargo') principal = true; this.log(p.id, 'Editou o vínculo', '', l, k === 'inicio' ? C.fmtDate(oldV[k]) : oldV[k] || '', k === 'inicio' ? C.fmtDate(vinc[k]) : vinc[k] || ''); oldV[k] = vinc[k]; } }
        else { any = true; principal = true; oldV.fim = fimAnt; const oe = X.emp.get(oldV.empresaId); if (vinc) { this.db.vinculos.push({ id: this.nid('V'), pessoaId: p.id, ...vinc, fim: null }); this.log(p.id, 'Trocou de empresa', oe.nome + ' (fim em ' + C.fmtDate(fimAnt) + ') para ' + X.emp.get(vinc.empresaId).nome, 'Empresa', oe.nome, X.emp.get(vinc.empresaId).nome); } else { p.afiliacao = 'sem'; this.log(p.id, 'Desvinculou', oe.nome + '; fim em ' + C.fmtDate(fimAnt), 'Afiliação', 'Empresa', 'Sem empresa'); } }
      } else if (vinc) { any = true; principal = true; this.db.vinculos.push({ id: this.nid('V'), pessoaId: p.id, ...vinc, fim: null }); this.log(p.id, 'Vinculou empresa', X.emp.get(vinc.empresaId).nome, 'Empresa', p.afiliacao === 'sem' ? 'Sem empresa' : 'Pendente', X.emp.get(vinc.empresaId).nome); }
      else if (v.afiliacao === 'sem' && p.afiliacao !== 'sem') { any = true; this.log(p.id, 'Editou', '', 'Afiliação', p.afiliacao === 'pendente' ? 'Pendente' : 'Empresa', 'Sem empresa'); }
      if (v.afiliacao) p.afiliacao = v.afiliacao;
      const ncA = JSON.stringify(p.naoContatar ? { d: p.naoContatar.data, o: p.naoContatar.origem, m: p.naoContatar.motivo } : null), ncB = JSON.stringify(nc ? { d: nc.data, o: nc.origem, m: nc.motivo } : null);
      if (ncA !== ncB) { any = true; this.log(p.id, nc ? 'Marcou Não contatar' : 'Removeu Não contatar', nc ? 'Origem: ' + nc.origem + '; motivo: ' + nc.motivo : '', 'Não contatar', p.naoContatar ? 'Sim' : 'Não', nc ? 'Sim' : 'Não'); p.naoContatar = nc; }
      if (v.autorizar && this.can.authorize && !(p.emailPessoal && p.email.toLowerCase() === dados.email.toLowerCase()) && X.ctx.pessoais.has(C.domainOf(dados.email))) { any = true; p.emailPessoal = { por: this.user, em: C.todayISO(), justificativa: v.justificativa.trim() }; this.log(p.id, 'Autorizou e-mail pessoal', 'Justificativa: ' + v.justificativa.trim()); }
      if (p.emailPessoal && !X.ctx.pessoais.has(C.domainOf(p.email))) p.emailPessoal = null;
      if (any) this.touch(p, principal);
    });
    this.removeOv(o); this.toast(any ? 'Alterações salvas.' : 'Nenhuma alteração para salvar.', { tone: any ? 'success' : 'info' });
  };

  // ---------- Empresa: formulário completo e painel "Criar empresa" (6.5, 6.9) ----------
  const blankE = () => ({ nome: '', razao: '', pais: '', idTipo: '', ident: '', nd: false, ndMotivo: '', segmento: '', subsegmento: '', relacionamento: [], naoDivulga: false, porte: '', porteAno: '', site: '', dominios: [], domIn: '', telPais: 'Brasil', tel: '', linkedin: '', cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade: '', uf: '', descricao: '', resumo: '', naoDup: [] });
  P.newEmpresa = function () { this.pushForm('empresa', this.newF('empresa', blankE(), { mode: 'create' }), 'nome'); };
  P.quickEmpresa = function (parentF, key, qKey, nome) { const v = blankE(); v.nome = nome; this.pushForm('empresaQuick', this.newF('empresaQuick', v, { mode: 'create', parent: { F: parentF, key, qKey } }), 'pais'); };
  P.editEmpresa = function (eid, only) {
    const e = this.rec(eid), v = blankE(); const tel = C.splitE164(e.telefone);
    Object.assign(v, { nome: e.nome, razao: e.razao || '', pais: e.pais, idTipo: e.idTipo || '', ident: e.identND ? '' : C.fmtIdent(e.idTipo, e.ident), nd: !!e.identND, ndMotivo: e.identND || '', segmento: e.segmento || '', subsegmento: e.subsegmento || '', relacionamento: (e.relacionamento || []).slice(), naoDivulga: !!e.naoDivulga, porte: e.porte || '', porteAno: e.porteAno ? String(e.porteAno) : '', site: e.site || '', dominios: (e.dominios || []).slice(), telPais: e.telefone ? tel.pais : e.pais && C.PHONE_PAISES.includes(e.pais) ? e.pais : 'Brasil', tel: C.fmtNational(tel.pais, tel.num), linkedin: e.linkedin || '', cep: e.cep || '', logradouro: e.logradouro || '', numero: e.numero || '', complemento: e.complemento || '', bairro: e.bairro || '', cidade: e.cidade || '', uf: e.uf || '', descricao: e.descricao || '', resumo: e.resumo || '' });
    this.pushForm('empresa', this.newF('empresa', v, { mode: 'edit', id: eid, only: only || null }), only ? null : 'nome');
  };
  P.val_empresa = function (F, o) {
    const v = F.v, errs = {}, warns = {}, quick = o && o.kind === 'empresaQuick', others = this.db.empresas.filter(e => e.id !== F.id);
    const useBtn = e => quick ? { label: 'Usar esta empresa', onClick: () => this.useEmpresa(o, e.id) } : null;
    if (!v.nome.trim()) errs.nome = { text: 'Falta o nome comercial.' };
    else if (v.nome.trim().length >= 3) { const n = C.norm(v.nome.trim()); const sim = others.find(e => e.status !== 'Arquivado' && !v.naoDup.includes(e.id) && (C.norm(e.nome).includes(n) || n.includes(C.norm(e.nome)) || C.norm(e.razao || '').includes(n))); if (sim) warns.nome = { text: 'Existe uma empresa com nome parecido: ' + sim.nome + ' (' + sim.id + ').', links: [{ label: 'Abrir ' + sim.nome, onClick: () => this.open(sim.id, { peek: true }) }, useBtn(sim) || { label: 'Não é duplicado', onClick: () => { v.naoDup.push(sim.id); this.render(); } }] }; }
    if (!v.pais) errs.pais = { text: 'Falta o país.' };
    else {
      const tipo = v.pais === 'Brasil' ? 'CNPJ' : v.idTipo;
      if (v.pais !== 'Brasil' && v.nd) { if (!v.ndMotivo.trim()) errs.ndMotivo = { text: 'Falta o motivo de a identificação não estar disponível.' }; }
      else if (!String(v.ident || '').trim()) warns.ident = { text: v.pais === 'Brasil' ? 'Sem CNPJ, fica mais difícil achar duplicados.' : 'Sem identificação, fica mais difícil achar duplicados.' }; // opcional, com advertência (RN-EMP-001, 21/10/2026)
      else if (!tipo) errs.idTipo = { text: 'Falta o tipo de identificação.' };
      else { const r = C.validateIdent(tipo, v.ident); if (r.error) errs.ident = { text: r.error }; else { const key = C.cleanIdent(r.value); const dono = others.find(e => e.pais === v.pais && e.idTipo === tipo && C.cleanIdent(e.ident) === key); if (dono) errs.ident = { text: 'Identificação já cadastrada: pertence a ' + dono.nome + ' (' + dono.id + ').', links: [{ label: 'Abrir ' + dono.nome, onClick: () => this.open(dono.id, { peek: true }) }, dono.status !== 'Arquivado' && useBtn(dono)].filter(Boolean) }; } }
    }
    if (!v.razao.trim()) errs.razao = { text: 'Falta a razão social.' }; // obrigatória desde 20/10/2026 (D-09, RN-EMP-001); segmento é opcional (RN-EMP-006)
    if (!v.relacionamento.length) errs.relacionamento = { text: 'Falta pelo menos um relacionamento.' };
    if (!quick) {
      if (v.porte && !v.porteAno) errs.porteAno = { text: 'Falta o ano de referência do porte.' };
      if (v.porteAno && (!/^\d{4}$/.test(v.porteAno) || +v.porteAno < 1990 || +v.porteAno > +C.todayISO().slice(0, 4))) errs.porteAno = { text: 'Ano inválido: de 1990 até ' + C.todayISO().slice(0, 4) + '.' };
      if (v.site.trim()) { const r = C.normSite(v.site); if (r.error) errs.site = { text: r.error }; }
      const dg = (v.tel || '').replace(/\D/g, ''); if (dg) { const r = C.validatePhone(v.telPais, dg); if (r.error) errs.tel = { text: r.error }; }
      if (v.linkedin.trim()) { const r = C.normLinkedIn(v.linkedin, 'company'); if (r.error) errs.linkedin = { text: r.error }; }
      if (v.pais === 'Brasil' && v.cep && v.cep.replace(/\D/g, '').length !== 8) errs.cep = { text: 'CEP inválido: são 8 dígitos.' };
      if (F.cepWarn) warns.cep = { text: F.cepWarn };
      const eAtual = F.id ? this.rec(F.id) : null, sc = C.segDaCnae(eAtual); // RN-EMP-006: a CNAE avisa, quem cadastra decide
      if (!v.segmento && eAtual && eAtual.segmentoRevisar) warns.segmento = { text: 'Categoria antiga: veio da migração como ' + eAtual.segmentoRevisar + ', sem segmento novo equivalente.' };
      else if (sc && v.segmento && v.segmento !== sc.seg) warns.segmento = { text: 'A CNAE da empresa indica ' + C.segNomes({ segmento: sc.seg }).segmento + '. O segmento escolhido fica.' };
    }
    return { errs, warns };
  };
  P.val_empresaQuick = function (F, o) { return this.val_empresa(F, o); };
  P.useEmpresa = function (o, eid) { const p = o.F.parent; const e = this.X.emp.get(eid); p.F.v[p.key] = eid; p.F.v[p.qKey] = e.nome; p.F.dirty = true; p.F.touched[p.key] = true; this.removeOv(o); this.toast('Empresa selecionada: ' + e.nome + '.', { tone: 'info' }); };
  P.view_empresa = function (F, V, o) {
    const v = F.v, quick = o.kind === 'empresaQuick', BR = v.pais === 'Brasil', e0 = F.id ? this.rec(F.id) : null;
    const onPais = pais => { if (pais === 'Brasil') { v.idTipo = 'CNPJ'; v.nd = false; } else { if (!v.idTipo || v.idTipo === 'CNPJ') v.idTipo = (D.PAISES.find(x => x.nome === pais) || {}).ident || 'Outro'; } if (!v.tel && C.PHONE_PAISES.includes(pais)) v.telPais = pais; };
    const identF = !v.pais ? [] : BR ? [{ key: 'ident', label: 'CNPJ', w: 'md', mono: true, max: 24, help: 'CNPJ para empresas do Brasil. Pode colar com pontos, barras e traços. Aceita o formato alfanumérico.', placeholder: '00.000.000/0000-00', onBlur: () => { const r = C.validateIdent('CNPJ', v.ident); if (r.value && !r.error) v.ident = C.fmtIdent('CNPJ', r.value); } }]
      : [{ key: 'idTipo', label: 'Tipo de identificação', kind: 'select', w: 'md', options: opts(this.lv('tipoIdent').filter(t => t !== 'CNPJ')) }, !v.nd && { key: 'ident', label: 'Identificação', w: 'md', mono: true, max: 40, help: 'Identificador fiscal do tipo escolhido. Aceita pontuação.', onBlur: () => { const r = C.validateIdent(v.idTipo, v.ident); if (r.value && !r.error) v.ident = C.fmtIdent(v.idTipo, r.value); } }, { key: 'nd', kind: 'check', w: 'full', text: 'Não disponível' }, v.nd && { key: 'ndMotivo', label: 'Motivo', req: true, w: 'lg', placeholder: 'Ex.: Empresa não informou o EIN' }];
    const idSec = [{ key: 'nome', label: 'Nome comercial', req: true, w: 'lg', max: 120, autofocus: !quick, help: 'Nome curto pelo qual a empresa é conhecida. Aparece nas listas e nos títulos.' }, { key: 'razao', label: 'Razão social', req: true, w: 'lg', max: 200, help: 'Nome jurídico registrado. A busca também encontra a empresa por ele.' }, { key: 'pais', label: 'País', req: true, kind: 'select', w: 'md', placeholder: 'Selecionar país', options: opts(D.PAISES.map(p => p.nome)), onSet: onPais, autofocus: quick }, ...identF];
    const segAtual = C.segmentos().find(x => x.id === v.segmento);
    const clsSec = [{ key: 'segmento', label: 'Segmento', kind: 'select', w: 'full', options: opts(C.segmentos().map(x => ({ value: x.id, label: x.nome })), '—'), onSet: () => { v.subsegmento = ''; } }, { key: 'subsegmento', label: 'Subsegmento', kind: 'select', w: 'full', options: opts(segAtual ? segAtual.subs.map(([id, nome]) => ({ value: id, label: nome })) : [], segAtual ? '—' : 'Primeiro o segmento') }, { key: 'relacionamento', label: 'Relacionamento', req: true, kind: 'multiseg', w: 'full', options: opts(this.lv('relacionamento')), help: 'Relação da empresa com a organizadora fora dos eventos. Os patrocínios de cada ano aparecem como selos, calculados pelos eventos.' }, !quick && { key: 'porte', label: 'Porte', kind: 'select', w: 'md', options: opts(this.lv('porte'), '—'), help: 'Faixa de funcionários informada, com o ano da informação. Não é o número de pessoas cadastradas no Canis.' }, !quick && v.porte && { key: 'porteAno', label: 'Ano do porte', req: true, w: 'sm', max: 4, inputMode: 'numeric', mono: true }, { key: 'naoDivulga', label: 'Não divulga dados financeiros', kind: 'switch', w: 'full', help: 'A empresa não publica faturamento nem investimento. Explica a falta de valores na aba Dados financeiros (D-17).' }];
    const cepBlur = () => { const dg = (v.cep || '').replace(/\D/g, ''); F.cepWarn = null; if (BR && dg.length === 8) { v.cep = dg.slice(0, 5) + '-' + dg.slice(5); const c = D.CEPS[dg]; if (c) Object.assign(v, c); else F.cepWarn = 'CEP não encontrado na base de exemplo do protótipo.'; } };
    const sections = quick ? [{ title: '', desc: 'Só os campos obrigatórios. Os demais ficam na empresa.', fields: [...idSec, ...clsSec] }] : [
      { title: 'Identificação', fields: idSec }, { title: 'Classificação', fields: clsSec },
      { title: 'Contato e endereço', fields: [
        { key: 'site', label: 'Site', w: 'full', max: 200, placeholder: 'https://www.empresa.com', onBlur: () => { const r = C.normSite(v.site); if (r.value) { v.site = r.value; if (r.domain && !v.dominios.includes(r.domain)) v.dominios = [...v.dominios, r.domain]; } } },
        { key: 'dominios', label: 'Domínios de e-mail', kind: 'chips', inKey: 'domIn', w: 'full', placeholder: 'Domínio e Enter', help: 'Domínios de e-mail das pessoas da empresa. O domínio do site entra sozinho. Servem para avisar quando o e-mail de uma pessoa é de outro domínio.' },
        { key: 'tel', label: 'Telefone', kind: 'phone', paisKey: 'telPais', w: 'lg' },
        { key: 'linkedin', label: 'LinkedIn', w: 'full', max: 300, placeholder: 'https://www.linkedin.com/company/…', onBlur: () => { const r = C.normLinkedIn(v.linkedin, 'company'); if (r.value) v.linkedin = r.value; } },
        { key: 'cep', label: BR ? 'CEP' : 'Código postal', w: 'sm', max: 12, mono: true, hint: BR ? 'Preenche logradouro, bairro, cidade e UF.' : '', onBlur: cepBlur },
        { key: 'logradouro', label: 'Logradouro', w: 'lg', max: 160 }, { key: 'numero', label: 'Número', w: 'sm', max: 20, hint: 'Aceita S/N e 1200-A.' }, { key: 'complemento', label: 'Complemento', w: 'md', max: 80 },
        { key: 'bairro', label: 'Bairro', w: 'md', max: 80 }, { key: 'cidade', label: 'Cidade', w: 'md', max: 80 },
        BR ? { key: 'uf', label: 'UF', kind: 'select', w: 'xs', options: opts(D.UFS, '—') } : { key: 'uf', label: 'Estado ou província', w: 'md', max: 80 },
      ] },
      { title: 'Descrição', fields: [{ key: 'descricao', label: 'Descrição', kind: 'textarea', w: 'full', max: 2000, rows: 3 }, { key: 'resumo', label: 'Resumo', kind: 'textarea', w: 'full', max: 500, rows: 2, help: 'Contexto curto que precisa estar sempre visível. Fatos com data vão em Notas.' }] },
    ];
    return { title: quick ? 'Criar empresa' : F.mode === 'create' ? 'Nova empresa' : F.only ? 'Editar ' + F.only.toLowerCase() : 'Editar empresa', sub: quick ? 'O que já está na pessoa continua lá.' : F.mode === 'edit' ? e0.nome : '', width: quick ? 560 : 760, sections, primary: quick ? 'Criar e selecionar' : F.mode === 'create' ? 'Salvar empresa' : 'Salvar alterações' };
  };
  P.view_empresaQuick = function (F, V, o) { return this.view_empresa(F, V, o); };
  P.empresaDados = function (v, quick) {
    const BR = v.pais === 'Brasil', tipo = BR ? 'CNPJ' : v.idTipo, nd = !BR && v.nd; const r = nd ? null : C.validateIdent(tipo, v.ident); const site = quick ? null : C.normSite(v.site);
    const d = { nome: v.nome.trim(), pais: v.pais, idTipo: tipo, ident: nd ? '' : (r && r.value ? (tipo === 'CNPJ' || tipo === 'NIT' || tipo === 'RUT' ? C.cleanIdent(r.value) : r.value) : ''), identND: nd ? v.ndMotivo.trim() : null, razao: v.razao.trim(), segmento: v.segmento || null, subsegmento: v.subsegmento || null, relacionamento: v.relacionamento.slice(), moeda: (D.PAISES.find(p => p.nome === v.pais) || {}).moeda || 'USD' };
    if (!quick) Object.assign(d, { naoDivulga: !!v.naoDivulga, porte: v.porte || null, porteAno: v.porte ? +v.porteAno : null, site: site && site.value || '', dominios: v.dominios.slice(), telefone: phoneOf(v.telPais, v.tel), linkedin: v.linkedin.trim() ? C.normLinkedIn(v.linkedin, 'company').value : '', cep: v.cep.trim(), logradouro: v.logradouro.trim(), numero: v.numero.trim(), complemento: v.complemento.trim(), bairro: v.bairro.trim(), cidade: v.cidade.trim(), uf: v.uf.trim(), descricao: v.descricao.trim(), resumo: v.resumo.trim() });
    return d;
  };
  P.save_empresa = function (F, o) {
    const quick = o.kind === 'empresaQuick', d = this.empresaDados(F.v, quick), now = C.nowISO(), u = this.user;
    if (F.mode === 'create') {
      const eid = this.code('EMP');
      this.mutate(() => { this.db.empresas.push({ razao: '', porte: null, porteAno: null, site: '', dominios: [], telefone: null, linkedin: '', cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade: '', uf: '', descricao: '', resumo: '', ...d, id: eid, dominiosAutorizados: [], cnae: '', segmentoRevisar: null, status: 'Ativo', statusMotivo: null, statusAnterior: null, arquivadoEm: null, arquivadoPor: null, origem: 'Manual', siriusId: null, criadoEm: now, criadoPor: u, atualizadoEm: now, atualizadoPor: u, verificadoEm: now, verificadoPor: u }); this.log(eid, 'Registro criado', quick ? 'Cadastro manual pelo painel Criar empresa' : 'Cadastro manual'); });
      if (quick) { const p = F.parent; p.F.v[p.key] = eid; p.F.v[p.qKey] = d.nome; p.F.dirty = true; p.F.touched[p.key] = true; this.removeOv(o); this.toast('Empresa criada e selecionada: ' + d.nome + '.'); return; }
      this.removeOv(o); this.toast('Empresa criada: ' + d.nome + '.', { action: { label: 'Abrir', run: () => this.open(eid) } }); return;
    }
    const e = this.rec(F.id); const LBL = { nome: 'Nome comercial', razao: 'Razão social', pais: 'País', idTipo: 'Tipo de identificação', ident: 'Identificação', identND: 'Identificação não disponível', segmento: 'Segmento', subsegmento: 'Subsegmento', relacionamento: 'Relacionamento', naoDivulga: 'Não divulga dados financeiros', porte: 'Porte', porteAno: 'Ano do porte', site: 'Site', dominios: 'Domínios de e-mail', telefone: 'Telefone', linkedin: 'LinkedIn', cep: 'CEP', logradouro: 'Logradouro', numero: 'Número', complemento: 'Complemento', bairro: 'Bairro', cidade: 'Cidade', uf: 'UF ou estado', descricao: 'Descrição', resumo: 'Resumo', moeda: null };
    const PRINC = ['nome', 'ident', 'identND', 'idTipo', 'segmento', 'subsegmento', 'site', 'telefone', 'cep', 'logradouro', 'numero', 'complemento', 'bairro', 'cidade', 'uf'];
    let any = false, principal = false; const segAntes = e.segmento, revAntes = e.segmentoRevisar;
    this.mutate(() => {
      for (const k of Object.keys(d)) { const a = JSON.stringify(e[k] ?? null), b = JSON.stringify(d[k] ?? null); if (a !== b && LBL[k] !== null) { any = true; if (PRINC.includes(k)) principal = true; const f = x => Array.isArray(x) ? x.join(', ') : k === 'telefone' ? C.fmtPhone(x) : k === 'ident' ? C.fmtIdent(d.idTipo, x) : k === 'segmento' ? C.segNomes({ segmento: x }).segmento : k === 'subsegmento' ? C.segNomes({ segmento: x === e[k] ? segAntes : d.segmento, subsegmento: x }).subsegmento : (x ?? ''); this.log(e.id, 'Editou', '', LBL[k], String(f(e[k])), String(f(d[k]))); } e[k] = d[k]; }
      if (revAntes && e.segmento) { e.segmentoRevisar = null; any = true; this.log(e.id, 'Revisou o segmento', 'Categoria antiga ' + revAntes + ' trocada por ' + C.segTexto(e)); }
      if (any) this.touch(e, principal);
    });
    this.removeOv(o); this.toast(any ? 'Alterações salvas.' : 'Nenhuma alteração para salvar.', { tone: any ? 'success' : 'info' });
  };
  P.save_empresaQuick = function (F, o) { return this.save_empresa(F, o); };
}
