# Site do Reobote Nexo

Site de venda do Reobote Nexo (sistema de gestão com IA para lojas), em Astro estático + Tailwind 4,
publicado no Cloudflare Pages (`public/_redirects` e `public/_headers`).

- `npm run dev` — servidor local
- `npm run build` — checa palavras proibidas e gera `dist/` (100% estático)
- `npm run preview` — serve o `dist/`
- `npm run og` — regenera `public/og.png`
- `npm run telas` — copia as capturas reais de `../ERP/diretoria/site-insumos/telas` para `public/telas`

**Configuração:** `src/config.ts`.
- `CADASTRO_ABERTO`: com `false`, o botão principal é "Falar com a gente no WhatsApp"; com `true`, leva a
  `URL_CADASTRO?plano=essencial|loja|completo` repassando `utm_*`.
- `INDEXAR`: com `false`, todas as páginas saem com `noindex`.
- `SITE_URL`, `TESTE_DIAS`, `CONDICAO_LANCAMENTO_ATE` e os contatos.

Planos e preços: `src/data/planos.ts`. Textos legais: `src/legal/*.md` (texto do Jurídico, publicado sem alteração).
Imagens do sistema: componente `Tela` (usa `public/telas/<nome>.png` se existir; senão, a ilustração).
