import { CADASTRO_ABERTO, OFERTA_DEMO, URL_CADASTRO, WHATSAPP, EMAIL, PRODUTO, TESTE_DIAS } from "../config";
import { PLANOS, planoPorCodigo, type CodigoPlano } from "../data/planos";

export type { CodigoPlano };

function nomePlano(plano?: CodigoPlano) {
  return plano ? planoPorCodigo(plano)?.nome : undefined;
}

/** Mensagem pronta do WhatsApp (sem citar marcas de outros sistemas). */
export function mensagemContato(plano?: CodigoPlano) {
  const nome = nomePlano(plano);
  if (nome) return `Olá! Quero conhecer o ${PRODUTO}. Tenho interesse no plano ${nome}. Vendo em: (loja virtual / Mercado Livre / outro). Tenho cerca de ___ produtos.`;
  if (OFERTA_DEMO) return `Olá! Quero ver a IA do ${PRODUTO} escrever um produto meu. Produto (link ou nome): ___ . Vendo em: (loja virtual / Mercado Livre / outro). Tenho cerca de ___ produtos.`;
  return `Olá! Quero conhecer o ${PRODUTO}. Vendo em: (loja virtual / Mercado Livre / outro). Tenho cerca de ___ produtos.`;
}

/** Linha da oferta (abaixo do botão da abertura e da chamada final), só com OFERTA_DEMO. */
export const LINHA_OFERTA = "Mande o link ou o nome de um produto. Em até 1 dia útil, devolvemos o texto escrito pela IA para a sua loja e para o Mercado Livre. 1 produto por loja.";

/**
 * Cliques no WhatsApp medidos sem script: os botões apontam para /w/<origem> e o Cloudflare Pages
 * redireciona (302) para o wa.me com a mensagem pronta. As linhas são escritas em dist/_redirects no
 * fim do build (astro.config.mjs). A leitura é pelo tráfego por caminho no painel da Cloudflare.
 */
export function linkWhatsAppMedido(origem: string, plano?: CodigoPlano) {
  return plano ? `/w/plano-${plano}` : `/w/${origem.replace(/[^a-z0-9-]/gi, "-").toLowerCase() || "site"}`;
}
export function redirecionamentosWhatsApp() {
  return [
    ...PLANOS.map((p) => `/w/plano-${p.codigo}  ${linkWhatsApp(mensagemContato(p.codigo))}  302`),
    `/w/*  ${linkWhatsApp(mensagemContato())}  302`,
  ];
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
      linha: `${TESTE_DIAS} dias · sem cartão · sem CNPJ para criar a conta e testar a IA`,
      href: linkCadastro(origem, plano),
      externo: false,
      cadastro: true,
    };
  }
  // Cadastro fechado (ata do autoatendimento, 3.1): o botão leva a /veja-a-ia, com o texto que a IA do sistema
  // gerou de verdade (sem edição) para 3 produtos fictícios. Nenhum botão leva ao WhatsApp: o contato fica só no
  // rodapé e no fim da /ajuda, por e-mail. Na abertura (3.2): "Veja a IA escrever seu produto", só com a tela do
  // primeiro produto e a entrada direta pelo e-mail em produção; senão, "Começar teste grátis".
  return {
    rotulo: "Veja a IA escrever um produto",
    rotuloPlano: "Veja a IA escrever um produto",
    rotuloCurto: "Veja a IA",
    linha: `Cadastro grátis a partir de janeiro de 2027. Teste de ${TESTE_DIAS} dias, sem cartão.`,
    href: "/veja-a-ia",
    externo: false,
    cadastro: false,
  };
}
