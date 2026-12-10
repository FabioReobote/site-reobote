import { CADASTRO_ABERTO, URL_CADASTRO, WHATSAPP, EMAIL } from "../config";
import { planoPorCodigo, nomesDosPlanos, PLANO_PADRAO, type CodigoPlano } from "../data/planos";

export type { CodigoPlano };

function nomePlano(plano?: CodigoPlano) {
  return plano ? planoPorCodigo(plano)?.nome : undefined;
}

/** Mensagem pronta para o WhatsApp da lista de espera. */
export function mensagemListaEspera(plano?: CodigoPlano) {
  const nome = nomePlano(plano);
  const interesse = nome ? `Plano de interesse: ${nome}.` : `Plano de interesse: ainda estou decidindo (${nomesDosPlanos()}).`;
  return `Olá! Quero entrar na lista de espera dos Clientes Fundadores da Reobote. ${interesse}`;
}

export function linkWhatsApp(texto: string) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
}

export function linkEmail(assunto: string, corpo?: string) {
  const q = new URLSearchParams({ subject: assunto, ...(corpo ? { body: corpo } : {}) });
  return `mailto:${EMAIL}?${q.toString().replace(/\+/g, "%20")}`;
}

export function emailListaEspera(plano?: CodigoPlano) {
  const nome = nomePlano(plano);
  return linkEmail(
    nome ? `Lista de espera - plano ${nome}` : "Lista de espera - Clientes Fundadores",
    mensagemListaEspera(plano),
  );
}

/** Botão principal do site: lista de espera (fechado) ou teste grátis (aberto). */
export function ctaPrincipal(plano?: CodigoPlano) {
  if (CADASTRO_ABERTO) {
    return {
      rotulo: "Testar grátis por 14 dias",
      href: `${URL_CADASTRO}?plano=${plano ?? PLANO_PADRAO}`,
      externo: false,
      cadastro: true,
    };
  }
  return {
    rotulo: "Quero ser cliente fundador",
    href: linkWhatsApp(mensagemListaEspera(plano)),
    externo: true,
    cadastro: false,
  };
}
