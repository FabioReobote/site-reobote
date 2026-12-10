# Site da Reobote

Site de venda do Reobote (sistema de gestão com IA para lojas), em Astro estático + Tailwind 4.

- `npm run dev` — servidor local
- `npm run build` — gera `dist/` (100% estático)
- `npm run preview` — serve o `dist/`
- `npm run og` — regenera `public/og.png`

**Lançamento:** `src/config.ts` → `CADASTRO_ABERTO`. Com `false`, os botões levam à lista de espera
(WhatsApp/e-mail). Com `true`, levam a `URL_CADASTRO?plano=hub|loja|completo` repassando `utm_*`.

Planos e preços: `src/data/planos.ts`. Termos e Privacidade: `src/legal/*.html` (texto publicado, usado sem alteração).
