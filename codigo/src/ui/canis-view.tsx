/*
 * Tela do Canis, convertida do protótipo do Claude Design (design/.../Canis.dc.html)
 * por tools/dc-to-tsx.py. Não edite à mão: rode o conversor de novo.
 *
 * A marcação, os estilos e os textos são os do protótipo. Os valores vêm do
 * modelo de tela (vm) que src/prototype/canis-app.js monta a cada renderização.
 */
/* eslint-disable @typescript-eslint/no-explicit-any -- o modelo de tela vem dos módulos do protótipo, ainda sem tipos */
import { Fragment } from "react";
import { arr, str, sx, txt } from "./dc";
import "./canis-hover.css";

export function CanisView({ v }: { v: any }) {
  return (
    <div style={{"height": "100vh", "display": "flex", "background": "var(--background)", "color": "var(--foreground)", "fontFamily": "var(--font)", "fontSize": ".875rem", "lineHeight": "1.45", "overflow": "hidden"}}>
      {v.notReady ? (
        <>
          {" "}
          <div style={{"flex": "1", "display": "flex", "flexDirection": "column", "alignItems": "center", "justifyContent": "center", "gap": "10px", "color": "var(--muted-foreground)"}}>
            {" "}
            <span style={{"width": "28px", "height": "28px", "borderRadius": "8px", "background": "var(--primary)", "color": "var(--primary-foreground)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "700"}}>
              {"C"}
            </span>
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
                <span style={{"width": "26px", "height": "26px", "borderRadius": "7px", "background": "var(--primary)", "color": "var(--primary-foreground)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "fontSize": ".8125rem"}}>
                  {"C"}
                </span>
                {"Canis"}
              </div>
              {" "}
              <h1 style={{"margin": "0", "fontSize": "1.25rem", "fontWeight": "650"}}>
                {"Entrar"}
              </h1>
              {" "}
              <p style={{"margin": "0", "color": "var(--muted-foreground)"}}>
                {"Use a chave de acesso deste dispositivo."}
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
          <nav aria-label="Navegação principal" style={sx(v.side?.w)}>
            {" "}
            <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "8px", "minHeight": "36px", "marginBottom": "14px", "padding": "0 2px 0 4px"}}>
              {" "}
              {v.side?.expanded ? (
                <>
                  <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "fontWeight": "700", "fontSize": "1rem", "letterSpacing": "-0.01em"}}>
                    <span aria-hidden="true" style={{"width": "24px", "height": "24px", "borderRadius": "7px", "background": "var(--primary)", "color": "var(--primary-foreground)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "fontSize": ".75rem", "fontWeight": "700"}}>
                      {"C"}
                    </span>
                    <span>
                      {"Canis"}
                    </span>
                  </div>
                </>
              ) : null}
              {" "}
              <div style={{"display": "flex", "flexWrap": "wrap", "alignItems": "center", "justifyContent": "center", "gap": "2px"}}>
                {v.top?.hidden ? (
                  <>
                    <button type="button" id="canis-topo-mostrar" onClick={v.top?.toggle} aria-label="Mostrar barra superior" title="Mostrar barra superior" style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "32px", "height": "32px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                      {txt(v.I?.chevronDown)}
                    </button>
                  </>
                ) : null}
                <button type="button" onClick={v.side?.toggle} aria-label={v.side?.toggleLabel} title={v.side?.toggleLabel} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "32px", "height": "32px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                  {txt(v.I?.panelLeft)}
                </button>
              </div>
              {" "}
            </div>
            {" "}
            {arr(v.side?.items).map((it, $index: number) => (
              <Fragment key={$index}>
                {" "}
                <button type="button" onClick={it?.onClick} aria-current={it?.current} title={it?.title} style={sx(it?.style)} className="hv-7133d57f">
                  <span style={{"display": "inline-flex", "flex": "0 0 auto"}}>
                    {txt(it?.icon)}
                  </span>
                  {it?.showLabel ? (
                    <>
                      <span style={{"flex": "1 1 auto", "overflow": "hidden", "textOverflow": "ellipsis", "whiteSpace": "nowrap"}}>
                        {txt(it?.label)}
                      </span>
                    </>
                  ) : null}
                </button>
                {" "}
              </Fragment>
            ))}
            {" "}
            <div style={{"flex": "1 1 auto"}} />
            {" "}
            <div style={{"display": "flex", "flexDirection": "column", "gap": "2px", "paddingTop": "10px", "borderTop": "1px solid var(--border)"}}>
              {" "}
              {arr(v.side?.foot).map((it, $index: number) => (
                <Fragment key={$index}>
                  {" "}
                  <button type="button" onClick={it?.onClick} aria-current={it?.current} title={it?.title} style={sx(it?.style)} className="hv-7133d57f">
                    <span style={{"display": "inline-flex", "flex": "0 0 auto"}}>
                      {txt(it?.icon)}
                    </span>
                    {it?.showLabel ? (
                      <>
                        <span style={{"flex": "1 1 auto", "whiteSpace": "nowrap"}}>
                          {txt(it?.label)}
                        </span>
                      </>
                    ) : null}
                    {it?.badge ? (
                      <>
                        <span aria-label={it?.badgeLabel} title={it?.badgeLabel} style={{"minWidth": "22px", "height": "20px", "padding": "0 6px", "borderRadius": "999px", "background": "var(--crit-solid)", "color": "var(--crit-on)", "fontSize": ".6875rem", "fontWeight": "700", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "fontVariantNumeric": "tabular-nums"}}>
                          {txt(it?.badge)}
                        </span>
                      </>
                    ) : null}
                  </button>
                  {" "}
                </Fragment>
              ))}
              {" "}
            </div>
            {" "}
          </nav>
          {" "}
          <div style={{"flex": "1 1 auto", "minWidth": "0", "display": "flex", "flexDirection": "column", "height": "100vh"}}>
            {" "}
            {v.top?.shown ? (
              <>
                <header style={{"height": "56px", "flex": "0 0 auto", "display": "flex", "alignItems": "center", "gap": "12px", "padding": "0 20px", "borderBottom": "1px solid var(--border)", "background": "var(--background)", "position": "relative", "zIndex": "15"}}>
                  {" "}
                  <button type="button" onClick={v.top?.onSearch} aria-label="Buscar: abre a paleta de comandos" style={{"display": "flex", "alignItems": "center", "gap": "10px", "width": "min(520px, 50vw)", "height": "36px", "padding": "0 8px 0 12px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--muted)", "color": "var(--muted-foreground)", "cursor": "pointer", "fontSize": ".875rem", "textAlign": "left"}} className="hv-e2317508">
                    {txt(v.Is?.search)}
                    <span style={{"flex": "1", "whiteSpace": "nowrap", "overflow": "hidden", "textOverflow": "ellipsis"}}>
                      {"Buscar pessoas, empresas, edições e comunidades"}
                    </span>
                    <kbd style={{"fontFamily": "var(--mono)", "fontSize": ".6875rem", "padding": "2px 6px", "border": "1px solid var(--border-strong)", "borderRadius": "5px", "background": "var(--background)", "color": "var(--muted-foreground)"}}>
                      {txt(v.top?.kbd)}
                    </kbd>
                  </button>
                  {" "}
                  <div style={{"flex": "1"}} />
                  {" "}
                  <button type="button" onClick={v.top?.onUser} aria-haspopup="menu" aria-label="Menu do usuário" style={{"display": "flex", "alignItems": "center", "gap": "10px", "height": "42px", "padding": "0 8px 0 5px", "border": "1px solid transparent", "borderRadius": "var(--radius-sm)", "background": "transparent", "cursor": "pointer", "color": "var(--foreground)"}} className="hv-2da4ded6">
                    {" "}
                    <span style={{"width": "32px", "height": "32px", "borderRadius": "999px", "background": "var(--brand-bg)", "color": "var(--brand-fg)", "border": "1px solid var(--brand-bd)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "fontWeight": "600", "fontSize": ".75rem"}}>
                      {txt(v.top?.initials)}
                    </span>
                    {" "}
                    <span style={{"display": "flex", "flexDirection": "column", "alignItems": "flex-start", "lineHeight": "1.2"}}>
                      <span style={{"fontWeight": "600", "fontSize": ".8125rem"}}>
                        {txt(v.top?.name)}
                      </span>
                      <span style={{"fontSize": ".6875rem", "color": "var(--muted-foreground)"}}>
                        {"Ver como: "}
                        {txt(v.top?.role)}
                      </span>
                    </span>
                    {" "}
                    <span style={{"display": "inline-flex", "color": "var(--muted-foreground)"}}>
                      {txt(v.Is?.chevronDown)}
                    </span>
                    {" "}
                  </button>
                  {" "}
                  <button type="button" id="canis-topo-recolher" onClick={v.top?.toggle} aria-label="Recolher barra superior" title="Recolher barra superior" style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "32px", "height": "32px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                    {txt(v.I?.chevronUp)}
                  </button>
                  {" "}
                </header>
              </>
            ) : null}
            {" "}
            <main id="canis-main" style={{"flex": "1 1 auto", "minHeight": "0", "position": "relative"}}>
              {" "}
              {v.L?.show ? (
                <>
                  {" "}
                  <section aria-labelledby="canis-list-title" style={{"display": "flex", "flexDirection": "column", "height": "100%", "minHeight": "0", "position": "relative"}}>
                    {" "}
                    <div style={{"padding": "20px 24px 0", "display": "flex", "flexDirection": "column", "gap": "12px"}}>
                      {" "}
                      <div style={{"display": "flex", "alignItems": "flex-end", "justifyContent": "space-between", "gap": "16px", "flexWrap": "wrap"}}>
                        {" "}
                        <div style={{"display": "flex", "alignItems": "baseline", "gap": "12px", "flexWrap": "wrap"}}>
                          {" "}
                          <h1 id="canis-list-title" style={{"margin": "0", "fontSize": "1.375rem", "fontWeight": "650", "letterSpacing": "-0.015em"}}>
                            {txt(v.L?.title)}
                          </h1>
                          {" "}
                          <span aria-live="polite" style={{"color": "var(--muted-foreground)", "fontSize": ".875rem", "fontVariantNumeric": "tabular-nums"}}>
                            {txt(v.L?.count)}
                          </span>
                          {" "}
                        </div>
                        {" "}
                        {v.L?.create ? (
                          <>
                            <button type="button" onClick={v.L?.create?.onClick} style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "height": "36px", "padding": "0 14px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "var(--primary)", "color": "var(--primary-foreground)", "fontWeight": "500", "cursor": "pointer"}} className="hv-7133d57f">
                              {txt(v.Is?.plus)}
                              <span>
                                {txt(v.L?.create?.label)}
                              </span>
                            </button>
                          </>
                        ) : null}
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
                        <>
                          {" "}
                          <div style={{"display": "flex", "flexDirection": "column", "gap": "10px"}}>
                            {" "}
                            <div role="group" aria-label="Contagem por nível; clique para filtrar" style={{"display": "flex", "gap": "10px", "flexWrap": "wrap"}}>
                              {arr(v.L?.summary?.levels).map((lv, $index: number) => (
                                <Fragment key={$index}>
                                  <button type="button" aria-pressed={lv?.pressed} onClick={lv?.onClick} style={sx(lv?.style)}>
                                    {txt(lv?.icon)}
                                    <span>
                                      {txt(lv?.label)}
                                    </span>
                                    <span style={{"fontSize": "1.125rem", "fontVariantNumeric": "tabular-nums", "marginLeft": "4px"}}>
                                      {txt(lv?.count)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                            {" "}
                            <div role="group" aria-label="Contagem por tipo de problema; clique para filtrar" style={{"display": "flex", "gap": "6px", "flexWrap": "wrap"}}>
                              {arr(v.L?.summary?.types).map((ty, $index: number) => (
                                <Fragment key={$index}>
                                  <button type="button" aria-pressed={ty?.pressed} onClick={ty?.onClick} style={sx(ty?.style)} className="hv-7133d57f">
                                    <span>
                                      {txt(ty?.label)}
                                    </span>
                                    <span style={sx(ty?.countStyle)}>
                                      {txt(ty?.count)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                            {" "}
                          </div>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      <div role="toolbar" aria-label="Busca, filtros e visualização" style={{"display": "flex", "alignItems": "center", "gap": "8px", "flexWrap": "wrap", "paddingBottom": "12px"}}>
                        {" "}
                        <div style={{"position": "relative", "width": "min(340px, 100%)"}}>
                          {" "}
                          <span style={{"position": "absolute", "left": "10px", "top": "50%", "transform": "translateY(-50%)", "color": "var(--muted-foreground)", "display": "inline-flex", "pointerEvents": "none"}}>
                            {txt(v.Is?.search)}
                          </span>
                          {" "}
                          <input type="text" role="searchbox" aria-label="Buscar na lista" value={v.L?.search?.value ?? ""} onChange={v.L?.search?.onChange} onKeyDown={v.L?.search?.onKey} placeholder={v.L?.search?.placeholder} autoComplete="off" style={{"width": "100%", "height": "32px", "padding": "0 30px 0 32px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "fontSize": ".8125rem"}} />
                          {" "}
                          {v.L?.search?.clear ? (
                            <>
                              <button type="button" aria-label="Limpar busca" onClick={v.L?.search?.clear} style={{"position": "absolute", "right": "3px", "top": "50%", "transform": "translateY(-50%)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "26px", "height": "26px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                                {txt(v.Is?.x)}
                              </button>
                            </>
                          ) : null}
                          {" "}
                        </div>
                        {" "}
                        {v.L?.scope ? (
                          <>
                            <span style={{"display": "inline-flex", "alignItems": "center", "gap": "4px", "height": "32px", "padding": "0 4px 0 10px", "borderRadius": "var(--radius-sm)", "background": "var(--muted)", "border": "1px solid var(--border)", "fontSize": ".8125rem", "fontWeight": "500"}}>
                              <span>
                                {txt(v.L?.scope?.label)}
                              </span>
                              {v.L?.scope?.removable ? (
                                <>
                                  <button type="button" aria-label="Voltar a só Ativos" onClick={v.L?.scope?.onRemove} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "24px", "height": "24px", "border": "0", "borderRadius": "5px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                                    {txt(v.Is?.x)}
                                  </button>
                                </>
                              ) : null}
                              <span style={{"width": "6px"}} />
                            </span>
                          </>
                        ) : null}
                        {" "}
                        {v.L?.inativos ? (
                          <>
                            <button type="button" aria-pressed={v.L?.inativos?.pressed} onClick={v.L?.inativos?.onClick} style={sx(v.L?.inativos?.style)}>
                              {txt(v.L?.inativos?.icon)}
                              <span>
                                {"Incluir inativos"}
                              </span>
                            </button>
                          </>
                        ) : null}
                        {" "}
                        {arr(v.L?.chips).map((ch, $index: number) => (
                          <Fragment key={$index}>
                            <span style={{"display": "inline-flex", "alignItems": "center", "height": "32px", "borderRadius": "var(--radius-sm)", "background": "var(--brand-bg)", "border": "1px solid var(--brand-bd)", "color": "var(--brand-fg)", "fontSize": ".8125rem", "fontWeight": "500"}}>
                              <button type="button" onClick={ch?.onEdit} title="Editar filtro" style={{"height": "30px", "padding": "0 6px 0 10px", "border": "0", "background": "transparent", "color": "inherit", "cursor": "pointer", "fontWeight": "500", "maxWidth": "340px", "overflow": "hidden", "textOverflow": "ellipsis", "whiteSpace": "nowrap"}}>
                                {txt(ch?.label)}
                              </button>
                              <button type="button" aria-label={ch?.removeLabel} onClick={ch?.onRemove} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "26px", "height": "26px", "marginRight": "2px", "border": "0", "borderRadius": "5px", "background": "transparent", "color": "inherit", "cursor": "pointer"}} className="hv-db4dc83e">
                                {txt(v.Is?.x)}
                              </button>
                            </span>
                          </Fragment>
                        ))}
                        {" "}
                        {v.L?.addFilter ? (
                          <>
                            <button type="button" onClick={v.L?.addFilter} style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "height": "32px", "padding": "0 10px", "border": "1px dashed var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "cursor": "pointer", "fontSize": ".8125rem", "fontWeight": "500"}} className="hv-2da4ded6">
                              {txt(v.Is?.plus)}
                              <span>
                                {"Filtro"}
                              </span>
                            </button>
                          </>
                        ) : null}
                        {" "}
                        {v.L?.clearAll ? (
                          <>
                            <button type="button" onClick={v.L?.clearAll} style={{"height": "32px", "padding": "0 10px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "fontSize": ".8125rem", "fontWeight": "500", "textDecoration": "underline", "textUnderlineOffset": "2px"}}>
                              {"Limpar tudo"}
                            </button>
                          </>
                        ) : null}
                        {" "}
                        <div style={{"flex": "1"}} />
                        {" "}
                        {v.L?.views ? (
                          <>
                            <button type="button" aria-haspopup="menu" onClick={v.L?.views?.onClick} style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "height": "32px", "padding": "0 10px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "cursor": "pointer", "fontSize": ".8125rem", "fontWeight": "500"}} className="hv-2da4ded6">
                              {txt(v.Is?.layers)}
                              <span>
                                {txt(v.L?.views?.label)}
                              </span>
                              {txt(v.Is?.chevronDown)}
                            </button>
                          </>
                        ) : null}
                        {" "}
                        <button type="button" aria-haspopup="dialog" onClick={v.L?.columnsBtn} style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "height": "32px", "padding": "0 10px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "cursor": "pointer", "fontSize": ".8125rem", "fontWeight": "500"}} className="hv-2da4ded6">
                          {txt(v.Is?.columns)}
                          <span>
                            {"Colunas"}
                          </span>
                        </button>
                        {" "}
                        <button type="button" aria-haspopup="menu" onClick={v.L?.density?.onClick} style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "height": "32px", "padding": "0 10px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "cursor": "pointer", "fontSize": ".8125rem", "fontWeight": "500"}} className="hv-2da4ded6">
                          {txt(v.Is?.rows)}
                          <span>
                            {txt(v.L?.density?.label)}
                          </span>
                        </button>
                        {" "}
                        {v.L?.exportBtn ? (
                          <>
                            <button type="button" onClick={v.L?.exportBtn} style={{"display": "inline-flex", "alignItems": "center", "gap": "6px", "height": "32px", "padding": "0 10px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "cursor": "pointer", "fontSize": ".8125rem", "fontWeight": "500"}} className="hv-2da4ded6">
                              {txt(v.Is?.download)}
                              <span>
                                {"Exportar"}
                              </span>
                            </button>
                          </>
                        ) : null}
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
                      <table style={sx(v.L?.tableStyle)}>
                        {" "}
                        <thead>
                          <tr>
                            {" "}
                            {v.L?.selectable ? (
                              <>
                                <th scope="col" style={sx(v.L?.headSel)}>
                                  <input type="checkbox" aria-label="Selecionar todas as linhas da página" checked={v.L?.selAll?.checked ?? false} onChange={v.L?.selAll?.onChange} ref={v.L?.selAll?.ref} style={{"width": "16px", "height": "16px", "margin": "0", "accentColor": "var(--primary)", "cursor": "pointer", "verticalAlign": "middle"}} />
                                </th>
                              </>
                            ) : null}
                            {" "}
                            {arr(v.L?.columns).map((col, $index: number) => (
                              <Fragment key={$index}>
                                {" "}
                                <th scope="col" aria-sort={col?.ariaSort} style={sx(col?.thStyle)}>
                                  {" "}
                                  <div style={{"position": "relative", "display": "flex", "alignItems": "center"}}>
                                    {" "}
                                    <button type="button" onClick={col?.onSort} title={col?.sortTitle} style={sx(col?.btnStyle)} className="hv-60101100">
                                      <span style={{"overflow": "hidden", "textOverflow": "ellipsis"}}>
                                        {txt(col?.label)}
                                      </span>
                                      <span style={sx(col?.iconStyle)}>
                                        {txt(col?.sortIcon)}
                                      </span>
                                      {col?.sortN ? (
                                        <>
                                          <span style={{"fontSize": ".625rem", "fontWeight": "700"}}>
                                            {txt(col?.sortN)}
                                          </span>
                                        </>
                                      ) : null}
                                    </button>
                                    {" "}
                                    <span role="separator" aria-orientation="vertical" aria-label="Redimensionar coluna" onMouseDown={col?.onResize} style={{"position": "absolute", "right": "0", "top": "6px", "bottom": "6px", "width": "7px", "cursor": "col-resize", "borderRight": "2px solid transparent"}} className="hv-91314b88" />
                                    {" "}
                                  </div>
                                  {" "}
                                </th>
                                {" "}
                              </Fragment>
                            ))}
                            {" "}
                            {v.L?.hasActs ? (
                              <>
                                <th scope="col" style={sx(v.L?.headAct)}>
                                  <span style={{"position": "absolute", "width": "1px", "height": "1px", "overflow": "hidden", "clip": "rect(0 0 0 0)"}}>
                                    {"Ações"}
                                  </span>
                                </th>
                              </>
                            ) : null}
                            {" "}
                          </tr>
                        </thead>
                        {" "}
                        <tbody>
                          {" "}
                          {v.L?.loading ? (
                            <>
                              {arr(v.L?.skel).map((sk, $index: number) => (
                                <Fragment key={$index}>
                                  <tr>
                                    <td colSpan={99} style={{"padding": "13px 16px", "borderBottom": "1px solid var(--border-soft)"}}>
                                      <div style={sx(`height: 12px; width: ${str(sk?.w)}; border-radius: 6px; background: var(--muted); animation: canis-pulse 1.2s ease-in-out infinite`)} />
                                    </td>
                                  </tr>
                                </Fragment>
                              ))}
                            </>
                          ) : null}
                          {" "}
                          {v.L?.showRows ? (
                            <>
                              {arr(v.L?.rows).map((row, $index: number) => (
                                <Fragment key={$index}>
                                  {" "}
                                  <tr tabIndex={0} aria-selected={row?.ariaSel} onClick={row?.onClick} onKeyDown={row?.onKey} onMouseEnter={row?.onEnter} onMouseLeave={row?.onLeave} onFocus={row?.onFocus} onBlur={row?.onBlur} style={sx(row?.trStyle)}>
                                    {" "}
                                    {v.L?.selectable ? (
                                      <>
                                        <td style={sx(row?.selTd)} onClick={row?.stop}>
                                          <input type="checkbox" aria-label={row?.selLabel} checked={row?.selected ?? false} onChange={row?.onSel} onClick={row?.stop} style={{"width": "16px", "height": "16px", "margin": "0", "accentColor": "var(--primary)", "cursor": "pointer", "verticalAlign": "middle"}} />
                                        </td>
                                      </>
                                    ) : null}
                                    {" "}
                                    {arr(row?.cells).map((c, $index: number) => (
                                      <Fragment key={$index}>
                                        <td style={sx(c?.tdStyle)}>
                                          {" "}
                                          <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "flexWrap": "wrap", "minWidth": "0"}}>
                                            {" "}
                                            {c?.health ? (
                                              <>
                                                <button type="button" aria-label={c?.health?.aria} onMouseEnter={c?.health?.onEnter} onMouseLeave={c?.health?.onLeave} onFocus={c?.health?.onEnter} onBlur={c?.health?.onLeave} onClick={c?.health?.onClick} style={sx(c?.health?.style)}>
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
                                            {" "}
                                            {c?.isLink ? (
                                              <>
                                                <button type="button" onClick={c?.onClick} style={{"padding": "0", "border": "0", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "textAlign": "left", "fontWeight": "500", "minHeight": "24px", "overflow": "hidden", "textOverflow": "ellipsis"}} className="hv-b305c5e0">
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
                                                <button type="button" onClick={a?.onClick} title={a?.title} style={sx(a?.style)} className="hv-7133d57f">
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
                                              <div style={{"fontSize": ".75rem", "color": "var(--muted-foreground)", "marginTop": "1px", "overflow": "hidden", "textOverflow": "ellipsis", "whiteSpace": "nowrap"}}>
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
                                    {" "}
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
                                    {" "}
                                  </tr>
                                  {" "}
                                </Fragment>
                              ))}
                            </>
                          ) : null}
                          {" "}
                        </tbody>
                        {" "}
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
                    <div style={{"display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "flexWrap": "wrap", "padding": "8px 24px", "borderTop": "1px solid var(--border)", "fontSize": ".8125rem", "color": "var(--muted-foreground)"}}>
                      {" "}
                      <span style={{"fontVariantNumeric": "tabular-nums"}}>
                        {txt(v.L?.pager?.text)}
                      </span>
                      {" "}
                      <div style={{"display": "flex", "alignItems": "center", "gap": "10px"}}>
                        {" "}
                        <label style={{"display": "flex", "alignItems": "center", "gap": "6px"}}>
                          {"Linhas por página"}
                          <select value={v.L?.pager?.size ?? ""} onChange={v.L?.pager?.onSize} style={{"height": "30px", "padding": "0 4px", "border": "1px solid var(--input)", "borderRadius": "6px", "background": "var(--field)"}}>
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
                          <button type="button" role="switch" aria-checked={v.notas?.filler?.checked} aria-labelledby="canis-filler-l" onClick={v.notas?.filler?.onToggle} style={sx(v.notas?.filler?.swStyle)}>
                            <span style={sx(v.notas?.filler?.knobStyle)} />
                          </button>
                          <span id="canis-filler-l">
                            {"Incluir 40 pessoas e 20 empresas de preenchimento ao restaurar os dados (para testar paginação e volume). Desligado por padrão, para bater com a conferência A.11."}
                          </span>
                        </div>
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
            </main>
            {" "}
          </div>
          {" "}
          {arr(v.layers).map((ly, $index: number) => (
            <Fragment key={$index}>
              {" "}
              {ly?.hasBackdrop ? (
                <>
                  <div aria-hidden="true" onClick={ly?.onBackdrop} style={sx(ly?.backStyle)} />
                </>
              ) : null}
              {" "}
              <div role={ly?.role} aria-modal={ly?.modal} aria-labelledby={ly?.labelId} data-layer-top={ly?.top} onKeyDown={ly?.onKey} style={sx(ly?.boxStyle)}>
                {" "}
                <div style={{"flex": "0 0 auto", "padding": "16px 16px 0 24px", "borderBottom": "1px solid var(--border)", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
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
                        <h2 id={ly?.labelId} style={{"margin": "0", "fontSize": "1.25rem", "fontWeight": "650", "letterSpacing": "-0.01em"}}>
                          {txt(ly?.hd?.title)}
                        </h2>
                        {" "}
                        {ly?.hd?.code ? (
                          <>
                            <span style={{"display": "inline-flex", "alignItems": "center", "gap": "2px", "height": "24px", "padding": "0 2px 0 7px", "borderRadius": "6px", "background": "var(--muted)", "fontFamily": "var(--mono)", "fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                              {txt(ly?.hd?.code)}
                              <button type="button" aria-label="Copiar código" title="Copiar código" onClick={ly?.hd?.onCopyCode} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "24px", "height": "22px", "border": "0", "borderRadius": "5px", "background": "transparent", "color": "inherit", "cursor": "pointer"}} className="hv-2da4ded6">
                                {txt(v.Is?.copy)}
                              </button>
                            </span>
                          </>
                        ) : null}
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
                            <button type="button" aria-label={ly?.hd?.health?.aria} onMouseEnter={ly?.hd?.health?.onEnter} onMouseLeave={ly?.hd?.health?.onLeave} onFocus={ly?.hd?.health?.onEnter} onBlur={ly?.hd?.health?.onLeave} onClick={ly?.hd?.health?.onClick} style={sx(ly?.hd?.health?.style)}>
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
                      {" "}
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
                  {ly?.hd?.hasMeta ? (
                    <>
                      <div style={{"display": "flex", "flexWrap": "wrap", "gap": "4px 20px", "fontSize": ".8125rem", "color": "var(--muted-foreground)"}}>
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
                    </>
                  ) : null}
                  {" "}
                  {ly?.hasActions ? (
                    <>
                      <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}>
                        {arr(ly?.hd?.actions).map((a, $index: number) => (
                          <Fragment key={$index}>
                            <button type="button" onClick={a?.onClick} disabled={a?.disabled} title={a?.title} style={sx(a?.style)} className="hv-7133d57f">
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
                    </>
                  ) : null}
                  {" "}
                  {ly?.hasTabs ? (
                    <>
                      <div role="tablist" aria-label="Seções do registro" style={{"display": "flex", "overflowX": "auto", "marginTop": "2px"}}>
                        {arr(ly?.tabs).map((tb, $index: number) => (
                          <Fragment key={$index}>
                            <button type="button" role="tab" aria-selected={tb?.selected} onClick={tb?.onClick} style={sx(tb?.style)}>
                              <span>
                                {txt(tb?.label)}
                              </span>
                              {tb?.hasCount ? (
                                <>
                                  <span style={sx(tb?.countStyle)}>
                                    {txt(tb?.count)}
                                  </span>
                                </>
                              ) : null}
                            </button>
                          </Fragment>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {" "}
                  {ly?.isForm ? (
                    <>
                      <div style={{"height": "2px"}} />
                    </>
                  ) : null}
                  {" "}
                </div>
                {" "}
                <div role={ly?.bodyRole} style={sx(ly?.bodyStyle)}>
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
                            <p style={{"margin": "0", "fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                              {"* obrigatório"}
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
                                  <legend style={{"padding": "0", "marginBottom": "12px", "fontSize": ".75rem", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "var(--muted-foreground)"}}>
                                    {txt(sec?.title)}
                                  </legend>
                                </>
                              ) : null}
                              {" "}
                              {sec?.hasDesc ? (
                                <>
                                  <p style={{"margin": "0 0 12px", "fontSize": ".8125rem", "color": "var(--muted-foreground)"}}>
                                    {txt(sec?.desc)}
                                  </p>
                                </>
                              ) : null}
                              {" "}
                              <div style={{"display": "flex", "flexWrap": "wrap", "gap": "16px", "alignItems": "flex-start"}}>
                                {" "}
                                {arr(sec?.fields).map((fd, $index: number) => (
                                  <Fragment key={$index}>
                                    {" "}
                                    <div style={sx(fd?.wrapStyle)}>
                                      {" "}
                                      {fd?.hasLabel ? (
                                        <>
                                          <div style={{"display": "flex", "alignItems": "center", "gap": "2px", "minHeight": "24px", "marginBottom": "4px"}}>
                                            <label htmlFor={fd?.id} style={{"fontSize": ".8125rem", "fontWeight": "500"}}>
                                              {txt(fd?.label)}
                                              {fd?.req ? (
                                                <>
                                                  <span aria-hidden="true" style={{"color": "var(--muted-foreground)"}}>
                                                    {" *"}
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
                                          <input id={fd?.id} type={fd?.type} value={fd?.value ?? ""} onChange={fd?.onChange} onBlur={fd?.onBlur} onPaste={fd?.onPaste} onKeyDown={fd?.onKeyDown} placeholder={fd?.placeholder} maxLength={fd?.maxLength} inputMode={fd?.inputMode} autoComplete="off" spellCheck="false" aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} data-autofocus={fd?.autofocus} style={sx(fd?.inputStyle)} />
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isTextarea ? (
                                        <>
                                          <textarea id={fd?.id} value={fd?.value ?? ""} onChange={fd?.onChange} onBlur={fd?.onBlur} rows={fd?.rows} maxLength={fd?.maxLength} aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} data-autofocus={fd?.autofocus} style={sx(fd?.inputStyle)} />
                                          <div style={{"textAlign": "right", "fontSize": ".6875rem", "color": "var(--muted-foreground)", "fontVariantNumeric": "tabular-nums"}}>
                                            {txt(fd?.counter)}
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isSelect ? (
                                        <>
                                          <select id={fd?.id} value={fd?.value ?? ""} onChange={fd?.onChange} onBlur={fd?.onBlur} aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} data-autofocus={fd?.autofocus} style={sx(fd?.inputStyle)}>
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
                                          <div id={fd?.id} role="group" tabIndex={-1} aria-describedby={fd?.describedBy} style={sx(fd?.segWrap)}>
                                            {arr(fd?.segs).map((sg, $index: number) => (
                                              <Fragment key={$index}>
                                                <button type="button" aria-pressed={sg?.pressed} onClick={sg?.onClick} style={sx(sg?.style)}>
                                                  {txt(sg?.icon)}
                                                  <span>
                                                    {txt(sg?.label)}
                                                  </span>
                                                </button>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isCombo ? (
                                        <>
                                          <div style={{"position": "relative"}}>
                                            <input id={fd?.id} role="combobox" aria-expanded={fd?.expanded} aria-controls={fd?.listId} aria-activedescendant={fd?.activeId} aria-autocomplete="list" aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} data-autofocus={fd?.autofocus} value={fd?.value ?? ""} onChange={fd?.onChange} onFocus={fd?.onFocus} onBlur={fd?.onBlur} onKeyDown={fd?.onKeyDown} placeholder={fd?.placeholder} autoComplete="off" style={sx(fd?.inputStyle)} />
                                            {fd?.open ? (
                                              <>
                                                <div id={fd?.listId} role="listbox" style={{"position": "absolute", "left": "0", "right": "0", "top": "calc(100% + 4px)", "zIndex": "30", "background": "var(--popover)", "border": "1px solid var(--border)", "borderRadius": "var(--radius)", "boxShadow": "var(--shadow-lg)", "padding": "4px", "maxHeight": "288px", "overflow": "auto"}}>
                                                  {arr(fd?.options).map((op, $index: number) => (
                                                    <Fragment key={$index}>
                                                      <div id={op?.id} role="option" aria-selected={op?.selected} onMouseDown={op?.onMouseDown} style={sx(op?.style)}>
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
                                              <div style={{"fontSize": ".75rem", "color": "var(--muted-foreground)", "marginTop": "4px"}}>
                                                {txt(fd?.selHint)}
                                              </div>
                                            </>
                                          ) : null}
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isPhone ? (
                                        <>
                                          <div style={{"display": "flex", "gap": "6px"}}>
                                            <select aria-label={fd?.paisLabel} value={fd?.pais ?? ""} onChange={fd?.onPais} style={sx(fd?.selStyle)}>
                                              {arr(fd?.paises).map((o, $index: number) => (
                                                <Fragment key={$index}>
                                                  <option value={o?.value ?? ""} label={o?.label} />
                                                </Fragment>
                                              ))}
                                            </select>
                                            <input id={fd?.id} type="tel" inputMode="tel" value={fd?.value ?? ""} onChange={fd?.onChange} onPaste={fd?.onPaste} onBlur={fd?.onBlur} placeholder={fd?.placeholder} autoComplete="off" aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} style={sx(fd?.inputStyle)} />
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isDate ? (
                                        <>
                                          <div style={{"position": "relative"}}>
                                            <input id={fd?.id} value={fd?.value ?? ""} onChange={fd?.onChange} onBlur={fd?.onBlur} placeholder={fd?.placeholder} inputMode="numeric" maxLength={10} autoComplete="off" aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} aria-required={fd?.req} style={sx(fd?.inputStyle)} />
                                            <button type="button" aria-label={fd?.calLabel} title={fd?.calLabel} onClick={fd?.onCal} style={{"position": "absolute", "right": "3px", "top": "50%", "transform": "translateY(-50%)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "30px", "height": "30px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}} className="hv-2da4ded6">
                                              {txt(v.Is?.calendarDay)}
                                            </button>
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isSwitch ? (
                                        <>
                                          <div style={{"display": "flex", "alignItems": "center", "gap": "10px", "minHeight": "36px"}}>
                                            <button id={fd?.id} type="button" role="switch" aria-checked={fd?.checked} onClick={fd?.onToggle} style={sx(fd?.swStyle)}>
                                              <span style={sx(fd?.knobStyle)} />
                                            </button>
                                            <span>
                                              {txt(fd?.text)}
                                            </span>
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isCheck ? (
                                        <>
                                          <label style={{"display": "flex", "alignItems": "center", "gap": "8px", "minHeight": "32px", "cursor": "pointer", "fontSize": ".875rem"}}>
                                            <input id={fd?.id} type="checkbox" checked={fd?.checked ?? false} onChange={fd?.onToggle} style={{"width": "16px", "height": "16px", "margin": "0", "accentColor": "var(--primary)"}} />
                                            <span>
                                              {txt(fd?.text)}
                                            </span>
                                          </label>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isRadio ? (
                                        <>
                                          <div id={fd?.id} role="radiogroup" tabIndex={-1} aria-describedby={fd?.describedBy} style={sx(fd?.radioStyle)}>
                                            {arr(fd?.radios).map((ra, $index: number) => (
                                              <Fragment key={$index}>
                                                <button type="button" role="radio" aria-checked={ra?.checked} onClick={ra?.onClick} style={sx(ra?.style)}>
                                                  <span style={sx(ra?.dot)} />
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
                                                </button>
                                              </Fragment>
                                            ))}
                                          </div>
                                        </>
                                      ) : null}
                                      {" "}
                                      {fd?.isChips ? (
                                        <>
                                          <div style={sx(fd?.chipWrap)}>
                                            {arr(fd?.chips).map((cp, $index: number) => (
                                              <Fragment key={$index}>
                                                <span style={{"display": "inline-flex", "alignItems": "center", "gap": "2px", "height": "26px", "padding": "0 2px 0 8px", "borderRadius": "6px", "background": "var(--muted)", "border": "1px solid var(--border)", "fontSize": ".8125rem"}}>
                                                  {txt(cp?.label)}
                                                  <button type="button" aria-label={cp?.removeLabel} onClick={cp?.onRemove} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "22px", "height": "22px", "border": "0", "borderRadius": "4px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}}>
                                                    {txt(v.Is?.x)}
                                                  </button>
                                                </span>
                                              </Fragment>
                                            ))}
                                            <input id={fd?.id} value={fd?.chipValue ?? ""} onChange={fd?.onChipChange} onKeyDown={fd?.onChipKey} onBlur={fd?.onChipBlur} placeholder={fd?.placeholder} autoComplete="off" style={{"flex": "1 1 140px", "minWidth": "120px", "height": "26px", "border": "0", "background": "transparent", "fontSize": ".875rem"}} />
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
                                                <span style={{"display": "inline-flex", "alignItems": "center", "gap": "2px", "height": "26px", "padding": "0 2px 0 8px", "borderRadius": "6px", "background": "var(--brand-bg)", "border": "1px solid var(--brand-bd)", "color": "var(--brand-fg)", "fontSize": ".8125rem"}}>
                                                  {txt(cp?.label)}
                                                  <button type="button" aria-label={cp?.removeLabel} onClick={cp?.onRemove} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "22px", "height": "22px", "border": "0", "borderRadius": "4px", "background": "transparent", "color": "inherit", "cursor": "pointer"}}>
                                                    {txt(v.Is?.x)}
                                                  </button>
                                                </span>
                                              </Fragment>
                                            ))}
                                          </div>
                                          <div style={{"position": "relative"}}>
                                            <input id={fd?.id} role="combobox" aria-expanded={fd?.expanded} aria-controls={fd?.listId} aria-activedescendant={fd?.activeId} aria-invalid={fd?.invalid} aria-describedby={fd?.describedBy} value={fd?.value ?? ""} onChange={fd?.onChange} onFocus={fd?.onFocus} onBlur={fd?.onBlur} onKeyDown={fd?.onKeyDown} placeholder={fd?.placeholder} autoComplete="off" style={sx(fd?.inputStyle)} />
                                            {fd?.open ? (
                                              <>
                                                <div id={fd?.listId} role="listbox" style={{"position": "absolute", "left": "0", "right": "0", "top": "calc(100% + 4px)", "zIndex": "30", "background": "var(--popover)", "border": "1px solid var(--border)", "borderRadius": "var(--radius)", "boxShadow": "var(--shadow-lg)", "padding": "4px", "maxHeight": "260px", "overflow": "auto"}}>
                                                  {arr(fd?.options).map((op, $index: number) => (
                                                    <Fragment key={$index}>
                                                      <div id={op?.id} role="option" aria-selected={op?.selected} onMouseDown={op?.onMouseDown} style={sx(op?.style)}>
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
                                          <div id={`${str(fd?.id)}-err`} role="alert" style={{"display": "flex", "alignItems": "flex-start", "gap": "6px", "marginTop": "6px", "fontSize": ".8125rem", "color": "var(--crit-fg)"}}>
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
                                          <div id={`${str(fd?.id)}-warn`} style={{"display": "flex", "alignItems": "flex-start", "gap": "6px", "marginTop": "6px", "fontSize": ".8125rem", "color": "var(--warn-fg)"}}>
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
                                          <div id={`${str(fd?.id)}-hint`} style={{"marginTop": "4px", "fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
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
                        {b?.isKV ? (
                          <>
                            <section style={{"display": "flex", "flexDirection": "column", "gap": "8px"}}>
                              {" "}
                              {b?.hasTitle ? (
                                <>
                                  <h3 style={{"margin": "0", "fontSize": ".75rem", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "var(--muted-foreground)"}}>
                                    {txt(b?.title)}
                                  </h3>
                                </>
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
                                <h3 style={{"margin": "0", "fontSize": ".75rem", "fontWeight": "600", "letterSpacing": ".04em", "textTransform": "uppercase", "color": "var(--muted-foreground)"}}>
                                  {txt(b?.title)}
                                </h3>
                                <div style={{"display": "flex", "gap": "8px"}}>
                                  {arr(b?.actions).map((a, $index: number) => (
                                    <Fragment key={$index}>
                                      <button type="button" onClick={a?.onClick} title={a?.title} style={sx(a?.style)} className="hv-7133d57f">
                                        {txt(a?.icon)}
                                        <span>
                                          {txt(a?.label)}
                                        </span>
                                      </button>
                                    </Fragment>
                                  ))}
                                </div>
                              </div>
                              <div style={{"display": "grid", "gridTemplateColumns": "repeat(auto-fit, minmax(240px, 1fr))", "gap": "12px"}}>
                                {arr(b?.cards).map((cd, $index: number) => (
                                  <Fragment key={$index}>
                                    <div style={{"padding": "14px 16px", "border": "1px solid var(--border)", "borderRadius": "var(--radius)", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
                                      <span style={{"fontSize": ".8125rem", "color": "var(--muted-foreground)"}}>
                                        {txt(cd?.label)}
                                      </span>
                                      <span style={{"fontSize": "1.25rem", "fontWeight": "650", "fontVariantNumeric": "tabular-nums", "letterSpacing": "-0.01em"}}>
                                        {txt(cd?.value)}
                                      </span>
                                      <span style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                        {txt(cd?.sub)}
                                      </span>
                                    </div>
                                  </Fragment>
                                ))}
                              </div>
                            </section>
                          </>
                        ) : null}
                        {" "}
                        {b?.isTable ? (
                          <>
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
                                      <p style={{"margin": "2px 0 0", "fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                        {txt(b?.sub)}
                                      </p>
                                    </>
                                  ) : null}
                                </div>
                                <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}>
                                  {arr(b?.actions).map((a, $index: number) => (
                                    <Fragment key={$index}>
                                      <button type="button" onClick={a?.onClick} title={a?.title} style={sx(a?.style)} className="hv-7133d57f">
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
                                        {" "}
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
                                        {" "}
                                        <tbody>
                                          {arr(b?.rows).map((tr, $index: number) => (
                                            <Fragment key={$index}>
                                              <tr onClick={tr?.onClick} style={sx(tr?.trStyle)}>
                                                {arr(tr?.cells).map((c, $index: number) => (
                                                  <Fragment key={$index}>
                                                    <td style={sx(c?.tdStyle)}>
                                                      {" "}
                                                      <div style={{"display": "flex", "alignItems": "center", "gap": "6px", "flexWrap": "wrap", "minWidth": "0"}}>
                                                        {" "}
                                                        {c?.health ? (
                                                          <>
                                                            <button type="button" aria-label={c?.health?.aria} onMouseEnter={c?.health?.onEnter} onMouseLeave={c?.health?.onLeave} onFocus={c?.health?.onEnter} onBlur={c?.health?.onLeave} onClick={c?.health?.onClick} style={sx(c?.health?.style)}>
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
                                                          <div style={{"fontSize": ".75rem", "color": "var(--muted-foreground)", "marginTop": "1px"}}>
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
                                        {" "}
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
                                    <button type="button" onClick={a?.onClick} title={a?.title} style={sx(a?.style)} className="hv-7133d57f">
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
                                    {"Nenhuma nota ainda."}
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
                                                <button type="button" onClick={a?.onClick} title={a?.title} style={sx(a?.style)} className="hv-2da4ded6">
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
                {" "}
                {ly?.ft?.show ? (
                  <>
                    <div style={{"flex": "0 0 auto", "display": "flex", "alignItems": "center", "justifyContent": "space-between", "gap": "12px", "padding": "12px 24px", "borderTop": "1px solid var(--border)"}}>
                      <span style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                        {txt(ly?.ft?.hint)}
                      </span>
                      <div style={{"display": "flex", "gap": "8px"}}>
                        {arr(ly?.ft?.right).map((a, $index: number) => (
                          <Fragment key={$index}>
                            <button type="button" onClick={a?.onClick} disabled={a?.disabled} title={a?.title} style={sx(a?.style)} className="hv-7133d57f">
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
                {" "}
              </div>
              {" "}
            </Fragment>
          ))}
          {" "}
          {v.pop?.show ? (
            <>
              {" "}
              {v.pop?.catcher ? (
                <>
                  <div aria-hidden="true" onClick={v.pop?.onCatch} style={{"position": "fixed", "inset": "0", "zIndex": "89"}} />
                </>
              ) : null}
              {" "}
              <div onMouseEnter={v.pop?.onEnter} onMouseLeave={v.pop?.onLeave} style={sx(v.pop?.style)}>
                {" "}
                <div style={{"background": "var(--popover)", "border": "1px solid var(--border)", "borderRadius": "var(--radius)", "boxShadow": "var(--shadow-lg)", "padding": "6px", "maxHeight": "inherit", "overflow": "auto", "fontSize": ".8125rem"}}>
                  {" "}
                  {v.pop?.isTip ? (
                    <>
                      <div role="tooltip" style={{"padding": "4px 6px", "display": "flex", "flexDirection": "column", "gap": "4px", "lineHeight": "1.45"}}>
                        {arr(v.pop?.lines).map((ln, $index: number) => (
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
                  {v.pop?.isHealth ? (
                    <>
                      <div style={{"padding": "6px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                        <div>
                          <div style={{"fontWeight": "600"}}>
                            {txt(v.pop?.title)}
                          </div>
                          <div style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                            {txt(v.pop?.sub)}
                          </div>
                        </div>
                        <ul style={{"listStyle": "none", "margin": "0", "padding": "0", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                          {arr(v.pop?.problems).map((pr, $index: number) => (
                            <Fragment key={$index}>
                              <li style={{"display": "flex", "gap": "8px", "paddingTop": "8px", "borderTop": "1px solid var(--border-soft)"}}>
                                <span style={sx(pr?.iconStyle)}>
                                  {txt(pr?.icon)}
                                </span>
                                <div style={{"flex": "1 1 auto", "minWidth": "0", "display": "flex", "flexDirection": "column", "gap": "4px"}}>
                                  <div>
                                    <strong style={{"fontWeight": "600"}}>
                                      {txt(pr?.label)}
                                    </strong>
                                    <span style={{"fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                                      {" · "}
                                      {txt(pr?.level)}
                                    </span>
                                  </div>
                                  {pr?.detail ? (
                                    <>
                                      <span style={{"color": "var(--muted-foreground)"}}>
                                        {txt(pr?.detail)}
                                      </span>
                                    </>
                                  ) : null}
                                  <div style={{"display": "flex", "gap": "6px", "flexWrap": "wrap"}}>
                                    {arr(pr?.actions).map((a, $index: number) => (
                                      <Fragment key={$index}>
                                        <button type="button" data-pop-first={a?.first} onClick={a?.onClick} title={a?.title} style={sx(a?.style)} className="hv-7133d57f">
                                          {txt(a?.icon)}
                                          <span>
                                            {txt(a?.label)}
                                          </span>
                                        </button>
                                      </Fragment>
                                    ))}
                                  </div>
                                </div>
                              </li>
                            </Fragment>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : null}
                  {" "}
                  {v.pop?.isMenu ? (
                    <>
                      <div role="menu" style={{"display": "flex", "flexDirection": "column", "gap": "1px"}}>
                        {arr(v.pop?.items).map((mi, $index: number) => (
                          <Fragment key={$index}>
                            {mi?.isSep ? (
                              <>
                                <div role="separator" style={{"height": "1px", "background": "var(--border)", "margin": "4px -6px"}} />
                              </>
                            ) : null}
                            {mi?.isHeader ? (
                              <>
                                <div style={{"padding": "6px 8px 2px", "fontSize": ".6875rem", "fontWeight": "600", "color": "var(--muted-foreground)"}}>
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
                  {v.pop?.isFilter ? (
                    <>
                      <div onKeyDown={v.pop?.fl?.onKey} style={{"padding": "6px", "display": "flex", "flexDirection": "column", "gap": "10px"}}>
                        {" "}
                        {v.pop?.fl?.isField ? (
                          <>
                            <input id="canis-filter-q" aria-label="Buscar campo para filtrar" placeholder="Filtrar por…" value={v.pop?.fl?.q ?? ""} onChange={v.pop?.fl?.onQ} autoComplete="off" style={{"width": "100%", "height": "32px", "padding": "0 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)"}} />
                            <div style={{"display": "flex", "flexDirection": "column", "gap": "1px", "maxHeight": "320px", "overflow": "auto"}}>
                              {arr(v.pop?.fl?.fields).map((ff, $index: number) => (
                                <Fragment key={$index}>
                                  <button type="button" onClick={ff?.onClick} style={{"display": "flex", "alignItems": "center", "gap": "8px", "width": "100%", "minHeight": "32px", "padding": "6px 8px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "cursor": "pointer", "textAlign": "left", "fontSize": ".8125rem"}} className="hv-2da4ded6">
                                    <span style={{"flex": "1"}}>
                                      {txt(ff?.label)}
                                    </span>
                                    <span style={{"fontSize": ".6875rem", "color": "var(--muted-foreground)"}}>
                                      {txt(ff?.hint)}
                                    </span>
                                    <span style={{"fontSize": ".6875rem", "color": "var(--muted-foreground)"}}>
                                      {txt(ff?.type)}
                                    </span>
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        ) : null}
                        {" "}
                        {v.pop?.fl?.isValue ? (
                          <>
                            {" "}
                            <div style={{"display": "flex", "alignItems": "center", "gap": "6px"}}>
                              {v.pop?.fl?.back ? (
                                <>
                                  <button type="button" aria-label="Voltar aos campos" onClick={v.pop?.fl?.back} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "28px", "height": "28px", "border": "0", "borderRadius": "6px", "background": "transparent", "cursor": "pointer"}} className="hv-2da4ded6">
                                    {txt(v.Is?.chevronLeft)}
                                  </button>
                                </>
                              ) : null}
                              <strong style={{"fontWeight": "600"}}>
                                {txt(v.pop?.fl?.title)}
                              </strong>
                            </div>
                            {" "}
                            <select aria-label="Operador" data-pop-first="true" value={v.pop?.fl?.op ?? ""} onChange={v.pop?.fl?.onOp} style={{"width": "100%", "height": "32px", "padding": "0 6px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)"}}>
                              {arr(v.pop?.fl?.ops).map((o, $index: number) => (
                                <Fragment key={$index}>
                                  <option value={o?.value ?? ""} label={o?.label} />
                                </Fragment>
                              ))}
                            </select>
                            {" "}
                            {v.pop?.fl?.isList ? (
                              <>
                                {v.pop?.fl?.many ? (
                                  <>
                                    <input aria-label="Buscar opção" placeholder="Buscar opção…" value={v.pop?.fl?.q2 ?? ""} onChange={v.pop?.fl?.onQ2} autoComplete="off" style={{"width": "100%", "height": "30px", "padding": "0 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)"}} />
                                  </>
                                ) : null}
                                <div role="group" aria-label="Valores" style={{"maxHeight": "230px", "overflow": "auto", "display": "flex", "flexDirection": "column"}}>
                                  {arr(v.pop?.fl?.opts).map((o, $index: number) => (
                                    <Fragment key={$index}>
                                      <label style={{"display": "flex", "alignItems": "center", "gap": "8px", "minHeight": "30px", "padding": "4px 6px", "borderRadius": "6px", "cursor": "pointer"}} className="hv-2da4ded6">
                                        <input type="checkbox" checked={o?.checked ?? false} onChange={o?.onChange} style={{"width": "16px", "height": "16px", "margin": "0", "accentColor": "var(--primary)"}} />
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
                            {v.pop?.fl?.isText ? (
                              <>
                                <input aria-label="Valor" value={v.pop?.fl?.text ?? ""} onChange={v.pop?.fl?.onText} autoComplete="off" style={{"width": "100%", "height": "32px", "padding": "0 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)"}} />
                              </>
                            ) : null}
                            {" "}
                            {v.pop?.fl?.isDate1 ? (
                              <>
                                <div style={{"position": "relative"}}>
                                  <input aria-label="Data" placeholder="dd/mm/aaaa" inputMode="numeric" maxLength={10} value={v.pop?.fl?.d1?.value ?? ""} onChange={v.pop?.fl?.d1?.onChange} style={{"width": "100%", "height": "32px", "padding": "0 36px 0 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "fontVariantNumeric": "tabular-nums"}} />
                                  <button type="button" aria-label="Abrir calendário" onClick={v.pop?.fl?.d1?.onCal} style={{"position": "absolute", "right": "2px", "top": "50%", "transform": "translateY(-50%)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "28px", "height": "28px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}}>
                                    {txt(v.Is?.calendarDay)}
                                  </button>
                                </div>
                              </>
                            ) : null}
                            {" "}
                            {v.pop?.fl?.isDate2 ? (
                              <>
                                <span style={{"color": "var(--muted-foreground)"}}>
                                  {"e"}
                                </span>
                                <div style={{"position": "relative"}}>
                                  <input aria-label="Data final" placeholder="dd/mm/aaaa" inputMode="numeric" maxLength={10} value={v.pop?.fl?.d2?.value ?? ""} onChange={v.pop?.fl?.d2?.onChange} style={{"width": "100%", "height": "32px", "padding": "0 36px 0 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "fontVariantNumeric": "tabular-nums"}} />
                                  <button type="button" aria-label="Abrir calendário da data final" onClick={v.pop?.fl?.d2?.onCal} style={{"position": "absolute", "right": "2px", "top": "50%", "transform": "translateY(-50%)", "display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "28px", "height": "28px", "border": "0", "borderRadius": "6px", "background": "transparent", "color": "var(--muted-foreground)", "cursor": "pointer"}}>
                                    {txt(v.Is?.calendarDay)}
                                  </button>
                                </div>
                              </>
                            ) : null}
                            {" "}
                            {v.pop?.fl?.isLast ? (
                              <>
                                <div style={{"display": "flex", "gap": "6px"}}>
                                  <input aria-label="Quantidade" inputMode="numeric" value={v.pop?.fl?.n ?? ""} onChange={v.pop?.fl?.onN} style={{"width": "72px", "height": "32px", "padding": "0 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "fontVariantNumeric": "tabular-nums"}} />
                                  <select aria-label="Unidade" value={v.pop?.fl?.unit ?? ""} onChange={v.pop?.fl?.onUnit} style={{"flex": "1", "height": "32px", "padding": "0 6px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)"}}>
                                    {arr(v.pop?.fl?.units).map((o, $index: number) => (
                                      <Fragment key={$index}>
                                        <option value={o?.value ?? ""} label={o?.label} />
                                      </Fragment>
                                    ))}
                                  </select>
                                </div>
                              </>
                            ) : null}
                            {" "}
                            {v.pop?.fl?.isNum ? (
                              <>
                                <input aria-label="Valor" inputMode="decimal" value={v.pop?.fl?.num1 ?? ""} onChange={v.pop?.fl?.onNum1} style={{"width": "100%", "height": "32px", "padding": "0 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "fontVariantNumeric": "tabular-nums"}} />
                              </>
                            ) : null}
                            {" "}
                            {v.pop?.fl?.isNum2 ? (
                              <>
                                <input aria-label="Valor final" inputMode="decimal" value={v.pop?.fl?.num2 ?? ""} onChange={v.pop?.fl?.onNum2} style={{"width": "100%", "height": "32px", "padding": "0 10px", "border": "1px solid var(--input)", "borderRadius": "var(--radius-sm)", "background": "var(--field)", "fontVariantNumeric": "tabular-nums"}} />
                              </>
                            ) : null}
                            {" "}
                            <div style={{"display": "flex", "alignItems": "center", "gap": "8px", "paddingTop": "8px", "borderTop": "1px solid var(--border)"}}>
                              {v.pop?.fl?.remove ? (
                                <>
                                  <button type="button" onClick={v.pop?.fl?.remove} style={{"height": "30px", "padding": "0 8px", "border": "0", "borderRadius": "var(--radius-sm)", "background": "transparent", "color": "var(--crit-fg)", "cursor": "pointer", "fontWeight": "500"}} className="hv-2da4ded6">
                                    {"Remover filtro"}
                                  </button>
                                </>
                              ) : null}
                              <span style={{"flex": "1"}} />
                              <button type="button" onClick={v.pop?.fl?.apply} style={sx(v.pop?.fl?.applyStyle)} className="hv-7133d57f">
                                {txt(v.pop?.fl?.applyLabel)}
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
                  {v.pop?.isColumns ? (
                    <>
                      <div style={{"padding": "4px", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                        <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "padding": "2px 4px"}}>
                          <strong style={{"fontWeight": "600"}}>
                            {"Colunas"}
                          </strong>
                          <button type="button" onClick={v.pop?.cl?.reset} style={{"border": "0", "background": "transparent", "color": "var(--link)", "cursor": "pointer", "fontSize": ".75rem", "textDecoration": "underline", "textUnderlineOffset": "2px", "minHeight": "24px"}}>
                            {"Restaurar padrão"}
                          </button>
                        </div>
                        <p style={{"margin": "0 4px", "fontSize": ".75rem", "color": "var(--muted-foreground)"}}>
                          {"Arraste para reordenar. Para mudar a largura, arraste a borda do cabeçalho."}
                        </p>
                        <ul style={{"listStyle": "none", "margin": "0", "padding": "0", "maxHeight": "380px", "overflow": "auto"}}>
                          {arr(v.pop?.cl?.items).map((ci, $index: number) => (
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
          ) : null}
          {" "}
          {v.cal?.show ? (
            <>
              {" "}
              <div aria-hidden="true" onClick={v.cal?.close} style={{"position": "fixed", "inset": "0", "zIndex": "94"}} />
              {" "}
              <div role="dialog" aria-label="Calendário" style={sx(v.cal?.style)}>
                <div style={{"background": "var(--popover)", "border": "1px solid var(--border)", "borderRadius": "var(--radius)", "boxShadow": "var(--shadow-lg)", "padding": "10px", "display": "flex", "flexDirection": "column", "gap": "6px"}}>
                  {" "}
                  <div style={{"display": "flex", "alignItems": "center", "gap": "2px"}}>
                    <button type="button" aria-label="Ano anterior" onClick={v.cal?.prevY} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "28px", "height": "28px", "border": "0", "borderRadius": "6px", "background": "transparent", "cursor": "pointer"}} className="hv-2da4ded6">
                      {txt(v.Is?.chevronsLeft)}
                    </button>
                    <button type="button" aria-label="Mês anterior" onClick={v.cal?.prev} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "28px", "height": "28px", "border": "0", "borderRadius": "6px", "background": "transparent", "cursor": "pointer"}} className="hv-2da4ded6">
                      {txt(v.Is?.chevronLeft)}
                    </button>
                    <strong aria-live="polite" style={{"flex": "1", "textAlign": "center", "fontWeight": "600"}}>
                      {txt(v.cal?.title)}
                    </strong>
                    <button type="button" aria-label="Próximo mês" onClick={v.cal?.next} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "28px", "height": "28px", "border": "0", "borderRadius": "6px", "background": "transparent", "cursor": "pointer"}} className="hv-2da4ded6">
                      {txt(v.Is?.chevronRight)}
                    </button>
                    <button type="button" aria-label="Próximo ano" onClick={v.cal?.nextY} style={{"display": "inline-flex", "alignItems": "center", "justifyContent": "center", "width": "28px", "height": "28px", "border": "0", "borderRadius": "6px", "background": "transparent", "cursor": "pointer"}} className="hv-2da4ded6">
                      {txt(v.Is?.chevronsRight)}
                    </button>
                  </div>
                  {" "}
                  <div aria-hidden="true" style={{"display": "grid", "gridTemplateColumns": "repeat(7, 32px)", "gap": "2px", "justifyContent": "center"}}>
                    {arr(v.cal?.wd).map((w, $index: number) => (
                      <Fragment key={$index}>
                        <span style={{"textAlign": "center", "fontSize": ".6875rem", "color": "var(--muted-foreground)"}}>
                          {txt(w)}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                  {" "}
                  {arr(v.cal?.weeks).map((wk, $index: number) => (
                    <Fragment key={$index}>
                      <div style={{"display": "grid", "gridTemplateColumns": "repeat(7, 32px)", "gap": "2px", "justifyContent": "center"}}>
                        {arr(wk?.days).map((dd, $index: number) => (
                          <Fragment key={$index}>
                            {dd?.blank ? (
                              <>
                                <span />
                              </>
                            ) : null}
                            {dd?.label ? (
                              <>
                                <button type="button" aria-label={dd?.aria} onClick={dd?.onClick} style={sx(dd?.style)} className="hv-7133d57f">
                                  {txt(dd?.label)}
                                </button>
                              </>
                            ) : null}
                          </Fragment>
                        ))}
                      </div>
                    </Fragment>
                  ))}
                  {" "}
                  <button type="button" onClick={v.cal?.today} style={{"height": "30px", "border": "1px solid var(--border-strong)", "borderRadius": "var(--radius-sm)", "background": "var(--background)", "cursor": "pointer", "fontWeight": "500"}} className="hv-2da4ded6">
                    {"Hoje"}
                  </button>
                  {" "}
                </div>
              </div>
              {" "}
            </>
          ) : null}
          {" "}
          {v.pal?.open ? (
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
                              {it?.code ? (
                                <>
                                  <span style={{"fontFamily": "var(--mono)", "fontSize": ".6875rem", "color": "var(--muted-foreground)"}}>
                                    {txt(it?.code)}
                                  </span>
                                </>
                              ) : null}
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
