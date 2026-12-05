// Grin 3.18 (.closing): a camada que sai da tela fica mais um instante com a animação de saída antes de sumir.
// O React tira o elemento na hora; aqui guardamos o último estado de cada camada pela chave e o desenhamos com closing = true.
import { Fragment, useEffect, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ExitList<T>({ items, keyOf, render, ms = 180 }: { items: T[]; keyOf: (it: T) => string; render: (it: T, closing: boolean) => any; ms?: number }) {
  const [, force] = useState(0);
  const prev = useRef(new Map<string, T>());
  const gone = useRef(new Map<string, T>());
  const cur = new Map<string, T>();
  for (const it of items) cur.set(keyOf(it), it);
  if (!reduced()) {
    for (const [k, it] of prev.current) if (!cur.has(k) && !gone.current.has(k)) {
      gone.current.set(k, it);
      setTimeout(() => { gone.current.delete(k); force((x) => x + 1); }, ms);
    }
  }
  for (const k of cur.keys()) gone.current.delete(k);
  useEffect(() => { prev.current = cur; });
  return (
    <>
      {[...cur.entries()].map(([k, it]) => <Fragment key={k}>{render(it, false)}</Fragment>)}
      {[...gone.current.entries()].map(([k, it]) => <Fragment key={"x-" + k}>{render(it, true)}</Fragment>)}
    </>
  );
}

/** Animação de saída a partir da de entrada: mesma keyframe, ao contrário, e o elemento fica no fim. */
export function exitAnim(style: any): any {
  const a = String(style?.animation || "");
  const name = a.split(" ")[0] || "grin-fade";
  return { ...style, animation: name + " var(--dur) ease-in reverse forwards", pointerEvents: "none" };
}
