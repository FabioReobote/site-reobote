import { PLANOS } from "./planos";
import { SITE_URL, DESCRITOR, PRODUTO, SHOPIFY_NO_AR } from "../config";

export const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: PRODUTO,
  description: `${DESCRITOR}: a IA escreve título, descrição e ficha técnica de cada produto para cada canal, com a sua aprovação, e o estoque e os pedidos ${SHOPIFY_NO_AR ? "da Nuvemshop, da Shopify e do Mercado Livre" : "da Nuvemshop e do Mercado Livre"} ficam num lugar só.`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: "pt-BR",
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#organizacao` },
  offers: PLANOS.map((p) => ({
    "@type": "Offer",
    name: `Plano ${p.nome}`,
    price: p.preco.toFixed(2),
    priceCurrency: "BRL",
    url: `${SITE_URL}/precos`,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: p.preco.toFixed(2),
      priceCurrency: "BRL",
      unitCode: "MON",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
    },
  })),
};

export function faqPage(itens: { p: string; r: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: itens.map((i) => ({
      "@type": "Question",
      name: i.p,
      acceptedAnswer: { "@type": "Answer", text: i.r.replace(/<[^>]+>/g, "") },
    })),
  };
}
