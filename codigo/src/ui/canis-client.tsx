"use client";
/*
 * Liga a tela ao protótipo. Faz o mesmo que o bloco <script> de Canis.dc.html:
 * carrega os módulos do protótipo, instala telas, formulários, diálogos e registros
 * na classe App e redesenha a tela a cada mudança de estado.
 */
/* eslint-disable @typescript-eslint/no-explicit-any -- os módulos do protótipo ainda não têm tipos */
import * as React from "react";
import * as lucide from "lucide";
import * as D from "../prototype/canis-data.js";
import * as C from "../prototype/canis-core.js";
import * as A from "../prototype/canis-app.js";
import * as L from "../prototype/canis-lists.js";
import * as F from "../prototype/canis-forms.js";
import * as G from "../prototype/canis-dialogs.js";
import * as R from "../prototype/canis-records.js";
// regras.js: a mesma fonte de regras do Laika (D-58), em CommonJS
import Regras from "../lib/regras/regras.js";
import { CanisView } from "./canis-view";
import { CANIS_VERSION } from "./grin";

let installed = false;
let grinLoaded: Promise<unknown> | null = null;
/** O grin.js do Grin (D-59) roda só no navegador e uma vez: tema, painéis, barra lateral, dicas. */
// @ts-expect-error -- grin.js é um script do Grin, sem export: só o efeito de carregar importa
const loadGrin = () => (grinLoaded ??= import("../grin/grin.js"));

/** Instala os módulos uma única vez, mesmo quando o React monta a tela duas vezes. */
function installPrototype() {
  if (installed) return;
  // O protótipo desenha os ícones a partir do Lucide global.
  (window as any).lucide = lucide;
  C.setRegras(Regras);
  A.init(D, C, React);
  (A.App.prototype as any).version = CANIS_VERSION; // a página Ajuda mostra a versão
  const K = { D, C, st: A.st, MOD_OF: A.MOD_OF, RANK: A.RANK, ROLES: A.ROLES, LEVEL_ICON: A.LEVEL_ICON };
  L.install(A.App, K);
  F.install(A.App, K);
  G.install(A.App, K);
  R.install(A.App, K);
  installed = true;
}

export default function CanisClient() {
  const [, rerender] = React.useReducer((n: number) => n + 1, 0);
  const [app, setApp] = React.useState<any>(null);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    let created: any = null, cancelled = false;
    loadGrin().then(() => {
      if (cancelled) return;
      installPrototype();
      created = new A.App(() => rerender());
      setApp(created);
    }).catch((e: any) => {
      console.error(e);
      setError("Erro ao carregar: " + (e?.message ?? e));
    });
    return () => { cancelled = true; created?.destroy(); };
  }, []);

  // A barra lateral e o painel Aparência são desenhados pelo React: o Grin os liga depois que aparecem (data-sidebar="manual").
  const shell = Boolean(app?.logged);
  React.useEffect(() => {
    if (!shell) return;
    const G = (window as any).Grin;
    G?.initSidebar?.();
    G?.mountAppearance?.();
  }, [shell]);

  // Células marcadas da lista (Grin, table[data-cells]): cópia, mudança de página e abertura do registro
  React.useEffect(() => {
    if (!app) return;
    const names = ["grin:cellselect", "grin:cellcopy", "grin:cellrow", "grin:cellopen", "grin:cellmenu"], on = (e: Event) => app.onCells(e);
    names.forEach((n) => document.addEventListener(n, on));
    return () => names.forEach((n) => document.removeEventListener(n, on));
  }, [app]);
  React.useEffect(() => { app?.syncCells?.(); });

  let v: any = { notReady: true, err: error };
  if (app) {
    try {
      v = { notReady: false, err: "", ...app.vm() };
    } catch (e: any) {
      console.error(e);
      v = { notReady: true, err: "Erro: " + (e?.message ?? e) };
    }
  }
  return <CanisView v={v} />;
}
