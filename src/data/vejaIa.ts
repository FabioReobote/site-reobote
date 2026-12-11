// Textos REAIS gerados pela IA do sistema (claude-haiku-5-5, homologação, 11/12/2026), em produtos fictícios da
// Loja Aurora Moda. Copiados sem edição de diretoria/site-insumos/veja_a_ia.json (erp-d7) para src/data/veja-a-ia.json.
// Regra (ata do site, conflito 4): nunca editar estes textos. Para trocar, gere de novo no sistema e copie.
import dados from "./veja-a-ia.json";

export type Canal = {
  titulo: string; descricao: string; seo_titulo: string; seo_meta: string; palavras_chave: string;
  atributos: { nome: string; valor: string }[]; a_confirmar: string[]; gerado_em: string;
};
export type ProdutoIa = {
  codigo: string; nome: string; marca: string; categoria: string; cores: string[]; tamanhos: string[];
  canais: { loja: Canal; marketplace: Canal };
};
export const VEJA_IA = dados as { modelo: string; fonte: string; produtos: ProdutoIa[] };
export const SELO_IA_REAL = "Texto gerado pela IA do sistema, em produto de demonstração";

// HTML da descrição da loja: só as tags que o sistema usa, sem atributos (o texto não muda, só a marcação é limpa).
const PERMITIDAS = new Set(["p", "h3", "h4", "ul", "ol", "li", "strong", "em", "b", "i", "br"]);
export function htmlSeguro(html: string) {
  return html
    .replace(/<\/?([a-z0-9]+)\b[^>]*>/gi, (m, tag: string) => {
      const t = tag.toLowerCase();
      if (!PERMITIDAS.has(t)) return "";
      return m.startsWith("</") ? `</${t}>` : `<${t}>`;
    });
}
/** Primeiro parágrafo da descrição da loja, em texto. */
export function primeiroParagrafo(html: string) {
  const m = html.match(/<p>([\s\S]*?)<\/p>/i);
  return (m ? m[1] : html).replace(/<[^>]+>/g, "").trim();
}
