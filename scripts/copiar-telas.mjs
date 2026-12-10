// Copia as capturas reais (PNG) de ../ERP/diretoria/site-insumos/telas para public/telas.
// Rodar com: npm run telas  (ou: node scripts/copiar-telas.mjs <pasta-de-origem>)
// Nomes esperados: inicio, estoque, nota, pdv, canais, ia, importacao (.png).
import { existsSync, mkdirSync, readdirSync, copyFileSync } from "node:fs";
import { join, resolve } from "node:path";

const origem = resolve(process.argv[2] ?? "../ERP/diretoria/site-insumos/telas");
const destino = resolve("public/telas");
if (!existsSync(origem)) {
  console.log(`Pasta ${origem} não existe: o site continua com as ilustrações.`);
  process.exit(0);
}
mkdirSync(destino, { recursive: true });
const pngs = readdirSync(origem).filter((f) => f.toLowerCase().endsWith(".png"));
for (const f of pngs) copyFileSync(join(origem, f), join(destino, f.toLowerCase()));
console.log(`${pngs.length} captura(s) copiada(s) para public/telas.`);
