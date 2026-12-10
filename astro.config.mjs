// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Site 100% estático. URLs sem barra final e sem .html:
// o Astro gera /precos.html e a Vercel (cleanUrls) serve em /precos.
export default defineConfig({
  site: "https://reobote.dev.br",
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
