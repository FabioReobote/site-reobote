// Copia as capturas reais da empresa de demonstração (WebP) de ../ERP/diretoria/site-insumos/telas
// para public/telas, com o nome que cada <Tela nome="..."> usa.
// Rodar com: npm run telas  (ou: node scripts/copiar-telas.mjs <pasta-de-origem>)
import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { join, resolve } from "node:path";

const MAPA = {
  inicio: "01-inicio",
  importacao: "02-produtos",
  estoque: "04-estoque",
  nota: "08-nota-fiscal",
  pdv: "09-pdv",
  canais: "10c-pedidos-mercado-livre",
  ia: "11-automacoes-ia",
  "notas-recebidas": "13-notas-recebidas",
  // Falta capturar: "conteudo-ia" (15-enriquecimento-lista / 16-enriquecimento-revisao).
};

const origem = resolve(process.argv[2] ?? "../ERP/diretoria/site-insumos/telas");
const destino = resolve("public/telas");
if (!existsSync(origem)) {
  console.log(`Pasta ${origem} não existe: o site continua com as ilustrações.`);
  process.exit(0);
}
mkdirSync(destino, { recursive: true });
let n = 0;
for (const [nome, arquivo] of Object.entries(MAPA)) {
  const de = join(origem, `${arquivo}.webp`);
  if (!existsSync(de)) { console.log(`faltou ${arquivo}.webp`); continue; }
  copyFileSync(de, join(destino, `${nome}.webp`));
  n++;
}
console.log(`${n} captura(s) copiada(s) para public/telas.`);
