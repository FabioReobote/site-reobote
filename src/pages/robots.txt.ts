import type { APIRoute } from "astro";
import { SITE_URL } from "../config";

// robots.txt gerado no build a partir de SITE_URL.
// Enquanto INDEXAR = false, as páginas levam <meta name="robots" content="noindex">;
// por isso o rastreamento continua liberado (o robô precisa ler a página para ver o noindex).
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
