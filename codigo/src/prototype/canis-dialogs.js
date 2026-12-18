// Canis — diálogos (vínculos, status, exclusão, exportação, dados financeiros, soluções, eventos e comunidades)
export function install(App, K) {
  const { D, C, st, MOD_OF } = K; const P = App.prototype; const opts = K.opts;
  const today = () => C.fmtDate(C.todayISO());
  const dateErr = (v, req) => { if (!v) return req ? { text: 'Falta a data.' } : null; return C.parseBR(v) ? null : { text: 'Data inválida: formato dd/mm/aaaa.' }; };
  const vincFields = (A, F, withEmp) => [
    withEmp && { key: 'empresa', label: withEmp === 'nova' ? 'Nova empresa' : 'Empresa', req: true, kind: 'combo', qKey: 'empresaQ', w: 'lg', autofocus: true, ...A.empresaCombo(F, 'empresa', 'empresaQ') },
    { key: 'cargo', label: 'Cargo', req: true, w: 'lg', max: 120, help: 'O cargo como a pessoa o descreve.' },
    { key: 'tipo', label: 'Tipo de cargo', kind: 'select', w: 'md', options: opts(A.lv('tipoCargo'), '—'), help: 'Função padronizada, usada em filtros e listas.' },
    { key: 'nivel', label: 'Nível', kind: 'select', w: 'md', options: opts(['1', '2', '3'].map(x => ({ value: x, label: D.NIVEL_LABEL[x] })), '—'), help: 'Hierarquia: 1 C-level, 2 Diretoria, 3 Gerência.' },
    { key: 'inicio', label: 'Início', kind: 'date', w: 'md' },
  ];
  const vincVal = (A, F, needEmp) => { const v = F.v, errs = {}, warns = {}; if (needEmp && !v.empresa) errs.empresa = { text: 'Falta a empresa: uma da lista ou uma nova.' }; if (!v.cargo.trim()) errs.cargo = { text: 'Falta o cargo da pessoa nesta empresa.' }; const di = dateErr(v.inicio); if (di) errs.inicio = di; return { errs, warns }; };
  const vincData = v => ({ empresaId: v.empresa, cargo: v.cargo.trim(), tipo: v.tipo || null, nivel: v.nivel || null, inicio: C.parseBR(v.inicio) || null });

  // Trocar de empresa (6.6)
  P.init_trocar = function ({ pid }) { return this.newF('trocar', { empresa: null, empresaQ: '', cargo: '', tipo: '', nivel: '', inicio: '', fim: today() }, { pid }); };
  P.view_trocar = function (F) { const p = this.rec(F.pid), v0 = this.X.vinc.get(F.pid), e0 = this.X.emp.get(v0.empresaId); return { title: 'Trocar de empresa', sub: this.pname(p) + ' trabalha hoje na ' + e0.nome + ' como ' + v0.cargo + '.', width: 600, sections: [{ fields: [...vincFields(this, F, 'nova'), { key: 'fim', label: 'Fim do vínculo atual', req: true, kind: 'date', w: 'md', hint: 'O vínculo com a ' + e0.nome + ' vai para os encerrados com esta data.' }] }], primary: 'Trocar de empresa' }; };
  P.val_trocar = function (F) { const r = vincVal(this, F, true); const v0 = this.X.vinc.get(F.pid); if (F.v.empresa && v0 && F.v.empresa === v0.empresaId) r.errs.empresa = { text: 'Empresa igual à atual.' }; const df = dateErr(F.v.fim, true); if (df) r.errs.fim = df; else if (v0 && v0.inicio && C.parseBR(F.v.fim) < v0.inicio) r.errs.fim = { text: 'O fim não pode ser antes do início do vínculo (' + C.fmtDate(v0.inicio) + ').' }; return r; };
  P.save_trocar = function (F, o) { this.removeOv(o); this.vincular(F.pid, vincData(F.v), C.parseBR(F.v.fim)); };

  // Desvincular
  P.init_desvincular = function ({ pid }) { return this.newF('desvincular', { escolha: null, fim: today() }, { pid }); };
  P.view_desvincular = function (F) { const p = this.rec(F.pid), v0 = this.X.vinc.get(F.pid), e0 = this.X.emp.get(v0.empresaId); return { title: 'Desvincular ' + this.pname(p), sub: 'O vínculo com a ' + e0.nome + ' será encerrado e ficará no histórico.', width: 560, sections: [{ fields: [{ key: 'escolha', label: 'Depois de desvincular', req: true, kind: 'radio', w: 'full', options: [{ value: 'sem', label: 'Sem empresa', desc: 'Não trabalha em nenhuma empresa cadastrada, como uma consultora independente.' }, { value: 'pendente', label: 'Revisar depois', desc: 'A pessoa fica Pendente e entra na Revisão até alguém vincular uma empresa.' }] }, { key: 'fim', label: 'Fim do vínculo', req: true, kind: 'date', w: 'md' }] }], primary: 'Desvincular' }; };
  P.val_desvincular = function (F) { const errs = {}; if (!F.v.escolha) errs.escolha = { text: 'Falta a opção: Sem empresa ou Revisar depois.' }; const df = dateErr(F.v.fim, true); if (df) errs.fim = df; return { errs, warns: {} }; };
  P.save_desvincular = function (F, o) { this.removeOv(o); this.desvincular(F.pid, F.v.escolha, C.parseBR(F.v.fim)); };

  // Vincular empresa (Sem empresa e Pendente)
  P.init_vincular = function ({ pid }) { return this.newF('vincular', { empresa: null, empresaQ: '', cargo: '', tipo: '', nivel: '', inicio: '' }, { pid }); };
  P.view_vincular = function (F) { const p = this.rec(F.pid); return { title: 'Vincular empresa', sub: this.pname(p) + (p.afiliacao === 'pendente' ? ' está com vínculo Pendente. Ao vincular, sai da Revisão.' : ' está marcad' + (p.genero === 'Feminino' ? 'a' : 'o') + ' como Sem empresa.'), width: 600, sections: [{ fields: vincFields(this, F, true) }], primary: 'Vincular' }; };
  P.val_vincular = function (F) { const r = vincVal(this, F, true); const e = F.v.empresa && this.X.emp.get(F.v.empresa); const p = this.rec(F.pid); if (e && p && (e.dominios || []).length && !e.dominios.includes(C.domainOf(p.email)) && !this.X.ctx.pessoais.has(C.domainOf(p.email))) r.warns.empresa = { text: 'Domínio do e-mail não corresponde à empresa. A ' + e.nome + ' usa ' + e.dominios.join(', ') + '.' }; return r; };
  P.save_vincular = function (F, o) { this.removeOv(o); this.vincular(F.pid, vincData(F.v)); };

  // Adicionar pessoa à empresa (vínculo atual, a partir da empresa)
  P.init_funcionario = function ({ eid }) { return this.newF('funcionario', { pessoa: null, pessoaQ: '', cargo: '', tipo: '', nivel: '', inicio: '' }, { eid }); };
  P.view_funcionario = function (F) {
    const e = this.rec(F.eid), v = F.v, X = this.X; const pv = v.pessoa && X.vinc.get(v.pessoa), pe = pv && pv.empresaId !== F.eid && X.emp.get(pv.empresaId);
    const combo = { items: () => { const list = this.peopleItems(v.pessoaQ, []); if (this.can.edit) list.push({ isCreate: true, label: 'Cadastrar nova pessoa' + (v.pessoaQ.trim() ? ' “' + v.pessoaQ.trim() + '”' : ''), value: v.pessoaQ.trim() }); return list; }, onCreate: q => { const ov = this.ov.find(x => x.F === F); this.removeOv(ov); this.newPessoa({ empresaId: F.eid }); const nf = this.ov[this.ov.length - 1].F; const parts = q.split(/\s+/); if (q) { nf.v.nome = parts[0] || ''; nf.v.sobrenome = parts.slice(1).join(' '); } this.render(); }, selHint: pid => { const p = X.pes.get(pid); const vv = X.vinc.get(pid); return p ? p.email + ' · ' + (vv ? X.emp.get(vv.empresaId).nome : p.afiliacao === 'sem' ? 'Sem empresa' : 'Pendente') : ''; }, placeholder: 'Buscar pessoa por nome, e-mail ou código' };
    return { title: 'Adicionar pessoa', sub: 'Vincular uma pessoa à ' + e.nome + '.', width: 600, sections: [{ fields: [{ key: 'pessoa', label: 'Pessoa', req: true, kind: 'combo', qKey: 'pessoaQ', w: 'lg', autofocus: true, ...combo }, pe && { key: 'aviso', kind: 'notice', tone: 'atencao', w: 'full', text: this.pname(X.pes.get(v.pessoa)) + ' trabalha hoje na ' + pe.nome + '. Ao vincular aqui, o vínculo com a ' + pe.nome + ' será encerrado.' }, ...vincFields(this, F, false)] }], primary: 'Adicionar pessoa' };
  };
  P.val_funcionario = function (F) { const r = vincVal(this, F, false); if (!F.v.pessoa) r.errs.pessoa = { text: 'Falta a pessoa: uma cadastrada ou uma nova.' }; else { const vv = this.X.vinc.get(F.v.pessoa); if (vv && vv.empresaId === F.eid) r.errs.pessoa = { text: this.title(F.v.pessoa) + ' já trabalha nesta empresa.' }; } return r; };
  P.save_funcionario = function (F, o) { this.removeOv(o); this.vincular(F.v.pessoa, { ...vincData(F.v), empresaId: F.eid }, C.todayISO()); };

  // Inativar e arquivar, com motivo (7.9)
  P.init_status = function ({ codes, to }) { return this.newF('status', { motivo: '', outro: '' }, { codes, to }); };
  P.statusTargets = function (F) { const nc = F.codes.filter(c => MOD_OF(c) === 'pessoas' && this.rec(c) && this.rec(c).naoContatar); return { ok: F.codes.length > 1 ? F.codes.filter(c => !nc.includes(c)) : F.codes, nc: F.codes.length > 1 ? nc : [] }; };
  P.view_status = function (F) {
    const { ok, nc } = this.statusTargets(F), arq = F.to === 'Arquivado', one = F.codes.length === 1, code = F.codes[0], mod = MOD_OF(code);
    const pessoa = F.codes.every(c => MOD_OF(c) === 'pessoas');
    const motivos = this.lv('motivo').filter(m => pessoa || !['Falecido', 'Aposentado'].includes(m));
    const nome = one ? this.title(code) : ok.length + (ok.length === 1 ? ' registro' : ' registros');
    const desc = arq ? (one ? nome + ' sai das listas e buscas e vai para o Arquivo. Desfazer fica disponível logo depois; mais tarde, um Gestor restaura.' : 'Os registros saem das listas e buscas e vão para o Arquivo. Desfazer fica disponível logo depois.') + (mod === 'empresas' ? ' As pessoas vinculadas mantêm o vínculo e ganham o aviso Empresa arquivada.' : mod === 'pessoas' ? ' As participações em eventos não mudam.' : '') : 'Registros inativos só aparecem nas listas com Incluir inativos.' + (mod === 'empresas' ? ' As pessoas vinculadas mantêm o vínculo e ganham o aviso Empresa inativa.' : '');
    return { title: (arq ? 'Arquivar ' : 'Inativar ') + nome, sub: desc, width: 540, sections: [{ fields: [
      nc.length && { key: 'nc', kind: 'notice', tone: 'info', w: 'full', text: nc.length === 1 ? '1 pessoa marcada como Não contatar ficará fora.' : nc.length + ' pessoas marcadas como Não contatar ficarão fora.' },
      { key: 'motivo', label: 'Motivo', req: true, kind: 'select', w: 'lg', placeholder: 'Selecionar motivo', options: opts(motivos), autofocus: true },
      F.v.motivo === 'Outro' && { key: 'outro', label: 'Descrição do motivo', req: true, w: 'full', max: 200 },
    ] }], primary: arq ? 'Arquivar' : 'Inativar', primaryVariant: arq ? 'destructive' : 'primary', disabled: ok.length === 0 };
  };
  P.val_status = function (F) { const errs = {}; if (!F.v.motivo) errs.motivo = { text: 'Falta o motivo.' }; else if (F.v.motivo === 'Outro' && !F.v.outro.trim()) errs.outro = { text: 'Falta a descrição do motivo.' }; return { errs, warns: {} }; };
  P.save_status = function (F, o) { const { ok } = this.statusTargets(F); this.removeOv(o); this.ov = this.ov.filter(x => !(x.t === 'record' && ok.includes(x.code))); const s = this.ls[this.r.mod]; if (s) { s.sel = new Set(); s.selAll = false; } this.setStatus(ok, F.to, F.v.motivo === 'Outro' ? 'Outro: ' + F.v.outro.trim() : F.v.motivo); };

  // Não contatar
  P.init_naoContatar = function ({ pid }) { return this.newF('naoContatar', { data: today(), origem: '', motivo: '' }, { pid }); };
  P.view_naoContatar = function (F) { return { title: 'Marcar Não contatar', sub: this.title(F.pid) + ' ficará fora de exportações e ações em lote.', width: 540, sections: [{ fields: [{ key: 'data', label: 'Data do pedido', req: true, kind: 'date', w: 'md' }, { key: 'origem', label: 'Origem', req: true, w: 'lg', placeholder: 'Ex.: Pedido do titular por e-mail', autofocus: true }, { key: 'motivo', label: 'Motivo', req: true, w: 'lg' }] }], primary: 'Marcar Não contatar' }; };
  P.val_naoContatar = function (F) { const errs = {}; const d = dateErr(F.v.data, true); if (d) errs.data = d; if (!F.v.origem.trim()) errs.origem = { text: 'Falta a origem do pedido.' }; if (!F.v.motivo.trim()) errs.motivo = { text: 'Falta o motivo.' }; return { errs, warns: {} }; };
  P.save_naoContatar = function (F, o) { const p = this.rec(F.pid); const nc = { data: C.parseBR(F.v.data), origem: F.v.origem.trim(), motivo: F.v.motivo.trim(), por: this.user }; const undo = this.mutate(() => { p.naoContatar = nc; this.touch(p, false); this.log(p.id, 'Marcou Não contatar', 'Origem: ' + nc.origem + '; motivo: ' + nc.motivo, 'Não contatar', 'Não', 'Sim'); }); this.removeOv(o); this.toast(this.pname(p) + ' marcad' + (p.genero === 'Feminino' ? 'a' : 'o') + ' como Não contatar.', { undo }); };

  // Reautenticação simulada com chave de acesso (06 §2)
  P.needsAuth = function () { return Date.now() - this.lastAuth > 10 * 60000; };
  P.authField = function (F, why) { return [{ key: 'authInfo', kind: 'notice', tone: 'info', w: 'full', title: 'Confirmação de identidade', text: why + ' A última autenticação foi há mais de 10 minutos.' }, { key: 'authBtn', kind: 'button', w: 'full', text: F.authing ? 'Aguardando a chave de acesso…' : 'Confirmar com chave de acesso', icon: 'fingerprint', loading: F.authing, onClick: () => { F.authing = true; this.render(); setTimeout(() => { F.authing = false; this.lastAuth = Date.now(); this.render(); this.toast('Identidade confirmada.', { tone: 'info' }); }, 900); } }]; };

  // Excluir permanentemente (6.11)
  P.init_excluir = function ({ code }) { return this.newF('excluir', { nome: '' }, { code }); };
  P.view_excluir = function (F) {
    const code = F.code, r = this.rec(code), mod = MOD_OF(code), nome = this.title(code), db = this.db;
    if (mod === 'empresas') {
      const nv = db.vinculos.filter(v => v.empresaId === code).length, np = db.empresasEvento.filter(x => x.empresaId === code).length + db.participacoes.filter(x => x.empresaNaData === code).length;
      if (nv || np) return { title: 'Excluir permanentemente', sub: '', width: 560, sections: [{ fields: [{ key: 'bloq', kind: 'notice', tone: 'critico', w: 'full', title: 'Exclusão bloqueada', text: 'Não é possível excluir a ' + nome + ': ela tem ' + (nv ? nv + (nv === 1 ? ' vínculo' : ' vínculos') : '') + (nv && np ? ' e ' : '') + (np ? np + (np === 1 ? ' participação em evento' : ' participações em eventos') : '') + '. Empresas com histórico podem ser arquivadas.' }] }], footer: 'close' };
    }
    if (this.needsAuth()) return { title: 'Excluir permanentemente', sub: nome + ' · ' + code, width: 560, sections: [{ fields: this.authField(F, 'A exclusão permanente pede uma autenticação recente.') }], footer: 'close' };
    const items = mod === 'pessoas' ? ['Os dados pessoais de ' + nome + ' serão removidos do Canis, com vínculos, notas e histórico.', (() => { const n = db.participacoes.filter(x => x.pessoaId === code).length; return n ? 'As ' + n + (n === 1 ? ' participação em evento passará' : ' participações em eventos passarão') + ' a aparecer como “Participante removido”.' : 'Não há participações em eventos.'; })(), 'O e-mail ' + r.email + ' entrará na lista de supressão e não poderá ser cadastrado de novo.'] : ['A empresa ' + nome + ', com os dados financeiros e as soluções, será removida.'];
    return { title: 'Excluir permanentemente', sub: 'Esta ação não pode ser desfeita. O registro some de buscas e listas.', width: 580, sections: [{ fields: [{ key: 'impacto', kind: 'notice', tone: 'critico', w: 'full', title: 'O que acontece', items: items.map(t => ({ text: t })) }, { key: 'nome', label: 'Nome completo, para confirmar: ' + nome, req: true, w: 'full', max: 200, autofocus: true }] }], primary: 'Excluir permanentemente', primaryVariant: 'destructive', disabled: C.norm(F.v.nome.trim().replace(/\s+/g, ' ')) !== C.norm(nome) };
  };
  P.val_excluir = function (F) { return { errs: C.norm(F.v.nome.trim().replace(/\s+/g, ' ')) !== C.norm(this.title(F.code)) ? { nome: { text: 'O nome não confere.' } } : {}, warns: {} }; };
  P.save_excluir = function (F, o) { this.removeOv(o); if (this.r.sheet === F.code) { this.r.sheet = null; this.sync(false); } if (this.r.code === F.code) { this.r.code = null; this.sync(false); } this.excluir(F.code); };

  // Exportar (6.12)
  P.init_exportar = function ({ mod, ids }) { return this.newF('exportar', { fmt: 'xlsx', sep: ';', scope: ids ? 'sel' : 'view', incluirNC: false }, { mod, ids }); };
  P.exportPlan = function (F) {
    const cfg = this.cfg(F.mod), s = this.ls_(F.mod), cp = this.colPrefs(F.mod, cfg);
    let rows, cols;
    if (F.v.scope === 'full') { rows = this.computeList(F.mod, cfg, s, { full: true }).rows; cols = cfg.cols.filter(c => !c.noExport); }
    else { const all = this.computeList(F.mod, cfg, s).rows; rows = F.v.scope === 'sel' ? all.filter(r => F.ids.includes(r.id)) : all; cols = cp.order.map(k => cfg.cols.find(c => c.key === k)).filter(c => c && cp.vis[c.key] && !c.noExport); }
    const nc = cfg.ncAware ? rows.filter(r => r.naoContatar) : [];
    const out = nc.length && !(F.v.incluirNC && this.can.includeNC) ? rows.filter(r => !r.naoContatar) : rows;
    return { cfg, rows: out, cols, screen: rows.length, nc: nc.length };
  };
  P.view_exportar = function (F) {
    const pl = this.exportPlan(F), v = F.v, d = new Date(); const fname = 'canis_' + pl.cfg.file + '_' + C.todayISO() + '_' + C.pad(d.getHours()) + C.pad(d.getMinutes()) + '.' + v.fmt;
    const auth = v.scope === 'full' && this.needsAuth();
    const fields = [
      { key: 'fmt', label: 'Formato', kind: 'radio', cols: 2, w: 'full', options: [{ value: 'xlsx', label: 'XLSX', desc: 'Planilha do Excel.' }, { value: 'csv', label: 'CSV', desc: 'UTF-8 com BOM.' }] },
      v.fmt === 'csv' && { key: 'sep', label: 'Separador', kind: 'radio', cols: 2, w: 'full', options: [{ value: ';', label: 'Ponto e vírgula', desc: 'Padrão, abre direto no Excel em português.' }, { value: ',', label: 'Vírgula', desc: 'Para outras ferramentas.' }] },
      F.ids ? { key: 'escopoSel', kind: 'read', label: 'Escopo', w: 'full', text: 'Selecionadas: ' + F.ids.length + (F.ids.length === 1 ? ' registro' : ' registros'), sub: 'Colunas visíveis e ordem da tela.' } : { key: 'scope', label: 'Escopo', kind: 'radio', cols: 2, w: 'full', options: [{ value: 'view', label: 'Visualização atual', desc: 'Filtros, busca, colunas visíveis e ordem da tela.' }, { value: 'full', label: 'Tabela completa', desc: 'Todas as colunas e todos os registros não arquivados. Pede autenticação recente.' }] },
      ...(auth ? this.authField(F, 'A tabela completa pede uma autenticação recente.') : []),
      pl.nc && { key: 'ncInfo', kind: 'notice', tone: 'info', w: 'full', text: (pl.nc === 1 ? '1 pessoa marcada como Não contatar ficará fora.' : pl.nc + ' pessoas marcadas como Não contatar ficarão fora.') + (F.v.incluirNC && this.can.includeNC ? ' (Incluídas por sua escolha.)' : '') },
      pl.nc && this.can.includeNC && { key: 'incluirNC', kind: 'check', w: 'full', text: 'Incluir pessoas marcadas como Não contatar' },
      { key: 'resumo', kind: 'notice', tone: 'neutral', w: 'full', title: C.countText(pl.rows.length, 'linha', 'linhas') + ' · ' + pl.cols.length + (pl.cols.length === 1 ? ' coluna' : ' colunas') + (v.scope !== 'full' && pl.rows.length !== pl.screen ? ' · ' + pl.screen + ' na tela' : ''), text: 'Uma linha por registro, sem células mescladas. Identificação e telefones saem como texto, com zeros à esquerda. Arquivo: ' + fname, items: pl.cols.map(c => ({ title: c.label, text: c.desc || '' })) },
    ];
    return { title: 'Exportar ' + pl.cfg.title.toLowerCase(), sub: pl.rows.length > 10000 ? 'Mais de 10.000 linhas: a exportação roda em segundo plano.' : 'Até 10.000 linhas o download é imediato.', width: 660, sections: [{ fields }], primary: 'Exportar ' + C.countText(pl.rows.length, 'linha', 'linhas'), disabled: auth || pl.rows.length === 0 };
  };
  P.val_exportar = function () { return { errs: {}, warns: {} }; };
  P.save_exportar = function (F, o) { const pl = this.exportPlan(F); if (F.v.scope === 'full' && this.needsAuth()) return; this.removeOv(o); this.exportFile(pl.cfg, pl.cols, pl.rows, F.v.fmt, F.v.sep); };

  // Dado financeiro (7.4)
  P.init_financeiro = function ({ eid, id, metrica }) { const e = this.rec(eid); const f = id ? this.db.financeiro.find(x => x.id === id) : null; return this.newF('financeiro', f ? { metrica: f.metrica, ano: String(f.ano), valor: C.fmtNum(f.valor), moeda: f.moeda, fonte: f.fonte, confianca: f.confianca, obs: f.obs || '' } : { metrica: metrica || '', ano: '', valor: '', moeda: e.moeda || 'BRL', fonte: '', confianca: '', obs: '' }, { eid, id: id || null }); };
  P.view_financeiro = function (F) { const e = this.rec(F.eid); const fontes = this.lv('fonte'); if (F.v.fonte === 'Migração Sirius') fontes.push('Migração Sirius'); return { title: F.id ? 'Editar valor' : 'Adicionar valor', sub: e.nome + '. Adicionar um ano nunca altera outro.', width: 600, sections: [{ fields: [
    { key: 'metrica', label: 'Métrica', req: true, kind: 'select', w: 'md', placeholder: 'Selecionar métrica', options: opts(D.METRICAS) },
    { key: 'ano', label: 'Ano', req: true, w: 'sm', max: 4, inputMode: 'numeric', mono: true, autofocus: true },
    { key: 'valor', label: 'Valor', req: true, w: 'md', max: 30, inputMode: 'decimal', mono: true, placeholder: '0,00', onBlur: () => { const n = C.parseMoney(F.v.valor); if (n != null && !isNaN(n)) F.v.valor = C.fmtNum(n); } },
    { key: 'moeda', label: 'Moeda', req: true, kind: 'select', w: 'xs', options: opts(D.MOEDAS), hint: 'Preenchida pelo país da empresa. Sem conversão.' },
    { key: 'fonte', label: 'Fonte', req: true, kind: 'select', w: 'md', placeholder: 'Selecionar fonte', options: opts(fontes), help: 'De onde veio o valor e quanto confiamos nele.' },
    { key: 'confianca', label: 'Confiança', req: true, kind: 'select', w: 'sm', placeholder: 'Escolha', options: opts(this.lv('confianca')) },
    { key: 'obs', label: 'Observações', kind: 'textarea', w: 'full', max: 1000, rows: 2 },
  ] }], primary: F.id ? 'Salvar valor' : 'Adicionar valor' }; };
  P.val_financeiro = function (F) {
    const v = F.v, errs = {}, y = +C.todayISO().slice(0, 4);
    if (!v.metrica) errs.metrica = { text: 'Falta a métrica.' };
    if (!/^\d{4}$/.test(v.ano) || +v.ano < 1990 || +v.ano > y) errs.ano = { text: 'Ano inválido: de 1990 até ' + y + '.' };
    else if (v.metrica) { const dup = this.db.financeiro.find(f => f.empresaId === F.eid && f.metrica === v.metrica && f.ano === +v.ano && f.id !== F.id); if (dup) errs.ano = { text: 'Já existe ' + v.metrica + ' de ' + v.ano + ' para esta empresa. Edite o valor existente.', links: [{ label: 'Editar o valor de ' + v.ano, onClick: () => { const n = this.init_financeiro({ eid: F.eid, id: dup.id }); Object.assign(F, { v: n.v, id: dup.id, submitted: false, touched: {} }); this.render(); } }] }; }
    const n = C.parseMoney(v.valor); if (n == null) errs.valor = { text: 'Falta o valor.' }; else if (isNaN(n)) errs.valor = { text: 'Valor inválido: só números, por exemplo 10.200.000,00.' };
    if (!v.fonte) errs.fonte = { text: 'Falta a fonte.' }; if (!v.confianca) errs.confianca = { text: 'Falta a confiança.' };
    return { errs, warns: {} };
  };
  P.save_financeiro = function (F, o) {
    const v = F.v, d = { metrica: v.metrica, ano: +v.ano, valor: C.parseMoney(v.valor), moeda: v.moeda, fonte: v.fonte, confianca: v.confianca, obs: v.obs.trim() };
    this.mutate(() => { if (F.id) { const f = this.db.financeiro.find(x => x.id === F.id); Object.assign(f, d); this.log(F.eid, 'Editou dado financeiro', d.metrica + ' ' + d.ano + ': ' + C.fmtMoney(d.moeda, d.valor)); } else { this.db.financeiro.push({ id: this.nid('F'), empresaId: F.eid, ...d }); this.log(F.eid, 'Adicionou dado financeiro', d.metrica + ' ' + d.ano + ': ' + C.fmtMoney(d.moeda, d.valor)); } this.touch(this.rec(F.eid), false); });
    this.removeOv(o); this.toast(F.id ? 'Valor atualizado.' : 'Valor adicionado: ' + d.metrica + ' de ' + d.ano + '.');
  };
  P.removeFin = function (id) { const f = this.db.financeiro.find(x => x.id === id); const undo = this.mutate(() => { this.db.financeiro = this.db.financeiro.filter(x => x.id !== id); this.log(f.empresaId, 'Removeu dado financeiro', f.metrica + ' ' + f.ano); }); this.toast(f.metrica + ' de ' + f.ano + ' removido.', { undo }); };

  // Soluções da empresa (RF-SOL-001)
  P.init_solucao = function ({ eid, id }) { const s = id ? this.rec(id) : null; return this.newF('solucao', { nome: s ? s.nome : '', categoria: s ? s.categoria || '' : '', descricao: s ? s.descricao || '' : '' }, { eid, id: id || null }); };
  P.view_solucao = function (F) { const e = this.rec(F.eid); return { title: F.id ? 'Editar solução' : 'Adicionar solução', sub: e.nome, width: 560, sections: [{ fields: [{ key: 'nome', label: 'Nome', req: true, w: 'lg', max: 120, autofocus: true }, { key: 'categoria', label: 'Categoria', kind: 'select', w: 'md', options: opts(this.lv('categoriaSolucao'), '—'), hint: 'Valores de exemplo.' }, { key: 'descricao', label: 'Descrição', kind: 'textarea', w: 'full', max: 1000, rows: 3 }] }], primary: F.id ? 'Salvar solução' : 'Adicionar solução' }; };
  P.val_solucao = function (F) { const errs = {}, e = this.rec(F.eid), n = F.v.nome.trim(); if (!n) errs.nome = { text: 'Falta o nome da solução.' }; else { const dup = this.db.solucoes.find(s => s.empresaId === F.eid && s.id !== F.id && C.norm(s.nome) === C.norm(n)); if (dup) errs.nome = { text: 'A ' + e.nome + ' já tem uma solução chamada “' + dup.nome + '”.' }; } return { errs, warns: {} }; };
  P.save_solucao = function (F, o) { const d = { nome: F.v.nome.trim(), categoria: F.v.categoria || null, descricao: F.v.descricao.trim() }; let id = F.id; this.mutate(() => { if (id) { Object.assign(this.rec(id), d); this.log(F.eid, 'Editou solução', d.nome); } else { id = this.code('SOL'); this.db.solucoes.push({ id, empresaId: F.eid, ...d, status: 'Ativo' }); this.log(F.eid, 'Adicionou solução', d.nome); } }); this.removeOv(o); this.toast(F.id ? 'Solução atualizada.' : 'Solução adicionada: ' + d.nome + '.'); };

  // Domínios de e-mail autorizados (Gestor, RF-EMP-009)
  P.init_dominios = function ({ eid }) { return this.newF('dominios', { dominio: '', justificativa: '' }, { eid }); };
  P.view_dominios = function (F) { const e = this.rec(F.eid); const list = e.dominiosAutorizados || []; return { title: 'Domínios de e-mail autorizados', sub: 'Domínios pessoais aceitos para as pessoas da ' + e.nome + '. Cada um precisa de justificativa.', width: 600, sections: [{ fields: [
    { key: 'lista', kind: 'notice', tone: 'neutral', w: 'full', title: list.length ? list.length + (list.length === 1 ? ' domínio autorizado' : ' domínios autorizados') : 'Nenhum domínio autorizado', items: list.map(d => ({ title: d.dominio, text: d.justificativa + ' · ' + d.por + ', ' + C.fmtDate(d.em), actions: [{ label: 'Remover', onClick: () => { const undo = this.mutate(() => { e.dominiosAutorizados = e.dominiosAutorizados.filter(x => x.dominio !== d.dominio); this.log(e.id, 'Removeu domínio autorizado', d.dominio); }); this.toast('Domínio ' + d.dominio + ' removido.', { undo }); } }] })) },
    { key: 'dominio', label: 'Domínio pessoal', req: true, w: 'md', max: 80, placeholder: 'gmail.com', autofocus: true }, { key: 'justificativa', label: 'Justificativa', req: true, kind: 'textarea', w: 'full', max: 500, rows: 2 },
  ] }], primary: 'Autorizar domínio' }; };
  P.val_dominios = function (F) { const errs = {}, d = F.v.dominio.trim().toLowerCase().replace(/^@/, ''); if (!d) errs.dominio = { text: 'Falta o domínio.' }; else if (!this.X.ctx.pessoais.has(d)) errs.dominio = { text: d + ' não é um provedor pessoal. Domínios corporativos entram em Domínios de e-mail da empresa.' }; else if ((this.rec(F.eid).dominiosAutorizados || []).some(x => x.dominio === d)) errs.dominio = { text: d + ' já está autorizado.' }; if (!F.v.justificativa.trim()) errs.justificativa = { text: 'Falta a justificativa.' }; return { errs, warns: {} }; };
  P.save_dominios = function (F, o) { const e = this.rec(F.eid), d = F.v.dominio.trim().toLowerCase().replace(/^@/, ''); this.mutate(() => { e.dominiosAutorizados = [...(e.dominiosAutorizados || []), { dominio: d, justificativa: F.v.justificativa.trim(), por: this.user, em: C.todayISO() }]; this.log(e.id, 'Autorizou domínio de e-mail', d + ': ' + F.v.justificativa.trim()); }); this.removeOv(o); this.toast('Domínio ' + d + ' autorizado para a ' + e.nome + '.'); };

  // Editar vínculo
  P.init_vinculoEdit = function ({ vid }) { const v = this.db.vinculos.find(x => x.id === vid); return this.newF('vinculoEdit', { cargo: v.cargo || '', tipo: v.tipo || '', nivel: v.nivel || '', inicio: v.inicio ? C.fmtDate(v.inicio) : '', fim: v.fim ? C.fmtDate(v.fim) : '' }, { vid }); };
  P.view_vinculoEdit = function (F) { const vv = this.db.vinculos.find(x => x.id === F.vid), e = this.X.emp.get(vv.empresaId); return { title: 'Editar vínculo', sub: this.title(vv.pessoaId) + ' · ' + e.nome + (vv.fim ? ' · encerrado' : ' · atual'), width: 600, sections: [{ fields: [{ key: 'cargo', label: 'Cargo', req: !vv.fim, w: 'lg', max: 120, autofocus: true }, { key: 'tipo', label: 'Tipo de cargo', kind: 'select', w: 'md', options: opts(this.lv('tipoCargo'), '—') }, { key: 'nivel', label: 'Nível', kind: 'select', w: 'md', options: opts(['1', '2', '3'].map(x => ({ value: x, label: D.NIVEL_LABEL[x] })), '—') }, { key: 'inicio', label: 'Início', kind: 'date', w: 'md' }, vv.fim && { key: 'fim', label: 'Fim', req: true, kind: 'date', w: 'md' }] }], primary: 'Salvar vínculo' }; };
  P.val_vinculoEdit = function (F) { const vv = this.db.vinculos.find(x => x.id === F.vid), errs = {}; if (!vv.fim && !F.v.cargo.trim()) errs.cargo = { text: 'Falta o cargo da pessoa nesta empresa.' }; const di = dateErr(F.v.inicio); if (di) errs.inicio = di; if (vv.fim) { const df = dateErr(F.v.fim, true); if (df) errs.fim = df; } return { errs, warns: {} }; };
  P.save_vinculoEdit = function (F, o) { const vv = this.db.vinculos.find(x => x.id === F.vid), p = this.rec(vv.pessoaId); const d = { cargo: F.v.cargo.trim(), tipo: F.v.tipo || null, nivel: F.v.nivel || null, inicio: C.parseBR(F.v.inicio) || null }; if (vv.fim) d.fim = C.parseBR(F.v.fim); let principal = false; this.mutate(() => { for (const [k, l] of [['cargo', 'Cargo'], ['tipo', 'Tipo de cargo'], ['nivel', 'Nível'], ['inicio', 'Início do vínculo'], ['fim', 'Fim do vínculo']]) if (k in d && (vv[k] || null) !== (d[k] || null)) { if (k === 'cargo') principal = true; this.log(p.id, 'Editou o vínculo', this.X.emp.get(vv.empresaId).nome, l, vv[k] || '', d[k] || ''); vv[k] = d[k]; } this.touch(p, principal && !vv.fim); }); this.removeOv(o); this.toast('Vínculo atualizado.'); };

  // Adicionar a uma edição (unitário e em lote, RF-EVT-003)
  P.ncSplit = function (pids) { const nc = pids.filter(id => this.rec(id) && this.rec(id).naoContatar); return { ok: pids.length > 1 ? pids.filter(id => !nc.includes(id)) : pids, nc: pids.length > 1 ? nc : [] }; };
  P.init_edicaoAdd = function ({ pid, pids, edicao }) { return this.newF('edicaoAdd', { edicao: edicao || '', papel: 'Participante', presenca: 'Convidado' }, { pids: pids || [pid] }); };
  P.view_edicaoAdd = function (F) { const { ok, nc } = this.ncSplit(F.pids); const one = F.pids.length === 1; return { title: one ? 'Adicionar a uma edição' : 'Adicionar ' + ok.length + ' pessoas a uma edição', sub: one ? this.title(F.pids[0]) + '. Empresa e cargo na data são gravados agora e não mudam se a pessoa trocar de empresa.' : 'Empresa e cargo na data de cada pessoa são gravados agora.', width: 560, sections: [{ fields: [nc.length && { key: 'nc', kind: 'notice', tone: 'info', w: 'full', text: nc.length === 1 ? '1 pessoa marcada como Não contatar ficará fora.' : nc.length + ' pessoas marcadas como Não contatar ficarão fora.' }, { key: 'edicao', label: 'Edição', req: true, kind: 'select', w: 'lg', placeholder: 'Selecionar edição', options: this.db.edicoes.filter(x => x.status !== 'Cancelada').sort((a, b) => b.inicio.localeCompare(a.inicio)).map(x => ({ value: x.id, label: x.nome + ' · ' + C.fmtDate(x.inicio) })), autofocus: true }, { key: 'papel', label: 'Papel', req: true, kind: 'select', w: 'md', options: opts(this.lv('papelEvento')) }, { key: 'presenca', label: 'Status de presença', req: true, kind: 'select', w: 'md', options: opts(this.lv('presenca')) }] }], primary: 'Adicionar', disabled: ok.length === 0 }; };
  P.val_edicaoAdd = function (F) { const errs = {}; if (!F.v.edicao) errs.edicao = { text: 'Falta a edição.' }; else if (F.pids.length === 1 && this.db.participacoes.some(x => x.edicaoId === F.v.edicao && x.pessoaId === F.pids[0] && x.papel === F.v.papel)) errs.papel = { text: 'Esta pessoa já tem o papel ' + F.v.papel + ' nesta edição.' }; return { errs, warns: {} }; };
  P.save_edicaoAdd = function (F, o) {
    const { ok } = this.ncSplit(F.pids), ed = this.rec(F.v.edicao); let n = 0, skip = 0;
    this.mutate(() => { for (const pid of ok) { if (this.db.participacoes.some(x => x.edicaoId === ed.id && x.pessoaId === pid && x.papel === F.v.papel)) { skip++; continue; } const v = this.X.vinc.get(pid); this.db.participacoes.push({ id: this.nid('PA'), edicaoId: ed.id, pessoaId: pid, papel: F.v.papel, presenca: F.v.presenca, empresaNaData: v ? v.empresaId : null, cargoNaData: v ? v.cargo : '', obs: '' }); this.log(pid, 'Participação adicionada', ed.nome + ' · ' + F.v.papel + ' · ' + F.v.presenca); n++; } this.log(ed.id, 'Participações adicionadas', n + ' pessoas'); });
    this.removeOv(o); const s = this.ls[this.r.mod]; if (s) { s.sel = new Set(); s.selAll = false; }
    this.toast(F.pids.length === 1 ? this.title(F.pids[0]) + ' adicionad' + (this.fem(F.pids[0]) ? 'a' : 'o') + ' à edição ' + ed.nome + '.' : (n === 1 ? '1 participação criada.' : n + ' participações criadas.') + (skip ? ' ' + skip + (skip === 1 ? ' já existia com o mesmo papel e foi ignorada.' : ' já existiam com o mesmo papel e foram ignoradas.') : ''), { action: { label: 'Abrir edição', run: () => this.open(ed.id) } });
  };

  // Adicionar a uma comunidade (unitário e em lote)
  P.init_comunidadeAdd = function ({ pid, pids, comunidade }) { return this.newF('comunidadeAdd', { comunidade: comunidade || '', papel: 'Membro', desde: today() }, { pids: pids || [pid] }); };
  P.view_comunidadeAdd = function (F) { const { ok, nc } = this.ncSplit(F.pids); const one = F.pids.length === 1; return { title: one ? 'Adicionar a uma comunidade' : 'Adicionar ' + ok.length + ' pessoas a uma comunidade', sub: one ? this.title(F.pids[0]) : 'Comunidade é um grupo permanente, sem data de fim.', width: 540, sections: [{ fields: [nc.length && { key: 'nc', kind: 'notice', tone: 'info', w: 'full', text: nc.length === 1 ? '1 pessoa marcada como Não contatar ficará fora.' : nc.length + ' pessoas marcadas como Não contatar ficarão fora.' }, { key: 'comunidade', label: 'Comunidade', req: true, kind: 'select', w: 'lg', placeholder: 'Selecionar comunidade', options: this.db.comunidades.filter(c => c.status === 'Ativo').map(c => ({ value: c.id, label: c.nome })), autofocus: true }, { key: 'papel', label: 'Papel', req: true, kind: 'select', w: 'md', options: opts(this.lv('papelComunidade')) }, { key: 'desde', label: 'Desde', kind: 'date', w: 'md' }] }], primary: 'Adicionar', disabled: ok.length === 0 }; };
  P.val_comunidadeAdd = function (F) { const errs = {}; if (!F.v.comunidade) errs.comunidade = { text: 'Falta a comunidade.' }; else if (F.pids.length === 1 && this.db.membros.some(m => m.comunidadeId === F.v.comunidade && m.pessoaId === F.pids[0] && !m.ate)) errs.comunidade = { text: 'Esta pessoa já é membro desta comunidade.' }; const d = dateErr(F.v.desde); if (d) errs.desde = d; return { errs, warns: {} }; };
  P.save_comunidadeAdd = function (F, o) {
    const { ok } = this.ncSplit(F.pids), c = this.rec(F.v.comunidade); let n = 0, skip = 0;
    this.mutate(() => { for (const pid of ok) { if (this.db.membros.some(m => m.comunidadeId === c.id && m.pessoaId === pid && !m.ate)) { skip++; continue; } this.db.membros.push({ id: this.nid('M'), comunidadeId: c.id, pessoaId: pid, papel: F.v.papel, desde: C.parseBR(F.v.desde) || C.todayISO(), ate: null }); this.log(pid, 'Entrou na comunidade', c.nome + ' · ' + F.v.papel); n++; } this.log(c.id, 'Membros adicionados', n + ' pessoas'); });
    this.removeOv(o); const s = this.ls[this.r.mod]; if (s) { s.sel = new Set(); s.selAll = false; }
    this.toast(F.pids.length === 1 ? this.title(F.pids[0]) + ' entrou na comunidade ' + c.nome + '.' : n + (n === 1 ? ' pessoa adicionada' : ' pessoas adicionadas') + ' à ' + c.nome + '.' + (skip ? ' ' + skip + (skip === 1 ? ' já era membro e foi ignorada.' : ' já eram membros e foram ignoradas.') : ''));
  };

  // Comparar e mesclar (como no Laika; RN-DUP-004 decidido pelo dono do produto em 17/12/2026). Os registros ficam lado a lado;
  // o principal fica com o valor escolhido de cada campo; os outros são arquivados com o motivo Duplicado e apontam para o principal.
  // Vínculos, participações, comunidades, prêmios, notas e histórico passam para o principal; empresas levam pessoas, dados financeiros,
  // soluções e eventos. Tudo num passo só, com Desfazer.
  const MESCLA_P = [['nome', 'Nome'], ['sobrenome', 'Sobrenome'], ['genero', 'Gênero'], ['saudacao', 'Saudação'], ['email', 'E-mail'], ['celular', 'Celular', 'tel'], ['telefone', 'Telefone', 'tel'], ['linkedin', 'LinkedIn'], ['idioma', 'Idioma'], ['alcance', 'Alcance'], ['relacionamento', 'Relacionamento', 'lista'], ['resumo', 'Resumo']];
  const MESCLA_E = [['nome', 'Nome comercial'], ['razao', 'Razão social'], ['pais', 'País'], ['ident', 'Identificação', 'ident'], ['segmento', 'Segmento', 'seg'], ['porte', 'Porte'], ['relacionamento', 'Relacionamento', 'lista'], ['site', 'Site'], ['dominios', 'Domínios de e-mail', 'lista'], ['telefone', 'Telefone', 'tel'], ['linkedin', 'LinkedIn'], ['cep', 'CEP'], ['logradouro', 'Logradouro'], ['numero', 'Número'], ['complemento', 'Complemento'], ['bairro', 'Bairro'], ['cidade', 'Cidade'], ['uf', 'UF'], ['descricao', 'Descrição'], ['resumo', 'Resumo']];
  const mVal = (A, r, k, t) => { const v = r[k]; if (t === 'lista') return (v || []).join(', '); if (t === 'tel') return v ? C.fmtPhone(v) : ''; if (t === 'ident') return r.identND ? 'Não disponível' : r.ident ? C.identLabel(r) : ''; if (t === 'seg') return C.segTexto(r); if (k === 'porte') return v ? v + (r.porteAno ? ' (' + r.porteAno + ')' : '') : ''; return v == null ? '' : String(v); };
  const mPadrao = (A, F) => { const regs = F.ids.map(id => A.rec(id)), pr = A.rec(F.principal), esc = {};
    for (const [k, , t] of F.campos) { const v0 = mVal(A, pr, k, t).trim(); esc[k] = v0 ? pr.id : (regs.find(r => mVal(A, r, k, t).trim()) || pr).id; }
    if (F.pes) { const comEmp = id => !!A.X.vinc.get(id); esc.$emp = comEmp(pr.id) ? pr.id : (F.ids.find(comEmp) || pr.id); }
    F.v.esc = esc; };
  P.init_mesclar = function ({ ids }) {
    const regs = [...new Set(ids)].map(id => this.rec(id)).filter(r => r && r.status !== 'Arquivado');
    if (regs.length < 2) { this.toast('A mescla precisa de pelo menos dois registros não arquivados.', { tone: 'atencao' }); return null; }
    if (regs.length > 8) { this.toast('A mescla aceita no máximo 8 registros por vez.', { tone: 'atencao' }); return null; }
    const pes = MOD_OF(regs[0].id) === 'pessoas', campos = pes ? MESCLA_P : MESCLA_E;
    const cheios = r => campos.filter(([k, , t]) => mVal(this, r, k, t).trim()).length;
    const principal = regs.slice().sort((a, b) => cheios(b) - cheios(a) || a.id.localeCompare(b.id))[0].id; // o mais completo; no empate, o código menor
    const F = this.newF('mesclar', { esc: {} }, { ids: regs.map(r => r.id).sort(), pes, campos, principal }); mPadrao(this, F); return F;
  };
  P.view_mesclar = function (F) {
    const A = this, X = this.X, regs = F.ids.map(id => this.rec(id)), n = regs.length;
    const pick = (k, id) => () => { F.v.esc[k] = id; F.dirty = true; this.render(); };
    const heads = regs.map(r => ({ code: r.id, label: this.title(r.id), sub: r.id + (F.pes ? '' : ' · ' + C.countText(X.cont.get(r.id) || 0, 'pessoa', 'pessoas')), on: F.principal === r.id, pick: () => { F.principal = r.id; mPadrao(A, F); F.dirty = true; this.render(); } }));
    const linha = (key, label, vals) => { const t = vals.map(v => v.trim()), same = t.every(v => C.norm(v) === C.norm(t[0])); return same ? { key, label, same: t[0] || ' ', empty: !t[0] } : { key, label, cells: regs.map((r, i) => ({ text: vals[i], empty: !t[i], on: F.v.esc[key] === r.id, pick: pick(key, r.id) })) }; };
    const rows = [];
    if (F.pes) rows.push(linha('$emp', 'Empresa', regs.map(r => { const v = X.vinc.get(r.id), e = v && X.emp.get(v.empresaId); return e ? e.nome + (v.cargo ? ' · ' + v.cargo : '') : r.afiliacao === 'sem' ? 'Sem empresa' : ''; })));
    for (const [k, l, t] of F.campos) rows.push(linha(k, l, regs.map(r => mVal(this, r, k, t))));
    return { title: 'Mesclar ' + n + ' registros', sub: 'O registro principal fica com os valores escolhidos. Os outros são arquivados com o motivo Duplicado e apontam para ele. ' + (F.pes ? 'Vínculos, eventos, comunidades, prêmios, notas e histórico passam para o principal.' : 'Pessoas, dados financeiros, soluções, eventos, prêmios, notas e histórico passam para a empresa principal.') + ' Pode ser desfeito.', width: Math.min(1180, 300 + 250 * n),
      sections: [{ fields: [{ key: 'mescla', kind: 'merge', w: 'full', heads, rows }] }], primary: 'Mesclar ' + n + ' registros' };
  };
  P.val_mesclar = function () { return { errs: {}, warns: {} }; };
  P.save_mesclar = function (F, o) {
    const db = this.db, X = this.X, pr = this.rec(F.principal), outros = F.ids.filter(id => id !== pr.id), agora = C.nowISO(), hoje = C.todayISO(); let nPes = 0;
    const undo = this.mutate(() => {
      for (const [k, l, t] of F.campos) { const de = this.rec(F.v.esc[k]); if (!de || de.id === pr.id) continue; const antes = mVal(this, pr, k, t), depois = mVal(this, de, k, t); if (C.norm(antes) === C.norm(depois)) continue;
        if (t === 'ident') { pr.ident = de.ident; pr.idTipo = de.idTipo; pr.identND = de.identND; } else if (k === 'porte') { pr.porte = de.porte; pr.porteAno = de.porteAno; } else if (t === 'seg') { pr.segmento = de.segmento; pr.subsegmento = de.subsegmento; pr.segmentoRevisar = de.segmentoRevisar || null; if (de.cnae) pr.cnae = de.cnae; } else pr[k] = Array.isArray(de[k]) ? de[k].slice() : de[k];
        this.log(pr.id, 'Mesclou registros', 'Valor de ' + de.id, l, antes, depois); }
      if (F.pes) {
        const escEmp = F.v.esc.$emp; const vAtual = id => db.vinculos.find(v => v.pessoaId === id && !v.fim);
        for (const id of outros) { if (pr.email && this.rec(id).email && C.norm(this.rec(id).email) !== C.norm(pr.email)) { pr.emailsAnteriores = [...(pr.emailsAnteriores || []), { email: this.rec(id).email, ate: hoje }]; } }
        if (escEmp !== pr.id) { const vp = vAtual(pr.id); if (vp) vp.fim = hoje; const vo = vAtual(escEmp); if (vo) { vo.pessoaId = pr.id; pr.afiliacao = 'empresa'; } }
        for (const v of db.vinculos) if (outros.includes(v.pessoaId)) { if (!v.fim) v.fim = hoje; v.pessoaId = pr.id; }
        for (const x of db.participacoes) if (outros.includes(x.pessoaId)) x.pessoaId = pr.id;
        for (const m of db.membros) if (outros.includes(m.pessoaId)) m.pessoaId = pr.id;
      } else {
        for (const v of db.vinculos) if (outros.includes(v.empresaId)) { if (!v.fim) nPes++; v.empresaId = pr.id; }
        for (const f of db.financeiro) if (outros.includes(f.empresaId)) f.empresaId = pr.id;
        for (const x of db.solucoes) if (outros.includes(x.empresaId)) x.empresaId = pr.id;
        for (const x of db.empresasEvento) if (outros.includes(x.empresaId)) x.empresaId = pr.id;
        for (const x of db.participacoes) if (outros.includes(x.empresaNaData)) x.empresaNaData = pr.id;
      }
      for (const x of db.premios) for (const z of x.premiados) if (outros.includes(z.id)) z.id = pr.id;
      for (const x of db.notas) if (outros.includes(x.alvo)) x.alvo = pr.id;
      for (const h of db.historico) if (outros.includes(h.alvo)) { h.detalhe = (h.detalhe ? h.detalhe + ' · ' : '') + 'em ' + h.alvo; h.alvo = pr.id; }
      for (const id of outros) { const r = this.rec(id); r.statusAnterior = r.status; r.status = 'Arquivado'; r.statusMotivo = 'Duplicado'; r.mescladoEm = pr.id; r.arquivadoEm = agora; r.arquivadoPor = this.user; this.log(id, 'Mesclado', 'Mesclado em ' + this.title(pr.id) + ' (' + pr.id + ')', 'Status', 'Ativo', 'Arquivado'); }
      this.touch(pr); this.log(pr.id, 'Mesclou registros', outros.map(id => this.title(id) + ' (' + id + ')').join(', ') + ' mesclad' + (outros.length > 1 ? 'os' : 'o') + ' neste registro');
    });
    this.removeOv(o);
    this.toast(F.ids.length + ' registros mesclados em ' + this.title(pr.id) + (nPes ? '. ' + C.countText(nPes, 'pessoa passou', 'pessoas passaram') + ' para esta empresa' : '') + '.', { undo, action: { label: 'Abrir', run: () => this.open(pr.id, { peek: this.ov.length > 0 }) } });
  };

  // A partir da ficha da edição e da comunidade (17/12/2026): escolher a pessoa; o resto é o mesmo de Adicionar a uma edição/comunidade
  const pessoaCombo = (A, F) => ({ key: 'pessoa', label: 'Pessoa', req: true, kind: 'combo', qKey: 'pessoaQ', w: 'lg', autofocus: true, items: () => A.peopleItems(F.v.pessoaQ, []), selHint: pid => { const p = A.X.pes.get(pid), vv = A.X.vinc.get(pid); return p ? p.email + ' · ' + (vv ? A.X.emp.get(vv.empresaId).nome : p.afiliacao === 'sem' ? 'Sem empresa' : 'Pendente') : ''; }, placeholder: 'Buscar pessoa por nome, e-mail ou código' });
  P.init_participanteAdd = function ({ edicao }) { return this.newF('participanteAdd', { pessoa: null, pessoaQ: '', edicao, papel: 'Participante', presenca: 'Convidado' }, { pids: [] }); };
  P.view_participanteAdd = function (F) { const ed = this.rec(F.v.edicao), p = F.v.pessoa && this.X.pes.get(F.v.pessoa); return { title: 'Adicionar participante', sub: ed.nome + '. Empresa e cargo na data são gravados agora e não mudam se a pessoa trocar de empresa.', width: 560, sections: [{ fields: [pessoaCombo(this, F), p && p.naoContatar && { key: 'nc', kind: 'notice', tone: 'atencao', w: 'full', text: this.pname(p) + ' está marcada como Não contatar e não pode ser adicionada.' }, { key: 'papel', label: 'Papel', req: true, kind: 'select', w: 'md', options: opts(this.lv('papelEvento')) }, { key: 'presenca', label: 'Status de presença', req: true, kind: 'select', w: 'md', options: opts(this.lv('presenca')) }] }], primary: 'Adicionar' }; };
  P.val_participanteAdd = function (F) { const errs = {}; const p = F.v.pessoa && this.X.pes.get(F.v.pessoa); if (!p) errs.pessoa = { text: 'Falta a pessoa.' }; else if (p.naoContatar) errs.pessoa = { text: 'Pessoa marcada como Não contatar.' }; else if (this.db.participacoes.some(x => x.edicaoId === F.v.edicao && x.pessoaId === p.id && x.papel === F.v.papel)) errs.papel = { text: 'Esta pessoa já tem o papel ' + F.v.papel + ' nesta edição.' }; return { errs, warns: {} }; };
  P.save_participanteAdd = function (F, o) { F.pids = [F.v.pessoa]; this.save_edicaoAdd(F, o); };
  P.init_membroAdd = function ({ comunidade }) { return this.newF('membroAdd', { pessoa: null, pessoaQ: '', comunidade, papel: 'Membro', desde: today() }, { pids: [] }); };
  P.view_membroAdd = function (F) { const c = this.rec(F.v.comunidade), p = F.v.pessoa && this.X.pes.get(F.v.pessoa); return { title: 'Adicionar membro', sub: c.nome + '. Comunidade é um grupo permanente, sem data de fim.', width: 540, sections: [{ fields: [pessoaCombo(this, F), p && p.naoContatar && { key: 'nc', kind: 'notice', tone: 'atencao', w: 'full', text: this.pname(p) + ' está marcada como Não contatar e não pode ser adicionada.' }, { key: 'papel', label: 'Papel', req: true, kind: 'select', w: 'md', options: opts(this.lv('papelComunidade')) }, { key: 'desde', label: 'Desde', kind: 'date', w: 'md' }] }], primary: 'Adicionar' }; };
  P.val_membroAdd = function (F) { const errs = {}; const p = F.v.pessoa && this.X.pes.get(F.v.pessoa); if (!p) errs.pessoa = { text: 'Falta a pessoa.' }; else if (p.naoContatar) errs.pessoa = { text: 'Pessoa marcada como Não contatar.' }; else if (this.db.membros.some(m => m.comunidadeId === F.v.comunidade && m.pessoaId === p.id && !m.ate)) errs.pessoa = { text: this.pname(p) + ' já é membro desta comunidade.' }; const d = dateErr(F.v.desde); if (d) errs.desde = d; return { errs, warns: {} }; };
  P.save_membroAdd = function (F, o) { F.pids = [F.v.pessoa]; this.save_comunidadeAdd(F, o); };

  // Nova edição (RF-EVT-002; 17/12/2026): o botão da lista abria um formulário que não existia
  P.init_edicaoForm = function () { return this.newF('edicaoForm', { nome: '', serie: '', inicio: '', fim: '', cidade: '', pais: 'Brasil', local: '', formato: 'Presencial', status: 'Planejada', descricao: '' }, {}); };
  P.view_edicaoForm = function () { return { title: 'Nova edição', width: 600, sections: [
    { title: 'Edição', fields: [{ key: 'nome', label: 'Nome', req: true, w: 'lg', max: 160, autofocus: true, placeholder: 'Ex.: Summit de CIOs 2027' }, { key: 'serie', label: 'Série', kind: 'select', w: 'md', options: opts(this.db.series.map(x => ({ value: x.id, label: x.nome })), 'Sem série') }, { key: 'formato', label: 'Formato', req: true, kind: 'select', w: 'md', options: opts(this.lv('formato')) }, { key: 'status', label: 'Status da edição', req: true, kind: 'select', w: 'md', options: opts(this.lv('statusEdicao')) }] },
    { title: 'Data e local', fields: [{ key: 'inicio', label: 'Início', req: true, kind: 'date', w: 'md' }, { key: 'fim', label: 'Fim', kind: 'date', w: 'md' }, { key: 'cidade', label: 'Cidade', w: 'md', max: 120 }, { key: 'pais', label: 'País', kind: 'select', w: 'md', options: opts(D.PAISES.map(x => x.nome)) }, { key: 'local', label: 'Local', w: 'lg', max: 200, placeholder: 'Ex.: Centro de convenções' }] },
    { title: 'Descrição', fields: [{ key: 'descricao', label: 'Descrição', kind: 'textarea', w: 'full', max: 5000 }] },
  ], primary: 'Criar edição' }; };
  P.val_edicaoForm = function (F) { const errs = {}, v = F.v; if (!v.nome.trim()) errs.nome = { text: 'Falta o nome.' }; else if (this.db.edicoes.some(x => C.norm(x.nome) === C.norm(v.nome.trim()))) errs.nome = { text: 'Já existe uma edição com este nome.' }; const a = dateErr(v.inicio, true); if (a) errs.inicio = a; const b = dateErr(v.fim); if (b) errs.fim = b; else if (!a && v.fim && C.parseBR(v.fim) < C.parseBR(v.inicio)) errs.fim = { text: 'O fim vem antes do início.' }; return { errs, warns: {} }; };
  P.save_edicaoForm = function (F, o) { const v = F.v; let id; this.mutate(() => { id = this.code('EVT'); const ini = C.parseBR(v.inicio); this.db.edicoes.push({ id, serieId: v.serie || null, nome: v.nome.trim(), inicio: ini, fim: v.fim ? C.parseBR(v.fim) : ini, cidade: v.cidade.trim(), pais: v.pais, local: v.local.trim(), formato: v.formato, status: v.status, descricao: v.descricao.trim() }); this.log(id, 'Edição criada', v.nome.trim()); }); this.removeOv(o); this.toast('Edição ' + v.nome.trim() + ' criada.'); this.open(id); };

  // Descartar alterações, sessões ativas, restaurar dados
  P.init_discard = function ({ target }) { return this.newF('discard', {}, { target }); };
  P.view_discard = function () { return { title: 'Descartar alterações?', sub: 'As alterações feitas neste formulário serão perdidas.', width: 460, sections: [], primary: 'Descartar', primaryVariant: 'destructive', cancel: 'Continuar editando' }; };
  P.save_discard = function (F, o) { this.ov = this.ov.filter(x => x !== o && x !== F.target && !(x.F && x.F.parent && x.F.parent.F === F.target.F)); this.render(); };
  P.init_sessoes = function () { return this.newF('sessoes', {}, {}); };
  P.view_sessoes = function () { const ua = navigator.userAgent; const nav = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Navegador'; return { title: 'Sessões ativas', sub: 'Onde sua conta está conectada agora.', width: 520, sections: [{ fields: [{ key: 's', kind: 'notice', tone: 'neutral', w: 'full', items: [{ title: 'Este navegador · ' + nav, text: 'Ativa agora · entrou hoje às 08:02 com chave de acesso' }] }] }], footer: 'close' }; };
  P.init_restaurarDados = function () { return this.newF('restaurarDados', {}, {}); };
  P.view_restaurarDados = function () { return { title: 'Restaurar dados de exemplo?', sub: 'Todas as alterações feitas no protótipo serão perdidas e os dados voltam ao Anexo A.', width: 500, sections: [], primary: 'Restaurar dados', primaryVariant: 'destructive' }; };
  P.save_restaurarDados = function (F, o) { this.removeOv(o); this.restoreSample(); };


  // Editar participação em evento e participação em comunidade, a partir da pessoa (D-59 item 38)
  P.init_participacaoEdit = function ({ id }) { const x = this.db.participacoes.find(y => y.id === id); return this.newF('participacaoEdit', { papel: x.papel, presenca: x.presenca, obs: x.obs || '' }, { id }); };
  P.view_participacaoEdit = function (F) { const x = this.db.participacoes.find(y => y.id === F.id), ed = this.rec(x.edicaoId); return { title: 'Editar participação', sub: this.title(x.pessoaId) + ' · ' + (ed ? ed.nome : ''), width: 520, sections: [{ fields: [{ key: 'papel', label: 'Papel', req: true, kind: 'select', w: 'md', options: opts(this.lv('papelEvento')) }, { key: 'presenca', label: 'Status de presença', req: true, kind: 'select', w: 'md', options: opts(this.lv('presenca')) }, { key: 'obs', label: 'Observações', kind: 'textarea', w: 'full', max: 500, rows: 2 }] }], primary: 'Salvar alterações' }; };
  P.val_participacaoEdit = function (F) { const x = this.db.participacoes.find(y => y.id === F.id); const errs = {}; if (this.db.participacoes.some(y => y.id !== x.id && y.edicaoId === x.edicaoId && y.pessoaId === x.pessoaId && y.papel === F.v.papel)) errs.papel = { text: 'Esta pessoa já tem o papel ' + F.v.papel + ' nesta edição.' }; return { errs, warns: {} }; };
  P.save_participacaoEdit = function (F, o) { const x = this.db.participacoes.find(y => y.id === F.id), ed = this.rec(x.edicaoId); this.mutate(() => { const antes = x.papel + ' · ' + x.presenca; Object.assign(x, { papel: F.v.papel, presenca: F.v.presenca, obs: F.v.obs.trim() }); this.log(x.pessoaId, 'Editou a participação', (ed ? ed.nome : '') + ': ' + antes + ' → ' + x.papel + ' · ' + x.presenca); }); this.removeOv(o); this.toast('Participação atualizada.'); };
  P.init_membroEdit = function ({ id }) { const m = this.db.membros.find(y => y.id === id); return this.newF('membroEdit', { papel: m.papel, desde: C.fmtDate(m.desde), ate: m.ate ? C.fmtDate(m.ate) : '' }, { id }); };
  P.view_membroEdit = function (F) { const m = this.db.membros.find(y => y.id === F.id), c = this.rec(m.comunidadeId); return { title: 'Editar participação na comunidade', sub: this.title(m.pessoaId) + ' · ' + (c ? c.nome : ''), width: 520, sections: [{ fields: [{ key: 'papel', label: 'Papel', req: true, kind: 'select', w: 'md', options: opts(this.lv('papelComunidade')) }, { key: 'desde', label: 'Desde', kind: 'date', w: 'md' }, { key: 'ate', label: 'Saiu em', kind: 'date', w: 'md', hint: 'Vazio enquanto a pessoa continua na comunidade.' }] }], primary: 'Salvar alterações' }; };
  P.val_membroEdit = function (F) { const errs = {}; const d = dateErr(F.v.desde); if (d) errs.desde = d; if (F.v.ate) { const a = dateErr(F.v.ate); if (a) errs.ate = a; else if (C.parseBR(F.v.ate) < C.parseBR(F.v.desde)) errs.ate = { text: 'A saída não pode ser antes da entrada.' }; } return { errs, warns: {} }; };
  P.save_membroEdit = function (F, o) { const m = this.db.membros.find(y => y.id === F.id), c = this.rec(m.comunidadeId); this.mutate(() => { Object.assign(m, { papel: F.v.papel, desde: C.parseBR(F.v.desde) || m.desde, ate: F.v.ate ? C.parseBR(F.v.ate) : null }); this.log(m.pessoaId, m.ate ? 'Saiu da comunidade' : 'Editou a participação na comunidade', (c ? c.nome : '') + ' · ' + m.papel); }); this.removeOv(o); this.toast('Participação na comunidade atualizada.'); };
}
