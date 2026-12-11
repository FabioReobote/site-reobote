// Lista única de integrações do Reobote Nexo (decisão do dono da empresa em 11/12/2026, por mensagem da sessão do ERP).
// Uma lista só, sem marcar o que está pronto e o que está em desenvolvimento (risco aceito por ele).
// Regras que continuam: sem nome de sistema de gestão concorrente, sem nota fiscal de venda nem caixa, sem o nome interno do
// integrador e sem nome de ERP de terceiro ("integramos com ERPs", sob medida). Só nomes em texto, sem logos de terceiros.
export type GrupoIntegracao = { titulo: string; descricao: string; itens: string[] };

export const INTEGRACOES: GrupoIntegracao[] = [
  { titulo: "Lojas virtuais", descricao: "Produtos, preço, estoque e pedidos", itens: ["Shopify", "Nuvemshop", "VTEX"] },
  { titulo: "Marketplaces", descricao: "Anúncios, estoque e pedidos", itens: ["Mercado Livre", "Amazon", "Magalu", "TikTok Shop", "SHEIN"] },
  { titulo: "Pagamentos e banco", descricao: "Cobrança, boletos e conciliação", itens: ["Mercado Pago", "Banco Inter"] },
  { titulo: "Marketing", descricao: "Anúncios e medição", itens: ["Meta Ads", "Google Ads", "Google Analytics 4"] },
];

// ERPs: integração sob medida com o ERP da empresa (sem citar o nome de nenhum ERP de terceiro).
export const ERP = {
  titulo: "Integramos com ERPs",
  texto: "Já usa um ERP? Conectamos o seu ERP às lojas virtuais e aos marketplaces: produtos, preço e estoque saem do ERP, os pedidos entram nele sem digitação e o status e o rastreio voltam para o canal.",
};

export const TODAS_INTEGRACOES = [...INTEGRACOES.flatMap((g) => g.itens), "ERPs"];

const juntar = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}` : l[0]);
export const LISTA_INTEGRACOES_TEXTO = [...INTEGRACOES.map((g) => `${g.titulo}: ${juntar(g.itens)}`), "ERPs: integração com o ERP da sua empresa"].join(". ");
