// Falha o build se aparecer palavra proibida no código do site (src/, exceto src/legal/).
// Lista: ADENDO 2 de 10/12/2026, seção 7, item 12.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const PROIBIDAS = /\bfundador(?:es|a|as)?\b|\bvagas?\b|lista de espera|\bbeta\b|estamos começando|primeiros clientes|\bbling\b|\btiny\b|\bolist\b/i;
const IGNORAR = [join("src", "legal")];

function arquivos(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (IGNORAR.some((i) => p.startsWith(i))) return [];
    return statSync(p).isDirectory() ? arquivos(p) : /\.(astro|ts|mjs|js|md|css)$/.test(n) ? [p] : [];
  });
}

const achados = [];
for (const f of arquivos("src")) {
  readFileSync(f, "utf8").split("\n").forEach((linha, i) => {
    const m = linha.match(PROIBIDAS);
    if (m) achados.push(`${f}:${i + 1}: "${m[0]}"`);
  });
}
if (achados.length) {
  console.error("Palavras proibidas no site:\n" + achados.join("\n"));
  process.exit(1);
}
console.log("Checagem de palavras proibidas: ok");
