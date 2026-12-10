// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { SITE_URL } from "./src/config.ts";

// Site 100% estático, publicado no Cloudflare Pages. URLs sem barra final e sem .html:
// o Astro gera /precos.html e o Pages serve em /precos.
export default defineConfig({
  site: SITE_URL,
  output: "static",
  trailingSlash: "never",
  build: { format: "file" },
  // Textos legais: o Markdown vira HTML sem trocar aspas e travessões (o texto não pode mudar).
  markdown: { smartypants: false },
  vite: { plugins: [tailwindcss()] },
});
