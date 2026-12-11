// @ts-check
import { appendFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { SITE_URL } from "./src/config.ts";
import { redirecionamentosWhatsApp } from "./src/lib/cta.ts";

// Cliques no WhatsApp medidos sem script (ata da reunião do site, A1): no fim do build, escreve em
// dist/_redirects as linhas /w/<origem> → wa.me com a mensagem pronta (geradas por src/lib/cta.ts).
/** @returns {import("astro").AstroIntegration} */
function redirecionarWhatsApp() {
  return {
    name: "reobote-whatsapp-medido",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        const linhas = redirecionamentosWhatsApp();
        appendFileSync(fileURLToPath(new URL("_redirects", dir)), `\n# WhatsApp medido (gerado no build por astro.config.mjs)\n${linhas.join("\n")}\n`);
      },
    },
  };
}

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
  integrations: [redirecionarWhatsApp()],
});
