import { CADASTRO_ABERTO, URL_CADASTRO, WHATSAPP, EMAIL, PRODUTO, TESTE_DIAS } from "../config";
import { planoPorCodigo, type CodigoPlano } from "../data/planos";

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

/** Valor do ?origem= do cadastro a partir do caminho da página ("/" → "home", "/funcionalidades/ia" → "funcionalidades-ia"). */
export function origemDaPagina(caminho: string) {
  const limpo = caminho.replace(/\.html$/, "").replace(/(^|\/)index$/, "").replace(/^\/+|\/+$/g, "");
  return limpo ? limpo.replace(/\//g, "-") : "home";
}

/** Link do cadastro no app: ?plano= só nos cartões de plano (pré-seleciona a tela Assinar) e ?origem=. */
export function linkCadastro(origem: string, plano?: CodigoPlano) {
  const q = new URLSearchParams();
  if (plano) q.set("plano", plano);
  q.set("origem", origem);
  return `${URL_CADASTRO}?${q.toString()}`;
}

/** Link de apoio (texto) para o WhatsApp, abaixo do botão, com o cadastro aberto. */
export function ctaApoio() {
  return {
    rotulo: "Dúvida antes de começar? Fale no WhatsApp",
    href: linkWhatsApp(`Olá! Tenho uma dúvida antes de começar o teste do ${PRODUTO}.`),
  };
}

/**
 * Botão principal: teste grátis (cadastro aberto) ou WhatsApp (cadastro fechado).
 * O teste roda com os módulos do Profissional e o plano se escolhe ao assinar, por isso o rótulo
 * é o mesmo nos cartões de plano ("Começar teste grátis").
 */
export function ctaPrincipal(plano?: CodigoPlano, origem = "site") {
  if (CADASTRO_ABERTO) {
    return {
      rotulo: "Começar teste grátis",
      rotuloPlano: "Começar teste grátis",
      rotuloCurto: "Começar teste grátis",
      linha: `${TESTE_DIAS} dias · sem cartão · sem CNPJ para começar`,
      href: linkCadastro(origem, plano),
      externo: false,
      cadastro: true,
    };
  }
  return {
    rotulo: "Falar com a gente no WhatsApp",
    rotuloPlano: plano ? `Falar sobre o plano ${nomePlano(plano)}` : "Falar com a gente no WhatsApp",
    rotuloCurto: "Fale com a gente",
    linha: "",
    href: linkWhatsApp(mensagemContato(plano)),
    externo: true,
    cadastro: false,
  };
}
