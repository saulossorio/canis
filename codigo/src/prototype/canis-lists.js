// Canis — padrão de lista (6.1): configurações por módulo, filtros, colunas, seleção
export function install(App, K) {
  const { D, C, st, MOD_OF } = K; const P = App.prototype;
  const HL = { background: 'var(--hl)', color: 'inherit', borderRadius: '2px' }, NO = {};
  const parts = (text, toks, s) => { text = text == null ? '' : String(text); const hp = toks && toks.length ? C.hlParts(text, toks) : null; return (hp || [{ t: text, hl: false }]).map(x => ({ t: x.t, s: x.hl ? { ...HL, ...(s || {}) } : (s || NO) })); };
  const T = (text, toks, s) => ({ isText: true, parts: parts(text, toks), textStyle: s || NO });
  const M = text => ({ isText: true, parts: parts(text), textStyle: { color: 'var(--muted-foreground)' } });
  const DT = (iso, empty) => iso ? T(C.fmtDate(iso), null, { fontVariantNumeric: 'tabular-nums' }) : (empty ? M(empty) : T(''));
  const NUM = n => T(n == null ? '' : C.fmtInt(n), null, { fontVariantNumeric: 'tabular-nums' });
  K.cell = { parts, T, M, DT, NUM };
  const lvlLabel = h => h && h.level ? C.LEVELS[h.level].label : '';
  const rank = h => h && h.level ? C.LEVELS[h.level].rank : 0;
  P.lv = function (k) { return (this.db.config.listas[k] || { valores: [] }).valores.filter(v => v.ativo).map(v => v.pt); };
  P.badge = function (label, tone, icon, extra) { return { label, icon: icon ? this.Is[icon] : null, style: st.badge(tone, extra), tab: undefined }; };
  P.relBadges = function (rels) { return [].concat(rels || []).map(r => this.relBadge(r)).filter(Boolean); };
  P.relBadge = function (rel) { const ic = { Evento: 'usersRound', Patrocinador: 'award', Fornecedor: 'briefcase', Parceiro: 'handshake' }[rel]; return rel ? this.badge(rel, rel === 'Patrocinador' ? 'brand' : 'neutral', ic) : null; };
  P.selos = function (eid, max) {
    const m = this.X.selos.get(eid); if (!m) return [];
    const arr = [...m.values()].sort((a, b) => b.year.localeCompare(a.year) || a.label.localeCompare(b.label));
    const shown = max ? arr.slice(0, max) : arr;
    const out = shown.map(s => ({ label: s.label, icon: this.Is.medal, style: st.badge('success'), tab: 0, onEnter: e => this.tip(e, [s.label + ' — calculado pelos eventos:', ...s.eds]), onLeave: () => this.untip() }));
    if (max && arr.length > max) out.push({ label: '+' + (arr.length - max), icon: null, style: st.badge('neutral'), tab: 0, onEnter: e => this.tip(e, arr.slice(max).map(s => s.label + ': ' + s.eds.join(', '))), onLeave: () => this.untip() });
    return out;
  };
  // Grin 3.16: indicadores do registro à esquerda do nome, só com ícone (inativo primeiro, cinza; não contatar, vermelho)
  P.rowLeads = function (r, inativoLabel) { const Is = this.Is, out = []; if (r.status === 'Inativo') out.push({ icon: Is.inativo, title: inativoLabel, style: { display: 'inline-flex', color: 'var(--muted-foreground)' } }); if (r.naoContatar) out.push({ icon: Is.ban, title: 'Não contatar', style: { display: 'inline-flex', color: 'var(--crit-fg)' } }); return out; };
  P.statusBadge = function (r, fem) { if (!r || r.status === 'Ativo') return null; const lab = r.status === 'Inativo' ? (fem ? 'Inativa' : 'Inativo') : (fem ? 'Arquivada' : 'Arquivado'); return this.badge(lab, r.status === 'Inativo' ? 'neutral' : 'atencao', r.status === 'Inativo' ? 'inativo' : 'archive'); };

  // ---------- Pessoas (6.2) ----------
  P.cfg_pessoas = function () {
    const X = this.X, db = this.db, can = this.can, Is = this.Is;
    const vin = p => X.vinc.get(p.id), em = p => { const v = vin(p); return v ? X.emp.get(v.empresaId) : null; };
    const coms = p => db.membros.filter(m => m.pessoaId === p.id && !m.ate).map(m => (db.comunidades.find(c => c.id === m.comunidadeId) || {}).nome).filter(Boolean);
    const pts = p => db.participacoes.filter(x => x.pessoaId === p.id).map(x => ({ ...x, ed: db.edicoes.find(e => e.id === x.edicaoId) })).filter(x => x.ed).sort((a, b) => b.ed.inicio.localeCompare(a.ed.inicio));
    const afl = p => p.afiliacao === 'empresa' ? 'Empresa' : p.afiliacao === 'sem' ? 'Sem empresa' : 'Pendente';
    const exE = (p, f) => { const e = em(p); return e ? (f(e) || '') : ''; };
    return {
      key: 'pessoas', title: 'Pessoas', file: 'pessoas', sing: 'pessoa', plur: 'pessoas', ativo: ['pessoa ativa', 'pessoas ativas'], scope: true, ncAware: true,
      rows: () => db.pessoas.filter(p => p.status !== 'Arquivado'),
      search: p => [this.pname(p), p.email, ...p.emailsAnteriores.map(x => x.email), em(p) && em(p).nome, p.id],
      defaultSort: [{ key: 'nome', dir: 'asc' }],
      cols: [
        { key: 'saude', label: 'Saúde', w: 132, def: true, get: p => -rank(X.h.get(p.id)), cell: p => ({ health: this.healthVM(p.id) }), exp: p => lvlLabel(X.h.get(p.id)), desc: 'Nível mais grave dos problemas do registro (Crítico, Atenção ou Info). Vazio quando não há problemas.' },
        { key: 'nome', label: 'Nome', w: 220, def: true, primary: true, get: p => C.norm(this.pname(p)), cell: (p, t) => ({ ...T(this.pname(p), t, { fontWeight: 500 }), leads: this.rowLeads(p, 'Inativo') }), exp: p => this.pname(p), desc: 'Nome e sobrenome da pessoa.' },
        { key: 'empresa', label: 'Empresa', w: 190, def: true, prob: ['pendente', 'empStatus'], get: p => em(p) ? C.norm(em(p).nome) : p.afiliacao === 'sem' ? '~1' : '~2', cell: (p, t) => { const e = em(p); if (e) return { isLink: true, parts: parts(e.nome, t), onClick: ev => { ev.stopPropagation(); this.open(e.id); } }; if (p.afiliacao === 'sem') return M('Sem empresa'); return { ...T('Pendente', null, { color: 'var(--warn-fg)', fontWeight: 500 }), lead: Is.triangleAlert, leadTitle: 'Vínculo pendente', leadStyle: { display: 'inline-flex', color: 'var(--warn-fg)' } }; }, exp: p => em(p) ? em(p).nome : afl(p), desc: 'Nome comercial da empresa do vínculo atual, ou Sem empresa, ou Pendente.' },
        { key: 'cargo', label: 'Cargo', w: 210, def: true, get: p => C.norm(vin(p) && vin(p).cargo), cell: p => T(vin(p) && vin(p).cargo), exp: p => (vin(p) && vin(p).cargo) || '', desc: 'Cargo no vínculo atual, como a pessoa o descreve.' },
        { key: 'tipo', label: 'Tipo de cargo', w: 124, def: true, get: p => (vin(p) && vin(p).tipo) || '~', cell: p => T(vin(p) && vin(p).tipo), exp: p => (vin(p) && vin(p).tipo) || '', desc: 'Função padronizada do vínculo atual.' },
        { key: 'nivel', label: 'Nível', w: 120, def: true, get: p => (vin(p) && vin(p).nivel) || '9', cell: p => T(D.NIVEL_LABEL[vin(p) && vin(p).nivel] || ''), exp: p => D.NIVEL_LABEL[vin(p) && vin(p).nivel] || '', desc: 'Hierarquia do vínculo atual: 1 C-level, 2 Diretoria, 3 Gerência.' },
        { key: 'email', label: 'E-mail', w: 260, def: true, prob: ['dominio', 'funcao'], get: p => p.email.toLowerCase(), cell: (p, t) => T(p.email, t), exp: p => p.email, desc: 'E-mail atual.' },
        { key: 'celular', label: 'Celular', w: 168, def: true, get: p => p.celular || '~', cell: p => T(C.fmtPhone(p.celular), null, { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }), exp: p => C.fmtPhone(p.celular), desc: 'Celular em formato internacional (inclui WhatsApp). Exportado como texto.' },
        { key: 'verificado', label: 'Verificado em', w: 140, def: true, prob: ['nunca', 'verif4', 'verif2'], get: p => p.verificadoEm || '0', cell: p => DT(p.verificadoEm, 'Nunca verificado'), exp: p => p.verificadoEm ? C.fmtDate(p.verificadoEm) : 'Nunca verificado', desc: 'Última vez que alguém confirmou os dados principais.' },
        { key: 'telefone', label: 'Telefone comercial', w: 168, get: p => p.telefone || '~', cell: p => T(C.fmtPhone(p.telefone), null, { whiteSpace: 'nowrap' }), exp: p => C.fmtPhone(p.telefone), desc: 'Telefone comercial da pessoa. Exportado como texto.' },
        { key: 'linkedin', label: 'LinkedIn', w: 240, get: p => p.linkedin || '~', cell: p => T(p.linkedin.replace('https://www.', '')), exp: p => p.linkedin, desc: 'Endereço do perfil, normalizado.' },
        { key: 'segEmp', label: 'Segmento da empresa', w: 170, get: p => exE(p, e => C.segNomes(e).segmento) || '~', cell: p => T(exE(p, e => C.segNomes(e).segmento)), exp: p => exE(p, e => C.segNomes(e).segmento), desc: 'Segmento da empresa atual, lido da empresa.' },
        { key: 'paisEmp', label: 'País da empresa', w: 140, get: p => exE(p, e => e.pais) || '~', cell: p => T(exE(p, e => e.pais)), exp: p => exE(p, e => e.pais), desc: 'País da empresa atual.' },
        { key: 'relPes', label: 'Relacionamento', w: 190, prob: ['relEmp'], get: p => (p.relacionamento || []).join(', ') || '~', cell: p => ({ badges: this.relBadges(p.relacionamento) }), exp: p => (p.relacionamento || []).join('; '), desc: 'Relacionamento da pessoa com a organizadora. Cada um precisa existir na empresa (RN-PES-012).' },
        { key: 'relEmp', label: 'Relacionamento da empresa', w: 190, get: p => exE(p, e => (e.relacionamento || []).join(', ')) || '~', cell: p => ({ badges: em(p) ? this.relBadges(em(p).relacionamento) : [] }), exp: p => exE(p, e => (e.relacionamento || []).join('; ')), desc: 'Relacionamento da empresa atual com a organizadora.' },
        { key: 'idioma', label: 'Idioma', w: 110, get: p => p.idioma || '~', cell: p => T(p.idioma), exp: p => p.idioma || '', desc: 'Idioma de contato.' },
        { key: 'alcance', label: 'Alcance', w: 120, get: p => p.alcance || '~', cell: p => T(p.alcance), exp: p => p.alcance || '', desc: 'Nacional ou Internacional.' },
        { key: 'genero', label: 'Gênero', w: 150, get: p => p.genero || '~', cell: p => T(p.genero), exp: p => p.genero || '', desc: 'Gênero informado (opcional).' },
        { key: 'status', label: 'Status', w: 110, get: p => p.status, cell: p => T(p.status), exp: p => p.status, desc: 'Ativo ou Inativo.' },
        { key: 'atualizado', label: 'Atualizado em', w: 140, get: p => p.atualizadoEm || '0', cell: p => DT(p.atualizadoEm), exp: p => C.fmtDate(p.atualizadoEm), desc: 'Última alteração de qualquer tipo.' },
        { key: 'naoContatar', label: 'Não contatar', w: 120, get: p => p.naoContatar ? 0 : 1, cell: p => p.naoContatar ? { ...T('Sim'), lead: Is.ban, leadTitle: 'Não contatar', leadStyle: { display: 'inline-flex', color: 'var(--crit-fg)' } } : M('Não'), exp: p => p.naoContatar ? 'Sim' : 'Não', desc: 'Pedido da pessoa para não ser contatada.' },
        { key: 'comunidades', label: 'Comunidades', w: 220, get: p => coms(p).join(', ') || '~', cell: p => T(coms(p).join(', ')), exp: p => coms(p).join(', '), desc: 'Comunidades em que a pessoa é membro hoje.' },
        { key: 'telEmpresa', label: 'Telefone da empresa', w: 170, get: p => exE(p, e => e.telefone) || '~', cell: p => { const t = exE(p, e => C.fmtPhone(e.telefone)); return t ? { ...T(t, null, { whiteSpace: 'nowrap' }), sub: 'da empresa' } : T(''); }, exp: p => exE(p, e => C.fmtPhone(e.telefone)), desc: 'Derivada: telefone lido da empresa atual. Nada é copiado para a pessoa.' },
        { key: 'ultimaPart', label: 'Última participação', w: 230, get: p => (pts(p)[0] && pts(p)[0].ed.inicio) || '0', cell: p => { const x = pts(p)[0]; return x ? { ...T(x.ed.nome), sub: C.fmtDate(x.ed.inicio) + ' · ' + x.papel } : T(''); }, exp: p => { const x = pts(p)[0]; return x ? x.ed.nome : ''; }, desc: 'Derivada: edição mais recente em que a pessoa tem participação.' },
      ],
      filters: [
        { key: 'status', label: 'Status', type: 'list', options: ['Ativo', 'Inativo'], get: p => p.status },
        { key: 'afiliacao', label: 'Afiliação', type: 'list', options: ['Empresa', 'Sem empresa', 'Pendente'], get: afl },
        { key: 'empresa', label: 'Empresa', type: 'list', options: () => db.empresas.filter(e => e.status !== 'Arquivado').map(e => e.nome).sort((a, b) => a.localeCompare(b)), get: p => em(p) ? em(p).nome : null },
        { key: 'segEmp', label: 'Segmento da empresa', type: 'list', options: () => C.segmentos().map(x => x.nome), get: p => exE(p, e => C.segNomes(e).segmento) || null },
        { key: 'paisEmp', label: 'País da empresa', type: 'list', options: D.PAISES.map(x => x.nome), get: p => exE(p, e => e.pais) || null },
        { key: 'relPes', label: 'Relacionamento', type: 'list', options: () => this.lv('relacionamento'), get: p => p.relacionamento || [] },
        { key: 'relEmp', label: 'Relacionamento da empresa', type: 'list', options: () => this.lv('relacionamento'), get: p => exE(p, e => e.relacionamento) || null },
        { key: 'tipo', label: 'Tipo de cargo', type: 'list', options: () => this.lv('tipoCargo'), get: p => (vin(p) && vin(p).tipo) || null },
        { key: 'nivel', label: 'Nível', type: 'list', options: ['1', '2', '3'], labelOf: v => D.NIVEL_LABEL[v], get: p => (vin(p) && vin(p).nivel) || null },
        { key: 'alcance', label: 'Alcance', type: 'list', options: () => this.lv('alcance'), get: p => p.alcance || null },
        { key: 'idioma', label: 'Idioma', type: 'list', options: () => this.lv('idioma'), get: p => p.idioma || null },
        { key: 'genero', label: 'Gênero', type: 'list', options: () => this.lv('genero'), get: p => p.genero || null },
        { key: 'saude', label: 'Saúde: nível', type: 'list', options: ['Crítico', 'Atenção', 'Observação'], get: p => lvlLabel(X.h.get(p.id)) || null },
        { key: 'problema', label: 'Saúde: tipo de problema', type: 'list', options: C.PROB_PESSOA.map(k => C.PROB[k].label), get: p => X.h.get(p.id).problems.map(x => C.PROB[x.key].label) },
        { key: 'verificado', label: 'Verificado em', type: 'date', get: p => p.verificadoEm },
        { key: 'atualizado', label: 'Atualizado em', type: 'date', get: p => p.atualizadoEm },
        { key: 'naoContatar', label: 'Não contatar', type: 'list', options: ['Sim', 'Não'], get: p => p.naoContatar ? 'Sim' : 'Não' },
        { key: 'comunidade', label: 'Comunidade', type: 'list', options: () => db.comunidades.map(c => c.nome), get: coms },
        { key: 'edicao', label: 'Participou da edição', type: 'list', options: () => db.edicoes.map(e => e.nome), get: p => pts(p).map(x => x.ed.nome) },
        { key: 'papelEvento', label: 'Papel em evento', type: 'list', options: () => this.lv('papelEvento'), get: p => [...new Set(pts(p).map(x => x.papel))] },
      ],
      views: [
        { label: 'Todas', f: [] },
        { label: 'Sem empresa', f: [{ key: 'afiliacao', op: 'any', values: ['Sem empresa'] }] },
        { label: 'Críticos', f: [{ key: 'saude', op: 'any', values: ['Crítico'] }] },
        { label: 'Verificados há mais de 2 anos', f: [{ key: 'verificado', op: 'before', value: C.addPeriod(C.todayISO(), -2, 'anos') }] },
      ],
      create: can.edit ? { label: 'Nova pessoa', onClick: () => this.newPessoa() } : null,
      open: p => this.open(p.id),
      rowActions: p => {
        const out = [{ label: 'Ver', icon: 'eye', onClick: () => this.open(p.id) }];
        if (can.edit) out.push({ label: 'Editar', icon: 'pencil', onClick: () => this.editPessoa(p.id) });
        out.push({ group: 'copy', items: [{ label: 'Copiar e-mail', icon: 'mail', onClick: () => this.copy(p.email, 'E-mail') }, { label: 'Copiar link', icon: 'link', onClick: () => this.copy(this.link(p.id), 'Link') }] });
        if (can.edit) out.push(vin(p) ? { label: 'Desvincular', icon: 'unlink', onClick: () => this.dialog('desvincular', { pid: p.id }) } : { label: 'Vincular empresa', icon: 'link', onClick: () => this.dialog('vincular', { pid: p.id }) });
        if (can.edit) out.push({ group: 'more', items: this.moreItems(p.id, true) });
        return out;
      },
      bulk: can.edit ? [
        { label: 'Arquivar', icon: 'archive', onClick: ids => this.dialog('status', { codes: ids, to: 'Arquivado' }) },
        can.export && { label: 'Exportar selecionadas', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'pessoas', ids }) },
        { label: 'Adicionar à edição', icon: 'calendar', onClick: ids => this.dialog('edicaoAdd', { pids: ids }) },
        { label: 'Adicionar à comunidade', icon: 'usersRound', onClick: ids => this.dialog('comunidadeAdd', { pids: ids }) },
      ].filter(Boolean) : (can.export ? [{ label: 'Exportar selecionadas', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'pessoas', ids }) }] : []),
      empty: { module: 'Sem pessoas cadastradas.', moduleAction: can.edit ? { label: 'Criar pessoa', onClick: () => this.newPessoa() } : null, filter: 'Nenhuma pessoa corresponde aos filtros.' },
    };
  };
  P.moreItems = function (code, inList) {
    const mod = MOD_OF(code), r = this.rec(code), can = this.can, items = [];
    if (!r) return items;
    if (can.edit && r.status !== 'Arquivado') {
      if (inList) items.push({ label: 'Verificar todas as áreas', icon: 'circleCheck', onClick: () => this.confirmar(code) });
      if (mod === 'pessoas' && !inList) {
        const v = this.X.vinc.get(code);
        if (v) items.push({ label: 'Trocar de empresa', icon: 'swap', onClick: () => this.dialog('trocar', { pid: code }) }, { label: 'Desvincular', icon: 'unlink', onClick: () => this.dialog('desvincular', { pid: code }) });
        else items.push({ label: 'Vincular empresa', icon: 'link', onClick: () => this.dialog('vincular', { pid: code }) });
        items.push(r.naoContatar ? { label: 'Remover Não contatar', icon: 'ban', onClick: () => this.desmarcarNC(code) } : { label: 'Marcar Não contatar', icon: 'ban', onClick: () => this.dialog('naoContatar', { pid: code }) });
      }
      if (mod === 'empresas' && inList) items.push({ label: 'Adicionar pessoa', icon: 'userPlus', onClick: () => this.dialog('funcionario', { eid: code }) });
      items.push({ sep: true });
      items.push(r.status === 'Inativo' ? { label: 'Reativar', icon: 'reativar', onClick: () => this.setStatus([code], 'Ativo') } : { label: 'Inativar', icon: 'inativo', onClick: () => this.dialog('status', { codes: [code], to: 'Inativo' }) });
      items.push({ label: 'Arquivar', icon: 'archive', danger: true, onClick: () => this.dialog('status', { codes: [code], to: 'Arquivado' }) });
    }
    if (!inList) { if (items.length) items.push({ sep: true }); items.push({ label: 'Copiar link', icon: 'link', onClick: () => this.copy(this.link(code), 'Link') }); }
    if (!inList && mod === 'empresas' && can.authorize && r.status !== 'Arquivado') items.push({ label: 'Domínios de e-mail autorizados', icon: 'shield', onClick: () => this.dialog('dominios', { eid: code }) });
    return items;
  };

  // ---------- Empresas (6.7) ----------
  P.cfg_empresas = function () {
    const X = this.X, db = this.db, can = this.can;
    const cont = e => X.cont.get(e.id) || 0;
    const tipos = e => [...new Set([...X.vinc.values()].filter(v => v.empresaId === e.id && v.tipo && X.pes.get(v.pessoaId) && X.pes.get(v.pessoaId).status === 'Ativo').map(v => v.tipo))].sort();
    const selos = e => [...(X.selos.get(e.id) || new Map()).keys()];
    const identSit = e => e.identND ? 'Não disponível' : !e.ident ? 'Sem identificação' : C.identInvalid(e) ? 'Inválida (migração)' : 'Informada';
    return {
      key: 'empresas', title: 'Empresas', file: 'empresas', sing: 'empresa', plur: 'empresas', ativo: ['empresa ativa', 'empresas ativas'], scope: true,
      rows: () => db.empresas.filter(e => e.status !== 'Arquivado'),
      search: e => [e.nome, e.razao, e.ident, C.fmtIdent(e.idTipo, e.ident), ...(e.dominios || []), e.id],
      defaultSort: [{ key: 'nome', dir: 'asc' }],
      cols: [
        { key: 'saude', label: 'Saúde', w: 132, def: true, get: e => -rank(X.h.get(e.id)), cell: e => ({ health: this.healthVM(e.id) }), exp: e => lvlLabel(X.h.get(e.id)), desc: 'Nível mais grave dos problemas do registro.' },
        { key: 'nome', label: 'Nome comercial', w: 200, def: true, primary: true, get: e => C.norm(e.nome), cell: (e, t) => ({ ...T(e.nome, t, { fontWeight: 500 }), leads: this.rowLeads(e, 'Inativa') }), exp: e => e.nome, desc: 'Nome curto pelo qual a empresa é conhecida.' },
        { key: 'razao', label: 'Razão social', w: 240, def: true, get: e => C.norm(e.razao), cell: (e, t) => T(e.razao, t), exp: e => e.razao || '', desc: 'Nome jurídico registrado.' },
        { key: 'pais', label: 'País', w: 130, def: true, get: e => C.norm(e.pais), cell: e => T(e.pais), exp: e => e.pais, desc: 'País da empresa.' },
        { key: 'ident', label: 'Identificação', w: 200, def: true, prob: ['identND', 'semIdent'], get: e => e.ident || '~', cell: (e, t) => e.identND ? M('Não disponível') : T(C.identLabel(e), t, { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }), exp: e => C.identLabel(e), desc: 'CNPJ com máscara; outros tipos com o nome do tipo antes. Exportado como texto.' },
        { key: 'segmento', label: 'Segmento', w: 170, def: true, prob: ['segAntigo', 'segmentoPelaCnae', 'segmentoDiferenteCnae'], get: e => C.norm(C.segNomes(e).segmento), cell: e => ({ ...T(C.segNomes(e).segmento), warn: e.segmentoRevisar && !e.segmento ? 'Categoria antiga' : '' }), exp: e => C.segNomes(e).segmento, desc: 'Segmento da empresa, um dos 20 de src/lib/segmentos.js.' },
        { key: 'subsegmento', label: 'Subsegmento', w: 220, get: e => C.norm(C.segNomes(e).subsegmento), cell: e => T(C.segNomes(e).subsegmento), exp: e => C.segNomes(e).subsegmento, desc: 'Subsegmento da empresa, dentro do segmento.' },
        { key: 'rel', label: 'Relacionamento', w: 170, def: true, get: e => (e.relacionamento || []).join(', '), cell: e => ({ badges: this.relBadges(e.relacionamento) }), exp: e => (e.relacionamento || []).join('; '), desc: 'Relação com a organizadora fora dos eventos.' },
        { key: 'selos', label: 'Selos', w: 260, def: true, get: e => selos(e).join(',') || '~', cell: e => ({ badges: this.selos(e.id, 2) }), exp: e => selos(e).join(', '), desc: 'Selos derivados dos eventos, um por papel e ano.' },
        { key: 'contatos', label: 'Contatos no Canis', w: 140, def: true, num: true, get: e => cont(e), cell: e => NUM(cont(e)), exp: e => String(cont(e)), desc: 'Pessoas ativas com vínculo atual nesta empresa. Calculado.' },
        { key: 'verificado', label: 'Verificado em', w: 140, def: true, prob: ['nunca', 'verif4', 'verif2'], get: e => e.verificadoEm || '0', cell: e => DT(e.verificadoEm, 'Nunca verificada'), exp: e => e.verificadoEm ? C.fmtDate(e.verificadoEm) : 'Nunca verificada', desc: 'Última vez que alguém confirmou os dados principais.' },
        { key: 'cidade', label: 'Cidade', w: 150, get: e => C.norm(e.cidade), cell: e => T(e.cidade), exp: e => e.cidade || '', desc: 'Cidade do endereço.' },
        { key: 'uf', label: 'UF ou estado', w: 150, get: e => e.uf || '~', cell: e => T(e.uf), exp: e => e.uf || '', desc: 'UF no Brasil; estado ou província nos demais países.' },
        { key: 'porte', label: 'Porte', w: 160, get: e => e.porte || '~', cell: e => e.porte ? { ...T(e.porte), sub: 'Ano ' + e.porteAno } : T(''), exp: e => e.porte ? e.porte + ' (' + e.porteAno + ')' : '', desc: 'Faixa de funcionários informada, com o ano.' },
        { key: 'site', label: 'Site', w: 230, get: e => e.site || '~', cell: e => T((e.site || '').replace(/^https?:\/\//, '')), exp: e => e.site || '', desc: 'Site da empresa.' },
        { key: 'telefone', label: 'Telefone', w: 170, get: e => e.telefone || '~', cell: e => T(C.fmtPhone(e.telefone), null, { whiteSpace: 'nowrap' }), exp: e => C.fmtPhone(e.telefone), desc: 'Telefone da empresa. Exportado como texto.' },
        { key: 'tipos', label: 'Tipos de cargo atuais', w: 180, get: e => tipos(e).join(',') || '~', cell: e => T(tipos(e).join(', ')), exp: e => tipos(e).join(', '), desc: 'Derivada: tipos de cargo dos vínculos atuais. Não é a regra de empresa sem CIO.' },
        { key: 'atualizado', label: 'Atualizado em', w: 140, get: e => e.atualizadoEm || '0', cell: e => DT(e.atualizadoEm), exp: e => C.fmtDate(e.atualizadoEm), desc: 'Última alteração de qualquer tipo.' },
        { key: 'status', label: 'Status', w: 110, get: e => e.status, cell: e => T(e.status === 'Ativo' ? 'Ativa' : 'Inativa'), exp: e => e.status === 'Ativo' ? 'Ativa' : 'Inativa', desc: 'Ativa ou Inativa.' },
      ],
      filters: [
        { key: 'status', label: 'Status', type: 'list', options: ['Ativo', 'Inativo'], labelOf: v => v === 'Ativo' ? 'Ativa' : 'Inativa', get: e => e.status },
        { key: 'pais', label: 'País', type: 'list', options: D.PAISES.map(x => x.nome), get: e => e.pais },
        { key: 'uf', label: 'UF ou estado', type: 'list', options: () => [...new Set(db.empresas.map(e => e.uf).filter(Boolean))].sort(), get: e => e.uf || null },
        { key: 'cidade', label: 'Cidade', type: 'text', get: e => e.cidade },
        { key: 'segmento', label: 'Segmento', type: 'list', options: () => C.segmentos().map(x => x.nome), get: e => C.segNomes(e).segmento || null },
        { key: 'subsegmento', label: 'Subsegmento', type: 'list', options: () => [...new Set(C.segmentos().flatMap(x => x.subs.map(y => y[1])))], get: e => C.segNomes(e).subsegmento || null },
        { key: 'rel', label: 'Relacionamento', type: 'list', options: () => this.lv('relacionamento'), get: e => e.relacionamento },
        { key: 'selo', label: 'Selo de evento', type: 'list', options: () => [...new Set([...X.selos.values()].flatMap(m => [...m.keys()]))].sort().reverse(), get: selos },
        { key: 'porte', label: 'Porte', type: 'list', options: () => this.lv('porte'), get: e => e.porte || null },
        { key: 'contatos', label: 'Contatos no Canis', type: 'number', get: cont },
        { key: 'tipos', label: 'Tipos de cargo atuais', type: 'list', options: () => this.lv('tipoCargo'), get: tipos },
        { key: 'identSit', label: 'Situação da identificação', type: 'list', options: ['Informada', 'Sem identificação', 'Não disponível', 'Inválida (migração)'], get: identSit },
        { key: 'saude', label: 'Saúde: nível', type: 'list', options: ['Crítico', 'Atenção', 'Observação'], get: e => lvlLabel(X.h.get(e.id)) || null },
        { key: 'problema', label: 'Saúde: tipo de problema', type: 'list', options: C.PROB_EMPRESA.map(k => C.PROB[k].label), get: e => X.h.get(e.id).problems.map(x => C.PROB[x.key].label) },
        { key: 'verificado', label: 'Verificado em', type: 'date', get: e => e.verificadoEm },
        { key: 'atualizado', label: 'Atualizado em', type: 'date', get: e => e.atualizadoEm },
      ],
      views: [
        { label: 'Todas', f: [] },
        { label: 'Críticas', f: [{ key: 'saude', op: 'any', values: ['Crítico'] }] },
        { label: 'Verificadas há mais de 2 anos', f: [{ key: 'verificado', op: 'before', value: C.addPeriod(C.todayISO(), -2, 'anos') }] },
        { label: 'Sem contatos no Canis', f: [{ key: 'contatos', op: 'eq', value: '0' }] },
      ],
      create: can.edit ? { label: 'Nova empresa', onClick: () => this.newEmpresa() } : null,
      open: e => this.open(e.id),
      rowActions: e => {
        const out = [{ label: 'Ver', icon: 'eye', onClick: () => this.open(e.id) }];
        if (can.edit) out.push({ label: 'Editar', icon: 'pencil', onClick: () => this.editEmpresa(e.id) });
        out.push({ group: 'copy', items: [{ label: 'Copiar link', icon: 'link', onClick: () => this.copy(this.link(e.id), 'Link') }, e.ident && { label: 'Copiar identificação', icon: 'copy', onClick: () => this.copy(C.fmtIdent(e.idTipo, e.ident), 'Identificação') }] });
        if (can.edit) out.push({ group: 'more', items: this.moreItems(e.id, true) });
        return out;
      },
      bulk: [can.edit && { label: 'Arquivar', icon: 'archive', onClick: ids => this.dialog('status', { codes: ids, to: 'Arquivado' }) }, can.export && { label: 'Exportar selecionadas', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'empresas', ids }) }].filter(Boolean),
      empty: { module: 'Sem empresas cadastradas.', moduleAction: can.edit ? { label: 'Criar empresa', onClick: () => this.newEmpresa() } : null, filter: 'Nenhuma empresa corresponde aos filtros.' },
    };
  };

  // ---------- Revisão (6.10) ----------
  P.cfg_revisao = function () {
    const X = this.X, db = this.db, can = this.can;
    { const s0 = this.ls_('revisao'); if (!s0.f.some(f => f.key === 'modulo')) s0.f.unshift({ key: 'modulo', op: 'any', values: ['Pessoas'] }); } // um módulo sempre escolhido no alto
    const rows = [...db.pessoas.map(p => ({ id: p.id, rec: p, mod: 'Pessoas', name: this.pname(p) })), ...db.empresas.map(e => ({ id: e.id, rec: e, mod: 'Empresas', name: e.nome }))]
      .filter(r => r.rec.status === 'Ativo' && ['critico', 'atencao', 'info'].includes((X.h.get(r.id) || {}).level)).map(r => ({ ...r, status: 'Ativo', h: X.h.get(r.id) })); // com Observação, como no Laika (17/12/2026)
    const probs = r => r.h.problems;
    return {
      key: 'revisao', title: 'Revisão', file: 'revisao', sing: 'registro', plur: 'registros', scope: false, noCreate: true,
      rows: () => rows, search: r => [r.name], defaultSort: [{ key: 'saude', dir: 'asc' }, { key: 'registro', dir: 'asc' }],
      cols: [
        { key: 'saude', label: 'Saúde', w: 132, def: true, get: r => -rank(r.h), cell: r => ({ health: this.healthVM(r.id) }), exp: r => lvlLabel(r.h), desc: 'Nível mais grave.' },
        { key: 'registro', label: 'Registro', w: 230, def: true, primary: true, get: r => C.norm(r.name), cell: (r, t) => ({ isLink: true, parts: parts(r.name, t, { fontWeight: 500 }), onClick: ev => { ev.stopPropagation(); this.open(r.id); } }), exp: r => r.name, desc: 'Nome do registro.' },
        { key: 'modulo', label: 'Módulo', w: 110, def: false, get: r => r.mod, cell: r => T(r.mod), exp: r => r.mod, desc: 'Pessoas ou Empresas.' },
        { key: 'problemas', label: 'Problemas', w: 320, def: false, get: r => probs(r).length, cell: r => ({ badges: probs(r).map(p => this.badge(p.label, p.level, K.LEVEL_ICON[p.level])) }), exp: r => probs(r).map(p => p.label).join('; '), desc: 'Problemas do registro.' },
        { key: 'verificado', label: 'Verificado em', w: 140, def: true, prob: ['nunca', 'verif4', 'verif2'], get: r => r.rec.verificadoEm || '0', cell: r => DT(r.rec.verificadoEm, 'Nunca verificado'), exp: r => C.fmtDate(r.rec.verificadoEm), desc: 'Última verificação.' },
        { key: 'acoes', label: 'Ações rápidas', w: 440, def: true, get: () => 0, cell: r => { const seen = new Set(); const acts = []; for (const p of probs(r)) for (const a of p.actions) if (!seen.has(a)) { seen.add(a); const b = this.probAction(a, r.id, p); if (b) acts.push(b); } return { actions: acts.slice(0, 3) }; }, exp: () => '', desc: '', noExport: true },
      ],
      // O Filtro mostra os mesmos campos da lista do módulo escolhido no alto (Pessoas ou Empresas); Módulo fica oculto, é o próprio seletor
      filters: [
        { key: 'modulo', label: 'Módulo', type: 'list', hidden: true, options: ['Pessoas', 'Empresas'], get: r => r.mod },
        ...['pessoas', 'empresas'].flatMap(m => { const lab = m === 'pessoas' ? 'Pessoas' : 'Empresas'; return this.cfg(m).filters.filter(f => !['problema', 'saude'].includes(f.key)).map(f => ({ ...f, key: m + ':' + f.key, show: () => ((this.ls_('revisao').f.find(x => x.key === 'modulo') || { values: ['Pessoas'] }).values[0] === lab), get: r => r.mod === lab ? f.get(r.rec) : null })); }),
        { key: 'problema', label: 'Tipo de problema', type: 'list', options: [...new Set([...C.PROB_PESSOA, ...C.PROB_EMPRESA])].map(k => C.PROB[k].label), get: r => probs(r).map(p => C.PROB[p.key].label) },
      ],
      views: null, create: null, open: r => this.open(r.id), rowActions: null, bulk: can.edit ? [{ label: 'Verificar tudo', icon: 'circleCheck', onClick: ids => this.confirmarVarios(ids) }, { label: 'Arquivar', icon: 'archive', onClick: ids => this.dialog('status', { codes: ids, to: 'Arquivado' }) }] : [], // seleção como no Laika
      probMenu: true,
      // Como no Laika (D-59): abas por módulo, com a quantidade, no lugar da coluna Módulo e dos botões por nível e por tipo
      summary: () => {
        const s = this.ls_('revisao'); const md = s.f.find(f => f.key === 'modulo');
        const ents = [['Pessoas', 'userRound'], ['Empresas', 'building']].map(([lab, ic]) => { const n = rows.filter(r => r.mod === lab).length; const on = !!(md && md.values[0] === lab); return { label: lab, count: C.fmtInt(n), icon: this.Is[ic], pressed: on ? 'true' : 'false', onClick: () => { if (on) return; const pre = lab === 'Pessoas' ? 'pessoas:' : 'empresas:'; s.f = s.f.filter(f => f.key !== 'modulo' && (!f.key.includes(':') || f.key.startsWith(pre))); s.f.unshift({ key: 'modulo', op: 'any', values: [lab] }); s.page = 1; this.sync(false); this.render(); } }; });
        return { ents };
      },
      empty: { module: 'Nenhum registro precisa de revisão.', filter: 'Nenhum registro corresponde aos filtros.' },
    };
  };

  // ---------- Histórico (06/12/2026, pedido do dono do produto): todas as alterações, das mais novas às mais antigas ----------
  // A migração do Sirius fica de fora: é um registro por cadastro e esconderia as alterações.
  P.cfg_historico = function () {
    const db = this.db, nome = new Map();
    for (const p of db.pessoas) nome.set(p.id, [this.pname(p), 'Pessoas']);
    for (const e of db.empresas) nome.set(e.id, [e.nome, 'Empresas']);
    for (const [arr, mod] of [[db.edicoes, 'Eventos'], [db.comunidades, 'Comunidades'], [db.solucoes, 'Soluções'], [db.series, 'Eventos']]) for (const x of arr || []) nome.set(x.id, [x.nome, mod]);
    const rows = db.historico.filter(h => h.acao !== 'Registro migrado').map(h => { const [n, mod] = nome.get(h.alvo) || [h.alvo, '']; return { id: h.id, h, name: n, mod }; });
    const det = h => [h.campo ? h.campo + ': ' + (h.de || 'vazio') + ' → ' + (h.para || 'vazio') : '', h.detalhe].filter(Boolean).join('. ');
    return {
      key: 'historico', title: 'Histórico', file: 'historico', sing: 'alteração', plur: 'alterações', scope: false, noCreate: true, hasActs: false,
      rows: () => rows, search: r => [r.name, r.h.acao, r.h.usuario, det(r.h)], defaultSort: [{ key: 'em', dir: 'desc' }],
      views: null, create: null, open: r => this.open(r.h.alvo), rowActions: null, bulk: [],
      cols: [
        { key: 'em', label: 'Quando', w: 150, def: true, get: r => r.h.em || '', cell: r => T(C.fmtDateTime(r.h.em), null, { fontVariantNumeric: 'tabular-nums' }), exp: r => C.fmtDateTime(r.h.em), desc: 'Data e hora da alteração.' },
        { key: 'registro', label: 'Registro', w: 220, def: true, primary: true, get: r => C.norm(r.name), cell: (r, t) => ({ isLink: true, parts: parts(r.name, t, { fontWeight: 500 }), onClick: ev => { ev.stopPropagation(); this.open(r.h.alvo); } }), exp: r => r.name, desc: 'Registro alterado.' },
        { key: 'modulo', label: 'Módulo', w: 120, def: true, get: r => r.mod, cell: r => T(r.mod), exp: r => r.mod, desc: 'Módulo do registro.' },
        { key: 'acao', label: 'Ação', w: 190, def: true, get: r => r.h.acao, cell: r => T(r.h.acao), exp: r => r.h.acao, desc: 'O que foi feito.' },
        { key: 'detalhe', label: 'Detalhe', w: 360, def: true, get: r => det(r.h), cell: r => T(det(r.h)), exp: r => det(r.h), desc: 'Campo alterado, valor antes e depois.' },
        { key: 'usuario', label: 'Usuário', w: 160, def: true, get: r => r.h.usuario || '', cell: r => T(r.h.usuario), exp: r => r.h.usuario || '', desc: 'Quem fez a alteração.' },
      ],
      filters: [
        { key: 'modulo', label: 'Módulo', type: 'list', options: ['Pessoas', 'Empresas', 'Eventos', 'Comunidades', 'Soluções'], get: r => r.mod },
        { key: 'usuario', label: 'Usuário', type: 'list', options: () => [...new Set(rows.map(r => r.h.usuario).filter(Boolean))].sort(), get: r => r.h.usuario },
        { key: 'acao', label: 'Ação', type: 'list', options: () => [...new Set(rows.map(r => r.h.acao))].sort(), get: r => r.h.acao },
      ],
    };
  };

  // ---------- Arquivo (6.11) ----------
  P.cfg_arquivo = function () {
    const db = this.db, can = this.can;
    const rows = [...db.pessoas.filter(p => p.status === 'Arquivado').map(p => ({ id: p.id, rec: p, mod: 'Pessoas', name: this.pname(p) })), ...db.empresas.filter(e => e.status === 'Arquivado').map(e => ({ id: e.id, rec: e, mod: 'Empresas', name: e.nome })), ...db.solucoes.filter(s => s.status === 'Arquivado').map(s => ({ id: s.id, rec: s, mod: 'Soluções', name: s.nome }))].map(r => ({ ...r, status: 'Ativo', dias: r.rec.arquivadoEm ? C.daysBetween(r.rec.arquivadoEm, C.todayISO()) : 0 }));
    const faixa = r => r.dias <= 30 ? 'Até 30 dias' : r.dias <= 365 ? 'De 1 a 12 meses' : 'Mais de 12 meses';
    return {
      key: 'arquivo', title: 'Arquivo', file: 'arquivo', sing: 'registro arquivado', plur: 'registros arquivados', scope: false, noCreate: true,
      notice: can.restore ? null : 'Para restaurar um registro, peça a um Gestor.',
      rows: () => rows, search: r => [r.name], defaultSort: [{ key: 'em', dir: 'desc' }],
      cols: [
        { key: 'registro', label: 'Registro', w: 240, def: true, primary: true, get: r => C.norm(r.name), cell: (r, t) => ({ isLink: true, parts: parts(r.name, t, { fontWeight: 500 }), onClick: ev => { ev.stopPropagation(); this.open(r.id); } }), exp: r => r.name, desc: 'Nome do registro.' },
        { key: 'modulo', label: 'Módulo', w: 110, def: true, get: r => r.mod, cell: r => T(r.mod), exp: r => r.mod, desc: 'Módulo do registro.' },
        { key: 'motivo', label: 'Motivo', w: 200, def: true, get: r => r.rec.statusMotivo || '', cell: r => T(r.rec.statusMotivo), exp: r => r.rec.statusMotivo || '', desc: 'Motivo do arquivamento.' },
        { key: 'em', label: 'Arquivado em', w: 150, def: true, get: r => r.rec.arquivadoEm || '', cell: r => T(C.fmtDateTime(r.rec.arquivadoEm), null, { fontVariantNumeric: 'tabular-nums' }), exp: r => C.fmtDateTime(r.rec.arquivadoEm), desc: 'Data e hora do arquivamento.' },
        { key: 'por', label: 'Por', w: 160, def: true, get: r => r.rec.arquivadoPor || '', cell: r => T(r.rec.arquivadoPor), exp: r => r.rec.arquivadoPor || '', desc: 'Quem arquivou.' },
        { key: 'tempo', label: 'Há quanto tempo', w: 220, def: true, get: r => r.dias, cell: r => ({ ...T(C.ago(r.rec.arquivadoEm)), badges: r.dias > 365 ? [this.badge('Mais de 12 meses', 'atencao', 'clock')] : [] }), exp: r => C.ago(r.rec.arquivadoEm), desc: 'Tempo desde o arquivamento. Mais de 12 meses fica destacado para decisão do Administrador.' },
        { key: 'acoes', label: 'Ações', w: 300, def: true, get: () => 0, noExport: true, cell: r => ({ actions: [can.restore && { label: 'Restaurar', icon: this.Is.restore, style: st.btn('outline', 'xs'), title: 'Restaurar ' + r.name, onClick: ev => { ev.stopPropagation(); this.restaurar(r.id); } }, can.delete && r.mod !== 'Soluções' && { label: 'Excluir permanentemente', icon: this.Is.trash, style: st.btn('outline', 'xs', { color: 'var(--crit-fg)' }), title: 'Excluir permanentemente ' + r.name, onClick: ev => { ev.stopPropagation(); this.dialog('excluir', { code: r.id }); } }].filter(Boolean) }), exp: () => '' },
      ],
      filters: [
        { key: 'modulo', label: 'Módulo', type: 'list', options: ['Pessoas', 'Empresas', 'Soluções'], get: r => r.mod },
        { key: 'motivo', label: 'Motivo', type: 'list', options: () => this.lv('motivo'), get: r => r.rec.statusMotivo },
        { key: 'tempo', label: 'Tempo arquivado', type: 'list', options: ['Até 30 dias', 'De 1 a 12 meses', 'Mais de 12 meses'], get: faixa },
      ],
      rowStyle: r => r.dias > 365 ? { boxShadow: 'inset 3px 0 0 var(--warn-solid)' } : null,
      views: null, create: null, open: r => this.open(r.id), rowActions: null, bulk: [can.restore && { label: 'Restaurar', icon: 'restore', onClick: ids => this.restaurarVarios(ids) }].filter(Boolean),
      empty: { module: 'O Arquivo está vazio.', filter: 'Nenhum registro arquivado corresponde aos filtros.' },
    };
  };

  // ---------- Eventos, Comunidades e Soluções (P2) ----------
  P.cfg_edicoes = function () {
    const db = this.db, can = this.can;
    const serie = x => (db.series.find(s => s.id === x.serieId) || {}).nome || '';
    const np = x => db.participacoes.filter(p => p.edicaoId === x.id).length, ne = x => db.empresasEvento.filter(p => p.edicaoId === x.id).length;
    const datas = x => x.inicio === x.fim ? C.fmtDate(x.inicio) : C.fmtDate(x.inicio) + ' a ' + C.fmtDate(x.fim);
    const stTone = { Planejada: 'neutral', Confirmada: 'info', Realizada: 'success', Cancelada: 'critico' };
    return {
      key: 'edicoes', title: 'Eventos', file: 'edicoes', sing: 'edição', plur: 'edições', scope: false, sub: 'edicoes',
      rows: () => db.edicoes, search: x => [x.nome, x.id, x.cidade], defaultSort: [{ key: 'datas', dir: 'desc' }],
      cols: [
        { key: 'edicao', label: 'Edição', w: 260, def: true, primary: true, get: x => C.norm(x.nome), cell: (x, t) => ({ ...T(x.nome, t, { fontWeight: 500 }), sub: x.id }), exp: x => x.nome, desc: 'Nome e código da edição.' },
        { key: 'serie', label: 'Série', w: 200, def: true, get: x => serie(x), cell: x => T(serie(x)), exp: serie, desc: 'Série do evento.' },
        { key: 'datas', label: 'Datas', w: 200, def: true, get: x => x.inicio, cell: x => T(datas(x), null, { fontVariantNumeric: 'tabular-nums' }), exp: datas, desc: 'Início e fim.' },
        { key: 'local', label: 'Cidade e país', w: 180, def: true, get: x => C.norm(x.cidade), cell: x => T([x.cidade, x.pais].filter(Boolean).join(', ')), exp: x => [x.cidade, x.pais].filter(Boolean).join(', '), desc: 'Cidade e país.' },
        { key: 'formato', label: 'Formato', w: 120, def: true, get: x => x.formato, cell: x => T(x.formato), exp: x => x.formato, desc: 'Presencial, Online ou Híbrido.' },
        { key: 'status', label: 'Status da edição', w: 150, def: true, get: x => x.status, cell: x => ({ badges: [this.badge(x.status, stTone[x.status])] }), exp: x => x.status, desc: 'Planejada, Confirmada, Realizada ou Cancelada.' },
        { key: 'part', label: 'Participantes', w: 120, def: true, num: true, get: np, cell: x => NUM(np(x)), exp: x => String(np(x)), desc: 'Número de participações.' },
        { key: 'emps', label: 'Empresas', w: 110, def: true, num: true, get: ne, cell: x => NUM(ne(x)), exp: x => String(ne(x)), desc: 'Empresas com papel na edição.' },
      ],
      filters: [
        { key: 'serie', label: 'Série', type: 'list', options: () => db.series.map(s => s.nome), get: serie },
        { key: 'ano', label: 'Ano', type: 'list', options: () => [...new Set(db.edicoes.map(x => x.inicio.slice(0, 4)))].sort().reverse(), get: x => x.inicio.slice(0, 4) },
        { key: 'cidade', label: 'Cidade', type: 'list', options: () => [...new Set(db.edicoes.map(x => x.cidade).filter(Boolean))].sort(), get: x => x.cidade || null },
        { key: 'formato', label: 'Formato', type: 'list', options: () => this.lv('formato'), get: x => x.formato },
        { key: 'status', label: 'Status da edição', type: 'list', options: () => this.lv('statusEdicao'), get: x => x.status },
      ],
      views: null, create: can.edit ? { label: 'Nova edição', onClick: () => this.pushForm('edicaoForm', this.init_edicaoForm(), 'nome') } : null, open: x => this.open(x.id), rowActions: null, bulk: [can.export && { label: 'Exportar selecionados', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'edicoes', ids }) }].filter(Boolean),
      empty: { module: 'Sem edições cadastradas.', filter: 'Nenhuma edição corresponde aos filtros.' },
    };
  };
  P.cfg_series = function () {
    const db = this.db, can = this.can; const eds = s => db.edicoes.filter(x => x.serieId === s.id).sort((a, b) => b.inicio.localeCompare(a.inicio));
    return {
      key: 'series', title: 'Eventos', file: 'series', sing: 'série', plur: 'séries', scope: false, sub: 'series',
      rows: () => db.series, search: s => [s.nome, s.id], defaultSort: [{ key: 'nome', dir: 'asc' }],
      cols: [
        { key: 'nome', label: 'Série', w: 260, def: true, primary: true, get: s => C.norm(s.nome), cell: (s, t) => T(s.nome, t, { fontWeight: 500 }), exp: s => s.nome, desc: 'Nome da série.' },
        { key: 'n', label: 'Edições', w: 110, def: true, num: true, get: s => eds(s).length, cell: s => NUM(eds(s).length), exp: s => String(eds(s).length), desc: 'Número de edições.' },
        { key: 'ultima', label: 'Última edição', w: 280, def: true, get: s => (eds(s)[0] || {}).inicio || '', cell: s => eds(s)[0] ? { ...T(eds(s)[0].nome), sub: C.fmtDate(eds(s)[0].inicio) + ' · ' + eds(s)[0].status } : T(''), exp: s => (eds(s)[0] || {}).nome || '', desc: 'Edição mais recente.' },
      ],
      filters: [], views: null, create: can.edit ? { label: 'Nova série', onClick: () => this.dialog('serieForm', {}) } : null, open: s => this.open(s.id), rowActions: null, bulk: [can.export && { label: 'Exportar selecionados', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'series', ids }) }].filter(Boolean),
      empty: { module: 'Sem séries.', filter: 'Nenhuma série corresponde aos filtros.' },
    };
  };
  P.cfg_premios = function () {
    const db = this.db, can = this.can; const ed = p => (db.edicoes.find(x => x.id === p.edicaoId) || {}).nome || '';
    const quem = p => p.premiados.map(x => ({ id: x.id, nome: this.title(x.id) }));
    return {
      key: 'premios', title: 'Eventos', file: 'premios', sing: 'prêmio', plur: 'prêmios', scope: false, sub: 'premios',
      rows: () => db.premios, search: p => [p.nome, p.categoria, ...quem(p).map(x => x.nome)], defaultSort: [{ key: 'ano', dir: 'desc' }],
      cols: [
        { key: 'nome', label: 'Prêmio', w: 220, def: true, primary: true, get: p => C.norm(p.nome), cell: (p, t) => T(p.nome, t, { fontWeight: 500 }), exp: p => p.nome, desc: 'Nome do prêmio.' },
        { key: 'categoria', label: 'Categoria', w: 220, def: true, get: p => C.norm(p.categoria), cell: p => T(p.categoria), exp: p => p.categoria || '', desc: 'Categoria.' },
        { key: 'ano', label: 'Ano', w: 90, def: true, num: true, get: p => p.ano, cell: p => T(String(p.ano), null, { fontVariantNumeric: 'tabular-nums' }), exp: p => String(p.ano), desc: 'Ano.' },
        { key: 'edicao', label: 'Edição', w: 230, def: true, get: ed, cell: p => T(ed(p)), exp: ed, desc: 'Edição (opcional).' },
        { key: 'premiado', label: 'Premiado', w: 240, def: true, get: p => quem(p).map(x => x.nome).join(','), cell: p => { const q = quem(p)[0]; return q ? { isLink: true, parts: parts(q.nome), onClick: ev => { ev.stopPropagation(); this.open(q.id); }, sub: MOD_OF(q.id) === 'pessoas' ? 'Pessoa' : 'Empresa' } : T(''); }, exp: p => quem(p).map(x => x.nome).join(', '), desc: 'Pessoa ou empresa premiada.' },
      ],
      filters: [{ key: 'ano', label: 'Ano', type: 'list', options: () => [...new Set(db.premios.map(p => String(p.ano)))].sort().reverse(), get: p => String(p.ano) }],
      views: null, create: can.edit ? { label: 'Novo prêmio', onClick: () => this.dialog('premioForm', {}) } : null,
      open: p => can.edit ? this.dialog('premioForm', { id: p.id }) : (p.premiados[0] && this.open(p.premiados[0].id)), rowActions: null, bulk: [can.export && { label: 'Exportar selecionados', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'premios', ids }) }].filter(Boolean),
      empty: { module: 'Sem prêmios.', filter: 'Nenhum prêmio corresponde aos filtros.' },
    };
  };
  P.cfg_comunidades = function () {
    const db = this.db, can = this.can; const n = c => db.membros.filter(m => m.comunidadeId === c.id && !m.ate && this.X.pes.get(m.pessoaId) && this.X.pes.get(m.pessoaId).status !== 'Arquivado').length;
    return {
      key: 'comunidades', title: 'Comunidades', file: 'comunidades', sing: 'comunidade', plur: 'comunidades', scope: false,
      rows: () => db.comunidades, search: c => [c.nome, c.id, c.responsavel], defaultSort: [{ key: 'nome', dir: 'asc' }],
      cols: [
        { key: 'nome', label: 'Comunidade', w: 280, def: true, primary: true, get: c => C.norm(c.nome), cell: (c, t) => T(c.nome, t, { fontWeight: 500 }), exp: c => c.nome, desc: 'Nome da comunidade.' },
        { key: 'resp', label: 'Responsável', w: 180, def: true, get: c => c.responsavel, cell: c => T(c.responsavel), exp: c => c.responsavel, desc: 'Usuário responsável.' },
        { key: 'membros', label: 'Membros atuais', w: 140, def: true, num: true, get: n, cell: c => NUM(n(c)), exp: c => String(n(c)), desc: 'Membros sem data de fim.' },
        { key: 'status', label: 'Status', w: 110, def: true, get: c => c.status, cell: c => T(c.status === 'Ativo' ? 'Ativa' : 'Inativa'), exp: c => c.status === 'Ativo' ? 'Ativa' : 'Inativa', desc: 'Status.' },
      ],
      filters: [{ key: 'resp', label: 'Responsável', type: 'list', options: () => [...new Set(db.comunidades.map(c => c.responsavel))], get: c => c.responsavel }],
      views: null, create: can.edit ? { label: 'Nova comunidade', onClick: () => this.dialog('comunidadeForm', {}) } : null, open: c => this.open(c.id), rowActions: null, bulk: [can.export && { label: 'Exportar selecionados', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'comunidades', ids }) }].filter(Boolean),
      empty: { module: 'Sem comunidades.', filter: 'Nenhuma comunidade corresponde aos filtros.' },
    };
  };
  // Dados financeiros: todos os valores, de todas as empresas, numa lista só (como a tabela do Laika, D-59). Um valor por empresa, métrica e ano (D-17)
  P.cfg_financeiro = function () {
    const db = this.db, X = this.X, can = this.can; const e = f => X.emp.get(f.empresaId) || {};
    const rank = h => h && h.level ? { critico: 3, atencao: 2, info: 1 }[h.level] : 0, lvlLabel = h => h && h.level ? C.LEVELS[h.level].label : '';
    const confTone = c => c === 'Alta' ? 'success' : c === 'Média' ? 'info' : 'atencao';
    // Ranking por país (decisão de 17/12/2026): um país sempre escolhido, e a posição conta só as empresas que passam pelos filtros
    // (país, UF, cidade, segmento...), na mesma métrica, ano e país. Assim não se comparam moedas diferentes.
    { const s0 = this.ls_('financeiro'); if (!s0.f.some(f => f.key === 'pais')) s0.f.unshift({ key: 'pais', op: 'any', values: ['Brasil'] }); }
    let posM = null; const cfgRef = {};
    const posOf = id => { if (!posM) { posM = new Map(); const s0 = this.ls_('financeiro'), g = new Map(); let rows = db.financeiro.filter(f => e(f).status && e(f).status !== 'Arquivado'); for (const f of s0.f) { const def = cfgRef.filters.find(d => d.key === f.key); if (def) rows = rows.filter(r => C.matchFilter(def.get(r), f, def.type)); } for (const f of rows) { const k = f.metrica + '|' + f.ano + '|' + e(f).pais; if (!g.has(k)) g.set(k, []); g.get(k).push(f); } for (const arr of g.values()) arr.sort((a, b) => b.valor - a.valor).forEach((f, i) => posM.set(f.id, i + 1)); } return posM.get(id); };
    const pos = { get: posOf };
    const cfg = {
      key: 'financeiro', title: 'Ranking', file: 'ranking', sing: 'valor', plur: 'valores', scope: false,
      // Ranking (D-59 item 41): posição de cada valor entre as empresas, na mesma métrica e no mesmo ano
      rows: () => db.financeiro.filter(f => e(f).status && e(f).status !== 'Arquivado'),
      search: f => [e(f).nome, e(f).razao, f.metrica, String(f.ano), f.empresaId], defaultSort: [{ key: 'posicao', dir: 'asc' }],
      cols: [
        { key: 'posicao', label: 'Posição', w: 96, def: true, num: true, get: f => pos.get(f.id) || 999, cell: f => T(pos.get(f.id) ? pos.get(f.id) + 'º' : '—', null, { fontVariantNumeric: 'tabular-nums', fontWeight: 600 }), exp: f => String(pos.get(f.id) || ''), desc: 'Posição da empresa entre as que passam pelos filtros, no mesmo país, métrica e ano, do maior para o menor.' },
        { key: 'empresa', label: 'Empresa', w: 220, def: true, primary: true, get: f => C.norm(e(f).nome), cell: f => ({ isLink: true, parts: parts(e(f).nome, null, { fontWeight: 500 }), onClick: ev => { ev.stopPropagation(); this.open(f.empresaId, { tab: 'financeiro' }); } }), exp: f => e(f).nome, desc: 'Empresa do valor. Abre a aba Dados financeiros da empresa.' },
        { key: 'valor', label: 'Valor', w: 190, def: true, num: true, get: f => f.valor, cell: f => T(C.fmtNum(f.valor), null, { fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }), exp: f => String(f.valor), desc: 'Valor na moeda da coluna Moeda.' },
        { key: 'moeda', label: 'Moeda', w: 100, def: true, prob: ['finMoeda'], get: f => f.moeda, cell: f => T(f.moeda), exp: f => f.moeda, desc: 'Moeda do valor. O normal é a moeda do país da empresa.' },
        { key: 'metrica', label: 'Métrica', w: 180, def: true, get: f => C.norm(f.metrica), cell: f => T(f.metrica), exp: f => f.metrica, desc: 'O que o valor mede.' },
        { key: 'ano', label: 'Ano', w: 90, def: true, num: true, prob: ['finAno'], get: f => f.ano, cell: f => T(String(f.ano), null, { fontVariantNumeric: 'tabular-nums' }), exp: f => String(f.ano), desc: 'Ano do valor. Um valor por empresa, métrica e ano.' },
        { key: 'pais', label: 'País', w: 130, def: true, get: f => C.norm(e(f).pais), cell: f => T(e(f).pais), exp: f => e(f).pais, desc: 'País da empresa. Define a moeda esperada.' },
        { key: 'uf', label: 'UF ou estado', w: 130, get: f => e(f).uf || '~', cell: f => T(e(f).uf), exp: f => e(f).uf || '', desc: 'UF da empresa no Brasil; estado ou província nos demais países.' },
        { key: 'cidade', label: 'Cidade', w: 150, get: f => C.norm(e(f).cidade), cell: f => T(e(f).cidade), exp: f => e(f).cidade || '', desc: 'Cidade da empresa.' },
        { key: 'segmento', label: 'Segmento', w: 170, get: f => C.norm(C.segNomes(e(f)).segmento), cell: f => T(C.segNomes(e(f)).segmento), exp: f => C.segNomes(e(f)).segmento, desc: 'Segmento da empresa.' },
        { key: 'porte', label: 'Porte', w: 150, get: f => e(f).porte || '~', cell: f => T(e(f).porte), exp: f => e(f).porte || '', desc: 'Faixa de funcionários da empresa.' },
        { key: 'confianca', label: 'Confiança', w: 120, def: true, get: f => ({ Alta: 3, Média: 2, Baixa: 1 })[f.confianca] || 0, cell: f => ({ badges: [this.badge(f.confianca, confTone(f.confianca))] }), exp: f => f.confianca, desc: 'Quanto confiamos no valor.' },
        { key: 'fonte', label: 'Fonte', w: 190, get: f => C.norm(f.fonte), cell: f => T(f.fonte), exp: f => f.fonte, desc: 'De onde veio o valor.' },
        { key: 'saude', label: 'Saúde', w: 132, get: f => -rank(X.h.get(f.id)), cell: f => ({ health: this.healthVM(f.id) }), exp: f => lvlLabel(X.h.get(f.id)), desc: 'Nível mais grave dos problemas do valor.' },
        { key: 'obs', label: 'Observações', w: 240, get: f => f.obs || '~', cell: f => f.obs ? T(f.obs) : M('—'), exp: f => f.obs || '', desc: 'Observações sobre o valor.' },
      ],
      filters: [
        { key: 'metrica', label: 'Métrica', type: 'list', options: () => [...new Set(db.financeiro.map(f => f.metrica))].sort(), get: f => f.metrica },
        { key: 'ano', label: 'Ano', type: 'number', get: f => f.ano },
        { key: 'empresa', label: 'Empresa', type: 'list', options: () => [...new Set(db.financeiro.map(f => e(f).nome).filter(Boolean))].sort(), get: f => e(f).nome },
        { key: 'pais', label: 'País', type: 'list', options: D.PAISES.map(x => x.nome), get: f => e(f).pais },
        { key: 'uf', label: 'UF ou estado', type: 'list', options: () => [...new Set(db.empresas.map(x => x.uf).filter(Boolean))].sort(), get: f => e(f).uf || null },
        { key: 'cidade', label: 'Cidade', type: 'list', options: () => [...new Set(db.empresas.map(x => x.cidade).filter(Boolean))].sort(), get: f => e(f).cidade || null },
        { key: 'segmento', label: 'Segmento', type: 'list', options: () => C.segmentos().map(x => x.nome), get: f => C.segNomes(e(f)).segmento || null },
        { key: 'porte', label: 'Porte', type: 'list', options: () => this.lv('porte'), get: f => e(f).porte || null },
        { key: 'moeda', label: 'Moeda', type: 'list', options: D.MOEDAS, get: f => f.moeda },
        { key: 'fonte', label: 'Fonte', type: 'list', options: () => [...new Set(db.financeiro.map(f => f.fonte))].sort(), get: f => f.fonte },
        { key: 'confianca', label: 'Confiança', type: 'list', options: ['Alta', 'Média', 'Baixa'], get: f => f.confianca },
        { key: 'saude', label: 'Saúde: nível', type: 'list', options: ['Crítico', 'Atenção'], get: f => lvlLabel(X.h.get(f.id)) || null },
        { key: 'problema', label: 'Saúde: tipo de problema', type: 'list', options: C.PROB_FIN.map(k => C.PROB[k].label), get: f => X.h.get(f.id).problems.map(x => C.PROB[x.key].label) },
      ],
      views: [
        { label: 'Todos', f: [] },
        { label: 'Com problema', f: [{ key: 'saude', op: 'any', values: ['Crítico', 'Atenção'] }] },
        { label: 'Confiança baixa', f: [{ key: 'confianca', op: 'any', values: ['Baixa'] }] },
      ],
      create: null, open: f => this.open(f.empresaId, { tab: 'financeiro' }),
      rowActions: f => [{ label: 'Ver empresa', icon: 'eye', onClick: () => this.open(f.empresaId, { tab: 'financeiro' }) }, can.edit && { label: 'Editar valor', icon: 'pencil', onClick: () => this.dialog('financeiro', { eid: f.empresaId, id: f.id }) }].filter(Boolean),
      bulk: [can.export && { label: 'Exportar selecionados', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'financeiro', ids }) }].filter(Boolean),
      empty: { module: 'Sem dados financeiros. O cadastro fica na aba Dados financeiros da empresa.', filter: 'Nenhum valor corresponde aos filtros.' },
    };
    cfgRef.filters = cfg.filters; return cfg;
  };
  P.cfg_solucoes = function () {
    const db = this.db, X = this.X, can = this.can; const e = s => X.emp.get(s.empresaId) || {};
    return {
      key: 'solucoes', title: 'Soluções', file: 'solucoes', sing: 'solução', plur: 'soluções', scope: false,
      rows: () => db.solucoes.filter(s => s.status === 'Ativo' && e(s).status === 'Ativo'), search: s => [s.nome], defaultSort: [{ key: 'nome', dir: 'asc' }],
      cols: [
        { key: 'nome', label: 'Solução', w: 240, def: true, primary: true, get: s => C.norm(s.nome), cell: (s, t) => T(s.nome, t, { fontWeight: 500 }), exp: s => s.nome, desc: 'Nome da solução.' },
        { key: 'empresa', label: 'Empresa', w: 200, def: true, get: s => C.norm(e(s).nome), cell: s => ({ isLink: true, parts: parts(e(s).nome), onClick: ev => { ev.stopPropagation(); this.open(s.empresaId, { tab: 'solucoes' }); } }), exp: s => e(s).nome, desc: 'Empresa que oferece a solução.' },
        { key: 'categoria', label: 'Categoria', w: 200, def: true, get: s => s.categoria || '~', cell: s => T(s.categoria), exp: s => s.categoria || '', desc: 'Categoria (valores de exemplo).' },
        { key: 'descricao', label: 'Descrição', w: 300, def: true, get: s => s.descricao || '~', cell: s => s.descricao ? T(s.descricao) : M('—'), exp: s => s.descricao || '', desc: 'Descrição curta.' },
        { key: 'status', label: 'Status', w: 100, def: true, get: s => s.status, cell: s => T('Ativa'), exp: () => 'Ativa', desc: 'Status.' },
      ],
      filters: [
        { key: 'categoria', label: 'Categoria', type: 'list', options: () => this.lv('categoriaSolucao'), get: s => s.categoria || null },
        { key: 'empresa', label: 'Empresa', type: 'list', options: () => [...new Set(db.solucoes.map(s => e(s).nome).filter(Boolean))].sort(), get: s => e(s).nome },
        { key: 'pais', label: 'País da empresa', type: 'list', options: D.PAISES.map(x => x.nome), get: s => e(s).pais || null },
        { key: 'paisEmp', label: 'País da empresa', type: 'list', options: D.PAISES.map(x => x.nome), get: s => e(s).pais },
      ],
      views: null, create: null, open: s => this.open(s.empresaId, { tab: 'solucoes' }), rowActions: null, bulk: [can.export && { label: 'Exportar selecionados', icon: 'download', onClick: ids => this.dialog('exportar', { mod: 'solucoes', ids }) }, can.edit && { label: 'Arquivar', icon: 'archive', onClick: ids => this.dialog('status', { codes: ids, to: 'Arquivado' }) }].filter(Boolean),
      empty: { module: 'Sem soluções. O cadastro fica na aba Soluções da empresa.', filter: 'Nenhuma solução corresponde aos filtros.' },
    };
  };

  // ---------- motor da lista ----------
  P.colPrefs = function (mod, cfg) {
    const c = this.prefs.cols[mod] || {}; const keys = cfg.cols.map(x => x.key);
    const order = (c.order || []).filter(k => keys.includes(k)); for (const k of keys) if (!order.includes(k)) order.push(k);
    const vis = { ...Object.fromEntries(cfg.cols.map(x => [x.key, !!x.def])), ...(c.vis || {}) };
    return { order, vis, w: c.w || {} };
  };
  P.computeList = function (mod, cfg, s, opts = {}) {
    let rows = cfg.rows();
    const hasStatus = s.f.some(f => f.key === 'status');
    if (!opts.full) for (const f of s.f) { const def = cfg.filters.find(d => d.key === f.key); if (def) rows = rows.filter(r => C.matchFilter(def.get(r), f, def.type)); }
    const toks = !opts.full && s.q.trim().length >= 2 ? C.tokens(s.q) : [];
    if (toks.length) rows = rows.filter(r => { const hay = C.norm(cfg.search(r).filter(Boolean).join(' ')); return toks.every(t => hay.includes(t)); });
    const sort = s.sort.length ? s.sort : cfg.defaultSort; const cols = Object.fromEntries(cfg.cols.map(c => [c.key, c]));
    const cmp = (a, b) => { for (const o of sort) { const c = cols[o.key]; if (!c) continue; let x = c.get(a), y = c.get(b); if (typeof x === 'string' || typeof y === 'string') { x = String(x ?? ''); y = String(y ?? ''); } const r = x < y ? -1 : x > y ? 1 : 0; if (r) return o.dir === 'desc' ? -r : r; } return 0; };
    rows = rows.slice().sort(cmp);
    return { rows, toks };
  };
  P.countLine = function (cfg, s, n) {
    return C.countText(n, cfg.sing, cfg.plur);
  };
  P.loading = function () { return Date.now() < this.loadingUntil; };
  P.startLoad = function (ms = 260) { this.loadingUntil = Date.now() + ms; setTimeout(() => this.render(), ms + 10); };
  P.setSearch = function (mod, v) {
    const s = this.ls_(mod); s.qIn = v; clearTimeout(this._qT); this.render();
    this._qT = setTimeout(() => { const q = v.trim().length >= 2 ? v : ''; if (q !== s.q) { s.q = q; s.page = 1; s.sel = new Set(); s.selAll = false; this.startLoad(); this.sync(false); } this.render(); }, 300);
  };
  P.listVM = function () {
    const mod = this.r.mod, cfg = this.cfg(mod), s = this.ls_(mod), can = this.can, Is = this.Is, I = this.I;
    const { rows, toks } = this.computeList(mod, cfg, s); const total = rows.length;
    const pages = Math.max(1, Math.ceil(total / s.size)); if (s.page > pages) s.page = pages;
    const pageRows = rows.slice((s.page - 1) * s.size, s.page * s.size);
    const cp = this.colPrefs(mod, cfg);
    const visCols = cp.order.map(k => cfg.cols.find(c => c.key === k)).filter(c => c && cp.vis[c.key]);
    const selectable = (cfg.bulk || []).length > 0; const sel = s.sel;
    const pidx = Math.max(0, visCols.findIndex(c => c.primary));
    // Coluna de número nunca fica mais estreita que o maior valor da página: cortado, o número vira outro (06/12/2026)
    const minNum = c => { if (!c.num || !c.exp) return 0; let n = c.label.length + 4; for (const r of pageRows) { const t = c.cell(r) || {}; const txt = (t.parts || []).map(x => x.t || '').join('') || String(c.exp(r) || ''); if (txt.length > n) n = txt.length; } return Math.ceil(n * 8.2) + 32; };
    const largura = c => Math.max(cp.w[c.key] || c.w, minNum(c));
    let left = selectable ? 44 : 0; const lefts = visCols.map((c, i) => { const w = largura(c); const l = left; left += w; return i <= pidx ? l : null; });
    const sort = s.sort;
    // Problemas por coluna (como no Laika): a célula com problema fica marcada e o cabeçalho mostra quantas linhas filtradas têm
    const X = this.X, probsOf = r => ((X.h.get(r.id) || {}).problems || []), RANKL = { critico: 2, atencao: 1 };
    const probLvl = (r, keys) => { let best = null; for (const p of probsOf(r)) if (keys.includes(p.key) && RANKL[p.level] && (!best || RANKL[p.level] > RANKL[best])) best = p.level; return best; };
    const probFilter = cfg.filters.find(f => f.key === 'problema');
    const addProbFilter = keys => { const labs = keys.map(k => C.PROB[k].label); const i = s.f.findIndex(f => f.key === 'problema'); if (i >= 0) s.f.splice(i, 1); s.f.push({ key: 'problema', op: 'any', values: labs }); s.page = 1; this.startLoad(); this.sync(false); this.render(); };
    const columns = visCols.map((c, i) => {
      const w = largura(c);
      let probCount = null; if (c.prob) { let n = 0, lv = null; for (const r of rows) { const l = probLvl(r, c.prob); if (l) { n++; if (!lv || RANKL[l] > RANKL[lv]) lv = l; } } if (n) probCount = { n: C.fmtInt(n), style: { ...st.badge(lv), height: '20px', padding: '0 7px', cursor: probFilter ? 'pointer' : 'default', fontFamily: 'inherit' }, title: n + (n === 1 ? ' linha com problema' : ' linhas com problemas') + ' nesta coluna' + (probFilter ? '. O clique filtra.' : ''), onClick: probFilter ? e => { e.stopPropagation(); addProbFilter(c.prob); } : undefined }; } const si = sort.findIndex(o => o.key === c.key); const so = si >= 0 ? sort[si] : null;
      return {
        key: c.noExport ? undefined : c.key, num: c.num ? 'numeric' : undefined, label: c.label, ariaSort: so ? (so.dir === 'asc' ? 'ascending' : 'descending') : undefined, sortIcon: so ? (so.dir === 'asc' ? Is.arrowUp : Is.arrowDown) : Is.arrowUpDown, sortN: so && sort.length > 1 ? String(si + 1) : '',
        // Grin (D-59): fonte, altura, recuo e cores vêm de .table th; aqui só largura, coluna fixa e alinhamento
        thStyle: { width: w + 'px', minWidth: w + 'px', maxWidth: w + 'px', position: 'sticky', top: 0, left: lefts[i] != null ? lefts[i] + 'px' : undefined, zIndex: lefts[i] != null ? 4 : 3, textAlign: c.num ? 'right' : 'left', boxShadow: i === pidx ? 'inset -1px 0 0 var(--border)' : undefined },
        headStyle: { position: 'relative', display: 'flex', alignItems: 'center', gap: '4px', minWidth: 0, justifyContent: c.num ? 'flex-end' : 'flex-start' },
        onSort: e => { const add = e.shiftKey; const cur = s.sort.find(o => o.key === c.key); if (!add) s.sort = cur ? (cur.dir === 'asc' ? [{ key: c.key, dir: 'desc' }] : []) : [{ key: c.key, dir: 'asc' }]; else { if (cur) { if (cur.dir === 'asc') cur.dir = 'desc'; else s.sort = s.sort.filter(o => o !== cur); } else s.sort.push({ key: c.key, dir: 'asc' }); } this.sync(false); this.render(); },
        sortLabel: 'Ordenar por ' + c.label, sortTitle: 'Ordenar por ' + c.label + '. Shift+clique soma uma ordenação secundária.',
        onResize: e => this.startResize(e, mod, c.key, w), onAutoFit: e => this.autoFit(e, mod, c.key), probCount,
      };
    });
    // Células marcadas como numa planilha (Grin, table[data-cells]; igual ao Laika). Com permissão de exportar, a coluna marcada cobre
    // todas as linhas dos filtros; sem ela, só as da página, para a cópia não valer como exportação
    const base = can.export ? (s.page - 1) * s.size : 0;
    this._cells = { mod, cfg, s, all: can.export, rows: can.export ? rows : pageRows, cols: Object.fromEntries(visCols.map(c => [c.key, c])), key: JSON.stringify([mod, s.q, s.f, s.sort, can.export ? 0 : s.page, visCols.map(c => c.key)]) };
    const rowsVM = pageRows.map((r, ri) => {
      const isSel = s.selAll || sel.has(r.id), hov = this.hover === r.id || this.focusRow === r.id || (!!this.pop && this.menuRow === r.id); // com o menu da linha aberto, a linha continua marcada
      const bg = isSel ? 'var(--row-selected)' : hov ? 'var(--row-hover)' : 'var(--surface)';
      const extra = cfg.rowStyle ? cfg.rowStyle(r) : null;
      const cells = visCols.map((c, i) => { let cv = c.cell(r, toks) || {}; if (i === pidx && cfg.open && cv.parts && !cv.isLink) cv = { ...cv, isText: false, isLink: true, linkStyle: { color: 'inherit' }, onClick: ev => { ev.stopPropagation(); cfg.open(r); } }; /* o nome abre o registro */ const pl = c.prob ? probLvl(r, c.prob) : null; return { ...cv, num: c.num ? 'true' : undefined, value: this.cellText(c, r), tdCls: pl === 'critico' ? 'cell-crit' : pl === 'atencao' ? 'cell-warn' : undefined, tdStyle: { '--canis-td': bg, textAlign: c.num ? 'right' : 'left', position: lefts[i] != null ? 'sticky' : undefined, left: lefts[i] != null ? lefts[i] + 'px' : undefined, zIndex: lefts[i] != null ? 1 : undefined, boxShadow: i === pidx ? 'inset -1px 0 0 var(--border)' : (i === 0 && extra ? extra.boxShadow : undefined), maxWidth: largura(c) + 'px', overflow: 'hidden' } }; });
      return {
        id: r.id, cells, selected: isSel, selLabel: 'Selecionar ' + (r.name || this.title(r.id)),
        onSel: e => { e.stopPropagation(); if (s.selAll) { s.selAll = false; s.sel = new Set(rows.map(x => x.id)); } if (s.sel.has(r.id)) s.sel.delete(r.id); else s.sel.add(r.id); this.render(); },
        row: base + ri, onKey: e => { if (e.key === 'Enter' && e.target === e.currentTarget && !e.currentTarget.closest('table').querySelector('.cell-selected')) { // com uma célula marcada, Enter abre a linha dela (grin:cellopen)
          e.preventDefault(); cfg.open && cfg.open(r); } },
        onEnter: () => { if (this.hover !== r.id) { this.hover = r.id; this.render(); } }, onLeave: () => { if (this.hover === r.id) { this.hover = null; this.render(); } },
        onFocus: () => { if (this.focusRow !== r.id) { this.focusRow = r.id; this.render(); } }, onBlur: e => { if (!e.currentTarget.contains(e.relatedTarget)) { this.focusRow = null; this.render(); } },
        selTd: { position: 'sticky', left: 0, zIndex: 1, background: bg },
        trStyle: { cursor: 'default' }, stop: e => e.stopPropagation(), ariaSel: isSel ? 'true' : 'false',
      };
    });
    const pageAll = pageRows.length > 0 && pageRows.every(r => s.selAll || sel.has(r.id));
    const nSel = s.selAll ? total : sel.size;
    const hasStatus = s.f.some(f => f.key === 'status');
    const chipOf = (f, i) => { const def = cfg.filters.find(d => d.key === f.key); if (!def || def.hidden) return null; return { label: def.label + ': ' + C.filterSummary(f, def), onEdit: e => this.filterPop(e, mod, i), onRemove: e => { e.stopPropagation(); s.f.splice(i, 1); s.page = 1; s.view = 'Todas'; this.startLoad(); this.sync(false); this.render(); }, removeLabel: 'Remover filtro ' + def.label }; };
    const chips = s.f.map((f, i) => cfg.probMenu && f.key === 'problema' ? null : chipOf(f, i)).filter(Boolean);
    const probChips = cfg.probMenu ? s.f.map((f, i) => f.key === 'problema' ? chipOf(f, i) : null).filter(Boolean) : [];
    const nConds = s.f.filter(f => !(cfg.filters.find(d => d.key === f.key) || {}).hidden).length + (s.q ? 1 : 0);
    const bulk = (cfg.bulk || []).map(b => ({ label: b.label, icon: Is[b.icon], style: st.btn('outline', 'sm'), onClick: () => { const ids = s.selAll ? rows.map(x => x.id) : [...sel]; b.onClick(ids); } }));
    const curView = cfg.views ? (cfg.views.find(v => JSON.stringify(v.f) === JSON.stringify(s.f)) || null) : null;
    const emptyKind = total ? null : (!cfg.rows().length ? 'module' : (s.q ? 'search' : 'filter'));
    const sum = cfg.summary ? cfg.summary() : null;
    const subnav = cfg.sub ? [['edicoes', 'Edições'], ['series', 'Séries'], ['premios', 'Prêmios']].map(([k, l]) => ({ label: l, current: k === mod ? 'page' : undefined, onClick: () => this.go(k), style: { height: '34px', padding: '0 12px', border: 0, borderBottom: '2px solid ' + (k === mod ? 'var(--foreground)' : 'transparent'), background: 'transparent', cursor: 'pointer', fontFamily: 'inherit', fontSize: '.875rem', fontWeight: k === mod ? 600 : 500, color: k === mod ? 'var(--foreground)' : 'var(--muted-foreground)' } })) : [];
    return {
      show: true, key: mod, title: cfg.title, count: this.countLine(cfg, s, total), loading: this.loading(), skel: Array.from({ length: 8 }, (_, i) => ({ w: (40 + (i * 37) % 45) + '%' })),
      create: cfg.create ? { label: cfg.create.label, onClick: cfg.create.onClick } : null,
      subnav, hasSubnav: subnav.length > 0, notice: cfg.notice || null,
      summary: sum, hasSummary: !!sum,
      search: { value: s.qIn, onChange: e => this.setSearch(mod, e.target.value), placeholder: { pessoas: 'Buscar por nome, e-mail ou empresa', empresas: 'Buscar por nome, razão social, identificação ou domínio', revisao: 'Buscar registro', arquivo: 'Buscar registro arquivado', historico: 'Buscar por registro, ação ou usuário', edicoes: 'Buscar edição', series: 'Buscar série', premios: 'Buscar prêmio ou premiado', comunidades: 'Buscar comunidade', solucoes: 'Buscar solução por nome' }[mod], onKey: e => { if (e.key === 'Escape' && s.qIn) { e.preventDefault(); e.stopPropagation(); this.setSearch(mod, ''); } }, clear: s.qIn ? () => this.setSearch(mod, '') : null },
      addFilter: cfg.filters.length ? e => this.filterPop(e, mod, null) : null,
      // Tipos de problema agrupados por nível, escolha múltipla (como o painel Filtros do Laika)
      probMenu: cfg.probMenu && probFilter ? (() => { const curVals = () => (s.f.find(f => f.key === 'problema') || { values: [] }).values; const cnt = new Map(); for (const r of cfg.rows()) for (const p of probsOf(r)) if (RANKL[p.level] || (mod === 'revisao' && p.level === 'info')) cnt.set(p.key, (cnt.get(p.key) || 0) + 1);
        const items = () => ['critico', 'atencao', 'info'].flatMap(lv => { const ks = [...cnt.keys()].filter(k => C.PROB[k].level === lv).sort((a, b) => cnt.get(b) - cnt.get(a)); return ks.length ? [{ header: C.LEVELS[lv].label, level: lv }, ...ks.map(k => ({ label: C.PROB[k].label, hint: C.fmtInt(cnt.get(k)), checked: curVals().includes(C.PROB[k].label), keep: true, onClick: toggle(C.PROB[k].label) }))] : []; });
        const toggle = lab => () => { const i = s.f.findIndex(f => f.key === 'problema'); const vals = i >= 0 ? s.f[i].values.slice() : []; const j = vals.indexOf(lab); if (j >= 0) vals.splice(j, 1); else vals.push(lab); if (i >= 0) s.f.splice(i, 1); if (vals.length) s.f.push({ key: 'problema', op: 'any', values: vals }); s.page = 1; this.startLoad(); this.sync(false); this.pop.items = items(); };
        const n = curVals().length; return { label: 'Tipos de problema', n: n ? String(n) : '', onClick: e => this.menu(e, items(), 320) }; })() : null,
      chips, probChips, clearAll: nConds >= 2 ? () => { s.f = s.f.filter(f => (cfg.filters.find(d => d.key === f.key) || {}).hidden); s.q = ''; s.qIn = ''; s.page = 1; s.view = 'Todas'; this.startLoad(); this.sync(false); this.render(); } : null,
      columnsBtn: e => this.openPop('columns', e, { mod }, 300, true),
      undoBtn: can.edit ? { onClick: () => this.undoLast(), disabled: !this.hist_().undo.length } : null, redoBtn: can.edit ? { onClick: () => this.redoLast(), disabled: !this.hist_().redo.length } : null,
      exportBtn: can.export && !['revisao', 'arquivo', 'historico'].includes(mod) ? () => this.dialog('exportar', { mod }) : null,
      cellRows: this._cells.rows.length, selectable, columns, rows: rowsVM, hasRows: rowsVM.length > 0, showRows: !this.loading() && rowsVM.length > 0, hasActs: false, onMenu: e => this.cellMenu(e), onMenuDown: e => { if (e.button === 0 && e.ctrlKey && /Mac/.test(navigator.platform)) e.nativeEvent.stopImmediatePropagation(); }, // ações da linha no menu do botão direito (D-59 item 64); no Mac, Ctrl+clique também o abre, sem desfazer a marca
      selAll: { checked: pageAll, onChange: () => { if (pageAll) { s.selAll = false; for (const r of pageRows) s.sel.delete(r.id); } else { for (const r of pageRows) s.sel.add(r.id); } this.render(); }, ref: el => { if (el) el.indeterminate = !pageAll && nSel > 0; } },
      selBanner: pageAll && !s.selAll && total > pageRows.length ? { text: 'Os ' + pageRows.length + ' registros desta página estão selecionados.', action: 'Selecionar todos os ' + C.fmtInt(total) + ' resultados', onClick: () => { s.selAll = true; this.render(); } } : (s.selAll && total > pageRows.length ? { text: 'Todos os ' + C.fmtInt(total) + ' resultados estão selecionados.', action: 'Limpar seleção', onClick: () => { s.selAll = false; s.sel = new Set(); this.render(); } } : null),
      bulkBar: nSel > 0 && bulk.length ? { text: nSel === 1 ? '1 selecionada' : C.fmtInt(nSel) + ' selecionadas', actions: bulk, clear: () => { s.sel = new Set(); s.selAll = false; this.render(); } } : null,
      empty: emptyKind && !this.loading() ? (emptyKind === 'module' ? { text: cfg.empty.module, action: cfg.empty.moduleAction || null } : emptyKind === 'search' ? { text: 'Nada encontrado para “' + s.q + '”. A busca aceita e-mail ou parte do nome.', action: s.f.length ? { label: 'Limpar filtros', onClick: () => { s.f = []; this.sync(false); this.render(); } } : null } : { text: cfg.empty.filter, action: { label: 'Limpar filtros', onClick: () => { s.f = []; s.inativos = false; s.view = 'Todas'; this.sync(false); this.render(); } } }) : null,
      pager: { text: total ? C.fmtInt((s.page - 1) * s.size + 1) + '–' + C.fmtInt(Math.min(total, s.page * s.size)) + ' de ' + (total > 10000 ? 'mais de 10.000' : C.fmtInt(total)) : '0 resultados', page: 'Página ' + s.page + ' de ' + pages, size: String(s.size), sizes: [{ value: '25', label: '25' }, { value: '50', label: '50' }, { value: '100', label: '100' }], onSize: e => { s.size = +e.target.value; s.page = 1; this.startLoad(); this.sync(false); this.render(); }, prev: s.page > 1 ? () => { s.page--; this.startLoad(); this.sync(false); this.render(); } : null, next: s.page < pages ? () => { s.page++; this.startLoad(); this.sync(false); this.render(); } : null, prevStyle: st.btn('outline', 'icon', s.page > 1 ? {} : st.disabled), nextStyle: st.btn('outline', 'icon', s.page < pages ? {} : st.disabled), prevDisabled: s.page <= 1, nextDisabled: s.page >= pages },
      tableStyle: { width: left + 'px', minWidth: '100%', tableLayout: 'fixed' },
      headSel: { position: 'sticky', top: 0, left: 0, zIndex: 5 },
      headAct: { position: 'sticky', top: 0, right: 0, zIndex: 4, width: '190px', background: 'transparent', boxShadow: 'none', borderBottomColor: 'transparent' },
    };
  };
  // ---------- células marcadas (Grin, table[data-cells]) ----------
  P.cellText = (c, r) => c.noExport || !c.exp ? '' : String(c.exp(r) ?? '').replace(/[\t\r\n]+/g, ' ');
  // Depois de cada desenho: a marca some quando mudam o módulo, os filtros, a ordem ou as colunas; senão é redesenhada
  P.syncCells = function () {
    const t = document.querySelector('table[data-cells="lista"]'), K = this._cells, G = window.Grin; if (!t || !K || !G || this.loading()) return;
    if (this._cellsKey !== K.key) { this._cellsKey = K.key; G.clearCells(t); } else G.setupCells(t.parentElement);
  };
  P.cellsText = function (d) { // o texto das células marcadas, separado por tabulação
    const K = this._cells;
    const cols = d.keys.map(k => K.cols[k]), lines = K.rows.slice(d.r0, d.r1 + 1).map(r => cols.map(c => { const x = this.cellText(c, r); return c.num && /^-?\d+\.\d+$/.test(x) ? x.replace('.', ',') : x; }).join('\t')); // decimais com vírgula, como o Excel em português lê
    if (d.column) lines.unshift(cols.map(c => c.label).join('\t')); return lines.join('\r\n');
  };
  // Menu do botão direito: as ações do registro sob o ponteiro e a cópia das células marcadas. Fora do bloco marcado, a célula
  // do clique é marcada antes, como no Excel. Também com Shift+F10 ou a tecla de menu numa linha em foco
  P.cellMenu = function (e) {
    const t = e.currentTarget, K = this._cells, G = window.Grin, tr = e.target.closest('tbody tr[data-row]'); if (!tr || !K || !G || e.target.closest('input')) return;
    const r = K.rows[+tr.dataset.row]; if (!r) return; e.preventDefault(); clearTimeout(this._tipT);
    const td = e.target.closest('td') || tr.querySelector('td.cell-selected'), th = td && t.tHead.rows[0].cells[td.cellIndex];
    if (td && th.dataset.key && !td.classList.contains('cell-selected')) { const c = [...t.querySelectorAll('thead th[data-key]')].indexOf(th); G.selectCells(t, [+tr.dataset.row, c], [+tr.dataset.row, c]); }
    const d = t.querySelector('td.cell-selected') ? this._sel : null, acts = K.cfg.rowActions ? K.cfg.rowActions(r) : [], n = d ? (d.r1 - d.r0 + 1) * (d.c1 - d.c0 + 1) : 0;
    const prim = Object.values(K.cols).find(c => c.primary) || Object.values(K.cols)[0], group = k => acts.filter(a => a.group === k).flatMap(a => a.items).filter(Boolean);
    const items = [{ header: this.cellText(prim, r) || 'Registro' }];
    if (K.cfg.open && !acts.some(a => a.icon === 'eye')) items.push({ label: 'Abrir', icon: 'eye', onClick: () => K.cfg.open(r) });
    items.push(...acts.filter(a => !a.group), { sep: true });
    if (d) items.push({ label: n === 1 ? 'Copiar célula' : 'Copiar ' + C.fmtInt(n) + ' células', icon: 'copy', hint: /Mac/.test(navigator.platform) ? '⌘C' : 'Ctrl+C', onClick: async () => { const ok = await C.copyText(this.cellsText(d)); this.toast(ok ? (n === 1 ? '1 célula copiada.' : C.fmtInt(n) + ' células copiadas.') : 'Não foi possível copiar.', { tone: ok ? 'success' : 'atencao' }); } });
    items.push(...group('copy'), { sep: true }, ...group('more'));
    this.menuRow = r.id; this.menu(null, items, 250);
    const b = td ? td.getBoundingClientRect() : tr.getBoundingClientRect(), x = e.clientX || b.left + 12, y = e.clientY || b.bottom, vw = window.innerWidth, vh = window.innerHeight, down = vh - y > 440 || vh - y >= y;
    this.pop.keepCells = true; this.pop.style = { position: 'fixed', left: Math.max(8, Math.min(x, vw - 258)) + 'px', width: '250px', top: down ? y + 2 + 'px' : 'auto', bottom: down ? 'auto' : vh - y + 2 + 'px', maxHeight: (down ? vh - y - 12 : y - 12) + 'px' };
    this.render();
  };
  P.onCells = function (e) {
    const t = e.target, d = e.detail, K = this._cells; if (!K || !t.matches || !t.matches('table[data-cells="lista"]')) return;
    if (e.type === 'grin:cellselect') { this._sel = d; // uma coluna de números: soma e média de todas as linhas marcadas, também as das outras páginas
      const c = d && d.keys.length === 1 && d.r1 > d.r0 && K.cols[d.keys[0]], el = document.getElementById('canis-cel-st'); if (!c || !c.num || !el) return;
      const vs = K.rows.slice(d.r0, d.r1 + 1).map(r => this.cellText(c, r)).filter(x => x !== '').map(Number).filter(Number.isFinite); if (!vs.length) return;
      const sum = vs.reduce((a, x) => a + x, 0), n = x => x.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
      e.preventDefault(); el.innerHTML = '<b>' + c.label + '</b> · ' + n(vs.length) + (vs.length === 1 ? ' valor' : ' valores') + ' · Soma <b>' + n(sum) + '</b> · Média <b>' + n(sum / vs.length) + '</b>';
    } else if (e.type === 'grin:cellcopy') {
      d.text = this.cellsText(d);
    } else if (e.type === 'grin:cellrow') { // a célula ativa fora da página: muda de página
      const p = Math.floor(d.row / K.s.size) + 1; if (K.all && p !== K.s.page) { K.s.page = p; this.startLoad(); this.sync(false); this.render(); }
    } else { const r = K.rows[d.row]; if (r && K.cfg.open) K.cfg.open(r); } // grin:cellopen: clique duplo ou Enter
  };
  // Duplo clique na borda: a coluna fica com a largura do maior conteúdo da página (cabeçalho incluído)
  P.autoFit = function (e, mod, key) {
    e.preventDefault(); e.stopPropagation(); const th = e.target.closest('th'); if (!th) return;
    const tab = th.closest('table'), idx = th.cellIndex, ctx = (this._cv = this._cv || document.createElement('canvas')).getContext('2d');
    const medir = el => { if (!el) return 0; const cs = getComputedStyle(el); ctx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; return ctx.measureText((el.innerText || '').split('\n')[0]).width; };
    let w = medir(th) + 40; for (const tr of tab.tBodies[0] ? tab.tBodies[0].rows : []) { const td = tr.cells[idx]; if (td) w = Math.max(w, medir(td) + 36); }
    const cfg = this.cfg(mod), cp = this.colPrefs(mod, cfg); this.prefs.cols[mod] = { ...cp, w: { ...cp.w, [key]: Math.round(Math.max(70, Math.min(600, w))) } }; this.savePrefs(); this.render();
  };
  P.startResize = function (e, mod, key, w0) {
    e.preventDefault(); e.stopPropagation(); const x0 = e.clientX; const cfg = this.cfg(mod);
    const move = ev => { const cp = this.colPrefs(mod, cfg); const w = Math.max(70, Math.min(600, w0 + ev.clientX - x0)); this.prefs.cols[mod] = { ...cp, w: { ...cp.w, [key]: w } }; cancelAnimationFrame(this._raf); this._raf = requestAnimationFrame(() => this.render()); };
    const up = () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', up); this.savePrefs(); };
    window.addEventListener('mousemove', move); window.addEventListener('mouseup', up);
  };

  // ---------- filtros: popover ----------
  P.filterPop = function (e, mod, idx) {
    const s = this.ls_(mod); const f = idx != null ? JSON.parse(JSON.stringify(s.f[idx])) : null;
    const st0 = f ? { step: 'value', key: f.key, op: f.op, values: f.values || [], value: f.value || '', value2: f.value2 || '', n: f.n || '2', unit: f.unit || 'anos' } : { step: 'field', q: '' };
    this.openPop('filter', e, { mod, idx, fs: st0 }, 320); setTimeout(() => { const el = document.getElementById('canis-filter-q') || document.querySelector('[data-pop-first]'); if (el) el.focus(); }, 40);
  };
  P.filterVM = function () {
    const { mod, idx, fs } = this.pop; const cfg = this.cfg(mod); const s = this.ls_(mod); const Is = this.Is;
    if (fs.step === 'field') {
      const used = new Set(s.f.map(f => f.key)); const t = C.norm(fs.q || '');
      return { isField: true, q: fs.q, onQ: e => { fs.q = e.target.value; this.render(); }, fields: cfg.filters.filter(d => !d.hidden && (!d.show || d.show()) && (!t || C.norm(d.label).includes(t))).map(d => ({ label: d.label, hint: used.has(d.key) ? s.f.filter(f => f.key === d.key).map(f => C.filterSummary(f, d)).join('; ') : '' /* filtro em uso: o que foi escolhido (18/12/2026) */, type: { text: 'Texto', list: 'Lista', date: 'Data', number: 'Número' }[d.type], onClick: () => { fs.step = 'value'; fs.key = d.key; fs.op = d.type === 'list' ? 'any' : d.type === 'text' ? 'contains' : d.type === 'date' ? 'last' : 'eq'; fs.values = []; fs.value = ''; fs.value2 = ''; fs.n = '2'; fs.unit = 'anos'; fs.q2 = ''; this.render(); } })) };
    }
    const def = cfg.filters.find(d => d.key === fs.key); const type = def.type;
    const opts = (typeof def.options === 'function' ? def.options() : (def.options || []));
    const t2 = C.norm(fs.q2 || '');
    const needVal = !['empty', 'notEmpty'].includes(fs.op);
    const dIn = (k) => ({ value: fs[k + 'Txt'] != null ? fs[k + 'Txt'] : C.fmtDate(fs[k]), onChange: e => { const v = C.maskDate(e.target.value); fs[k + 'Txt'] = v; fs[k] = C.parseBR(v) || ''; this.render(); }, onCal: ev => this.openCal(ev, fs[k] || null, iso => { fs[k] = iso; fs[k + 'Txt'] = C.fmtDate(iso); this.render(); }) });
    let valid = true;
    if (needVal) { if (type === 'list') valid = fs.values.length > 0; else if (type === 'text') valid = !!fs.value.trim(); else if (type === 'date') valid = fs.op === 'last' ? Number(fs.n) > 0 : fs.op === 'between' ? !!(fs.value && fs.value2) : !!fs.value; else if (type === 'number') valid = fs.op === 'between' ? fs.value !== '' && fs.value2 !== '' : fs.value !== ''; }
    const apply = () => {
      if (!valid) return; const f = { key: fs.key, op: fs.op };
      if (needVal) { if (type === 'list') f.values = fs.values; else if (type === 'date' && fs.op === 'last') { f.n = fs.n; f.unit = fs.unit; } else { f.value = fs.value; if (fs.op === 'between') f.value2 = fs.value2; } }
      if (idx != null) s.f[idx] = f; else s.f.push(f); s.page = 1; s.view = 'Todas'; s.sel = new Set(); s.selAll = false; this.pop = null; this.startLoad(); this.sync(false); this.render();
    };
    return {
      isValue: true, title: def.label, ops: C.OPS[type].map(([v, l]) => ({ value: v, label: l })), op: fs.op, onOp: e => { fs.op = e.target.value; this.render(); },
      isList: needVal && type === 'list', many: opts.length > 8, q2: fs.q2 || '', onQ2: e => { fs.q2 = e.target.value; this.render(); },
      opts: opts.filter(o => !t2 || C.norm(def.labelOf ? def.labelOf(o) : o).includes(t2)).map(o => ({ label: def.labelOf ? def.labelOf(o) : o, checked: fs.values.includes(o), onChange: () => { fs.values = fs.values.includes(o) ? fs.values.filter(x => x !== o) : [...fs.values, o]; this.render(); } })),
      isText: needVal && type === 'text', textHint: fs.op === 'anyOf' ? 'Valores separados por vírgula ou ponto e vírgula.' : '', text: fs.value, onText: e => { fs.value = e.target.value; this.render(); },
      isDate1: needVal && type === 'date' && fs.op !== 'last', d1: dIn('value'), isDate2: needVal && type === 'date' && fs.op === 'between', d2: dIn('value2'),
      isLast: needVal && type === 'date' && fs.op === 'last', n: fs.n, onN: e => { fs.n = e.target.value.replace(/\D/g, '').slice(0, 4); this.render(); }, unit: fs.unit, units: [{ value: 'dias', label: 'dias' }, { value: 'meses', label: 'meses' }, { value: 'anos', label: 'anos' }], onUnit: e => { fs.unit = e.target.value; this.render(); },
      isNum: needVal && type === 'number', num1: fs.value, onNum1: e => { fs.value = e.target.value.replace(/[^\d,.-]/g, ''); this.render(); }, isNum2: needVal && type === 'number' && fs.op === 'between', num2: fs.value2, onNum2: e => { fs.value2 = e.target.value.replace(/[^\d,.-]/g, ''); this.render(); },
      apply, disabled: !valid, applyLabel: idx != null ? 'Atualizar filtro' : 'Aplicar filtro',
      back: idx == null ? () => { fs.step = 'field'; this.render(); } : null, remove: idx != null ? () => { s.f.splice(idx, 1); this.pop = null; this.startLoad(); this.sync(false); this.render(); } : null,
      onKey: e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox') { e.preventDefault(); apply(); } },
    };
  };

  // ---------- colunas: popover ----------
  P.columnsVM = function () {
    const mod = this.pop.mod, cfg = this.cfg(mod), cp = this.colPrefs(mod, cfg), Is = this.Is;
    const save = (order, vis) => { this.prefs.cols[mod] = { order, vis, w: cp.w }; this.savePrefs(); this.render(); };
    const move = (k, d) => { const o = cp.order.slice(); const i = o.indexOf(k), j = i + d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; save(o, cp.vis); };
    return {
      items: cp.order.map((k, i) => { const c = cfg.cols.find(x => x.key === k); return { key: k, label: c.label, checked: !!cp.vis[k], disabled: !!c.primary, onToggle: () => { if (c.primary) return; save(cp.order, { ...cp.vis, [k]: !cp.vis[k] }); }, up: () => move(k, -1), down: () => move(k, 1), upLabel: 'Mover ' + c.label + ' para cima', downLabel: 'Mover ' + c.label + ' para baixo', onDragStart: e => { this.pop.drag = k; e.dataTransfer.effectAllowed = 'move'; }, onDragOver: e => { e.preventDefault(); }, onDrop: e => { e.preventDefault(); const from = this.pop.drag; if (!from || from === k) return; const o = cp.order.filter(x => x !== from); o.splice(o.indexOf(k), 0, from); save(o, cp.vis); }, rowStyle: { display: 'flex', alignItems: 'center', gap: '6px', padding: '3px 4px', borderRadius: 'var(--radius-sm)', background: this.pop.drag === k ? 'var(--accent)' : 'transparent' } }; }),
      reset: () => { delete this.prefs.cols[mod]; this.savePrefs(); this.render(); },
    };
  };
}
