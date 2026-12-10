// Gera public/og.png (1200x630) a partir de um SVG simples com a marca "Reobote Nexo" e o título.
// Rodar com: npm run og  (o PNG gerado fica versionado; não roda no build).
import sharp from "sharp";
import { readFile } from "node:fs/promises";

const logoBruto = sharp(await readFile("public/logo-reobote.png")).resize({ height: 84 });
const logo = await logoBruto.toBuffer();
const larguraLogo = (await sharp(logo).metadata()).width;

const L = 1200, A = 630;
const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${A}" viewBox="0 0 ${L} ${A}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F5F3FF"/><stop offset="1" stop-color="#FFFFFF"/>
    </linearGradient>
  </defs>
  <rect width="${L}" height="${A}" fill="url(#g)"/>
  <rect x="0" y="${A - 14}" width="${L}" height="14" fill="#6D28D9"/>
  <g font-family="Segoe UI, Inter, Arial, sans-serif" fill="#0F172A">
    <text x="80" y="300" font-size="62" font-weight="700">O sistema da sua loja,</text>
    <text x="80" y="378" font-size="62" font-weight="700">com uma IA que avisa o que fazer.</text>
    <text x="80" y="450" font-size="30" fill="#334155">Estoque · Nota fiscal · PDV · Mercado Livre · Nuvemshop</text>
    <text x="${80 + larguraLogo + 18}" y="164" font-size="76" font-weight="700" fill="#6D28D9">Nexo</text>
    <text x="80" y="540" font-size="26" font-weight="600" fill="#6D28D9">Sistema de gestão com IA para lojas · reobotenexo.com.br</text>
  </g>
</svg>`;

await sharp(Buffer.from(svg))
  .composite([{ input: logo, top: 96, left: 80 }])
  .png({ compressionLevel: 9 })
  .toFile("public/og.png");
console.log("public/og.png gerado");
