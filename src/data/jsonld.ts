import { PLANOS } from "./planos";
import { SITE_URL, DESCRITOR } from "../config";

export const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Reobote",
  description: `${DESCRITOR}: estoque, nota fiscal (NF-e e NFC-e somente Simples Nacional), PDV, Mercado Livre, Nuvemshop, Bling e Tiny, com assistente de IA.`,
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
