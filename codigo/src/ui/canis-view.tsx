/*
 * Tela do Canis. Nasceu convertida do protótipo do Claude Design (design/.../Canis.dc.html) por
 * tools/dc-to-tsx.py e, desde a 0.3.0 (D-59), é editada à mão com as classes do Grin: não rode o conversor de novo.
 *
 * A marcação, os estilos e os textos são os do protótipo. Os valores vêm do
 * modelo de tela (vm) que src/prototype/canis-app.js monta a cada renderização.
 */
/* eslint-disable @typescript-eslint/no-explicit-any -- o modelo de tela vem dos módulos do protótipo, ainda sem tipos */
import { Fragment, useEffect, useRef } from "react";
import { ExitList, exitAnim } from "./exit";
import { arr, str, sx, txt } from "./dc";
import "./canis-hover.css";
import { CANIS_VERSION, grinIcon } from "./grin";

/** Marca do Canis (Sirius, escolhida em 02/12/2026): três triângulos equiláteros de um hexágono, em volta do centro; o desenho inteiro girado um quarto de volta, com as pontas para cima (05/12/2026). */
// Regra do Grin: o desenho cabe num quadrado de 24 × 24 px (.app-logo-mark), centralizado e sem distorcer, com o viewBox do próprio desenho.
function CanisMark() {
  return (
    <svg className="app-logo-mark" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
      {/* logo trocado com o do Vezen em 18/12/2026 (pedido do dono do produto): quatro triângulos */}
      <path d="M9.4 9.4H18.6L14 1.43Z M9.4 18.6H18.6L14 26.57Z M9.4 9.4V18.6L1.43 14Z M18.6 9.4V18.6L26.57 14Z" />
    </svg>
  );
}

/** Grin (details.disclosure): bloco discreto, fechado por padrão, que abre ao clicar no título. */
/** Texto da Ajuda com o índice à esquerda (Grin 3.27, .with-toc.toc-start). O índice marca a seção sendo lida, como o
 *  toc.js do Grin, e os links rolam até a seção sem mudar a rota (#/ajuda). */
function AjudaTexto({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = ref.current; if (!box) return;
    const links = [...box.querySelectorAll<HTMLAnchorElement>(".toc a[data-aj]")];
    const secs = links.map((a) => box.querySelector<HTMLElement>("#" + a.dataset.aj)).filter(Boolean) as HTMLElement[];
    const marca = (id: string) => links.forEach((a) => a.setAttribute("aria-current", String(a.dataset.aj === id)));
    let fixo = 0; // depois de um clique no índice, a seção clicada fica marcada até a rolagem terminar (as últimas não chegam ao topo)
    const io = new IntersectionObserver((es) => { if (Date.now() < fixo) return; const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top); if (v[0]) marca(v[0].target.id); }, { root: box.closest("[data-scroll]"), rootMargin: "0px 0px -70% 0px" });
    secs.forEach((x) => io.observe(x)); if (secs[0]) marca(secs[0].id);
    const clique = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest?.("a[data-aj]") as HTMLAnchorElement | null; if (!a) return; e.preventDefault(); marca(String(a.dataset.aj)); fixo = Date.now() + 900; const t = box.querySelector("#" + a.dataset.aj); if (t) t.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); };
    box.addEventListener("click", clique);
    return () => { io.disconnect(); box.removeEventListener("click", clique); };
  }, [html]);
  return <div ref={ref} className="with-toc toc-start" dangerouslySetInnerHTML={{ __html: html }} />;
}

function Disclose({ label, children }: { label?: string; children: any }) {
  return label ? <details className="disclosure canis-disclosure"><summary>{label}</summary>{children}</details> : <>{children}</>;
}

