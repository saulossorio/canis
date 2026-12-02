/*
 * Ajudantes da tela convertida do protótipo (canis-view.tsx).
 * Repetem as regras do runtime do Claude Design (support.js), para que a tela
 * se comporte exatamente como no protótipo.
 */
import { isValidElement, type CSSProperties, type ReactNode } from "react";

/** Converte texto CSS ("color: red; font-size: 12px") em objeto de estilo do React. */
export function cssToObj(css: string): CSSProperties {
  const out: Record<string, string> = {};
  for (const decl of css.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const key = prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    out[key] = decl.slice(i + 1).trim();
  }
  return out as CSSProperties;
}

/** Atributo style: aceita texto CSS ou objeto. */
export function sx(value: unknown): CSSProperties | undefined {
  if (typeof value === "string") return cssToObj(value);
  if (value && typeof value === "object") return value as CSSProperties;
  return undefined;
}

/** Texto interpolado: elementos e listas aparecem como estão; null, undefined e booleanos não aparecem. */
export function txt(value: unknown): ReactNode {
  if (value === undefined || value === null || typeof value === "boolean") return null;
  if (isValidElement(value) || Array.isArray(value)) return value as ReactNode;
  return String(value);
}

/** Lista de uma repetição: qualquer valor que não seja lista vira lista vazia. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- os itens vêm do modelo de tela do protótipo, ainda sem tipos
export function arr(value: unknown): any[] {
  return Array.isArray(value) ? value : [];
}

/** Valor usado dentro de um texto de atributo: null e undefined viram texto vazio. */
export function str(value: unknown): string {
  return value === undefined || value === null ? "" : String(value);
}
