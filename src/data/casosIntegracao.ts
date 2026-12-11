// Clientes de PROJETO DE INTEGRAÇÃO (consultoria: ERP Millennium + loja virtual).
// NÃO são clientes do Reobote Nexo. Nunca exibir na home como depoimento nem somar em "X empresas usam".
// Decisões: diretoria/decisoes/cmo-cases-nexus.md e juridico-cases-nexus.md (11/12/2026).
//
// Regras para incluir um caso (o build falha se alguma faltar):
// - Termo de autorização assinado (diretoria/juridico/publicar/termo-autorizacao-case.md), com o Anexo A
//   trazendo o texto e os números exatos. Sem termo, não entra. A Opaque não entra.
// - Autorização vale até `autorizacaoValidaAte` (24 meses): depois disso o caso some do site sozinho.
// - Cada número tem período e fonte, e `numerosMedidosEm` com no máximo 12 meses; número velho some sozinho.
// - Logo e foto só em /public/casos/ (nunca link externo). SVG passa pela checagem de código do build.
// - Nada de link ou domínio da loja do cliente, nem o nome interno do integrador.
// - Se houve contrapartida (desconto, pagamento), ela é declarada em `contrapartida` e aparece no card.

export type Resultado = { valor: string; rotulo: string; periodo: string; fonte: string };

export type CasoIntegracao = {
  slug: string;
  empresa: string;
  segmento: string;
  cidade: string; // "Cidade/UF"
  clienteDesde: string; // AAAA-MM, contrato com a Reobote
  projeto: string; // ex.: "Integração Millennium + Shopify"
  titulo: string; // resultado principal em linguagem de dono
  desafio: string;
  oQueFizemos: string[]; // 3 a 5 itens, só o que o projeto fez de fato
  resultados?: Resultado[]; // até 3
  numerosMedidosEm?: string; // AAAA-MM-DD, obrigatório se houver resultados
  citacao: string;
  quem: string; // "Nome, cargo"
  logo: string; // /casos/logos/<slug>.svg|.webp|.png
  foto?: string; // /casos/fotos/<slug>.webp
  contrapartida?: string;
  autorizacaoAssinadaEm: string; // AAAA-MM-DD
  autorizacaoValidaAte: string; // AAAA-MM-DD
  revisadoPeloClienteEm: string; // AAAA-MM-DD
};

const CASOS_BRUTOS: CasoIntegracao[] = [];

const DATA = /^\d{4}-\d{2}-\d{2}$/;
const hoje = Date.now();
const DOZE_MESES = 366 * 24 * 3600 * 1000;

function validar(casos: CasoIntegracao[]): CasoIntegracao[] {
  const vigentes: CasoIntegracao[] = [];
  for (const [i, c] of casos.entries()) {
    const onde = `src/data/casosIntegracao.ts, item ${i + 1} (${c?.empresa ?? "sem empresa"})`;
    const erro = (m: string) => { throw new Error(`${onde}: ${m}`); };
    for (const campo of ["slug", "empresa", "segmento", "cidade", "clienteDesde", "projeto", "titulo", "desafio", "citacao", "quem", "logo"] as const) {
      if (!c[campo]?.trim()) erro(`o campo "${campo}" é obrigatório.`);
    }
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug)) erro(`"slug" só com minúsculas, números e hífen.`);
    if (!/^\d{4}-\d{2}$/.test(c.clienteDesde)) erro(`"clienteDesde" no formato AAAA-MM.`);
    if (/nexus/i.test(JSON.stringify(c))) erro(`não use o nome interno do integrador.`);
    if (c.oQueFizemos.length < 1 || c.oQueFizemos.length > 5) erro(`"oQueFizemos" precisa de 1 a 5 itens.`);
    for (const [campo, valor] of [["logo", c.logo], ["foto", c.foto]] as const) {
      if (valor && !/^\/casos\/(logos|fotos)\/[a-z0-9-]+\.(svg|webp|png)$/.test(valor)) erro(`"${campo}" precisa ser um arquivo local em /casos/logos ou /casos/fotos (nada de link externo).`);
    }
    for (const campo of ["autorizacaoAssinadaEm", "autorizacaoValidaAte", "revisadoPeloClienteEm"] as const) {
      if (!DATA.test(c[campo] ?? "") || Number.isNaN(Date.parse(c[campo]))) erro(`"${campo}" é obrigatório, no formato AAAA-MM-DD. Sem termo assinado, o caso não entra.`);
    }
    if (Date.parse(c.autorizacaoAssinadaEm) > hoje || Date.parse(c.revisadoPeloClienteEm) > hoje) erro(`datas de assinatura e revisão não podem ser futuras.`);
    const res = c.resultados ?? [];
    if (res.length > 3) erro(`no máximo 3 números.`);
    for (const r of res) if (!r.valor?.trim() || !r.rotulo?.trim() || !r.periodo?.trim() || !r.fonte?.trim()) erro(`cada número precisa de valor, rótulo, período e fonte.`);
    if (res.length && (!DATA.test(c.numerosMedidosEm ?? "") || Date.parse(c.numerosMedidosEm!) > hoje)) erro(`"numerosMedidosEm" é obrigatório com números (AAAA-MM-DD, não futura).`);

    // Vencidos saem sozinhos no build seguinte (autorização expirada ou números com mais de 12 meses).
    if (Date.parse(`${c.autorizacaoValidaAte}T23:59:59-03:00`) < hoje) {
      console.warn(`[casos] ${c.empresa}: autorização vencida em ${c.autorizacaoValidaAte}; caso retirado do site.`);
      continue;
    }
    if (res.length && hoje - Date.parse(c.numerosMedidosEm!) > DOZE_MESES) {
      console.warn(`[casos] ${c.empresa}: números com mais de 12 meses; caso retirado até atualizar.`);
      continue;
    }
    vigentes.push(c);
  }
  return vigentes;
}

export const CASOS_INTEGRACAO: CasoIntegracao[] = validar(CASOS_BRUTOS);

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export function mesAno(aaaaMm: string) {
  const [a, m] = aaaaMm.split("-").map(Number);
  return `${MESES[m - 1]} de ${a}`;
}