export function CanisView({ v }: { v: any }) {
  return (
    <div style={{"height": "100vh", "display": "flex", "background": "var(--background)", "color": "var(--foreground)", "fontFamily": "var(--font)", "overflow": "hidden"}}>
      {v.notReady ? (
        <>
          {" "}
          <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "10px", "color": "var(--muted-foreground)"}}>
            {" "}
            <CanisMark />
            {" "}
            <span>
              {"Carregando o Canis…"}
            </span>
            <span style={{"color": "var(--crit-fg)"}}>
              {txt(v.err)}
            </span>
            {" "}
          </div>
        </>
      ) : null}
      {v.isLogin ? (
        <>
          {" "}
          <main style={{"flex": "1", "display": "flex", "alignItems": "center", "justifyContent": "center", "padding": "24px", "background": "var(--muted)"}}>
            {" "}
            <div style={{"width": "min(400px, 100%)", "background": "var(--background)", "border": "1px solid var(--border)", "borderRadius": "var(--radius-lg)", "padding": "28px", "display": "flex", "flexDirection": "column", "gap": "16px", "boxShadow": "var(--shadow-sm)"}}>
              {" "}
              <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontWeight": "700", "fontSize": "1.125rem"}}>
                <CanisMark />
                {"Canis"}
              </div>
              {" "}
              <h1 style={{"margin": "0", "fontSize": "1.25rem", "fontWeight": "650"}}>
                {"Entrar"}
              </h1>
              {" "}
              <p style={{"margin": "0", "color": "var(--muted-foreground)"}}>
                {"Chave de acesso deste dispositivo."}
              </p>
              {" "}
              <button type="button" onClick={v.login?.enter} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "height": "40px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "var(--primary)", "color": "var(--primary-foreground)", "fontWeight": "600", "cursor": "pointer"}} className="hv-7133d57f">
                {txt(v.Is?.fingerprint)}
                <span>
                  {"Entrar com chave de acesso"}
                </span>
              </button>
              {" "}
            </div>
            {" "}
          </main>
        </>
      ) : null}
      {v.isShell ? (
        <>
          {" "}
          <div className="app" style={{"flex": "1 1 auto", "minWidth": "0", "minHeight": "0"}}>
          {/* Barra lateral do Grin (D-59): o sidebar.js do Grin recolhe e expande pelo botão redondo e guarda a escolha. */}
          <nav className="sidebar" data-sidebar="manual" aria-label="Navegação principal">
            <a className="app-logo" href="#/inicio" aria-label="Início">
              <CanisMark />
              <span>Canis</span>
              <span className="tag">{CANIS_VERSION}</span>
            </a>
            {arr(v.side?.items).map((it, $index: number) => (
              <Fragment key={$index}>
                <button type="button" onClick={it?.onClick} aria-current={it?.current} className={"nav-item"}>
                  {txt(it?.icon)}
                  <span className="label">{txt(it?.label)}</span>
                  {it?.badge ? <span className="count crit" aria-label={it?.badgeLabel} title={it?.badgeLabel}>{txt(it?.badge)}</span> : it?.dot ? <span className="dot crit canis-nav-dot" role="img" aria-label={it?.dotLabel} title={it?.dotLabel} /> : null}
                </button>
              </Fragment>
            ))}
            <span className="nav-heading">Gestão</span>
            {arr(v.side?.manage).map((it, $index: number) => (
              <Fragment key={$index}>
                <button type="button" onClick={it?.onClick} aria-current={it?.current} className={"nav-item"}>
                  {txt(it?.icon)}
                  <span className="label">{txt(it?.label)}</span>
                  {it?.badge ? <span className="count crit" aria-label={it?.badgeLabel} title={it?.badgeLabel}>{txt(it?.badge)}</span> : it?.dot ? <span className="dot crit canis-nav-dot" role="img" aria-label={it?.dotLabel} title={it?.dotLabel} /> : null}
                </button>
              </Fragment>
            ))}
            <div className="sidebar-footer">
              {arr(v.side?.foot).map((it, $index: number) => (
                <Fragment key={$index}>
                  <button type="button" onClick={it?.onClick} aria-current={it?.current} className={"nav-item small"}>
                  {txt(it?.icon)}
                  <span className="label">{txt(it?.label)}</span>
                  {it?.badge ? <span className="count crit" aria-label={it?.badgeLabel} title={it?.badgeLabel}>{txt(it?.badge)}</span> : it?.dot ? <span className="dot crit canis-nav-dot" role="img" aria-label={it?.dotLabel} title={it?.dotLabel} /> : null}
                </button>
                </Fragment>
              ))}
              {/* O conteúdo destes botões é do Grin: o React não o redesenha. O tema se escolhe no painel Aparência (Grin 3.11: botão de tema opcional). Ajuda é o último item, uma página (Grin 3.27). */}
              <button type="button" className="nav-item small" data-theme-toggle dangerouslySetInnerHTML={{ __html: grinIcon("moon") + '<span class="label">Tema escuro</span>' }} />
              <button type="button" className="nav-item small" aria-expanded="false" data-popover="canis-aparencia" dangerouslySetInnerHTML={{ __html: grinIcon("sliders") + '<span class="label">Aparência</span>' }} />
              <button type="button" className="nav-item small" aria-current={v.side?.ajuda?.current} onClick={v.side?.ajuda?.onClick} dangerouslySetInnerHTML={{ __html: grinIcon("help-circle") + '<span class="label">Ajuda</span>' }} />
            </div>
          </nav>
          {" "}
          <div className="app-main" style={{"flex": "1 1 auto", "minWidth": "0", "display": "flex", "flexDirection": "column", "height": "100vh"}}>
            {" "}

            {" "}
            <main id="canis-main" style={{"flex": "1 1 auto", "minHeight": "0", "position": "relative"}}>
              {/* Conta (06/12/2026, opção C escolhida pelo dono do produto): avatar, nome e papel na linha do título, à direita; abre o menu do usuário */}
<button type="button" className="canis-conta" onClick={v.top?.onUser} aria-haspopup="menu" aria-label={"Menu do usuário: " + (v.top?.name || "") + ", " + (v.top?.role || "")}>
                <span className="avatar ok">{txt(v.top?.initials)}</span>
                <span className="canis-conta-txt"><b>{txt(v.top?.name)}</b><small>{txt(v.top?.role)}</small></span>
                <span className="canis-conta-seta" dangerouslySetInnerHTML={{ __html: grinIcon("chevron-down") }} />
              </button>
            <div key={v.routeKey} className="canis-route">
              {" "}
              {v.L?.show ? (
                <>
                  {" "}
                  <section aria-labelledby="canis-list-title" style={{"display": "flex", "flexDirection": "column", "height": "100%", "minHeight": "0", "position": "relative"}}>
                    {" "}
                    <div className="page-header">
                      {" "}
                      <div className="page-title-row">
                        {" "}
                        <div className="page-title">
                          {" "}
                          <h1 id="canis-list-title">
                            {txt(v.L?.title)}
                          </h1>
                          {" "}
                          <span aria-live="polite" className="text-secondary" style={{"fontVariantNumeric": "tabular-nums"}}>
                            {txt(v.L?.count)}
                          </span>
                          {v.L?.undoBtn ? <div className="canis-desfazer" role="group" aria-label="Desfazer e refazer">
                          {v.L?.undoBtn ? <button type="button" className="btn icon" aria-label="Desfazer (Ctrl+Z)" title="Desfazer (Ctrl+Z)" onClick={v.L?.undoBtn?.onClick} disabled={v.L?.undoBtn?.disabled}>{txt(v.Is?.undo)}</button> : null}
                          {v.L?.redoBtn ? <button type="button" className="btn icon" aria-label="Refazer (Ctrl+Shift+Z)" title="Refazer (Ctrl+Shift+Z)" onClick={v.L?.redoBtn?.onClick} disabled={v.L?.redoBtn?.disabled}>{txt(v.Is?.redo)}</button> : null}
                        </div> : null}
                          {" "}
                        </div>
                        {" "}
                        {" "}
                      </div>
                      {" "}
                      {v.L?.hasSubnav ? (
                        <>
                          <nav aria-label="Seções de Eventos" style={{"display": "flex", "gap": "8px", "borderBottom": "1px solid var(--border)"}}>
                            {arr(v.L?.subnav).map((sn, $index: number) => (
                              <Fragment key={$index}>
                                <button type="button" aria-current={sn?.current} onClick={sn?.onClick} style={sx(sn?.style)}>
                                  {txt(sn?.label)}
                                </button>
                              </Fragment>
                            ))}
                          </nav>
                        </>
                      ) : null}
                      {" "}
                      {v.L?.notice ? (
                        <>
                          <div role="note" style={{"display": "flex", "alignItems": "center", "gap": "8px", "padding": "10px 12px", "borderRadius": "var(--radius)", "border": "1px solid var(--info-bd)", "background": "var(--info-bg)", "fontSize": ".8125rem"}}>
                            <span style={{"display": "inline-flex", "color": "var(--info-fg)"}}>
                              {txt(v.Is?.info)}
                            </span>
                            <span>
                              {txt(v.L?.notice)}
                            </span>
                          </div>
                        </>
                      ) : null}
                      {" "}
                      {v.L?.hasSummary ? (
                        <div role="group" aria-label="Módulo" style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}>
                          {arr(v.L?.summary?.ents).map((en, $index: number) => (
                            <Fragment key={$index}>
                              <button type="button" className="btn" aria-pressed={en?.pressed} onClick={en?.onClick}>
                                {txt(en?.icon)}
                                <span>{txt(en?.label)}</span>
                                <span className="count-inline">{txt(en?.count)}</span>
                              </button>
                            </Fragment>
                          ))}
                        </div>
                      ) : null}
                      {" "}
                      <div role="toolbar" aria-label="Busca, filtros e visualização" className="toolbar" style={{"gap": "8px", "paddingBottom": "16px"}}>
                        {" "}
                        <div className="search">
                          {txt(v.I?.search)}
                          {" "}
                          <input type="text" role="searchbox" aria-label="Buscar na lista" value={v.L?.search?.value ?? ""} onChange={v.L?.search?.onChange} onKeyDown={v.L?.search?.onKey} placeholder={v.L?.search?.placeholder} autoComplete="off" className="input" />
                          {" "}
                          {v.L?.search?.clear ? (
                            <>
                              <button type="button" className="btn ghost xs" aria-label="Limpar busca" onClick={v.L?.search?.clear}>
                                {txt(v.Is?.x)}
                              </button>
                            </>
                          ) : null}
                          {" "}
                        </div>
                        {" "}
                        {v.L?.addFilter ? (
                          <button type="button" className="btn" aria-haspopup="dialog" onClick={v.L?.addFilter}>
                            {txt(v.Is?.filter)}
                            <span>{"Filtro"}</span>
                          </button>
                        ) : null}
                        {arr(v.L?.chips).map((ch, $index: number) => (
                          <Fragment key={$index}>
                            <span className="chip">
                              <button type="button" className="chip-label" onClick={ch?.onEdit} title="Editar filtro">
                                {txt(ch?.label)}
                              </button>
                              <button type="button" className="chip-remove" aria-label={ch?.removeLabel} onClick={ch?.onRemove}>
                                {txt(v.Is?.x)}
                              </button>
                            </span>
                          </Fragment>
                        ))}
                        {" "}
                        {v.L?.probMenu ? (
                          <button type="button" className="btn" aria-haspopup="menu" onClick={v.L?.probMenu?.onClick}>
                            {txt(v.Is?.triangleAlert)}
                            <span>{txt(v.L?.probMenu?.label)}</span>
                            {v.L?.probMenu?.n ? <span className="count-inline">{txt(v.L?.probMenu?.n)}</span> : null}
                          </button>
                        ) : null}
                        {arr(v.L?.probChips).map((ch, $index: number) => (
                          <span key={$index} className="chip">
                            <button type="button" className="chip-label" onClick={ch?.onEdit} title="Editar filtro">{txt(ch?.label)}</button>
                            <button type="button" className="chip-remove" aria-label={ch?.removeLabel} onClick={ch?.onRemove}>{txt(v.Is?.x)}</button>
                          </span>
                        ))}
                        {" "}
                        {v.L?.clearAll ? (
                          <>
                            <button type="button" className="link" onClick={v.L?.clearAll}>
                              {"Limpar tudo"}
                            </button>
                          </>
                        ) : null}
                        {" "}
                        <div style={{"flex": "1"}} />
                        {" "}
                        <button type="button" className="btn icon" aria-haspopup="dialog" aria-label="Colunas" title="Colunas" onClick={v.L?.columnsBtn}>
                          {txt(v.Is?.columns)}
                        </button>
                        {/* Exportar e a ação principal ficam na linha da busca, depois de Colunas (06/12/2026); a linha do título fica só com o título e a conta */}
                        {v.L?.exportBtn ? (
                          <>
                            <button type="button" className="btn" onClick={v.L?.exportBtn}>
                              {txt(v.Is?.download)}
                              <span>
                                {"Exportar"}
                              </span>
                            </button>
                          </>
                        ) : null}
                        {v.L?.create ? (
                          <>
                            <button type="button" className="btn primary" onClick={v.L?.create?.onClick}>
                              {txt(v.Is?.plus)}
                              <span>
                                {txt(v.L?.create?.label)}
                              </span>
                            </button>
                          </>
                        ) : null}
                        {" "}

                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    {v.L?.selBanner ? (
                      <>
                        <div style={{"display": "flex", "alignItems": "center", "justifyContent": "center", "gap": "8px", "padding": "6px 24px", "background": "var(--brand-bg)", "borderTop": "1px solid var(--brand-bd)", "fontSize": ".8125rem"}}>
                          <span>
                            {txt(v.L?.selBanner?.text)}
                          </span>
                          <button type="button" onClick={v.L?.selBanner?.onClick} style={{"border": "0", "background": "transparent", "color": "var(--link)", "fontWeight": "600", "cursor": "pointer", "textDecoration": "underline", "textUnderlineOffset": "2px", "minHeight": "24px"}}>
                            {txt(v.L?.selBanner?.action)}
                          </button>
                        </div>
                      </>
                    ) : null}
                    {" "}
                    <div style={{"flex": "1 1 auto", "minHeight": "0", "overflow": "auto", "borderTop": "1px solid var(--border)"}}>
                      {" "}
                      <table className="table canis-lista" data-cells="lista" data-rows={v.L?.cellRows} data-cells-status="#canis-cel-st" style={sx(v.L?.tableStyle)}>
                        <thead>
                          <tr>
                            {v.L?.selectable ? (
                              <>
                                <th scope="col" className="select-col" style={sx(v.L?.headSel)}>
                                  <input type="checkbox" aria-label="Selecionar todas as linhas da página" checked={v.L?.selAll?.checked ?? false} onChange={v.L?.selAll?.onChange} ref={v.L?.selAll?.ref} />
                                </th>
                              </>
                            ) : null}
                            {arr(v.L?.columns).map((col, $index: number) => (
                              <Fragment key={$index}>
                                <th scope="col" data-key={col?.key} className={col?.num} aria-sort={col?.ariaSort} style={sx(col?.thStyle)}>
                                  <div style={sx(col?.headStyle)}>
                                    <span className="th-label" title={col?.label}>{txt(col?.label)}</span>
                                    <button type="button" className="th-sort" onClick={col?.onSort} title={col?.sortTitle} aria-label={col?.sortLabel}>
                                      {txt(col?.sortIcon)}
                                      {col?.sortN ? <span className="sort-order">{txt(col?.sortN)}</span> : null}
                                    </button>
                                    {col?.probCount ? (
                                      <button type="button" onClick={col?.probCount?.onClick} title={col?.probCount?.title} aria-label={col?.probCount?.title} style={sx(col?.probCount?.style)}>
                                        {txt(col?.probCount?.n)}
                                      </button>
                                    ) : null}
                                    <span role="separator" aria-orientation="vertical" aria-label="Redimensionar coluna" onMouseDown={col?.onResize} onDoubleClick={col?.onAutoFit} title="Arrastar muda a largura; duplo clique ajusta ao conteúdo" style={{"position": "absolute", "right": "-4px", "top": "0", "bottom": "0", "width": "10px", "zIndex": 2, "cursor": "col-resize", "borderRight": "2px solid transparent"}} className="col-resize hv-91314b88" />
                                    {" "}
                                  </div>
                                  {" "}
                                </th>
                              </Fragment>
                            ))}
                            {v.L?.hasActs ? (
                              <>
                                <th scope="col" style={sx(v.L?.headAct)}>
                                  <span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>
                                    {"Ações"}
                                  </span>
                                </th>
                              </>
                            ) : null}
                          </tr>
                        </thead>
                        <tbody>
                          {v.L?.loading ? (
                            <>
                              {arr(v.L?.skel).map((sk, $index: number) => (
                                <Fragment key={$index}>
                                  <tr className="skeleton" aria-hidden="true">
                                    <td colSpan={99}>
                                      <span className="skeleton" style={{ width: str(sk?.w) }} />
                                    </td>
                                  </tr>
                                </Fragment>
                              ))}
                            </>
                          ) : null}
                          {v.L?.showRows ? (
                            <>
                              {arr(v.L?.rows).map((row, $index: number) => (
                                <Fragment key={$index}>
                                  <tr tabIndex={0} data-row={row?.row} aria-selected={row?.ariaSel} onKeyDown={row?.onKey} onMouseEnter={row?.onEnter} onMouseLeave={row?.onLeave} onFocus={row?.onFocus} onBlur={row?.onBlur} style={sx(row?.trStyle)}>
                                    {v.L?.selectable ? (
                                      <>
                                        <td className="select-col" style={sx(row?.selTd)} onClick={row?.stop}>
                                          <input type="checkbox" aria-label={row?.selLabel} checked={row?.selected ?? false} onChange={row?.onSel} onClick={row?.stop} />
                                        </td>
                                      </>
                                    ) : null}
                                    {arr(row?.cells).map((c, $index: number) => (
                                      <Fragment key={$index}>
                                        <td className={c?.tdCls} data-num={c?.num} data-value={c?.value} style={sx(c?.tdStyle)}>
                                          {" "}
                                          <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "flexWrap": "wrap", "minWidth": "0"}}>
                                            {" "}
                                            {c?.health ? (
                                              <>
                                                {c.health.flat ? (
                                                  <span onMouseEnter={c.health.onEnter} onMouseLeave={c.health.onLeave} onPointerDown={c.health.onLeave} className={c.health.cls}>
                                                    {txt(c.health.icon)}
                                                    <span>{txt(c.health.label)}</span>
                                                  </span>
                                                ) : (
                                                <button type="button" aria-label={c?.health?.aria} onMouseEnter={c?.health?.onEnter} onMouseLeave={c?.health?.onLeave} onFocus={c?.health?.onEnter} onBlur={c?.health?.onLeave} onClick={c?.health?.onClick} className={c?.health?.cls}>
                                                  {txt(c?.health?.icon)}
                                                  <span>
                                                    {txt(c?.health?.label)}
                                                  </span>
                                                </button>
                                                )}
                                              </>
                                            ) : null}
                                            {" "}
                                            {c?.lead ? (
                                              <>
                                                <span role="img" aria-label={c?.leadTitle} title={c?.leadTitle} style={sx(c?.leadStyle)}>
                                                  {txt(c?.lead)}
                                                </span>
                                              </>
                                            ) : null}
                                            {arr(c?.leads).map((ld, li: number) => <span key={li} role="img" aria-label={ld?.title} title={ld?.title} style={sx(ld?.style)}>{txt(ld?.icon)}</span>)}
                                            {" "}
                                            {c?.isLink ? (
                                              <>
                                                <button type="button" onClick={c?.onClick} style={{"padding": "0", "border": "0", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "textAlign": "left", "fontWeight": "500", "minHeight": "24px", "overflow": "hidden", "textOverflow": "ellipsis", ...(c?.linkStyle || {})}} className="hv-b305c5e0">
                                                  {arr(c?.parts).map((pt, $index: number) => (
                                                    <Fragment key={$index}>
                                                      <span style={sx(pt?.s)}>
                                                        {txt(pt?.t)}
                                                      </span>
                                                    </Fragment>
                                                  ))}
                                                </button>
                                              </>
                                            ) : null}
                                            {" "}
                                            {c?.isText ? (
                                              <>
                                                <span style={sx(c?.textStyle)}>
                                                  {arr(c?.parts).map((pt, $index: number) => (
                                                    <Fragment key={$index}>
                                                      <span style={sx(pt?.s)}>
                                                        {txt(pt?.t)}
                                                      </span>
                                                    </Fragment>
                                                  ))}
                                                </span>
                                              </>
                                            ) : null}
                                            {" "}
                                            {arr(c?.badges).map((bd, $index: number) => (
                                              <Fragment key={$index}>
                                                <span tabIndex={bd?.tab} onMouseEnter={bd?.onEnter} onMouseLeave={bd?.onLeave} onFocus={bd?.onEnter} onBlur={bd?.onLeave} style={sx(bd?.style)}>
                                                  {txt(bd?.icon)}
                                                  {txt(bd?.label)}
                                                </span>
                                              </Fragment>
                                            ))}
                                            {" "}
                                            {arr(c?.actions).map((a, $index: number) => (
                                              <Fragment key={$index}>
                                                <button type="button" onClick={a?.onClick} title={a?.title} aria-label={a?.label ? undefined : a?.title} style={sx(a?.style)} className="hv-7133d57f">
                                                  {txt(a?.icon)}
                                                  {a?.label ? (
                                                    <>
                                                      <span>
                                                        {txt(a?.label)}
                                                      </span>
                                                    </>
                                                  ) : null}
                                                </button>
                                              </Fragment>
                                            ))}
                                            {" "}
                                          </div>
                                          {" "}
                                          {c?.sub ? (
                                            <>
                                              <div className="canis-sub" style={{"fontSize": ".75rem", "color": "var(--muted-foreground)", "marginTop": "1px", "overflow": "hidden", "textOverflow": "ellipsis", "whiteSpace": "nowrap"}}>
                                                {txt(c?.sub)}
                                              </div>
                                            </>
                                          ) : null}
                                          {" "}
                                          {c?.warn ? (
                                            <>
                                              <div style={{"display": "flex", "gap": "4px", "alignItems": "center", "fontSize": ".75rem", "color": "var(--warn-fg)", "marginTop": "2px"}}>
                                                {txt(v.Is?.triangleAlert)}
                                                <span>
                                                  {txt(c?.warn)}
                                                </span>
                                              </div>
                                            </>
                                          ) : null}
                                          {" "}
                                        </td>
                                      </Fragment>
                                    ))}
                                    {v.L?.hasActs ? (
                                      <>
                                        <td style={sx(row?.actTd)}>
                                          <div style={sx(row?.actWrap)}>
                                            {arr(row?.acts).map((a, $index: number) => (
                                              <Fragment key={$index}>
                                                <button type="button" title={a?.title} aria-label={a?.title} onClick={a?.onClick} style={sx(a?.style)} className="hv-2da4ded6">
                                                  {txt(a?.icon)}
                                                </button>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </td>
                                      </>
                                    ) : null}
                                  </tr>
                                </Fragment>
                              ))}
                            </>
                          ) : null}
                        </tbody>
                      </table>
                      {" "}
                      {v.L?.empty ? (
                        <>
                          <div style={{"display": "flex", "flexDirection": "column", "alignItems": "center", "gap": "12px", "padding": "56px 24px", "textAlign": "center", "color": "var(--muted-foreground)"}}>
                            <span style={{"display": "inline-flex"}}>
                              {txt(v.Il?.inbox)}
                            </span>
                            <p style={{"margin": "0", "fontSize": ".9375rem", "color": "var(--foreground)"}}>
                              {txt(v.L?.empty?.text)}
                            </p>
                            {v.L?.empty?.action ? (
                              <>
                                <button type="button" onClick={v.L?.empty?.action?.onClick} style={{"height": "32px", "padding": "0 12px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "cursor": "pointer", "fontWeight": "500"}} className="hv-2da4ded6">
                                  {txt(v.L?.empty?.action?.label)}
                                </button>
                              </>
                            ) : null}
                          </div>
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                    {v.L?.bulkBar ? (
                      <>
                        <div role="region" aria-label="Ações em lote" style={{"position": "absolute", "left": "50%", "bottom": "60px", "transform": "translateX(-50%)", "zIndex": "12", "display": "flex", "alignItems": "center", "gap": "8px", "padding": "8px 8px 8px 14px", "borderRadius": "var(--radius-lg)", "background": "var(--popover)", "border": "1px solid var(--border-strong)", "boxShadow": "var(--shadow-lg)", "animation": "canis-fade var(--dur) ease-out"}}>
                          {" "}
                          <span style={{"fontWeight": "600", "fontSize": ".8125rem", "whiteSpace": "nowrap"}}>
                            {txt(v.L?.bulkBar?.text)}
                          </span>
                          <span style={{"width": "1px", "height": "20px", "background": "var(--border)"}} />
                          {" "}
                          {arr(v.L?.bulkBar?.actions).map((a, $index: number) => (
                            <Fragment key={$index}>
                              <button type="button" onClick={a?.onClick} style={sx(a?.style)} className="hv-7133d57f">
                                {txt(a?.icon)}
                                <span>
                                  {txt(a?.label)}
                                </span>
                              </button>
                            </Fragment>
                          ))}
                          {" "}
                          <button type="button" aria-label="Limpar seleção" title="Limpar seleção" onClick={v.L?.bulkBar?.clear} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "32px", "height": "32px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                            {txt(v.Is?.x)}
                          </button>
                          {" "}
                        </div>
                      </>
                    ) : null}
                    {" "}
                    <div className="pagination" style={{"padding": "8px 56px", "borderTop": "1px solid var(--border)"}}>
                      {" "}
                      <span style={{"fontVariantNumeric": "tabular-nums"}}>
                        {txt(v.L?.pager?.text)}
                      </span>
                      <span id="canis-cel-st" className="table-status" aria-live="polite" />
                      {" "}
                      <div style={{"display": "flex", "alignItems": "center", "gap": "10px"}}>
                        {" "}
                        <label className="rows-per-page">
                          {"Linhas por página"}
                          <select className="select" value={v.L?.pager?.size ?? ""} onChange={v.L?.pager?.onSize}>
                            {arr(v.L?.pager?.sizes).map((o, $index: number) => (
                              <Fragment key={$index}>
                                <option value={o?.value ?? ""} label={o?.label} />
                              </Fragment>
                            ))}
                          </select>
                        </label>
                        {" "}
                        <span style={{"fontVariantNumeric": "tabular-nums"}}>
                          {txt(v.L?.pager?.page)}
                        </span>
                        {" "}
                        <button type="button" aria-label="Página anterior" onClick={v.L?.pager?.prev} disabled={v.L?.pager?.prevDisabled} style={sx(v.L?.pager?.prevStyle)}>
                          {txt(v.Is?.chevronLeft)}
                        </button>
                        {" "}
                        <button type="button" aria-label="Próxima página" onClick={v.L?.pager?.next} disabled={v.L?.pager?.nextDisabled} style={sx(v.L?.pager?.nextStyle)}>
                          {txt(v.Is?.chevronRight)}
                        </button>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </section>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.dups?.show ? (
                <section aria-labelledby="canis-dups-title" style={{"display": "flex", "flexDirection": "column", "height": "100%", "minHeight": "0"}}>
                  <div className="page-header">
                    <div className="page-title-row">
                      <div className="page-title">
                        <h1 id="canis-dups-title">{txt(v.dups?.title)}</h1>
                        <span aria-live="polite" className="text-secondary" style={{"fontVariantNumeric": "tabular-nums"}}>{txt(v.dups?.count)}</span>
                      </div>
                    </div>
                    <div className="canis-dups-filtros">
                      <div role="group" aria-label="Módulo" style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}>
                        {arr(v.dups?.ents).map((en, $index: number) => (
                          <button key={$index} type="button" className="btn" aria-pressed={en?.pressed} onClick={en?.onClick}>
                            {txt(en?.icon)}<span>{txt(en?.label)}</span><span className="count-inline">{txt(en?.count)}</span>
                          </button>
                        ))}
                      </div>
                      {v.dups?.tipos ? <span className="divider-v" /> : null}
                      {v.dups?.tipos ? (
                        <button type="button" className="btn" aria-haspopup="menu" onClick={v.dups?.tipos?.onClick}>
                          {txt(v.Is?.copy)}<span>{txt(v.dups?.tipos?.label)}</span>
                          {v.dups?.tipos?.n ? <span className="count-inline">{txt(v.dups?.tipos?.n)}</span> : null}
                        </button>
                      ) : null}
                      {arr(v.dups?.chips).map((ch, $index: number) => (
                        <span key={$index} className="chip">
                          <span className="chip-label">{txt(ch?.label)}</span>
                          <button type="button" className="chip-remove" aria-label={ch?.removeLabel} onClick={ch?.onRemove}>{txt(v.Is?.x)}</button>
                        </span>
                      ))}
                    </div>
                    <p className="text-secondary canis-dups-intro">{txt(v.dups?.intro)}</p>
                  </div>
                  <div className="canis-dups">
                    {v.dups?.empty ? (
                      <div className="empty-state"><span className="empty-state-icon">{txt(v.Il?.circleCheck)}</span><h3>{txt(v.dups?.emptyText)}</h3></div>
                    ) : null}
                    {arr(v.dups?.groups).map((g) => (
                      <article key={g?.key} className="card canis-dcard">
                        <header className="canis-dcard-h">
                          {arr(g?.badges).map((bd, $index: number) => (
                            <span key={$index} className={bd?.cls}>{txt(bd?.icon)}{txt(bd?.label)}</span>
                          ))}
                          <span className="text-secondary" style={{"fontSize": "var(--text-sm)"}}>{txt(g?.sub)}</span>
                          <span style={{"flex": "1"}} />
                          {g?.naoDup ? <button type="button" className="btn" onClick={g?.naoDup}>{"Não são duplicados"}</button> : null}
                          {g?.mesclar ? <button type="button" className="btn primary" onClick={g?.mesclar}>{txt(v.Is?.merge)}<span>{"Comparar e mesclar"}</span></button> : null}
                        </header>
                        <div className="canis-dcard-b">
                          <table className="table compact">
                            <thead><tr><th><span className="sr-only">{"Abrir"}</span></th>{arr(g?.cols).map((c, $index: number) => <th key={$index}>{txt(c)}</th>)}</tr></thead>
                            <tbody>{arr(g?.rows).map((r) => (
                              <tr key={r?.code}><td><button type="button" className="link" title={r?.title} onClick={r?.open}>{"Abrir"}</button></td>{arr(r?.cells).map((c, $index: number) => <td key={$index} className={c?.cls} title={c?.text}>{txt(c?.text)}</td>)}</tr>
                            ))}</tbody>
                          </table>
                        </div>
                      </article>
                    ))}
                  </div>
                  {v.dups?.pager ? (
                    <div className="pagination canis-dups-pager">
                      <span style={{"fontVariantNumeric": "tabular-nums"}}>{txt(v.dups?.pager?.range)}</span>
                      <div style={{"display": "flex", "alignItems": "center", "gap": "10px"}}>
                        <span style={{"fontVariantNumeric": "tabular-nums"}}>{txt(v.dups?.pager?.page)}</span>
                        <button type="button" className="btn icon" aria-label="Página anterior" onClick={v.dups?.pager?.prev} disabled={v.dups?.pager?.prevDisabled}>{txt(v.Is?.chevronLeft)}</button>
                        <button type="button" className="btn icon" aria-label="Próxima página" onClick={v.dups?.pager?.next} disabled={v.dups?.pager?.nextDisabled}>{txt(v.Is?.chevronRight)}</button>
                      </div>
                    </div>
                  ) : null}
                </section>
              ) : null}
              {v.inicio?.show ? (
                <div className="canis-home">
                  {/* Grin 3.25: página inicial de base de dados, com o cabeçalho na posição de todas as telas e a busca logo abaixo */}
                  <div className="page-header"><div className="page-title-row"><div className="page-title"><h1 id="canis-home-title">{"Canis"}</h1></div></div></div>
                  <div className="page-content start-screen"><div className="canis-home-in">
                    <div className="canis-home-box"><div className="canis-home-search">
                      {txt(v.inicio?.searchIcon)}
                      <input id="canis-home-q" type="search" autoFocus role="combobox" aria-expanded={v.inicio?.has ? "true" : "false"} aria-controls="canis-home-res" aria-activedescendant={v.inicio?.pal?.activeId || undefined} aria-label="Buscar no Canis" placeholder="Nome, e-mail, empresa, CNPJ ou cidade" autoComplete="off" value={v.inicio?.q ?? ""} onChange={v.inicio?.onQ} onKeyDown={v.inicio?.pal?.onKey} />
                    </div>
                    {v.inicio?.has ? (
                      <div className="canis-home-res" id="canis-home-res" role="listbox" aria-label="Resultados">
                        <div className="canis-home-tabs" role="tablist" aria-label="Tipo de registro">{arr(v.inicio?.scopes).map((o: any) => <button key={o.value} type="button" role="tab" aria-selected={o.on ? "true" : "false"} disabled={o.disabled} onMouseDown={(e: any) => e.preventDefault()} onClick={o.onClick}>{txt(o.label)}{o.count ? <span>{txt(o.count)}</span> : null}</button>)}</div>
                        {v.inicio?.pal?.empty ? <p className="text-secondary" style={{"margin": "0", "padding": "16px"}}>{txt(v.inicio?.pal?.emptyText)}</p> : null}
                        {arr(v.inicio?.pal?.groups).map((g: any, gi: number) => (
                          <div key={gi} role="group" aria-label={g?.title}>
                            <div className="canis-home-gt">{txt(g?.title)}</div>
                            {arr(g?.items).map((it: any) => (
                              <button key={it?.label + it?.sub} id={it?.id} style={{"animationDelay": Math.min(it?.n || 0, 8) * 35 + "ms"} as any} type="button" role="option" aria-selected={it?.active ? "true" : "false"} className="canis-home-opt" onClick={it?.onClick} onMouseEnter={it?.onEnter}>{txt(it?.icon)}<span><b>{txt(it?.label)}</b><small>{txt(it?.sub)}</small></span></button>
                            ))}
                          </div>
                        ))}
                      </div>
                    ) : null}
                    </div>
                    <div className={v.inicio?.has ? "canis-home-rest is-hidden" : "canis-home-rest"} aria-hidden={v.inicio?.has || undefined}>
                          {arr(v.inicio?.recent).length ? <div className="canis-home-recent"><span className="text-secondary">{"Buscas recentes"}</span>{arr(v.inicio?.recent).map((r: any, i: number) => <button key={i} type="button" className="chip-label canis-home-chip" onClick={r?.onClick}>{txt(v.inicio?.histIcon)}{txt(r?.label)}</button>)}</div> : null}
                        <nav className="canis-home-sc" aria-label="Módulos">
                          {arr(v.inicio?.shortcuts).map((sc: any, i: number) => (
                            <button key={i} type="button" onClick={sc?.onClick} tabIndex={v.inicio?.has ? -1 : undefined}><span className="canis-home-ic">{txt(sc?.icon)}</span><b>{txt(sc?.label)}</b></button>
                          ))}
                        </nav>
                    </div>
                  </div></div>
                </div>
              ) : null}
              {v.ajuda?.show ? (
                <div className="canis-ajuda" style={{"height": "100%", "overflow": "auto"}} data-scroll="ajuda">
                  <div className="page-header"><div className="page-title-row"><div><div className="page-title"><h1>{"Ajuda"}</h1></div><div className="page-meta">{arr(v.ajuda?.meta).map((m, i: number) => <span key={i}>{txt(m)}</span>)}</div></div></div></div>
                  <div className="page-content" style={{"paddingTop": "24px"}}>
                    <AjudaTexto html={str(v.ajuda?.html)} />
                  </div>
                </div>
              ) : null}
              {v.notas?.show ? (
                <>
                  {" "}
                  <div style={{"height": "100%", "overflow": "auto"}}>
                    <div style={{"maxWidth": "880px", "margin": "0 auto", "padding": "28px 32px 64px", "display": "flex", "flexDirection": "column", "gap": "24px"}}>
                      {" "}
                      <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "flex-start", "gap": "16px", "flexWrap": "wrap"}}>
                        {" "}
                        <div style={{"display": "flex", "flexDirection": "column", "gap": "4px"}}>
                          <h1 style={{"margin": "0", "fontSize": "1.375rem", "fontWeight": "650", "letterSpacing": "-0.015em"}}>
                            {"Notas do protótipo"}
                          </h1>
                          <p style={{"margin": "0", "color": "var(--muted-foreground)", "maxWidth": "60ch"}}>
                            {"Escolhas feitas onde o documento não definia, e ferramentas para as sessões de teste. Esta tela não faz parte do produto."}
                          </p>
                        </div>
                        {" "}
                        <button type="button" onClick={v.notas?.restore?.onClick} style={sx(v.notas?.restore?.style)} className="hv-7133d57f">
                          {txt(v.notas?.restore?.icon)}
                          <span>
                            {txt(v.notas?.restore?.label)}
                          </span>
                        </button>
                        {" "}
                      </div>
                      {" "}
                      <section style={{"display": "flex", "flexDirection": "column", "gap": "12px", "padding": "16px", "border": "1px solid var(--border)", "borderRadius": "var(--radius)"}}>
                        {" "}
                        <h2 style={{"margin": "0", "fontSize": ".75rem", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "var(--muted-foreground)"}}>
                          {"Ferramentas de teste"}
                        </h2>
                        {" "}
                        <div style={{"display": "flex", "alignItems": "center", "gap": "10px"}}>
                          <button type="button" role="switch" aria-checked={v.notas?.simErro?.checked} aria-labelledby="canis-err-l" onClick={v.notas?.simErro?.onToggle} style={sx(v.notas?.simErro?.swStyle)}>
                            <span style={sx(v.notas?.simErro?.knobStyle)} />
                          </button>
                          <span id="canis-err-l">
                            {"Simular erro do sistema no próximo salvamento de formulário (mostra a mensagem com código ERR-7F3A)."}
                          </span>
                        </div>
                        {" "}
                        <div style={{"display": "grid", "gridTemplateColumns": "minmax(120px, 180px) 1fr", "gap": "6px 16px", "paddingTop": "8px", "borderTop": "1px solid var(--border)", "fontSize": ".8125rem"}}>
                          {arr(v.notas?.conf).map((cf, $index: number) => (
                            <Fragment key={$index}>
                              <span style={{"color": "var(--muted-foreground)"}}>
                                {txt(cf?.a)}
                              </span>
                              <span>
                                {txt(cf?.b)}
                              </span>
                            </Fragment>
                          ))}
                        </div>
                        {" "}
                      </section>
                      {" "}
                      {arr(v.notas?.sections).map((ns, $index: number) => (
                        <Fragment key={$index}>
                          <section style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
                            <h2 style={{"margin": "0", "fontSize": "1rem", "fontWeight": "600"}}>
                              {txt(ns?.title)}
                            </h2>
                            <ul style={{"margin": "0", "paddingLeft": "20px", "display": "flex", "flexDirection": "column", "gap": "6px", "color": "var(--foreground)"}}>
                              {arr(ns?.items).map((ni, $index: number) => (
                                <Fragment key={$index}>
                                  <li style={{"textWrap": "pretty"}}>
                                    {txt(ni?.text)}
                                  </li>
                                </Fragment>
                              ))}
                            </ul>
                          </section>
                        </Fragment>
                      ))}
                      {" "}
                    </div>
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
            </div>
            </main>
            {" "}
          </div>
          {" "}
          </div>
          {/* Painel do Grin: Aparência (tema, contraste, densidade e fonte, preenchido pelo grin.js) */}
          <div className="popover appearance" id="canis-aparencia" data-appearance />
          <ExitList items={arr(v.layers)} keyOf={(ly: any) => String(ly?.key)} render={(ly: any, closing: boolean) => {
                const body = (
                <div role={ly?.bodyRole} className={ly?.bodyCls} style={sx(ly?.bodyStyle)}>
                  {" "}
                  <div style={sx(ly?.innerStyle)}>
                    {" "}
                    {arr(ly?.banners).map((bn, $index: number) => (
                      <Fragment key={$index}>
                        <div role="status" style={sx(bn?.style)}>
                          <span style={sx(bn?.iconStyle)}>
                            {txt(bn?.icon)}
                          </span>
                          <div style={{"flex": "1 1 auto", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "2px"}}>
                            {bn?.hasTitle ? (
                              <>
                                <strong style={{"fontWeight": "600"}}>
                                  {txt(bn?.title)}
                                </strong>
                              </>
                            ) : null}
                            {bn?.hasText ? (
                              <>
                                <span style={{"color": "var(--muted-foreground)"}}>
                                  {txt(bn?.text)}
                                </span>
                              </>
                            ) : null}
                          </div>
                          <div style={{"display": "flex", "gap": "6px", "flexWrap": "wrap", "flex": "0 0 auto"}}>
                            {arr(bn?.actions).map((a, $index: number) => (
                              <Fragment key={$index}>
                                <button type="button" onClick={a?.onClick} style={sx(a?.style)} className="hv-7133d57f">
                                  {txt(a?.icon)}
                                  <span>
                                    {txt(a?.label)}
                                  </span>
                                </button>
                              </Fragment>
                            ))}
                          </div>
                        </div>
                      </Fragment>
                    ))}
                    {" "}
                    {ly?.isForm ? (
                      <>
                        {" "}
                        {ly?.form?.legend ? (
                          <>
                            <p className="field-hint" style={{"margin": "0"}}>
                              <span className="required" style={{"marginLeft": "0"}}>{"*"}</span>{" obrigatório"}
                            </p>
                          </>
                        ) : null}
                        {" "}
                        {ly?.form?.sysError ? (
                          <>
                            <div role="alert" tabIndex={-1} style={{"display": "flex", "gap": "8px", "padding": "10px 12px", "borderRadius": "var(--radius)", "border": "1px solid var(--crit-bd)", "background": "var(--crit-bg)", "color": "var(--foreground)", "fontSize": ".8125rem"}}>
                              <span style={{"display": "inline-flex", "color": "var(--crit-fg)", "marginTop": "2px"}}>
                                {txt(v.Is?.circleAlert)}
                              </span>
                              <span>
                                {txt(ly?.form?.sysError)}
                              </span>
                            </div>
                          </>
                        ) : null}
                        {" "}
                        {ly?.form?.summary?.show ? (
                          <>
                            <div id={ly?.form?.summary?.id} role="alert" tabIndex={-1} style={{"display": "flex", "gap": "8px", "padding": "10px 12px", "borderRadius": "var(--radius)", "border": "1px solid var(--crit-bd)", "background": "var(--crit-bg)", "fontSize": ".8125rem"}}>
                              <span style={{"display": "inline-flex", "color": "var(--crit-fg)", "marginTop": "2px"}}>
                                {txt(v.Is?.circleAlert)}
                              </span>
                              <div style={{"display": "flex", "flexDirection": "column", "gap": "4px"}}>
                                <strong style={{"fontWeight": "600"}}>
                                  {txt(ly?.form?.summary?.title)}
                                </strong>
                                <ul style={{"margin": "0", "paddingLeft": "18px"}}>
                                  {arr(ly?.form?.summary?.items).map((si, $index: number) => (
                                    <Fragment key={$index}>
                                      <li>
                                        <a href="#" onClick={si?.onClick} style={{"color": "var(--crit-fg)", "textUnderlineOffset": "2px"}}>
                                          {txt(si?.label)}
                                        </a>
                                      </li>
                                    </Fragment>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </>
                        ) : null}
                        {" "}
                        {arr(ly?.form?.sections).map((sec, $index: number) => (
                          <Fragment key={$index}>
                            {" "}
                            <fieldset style={{"border": "0", "padding": "0", "margin": "0", "minWidth": "0"}}>
                              {" "}
                              {sec?.hasTitle ? (
                                <>
                                  <legend className="overline" style={{"padding": "0", "marginBottom": "12px"}}>
                                    {txt(sec?.title)}
                                  </legend>
                                </>
                              ) : null}
                              {" "}
                              {sec?.hasDesc ? (
                                <>
                                  <p className="field-hint" style={{"margin": "0 0 12px"}}>
                                    {txt(sec?.desc)}
                                  </p>
                                </>
                              ) : null}
                              {" "}
                              <div style={{"display": "flex", "flexWrap": "wrap", "gap": "var(--space-5)", "alignItems": "flex-start"}}>
                                {" "}
                                {arr(sec?.fields).map((fd, $index: number) => (
                                  <Fragment key={$index}>
                                    {" "}
                                    <div className="field" style={sx(fd?.wrapStyle)}>
                                      {" "}
                                      {fd?.hasLabel ? (
                                        <>
                                          <div className="field-label" style={{"display": "flex", "alignItems": "center", "gap": "2px"}}>
                                            <label htmlFor={fd?.id}>
                                              {txt(fd?.label)}
                                              {fd?.req ? (
                                                <>
                                                  <span className="required" aria-hidden="true">
                                                    {"*"}
                                                  </span>
                                                </>
                                              ) : null}
                                            </label>
                                            {fd?.help ? (
                                              <>
                                                <button type="button" aria-label={fd?.help?.aria} onMouseEnter={fd?.help?.onEnter} onMouseLeave={fd?.help?.onLeave} onFocus={fd?.help?.onEnter} onBlur={fd?.help?.onLeave} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "24px", "height": "24px", "border": "0", "borderRadius": "999px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "help", "padding": "0"}}>
                                                  {txt(v.Is?.info)}
                                                </button>
                                              </>
                                            ) : null}
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isText ? (
                                        <>
                                          <input id={fd?.id} type={fd?.type} value={fd?.value ?? ""} onChange={fd?.onChange} onBlur={fd?.onBlur} onPaste={fd?.onPaste} onKeyDown={fd?.onKeyDown} placeholder={fd?.placeholder} maxLength={fd?.maxLength} inputMode={fd?.inputMode} autoComplete="off" spellCheck="false" aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} data-autofocus={fd?.autofocus} className="input" style={sx(fd?.inputStyle)} />
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isTextarea ? (
                                        <>
                                          <textarea id={fd?.id} value={fd?.value ?? ""} onChange={fd?.onChange} onBlur={fd?.onBlur} rows={fd?.rows} maxLength={fd?.maxLength} aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} data-autofocus={fd?.autofocus} className="textarea" style={sx(fd?.inputStyle)} />
                                          <div style={{"textAlign": "right", "fontSize": ".6875rem", "color": "var(--muted-foreground)", "fontVariantNumeric": "tabular-nums"}}>
                                            {txt(fd?.counter)}
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isSelect ? (
                                        <>
                                          <select id={fd?.id} value={fd?.value ?? ""} onChange={fd?.onChange} onBlur={fd?.onBlur} aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} data-autofocus={fd?.autofocus} className="select" style={sx(fd?.inputStyle)}>
                                            {arr(fd?.options).map((o, $index: number) => (
                                              <Fragment key={$index}>
                                                <option value={o?.value ?? ""} label={o?.label} disabled={o?.disabled} />
                                              </Fragment>
                                            ))}
                                          </select>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isSeg ? (
                                        <>
                                          {fd?.multi ? (
                                            <div id={fd?.id} role="group" tabIndex={-1} aria-describedby={fd?.describedBy} aria-invalid={fd?.invalid} style={{"display": "flex", "flexWrap": "wrap", "gap": "8px"}}>
                                              {arr(fd?.segs).map((sg, $index: number) => (
                                                <button key={$index} type="button" className="btn sm" aria-pressed={sg?.pressed} onClick={sg?.onClick}>
                                                  {txt(sg?.icon)}
                                                  <span>{txt(sg?.label)}</span>
                                                </button>
                                              ))}
                                            </div>
                                          ) : (
                                            <div id={fd?.id} role="radiogroup" tabIndex={-1} aria-describedby={fd?.describedBy} className="segmented">
                                              {arr(fd?.segs).map((sg, $index: number) => (
                                                <label key={$index}>
                                                  <input type="radio" name={fd?.id} checked={sg?.pressed === "true"} onChange={sg?.onClick} />
                                                  <span>{txt(sg?.icon)}{txt(sg?.label)}</span>
                                                </label>
                                              ))}
                                            </div>
                                          )}
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isCombo ? (
                                        <>
                                          <div className={fd?.open ? "combobox open" : "combobox"}>
                                            <input id={fd?.id} role="combobox" aria-expanded={fd?.expanded} aria-controls={fd?.listId} aria-activedescendant={fd?.activeId} aria-autocomplete="list" aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} data-autofocus={fd?.autofocus} value={fd?.value ?? ""} onChange={fd?.onChange} onFocus={fd?.onFocus} onBlur={fd?.onBlur} onKeyDown={fd?.onKeyDown} placeholder={fd?.placeholder} autoComplete="off" className="input" style={sx(fd?.inputStyle)} />
                                            {fd?.open ? (
                                              <>
                                                <div id={fd?.listId} role="listbox" className="combobox-list">
                                                  {arr(fd?.options).map((op, $index: number) => (
                                                    <Fragment key={$index}>
                                                      <div id={op?.id} role="option" aria-selected={op?.selected} onMouseDown={op?.onMouseDown} className={`combobox-option${op?.active ? " active" : ""}${op?.create ? " combobox-create" : ""}`}>
                                                        {op?.icon ? (
                                                          <>
                                                            <span style={{"display": "inline-flex", "marginTop": "2px"}}>
                                                              {txt(op?.icon)}
                                                            </span>
                                                          </>
                                                        ) : null}
                                                        <div style={{"minWidth": "0"}}>
                                                          <div>
                                                            {txt(op?.label)}
                                                          </div>
                                                          {op?.hasSub ? (
                                                            <>
                                                              <div style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                                                {txt(op?.sub)}
                                                              </div>
                                                            </>
                                                          ) : null}
                                                        </div>
                                                      </div>
                                                    </Fragment>
                                                  ))}
                                                </div>
                                              </>
                                            ) : null}
                                          </div>
                                          {fd?.selHint ? (
                                            <>
                                              <div className="field-hint">
                                                {txt(fd?.selHint)}
                                              </div>
                                            </>
                                          ) : null}
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isPhone ? (
                                        <>
                                          <div className="phone-field">
                                            <select aria-label={fd?.paisLabel} value={fd?.pais ?? ""} onChange={fd?.onPais} className="select">
                                              {arr(fd?.paises).map((o, $index: number) => (
                                                <Fragment key={$index}>
                                                  <option value={o?.value ?? ""} label={o?.label} />
                                                </Fragment>
                                              ))}
                                            </select>
                                            <input id={fd?.id} type="tel" inputMode="tel" value={fd?.value ?? ""} onChange={fd?.onChange} onPaste={fd?.onPaste} onBlur={fd?.onBlur} placeholder={fd?.placeholder} autoComplete="off" aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} className="input" style={sx(fd?.inputStyle)} />
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isDate ? (
                                        <>
                                          <div style={{"position": "relative"}}>
                                            <input id={fd?.id} value={fd?.value ?? ""} onChange={fd?.onChange} onBlur={fd?.onBlur} placeholder={fd?.placeholder} inputMode="numeric" maxLength={10} autoComplete="off" aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} className="input" style={sx(fd?.inputStyle)} />
                                            <button type="button" aria-label={fd?.calLabel} title={fd?.calLabel} onClick={fd?.onCal} style={{"position": "absolute", "right": "3px", "top": "50%", "transform": "translateY(-50%)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "30px", "height": "30px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                                              {txt(v.Is?.calendarDay)}
                                            </button>
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isSwitch ? (
                                        <>
                                          <label className="switch">
                                            <input id={fd?.id} type="checkbox" role="switch" checked={fd?.checked === "true"} onChange={fd?.onToggle} />
                                            {txt(fd?.text)}
                                          </label>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isCheck ? (
                                        <>
                                          <label className="checkbox">
                                            <input id={fd?.id} type="checkbox" checked={fd?.checked ?? false} onChange={fd?.onToggle} />
                                            <span>
                                              {txt(fd?.text)}
                                            </span>
                                          </label>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isRadio ? (
                                        <>
                                          <div role="radiogroup" tabIndex={-1} aria-describedby={fd?.describedBy} style={sx(fd?.radioStyle)}>
                                            {arr(fd?.radios).map((ra, $index: number) => (
                                              <Fragment key={$index}>
                                                <label style={sx(ra?.style)}>
                                                  <input type="radio" name={fd?.id} checked={ra?.checked === "true"} onChange={ra?.onClick} style={{"marginTop": "1px"}} />
                                                  <span style={{"display": "flex", "flexDirection": "column", "gap": "2px"}}>
                                                    <span style={{"fontWeight": "500"}}>
                                                      {txt(ra?.label)}
                                                    </span>
                                                    {ra?.hasDesc ? (
                                                      <>
                                                        <span style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                                          {txt(ra?.desc)}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                  </span>
                                                </label>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isChips ? (
                                        <>
                                          <div className="combobox-control canis-chips" style={sx(fd?.chipWrap)}>
                                            {arr(fd?.chips).map((cp, $index: number) => (
                                              <Fragment key={$index}>
                                                <span className="combobox-tag">
                                                  {txt(cp?.label)}
                                                  <button type="button" aria-label={cp?.removeLabel} onClick={cp?.onRemove}>
                                                    {txt(v.Is?.x)}
                                                  </button>
                                                </span>
                                              </Fragment>
                                            ))}
                                            <input id={fd?.id} value={fd?.chipValue ?? ""} onChange={fd?.onChipChange} onKeyDown={fd?.onChipKey} onBlur={fd?.onChipBlur} placeholder={fd?.placeholder} autoComplete="off" className="combobox-input" />
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isNotice ? (
                                        <>
                                          <div id={fd?.id} style={sx(fd?.nt?.style)}>
                                            <span style={sx(fd?.nt?.iconStyle)}>
                                              {txt(fd?.nt?.icon)}
                                            </span>
                                            <div style={{"flex": "1 1 auto", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                                              {fd?.nt?.hasTitle ? (
                                                <>
                                                  <strong style={{"fontWeight": "600"}}>
                                                    {txt(fd?.nt?.title)}
                                                  </strong>
                                                </>
                                              ) : null}
                                              {fd?.nt?.hasText ? (
                                                <>
                                                  <span>
                                                    {txt(fd?.nt?.text)}
                                                  </span>
                                                </>
                                              ) : null}
                                              {arr(fd?.items).map((it, $index: number) => (
                                                <Fragment key={$index}>
                                                  <div style={{"display": "flex", "alignItems": "flex-start", "justifyContent": "space-between", "gap": "10px", "paddingTop": "6px", "borderTop": "1px solid var(--border-soft)"}}>
                                                    <div style={{"minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "1px"}}>
                                                      {it?.hasTitle ? (
                                                        <>
                                                          <span style={{"fontWeight": "600"}}>
                                                            {txt(it?.title)}
                                                          </span>
                                                        </>
                                                      ) : null}
                                                      <span style={{"color": "var(--muted-foreground)"}}>
                                                        {txt(it?.text)}
                                                      </span>
                                                    </div>
                                                    <div style={{"display": "flex", "gap": "6px", "flex": "0 0 auto"}}>
                                                      {arr(it?.actions).map((a, $index: number) => (
                                                        <Fragment key={$index}>
                                                          <button type="button" onClick={a?.onClick} style={sx(a?.style)} className="hv-7133d57f">
                                                            {txt(a?.label)}
                                                          </button>
                                                        </Fragment>
                                                      ))}
                                                    </div>
                                                  </div>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isMergeField ? (
                                        <div className="table-wrap canis-mescla">
                                          <table className="table compact">
                                            <thead><tr><th scope="col">{"Campo"}</th>{arr(fd?.heads).map((h: any) => (
                                              <th key={h?.code} scope="col"><label className="canis-mescla-op"><input type="radio" name={fd?.id + "-principal"} checked={!!h?.on} onChange={h?.pick} /><span>{txt(h?.label)}</span>{h?.on ? <span className="badge success">{"principal"}</span> : null}</label><div className="text-secondary" style={{"fontWeight": 400}}>{txt(h?.sub)}</div></th>
                                            ))}</tr></thead>
                                            <tbody>{arr(fd?.rows).map((r: any) => (
                                              <tr key={r?.key}><th scope="row">{txt(r?.label)}</th>{r?.same ? <td colSpan={arr(fd?.heads).length} className={r?.empty ? "text-secondary" : undefined}>{r?.empty ? <em>{"vazio em todas"}</em> : txt(r?.same)}</td> : arr(r?.cells).map((c: any, i: number) => (
                                                <td key={i} className={c?.on ? "canis-mescla-on" : undefined}><label className="canis-mescla-op"><input type="radio" name={fd?.id + "-" + r?.key} checked={!!c?.on} onChange={c?.pick} />{c?.empty ? <em className="text-secondary">{"vazio"}</em> : <span>{txt(c?.text)}</span>}</label></td>
                                              ))}</tr>
                                            ))}</tbody>
                                          </table>
                                        </div>
                                      ) : null}
                                      {fd?.isRead ? (
                                        <>
                                          <div id={fd?.id} style={{"fontSize": ".875rem"}}>
                                            {txt(fd?.text)}
                                          </div>
                                          {fd?.hasSub ? (
                                            <>
                                              <div style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                                {txt(fd?.sub)}
                                              </div>
                                            </>
                                          ) : null}
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isButton ? (
                                        <>
                                          <button id={fd?.id} type="button" onClick={fd?.btn?.onClick} disabled={fd?.btn?.disabled} style={sx(fd?.btn?.style)} className="hv-7133d57f">
                                            {fd?.btn?.loading ? (
                                              <>
                                                <span style={{"display": "inline-flex", "animation": "canis-spin .8s linear infinite"}}>
                                                  {txt(v.Is?.loader)}
                                                </span>
                                              </>
                                            ) : null}
                                            {txt(fd?.btn?.icon)}
                                            <span>
                                              {txt(fd?.btn?.label)}
                                            </span>
                                          </button>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isPeople ? (
                                        <>
                                          <div style={{"display": "flex", "flexWrap": "wrap", "gap": "6px", "marginBottom": "6px"}}>
                                            {arr(fd?.chips).map((cp, $index: number) => (
                                              <Fragment key={$index}>
                                                <span className="combobox-tag">
                                                  {txt(cp?.label)}
                                                  <button type="button" aria-label={cp?.removeLabel} onClick={cp?.onRemove}>
                                                    {txt(v.Is?.x)}
                                                  </button>
                                                </span>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div className={fd?.open ? "combobox open" : "combobox"}>
                                            <input id={fd?.id} role="combobox" aria-expanded={fd?.expanded} aria-controls={fd?.listId} aria-activedescendant={fd?.activeId} aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} value={fd?.value ?? ""} onChange={fd?.onChange} onFocus={fd?.onFocus} onBlur={fd?.onBlur} onKeyDown={fd?.onKeyDown} placeholder={fd?.placeholder} autoComplete="off" className="input" style={sx(fd?.inputStyle)} />
                                            {fd?.open ? (
                                              <>
                                                <div id={fd?.listId} role="listbox" className="combobox-list">
                                                  {arr(fd?.options).map((op, $index: number) => (
                                                    <Fragment key={$index}>
                                                      <div id={op?.id} role="option" aria-selected={op?.selected} onMouseDown={op?.onMouseDown} className={`combobox-option${op?.active ? " active" : ""}${op?.create ? " combobox-create" : ""}`}>
                                                        <div style={{"minWidth": "0"}}>
                                                          <div>
                                                            {txt(op?.label)}
                                                          </div>
                                                          {op?.hasSub ? (
                                                            <>
                                                              <div style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                                                {txt(op?.sub)}
                                                              </div>
                                                            </>
                                                          ) : null}
                                                        </div>
                                                      </div>
                                                    </Fragment>
                                                  ))}
                                                </div>
                                              </>
                                            ) : null}
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.error ? (
                                        <>
                                          <div id={`${str(fd?.id)}-err`} role="alert" className="field-message">
                                            <span style={{"display": "inline-flex", "marginTop": "2px"}}>
                                              {txt(v.Is?.circleAlert)}
                                            </span>
                                            <span style={{"textWrap": "pretty"}}>
                                              {txt(fd?.error)}
                                              {arr(fd?.errorLinks).map((a, $index: number) => (
                                                <Fragment key={$index}>
                                                  {" "}
                                                  <button type="button" onClick={a?.onClick} style={sx(a?.style)}>
                                                    {txt(a?.label)}
                                                  </button>
                                                </Fragment>
                                              ))}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.warn ? (
                                        <>
                                          <div id={`${str(fd?.id)}-warn`} className="field-message warn">
                                            <span style={{"display": "inline-flex", "marginTop": "2px"}}>
                                              {txt(v.Is?.triangleAlert)}
                                            </span>
                                            <span style={{"textWrap": "pretty"}}>
                                              {txt(fd?.warn)}
                                              {arr(fd?.warnLinks).map((a, $index: number) => (
                                                <Fragment key={$index}>
                                                  {" "}
                                                  <button type="button" onClick={a?.onClick} style={sx(a?.style)}>
                                                    {txt(a?.label)}
                                                  </button>
                                                </Fragment>
                                              ))}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.hint ? (
                                        <>
                                          <div id={`${str(fd?.id)}-hint`} className="field-hint">
                                            {txt(fd?.hint)}
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                    </div>
                                    {" "}
                                  </Fragment>
                                ))}
                                {" "}
                              </div>
                              {" "}
                            </fieldset>
                            {" "}
                          </Fragment>
                        ))}
                        {" "}
                      </>
                    ) : null}
                    {" "}
                    {arr(ly?.blocks).map((b, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        {b?.isProbs ? (
                          <section className="canis-probs-sec">
                            <h3 className="overline">{txt(b?.title)}</h3>
                            <ul className="canis-probs card">
                              {arr(b?.items).map((pb, i2: number) => (
                                <li key={i2} className="canis-prob">
                                  <span className="canis-prob-icon" style={{ color: pb?.color }} title={pb?.level}>{txt(pb?.icon)}</span>
                                  <div style={{ minWidth: 0 }}>
                                    <b>{txt(pb?.label)}</b>
                                    {pb?.hasDetail ? <div className="text-secondary">{txt(pb?.detail)}</div> : null}
                                    {arr(pb?.actions).length ? (
                                      <div className="canis-prob-acts">
                                        {arr(pb?.actions).map((a, i3: number) => (
                                          <button key={i3} type="button" className="btn xs" onClick={a?.onClick} title={a?.title} aria-label={a?.label ? undefined : a?.title}>
                                            {txt(a?.icon)}<span>{txt(a?.label)}</span>
                                          </button>
                                        ))}
                                      </div>
                                    ) : null}
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </section>
                        ) : null}
                        {b?.isKV ? (
                          <>
                            <section style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
                              {" "}
                              {b?.hasTitle ? (
                                <div className="canis-area-head">
                                  <h3 style={{"margin": "0", "fontSize": ".75rem", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "var(--muted-foreground)"}}>
                                    {txt(b?.title)}
                                  </h3>
                                  {b?.vf ? (
                                    <>
                                      <span className="canis-area-date" style={sx(b?.vf?.textStyle)}>{txt(b?.vf?.text)}</span>
                                      {arr(b?.vf?.btns).map((a, i: number) => (
                                        <button key={i} type="button" onClick={a?.onClick} title={a?.title} aria-label={a?.title} style={sx(a?.style)} className="hv-7133d57f">{txt(a?.icon)}</button>
                                      ))}
                                    </>
                                  ) : null}
                                </div>
                              ) : null}
                              {" "}
                              <dl style={{"margin": "0", "display": "grid", "gridTemplateColumns": "minmax(140px, 210px) minmax(0, 1fr)", "gap": "10px 16px", "padding": "14px 16px", "border": "1px solid var(--border)", "borderRadius": "var(--radius)"}}>
                                {" "}
                                {arr(b?.rows).map((kv, $index: number) => (
                                  <Fragment key={$index}>
                                    <dt style={{"display": "flex", "alignItems": "flex-start", "gap": "2px", "fontSize": ".8125rem", "color": "var(--muted-foreground)", "paddingTop": "1px"}}>
                                      {txt(kv?.label)}
                                      {kv?.help ? (
                                        <>
                                          <button type="button" aria-label={kv?.help?.aria} onMouseEnter={kv?.help?.onEnter} onMouseLeave={kv?.help?.onLeave} onFocus={kv?.help?.onEnter} onBlur={kv?.help?.onLeave} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "24px", "height": "20px", "border": "0", "borderRadius": "999px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "help", "padding": "0"}}>
                                            {txt(v.Is?.info)}
                                          </button>
                                        </>
                                      ) : null}
                                    </dt>
                                    <dd style={{"margin": "0", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "2px"}}>
                                      <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "gap": "6px"}}>
                                        {kv?.isLink ? (
                                          <>
                                            <button type="button" onClick={kv?.onClick} style={{"padding": "0", "border": "0", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "textAlign": "left", "fontWeight": "500", "minHeight": "22px"}} className="hv-b305c5e0">
                                              {txt(kv?.text)}
                                            </button>
                                          </>
                                        ) : null}
                                        {kv?.isText ? (
                                          <>
                                            <span style={sx(kv?.textStyle)}>
                                              {txt(kv?.text)}
                                            </span>
                                          </>
                                        ) : null}
                                        {arr(kv?.badges).map((bd, $index: number) => (
                                          <Fragment key={$index}>
                                            <span style={sx(bd?.style)}>
                                              {txt(bd?.icon)}
                                              {txt(bd?.label)}
                                            </span>
                                          </Fragment>
                                        ))}
                                      </div>
                                      {kv?.hasSub ? (
                                        <>
                                          <span style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                            {txt(kv?.sub)}
                                          </span>
                                        </>
                                      ) : null}
                                    </dd>
                                  </Fragment>
                                ))}
                                {" "}
                                {b?.toggle ? (
                                  <>
                                    <dt style={{"gridColumn": "1 / -1"}}>
                                      <button type="button" aria-expanded={b?.toggle?.open} onClick={b?.toggle?.onClick} style={{"display": "inline-flex", "alignItems": "center", "gap": "4px", "minHeight": "24px", "padding": "0", "border": "0", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "fontSize": ".8125rem", "fontWeight": "500"}}>
                                        {txt(b?.toggle?.icon)}
                                        <span>
                                          {txt(b?.toggle?.label)}
                                        </span>
                                      </button>
                                    </dt>
                                  </>
                                ) : null}
                                {" "}
                                {arr(b?.more).map((kv, $index: number) => (
                                  <Fragment key={$index}>
                                    <dt style={{"fontSize": ".8125rem", "color": "var(--muted-foreground)", "paddingLeft": "18px"}}>
                                      {txt(kv?.label)}
                                    </dt>
                                    <dd style={{"margin": "0", "display": "flex", "flexDirection": "column", "gap": "2px"}}>
                                      <span style={sx(kv?.textStyle)}>
                                        {txt(kv?.text)}
                                      </span>
                                      {kv?.hasSub ? (
                                        <>
                                          <span style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                            {txt(kv?.sub)}
                                          </span>
                                        </>
                                      ) : null}
                                    </dd>
                                  </Fragment>
                                ))}
                                {" "}
                              </dl>
                              {" "}
                            </section>
                          </>
                        ) : null}
                        {" "}
                        {b?.isCards ? (
                          <>
                            <section style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
                              <div style={{"display": "flex", "alignItems": "flex-end", "justifyContent": "space-between", "gap": "12px"}}>
                                <div>
                                  <h3 style={{"margin": "0", "fontSize": ".75rem", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "var(--muted-foreground)"}}>
                                    {txt(b?.title)}
                                  </h3>
                                  {b?.sub ? <p style={{"margin": "2px 0 0", "fontSize": ".75rem", ...(b?.subStyle || {})}}>{txt(b?.sub)}</p> : null}
                                </div>
                                <div style={{"display": "flex", "gap": "8px"}}>
                                  {arr(b?.actions).map((a, $index: number) => (
                                    <Fragment key={$index}>
                                      <button type="button" onClick={a?.onClick} title={a?.title} aria-label={a?.label ? undefined : a?.title} style={sx(a?.style)} className="hv-7133d57f">
                                        {txt(a?.icon)}
                                        <span>
                                          {txt(a?.label)}
                                        </span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                              <div className="stat-grid">
                                {arr(b?.cards).map((cd, $index: number) => (
                                  <div key={$index} className="stat">
                                    <span className="stat-label">{txt(cd?.label)}</span>
                                    <span className={cd?.muted ? "stat-value text-secondary" : "stat-value"} title={cd?.full || undefined}>{txt(cd?.value)}</span>
                                    <span className="stat-delta">{txt(cd?.sub)}</span>
                                  </div>
                                ))}
                              </div>
                            </section>
                          </>
                        ) : null}
                        {" "}
                        {b?.isTable ? (
                          <>
                            <Disclose label={b?.disclosure}>
                            <section style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
                              {" "}
                              <div style={{"display": "flex", "alignItems": "flex-end", "justifyContent": "space-between", "gap": "12px", "flexWrap": "wrap"}}>
                                <div>
                                  {b?.hasTitle ? (
                                    <>
                                      <h3 style={{"margin": "0", "fontSize": ".75rem", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "var(--muted-foreground)"}}>
                                        {txt(b?.title)}
                                      </h3>
                                    </>
                                  ) : null}
                                  {b?.hasSub ? (
                                    <>
                                      <p style={{"margin": "2px 0 0", "fontSize": ".75rem", "color": "var(--muted-foreground)", ...(b?.subStyle || {})}}>
                                        {txt(b?.sub)}
                                      </p>
                                    </>
                                  ) : null}
                                </div>
                                <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}>
                                  {arr(b?.actions).map((a, $index: number) => (
                                    <Fragment key={$index}>
                                      <button type="button" onClick={a?.onClick} title={a?.title} aria-label={a?.label ? undefined : a?.title} style={sx(a?.style)} className="hv-7133d57f">
                                        {txt(a?.icon)}
                                        <span>
                                          {txt(a?.label)}
                                        </span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                              {" "}
                              {b?.showTable ? (
                                <>
                                  <div style={sx(b?.wrapStyle)}>
                                    {" "}
                                    <div style={{"overflowX": "auto", "border": "1px solid var(--border)", "borderRadius": "var(--radius)"}}>
                                      <table style={{"width": "100%", "borderCollapse": "separate", "borderSpacing": "0", "fontSize": ".8125rem"}}>
                                        <thead>
                                          <tr>
                                            {arr(b?.cols).map((hc, $index: number) => (
                                              <Fragment key={$index}>
                                                <th scope="col" aria-sort={hc?.ariaSort} style={sx(hc?.style)}>
                                                  <span style={{"display": "inline-flex", "alignItems": "center", "gap": "2px"}}>
                                                    {hc?.sortable ? (
                                                      <>
                                                        <button type="button" onClick={hc?.onSort} style={{"display": "inline-flex", "alignItems": "center", "gap": "4px", "padding": "0", "border": "0", "background": "transparent", "color": "inherit", "fontWeight": "600", "cursor": "pointer", "minHeight": "24px"}}>
                                                          {txt(hc?.label)}
                                                          {txt(hc?.sortIcon)}
                                                        </button>
                                                      </>
                                                    ) : null}
                                                    {hc?.notSortable ? (
                                                      <>
                                                        <span>
                                                          {txt(hc?.label)}
                                                        </span>
                                                      </>
                                                    ) : null}
                                                    {hc?.help ? (
                                                      <>
                                                        <button type="button" aria-label={hc?.help?.aria} onMouseEnter={hc?.help?.onEnter} onMouseLeave={hc?.help?.onLeave} onFocus={hc?.help?.onEnter} onBlur={hc?.help?.onLeave} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "24px", "height": "24px", "border": "0", "borderRadius": "999px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "help", "padding": "0"}}>
                                                          {txt(v.Is?.info)}
                                                        </button>
                                                      </>
                                                    ) : null}
                                                  </span>
                                                </th>
                                              </Fragment>
                                            ))}
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {arr(b?.rows).map((tr, $index: number) => (
                                            <Fragment key={$index}>
                                              <tr onClick={tr?.onClick} style={sx(tr?.trStyle)}>
                                                {arr(tr?.cells).map((c, $index: number) => (
                                                  <Fragment key={$index}>
                                                    <td data-num={c?.num} style={sx(c?.tdStyle)}>
                                                      {" "}
                                                      <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "flexWrap": "wrap", "minWidth": "0"}}>
                                                        {" "}
                                                        {c?.health ? (
                                                          <>
                                                            <button type="button" aria-label={c?.health?.aria} onMouseEnter={c?.health?.onEnter} onMouseLeave={c?.health?.onLeave} onFocus={c?.health?.onEnter} onBlur={c?.health?.onLeave} onClick={c?.health?.onClick} className={c?.health?.cls}>
                                                              {txt(c?.health?.icon)}
                                                              <span>
                                                                {txt(c?.health?.label)}
                                                              </span>
                                                            </button>
                                                          </>
                                                        ) : null}
                                                        {" "}
                                                        {c?.lead ? (
                                                          <>
                                                            <span role="img" aria-label={c?.leadTitle} title={c?.leadTitle} style={sx(c?.leadStyle)}>
                                                              {txt(c?.lead)}
                                                            </span>
                                                          </>
                                                        ) : null}
                                                        {arr(c?.leads).map((ld, li: number) => <span key={li} role="img" aria-label={ld?.title} title={ld?.title} style={sx(ld?.style)}>{txt(ld?.icon)}</span>)}
                                                        {" "}
                                                        {c?.isLink ? (
                                                          <>
                                                            <button type="button" onClick={c?.onClick} style={{"padding": "0", "border": "0", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "textAlign": "left", "fontWeight": "500", "minHeight": "22px"}} className="hv-b305c5e0">
                                                              {arr(c?.parts).map((pt, $index: number) => (
                                                                <Fragment key={$index}>
                                                                  <span style={sx(pt?.s)}>
                                                                    {txt(pt?.t)}
                                                                  </span>
                                                                </Fragment>
                                                              ))}
                                                            </button>
                                                          </>
                                                        ) : null}
                                                        {" "}
                                                        {c?.isText ? (
                                                          <>
                                                            <span style={sx(c?.textStyle)}>
                                                              {arr(c?.parts).map((pt, $index: number) => (
                                                                <Fragment key={$index}>
                                                                  <span style={sx(pt?.s)}>
                                                                    {txt(pt?.t)}
                                                                  </span>
                                                                </Fragment>
                                                              ))}
                                                            </span>
                                                          </>
                                                        ) : null}
                                                        {" "}
                                                        {arr(c?.badges).map((bd, $index: number) => (
                                                          <Fragment key={$index}>
                                                            <span style={sx(bd?.style)}>
                                                              {txt(bd?.icon)}
                                                              {txt(bd?.label)}
                                                            </span>
                                                          </Fragment>
                                                        ))}
                                                        {" "}
                                                        {arr(c?.actions).map((a, $index: number) => (
                                                          <Fragment key={$index}>
                                                            <button type="button" onClick={a?.onClick} title={a?.title} aria-label={a?.title} style={sx(a?.style)} className="hv-2da4ded6">
                                                              {txt(a?.icon)}
                                                              {a?.label ? (
                                                                <>
                                                                  <span>
                                                                    {txt(a?.label)}
                                                                  </span>
                                                                </>
                                                              ) : null}
                                                            </button>
                                                          </Fragment>
                                                        ))}
                                                        {" "}
                                                      </div>
                                                      {" "}
                                                      {c?.sub ? (
                                                        <>
                                                          <div className="canis-sub" style={{"fontSize": ".75rem", "color": "var(--muted-foreground)", "marginTop": "1px"}}>
                                                            {txt(c?.sub)}
                                                          </div>
                                                        </>
                                                      ) : null}
                                                      {" "}
                                                      {c?.warn ? (
                                                        <>
                                                          <div style={{"display": "flex", "gap": "4px", "alignItems": "center", "fontSize": ".75rem", "color": "var(--warn-fg)", "marginTop": "2px"}}>
                                                            {txt(v.Is?.triangleAlert)}
                                                            <span>
                                                              {txt(c?.warn)}
                                                            </span>
                                                          </div>
                                                        </>
                                                      ) : null}
                                                      {" "}
                                                    </td>
                                                  </Fragment>
                                                ))}
                                              </tr>
                                            </Fragment>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                    {" "}
                                    {b?.hasChart ? (
                                      <>
                                        <figure style={{"margin": "0", "padding": "12px 14px", "border": "1px solid var(--border)", "borderRadius": "var(--radius)", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                                          <figcaption style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                            {txt(b?.chart?.title)}
                                          </figcaption>
                                          <svg viewBox="0 0 240 96" width="100%" height={96} role="img" aria-label={b?.chart?.aria} style={{"overflow": "visible"}}>
                                            <polyline points={b?.chart?.points} fill="none" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" style={{"stroke": "var(--primary)"}} />
                                            {arr(b?.chart?.dots).map((d, $index: number) => (
                                              <Fragment key={$index}>
                                                <circle cx={d?.cx} cy={d?.cy} r={3.5} strokeWidth={2} style={{"fill": "var(--background)", "stroke": "var(--primary)"}} />
                                              </Fragment>
                                            ))}
                                          </svg>
                                          <div style={{"display": "flex", "justifyContent": "space-between", "fontSize": ".6875rem", "color": "var(--muted-foreground)", "fontVariantNumeric": "tabular-nums"}}>
                                            {arr(b?.chart?.years).map((y, $index: number) => (
                                              <Fragment key={$index}>
                                                <span>
                                                  {txt(y?.t)}
                                                </span>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div style={{"display": "flex", "justifyContent": "space-between", "gap": "8px", "fontSize": ".75rem", "fontVariantNumeric": "tabular-nums"}}>
                                            <span style={{"color": "var(--muted-foreground)"}}>
                                              {txt(b?.chart?.first)}
                                            </span>
                                            <span style={{"fontWeight": "600"}}>
                                              {txt(b?.chart?.last)}
                                            </span>
                                          </div>
                                        </figure>
                                      </>
                                    ) : null}
                                    {" "}
                                  </div>
                                </>
                              ) : null}
                              {" "}
                              {b?.empty ? (
                                <>
                                  <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "padding": "14px 16px", "border": "1px dashed var(--border-strong)", "borderRadius": "var(--radius)", "color": "var(--muted-foreground)", "fontSize": ".875rem"}}>
                                    <span>
                                      {txt(b?.empty?.text)}
                                    </span>
                                    {b?.empty?.action ? (
                                      <>
                                        <button type="button" onClick={b?.empty?.action?.onClick} style={{"height": "30px", "padding": "0 10px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "color": "var(--foreground)", "cursor": "pointer", "fontWeight": "500"}} className="hv-2da4ded6">
                                          {txt(b?.empty?.action?.label)}
                                        </button>
                                      </>
                                    ) : null}
                                  </div>
                                </>
                              ) : null}
                              {" "}
                            </section>
                            </Disclose>
                          </>
                        ) : null}
                        {" "}
                        {b?.isEmpty ? (
                          <>
                            <div style={{"display": "flex", "flexDirection": "column", "alignItems": "flex-start", "gap": "10px", "padding": "18px 16px", "border": "1px dashed var(--border-strong)", "borderRadius": "var(--radius)"}}>
                              <span style={{"fontSize": ".9375rem"}}>
                                {txt(b?.text)}
                              </span>
                              <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}>
                                {arr(b?.actions).map((a, $index: number) => (
                                  <Fragment key={$index}>
                                    <button type="button" onClick={a?.onClick} title={a?.title} aria-label={a?.label ? undefined : a?.title} style={sx(a?.style)} className="hv-7133d57f">
                                      {txt(a?.icon)}
                                      <span>
                                        {txt(a?.label)}
                                      </span>
                                    </button>
                                  </Fragment>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : null}
                        {" "}
                        {b?.isNotes ? (
                          <>
                            <section style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}>
                              {" "}
                              {b?.canWrite ? (
                                <>
                                  <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
                                    <label htmlFor={b?.id} style={{"fontSize": ".8125rem", "fontWeight": "500"}}>
                                      {"Nova nota"}
                                    </label>
                                    <textarea id={b?.id} rows={3} value={b?.value ?? ""} onChange={b?.onChange} maxLength={5000} placeholder="Um fato com data, uma conversa, um combinado. Quebras de linha são mantidas." style={{"width": "100%", "padding": "8px 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "lineHeight": "1.5", "resize": "vertical"}} />
                                    <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "8px"}}>
                                      <span style={{"fontSize": ".75rem", "color": "var(--muted-foreground)", "fontVariantNumeric": "tabular-nums"}}>
                                        {txt(b?.counter)}
                                      </span>
                                      <button type="button" onClick={b?.postBtn?.onClick} disabled={b?.postBtn?.disabled} style={sx(b?.postBtn?.style)} className="hv-7133d57f">
                                        {txt(b?.postBtn?.icon)}
                                        <span>
                                          {txt(b?.postBtn?.label)}
                                        </span>
                                      </button>
                                    </div>
                                  </div>
                                </>
                              ) : null}
                              {" "}
                              {b?.empty ? (
                                <>
                                  <p style={{"margin": "0", "color": "var(--muted-foreground)"}}>
                                    {"Nenhuma nota."}
                                  </p>
                                </>
                              ) : null}
                              {" "}
                              <ol style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                                {arr(b?.items).map((n, $index: number) => (
                                  <Fragment key={$index}>
                                    <li style={{"display": "flex", "gap": "10px", "padding": "12px 14px", "border": "1px solid var(--border)", "borderRadius": "var(--radius)"}}>
                                      <span aria-hidden="true" style={{"width": "28px", "height": "28px", "flex": "0 0 auto", "borderRadius": "999px", "background": "var(--muted)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "fontSize": ".6875rem", "fontWeight": "600"}}>
                                        {txt(n?.initials)}
                                      </span>
                                      <div style={{"flex": "1 1 auto", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                                        <div style={{"display": "flex", "justifyContent": "space-between", "gap": "8px", "alignItems": "center", "flexWrap": "wrap"}}>
                                          <div>
                                            <strong style={{"fontSize": ".8125rem", "fontWeight": "600"}}>
                                              {txt(n?.author)}
                                            </strong>
                                            <span style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                              {" · "}
                                              {txt(n?.when)}
                                            </span>
                                          </div>
                                          <div style={{"display": "flex", "gap": "4px"}}>
                                            {arr(n?.actions).map((a, $index: number) => (
                                              <Fragment key={$index}>
                                                <button type="button" onClick={a?.onClick} title={a?.title} aria-label={a?.label ? undefined : a?.title} style={sx(a?.style)} className="hv-2da4ded6">
                                                  {txt(a?.icon)}
                                                  <span>
                                                    {txt(a?.label)}
                                                  </span>
                                                </button>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </div>
                                        {n?.notEditing ? (
                                          <>
                                            <p style={{"margin": "0", "whiteSpace": "pre-wrap", "overflowWrap": "anywhere"}}>
                                              {txt(n?.text)}
                                            </p>
                                          </>
                                        ) : null}
                                        {n?.editing ? (
                                          <>
                                            <textarea aria-label="Editar nota" rows={3} value={n?.editVal ?? ""} onChange={n?.onEditVal} style={{"width": "100%", "padding": "8px 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "lineHeight": "1.5"}} />
                                            <div style={{"display": "flex", "gap": "6px"}}>
                                              {arr(n?.editActions).map((a, $index: number) => (
                                                <Fragment key={$index}>
                                                  <button type="button" onClick={a?.onClick} style={sx(a?.style)} className="hv-7133d57f">
                                                    <span>
                                                      {txt(a?.label)}
                                                    </span>
                                                  </button>
                                                </Fragment>
                                              ))}
                                            </div>
                                          </>
                                        ) : null}
                                      </div>
                                    </li>
                                  </Fragment>
                                ))}
                              </ol>
                              {" "}
                            </section>
                          </>
                        ) : null}
                        {" "}
                        {b?.isHistory ? (
                          <>
                            <section style={{"display": "flex", "flexDirection": "column", "gap": "14px"}}>
                              {" "}
                              <div style={{"display": "flex", "alignItems": "center", "gap": "8px"}}>
                                <label style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontSize": ".8125rem", "color": "var(--muted-foreground)"}}>
                                  {"Filtrar por ação"}
                                  <select value={b?.value ?? ""} onChange={b?.onChange} style={{"height": "32px", "padding": "0 6px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "color": "var(--foreground)"}}>
                                    {arr(b?.options).map((o, $index: number) => (
                                      <Fragment key={$index}>
                                        <option value={o?.value ?? ""} label={o?.label} />
                                      </Fragment>
                                    ))}
                                  </select>
                                </label>
                              </div>
                              {" "}
                              {b?.empty ? (
                                <>
                                  <p style={{"margin": "0", "color": "var(--muted-foreground)"}}>
                                    {"Nenhum registro no histórico."}
                                  </p>
                                </>
                              ) : null}
                              {" "}
                              {arr(b?.groups).map((g, $index: number) => (
                                <Fragment key={$index}>
                                  <div style={{"display": "flex", "flexDirection": "column", "gap": "6px"}}>
                                    <h3 style={{"margin": "0", "fontSize": ".75rem", "fontWeight": "600", "color": "var(--muted-foreground)"}}>
                                      {txt(g?.day)}
                                    </h3>
                                    <ol style={{"listStyle": "none", "margin": "0", "padding": "0 0 0 12px", "borderLeft": "2px solid var(--border)", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                                      {arr(g?.items).map((h, $index: number) => (
                                        <Fragment key={$index}>
                                          <li style={{"display": "flex", "flexDirection": "column", "gap": "2px", "paddingLeft": "10px"}}>
                                            <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap", "alignItems": "baseline"}}>
                                              <span style={{"fontFamily": "var(--mono)", "fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                                {txt(h?.time)}
                                              </span>
                                              <strong style={{"fontWeight": "600"}}>
                                                {txt(h?.action)}
                                              </strong>
                                              <span style={{"color": "var(--muted-foreground)"}}>
                                                {"por "}
                                                {txt(h?.user)}
                                              </span>
                                            </div>
                                            {h?.hasChange ? (
                                              <>
                                                <span style={{"fontSize": ".8125rem"}}>
                                                  {txt(h?.change)}
                                                </span>
                                              </>
                                            ) : null}
                                            {h?.hasDetail ? (
                                              <>
                                                <span style={{"fontSize": ".8125rem", "color": "var(--muted-foreground)"}}>
                                                  {txt(h?.detail)}
                                                </span>
                                              </>
                                            ) : null}
                                          </li>
                                        </Fragment>
                                      ))}
                                    </ol>
                                  </div>
                                </Fragment>
                              ))}
                              {" "}
                            </section>
                          </>
                        ) : null}
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                  </div>
                  {" "}
                </div>
                );
                const tabs = (<>
                        {arr(ly?.tabs).map((tb, $index: number) => (
                          <button key={$index} type="button" role="tab" className="tab" aria-selected={tb?.selected} tabIndex={tb?.selected ? 0 : -1} onClick={tb?.onClick}>
                            {txt(tb?.label)}
                            {tb?.hasCount ? <span className="nav-count">{txt(tb?.count)}</span> : null}
                          </button>
                        ))}
                </>);
                return (
            <Fragment>
              {" "}
              {ly?.hasBackdrop ? (
                <>
                  <div aria-hidden="true" onClick={ly?.onBackdrop} style={sx(closing ? exitAnim(ly?.backStyle) : ly?.backStyle)} />
                </>
              ) : null}
              {" "}
              <div role={ly?.role} aria-modal={ly?.modal} aria-labelledby={ly?.labelId} data-layer-top={closing ? undefined : ly?.top} aria-hidden={closing || undefined} onKeyDown={ly?.onKey} className={ly?.cls} style={sx(closing ? exitAnim(ly?.boxStyle) : ly?.boxStyle)}>
                {" "}
                {ly?.isPage ? (
                  <div className="record-page">
                    <header className="record-bar">
                      {ly?.hd?.crumb ? (
                        <button type="button" className="record-back" onClick={ly?.hd?.crumb?.onClick}>{txt(v.Is?.arrowLeft)}<span>{txt(ly?.hd?.crumb?.label)}</span></button>
                      ) : null}
                      <div className="record-tools">
                        {ly?.page?.pos ? <span className="record-pos"><b>{txt(ly?.page?.pos?.n)}</b>{" de " + ly?.page?.pos?.total}</span> : null}
                        {arr(ly?.hd?.nav).map((nb, $index: number) => (
                          <button key={$index} type="button" id={nb?.id} className="btn ghost icon" aria-label={nb?.label} title={nb?.label} disabled={nb?.disabled} onClick={nb?.onClick}>{txt(nb?.icon)}</button>
                        ))}
                        {arr(ly?.hd?.nav).length ? <span className="divider-v" aria-hidden="true" /> : null}
                        {ly?.hd?.more ? (
                          <button type="button" className="btn ghost icon" aria-label={ly?.hd?.more?.label} title={ly?.hd?.more?.label} aria-haspopup="menu" onClick={ly?.hd?.more?.onClick}>{txt(v.I?.more)}</button>
                        ) : null}
                        {ly?.hd?.expand ? (
                          <button type="button" className="btn ghost icon record-collapse" aria-label={ly?.hd?.expand?.label} title={ly?.hd?.expand?.label} onClick={ly?.hd?.expand?.onClick}>{txt(ly?.hd?.expand?.icon)}</button>
                        ) : null}
                        {ly?.page?.close ? (
                          <button type="button" className="btn ghost icon" aria-label={ly?.page?.close?.label} title={ly?.page?.close?.label} onClick={ly?.page?.close?.onClick}>{txt(v.I?.x)}</button>
                        ) : null}
                      </div>
                    </header>
                    <div className="record-scroll">
                      <section className="record-head" aria-labelledby={ly?.labelId}>
                        <div className="record-id">
                          {ly?.hd?.avatar ? <span className={"avatar lg brand" + (ly?.hd?.square ? " square" : "")} aria-hidden="true">{txt(ly?.hd?.avatar)}</span> : null}
                          <div className="record-name">
                            <div className="record-title">
                              <h1 id={ly?.labelId}>{txt(ly?.hd?.title)}</h1>
                              {arr(ly?.hd?.badges).length || ly?.hd?.health ? (
                                <span className="record-badges">
                                  {arr(ly?.hd?.badges).map((bd, $index: number) => (
                                    <span key={$index} tabIndex={bd?.tab} onMouseEnter={bd?.onEnter} onMouseLeave={bd?.onLeave} onFocus={bd?.onEnter} onBlur={bd?.onLeave} style={sx(bd?.style)}>{txt(bd?.icon)}{txt(bd?.label)}</span>
                                  ))}
                                  {ly?.hd?.health ? (
                                    <button type="button" aria-label={ly?.hd?.health?.aria} onMouseEnter={ly?.hd?.health?.onEnter} onMouseLeave={ly?.hd?.health?.onLeave} onFocus={ly?.hd?.health?.onEnter} onBlur={ly?.hd?.health?.onLeave} onClick={ly?.hd?.health?.onClick} className={ly?.hd?.health?.cls} style={{"cursor": "pointer"}}>{txt(ly?.hd?.health?.icon)}<span>{txt(ly?.hd?.health?.label)}</span></button>
                                  ) : null}
                                </span>
                              ) : null}
                            </div>
                            {ly?.hd?.hasSub ? <div className="record-sub">{txt(ly?.hd?.sub)}</div> : null}
                            {ly?.hd?.hasLine ? (
                              <div className={"record-sub" + (ly?.hd?.hasSub ? " canis-rec-line" : "")}>
                                {arr(ly?.hd?.line).map((ln, $index: number) => (
                                  <Fragment key={$index}>
                                    {ln?.isLink ? <button type="button" onClick={ln?.onClick} className="canis-rec-link">{txt(ln?.text)}</button> : <span style={{"whiteSpace": "pre"}}>{txt(ln?.text)}</span>}
                                  </Fragment>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        </div>
                        {ly?.hd?.hasMeta || ly?.hasActions ? (
                          <div className="record-side">
                            {ly?.hd?.hasMeta ? (
                              <dl className="record-meta">
                                {arr(ly?.hd?.meta).map((mt, $index: number) => (
                                  <Fragment key={$index}>
                                    <dt>
                                      {txt(mt?.label)}
                                      {mt?.help ? <button type="button" className="canis-meta-help" aria-label={mt?.help?.aria} onMouseEnter={mt?.help?.onEnter} onMouseLeave={mt?.help?.onLeave} onFocus={mt?.help?.onEnter} onBlur={mt?.help?.onLeave}>{txt(v.Is?.info)}</button> : null}
                                    </dt>
                                    <dd>{txt(mt?.value)}</dd>
                                  </Fragment>
                                ))}
                              </dl>
                            ) : null}
                            {ly?.hasActions ? (
                              <div className="canis-rec-actions">
                                {arr(ly?.hd?.actions).map((a, $index: number) => (
                                  <button key={$index} type="button" onClick={a?.onClick} disabled={a?.disabled} title={a?.title} aria-label={a?.label ? undefined : a?.title} style={sx(a?.style)} className="hv-7133d57f">
                                    {txt(a?.icon)}
                                    {a?.label ? <span>{txt(a?.label)}</span> : null}
                                  </button>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </section>
                      {ly?.hasTabs ? (
                        <div className="record-tabs">
                          <div role="tablist" aria-label="Seções do registro" className="tabs">
                            {tabs}
                          </div>
                        </div>
                      ) : null}
                      {body}
                    </div>
                    {ly?.ft?.show ? (
                      <footer className="record-foot"><span className="record-keys">{txt(ly?.page?.keys)}</span>{ly?.page?.pos ? <span className="record-pos">{txt(ly?.page?.pos?.n) + " de " + ly?.page?.pos?.total}</span> : null}</footer>
                    ) : null}
                  </div>
                ) : (
                  <>
                <div style={sx(ly?.hdStyle)}>
                  {" "}
                  <div style={{"display": "flex", "alignItems": "flex-start", "gap": "14px"}}>
                    {" "}
                    {ly?.hd?.avatar ? (
                      <>
                        <div aria-hidden="true" style={sx(ly?.hd?.avatarStyle)}>
                          {txt(ly?.hd?.avatar)}
                        </div>
                      </>
                    ) : null}
                    {" "}
                    <div style={{"flex": "1 1 auto", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
                      {" "}
                      {ly?.hd?.crumb ? (
                        <>
                          <button type="button" onClick={ly?.hd?.crumb?.onClick} style={{"display": "inline-flex", "alignItems": "center", "gap": "4px", "alignSelf": "flex-start", "minHeight": "24px", "padding": "0", "border": "0", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer", "fontSize": ".8125rem"}} className="hv-60101100">
                            {txt(v.Is?.arrowLeft)}
                            <span>
                              {txt(ly?.hd?.crumb?.label)}
                            </span>
                          </button>
                        </>
                      ) : null}
                      {" "}
                      <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "flexWrap": "wrap"}}>
                        {" "}
                        <h2 id={ly?.labelId} style={sx(ly?.hd?.titleStyle)}>
                          {txt(ly?.hd?.title)}
                        </h2>
                        {" "}
                        {arr(ly?.hd?.badges).map((bd, $index: number) => (
                          <Fragment key={$index}>
                            <span tabIndex={bd?.tab} onMouseEnter={bd?.onEnter} onMouseLeave={bd?.onLeave} onFocus={bd?.onEnter} onBlur={bd?.onLeave} style={sx(bd?.style)}>
                              {txt(bd?.icon)}
                              {txt(bd?.label)}
                            </span>
                          </Fragment>
                        ))}
                        {" "}
                        {ly?.hd?.health ? (
                          <>
                            <button type="button" aria-label={ly?.hd?.health?.aria} onMouseEnter={ly?.hd?.health?.onEnter} onMouseLeave={ly?.hd?.health?.onLeave} onFocus={ly?.hd?.health?.onEnter} onBlur={ly?.hd?.health?.onLeave} onClick={ly?.hd?.health?.onClick} className={ly?.hd?.health?.cls} style={{"cursor": "pointer"}}>
                              {txt(ly?.hd?.health?.icon)}
                              <span>
                                {txt(ly?.hd?.health?.label)}
                              </span>
                            </button>
                          </>
                        ) : null}
                        {" "}
                      </div>
                      {" "}
                      {ly?.hd?.hasSub ? (
                        <>
                          <div style={{"color": "var(--muted-foreground)", "fontSize": ".875rem", "textWrap": "pretty"}}>
                            {txt(ly?.hd?.sub)}
                          </div>
                        </>
                      ) : null}
                      {" "}
                      {ly?.hd?.hasLine ? (
                        <>
                          <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "fontSize": ".875rem"}}>
                            {arr(ly?.hd?.line).map((ln, $index: number) => (
                              <Fragment key={$index}>
                                {ln?.isLink ? (
                                  <>
                                    <button type="button" onClick={ln?.onClick} style={{"padding": "0", "border": "0", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "fontWeight": "500", "minHeight": "24px"}} className="hv-b305c5e0">
                                      {txt(ln?.text)}
                                    </button>
                                  </>
                                ) : null}
                                {ln?.isText ? (
                                  <>
                                    <span style={{"whiteSpace": "pre"}}>
                                      {txt(ln?.text)}
                                    </span>
                                  </>
                                ) : null}
                              </Fragment>
                            ))}
                          </div>
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                    <div style={{"display": "flex", "alignItems": "center", "gap": "2px", "flex": "0 0 auto"}}>
                      {ly?.hd?.more ? (
                        <button type="button" className="btn ghost icon" aria-label={ly?.hd?.more?.label} title={ly?.hd?.more?.label} aria-haspopup="menu" onClick={ly?.hd?.more?.onClick}>{txt(v.I?.more)}</button>
                      ) : null}
                      {arr(ly?.hd?.nav).map((nb, $index: number) => (
                        <button key={$index} type="button" id={nb?.id} className="btn ghost icon" aria-label={nb?.label} title={nb?.label} disabled={nb?.disabled} onClick={nb?.onClick}>
                          {txt(nb?.icon)}
                        </button>
                      ))}
                      {ly?.hd?.expand ? (
                        <>
                          <button type="button" aria-label={ly?.hd?.expand?.label} title={ly?.hd?.expand?.label} onClick={ly?.hd?.expand?.onClick} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "32px", "height": "32px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                            {txt(ly?.hd?.expand?.icon)}
                          </button>
                        </>
                      ) : null}
                      {" "}
                      {ly?.hd?.close ? (
                        <>
                          <button type="button" aria-label="Fechar" title="Fechar (Esc)" onClick={ly?.hd?.close} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "32px", "height": "32px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                            {txt(v.I?.x)}
                          </button>
                        </>
                      ) : null}
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                  {ly?.hd?.hasMeta || ly?.hasActions ? (
                    <div className="canis-rec-bar">
                      <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}>
                        {arr(ly?.hd?.actions).map((a, $index: number) => (
                          <Fragment key={$index}>
                            <button type="button" onClick={a?.onClick} disabled={a?.disabled} title={a?.title} aria-label={a?.label ? undefined : a?.title} style={sx(a?.style)} className="hv-7133d57f">
                              {txt(a?.icon)}
                              {a?.label ? (
                                <>
                                  <span>
                                    {txt(a?.label)}
                                  </span>
                                </>
                              ) : null}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                      <div className="canis-rec-meta">
                        {arr(ly?.hd?.meta).map((mt, $index: number) => (
                          <Fragment key={$index}>
                            <span style={{"display": "inline-flex", "alignItems": "center", "gap": "4px"}}>
                              <span>
                                {txt(mt?.label)}
                              </span>
                              {mt?.help ? (
                                <>
                                  <button type="button" aria-label={mt?.help?.aria} onMouseEnter={mt?.help?.onEnter} onMouseLeave={mt?.help?.onLeave} onFocus={mt?.help?.onEnter} onBlur={mt?.help?.onLeave} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "24px", "height": "24px", "border": "0", "borderRadius": "999px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "help", "padding": "0"}}>
                                    {txt(v.Is?.info)}
                                  </button>
                                </>
                              ) : null}
                              <span style={{"color": "var(--foreground)", "fontVariantNumeric": "tabular-nums"}}>
                                {txt(mt?.value)}
                              </span>
                            </span>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {" "}
                  {ly?.hasTabs ? (
                    <>
                      <div role="tablist" aria-label="Seções do registro" className="tabs canis-rec-tabs">
                          {tabs}
                      </div>
                    </>
                  ) : null}
                  {" "}

                  {" "}
                </div>
                {body}
                {ly?.ft?.show ? (
                  <>
                    <div style={{"flex": "0 0 auto", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "padding": "16px 24px", "borderTop": "1px solid var(--border-soft)"}}>
                      <span style={{"fontSize": "var(--text-sm)", "color": "var(--muted-foreground)", "fontVariantNumeric": "tabular-nums", "flex": "1 1 auto", "minWidth": "0", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}} title={ly?.ft?.hint}>
                        {txt(ly?.ft?.hint)}
                      </span>
                      <div style={{"display": "flex", "gap": "12px"}}>
                        {arr(ly?.ft?.right).map((a, $index: number) => (
                          <Fragment key={$index}>
                            <button type="button" onClick={a?.onClick} disabled={a?.disabled} title={a?.title} aria-label={a?.label ? undefined : a?.title} style={sx(a?.style)} className="hv-7133d57f">
                              {a?.loading ? (
                                <>
                                  <span style={{"display": "inline-flex", "animation": "canis-spin .8s linear infinite"}}>
                                    {txt(v.Is?.loader)}
                                  </span>
                                </>
                              ) : null}
                              <span>
                                {txt(a?.label)}
                              </span>
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </>
                ) : null}
                  </>
                )}
                {" "}
              </div>
              {" "}
            </Fragment>
          ); }} />
          {" "}
          <ExitList items={v.pop?.show ? [v.pop] : []} keyOf={(pp: any) => String(pp?.key)} ms={140} render={(pp: any, closing: boolean) => (
            <>
              {" "}
              {pp?.catcher && !closing ? (
                <>
                  <div aria-hidden="true" onClick={pp?.onCatch} style={{"position": "fixed", "inset": "0", "zIndex": "89"}} />
                </>
              ) : null}
              {" "}
              <div onMouseEnter={closing ? undefined : pp?.onEnter} onMouseLeave={closing ? undefined : pp?.onLeave} aria-hidden={closing || undefined} style={sx(closing ? { ...pp?.style, animation: "grin-scale-out var(--dur-fast) var(--ease) forwards", pointerEvents: "none" } : { ...pp?.style, animation: "grin-scale-in var(--dur) var(--ease)" })}>
                {" "}
                <div style={{"background": "var(--popover)", "border": "1px solid var(--border)", "borderRadius": "var(--radius)", "boxShadow": "var(--shadow-lg)", "padding": "6px", "maxHeight": "inherit", "overflow": "auto", "fontSize": ".8125rem"}}>
                  {" "}
                  {pp?.isTip ? (
                    <>
                      <div role="tooltip" style={{"padding": "4px 6px", "display": "flex", "flexDirection": "column", "gap": "4px", "lineHeight": "1.45"}}>
                        {arr(pp?.lines).map((ln, $index: number) => (
                          <Fragment key={$index}>
                            <span>
                              {txt(ln)}
                            </span>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {" "}
                  {pp?.isHealth ? (
                    <div className="health-list" role="dialog" aria-label={pp?.title} style={{"padding": "0", "width": "auto"}}>
                      <ul>
                        {arr(pp?.problems).map((pr, $index: number) => (
                          <li key={$index} className={`health-item ${str(pr?.tone)}`}>
                            {txt(pr?.icon)}
                            <b>{txt(pr?.label)}</b>
                            {pr?.detail ? <small>{txt(pr?.detail)}</small> : null}
                            {arr(pr?.actions).length ? (
                              <div className="health-actions">
                                {arr(pr?.actions).map((a, i2: number) => (
                                  <button key={i2} type="button" className="btn xs" data-pop-first={a?.first} onClick={a?.onClick} title={a?.title} aria-label={a?.label ? undefined : a?.title}>
                                    {txt(a?.icon)}
                                    <span>{txt(a?.label)}</span>
                                  </button>
                                ))}
                              </div>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {pp?.isMenu ? (
                    <>
                      <div role="menu" style={{"display": "flex", "flexDirection": "column", "gap": "1px"}}>
                        {arr(pp?.items).map((mi, $index: number) => (
                          <Fragment key={$index}>
                            {mi?.isSep ? (
                              <>
                                <div role="separator" style={{"height": "1px", "background": "var(--border)", "margin": "4px -6px"}} />
                              </>
                            ) : null}
                            {mi?.isHeader ? (
                              <>
                                <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "padding": "10px 8px 4px", "fontSize": "var(--text-sm)", "fontWeight": "500", "color": mi?.color || "var(--muted-foreground)"}}>
                                  {mi?.icon ? txt(mi?.icon) : null}
                                  {txt(mi?.label)}
                                </div>
                              </>
                            ) : null}
                            {mi?.isItem ? (
                              <>
                                <button type="button" role="menuitem" data-pop-first={mi?.first} onClick={mi?.onClick} style={sx(mi?.style)} className="hv-2da4ded6">
                                  <span style={{"display": "inline-flex", "width": "16px", "flex": "0 0 auto"}}>
                                    {txt(mi?.check)}
                                  </span>
                                  {mi?.icon ? (
                                    <>
                                      <span style={{"display": "inline-flex", "flex": "0 0 auto", "color": "var(--muted-foreground)"}}>
                                        {txt(mi?.icon)}
                                      </span>
                                    </>
                                  ) : null}
                                  <span style={{"flex": "1 1 auto"}}>
                                    {txt(mi?.label)}
                                  </span>
                                  {mi?.hint ? (
                                    <>
                                      <span style={{"fontSize": ".6875rem", "color": "var(--muted-foreground)"}}>
                                        {txt(mi?.hint)}
                                      </span>
                                    </>
                                  ) : null}
                                </button>
                              </>
                            ) : null}
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {" "}
                  {pp?.isFilter ? (
                    <>
                      <div onKeyDown={pp?.fl?.onKey} className="field-filter-panel" style={{"position": "static", "width": "auto", "padding": "6px", "display": "flex", "flexDirection": "column", "gap": "12px", "border": "0", "boxShadow": "none", "background": "transparent"}}>
                        {" "}
                        {pp?.fl?.isField ? (
                          <>
                            <input id="canis-filter-q" aria-label="Buscar campo para filtrar" placeholder="Filtrar por…" value={pp?.fl?.q ?? ""} onChange={pp?.fl?.onQ} autoComplete="off" className="input sm" />
                            <div className="field-filter-fields">
                              {arr(pp?.fl?.fields).map((ff, $index: number) => (
                                <Fragment key={$index}>
                                  <button type="button" onClick={ff?.onClick} className="menu-item">
                                    <span style={{"flex": "1"}}>
                                      {txt(ff?.label)}
                                    </span>
                                    <small className="field-filter-type">
                                      {ff?.hint ? `${str(ff?.hint)} · ` : ""}{txt(ff?.type)}
                                    </small>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                        {" "}
                        {pp?.fl?.isValue ? (
                          <>
                            {" "}
                            <div className="field-filter-head">
                              {pp?.fl?.back ? (
                                <>
                                  <button type="button" aria-label="Voltar aos campos" onClick={pp?.fl?.back} className="btn ghost icon sm">
                                    {txt(v.Is?.chevronLeft)}
                                  </button>
                                </>
                              ) : null}
                              <b>
                                {txt(pp?.fl?.title)}
                              </b>
                            </div>
                            {" "}
                            <select aria-label="Operador" data-pop-first="true" value={pp?.fl?.op ?? ""} onChange={pp?.fl?.onOp} className="select sm">
                              {arr(pp?.fl?.ops).map((o, $index: number) => (
                                <Fragment key={$index}>
                                  <option value={o?.value ?? ""} label={o?.label} />
                                </Fragment>
                              ))}
                            </select>
                            {" "}
                            {pp?.fl?.isList ? (
                              <>
                                {pp?.fl?.many ? (
                                  <>
                                    <input aria-label="Buscar opção" placeholder="Buscar opção…" value={pp?.fl?.q2 ?? ""} onChange={pp?.fl?.onQ2} autoComplete="off" className="input sm" />
                                  </>
                                ) : null}
                                <div role="group" aria-label="Valores" className="field-filter-options">
                                  {arr(pp?.fl?.opts).map((o, $index: number) => (
                                    <Fragment key={$index}>
                                      <label className="filter-option">
                                        <input type="checkbox" checked={o?.checked ?? false} onChange={o?.onChange} />
                                        <span>
                                          {txt(o?.label)}
                                        </span>
                                      </label>
                                    </Fragment>
                                  ))}
                                </div>
                              </>
                            ) : null}
                            {" "}
                            {pp?.fl?.isText ? (
                              <>
                                <input aria-label="Valor" value={pp?.fl?.text ?? ""} onChange={pp?.fl?.onText} autoComplete="off" className="input" />
                                {pp?.fl?.textHint ? <div className="field-hint">{pp?.fl?.textHint}</div> : null}
                              </>
                            ) : null}
                            {" "}
                            {pp?.fl?.isDate1 ? (
                              <>
                                <div className="date-field" style={{"maxWidth": "none"}}>
                                  <input aria-label="Data" placeholder="dd/mm/aaaa" inputMode="numeric" maxLength={10} value={pp?.fl?.d1?.value ?? ""} onChange={pp?.fl?.d1?.onChange} className="input" />
                                  <button type="button" aria-label="Abrir calendário" onClick={pp?.fl?.d1?.onCal} className="btn ghost icon sm">
                                    {txt(v.Is?.calendarDay)}
                                  </button>
                                </div>
                              </>
                            ) : null}
                            {" "}
                            {pp?.fl?.isDate2 ? (
                              <>
                                <span style={{"color": "var(--muted-foreground)"}}>
                                  {"e"}
                                </span>
                                <div className="date-field" style={{"maxWidth": "none"}}>
                                  <input aria-label="Data final" placeholder="dd/mm/aaaa" inputMode="numeric" maxLength={10} value={pp?.fl?.d2?.value ?? ""} onChange={pp?.fl?.d2?.onChange} className="input" />
                                  <button type="button" aria-label="Abrir calendário da data final" onClick={pp?.fl?.d2?.onCal} className="btn ghost icon sm">
                                    {txt(v.Is?.calendarDay)}
                                  </button>
                                </div>
                              </>
                            ) : null}
                            {" "}
                            {pp?.fl?.isLast ? (
                              <>
                                <div className="field-filter-row">
                                  <input aria-label="Quantidade" inputMode="numeric" value={pp?.fl?.n ?? ""} onChange={pp?.fl?.onN} className="input" style={{"width": "88px", "flex": "0 0 auto"}} />
                                  <select aria-label="Unidade" value={pp?.fl?.unit ?? ""} onChange={pp?.fl?.onUnit} className="select">
                                    {arr(pp?.fl?.units).map((o, $index: number) => (
                                      <Fragment key={$index}>
                                        <option value={o?.value ?? ""} label={o?.label} />
                                      </Fragment>
                                    ))}
                                  </select>
                                </div>
                              </>
                            ) : null}
                            {" "}
                            {pp?.fl?.isNum ? (
                              <>
                                <input aria-label="Valor" inputMode="decimal" value={pp?.fl?.num1 ?? ""} onChange={pp?.fl?.onNum1} className="input" />
                              </>
                            ) : null}
                            {" "}
                            {pp?.fl?.isNum2 ? (
                              <>
                                <input aria-label="Valor final" inputMode="decimal" value={pp?.fl?.num2 ?? ""} onChange={pp?.fl?.onNum2} className="input" />
                              </>
                            ) : null}
                            {" "}
                            <div className="popover-footer" style={{"justifyContent": "flex-end", "marginTop": "0"}}>
                              {pp?.fl?.remove ? (
                                <>
                                  <button type="button" onClick={pp?.fl?.remove} className="btn sm ghost" style={{"color": "var(--crit-fg)"}}>
                                    {"Remover filtro"}
                                  </button>
                                </>
                              ) : null}
                              <span style={{"flex": "1"}} />
                              <button type="button" onClick={pp?.fl?.apply} disabled={pp?.fl?.disabled} className="btn sm primary">
                                {txt(pp?.fl?.applyLabel)}
                              </button>
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                      </div>
                    </>
                  ) : null}
                  {" "}
                  {pp?.isColumns ? (
                    <>
                      <div style={{"padding": "4px", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                        <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "padding": "2px 4px"}}>
                          <strong style={{"fontWeight": "600"}}>
                            {"Colunas"}
                          </strong>
                          <button type="button" onClick={pp?.cl?.reset} style={{"border": "0", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "fontSize": ".75rem", "textDecoration": "underline", "textUnderlineOffset": "2px", "minHeight": "24px"}}>
                            {"Restaurar padrão"}
                          </button>
                        </div>
                        <p style={{"margin": "0 4px", "fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                          {"Arrastar muda a ordem. A borda do cabeçalho muda a largura."}
                        </p>
                        <ul style={{"listStyle": "none", "margin": "0", "padding": "0", "maxHeight": "380px", "overflow": "auto"}}>
                          {arr(pp?.cl?.items).map((ci, $index: number) => (
                            <Fragment key={$index}>
                              <li draggable="true" onDragStart={ci?.onDragStart} onDragOver={ci?.onDragOver} onDrop={ci?.onDrop} style={sx(ci?.rowStyle)}>
                                <span aria-hidden="true" style={{"display": "inline-flex", "color": "var(--muted-foreground)", "cursor": "grab"}}>
                                  {txt(v.Is?.grip)}
                                </span>
                                <label style={{"flex": "1 1 auto", "display": "flex", "alignItems": "center", "gap": "8px", "minHeight": "28px", "cursor": "pointer"}}>
                                  <input type="checkbox" checked={ci?.checked ?? false} disabled={ci?.disabled} onChange={ci?.onToggle} style={{"width": "16px", "height": "16px", "margin": "0", "accentColor": "var(--primary)"}} />
                                  <span>
                                    {txt(ci?.label)}
                                  </span>
                                </label>
                                <button type="button" aria-label={ci?.upLabel} onClick={ci?.up} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "26px", "height": "26px", "border": "0", "borderRadius": "5px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                                  {txt(v.Is?.chevronUp)}
                                </button>
                                <button type="button" aria-label={ci?.downLabel} onClick={ci?.down} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "26px", "height": "26px", "border": "0", "borderRadius": "5px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                                  {txt(v.Is?.chevronDown)}
                                </button>
                              </li>
                            </Fragment>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </>
          )} />
          {" "}
          {v.cal?.show ? (
            <>
              {" "}
              <div aria-hidden="true" onClick={v.cal?.close} style={{"position": "fixed", "inset": "0", "zIndex": "94"}} />
              {" "}
              <div role="dialog" aria-label="Calendário" style={sx(v.cal?.style)}>
                <div className="calendar" style={{"position": "static", "animation": "none", "width": "320px"}}>
                  <div className="calendar-head">
                    <span style={{"display": "flex", "gap": "2px"}}>
                      <button type="button" className="btn ghost icon sm" aria-label="Ano anterior" onClick={v.cal?.prevY}>{txt(v.Is?.chevronsLeft)}</button>
                      <button type="button" className="btn ghost icon sm" aria-label="Mês anterior" onClick={v.cal?.prev}>{txt(v.Is?.chevronLeft)}</button>
                    </span>
                    <b aria-live="polite" style={{"whiteSpace": "nowrap"}}>{txt(v.cal?.title)}</b>
                    <span style={{"display": "flex", "gap": "2px"}}>
                      <button type="button" className="btn ghost icon sm" aria-label="Próximo mês" onClick={v.cal?.next}>{txt(v.Is?.chevronRight)}</button>
                      <button type="button" className="btn ghost icon sm" aria-label="Próximo ano" onClick={v.cal?.nextY}>{txt(v.Is?.chevronsRight)}</button>
                    </span>
                  </div>
                  <table className="calendar-grid">
                    <thead>
                      <tr>{arr(v.cal?.wd).map((w, i: number) => <th key={i} scope="col">{txt(w)}</th>)}</tr>
                    </thead>
                    <tbody>
                      {arr(v.cal?.weeks).map((wk, i: number) => (
                        <tr key={i}>
                          {arr(wk?.days).map((dd, j: number) => (
                            <td key={j}>
                              {dd?.blank ? null : (
                                <button type="button" className="calendar-day" aria-label={dd?.aria} aria-current={dd?.today ? "date" : undefined} aria-selected={dd?.selected ? "true" : undefined} onClick={dd?.onClick}>
                                  {txt(dd?.label)}
                                </button>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <button type="button" className="btn sm" onClick={v.cal?.today}>{"Hoje"}</button>
                </div>
              </div>
              {" "}
            </>
          ) : null}
          {" "}
          {v.pal?.open && !v.pal?.inline ? (
            <>
              {" "}
              <div aria-hidden="true" onClick={v.pal?.close} style={{"position": "fixed", "inset": "0", "zIndex": "96", "background": "var(--overlay)", "animation": "canis-fade var(--dur) ease-out"}} />
              {" "}
              <div role="dialog" aria-modal="true" aria-label="Paleta de comandos" style={{"position": "fixed", "top": "12vh", "left": "50%", "transform": "translateX(-50%)", "width": "min(640px, calc(100vw - 32px))", "zIndex": "97", "background": "var(--popover)", "border": "1px solid var(--border)", "borderRadius": "var(--radius-lg)", "boxShadow": "var(--shadow-lg)", "overflow": "hidden", "display": "flex", "flexDirection": "column", "maxHeight": "70vh"}}>
                {" "}
                <div style={{"display": "flex", "alignItems": "center", "gap": "10px", "padding": "0 14px", "borderBottom": "1px solid var(--border)"}}>
                  <span style={{"display": "inline-flex", "color": "var(--muted-foreground)"}}>
                    {txt(v.I?.search)}
                  </span>
                  <input id="canis-pal-input" role="combobox" aria-expanded="true" aria-controls="canis-pal-list" aria-activedescendant={v.pal?.activeId} aria-label="Buscar ou digitar um comando" value={v.pal?.q ?? ""} onChange={v.pal?.onQ} onKeyDown={v.pal?.onKey} placeholder="Nome, e-mail, identificação ou código. Ou um comando." autoComplete="off" style={{"flex": "1", "height": "50px", "border": "0", "background": "transparent", "fontSize": ".9375rem", "outline": "none"}} />
                  <kbd style={{"fontFamily": "var(--mono)", "fontSize": ".6875rem", "padding": "2px 6px", "border": "1px solid var(--border-strong)", "borderRadius": "5px", "color": "var(--muted-foreground)"}}>
                    {"Esc"}
                  </kbd>
                </div>
                {" "}
                <div id="canis-pal-list" role="listbox" style={{"overflow": "auto", "padding": "6px"}}>
                  {" "}
                  {arr(v.pal?.groups).map((g, $index: number) => (
                    <Fragment key={$index}>
                      <div role="group" aria-label={g?.title}>
                        <div style={{"padding": "8px 10px 4px", "fontSize": ".6875rem", "fontWeight": "600", "color": "var(--muted-foreground)", "textTransform": "uppercase", "letterSpacing": ".04em"}}>
                          {txt(g?.title)}
                        </div>
                        {arr(g?.items).map((it, $index: number) => (
                          <Fragment key={$index}>
                            <div id={it?.id} role="option" aria-selected={it?.active} onClick={it?.onClick} onMouseEnter={it?.onEnter} style={sx(it?.style)}>
                              <span style={{"display": "inline-flex", "color": "var(--muted-foreground)"}}>
                                {txt(it?.icon)}
                              </span>
                              <span style={{"flex": "1 1 auto", "minWidth": "0", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>
                                <span style={{"fontWeight": "500"}}>
                                  {txt(it?.label)}
                                </span>
                                {it?.sub ? (
                                  <>
                                    <span style={{"color": "var(--muted-foreground)"}}>
                                      {" · "}
                                      {txt(it?.sub)}
                                    </span>
                                  </>
                                ) : null}
                              </span>
                            </div>
                          </Fragment>
                        ))}
                      </div>
                    </Fragment>
                  ))}
                  {" "}
                  {v.pal?.empty ? (
                    <>
                      <p style={{"padding": "16px 10px", "margin": "0", "color": "var(--muted-foreground)"}}>
                        {txt(v.pal?.emptyText)}
                      </p>
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
                <div style={{"display": "flex", "gap": "16px", "padding": "8px 14px", "borderTop": "1px solid var(--border)", "fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                  <span>
                    {"↑ ↓ navegar"}
                  </span>
                  <span>
                    {"Enter abrir"}
                  </span>
                  <span>
                    {"Esc fechar"}
                  </span>
                </div>
                {" "}
              </div>
              {" "}
            </>
          ) : null}
          {" "}
          <div role="region" aria-label="Avisos" style={{"position": "fixed", "right": "16px", "bottom": "16px", "zIndex": "99", "display": "flex", "flexDirection": "column", "gap": "8px", "width": "min(440px, calc(100vw - 32px))", "pointerEvents": "none"}}>
            {" "}
            {arr(v.toasts).map((t, $index: number) => (
              <Fragment key={$index}>
                <div style={{"pointerEvents": "auto", "display": "flex", "alignItems": "flex-start", "gap": "10px", "padding": "12px 10px 12px 14px", "borderRadius": "var(--radius)", "background": "var(--popover)", "border": "1px solid var(--border-strong)", "boxShadow": "var(--shadow-lg)", "fontSize": ".875rem", "animation": "canis-fade var(--dur) ease-out"}}>
                  <span style={sx(t?.iconStyle)}>
                    {txt(t?.icon)}
                  </span>
                  <span style={{"flex": "1 1 auto", "lineHeight": "1.4", "textWrap": "pretty"}}>
                    {txt(t?.text)}
                  </span>
                  {t?.action ? (
                    <>
                      <button type="button" onClick={t?.action?.onClick} style={{"height": "28px", "padding": "0 10px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "cursor": "pointer", "fontWeight": "600", "fontSize": ".8125rem", "whiteSpace": "nowrap"}} className="hv-2da4ded6">
                        {txt(t?.action?.label)}
                      </button>
                    </>
                  ) : null}
                  <button type="button" aria-label="Fechar aviso" onClick={t?.close} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "28px", "height": "28px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                    {txt(v.Is?.x)}
                  </button>
                </div>
              </Fragment>
            ))}
            {" "}
          </div>
          {" "}
          <div aria-live="polite" style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)", "whiteSpace": "nowrap"}}>
            {txt(v.live)}
          </div>
        </>
      ) : null}
    </div>
  );
}
