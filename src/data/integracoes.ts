// Lista única de integrações do Reobote Nexo (decisão do dono da empresa em 11/12/2026, por mensagem da sessão do ERP).
// Uma lista só, sem marcar o que está pronto e o que está em desenvolvimento (risco aceito por ele).
// Regras que continuam: sem nome de sistema de gestão concorrente, sem nota fiscal de venda nem caixa, sem o nome interno do
// integrador e sem nome de ERP de terceiro ("integramos com ERPs", sob medida). Só nomes em texto, sem logos de terceiros.
import { CANAIS_LIBERADOS } from "../config";
// Ata de 12/12 (condição 9): Amazon, Magalu, TikTok Shop e SHEIN não têm conector; saem da lista e ficam só em "Em breve".
export type GrupoIntegracao = { titulo: string; descricao: string; itens: string[] };

export const INTEGRACOES: GrupoIntegracao[] = [
  { titulo: "Lojas virtuais", descricao: "Produtos, preço, estoque e pedidos", itens: ["Shopify", "Nuvemshop", "VTEX"] },
  { titulo: "Marketplaces", descricao: "Anúncios, estoque e pedidos", itens: ["Mercado Livre"] },
  { titulo: "Pagamentos e banco", descricao: "Cobrança, boletos e conciliação", itens: ["Mercado Pago", "Banco Inter"] },
  { titulo: "Marketing", descricao: "Anúncios e medição", itens: ["Meta Ads", "Google Ads", "Google Analytics 4"] },
];

// ERPs: integração sob medida com o ERP da empresa (sem citar o nome de nenhum ERP de terceiro).
export const ERP = {
  titulo: "Integramos com ERPs",
  texto: "Já usa um ERP? Conectamos o seu ERP às lojas virtuais e aos marketplaces: produtos, preço e estoque saem do ERP, os pedidos entram nele sem digitação e o status e o rastreio voltam para o canal.",
};

export const EM_BREVE = ["Amazon", "Magalu", "TikTok Shop", "SHEIN"];
/** Canais travados em produção até a A7: aparecem com a marca "em liberação". */
export const EM_LIBERACAO: string[] = CANAIS_LIBERADOS ? [] : ["Shopify", "Nuvemshop", "Mercado Livre"];
export const comMarca = (n: string) => (EM_LIBERACAO.includes(n) ? `${n} (em liberação)` : n);

export const TODAS_INTEGRACOES = [...INTEGRACOES.flatMap((g) => g.itens), "ERPs"];

const juntar = (l: string[]) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l[l.length - 1]}` : l[0]);
export const LISTA_INTEGRACOES_TEXTO = [...INTEGRACOES.map((g) => `${g.titulo}: ${juntar(g.itens.map(comMarca))}`), "ERPs: integração com o ERP da sua empresa", `Em breve: ${juntar(EM_BREVE)}`].join(". ");
