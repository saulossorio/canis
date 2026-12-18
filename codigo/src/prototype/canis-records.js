// Canis — detalhes (pessoa, empresa), páginas, camadas e o modelo de tela completo
export function install(App, K) {
  const { D, C, st, MOD_OF, ROLES, RANK } = K; const P = App.prototype; const { parts, T, M, DT, NUM } = K.cell;
  const LIST_MODS = ['pessoas', 'empresas', 'financeiro', 'revisao', 'arquivo', 'historico', 'edicoes', 'series', 'premios', 'comunidades', 'solucoes'];
  P.B = function (label, variant, size, onClick, icon, extra = {}) { return { label: label || '', icon: icon ? this.Is[icon] : null, style: st.btn(variant, size, extra.disabled || extra.loading ? { ...(extra.style || {}), ...st.disabled } : extra.style), onClick: onClick || (() => { }), disabled: extra.disabled || extra.loading ? true : undefined, loading: !!extra.loading, title: extra.title || label || '' }; };
  const initials = s => (s || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  P.ui_ = function () { if (!this.ux) this.ux = { open: new Set(), draft: {}, edit: null, editVal: '', hist: {}, fsort: {} }; return this.ux; };

  // ---------- blocos ----------
  // Verificação por área (D-59 item 35): data da área, ícone de verificar e, quando houver, ícone de editar
  P.vf = function (code, area, label, onEdit) {
    const r = this.rec(code), x = this.verifOf(r, area), ok = this.can.edit && r.status !== 'Arquivado';
    const old = !x || C.daysBetween(x.em, C.todayISO()) >= 730;
    const recent = !!x && C.daysBetween(x.em, C.todayISO()) <= 30, J = this._justVerified, just = !!J && J.code === code && (J.area === area || J.area === null) && Date.now() - J.t < 900;
    return { text: x ? 'Verificado em ' + C.fmtDate(x.em) : 'Nunca verificado', textStyle: { color: recent ? 'var(--brand-fg)' : old ? 'var(--warn-fg)' : 'var(--muted-foreground)', ...(just ? { animation: 'canis-fade var(--dur-slow) var(--ease)' } : {}) },
      btns: ok ? [this.B('', 'ghost', 'iconSm', () => this.verificar(code, area), 'circleCheck', { title: recent ? label + ': verificado em ' + C.fmtDate(x.em) + '. Verificar de novo' : 'Verificar ' + label, style: this.vfStyle(recent, just) }), onEdit && this.B('', 'ghost', 'iconSm', onEdit, 'pencil', { title: 'Editar ' + label })].filter(Boolean) : [] };
  };
  // Verificado há até 30 dias: ícone verde; logo depois do clique, um pulso (D-59 item 36)
  P.vfStyle = function (recent, just) { return recent ? { color: 'var(--brand-fg)', background: 'var(--brand-bg)', boxShadow: 'inset 0 0 0 1px var(--brand-bd)', ...(just ? { animation: 'canis-verified 600ms var(--ease-spring)' } : {}) } : {}; };
  P.vfAll = function (code) { const r = this.rec(code), areas = this.areasOf(code); const all = areas.every(([k]) => { const x = this.verifOf(r, k); return x && C.daysBetween(x.em, C.todayISO()) <= 30; }); const J = this._justVerified, just = !!J && J.code === code && J.area === null && Date.now() - J.t < 900; return { all, style: this.vfStyle(all, just), title: all ? 'Todas as áreas verificadas nos últimos 30 dias. Verificar de novo' : 'Verificar todas as áreas' }; };
  // Última atualização: a mais recente entre editar e verificar qualquer área (D-59 item 38)
  P.ultimaAtu = function (code) { const r = this.rec(code); let m = r.atualizadoEm || ''; for (const [k] of this.areasOf(code)) { const x = this.verifOf(r, k); if (x && x.em > m) m = x.em; } return { label: 'Última atualização em', value: m ? C.fmtDateTime(m) : '—', help: 'Data mais recente em que alguém editou ou verificou este registro. ' + this.vfHelp(code) }; };
  P.vfHelp = function (code) { const r = this.rec(code); return 'Data da área verificada há mais tempo. ' + this.areasOf(code).map(([k, l]) => { const x = this.verifOf(r, k); return l + ': ' + (x ? C.fmtDate(x.em) : 'nunca'); }).join(' · ') + '.'; };
  P.kv = function (title, rows, extra = {}) { return { isKV: true, title: title || '', hasTitle: !!title, rows: rows.filter(Boolean), ...extra }; };
  P.kr = function (label, value, o = {}) {
    const empty = value == null || value === '';
    return { label, help: o.help ? { onEnter: e => this.tip(e, o.help), onLeave: () => this.untip(), aria: 'Ajuda sobre ' + label } : null, text: empty ? '—' : String(value), isLink: !!o.onClick && !empty, isText: !o.onClick || empty, onClick: o.onClick || null, sub: o.sub || '', hasSub: !!o.sub, badges: o.badges || [], textStyle: { color: empty ? 'var(--muted-foreground)' : o.tone ? st.tone(o.tone)[0] : 'var(--foreground)', whiteSpace: o.pre ? 'pre-wrap' : 'normal', fontFamily: o.mono ? 'var(--mono)' : 'inherit', fontSize: o.mono ? '.8125rem' : '.875rem', fontVariantNumeric: 'tabular-nums', overflowWrap: 'anywhere' } };
  };
  P.tbl = function (title, cols, rows, o = {}) {
    return { isTable: true, disclosure: o.disclosure || null, title: title || '', hasTitle: !!title, sub: o.sub || '', hasSub: !!o.sub, subStyle: o.subStyle || null, actions: (o.actions || []).filter(Boolean), cols: cols.map(c => ({ label: c.label || '', help: c.help ? { onEnter: e => this.tip(e, c.help), onLeave: () => this.untip(), aria: 'Ajuda sobre ' + c.label } : null, sortIcon: c.sortIcon || null, onSort: c.onSort || null, sortable: !!c.onSort, notSortable: !c.onSort, ariaSort: c.ariaSort || 'none', style: { textAlign: c.num ? 'right' : 'left', padding: '0 12px', height: '34px', fontSize: '.75rem', fontWeight: 600, color: 'var(--muted-foreground)', borderBottom: '1px solid var(--border)', background: 'var(--table-head)', whiteSpace: 'nowrap', width: c.w ? c.w + 'px' : 'auto' } })),
      rows: rows.map(r => ({ cells: r.cells.map((c, i) => ({ ...c, num: cols[i] && cols[i].num ? 'true' : undefined, tdStyle: { padding: '9px 12px', borderBottom: '1px solid var(--border-soft)', verticalAlign: 'top', textAlign: cols[i] && cols[i].num ? 'right' : 'left', ...(r.muted ? { opacity: 0.75 } : {}) } })), trStyle: { cursor: r.onClick ? 'pointer' : 'default', background: r.bg || 'transparent' }, onClick: r.onClick || null })),
      empty: !rows.length && o.empty ? { text: o.empty, action: o.emptyAction || null } : null, showTable: rows.length > 0 && !o.collapsed, toggle: o.toggle || null, chart: o.chart || null, hasChart: !!o.chart, wrapStyle: { display: 'grid', gridTemplateColumns: o.chart ? 'minmax(0, 1fr) 260px' : 'minmax(0, 1fr)', gap: '16px', alignItems: 'start' } };
  };
  // Problemas no alto do registro, cada um com a ação que o resolve (como na gaveta do Laika, D-59). Os que já têm aviso no alto (banners) ficam de fora.
  P.probBlock = function (code, skip = []) {
    const h = this.X.h.get(code); const list = h ? h.problems.filter(pr => !skip.includes(pr.key)) : []; if (!list.length) return null;
    const ICON = { critico: 'circleAlert', atencao: 'triangleAlert', info: 'info' };
    return { isProbs: true, title: 'Problemas (' + list.length + ')', items: list.map(pr => ({ label: pr.label, detail: pr.detail, hasDetail: !!pr.detail, level: C.LEVELS[pr.level].label, icon: this.Is[ICON[pr.level]], color: st.tone(pr.level)[0], actions: pr.actions.map(a => this.probAction(a, code, pr)).filter(Boolean) })) };
  };
  P.emptyBlock = function (text, actions) { return { isEmpty: true, text, actions: (actions || []).filter(Boolean) }; };
  P.notesBlock = function (code, canWrite) {
    const U = this.ui_(), can = this.can, Is = this.Is; const draft = U.draft[code] || '';
    const notes = this.db.notas.filter(n => n.alvo === code).sort((a, b) => b.em.localeCompare(a.em));
    const mins = iso => { const [d, t] = iso.split('T'); const now = new Date(); const [y, m, dd] = d.split('-').map(Number); const [h, mi] = (t || '00:00').split(':').map(Number); return (new Date(y, m - 1, dd, now.getHours(), now.getMinutes()) - new Date(y, m - 1, dd, h, mi)) / 60000 + C.daysBetween(d, C.todayISO()) * 1440; };
    return { isNotes: true, canWrite: canWrite && can.edit, value: draft, counter: C.fmtInt(draft.length) + '/5.000', id: 'nota-' + code,
      onChange: e => { U.draft[code] = e.target.value.slice(0, 5000); this.render(); },
      postBtn: this.B('Adicionar nota', 'primary', 'sm', () => { const t = (U.draft[code] || '').trim(); if (!t) return; this.mutate(() => { this.db.notas.push({ id: this.nid('N'), alvo: code, texto: U.draft[code].replace(/\s+$/, ''), autor: this.user, em: C.nowISO() }); this.log(code, 'Nota adicionada', ''); }); U.draft[code] = ''; this.toast('Nota adicionada.'); }, 'plus', { disabled: !draft.trim() }),
      items: notes.map(n => { const editing = U.edit === n.id, mine = n.autor === this.user && can.edit && mins(n.em) <= 15; return { author: n.autor, initials: initials(n.autor), when: C.fmtDateTime(n.em) + (n.editadoEm ? ' · editada' : ''), text: n.texto, editing, notEditing: !editing, editVal: U.editVal, onEditVal: e => { U.editVal = e.target.value.slice(0, 5000); this.render(); },
        actions: [mine && !editing && this.B('Editar', 'ghost', 'xs', () => { U.edit = n.id; U.editVal = n.texto; this.render(); }, 'pencil', { title: 'Editar nota (até 15 minutos depois de criada)' }), can.notesDelete && !editing && this.B('Excluir', 'ghost', 'xs', () => { const undo = this.mutate(() => { this.db.notas = this.db.notas.filter(x => x.id !== n.id); this.log(code, 'Nota excluída', ''); }); this.toast('Nota excluída.', { undo }); }, 'trash', { style: { color: 'var(--crit-fg)' } })].filter(Boolean),
        editActions: [this.B('Salvar', 'primary', 'xs', () => { const t = U.editVal.trim(); if (!t) return; this.mutate(() => { n.texto = U.editVal; n.editadoEm = C.nowISO(); this.log(code, 'Nota editada', ''); }); U.edit = null; this.render(); }), this.B('Cancelar', 'outline', 'xs', () => { U.edit = null; this.render(); })] }; }),
      empty: !notes.length };
  };
  P.historyBlock = function (code) {
    const U = this.ui_(), f = U.hist[code] || ''; const all = this.db.historico.filter(h => h.alvo === code).sort((a, b) => b.em.localeCompare(a.em));
    const types = [...new Set(all.map(h => h.acao))].sort(); const list = f ? all.filter(h => h.acao === f) : all; const groups = [];
    for (const h of list) { const day = C.fmtDate(h.em); let g = groups[groups.length - 1]; if (!g || g.day !== day) groups.push(g = { day, items: [] }); g.items.push({ time: h.em.length > 10 ? h.em.slice(11, 16) : '', user: h.usuario, action: h.acao, detail: h.detalhe || '', hasDetail: !!h.detalhe, change: h.campo ? h.campo + ': ' + (h.de || 'vazio') + ' → ' + (h.para || 'vazio') : '', hasChange: !!h.campo }); }
    return { isHistory: true, value: f, options: [{ value: '', label: 'Todas as ações (' + all.length + ')' }, ...types.map(t => ({ value: t, label: t }))], onChange: e => { U.hist[code] = e.target.value; this.render(); }, groups, empty: !groups.length };
  };
  P.chart = function (rows, moeda, label) {
    const s = rows.slice().sort((a, b) => a.ano - b.ano); const vals = s.map(r => r.valor); const mn = Math.min(...vals), mx = Math.max(...vals); const W = 240, Hh = 96, pad = 12;
    const pts = s.map((r, i) => ({ x: pad + (s.length === 1 ? (W - 2 * pad) / 2 : i * (W - 2 * pad) / (s.length - 1)), y: pad + (mx === mn ? (Hh - 2 * pad) / 2 : (1 - (r.valor - mn) / (mx - mn)) * (Hh - 2 * pad)) }));
    const short = v => { const a = Math.abs(v); return a >= 1e12 ? C.fmtNum(v / 1e12, 1) + ' tri' : a >= 1e9 ? C.fmtNum(v / 1e9, 1) + ' bi' : a >= 1e6 ? C.fmtNum(v / 1e6, 1) + ' mi' : C.fmtNum(v, 0); };
    return { points: pts.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' '), dots: pts.map(p => ({ cx: p.x.toFixed(1), cy: p.y.toFixed(1) })), years: s.map(r => ({ t: String(r.ano) })), aria: 'Evolução de ' + label + ': ' + s.map(r => r.ano + ' ' + moeda + ' ' + short(r.valor)).join('; '), first: moeda + ' ' + short(s[0].valor), last: moeda + ' ' + short(s[s.length - 1].valor), title: 'Evolução · ' + s[0].ano + '–' + s[s.length - 1].ano };
  };

  // ---------- Pessoa: detalhe (6.3) ----------
  P.recPessoa = function (p, tab, ctx) {
    const X = this.X, db = this.db, can = this.can, Is = this.Is; const v = X.vinc.get(p.id), e = v && X.emp.get(v.empresaId); const arch = p.status === 'Arquivado', ed = can.edit && !arch; const nome = this.pname(p);
    const vincs = db.vinculos.filter(x => x.pessoaId === p.id); const ended = vincs.filter(x => x.fim).sort((a, b) => b.fim.localeCompare(a.fim));
    const parts_ = db.participacoes.filter(x => x.pessoaId === p.id).map(x => ({ ...x, ed: db.edicoes.find(y => y.id === x.edicaoId) })).filter(x => x.ed).sort((a, b) => b.ed.inicio.localeCompare(a.ed.inicio));
    const mems = db.membros.filter(m => m.pessoaId === p.id).sort((a, b) => (a.ate ? 1 : 0) - (b.ate ? 1 : 0) || b.desde.localeCompare(a.desde));
    const nNotes = db.notas.filter(n => n.alvo === p.id).length;
    const tabs = [['dados', 'Dados'], ['vinculos', 'Vínculos', vincs.length], ['eventos', 'Eventos', parts_.length], ['comunidades', 'Comunidades', mems.filter(m => !m.ate).length], ['notas', 'Notas', nNotes], can.history && ['historico', 'Histórico']].filter(Boolean);
    const cur = tabs.some(t => t[0] === tab) ? tab : 'dados';
    const banners = [];
    if (arch && p.mescladoEm) banners.push(this.bn('atencao', 'Registro mesclado em ' + this.title(p.mescladoEm) + ' em ' + C.fmtDateTime(p.arquivadoEm) + ' por ' + p.arquivadoPor + '.', 'Os vínculos, eventos, notas e o histórico passaram para o registro principal. Restaurar não desfaz a mescla.', [{ label: 'Abrir ' + this.title(p.mescladoEm), icon: 'eye', onClick: () => this.open(p.mescladoEm) }, can.restore && { label: 'Restaurar', icon: 'restore', onClick: () => this.restaurar(p.id) }]));
    else if (arch) banners.push(this.bn('atencao', 'Registro arquivado em ' + C.fmtDateTime(p.arquivadoEm) + ' por ' + p.arquivadoPor + '.', 'Motivo: ' + p.statusMotivo + '. Arquivados não aparecem em buscas e listas.', [can.restore && { label: 'Restaurar', icon: 'restore', onClick: () => this.restaurar(p.id) }]));
    if (p.status === 'Inativo') banners.push(this.bn('neutral', 'Pessoa inativa.', 'Motivo: ' + p.statusMotivo + '.', [ed && { label: 'Reativar', icon: 'reativar', onClick: () => this.setStatus([p.id], 'Ativo') }]));
    if (p.naoContatar) banners.push(this.bn('critico', 'Não contatar desde ' + C.fmtDate(p.naoContatar.data) + '.', 'Origem: ' + p.naoContatar.origem + '. Motivo: ' + p.naoContatar.motivo + '. Fica fora de exportações e ações em lote.'));
    if (e && (e.status === 'Arquivado' || e.status === 'Inativo')) banners.push(this.bn('atencao', 'A empresa do vínculo, ' + e.nome + ', está ' + (e.status === 'Arquivado' ? 'arquivada.' : 'inativa.'), 'O vínculo foi mantido. Atualize se a pessoa mudou de empresa.', [ed && { label: 'Trocar de empresa', icon: 'swap', onClick: () => this.dialog('trocar', { pid: p.id }) }, ed && { label: 'Desvincular', icon: 'unlink', onClick: () => this.dialog('desvincular', { pid: p.id }) }]));
    if (p.afiliacao === 'pendente') banners.push(this.bn('critico', 'O vínculo de ' + nome + ' precisa de revisão.', '', [ed && { label: 'Vincular empresa', icon: 'link', onClick: () => this.dialog('vincular', { pid: p.id }) }, ed && { label: 'Marcar Sem empresa', icon: 'circleSlash', onClick: () => this.marcarSem(p.id) }]));
    const line = e ? [{ text: (v.cargo || '') + ' · ', isLink: false }, { text: e.nome, isLink: true, onClick: () => this.open(e.id) }] : [{ text: p.afiliacao === 'sem' ? 'Sem empresa' : 'Vínculo pendente', isLink: false }];
    const hd = { title: nome, avatar: initials(nome), code: p.id, badges: [this.statusBadge(p, p.genero === 'Feminino')].filter(Boolean), health: this.healthVM(p.id, { big: true }), line,
      meta: [this.ultimaAtu(p.id)],
      actions: [ed && this.B(this.vfAll(p.id).all ? 'Verificado' : 'Verificar', 'outline', 'sm', () => this.verificar(p.id, null), 'circleCheck', { title: this.vfAll(p.id).title, style: this.vfAll(p.id).style })], more: { label: ed ? 'Mais ações' : 'Mais', onClick: ev => this.menu(ev, this.moreItems(p.id, false), 240, true) } };
    let blocks = [];
    const tel = e && e.telefone;
    if (cur === 'dados') blocks = [
      this.probBlock(p.id, ['pendente', 'empStatus', 'naoContatar']),
      this.kv('Identificação', [this.kr('Nome', p.nome), this.kr('Sobrenome', p.sobrenome), this.kr('Gênero', p.genero), this.kr('Saudação', p.saudacao, { help: 'Calculada pelo gênero.' }), this.kr('Idioma', p.idioma), this.kr('Alcance', p.alcance)], { vf: this.vf(p.id, 'identificacao', 'Identificação', ed ? () => this.editPessoa(p.id, 'Identificação') : null) }),
      this.kv('Contato', [this.kr('E-mail', p.email, { badges: p.emailPessoal ? [this.badge('E-mail pessoal autorizado', 'info', 'info')] : [] }), this.kr('Telefone comercial', C.fmtPhone(p.telefone)), this.kr('Celular', C.fmtPhone(p.celular)), this.kr('LinkedIn', p.linkedin ? p.linkedin.replace('https://www.', '') : '', { onClick: p.linkedin ? () => window.open(p.linkedin, '_blank', 'noopener') : null })], { ...(p.emailsAnteriores.length ? { toggle: this.toggleVM('ea-' + p.id, 'E-mails anteriores (' + p.emailsAnteriores.length + ')'), more: this.ui_().open.has('ea-' + p.id) ? p.emailsAnteriores.map(x => this.kr('Anterior', x.email, { sub: 'Até ' + C.fmtDate(x.ate) })) : [] } : {}), vf: this.vf(p.id, 'contato', 'Contato', ed ? () => this.editPessoa(p.id, 'Contato') : null) }),
      this.kv('Afiliação', [...((p.relacionamento || []).length ? [this.kr('Relacionamento', p.relacionamento.join(', '))] : []), this.kr('Afiliação', p.afiliacao === 'empresa' ? 'Empresa' : p.afiliacao === 'sem' ? 'Sem empresa' : 'Pendente', { help: 'Empresa: a pessoa trabalha em uma empresa cadastrada. Sem empresa: não trabalha em nenhuma, como uma consultora independente.', tone: p.afiliacao === 'pendente' ? 'atencao' : null }), e && this.kr('Empresa', e.nome, { onClick: () => this.open(e.id) }), e && this.kr('Cargo', v.cargo, { help: 'O cargo como a pessoa o descreve.' }), e && this.kr('Tipo de cargo', v.tipo, { help: 'Função padronizada, usada em filtros e listas.' }), e && this.kr('Nível', D.NIVEL_LABEL[v.nivel], { help: 'Hierarquia: 1 C-level, 2 Diretoria, 3 Gerência.' }), e && this.kr('Início do vínculo', C.fmtDate(v.inicio)), e && this.kr('Telefone da empresa', C.fmtPhone(tel), { sub: tel ? 'Lido da empresa, só para leitura.' : '' })], { vf: this.vf(p.id, 'afiliacao', 'Afiliação', ed ? () => this.editPessoa(p.id, 'Afiliação') : null) }),
      this.kv('Privacidade', [this.kr('Não contatar', p.naoContatar ? 'Sim, desde ' + C.fmtDate(p.naoContatar.data) : 'Não', { help: 'Pedido da pessoa para não ser contatada. Ela fica fora de exportações e ações em lote.', sub: p.naoContatar ? 'Origem: ' + p.naoContatar.origem + '. Motivo: ' + p.naoContatar.motivo : '' }), p.emailPessoal && this.kr('E-mail pessoal autorizado', 'Por ' + p.emailPessoal.por + ' em ' + C.fmtDate(p.emailPessoal.em), { sub: 'Justificativa: ' + p.emailPessoal.justificativa })]),
      this.kv('Resumo', [this.kr('Resumo', p.resumo, { pre: true, help: 'Contexto curto que precisa estar sempre visível. Fatos com data vão em Notas.' })], { vf: this.vf(p.id, 'resumo', 'Resumo', ed ? () => this.editPessoa(p.id, 'Resumo') : null) }),
      this.kv('Registro', [this.kr('Criado em', C.fmtDateTime(p.criadoEm), { sub: 'Por ' + p.criadoPor }), this.kr('Origem', p.origem, { sub: p.siriusId ? 'ID Sirius ' + p.siriusId : '' }), this.kr('Atualizado em', C.fmtDateTime(p.atualizadoEm), { sub: 'Por ' + p.atualizadoPor, help: 'Última alteração de qualquer tipo.' }), this.kr('Verificado em', p.verificadoEm ? C.fmtDateTime(p.verificadoEm) : 'Nunca verificado', { sub: p.verificadoPor ? 'Por ' + p.verificadoPor : '', help: 'Última vez que alguém confirmou os dados principais (Confirmar dados).' })]),
    ];
    if (cur === 'vinculos') {
      const vfV = this.vf(p.id, 'vinculos', 'Vínculos');
      const vrow = (x, atual) => { const ee = X.emp.get(x.empresaId); return { cells: [{ isLink: true, parts: parts(ee ? ee.nome : '—'), onClick: ev => { ev.stopPropagation(); this.open(x.empresaId); }, badges: atual ? [this.badge('Atual', 'success', 'check')] : [] }, T(x.cargo), T(x.tipo), T(D.NIVEL_LABEL[x.nivel] || ''), DT(x.inicio, '—'), atual ? M('—') : DT(x.fim), { actions: ed ? [{ label: '', icon: Is.pencil, style: st.btn('ghost', 'iconSm'), title: 'Editar vínculo', onClick: () => this.dialog('vinculoEdit', { vid: x.id }) }] : [] }] }; };
      const cols = [{ label: 'Empresa' }, { label: 'Cargo' }, { label: 'Tipo' }, { label: 'Nível' }, { label: 'Início' }, { label: 'Fim' }, { label: '', w: 48 }];
      if (v) blocks.push(this.tbl('Vínculo atual', cols, [vrow(v, true)], { sub: vfV.text, subStyle: vfV.textStyle, actions: [ed && this.B('Trocar de empresa', 'outline', 'sm', () => this.dialog('trocar', { pid: p.id }), 'swap'), ed && this.B('Desvincular', 'outline', 'sm', () => this.dialog('desvincular', { pid: p.id }), 'unlink'), ...vfV.btns] }));
      else if (p.afiliacao === 'sem') blocks.push(this.emptyBlock(nome + ' está marcad' + (p.genero === 'Feminino' ? 'a' : 'o') + ' como Sem empresa.', [ed && this.B('Vincular empresa', 'outline', 'sm', () => this.dialog('vincular', { pid: p.id }), 'link'), ...vfV.btns]));
      else blocks.push(this.emptyBlock('O vínculo de ' + nome + ' precisa de revisão.', [ed && this.B('Vincular empresa', 'primary', 'sm', () => this.dialog('vincular', { pid: p.id }), 'link'), ed && this.B('Marcar Sem empresa', 'outline', 'sm', () => this.marcarSem(p.id), 'circleSlash')]));
      blocks.push(this.tbl('Vínculos encerrados', cols, ended.map(x => vrow(x, false)), { empty: 'Nenhum vínculo encerrado.' }));
    }
    if (cur === 'eventos') {
      const pt = x => { const ee = x.empresaNaData && X.emp.get(x.empresaNaData); const sp = x.papel === 'Executivo patrocinador' && x.empresaNaData && !db.empresasEvento.some(y => y.edicaoId === x.edicaoId && y.empresaId === x.empresaNaData && y.papel === 'Patrocinadora'); return { cells: [{ isLink: true, parts: parts(x.ed.nome), onClick: ev => { ev.stopPropagation(); this.open(x.edicaoId); } }, DT(x.ed.inicio), T(x.papel), { badges: [this.badge(x.presenca, { Presente: 'success', Ausente: 'atencao', Cancelado: 'neutral' }[x.presenca] || 'info')] }, { ...T(ee ? ee.nome : '—'), sub: x.cargoNaData || '', warn: sp ? (ee.nome + ' não é patrocinadora desta edição.') : '' }] }; };
      const editCell = (title, onClick) => ({ actions: ed ? [{ label: '', icon: Is.pencil, style: st.btn('ghost', 'iconSm'), title, onClick: ev => { ev.stopPropagation(); onClick(); } }] : [] });
      blocks.push(this.tbl('Participações', [{ label: 'Edição' }, { label: 'Data' }, { label: 'Papel' }, { label: 'Presença' }, { label: 'Empresa e cargo na data', help: 'Gravados quando a participação foi registrada. Não mudam se a pessoa trocar de empresa depois.' }, { label: '', w: 48 }], parts_.map(x => { const r = pt(x); r.cells.push(editCell('Editar participação em ' + x.ed.nome, () => this.dialog('participacaoEdit', { id: x.id }))); return r; }), { sub: 'Da mais recente para a mais antiga.', empty: 'Nenhuma participação em eventos.', actions: [ed && this.B('Adicionar a uma edição', 'outline', 'sm', () => this.dialog('edicaoAdd', { pid: p.id }), 'plus')] }));
      const prs = db.premios.filter(pr => pr.premiados.some(x => x.id === p.id)).sort((a, b) => b.ano - a.ano);
      blocks.push(this.tbl('Prêmios', [{ label: 'Prêmio' }, { label: 'Categoria' }, { label: 'Ano', num: true }, { label: 'Edição' }], prs.map(pr => ({ cells: [T(pr.nome, null, { fontWeight: 500 }), T(pr.categoria), T(String(pr.ano)), T((db.edicoes.find(x => x.id === pr.edicaoId) || {}).nome || '')] })), { empty: 'Nenhum prêmio.' }));
    }
    if (cur === 'comunidades') blocks.push(this.tbl('Comunidades', [{ label: 'Comunidade' }, { label: 'Papel' }, { label: 'Desde' }, { label: 'Até' }, { label: '', w: 48 }], mems.map(m => { const r = (m => { const c = db.comunidades.find(x => x.id === m.comunidadeId) || {}; return { muted: !!m.ate, cells: [{ isLink: true, parts: parts(c.nome), onClick: ev => { ev.stopPropagation(); this.open(c.id); } }, T(m.papel), DT(m.desde), m.ate ? DT(m.ate) : { badges: [this.badge('Atual', 'success', 'check')] }] }; })(m); r.cells.push({ actions: ed ? [{ label: '', icon: Is.pencil, style: st.btn('ghost', 'iconSm'), title: 'Editar participação na comunidade', onClick: ev => { ev.stopPropagation(); this.dialog('membroEdit', { id: m.id }); } }] : [] }); return r; }), { sub: 'Atuais primeiro.', empty: 'Não participa de comunidades.', actions: [ed && this.B('Adicionar a uma comunidade', 'outline', 'sm', () => this.dialog('comunidadeAdd', { pid: p.id }), 'plus')] }));
    if (cur === 'notas') blocks.push(this.notesBlock(p.id, !arch));
    if (cur === 'historico') blocks.push(this.historyBlock(p.id));
    return { hd, banners, tabs: this.tabsVM(tabs, cur, ctx), blocks };
  };
  P.toggleVM = function (key, label) { const U = this.ui_(), open = U.open.has(key); return { label, open: open ? 'true' : 'false', icon: open ? this.Is.chevronDown : this.Is.chevronRight, onClick: () => { if (open) U.open.delete(key); else U.open.add(key); this.render(); } }; };
  P.tabsVM = function (tabs, cur, ctx) { return tabs.map(([k, l, n]) => ({ label: l, count: n != null ? String(n) : '', hasCount: n != null, selected: k === cur ? 'true' : 'false', onClick: () => ctx.setTab(k), style: { display: 'inline-flex', alignItems: 'center', gap: '6px', height: '38px', padding: '0 2px', margin: '0 10px 0 0', border: 0, borderBottom: '2px solid ' + (k === cur ? 'var(--primary)' : 'transparent'), background: 'transparent', cursor: 'pointer', fontFamily: 'inherit', fontSize: '.875rem', fontWeight: k === cur ? 600 : 500, color: k === cur ? 'var(--foreground)' : 'var(--muted-foreground)', whiteSpace: 'nowrap' }, countStyle: { fontSize: '.6875rem', fontWeight: 600, padding: '1px 6px', borderRadius: '999px', background: 'var(--muted)', color: 'var(--muted-foreground)', fontVariantNumeric: 'tabular-nums' } })); };

  // ---------- Empresa: detalhe (6.8) ----------
  P.recEmpresa = function (e, tab, ctx) {
    const X = this.X, db = this.db, can = this.can, Is = this.Is; const arch = e.status === 'Arquivado', ed = can.edit && !arch; const cont = X.cont.get(e.id) || 0;
    const atuais = [...X.vinc.values()].filter(v => v.empresaId === e.id && X.pes.get(v.pessoaId) && X.pes.get(v.pessoaId).status !== 'Arquivado');
    const ex = db.vinculos.filter(v => v.empresaId === e.id && v.fim && X.pes.get(v.pessoaId)).sort((a, b) => b.fim.localeCompare(a.fim));
    const fins = db.financeiro.filter(f => f.empresaId === e.id); const sols = db.solucoes.filter(s => s.empresaId === e.id && s.status === 'Ativo');
    const tabs = [['dados', 'Dados'], ['pessoas', 'Pessoas', atuais.length], ['financeiro', 'Dados financeiros', fins.length], ['solucoes', 'Soluções', sols.length], ['eventos', 'Eventos'], ['notas', 'Notas', db.notas.filter(n => n.alvo === e.id).length], can.history && ['historico', 'Histórico']].filter(Boolean);
    const cur = tabs.some(t => t[0] === tab) ? tab : 'dados';
    const banners = [];
    if (arch && e.mescladoEm) banners.push(this.bn('atencao', 'Empresa mesclada em ' + this.title(e.mescladoEm) + ' em ' + C.fmtDateTime(e.arquivadoEm) + ' por ' + e.arquivadoPor + '.', 'Os vínculos, eventos, notas e o histórico passaram para o registro principal. Restaurar não desfaz a mescla.', [{ label: 'Abrir ' + this.title(e.mescladoEm), icon: 'eye', onClick: () => this.open(e.mescladoEm) }, can.restore && { label: 'Restaurar', icon: 'restore', onClick: () => this.restaurar(e.id) }]));
    else if (arch) banners.push(this.bn('atencao', 'Empresa arquivada em ' + C.fmtDateTime(e.arquivadoEm) + ' por ' + e.arquivadoPor + '.', 'Motivo: ' + e.statusMotivo + '. As pessoas vinculadas mantêm o vínculo e mostram o aviso Empresa arquivada.', [can.restore && { label: 'Restaurar', icon: 'restore', onClick: () => this.restaurar(e.id) }]));
    if (e.status === 'Inativo') banners.push(this.bn('neutral', 'Empresa inativa.', 'Motivo: ' + e.statusMotivo + '.', [ed && { label: 'Reativar', icon: 'reativar', onClick: () => this.setStatus([e.id], 'Ativo') }]));
    const hd = { title: e.nome, sub: e.razao || '', avatar: initials(e.nome), square: true, code: e.id, badges: [this.statusBadge(e, true), ...this.relBadges(e.relacionamento), ...this.selos(e.id)].filter(Boolean), health: this.healthVM(e.id, { big: true }),
      line: [{ text: [e.pais, C.identLabel(e)].filter(Boolean).join(' · '), isLink: false }],
      meta: [this.ultimaAtu(e.id), { label: 'Porte', value: e.porte ? e.porte + ' · ' + e.porteAno : '—', help: 'Faixa de funcionários informada, com o ano da informação. Não é o número de pessoas cadastradas no Canis.' }, { label: 'Contatos no Canis', value: cont === 1 ? '1 pessoa' : cont + ' pessoas', help: 'Pessoas com vínculo atual nesta empresa. Calculado.' }],
      actions: [ed && this.B(this.vfAll(e.id).all ? 'Verificado' : 'Verificar', 'outline', 'sm', () => this.verificar(e.id, null), 'circleCheck', { title: this.vfAll(e.id).title, style: this.vfAll(e.id).style })], more: { label: ed ? 'Mais ações' : 'Mais', onClick: ev => this.menu(ev, this.moreItems(e.id, false), 260, true) } };
    let blocks = [];
    const BR = e.pais === 'Brasil';
    if (cur === 'dados') blocks = [
      this.probBlock(e.id),
      this.kv('Identificação', [this.kr('Nome comercial', e.nome, { help: 'Nome curto pelo qual a empresa é conhecida. Aparece nas listas e nos títulos.' }), this.kr('Razão social', e.razao, { help: 'Nome jurídico registrado. A busca também encontra a empresa por ele.' }), this.kr('País', e.pais), e.identND ? this.kr('Identificação', 'Não disponível', { sub: 'Motivo: ' + e.identND, tone: 'atencao' }) : this.kr(BR ? 'CNPJ' : 'Identificação', C.identLabel(e), { mono: true, help: 'CNPJ para empresas do Brasil. Para outros países, o tipo de identificador fiscal.', tone: C.identInvalid(e) ? 'critico' : null, sub: C.identInvalid(e) ? 'Inválida: veio assim da migração.' : '' })], { vf: this.vf(e.id, 'identificacao', 'Identificação', ed ? () => this.editEmpresa(e.id, 'Identificação') : null) }),
      this.kv('Classificação', [this.kr('Segmento', C.segNomes(e).segmento, { sub: e.segmentoRevisar && !e.segmento ? 'Categoria antiga: ' + e.segmentoRevisar + ', sem segmento novo equivalente.' : '', tone: e.segmentoRevisar && !e.segmento ? 'atencao' : null }), this.kr('Subsegmento', C.segNomes(e).subsegmento), this.kr('Relacionamento', (e.relacionamento || []).join(', '), { help: 'Relação da empresa com a organizadora fora dos eventos. Os patrocínios de cada ano aparecem como selos, calculados pelos eventos.' }), this.kr('Porte', e.porte ? e.porte + ' (' + e.porteAno + ')' : '', { help: 'Faixa de funcionários informada, com o ano da informação. Não é o número de pessoas cadastradas no Canis.' }), ...(e.naoDivulga ? [this.kr('Dados financeiros', 'Não divulga')] : [])], { vf: this.vf(e.id, 'classificacao', 'Classificação', ed ? () => this.editEmpresa(e.id, 'Classificação') : null) }),
      this.kv('Contato e endereço', [this.kr('Site', (e.site || '').replace(/^https?:\/\//, ''), { onClick: e.site ? () => window.open(e.site, '_blank', 'noopener') : null }), this.kr('Domínios de e-mail', (e.dominios || []).join(', '), { help: 'Domínios de e-mail das pessoas da empresa. O domínio do site entra sozinho. Servem para avisar quando o e-mail de uma pessoa é de outro domínio.' }), (e.dominiosAutorizados || []).length && this.kr('Domínios pessoais autorizados', e.dominiosAutorizados.map(d => d.dominio).join(', ')), this.kr('Telefone', C.fmtPhone(e.telefone)), this.kr('LinkedIn', (e.linkedin || '').replace('https://www.', '')), this.kr(BR ? 'CEP' : 'Código postal', e.cep), this.kr('Logradouro', [e.logradouro, e.numero].filter(Boolean).join(', ')), this.kr('Complemento', e.complemento), this.kr('Bairro', e.bairro), this.kr('Cidade', e.cidade), this.kr(BR ? 'UF' : 'Estado ou província', e.uf)], { vf: this.vf(e.id, 'contato', 'Contato e endereço', ed ? () => this.editEmpresa(e.id, 'Contato e endereço') : null) }),
      this.kv('Descrição', [this.kr('Descrição', e.descricao, { pre: true }), this.kr('Resumo', e.resumo, { pre: true, help: 'Contexto curto que precisa estar sempre visível. Fatos com data vão em Notas.' })], { vf: this.vf(e.id, 'descricao', 'Descrição', ed ? () => this.editEmpresa(e.id, 'Descrição') : null) }),
      this.kv('Registro', [this.kr('Criado em', C.fmtDateTime(e.criadoEm), { sub: 'Por ' + e.criadoPor }), this.kr('Origem', e.origem, { sub: e.siriusId ? 'ID Sirius ' + e.siriusId : '' }), this.kr('Atualizado em', C.fmtDateTime(e.atualizadoEm), { sub: 'Por ' + e.atualizadoPor }), this.kr('Verificado em', e.verificadoEm ? C.fmtDateTime(e.verificadoEm) : 'Nunca verificada', { sub: e.verificadoPor ? 'Por ' + e.verificadoPor : '' })]),
    ];
    if (cur === 'pessoas') {
      const vfP = this.vf(e.id, 'pessoas', 'Pessoas');
      const rows = atuais.map(v => { const p = X.pes.get(v.pessoaId); return { onClick: () => this.open(p.id, { peek: ctx.mode !== 'page' }), cells: [{ isLink: true, parts: parts(this.pname(p), null, { fontWeight: 500 }), onClick: ev => { ev.stopPropagation(); this.open(p.id, { peek: ctx.mode !== 'page' }); }, leads: this.rowLeads(p, 'Inativo') }, T(v.cargo), T(v.tipo), T(D.NIVEL_LABEL[v.nivel] || ''), T(p.email), T(C.fmtPhone(p.celular), null, { whiteSpace: 'nowrap' }), { health: this.healthVM(p.id) }, DT(v.inicio, '—')] }; });
      blocks.push(rows.length ? this.tbl('Pessoas com vínculo atual', [{ label: 'Nome' }, { label: 'Cargo' }, { label: 'Tipo' }, { label: 'Nível' }, { label: 'E-mail' }, { label: 'Celular' }, { label: 'Saúde' }, { label: 'Desde' }], rows, { sub: vfP.text, subStyle: vfP.textStyle, actions: [ed && this.B('Adicionar pessoa', 'outline', 'sm', () => this.dialog('funcionario', { eid: e.id }), 'userPlus'), ...vfP.btns] }) : this.emptyBlock('Nenhuma pessoa vinculada à ' + e.nome + '.', [ed && this.B('Adicionar pessoa', 'primary', 'sm', () => this.dialog('funcionario', { eid: e.id }), 'userPlus'), ...vfP.btns]));
      if (ex.length) blocks.push(this.tbl('', [{ label: 'Pessoa' }, { label: 'Cargo' }, { label: 'Início' }, { label: 'Fim' }, { label: 'Onde está hoje' }], ex.map(v => { const p = X.pes.get(v.pessoaId); const nv = X.vinc.get(p.id); const ne = nv && X.emp.get(nv.empresaId); return { cells: [{ isLink: true, parts: parts(this.pname(p)), onClick: ev => { ev.stopPropagation(); this.open(p.id, { peek: ctx.mode !== 'page' }); }, badges: p.status !== 'Ativo' ? [this.statusBadge(p, p.genero === 'Feminino')] : [] }, T(v.cargo), DT(v.inicio, '—'), DT(v.fim), ne ? { isLink: true, parts: parts(ne.nome), onClick: ev => { ev.stopPropagation(); this.open(ne.id); } } : p.afiliacao === 'sem' ? M('Sem empresa') : T('Pendente', null, { color: 'var(--warn-fg)', fontWeight: 500 })] }; }), { disclosure: (ex.length === 1 ? '1 pessoa saiu' : ex.length + ' pessoas saíram') + ' da empresa', sub: 'Vínculos encerrados, do mais recente ao mais antigo.' }));
    }
    if (cur === 'financeiro') {
      const U = this.ui_(); const mets = D.METRICAS;
      const cards = mets.map(m => { const r = fins.filter(f => f.metrica === m).sort((a, b) => b.ano - a.ano)[0]; return { label: m, value: r ? C.fmtMoneyShort(r.moeda, r.valor) : e.naoDivulga ? 'Não divulga' : 'Sem dados', full: r ? C.fmtMoney(r.moeda, r.valor) : '', sub: !r && e.naoDivulga ? 'A empresa não divulga dados financeiros (D-17).' : r ? 'Ano ' + r.ano + ' · ' + r.fonte + ' · confiança ' + r.confianca.toLowerCase() : 'Nenhum valor cadastrado.', muted: !r }; });
      const vfF = this.vf(e.id, 'financeiro', 'Dados financeiros'); blocks.push({ isCards: true, cards, sub: vfF.text, subStyle: vfF.textStyle, actions: [ed && this.B('Adicionar valor', 'outline', 'sm', () => this.dialog('financeiro', { eid: e.id }), 'plus'), ...vfF.btns].filter(Boolean), title: 'Valor mais recente de cada métrica' });
      for (const m of mets.filter(m => fins.some(f => f.metrica === m))) { // tabela só para a métrica que tem valores; o cartão aparece sempre
        const key = e.id + m, so = U.fsort[key] || { key: 'ano', dir: 'desc' }; const rows = fins.filter(f => f.metrica === m).sort((a, b) => { const x = so.key === 'ano' ? a.ano - b.ano : a.valor - b.valor; return so.dir === 'asc' ? x : -x; });
        const sc = k => ({ onSort: () => { U.fsort[key] = { key: k, dir: so.key === k && so.dir === 'desc' ? 'asc' : 'desc' }; this.render(); }, sortIcon: so.key === k ? (so.dir === 'asc' ? Is.arrowUp : Is.arrowDown) : Is.arrowUpDown, ariaSort: so.key === k ? (so.dir === 'asc' ? 'ascending' : 'descending') : 'none' });
        blocks.push(this.tbl(m, [{ label: 'Ano', ...sc('ano') }, { label: 'Valor', num: true, ...sc('valor') }, { label: 'Moeda' }, { label: 'Fonte', help: 'De onde veio o valor e quanto confiamos nele.' }, { label: 'Confiança' }, { label: 'Observações' }, { label: '', w: 96 }], rows.map(f => ({ cells: [T(String(f.ano), null, { fontVariantNumeric: 'tabular-nums', fontWeight: 500 }), T(C.fmtNum(f.valor), null, { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }), T(f.moeda), T(f.fonte), { badges: [this.badge(f.confianca, f.confianca === 'Alta' ? 'success' : f.confianca === 'Média' ? 'info' : 'atencao')] }, T(f.obs || ''), { actions: ed ? [{ label: '', icon: Is.pencil, style: st.btn('ghost', 'iconSm'), title: 'Editar ' + m + ' de ' + f.ano, onClick: () => this.dialog('financeiro', { eid: e.id, id: f.id }) }, { label: '', icon: Is.trash, style: st.btn('ghost', 'iconSm'), title: 'Remover ' + m + ' de ' + f.ano, onClick: () => this.removeFin(f.id) }] : [] }] })), { empty: 'Nenhum valor de ' + m.toLowerCase() + '.', emptyAction: ed ? { label: 'Adicionar valor', onClick: () => this.dialog('financeiro', { eid: e.id, metrica: m }) } : null, chart: rows.length >= 3 ? this.chart(rows, rows[0].moeda, m) : null }));
      }
    }
    if (cur === 'solucoes') blocks.push(this.tbl('Soluções', [{ label: 'Nome' }, { label: 'Categoria' }, { label: 'Descrição' }, { label: 'Status' }, { label: '', w: 120 }], sols.map(s => ({ cells: [T(s.nome, null, { fontWeight: 500 }), T(s.categoria || ''), s.descricao ? T(s.descricao) : M('—'), T('Ativa'), { actions: ed ? [{ label: '', icon: Is.pencil, style: st.btn('ghost', 'iconSm'), title: 'Editar ' + s.nome, onClick: () => this.dialog('solucao', { eid: e.id, id: s.id }) }, { label: '', icon: Is.archive, style: st.btn('ghost', 'iconSm'), title: 'Arquivar ' + s.nome, onClick: () => this.dialog('status', { codes: [s.id], to: 'Arquivado' }) }] : [] }] })), { empty: 'Nenhuma solução cadastrada.', actions: [ed && this.B('Adicionar solução', 'outline', 'sm', () => this.dialog('solucao', { eid: e.id }), 'plus')] }));
    if (cur === 'eventos') {
      const ee = db.empresasEvento.filter(x => x.empresaId === e.id).map(x => ({ ...x, ed: db.edicoes.find(y => y.id === x.edicaoId) })).filter(x => x.ed).sort((a, b) => b.ed.inicio.localeCompare(a.ed.inicio));
      blocks.push(this.tbl('Participação da empresa', [{ label: 'Edição' }, { label: 'Data' }, { label: 'Papel' }, { label: 'Cota' }, { label: 'Valor', num: true, help: 'Visível só para Gestores e Administradores.' }], ee.map(x => ({ cells: [{ isLink: true, parts: parts(x.ed.nome), onClick: ev => { ev.stopPropagation(); this.open(x.edicaoId); } }, DT(x.ed.inicio), T(x.papel), T(x.cota || '—'), can.values ? T(x.valor != null ? C.fmtMoney(x.moeda, x.valor) : '—', null, { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }) : { ...M('Restrito'), lead: Is.lock, leadTitle: 'Valor restrito a Gestores', leadStyle: { display: 'inline-flex', color: 'var(--muted-foreground)' } }] })), { sub: 'Da mais recente para a mais antiga.', empty: 'A empresa não participou de eventos.' }));
      const pe = db.participacoes.filter(x => x.empresaNaData === e.id).map(x => ({ ...x, ed: db.edicoes.find(y => y.id === x.edicaoId) })).filter(x => x.ed).sort((a, b) => b.ed.inicio.localeCompare(a.ed.inicio));
      blocks.push(this.tbl('Pessoas da empresa em eventos', [{ label: 'Pessoa' }, { label: 'Edição' }, { label: 'Papel' }, { label: 'Status' }], pe.map(x => { const p = x.pessoaId && X.pes.get(x.pessoaId); return { cells: [p ? { isLink: true, parts: parts(this.pname(p)), onClick: ev => { ev.stopPropagation(); this.open(p.id, { peek: ctx.mode !== 'page' }); }, sub: x.cargoNaData, badges: p.status === 'Arquivado' ? [this.badge('Arquivada', 'atencao', 'archive')] : [] } : M('Participante removido'), T(x.ed.nome), T(x.papel), { badges: [this.badge(x.presenca, { Presente: 'success', Ausente: 'atencao', Cancelado: 'neutral' }[x.presenca] || 'info')] }] }; }), { sub: 'Considera a empresa na data do evento.', empty: 'Nenhuma pessoa desta empresa em eventos.' }));
      const prs = db.premios.filter(pr => pr.premiados.some(x => x.id === e.id)).sort((a, b) => b.ano - a.ano);
      blocks.push(this.tbl('Prêmios', [{ label: 'Prêmio' }, { label: 'Categoria' }, { label: 'Ano', num: true }, { label: 'Edição' }], prs.map(pr => ({ cells: [T(pr.nome, null, { fontWeight: 500 }), T(pr.categoria), T(String(pr.ano)), T((db.edicoes.find(x => x.id === pr.edicaoId) || {}).nome || '')] })), { empty: 'Nenhum prêmio.' }));
    }
    if (cur === 'notas') blocks.push(this.notesBlock(e.id, !arch));
    if (cur === 'historico') blocks.push(this.historyBlock(e.id));
    return { hd, banners, tabs: this.tabsVM(tabs, cur, ctx), blocks };
  };

  // ---------- Edição e comunidade (docs/15, 6.14 e 6.15; 17/12/2026): a mesma ficha da pessoa e da empresa ----------
  P.rec_edicoes = function (x, tab, ctx) {
    const X = this.X, db = this.db, can = this.can, Is = this.Is, ed = can.edit && x.status !== 'Cancelada', peek = ctx.mode !== 'page';
    const serie = db.series.find(s => s.id === x.serieId) || null;
    const pts = db.participacoes.filter(y => y.edicaoId === x.id), emps = db.empresasEvento.filter(y => y.edicaoId === x.id), prs = db.premios.filter(pr => pr.edicaoId === x.id);
    const datas = x.inicio === x.fim || !x.fim ? C.fmtDate(x.inicio) : C.fmtDate(x.inicio) + ' a ' + C.fmtDate(x.fim);
    const stTone = { Planejada: 'neutral', Confirmada: 'info', Realizada: 'success', Cancelada: 'critico' };
    const presentes = pts.filter(y => y.presenca === 'Presente').length;
    const tabs = [['participantes', 'Participantes', pts.length], ['empresas', 'Empresas', emps.length], ['premios', 'Prêmios', prs.length], ['dados', 'Dados'], ['notas', 'Notas', db.notas.filter(n => n.alvo === x.id).length], can.history && ['historico', 'Histórico']].filter(Boolean);
    const cur = tabs.some(t => t[0] === tab) ? tab : 'participantes';
    const hd = { title: x.nome, sub: serie ? serie.nome : '', avatar: initials(x.nome), square: true, code: x.id, badges: [this.badge(x.status, stTone[x.status] || 'neutral')],
      line: [{ text: [datas, [x.cidade, x.pais].filter(Boolean).join(', '), x.formato].filter(Boolean).join(' · '), isLink: false }],
      meta: [{ label: 'Participantes', value: C.fmtInt(pts.length), help: 'Participações na edição, em qualquer papel e presença.' }, { label: 'Presentes', value: C.fmtInt(presentes), help: 'Participações com presença Presente.' }, { label: 'Empresas', value: C.fmtInt(emps.length), help: 'Empresas com papel na edição: patrocinadora, expositora, parceira ou apoiadora.' }],
      actions: [], more: null };
    let blocks = [];
    if (cur === 'participantes') {
      const ord = pts.slice().sort((a, b) => { const pa = X.pes.get(a.pessoaId), pb = X.pes.get(b.pessoaId); return C.norm(pa ? this.pname(pa) : '~').localeCompare(C.norm(pb ? this.pname(pb) : '~')); });
      blocks.push(this.tbl('Participantes', [{ label: 'Pessoa' }, { label: 'Empresa e cargo na data', help: 'Gravados quando a participação foi registrada. Não mudam se a pessoa trocar de empresa depois.' }, { label: 'Papel' }, { label: 'Presença' }, { label: '', w: 48 }], ord.map(y => {
        const pe = y.pessoaId && X.pes.get(y.pessoaId), ee = y.empresaNaData && X.emp.get(y.empresaNaData);
        const sp = y.papel === 'Executivo patrocinador' && y.empresaNaData && !emps.some(z => z.empresaId === y.empresaNaData && z.papel === 'Patrocinadora');
        return { onClick: pe ? () => this.open(pe.id, { peek }) : null, cells: [pe ? { isLink: true, parts: parts(this.pname(pe), null, { fontWeight: 500 }), onClick: ev => { ev.stopPropagation(); this.open(pe.id, { peek }); }, badges: pe.status === 'Arquivado' ? [this.badge('Arquivada', 'atencao', 'archive')] : [] } : M('Participante removido'),
          { ...T(ee ? ee.nome : '—'), sub: y.cargoNaData || '', warn: sp ? ee.nome + ' não é patrocinadora desta edição.' : '' }, T(y.papel), { badges: [this.badge(y.presenca, { Presente: 'success', Ausente: 'atencao', Cancelado: 'neutral' }[y.presenca] || 'info')] },
          { actions: ed && pe ? [{ label: '', icon: Is.pencil, style: st.btn('ghost', 'iconSm'), title: 'Editar participação de ' + this.pname(pe), onClick: ev => { ev.stopPropagation(); this.dialog('participacaoEdit', { id: y.id }); } }] : [] }] };
      }), { sub: 'Em ordem alfabética.', empty: 'Nenhum participante nesta edição.', actions: [ed && this.B('Adicionar participante', 'outline', 'sm', () => this.dialog('participanteAdd', { edicao: x.id }), 'userPlus')] }));
    }
    if (cur === 'empresas') blocks.push(this.tbl('Empresas na edição', [{ label: 'Empresa' }, { label: 'Papel' }, { label: 'Cota' }, { label: 'Valor', num: true, help: 'Visível só para Gestores e Administradores.' }, { label: 'Observações' }], emps.slice().sort((a, b) => C.norm((X.emp.get(a.empresaId) || {}).nome || '').localeCompare(C.norm((X.emp.get(b.empresaId) || {}).nome || ''))).map(y => {
      const e = X.emp.get(y.empresaId);
      return { onClick: e ? () => this.open(e.id, { peek }) : null, cells: [e ? { isLink: true, parts: parts(e.nome, null, { fontWeight: 500 }), onClick: ev => { ev.stopPropagation(); this.open(e.id, { peek }); } } : M('Empresa removida'), T(y.papel), T(y.cota || '—'), can.values ? T(y.valor != null ? C.fmtMoney(y.moeda, y.valor) : '—', null, { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }) : M('Restrito'), y.obs ? T(y.obs) : M('—')] };
    }), { empty: 'Nenhuma empresa com papel nesta edição.' }));
    if (cur === 'premios') blocks.push(this.tbl('Prêmios', [{ label: 'Prêmio' }, { label: 'Categoria' }, { label: 'Premiado' }], prs.map(pr => ({ cells: [T(pr.nome, null, { fontWeight: 500 }), T(pr.categoria), { isLink: true, parts: parts(pr.premiados.map(z => this.title(z.id)).join(', ')), onClick: ev => { ev.stopPropagation(); if (pr.premiados[0]) this.open(pr.premiados[0].id, { peek }); } }] })), { empty: 'Nenhum prêmio nesta edição.' }));
    if (cur === 'dados') blocks = [
      this.kv('Edição', [this.kr('Nome', x.nome), this.kr('Código', x.id, { mono: true }), this.kr('Série', serie ? serie.nome : ''), this.kr('Status da edição', x.status), this.kr('Formato', x.formato)]),
      this.kv('Data e local', [this.kr('Início', C.fmtDate(x.inicio)), this.kr('Fim', x.fim ? C.fmtDate(x.fim) : ''), this.kr('Cidade', x.cidade), this.kr('País', x.pais), this.kr('Local', x.local)]),
      this.kv('Descrição', [this.kr('Descrição', x.descricao, { pre: true })]),
    ];
    if (cur === 'notas') blocks.push(this.notesBlock(x.id, true));
    if (cur === 'historico') blocks.push(this.historyBlock(x.id));
    return { hd, banners: [], tabs: this.tabsVM(tabs, cur, ctx), blocks };
  };
  P.rec_comunidades = function (c, tab, ctx) {
    const X = this.X, db = this.db, can = this.can, Is = this.Is, ed = can.edit && c.status === 'Ativo', peek = ctx.mode !== 'page';
    const mem = db.membros.filter(m => m.comunidadeId === c.id), atuais = mem.filter(m => !m.ate), ex = mem.filter(m => m.ate).sort((a, b) => b.ate.localeCompare(a.ate));
    const tabs = [['membros', 'Membros', atuais.length], ['dados', 'Dados'], ['notas', 'Notas', db.notas.filter(n => n.alvo === c.id).length], can.history && ['historico', 'Histórico']].filter(Boolean);
    const cur = tabs.some(t => t[0] === tab) ? tab : 'membros';
    const hd = { title: c.nome, sub: c.descricao || '', avatar: initials(c.nome), square: true, code: c.id, badges: [c.status !== 'Ativo' ? this.badge(c.status, 'neutral') : null].filter(Boolean),
      line: [{ text: 'Responsável: ' + (c.responsavel || '—'), isLink: false }],
      meta: [{ label: 'Membros atuais', value: C.fmtInt(atuais.length), help: 'Pessoas na comunidade sem data de saída.' }, { label: 'Ex-membros', value: C.fmtInt(ex.length), help: 'Pessoas que saíram da comunidade.' }],
      actions: [], more: null };
    const linha = m => { const pe = X.pes.get(m.pessoaId), v = pe && X.vinc.get(pe.id), e = v && X.emp.get(v.empresaId);
      return { muted: !!m.ate, onClick: pe ? () => this.open(pe.id, { peek }) : null, cells: [pe ? { isLink: true, parts: parts(this.pname(pe), null, { fontWeight: 500 }), onClick: ev => { ev.stopPropagation(); this.open(pe.id, { peek }); }, badges: pe.status === 'Arquivado' ? [this.badge('Arquivada', 'atencao', 'archive')] : [] } : M('Pessoa removida'), T(e ? e.nome : '—'), T(m.papel), DT(m.desde), m.ate ? DT(m.ate) : { badges: [this.badge('Atual', 'success', 'check')] },
        { actions: ed && pe ? [{ label: '', icon: Is.pencil, style: st.btn('ghost', 'iconSm'), title: 'Editar participação de ' + this.pname(pe), onClick: ev => { ev.stopPropagation(); this.dialog('membroEdit', { id: m.id }); } }] : [] }] }; };
    const cols = [{ label: 'Pessoa' }, { label: 'Empresa atual' }, { label: 'Papel' }, { label: 'Desde' }, { label: 'Até' }, { label: '', w: 48 }];
    let blocks = [];
    if (cur === 'membros') {
      blocks.push(this.tbl('Membros atuais', cols, atuais.sort((a, b) => a.desde.localeCompare(b.desde)).map(linha), { sub: 'Dos mais antigos para os mais novos.', empty: 'Nenhum membro atual.', actions: [ed && this.B('Adicionar membro', 'outline', 'sm', () => this.dialog('membroAdd', { comunidade: c.id }), 'userPlus')] }));
      if (ex.length) blocks.push(this.tbl('', cols, ex.map(linha), { disclosure: (ex.length === 1 ? '1 pessoa saiu' : ex.length + ' pessoas saíram') + ' da comunidade', sub: 'Da saída mais recente para a mais antiga.' }));
    }
    if (cur === 'dados') blocks = [this.kv('Comunidade', [this.kr('Nome', c.nome), this.kr('Código', c.id, { mono: true }), this.kr('Responsável', c.responsavel), this.kr('Status', c.status), this.kr('Descrição', c.descricao, { pre: true })])];
    if (cur === 'notas') blocks.push(this.notesBlock(c.id, true));
    if (cur === 'historico') blocks.push(this.historyBlock(c.id));
    return { hd, banners: [], tabs: this.tabsVM(tabs, cur, ctx), blocks };
  };

  // ---------- Notas do protótipo (6.19) ----------
  P.notasVM = function () {
    const P_ = this.prefs; const N = [
      ['Dados e sessão', ['Os dados do Anexo A ficam guardados neste navegador entre recarregamentos. “Restaurar dados de exemplo” volta tudo ao início.', '“Hoje” é sempre 08/10/2026; a hora é a do relógio do computador, considerada horário de Brasília.', 'O usuário logado é Lia Campos. “Ver como” muda só as permissões; as ações continuam registradas em nome dela e aplicam o mesmo papel a todos os módulos (2.4, item 12).', 'A última autenticação começa 75 minutos antes da abertura do protótipo, para que exclusão e tabela completa peçam a chave de acesso. A chave de acesso é simulada.']],
      ['Dados de exemplo completados', ['Quem verificou cada registro não está no Anexo A: usei “Marcelo Tavares” para verificações depois da migração e “Sirius (data migrada)” antes dela. Cadastros manuais também aparecem como criados por Marcelo Tavares.', 'IDs Sirius que o Anexo A não informa foram gerados a partir do código.', 'Pessoas sem empresa atual (Paula, Marcos, Sofia e Jorge) ficaram sem telefone, porque a regra de DDD depende da cidade da empresa.', 'Na participação de Ana Souza no Summit 2025, o cargo na data é “Gerente Executiva de TI”, conforme o histórico de 12/08/2026.', 'Data de inativação da Zeta Construções e de Jorge Batista, horário dos arquivamentos e último acesso dos usuários foram preenchidos para exibição.', 'Busca de CEP simulada com poucos CEPs: 01310-100, 13015-100, 20040-020, 30130-010, 90010-000 e 69005-000.']],
      ['Escolhas de interface', ['Escopo “Status: Ativo” aparece sempre como primeiro chip, ao lado de “Incluir inativos”. Um filtro de Status explícito substitui o escopo.', '“Limpar tudo” volta ao padrão e também limpa a busca.', 'Filtros de data aceitam digitação e calendário. “Verificados há mais de 2 anos” usa “antes de” a data de dois anos atrás.', '“Participou da edição” considera qualquer status de presença.', 'Formulários abrem em painel lateral. Links como “Abrir registro existente” empilham um painel por cima, sem perder o que foi digitado.', 'Tipo de identificação fora do Brasil começa com o tipo usual do país (NIT, RUT, CUIT, RFC, EIN), editável.', 'Lista de países limitada aos sete com moeda definida em 7.4.', 'Empresa sem domínios cadastrados não gera o aviso de domínio diferente.', 'Salvar o formulário da empresa marca a categoria como revisada.', 'Mensagens sem texto na especificação seguem o padrão “o que aconteceu, por quê, o que fazer”, por exemplo “Informe o e-mail.”, “Telefone inválido…” e “Sobrenome não pode ter números.”', 'Inativar, reativar, trocar de empresa, vincular, marcar Sem empresa e Não é duplicado também oferecem Desfazer.', 'O idioma do protótipo é só português; English e Español aparecem desativados no menu.', 'Sessões ativas mostra só o navegador atual.']],
    ];
    return { show: true, sections: N.map(([t, items]) => ({ title: t, items: items.map(x => ({ text: x })) })),
      restore: this.B('Restaurar dados de exemplo', 'destructive', 'md', () => this.dialog('restaurarDados'), 'rotate'),
      simErro: { checked: P_.simErro ? 'true' : 'false', onToggle: () => { P_.simErro = !P_.simErro; this.savePrefs(); this.render(); }, swStyle: this.swStyle(P_.simErro), knobStyle: this.knobStyle(P_.simErro) },
      conf: [['Pessoas', '25 ativas; 26 com Incluir inativos'], ['Empresas', '14 ativas; 15 com Incluir inativos'], ['Revisão', '8 Críticos e 8 de Atenção'], ['Barra lateral', 'Revisão mostra 8']].map(([a, b]) => ({ a, b })) };
  };
  P.swStyle = on => ({ position: 'relative', width: '40px', height: '24px', borderRadius: '999px', border: '1px solid ' + (on ? 'var(--primary)' : 'var(--input)'), background: on ? 'var(--primary)' : 'var(--muted)', cursor: 'pointer', padding: 0, flex: '0 0 auto' });
  P.knobStyle = on => ({ position: 'absolute', top: '2px', left: on ? '18px' : '2px', width: '18px', height: '18px', borderRadius: '999px', background: on ? 'var(--primary-foreground)' : 'var(--background)', boxShadow: 'var(--shadow-sm)', transition: 'left var(--dur)' });

  // ---------- camadas: detalhe, formulário, diálogo ----------
  P.boxStyle = function (kind, i, width) {
    const z = 40 + i * 10;
    if (kind === 'page') return { z: 20, box: { position: 'fixed', top: 0, left: 'var(--size-sidebar)', right: 0, bottom: 0, zIndex: 20, background: 'var(--background)', display: 'flex', flexDirection: 'column' } };
    if (kind === 'dialog') return { z, box: { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 'min(' + width + 'px, calc(100vw - 32px))', maxHeight: 'calc(100vh - 48px)', zIndex: z, background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column', animation: 'canis-pop var(--dur) ease-out' } };
    return { z, box: { position: 'fixed', top: '12px', right: '12px', bottom: '12px', width: 'min(' + width + 'px, calc(100vw - 24px))', zIndex: z, background: 'var(--popover)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column', animation: 'canis-slide var(--dur-slow) ease-out' } };
  };
  P.recordLayer = function (code, tab, mode, ovIdx, layerI) {
    const r = this.rec(code), mod = MOD_OF(code); const ctx = { mode, setTab: t => this.setTab(t, mode === 'page', ovIdx) };
    const width = mode === 'peek' ? 720 : 860; const bs = this.boxStyle(mode === 'page' ? 'page' : 'sheet', layerI, width);
    if (!r || (mod !== 'pessoas' && mod !== 'empresas' && !this['rec_' + mod])) return null;
    const vm = mod === 'pessoas' ? this.recPessoa(r, tab, ctx) : mod === 'empresas' ? this.recEmpresa(r, tab, ctx) : this['rec_' + mod](r, tab, ctx);
    const close = mode === 'page' ? null : ovIdx != null ? () => { this.ov.splice(ovIdx, 1); this.render(); } : () => this.closeSheet();
    const listMod = ({ pessoas: 'pessoas', empresas: 'empresas', edicoes: 'edicoes', comunidades: 'comunidades' })[mod];
    const L = mode === 'sheet' ? this.sheetList() : null, inList = !!L && L.idx >= 0; const Is = this.Is;
    const nav = inList ? [{ id: 'canis-sheet-prev', icon: Is.chevronUp, label: 'Registro anterior (Alt+↑)', disabled: L.idx === 0 || undefined, onClick: () => this.moveSheet(-1) }, { id: 'canis-sheet-next', icon: Is.chevronDown, label: 'Próximo registro (Alt+↓)', disabled: L.idx >= L.codes.length - 1 || undefined, onClick: () => this.moveSheet(1) }] : [];
    const ed = this.can.edit && r.status !== 'Arquivado' && (mod === 'pessoas' || mod === 'empresas');
    const ft = inList && ed ? { show: true, left: [], right: [this.B(L.idx < L.codes.length - 1 ? 'Verificar tudo e ir para o próximo' : 'Verificar tudo', 'primary', 'md', () => this.confirmNext(), null, { title: 'Confirma os dados deste registro e abre o próximo da lista (Alt+Enter)' })], hint: (L.idx + 1) + ' de ' + L.codes.length + ' · Alt+↑ ↓ muda de registro' } : null;
    return this.layer({ key: 'rec-' + code + '-' + (ovIdx ?? mode), isRecord: true, mode, z: bs.z, box: bs.box, ft, hd: { ...vm.hd, nav, close, crumb: mode === 'page' ? { label: { pessoas: 'Pessoas', empresas: 'Empresas', edicoes: 'Eventos', comunidades: 'Comunidades' }[mod], onClick: () => this.go(listMod) } : null, expand: mode === 'sheet' ? { icon: this.Is.maximize, label: 'Abrir em página inteira', onClick: () => this.expand() } : mode === 'page' ? { icon: this.Is.minimize, label: 'Abrir em painel lateral', onClick: () => this.collapse() } : null }, banners: vm.banners, tabs: vm.tabs, blocks: vm.blocks, onBackdrop: close });
  };
  P.layer = function (o) {
    const isPage = o.mode === 'page', isDialog = o.mode === 'dialog', I = this.Is; const hd = o.hd || {};
    return { key: o.key, cls: isPage ? 'canis-page-layer' : undefined, hdStyle: { flex: '0 0 auto', padding: isPage ? '48px 56px 0' : isDialog ? '24px 20px 4px 24px' : o.form ? '20px 20px 16px 24px' : '20px 20px 0 24px', borderBottom: isDialog ? '0' : '1px solid var(--border-soft)', display: 'flex', flexDirection: 'column', gap: '10px', ...(isPage ? { width: '100%', maxWidth: 'calc(var(--size-content) + 112px)', marginInline: 'auto', boxSizing: 'border-box' } : {}) }, isPage, isSheet: !isPage && !isDialog, isDialog, top: 'false', hasBackdrop: !isPage, backStyle: { position: 'fixed', inset: 0, zIndex: o.z - 1, background: 'var(--overlay)', animation: 'canis-fade var(--dur) ease-out' }, onBackdrop: o.onBackdrop || (() => { }), boxStyle: o.box, labelId: o.key + '-t', role: isPage ? 'region' : 'dialog', modal: isPage ? undefined : 'true',
      hd: { title: hd.title || '', more: hd.more || null, sub: hd.sub || '', hasSub: !!hd.sub, avatar: hd.avatar || null, avatarStyle: { width: '44px', height: '44px', flex: '0 0 auto', borderRadius: hd.square ? '10px' : '999px', background: 'var(--brand-bg)', color: 'var(--brand-fg)', border: '1px solid var(--brand-bd)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: '.9375rem' }, titleStyle: { margin: 0, fontSize: isPage ? 'var(--text-3xl)' : 'var(--text-xl)', fontWeight: 600, letterSpacing: '-0.01em' }, nav: hd.nav || [], code: hd.code || null, onCopyCode: hd.code ? () => this.copy(hd.code, 'Código') : null, badges: hd.badges || [], health: hd.health || null, line: (hd.line || []).map(x => ({ text: x.text, isLink: !!x.isLink, isText: !x.isLink, onClick: x.onClick || null })), hasLine: !!(hd.line && hd.line.length), meta: (hd.meta || []).map(m => ({ label: m.label, value: m.value, help: m.help ? { onEnter: e => this.tip(e, m.help), onLeave: () => this.untip(), aria: 'Ajuda sobre ' + m.label } : null })), hasMeta: !!(hd.meta && hd.meta.length), actions: (hd.actions || []).filter(Boolean), crumb: hd.crumb || null, expand: hd.expand || null, close: hd.close || null, closeIcon: I.x, isDialog },
      banners: o.banners || [], tabs: o.tabs || [], hasTabs: !!(o.tabs && o.tabs.length), blocks: o.blocks || [], isRecord: !!o.isRecord, isForm: !!o.form, form: o.form || null, onKey: o.form ? o.form.onKey : undefined, hasActions: !!(hd.actions && hd.actions.filter(Boolean).length),
      bodyStyle: { flex: '1 1 auto', overflow: 'auto', padding: isDialog ? '8px 24px 24px' : isPage ? '24px 56px 48px' : '20px 24px 24px' }, innerStyle: { maxWidth: isPage ? 'var(--size-content)' : 'none', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' },
      ft: o.ft || { show: false, left: [], right: [], hint: '' } };
  };
  P.formLayer = function (o, i) {
    const F = o.F, V = this.validate(o), spec = this['view_' + o.kind].call(this, F, V, o), isDialog = o.t === 'dialog';
    if (F.only && spec.sections) spec.sections = spec.sections.filter(x => x.title === F.only).map(x => ({ ...x, title: '' })); // editar uma área: só os campos dela
    const sections = (spec.sections || []).map(s => ({ title: s.title || '', hasTitle: !!s.title, desc: s.desc || '', hasDesc: !!s.desc, fields: s.fields.filter(Boolean).map(f => this.fv(F, V, f.key, f)) }));
    const errFields = sections.flatMap(s => s.fields).filter(f => f.error);
    const close = () => { if (F.dirty && !['discard', 'restaurarDados', 'sessoes', 'excluir', 'exportar'].includes(o.kind)) this.dialog('discard', { target: o }); else this.removeOv(o); };
    const bs = this.boxStyle(isDialog ? 'dialog' : 'sheet', i + 1, isDialog && spec.width >= 800 ? 880 : 480); // Grin (D-59): formulário na gaveta (--size-drawer) e diálogo com 480 px; o diálogo com tabela (Comparar duplicados) usa o largo do Grin (880 px)
    const right = spec.footer === 'close' ? [this.B('Fechar', 'outline', 'md', () => this.removeOv(o))] : [this.B(spec.cancel || 'Cancelar', 'outline', 'md', close), this.B(F.saving ? 'Salvando…' : spec.primary, spec.primaryVariant || 'primary', 'md', () => this.submit(o), null, { loading: F.saving, disabled: spec.disabled })];
    return this.layer({ key: F.uid, mode: isDialog ? 'dialog' : 'sheet', z: bs.z, box: bs.box, onBackdrop: isDialog ? () => { } : close,
      hd: { title: spec.title, sub: spec.sub || '', close },
      banners: spec.banners || [],
      form: { legend: !isDialog || sections.some(s => s.fields.some(f => f.req)), summary: { show: F.submitted && errFields.length > 0, id: F.uid + '-summary', title: errFields.length === 1 ? '1 campo com erro:' : errFields.length + ' campos com erro:', items: errFields.map(f => ({ label: (f.label || 'Campo') + ': ' + f.error, onClick: ev => { ev.preventDefault(); const el = document.getElementById(f.id); if (el) el.focus(); } })) }, sysError: F.sysError ? 'Não foi possível salvar. Os dados continuam no formulário. Código: ERR-7F3A' : null, sections, onKey: e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); this.submit(o); } } },
      ft: { show: true, left: [], right, hint: spec.footer === 'close' || isDialog ? '' : 'Ctrl+Enter salva · Esc fecha' } }); // o rodapé do diálogo do Grin só tem botões; os atalhos continuam valendo
  };
  P.layersVM = function () {
    const out = []; let i = 0;
    if (this.r.code) { const l = this.recordLayer(this.r.code, this.r.tab, 'page', null, 0); if (l) out.push(l); }
    else if (this.r.sheet) { const l = this.recordLayer(this.r.sheet, this.r.sheetTab, 'sheet', null, 0); if (l) out.push(l); }
    this.ov.forEach((o, idx) => { i = idx + 1; if (o.t === 'record') { const l = this.recordLayer(o.code, o.tab, 'peek', idx, i); if (l) out.push(l); } else out.push(this.formLayer(o, idx)); });
    if (out.length) out[out.length - 1].top = 'true';
    return out;
  };

  // ---------- estrutura: barra lateral, topo, avisos ----------
  // ---------- Duplicados (como no Laika): grupos de registros parecidos, lado a lado, com as diferenças marcadas ----------
  P.dupsVM = function () {
    const U = this.dupUi || (this.dupUi = { ent: null, motivos: [], alvo: null, page: 1 }), X = this.X, Is = this.Is;
    const ehPes = id => id.startsWith('PES-'), todos = X.grupos;
    const porEnt = { pessoas: todos.filter(g => ehPes(g.ids[0])), empresas: todos.filter(g => !ehPes(g.ids[0])) };
    if (!U.ent) U.ent = porEnt.pessoas.length || !porEnt.empresas.length ? 'pessoas' : 'empresas';
    const doEnt = porEnt[U.ent], motivos = new Map();
    for (const g of doEnt) for (const [m, n] of g.motivos) { const x = motivos.get(m) || { n: 0, nivel: 'atencao' }; x.n++; if (n === 'critico') x.nivel = 'critico'; motivos.set(m, x); }
    U.motivos = U.motivos.filter(m => motivos.has(m)); if (U.alvo && !doEnt.some(g => g.ids.includes(U.alvo))) U.alvo = null;
    const gs = doEnt.filter(g => (!U.alvo || g.ids.includes(U.alvo)) && (!U.motivos.length || U.motivos.some(m => g.motivos.has(m)))), porPag = 20, pages = Math.max(1, Math.ceil(gs.length / porPag)); if (U.page > pages) U.page = pages;
    const lista = gs.slice((U.page - 1) * porPag, U.page * porPag), nRegs = doEnt.reduce((s, g) => s + g.ids.length, 0);
    const set = o => () => { Object.assign(U, o); this.render(); const m = document.querySelector('.canis-dups'); if (m) m.scrollTop = 0; };
    const tom = n => n === 'critico' ? 'crit' : 'warn', icn = n => n === 'critico' ? Is.circleAlert : Is.triangleAlert;
    const v = x => x == null ? '' : String(x);
    const empDe = pid => { const vn = X.vinc.get(pid); return vn ? { e: X.emp.get(vn.empresaId), cargo: vn.cargo } : null; };
    const COLS = U.ent === 'pessoas'
      ? [['Nome', p => p.nome], ['Sobrenome', p => p.sobrenome], ['E-mail', p => p.email], ['Celular', p => C.fmtPhone(p.celular)], ['LinkedIn', p => p.linkedin], ['Empresa', p => { const x = empDe(p.id); return x && x.e ? x.e.nome : p.afiliacao === 'sem' ? 'Sem empresa' : ''; }], ['Cargo', p => { const x = empDe(p.id); return x ? x.cargo : ''; }], ['Status', p => p.status], ['Verificado em', p => C.fmtDate(p.verificadoEm)]]
      : [['Nome', e => e.nome], ['Razão social', e => e.razao], ['País', e => e.pais], ['Identificação', e => C.identLabel(e)], ['Site', e => e.site], ['LinkedIn', e => e.linkedin], ['Status', e => e.status], ['Verificado em', e => C.fmtDate(e.verificadoEm)]];
    const grupo = g => {
      const regs = g.ids.map(id => X.pes.get(id) || X.emp.get(id)), cols = COLS.filter(([, f]) => regs.some(r => v(f(r)).trim()));
      const dif = cols.map(([, f]) => new Set(regs.map(r => C.norm(v(f(r)).trim()))).size > 1);
      return { key: g.ids.join(','), sub: regs.length + ' registros',
        badges: [...g.motivos].sort((a, b) => (b[1] === 'critico') - (a[1] === 'critico')).map(([m, n]) => ({ cls: 'badge ' + tom(n), icon: icn(n), label: m })),
        naoDup: this.can.edit ? () => this.naoDup(null, g.pares) : null,
        mesclar: this.can.edit ? () => this.dialog('mesclar', { ids: g.ids }) : null,
        cols: cols.map(([l]) => l),
        rows: regs.map(r => ({ code: r.id, title: 'Abrir registro', open: () => this.open(r.id), cells: cols.map(([, f], i) => ({ text: v(f(r)), cls: dif[i] ? 'cell-diff' : undefined })) })) };
    };
    const ent = (k, label, icon) => ({ label, icon: Is[icon], count: C.fmtInt(porEnt[k].length), pressed: U.ent === k, onClick: set({ ent: k, motivos: [], alvo: null, page: 1 }) });
    return { show: true, title: 'Duplicados', count: C.countText(doEnt.length, 'grupo', 'grupos') + ' · ' + C.countText(nRegs, 'registro', 'registros'),
      ents: [ent('pessoas', 'Pessoas', 'userRound'), ent('empresas', 'Empresas', 'building')],
      // Tipos de duplicado: menu de escolha múltipla por nível, como Tipos de problema na Revisão e no Laika; os escolhidos viram chips
      tipos: doEnt.length ? (() => { const items = () => ['critico', 'atencao'].flatMap(lv => { const ms = [...motivos].filter(([, x]) => x.nivel === lv).sort((a, b) => b[1].n - a[1].n); return ms.length ? [{ header: C.LEVELS[lv].label, level: lv }, ...ms.map(([m, x]) => ({ label: m, hint: C.fmtInt(x.n), checked: U.motivos.includes(m), keep: true, onClick: () => { const j = U.motivos.indexOf(m); if (j >= 0) U.motivos.splice(j, 1); else U.motivos.push(m); U.page = 1; this.pop.items = items(); this.render(); } }))] : []; });
        return { label: 'Tipos de duplicado', n: U.motivos.length ? String(U.motivos.length) : '', onClick: e => this.menu(e, items(), 320) }; })() : null,
      chips: [...(U.alvo ? [{ label: 'Grupo de ' + this.title(U.alvo), removeLabel: 'Mostrar todos os grupos', onRemove: set({ alvo: null, page: 1 }) }] : []), ...U.motivos.map(m => ({ label: m, removeLabel: 'Remover filtro ' + m, onRemove: set({ motivos: U.motivos.filter(x => x !== m), page: 1 }) }))],
      intro: 'Nada é mesclado sozinho. Os registros ficam lado a lado, com a escolha do valor de cada campo. Registros que não são a mesma pessoa ou empresa ficam marcados com “Não são duplicados”.' + (U.ent === 'empresas' ? ' Ao mesclar empresas, as pessoas e os dados financeiros delas passam para a empresa que fica.' : ''),
      groups: lista.map(grupo), empty: !lista.length, emptyText: 'Nenhum duplicado encontrado.',
      pager: pages > 1 ? { range: 'Grupos ' + C.fmtInt((U.page - 1) * porPag + 1) + '–' + C.fmtInt((U.page - 1) * porPag + lista.length) + ' de ' + C.fmtInt(gs.length), page: 'Página ' + U.page + ' de ' + pages, prev: set({ page: U.page - 1 }), prevDisabled: U.page <= 1, next: set({ page: U.page + 1 }), nextDisabled: U.page >= pages } : null };
  };
  P.sideVM = function () {
    const col = this.prefs.collapsed, I = this.I, m = this.r.mod, n = this.X.criticos;
    const item = (key, label, icon, mods, extra = {}) => { const on = mods.includes(m) && !(this.r.code && extra.noCode); return { label, icon: I[icon], current: on ? 'page' : undefined, title: col ? label : undefined, onClick: () => this.go(key), badge: extra.badge || null, badgeLabel: extra.badgeLabel || '', dot: !!extra.dot, dotLabel: extra.dotLabel || '', showLabel: !col, style: { display: 'flex', alignItems: 'center', gap: '10px', width: '100%', height: extra.small ? '30px' : '34px', padding: col ? '0' : '0 10px', justifyContent: col ? 'center' : 'flex-start', border: 0, borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontFamily: 'inherit', fontSize: extra.small ? '.8125rem' : '.875rem', fontWeight: on ? 600 : 500, color: on ? 'var(--foreground)' : extra.small ? 'var(--muted-foreground)' : 'var(--sidebar-fg)', background: on ? 'var(--sidebar-active)' : 'transparent', textAlign: 'left' } }; };
    return { collapsed: col, expanded: !col, w: { width: (col ? 64 : 232) + 'px', flex: '0 0 auto', display: 'flex', flexDirection: 'column', background: 'var(--sidebar)', borderRight: '1px solid var(--border)', padding: '12px 10px', gap: '2px', height: '100vh', boxSizing: 'border-box', transition: 'width var(--dur)' },
      toggle: () => { this.prefs.collapsed = !col; this.savePrefs(); this.render(); }, toggleLabel: col ? 'Expandir barra lateral' : 'Recolher barra lateral',
      items: [item('pessoas', 'Pessoas', 'userRound', ['pessoas']), item('empresas', 'Empresas', 'building', ['empresas']), item('solucoes', 'Soluções', 'package', ['solucoes']), item('edicoes', 'Eventos', 'calendar', ['edicoes', 'series', 'premios']), item('comunidades', 'Comunidades', 'usersRound', ['comunidades'])],
      // Grin (D-59): Revisão e Arquivo são lugares do produto (grupo Gestão, no alto); configurações vão no rodapé
      manage: [item('financeiro', 'Ranking', 'trendingUp', ['financeiro']), item('revisao', 'Revisão', 'review', ['revisao'], { dot: n > 0, dotLabel: 'Há registros críticos na Revisão' }), item('duplicados', 'Duplicados', 'copy', ['duplicados']), item('arquivo', 'Arquivo', 'archive', ['arquivo'])],
      foot: [item('historico', 'Histórico', 'history', ['historico']), this.can.config && item('config', 'Configurações', 'settings', ['config'])].filter(Boolean) };
  };
  P.topVM = function () { const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent), oculto = !!this.prefs.topoRecolhido; return { onSearch: () => this.openPalette(), kbd: mac ? '⌘K' : 'Ctrl K', onUser: e => this.userMenu(e), role: this.prefs.role + (this.prefs.role === 'Editor' && !this.prefs.editorExport ? ' sem exportar' : ''), initials: 'LC', name: 'Lia Campos', shown: !oculto, hidden: oculto, toggle: () => { this.prefs.topoRecolhido = !oculto; this.savePrefs(); this.render(); this.focus(oculto ? 'canis-topo-recolher' : 'canis-topo-mostrar'); } }; }; // barra superior recolhível, aprovada em 21/10/2026
  P.toastVM = function () { return this.toasts.map(t => { const [fg] = st.tone(t.tone === 'success' ? 'success' : t.tone); return { id: t.id, text: t.text, icon: this.Is[t.tone === 'success' ? 'circleCheck' : t.tone === 'atencao' ? 'triangleAlert' : 'info'], iconStyle: { display: 'inline-flex', color: fg, marginTop: '1px' }, action: t.action ? { label: t.action.label, onClick: () => { this.toasts = this.toasts.filter(x => x.id !== t.id); t.action.run(); this.render(); } } : null, close: () => { this.toasts = this.toasts.filter(x => x.id !== t.id); this.render(); } }; }); };

  // ---------- Entrar (versão mínima; completa na etapa P2) ----------
  // Página inicial (D-59 item 40): busca no centro da tela, buscas recentes e atalhos para cada módulo com o total
  P.inicioVM = function () {
    if (!this.pal) this.pal = { q: '', idx: 0, inline: true, scope: 'Tudo' };
    const db = this.db, I = this.I, Is = this.Is, pv = this.palVM(), q = this.pal.q, has = C.tokens(q).length > 0;
    const ativos = a => a.filter(x => x.status !== 'Arquivado');
    const SC = [['pessoas', 'Pessoas', 'users', ativos(db.pessoas).length], ['empresas', 'Empresas', 'building', ativos(db.empresas).length], ['edicoes', 'Eventos', 'calendar', db.edicoes.length + (db.edicoes.length === 1 ? ' edição' : ' edições')], ['comunidades', 'Comunidades', 'usersRound', db.comunidades.filter(c => c.status === 'Ativo').length], ['solucoes', 'Soluções', 'package', db.solucoes.filter(x => x.status === 'Ativo').length]];
    const setQ = v => { this.pal.q = v; this.pal.idx = 0; this.render(); };
    return { show: true, q, has, pal: pv, scope: this.pal.scope, scopes: ['Tudo', 'Pessoas', 'Empresas', 'Eventos', 'Comunidades'].map(x => { const n = (this._homeCounts || {})[x] || 0; return { value: x, label: x, count: has ? String(n) : '', on: this.pal.scope === x, disabled: has && !n && x !== 'Tudo' ? true : undefined, onClick: () => { this.pal.scope = x; this.pal.idx = 0; this.render(); this.focus('canis-home-q', 0); } }; }),
      onScope: e => { this.pal.scope = e.target.value; this.pal.idx = 0; this.render(); },
      onQ: e => setQ(e.target.value), clear: () => setQ(''),
      recent: (this.prefs.recentQ || []).map(x => ({ label: x, onClick: () => setQ(x) })), searchIcon: I.search, histIcon: Is.history,
      shortcuts: SC.map(([m, l, ic, n]) => ({ label: l, count: String(n), icon: I[ic], onClick: () => this.go(m) })) };
  };
  P.loginVM = function () { return { step: this.loginStep || 'entrar', enter: () => { this.logged = true; this.lastAuth = Date.now(); this.go('inicio'); this.toast('Bem-vinda, Lia.', { tone: 'info' }); } }; };

  // ---------- modelo de tela ----------
  const NOICONS = new Proxy({}, { get: () => null });
  P.vm = function () {
    this.derive(); const I = this.I || NOICONS, Is = this.Is || NOICONS, Il = this.Il || NOICONS;
    const isLogin = !this.logged || this.r.mod === 'entrar';
    const base = { ready: true, I, Is, Il, live: this.live, isLogin, isShell: !isLogin };
    if (isLogin) return { ...base, login: this.loginVM(), side: { items: [], foot: [] }, top: {}, L: { show: false }, layers: [], pop: { show: false }, pal: { open: false }, cal: { show: false }, toasts: [], notas: { show: false }, dups: { show: false } };
    const isList = LIST_MODS.includes(this.r.mod) && !this.r.code;
    return { ...base, routeKey: this.r.mod + ':' + (this.r.code || ''), login: { step: '' }, side: this.sideVM(), top: this.topVM(), L: isList ? this.listVM() : { show: false }, inicio: this.r.mod === 'inicio' && !this.r.code ? this.inicioVM() : { show: false }, notas: this.r.mod === 'notas' && !this.r.code ? this.notasVM() : { show: false }, dups: this.r.mod === 'duplicados' && !this.r.code ? this.dupsVM() : { show: false }, cfgPage: this.r.mod === 'config' && this.configVM ? this.configVM() : { show: false }, layers: this.layersVM(), pop: this.popVM(), pal: this.palVM(), cal: this.calVM(), toasts: this.toastVM() };
  };
}
