"use client";
import dynamic from "next/dynamic";
import { CanisView } from "../ui/canis-view";

// O protótipo usa o navegador desde o início (endereço, armazenamento, teclado),
// então a tela só é montada no navegador. Enquanto carrega, aparece o aviso do protótipo.
const CanisClient = dynamic(() => import("../ui/canis-client"), {
  ssr: false,
  loading: () => <CanisView v={{ notReady: true, err: "" }} />,
});

export default function Page() {
  return <CanisClient />;
}
