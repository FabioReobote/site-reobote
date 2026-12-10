import { CADASTRO_ABERTO, URL_CADASTRO, WHATSAPP, EMAIL, PRODUTO, TESTE_DIAS } from "../config";
import { planoPorCodigo, PLANO_PADRAO, type CodigoPlano } from "../data/planos";

export type { CodigoPlano };

function nomePlano(plano?: CodigoPlano) {
  return plano ? planoPorCodigo(plano)?.nome : undefined;
}

/** Mensagem pronta do WhatsApp (sem citar marcas de outros sistemas). */
export function mensagemContato(plano?: CodigoPlano) {
  const nome = nomePlano(plano);
  const interesse = nome ? ` Tenho interesse no plano ${nome}.` : "";
  return `Olá! Quero conhecer o ${PRODUTO}.${interesse} Minha loja vende em: (balcão / Mercado Livre / Nuvemshop). Uso hoje: (sistema / planilha / outro).`;
}

export function linkWhatsApp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export function linkEmail(assunto: string, corpo?: string) {
  const q = new URLSearchParams({ subject: assunto, ...(corpo ? { body: corpo } : {}) });
  return `mailto:${EMAIL}?${q.toString().replace(/\+/g, "%20")}`;
}

export function emailContato(plano?: CodigoPlano) {
  const nome = nomePlano(plano);
  return linkEmail(nome ? `Quero conhecer o ${PRODUTO} - plano ${nome}` : `Quero conhecer o ${PRODUTO}`, mensagemContato(plano));
}

/** Botão principal: WhatsApp (cadastro fechado) ou teste grátis (aberto). */
export function ctaPrincipal(plano?: CodigoPlano) {
  if (CADASTRO_ABERTO) {
    return {
      rotulo: `Testar grátis por ${TESTE_DIAS} dias`,
      rotuloPlano: plano ? `Testar o ${nomePlano(plano)} grátis` : `Testar grátis por ${TESTE_DIAS} dias`,
      rotuloCurto: "Testar grátis",
      href: `${URL_CADASTRO}?plano=${plano ?? PLANO_PADRAO}`,
      externo: false,
      cadastro: true,
    };
  }
  return {
    rotulo: "Falar com a gente no WhatsApp",
    rotuloPlano: plano ? `Falar sobre o plano ${nomePlano(plano)}` : "Falar com a gente no WhatsApp",
    rotuloCurto: "Fale com a gente",
    href: linkWhatsApp(mensagemContato(plano)),
    externo: true,
    cadastro: false,
  };
}
