import type { Metadata, Viewport } from "next";
import "../grin/grin.css";
import "./globals.css";

export const metadata: Metadata = { title: "Canis" };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // O tema e o tamanho da fonte são aplicados no navegador pela própria tela,
  // por isso o aviso de diferença na hidratação é desligado só no <html>.
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
