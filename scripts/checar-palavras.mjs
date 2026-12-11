// Checagens de texto do site. Falham o build.
//
// 1. Palavras proibidas no código (src/, exceto src/legal/): ADENDO 2 de 10/12/2026, seção 7, item 12,
//    e ata de reavaliação de 10/12/2026, seção 8 ("IA ilimitada", "aumente suas vendas", valor em dólar).
// 2. Nota fiscal de venda e PDV (ata de reavaliação, seção 8.8): com FISCAL_NO_AR = false, falha se
//    NF-e, NFC-e, PDV ou "frente de caixa" aparecer fora das páginas permitidas (/o-que-vem-ai, /ajuda,
//    textos jurídicos e as páginas fiscais escondidas).
// 3. Shopify (seção 8.7): com SHOPIFY_NO_AR = false, o nome só aparece em /o-que-vem-ai, /ajuda, /consultoria,
//    /sobre, nos textos jurídicos e na nota de marcas do rodapé.
//
// 5. No HTML gerado: nenhum <script src> de outro domínio e meta description com até 155 caracteres.
//
// Uso: node scripts/checar-palavras.mjs          (código-fonte, antes do build)
//      node scripts/checar-palavras.mjs --dist   (HTML gerado em dist/, depois do build)
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, sep } from "node:path";

const config = readFileSync(join("src", "config.ts"), "utf8");
const flag = (nome) => {
  const m = config.match(new RegExp(`export const ${nome}\\s*=\\s*(true|false)`));
  if (!m) throw new Error(`Flag ${nome} não encontrada em src/config.ts`);
  return m[1] === "true";
};
const FISCAL_NO_AR = flag("FISCAL_NO_AR");
const SHOPIFY_NO_AR = flag("SHOPIFY_NO_AR");

const PROIBIDAS = /\bfundador(?:es|a|as)?\b|\bvagas?\b|lista de espera|\bbeta\b|estamos começando|primeiros clientes|\bbling\b|\btiny\b|\bolist\b|ilimitad[oa]s?|aumente suas vendas|US\$|\bdólar(?:es)?\b/i;
const FISCAL = /\bNFC?-?e\b|\bPDV\b|frente de caixa/i;
const SHOPIFY = /shopify/i;

const LEGAIS = ["termos", "privacidade", "cookies", "uso-aceitavel", "cancelamento-e-reembolso", "aviso-de-ia"];

function arquivos(dir, ext, ignorar = []) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (ignorar.some((i) => p.startsWith(i))) return [];
    return statSync(p).isDirectory() ? arquivos(p, ext, ignorar) : ext.test(n) ? [p] : [];
  });
}

const achados = [];
const procurar = (f, texto, re, motivo) => {
  texto.split("\n").forEach((linha, i) => {
    const m = linha.match(re);
    if (m) achados.push(`${f}:${i + 1}: "${m[0]}" (${motivo})`);
  });
};

if (process.argv.includes("--dist")) {
  if (!existsSync("dist")) throw new Error("dist/ não existe: rode o build antes");
  const pagina = (f) => f.slice("dist".length + 1).replace(/\.html$/, "").split(sep).join("/");
  const fiscalPermitidas = ["o-que-vem-ai", "ajuda", ...LEGAIS];
  const shopifyPermitidas = ["o-que-vem-ai", "ajuda", "consultoria", "sobre", ...LEGAIS];
  for (const f of arquivos("dist", /\.html$/)) {
    const p = pagina(f);
    const html = readFileSync(f, "utf8");
    if (!FISCAL_NO_AR && !fiscalPermitidas.includes(p)) procurar(f, html, FISCAL, "nota fiscal/PDV fora das páginas permitidas");
    if (!SHOPIFY_NO_AR && !shopifyPermitidas.includes(p)) {
      // A nota de marcas do rodapé cita a Shopify por causa da consultoria; não é oferta do produto.
      procurar(f, html.replace(/<footer[\s\S]*?<\/footer>/g, ""), SHOPIFY, "Shopify antes do critério da seção 5");
    }
    // 5. Ata da reunião do site (A9): nenhum script de outro domínio, e descrição de até 155 caracteres.
    for (const m of html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["']?([^"'\s>]+)/gi)) {
      if (/^(?:https?:)?\/\//i.test(m[1])) achados.push(`${f}: script de outro domínio (${m[1]})`);
    }
    const desc = html.match(/<meta name="description" content="([^"]*)"/);
    if (desc) {
      const texto = desc[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
      if ([...texto].length > 155) achados.push(`${f}: descrição com ${[...texto].length} caracteres (máximo 155)`);
    }
  }
} else {
  const fonte = arquivos("src", /\.(astro|ts|mjs|js|md|css)$/, [join("src", "legal")]);
  const fiscalPermitidos = [
    join("src", "pages", "o-que-vem-ai.astro"),
    join("src", "pages", "ajuda.astro"),
    join("src", "pages", "funcionalidades", "[fiscal].astro"),
    join("src", "components", "fiscal") + sep,
    join("src", "config.ts"),
    join("src", "pages", "sitemap.xml.ts"),
  ];
  for (const f of fonte) {
    const texto = readFileSync(f, "utf8");
    procurar(f, texto, PROIBIDAS, "palavra proibida");
    if (!FISCAL_NO_AR && !fiscalPermitidos.some((p) => f === p || f.startsWith(p))) {
      procurar(f, texto, FISCAL, "nota fiscal/PDV fora das páginas permitidas");
    }
  }
}

// 4. Logos e fotos dos cases de integração (decisoes/cmo-cases-nexus.md, segurança): só SVG/WebP/PNG locais,
//    até 500 KB, e SVG sem código (script, eventos on*, foreignObject, links externos ou data:).
const PASTA_CASOS = join("public", "casos");
if (existsSync(PASTA_CASOS)) {
  for (const f of arquivos(PASTA_CASOS, /.*/)) {
    if (!/\.(svg|webp|png)$/i.test(f)) { achados.push(`${f}: formato não permitido (use SVG, WebP ou PNG)`); continue; }
    if (statSync(f).size > 500 * 1024) achados.push(`${f}: maior que 500 KB`);
    if (/\.svg$/i.test(f)) {
      const svg = readFileSync(f, "utf8");
      const perigo = svg.match(/<script|\bon[a-z]+\s*=|<foreignObject|<iframe|<embed|<object|javascript:|(?:xlink:)?href\s*=\s*["']\s*(?:https?:|\/\/|data:)|@import|url\(\s*["']?\s*(?:https?:|\/\/|data:)/i);
      if (perigo) achados.push(`${f}: SVG com conteúdo ativo ou externo ("${perigo[0]}"); limpe o arquivo ou converta para WebP`);
    }
  }
}

if (achados.length) {
  console.error("Checagem de texto do site falhou:\n" + achados.join("\n"));
  process.exit(1);
}
console.log(`Checagem de texto (${process.argv.includes("--dist") ? "HTML gerado" : "código-fonte"}): ok`);
