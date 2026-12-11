import type { APIRoute } from "astro";
import { SITE_URL, FISCAL_NO_AR } from "../config";

// Sitemap estático gerado no build a partir das páginas .astro (sem a 404 e sem rotas dinâmicas).
// As páginas fiscais (rota dinâmica) só entram com FISCAL_NO_AR = true.
const paginas = [
  ...Object.keys(import.meta.glob("./**/*.astro"))
    .map((f) => f.replace(/^\.\//, "/").replace(/\.astro$/, "").replace(/\/index$/, "/").replace(/^\/index$/, "/"))
    .filter((p) => p !== "/404" && !p.includes("[")),
  ...(FISCAL_NO_AR ? ["/funcionalidades/nota-fiscal", "/funcionalidades/pdv"] : []),
].sort();

export const GET: APIRoute = () => {
  const urls = paginas
    .map((p) => `  <url><loc>${p === "/" ? `${SITE_URL}/` : SITE_URL + p}</loc></url>`)
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
