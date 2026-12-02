import type { NextConfig } from "next";

// No GitHub Pages (PAGES_BASE_PATH=/canis, definido no workflow de publicação), o app sai como site estático
// na subpasta do repositório. Localmente (pnpm dev, pnpm build) nada muda.
const base = process.env.PAGES_BASE_PATH;

const nextConfig: NextConfig = base
  ? { output: "export", basePath: base, trailingSlash: true, images: { unoptimized: true } }
  : {};

export default nextConfig;
