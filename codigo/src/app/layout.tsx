import type { Metadata, Viewport } from "next";
import "../grin/grin.css";
import "./globals.css";

const GRIN_PREPAINT = "try{var r=document.documentElement,p=new URLSearchParams(location.search),t=p.get('theme')||localStorage.getItem('grin-theme'),c=p.get('contrast')||localStorage.getItem('grin-contrast');if(t==='hc'){t='light';c='more';}if(t&&t!=='system')r.dataset.theme=t;if(c&&c!=='system')r.dataset.contrast=c;if(localStorage.getItem('grin-density')==='compact')r.dataset.density='compact';var s=localStorage.getItem('grin-scale');if(s&&s!=='100')r.dataset.scale=s;}catch(e){}";

// Grin 3.24: Limpar cache apaga só o que é do Canis (o localStorage do github.io é dividido com as outras ferramentas)
export const metadata: Metadata = { title: "Canis", other: { "grin-storage": "canis-*" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // O tema e o tamanho da fonte são aplicados no navegador pela própria tela,
  // por isso o aviso de diferença na hidratação é desligado só no <html>.
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {/* Grin: aplica o tema, o contraste, a densidade e a fonte salvos antes da primeira pintura */}
        <script dangerouslySetInnerHTML={{ __html: GRIN_PREPAINT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
