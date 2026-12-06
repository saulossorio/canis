/* Ligação do Canis com o Grin (D-59): versões mostradas no logo e na Ajuda, e ícones do Grin em texto. */
/* eslint-disable @typescript-eslint/no-explicit-any -- o Grin é um script global, sem tipos */
import pkg from "../../package.json";

export const CANIS_VERSION: string = pkg.version;
export const GRIN_VERSION = "3.21";

/** SVG de um ícone do Grin, para conteúdo que o próprio Grin atualiza depois (tema, painéis). */
export const grinIcon = (name: string): string =>
  typeof window !== "undefined" && (window as any).Grin ? (window as any).Grin.icon(name) : "";
