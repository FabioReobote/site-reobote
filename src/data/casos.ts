// Depoimentos REAIS de clientes. Hoje está vazio, de propósito: não existe depoimento, logo
// ou número inventado no site (CDC art. 37; Código do CONAR).
//
// Regras para incluir um caso:
// - Só cliente de verdade, que assinou a autorização de uso de nome, imagem e citação.
// - `autorizacaoAssinadaEm` é obrigatório (data AAAA-MM-DD da assinatura). Sem ele, o build falha.
// - A citação é a fala do cliente, sem edição que mude o sentido, e sem desconto em troca.
// - A seção da home só mostra os casos quando houver pelo menos um item.

export type Caso = {
  empresa: string;
  cidade: string; // ex.: "Campinas/SP"
  segmento: string; // ex.: "Moda feminina"
  citacao: string;
  autorizacaoAssinadaEm: string; // AAAA-MM-DD
  /** Caminho em /public, ex.: "/casos/loja-exemplo.webp" (opcional). */
  foto?: string;
  /** Nome e cargo de quem fala (opcional). */
  quem?: string;
};

const CASOS_BRUTOS: Caso[] = [];

function validar(casos: Caso[]): Caso[] {
  for (const [i, c] of casos.entries()) {
    const onde = `src/data/casos.ts, item ${i + 1} (${c?.empresa ?? "sem empresa"})`;
    for (const campo of ["empresa", "cidade", "segmento", "citacao"] as const) {
      if (!c[campo]?.trim()) throw new Error(`${onde}: o campo "${campo}" é obrigatório.`);
    }
    const data = c.autorizacaoAssinadaEm?.trim();
    if (!data || !/^\d{4}-\d{2}-\d{2}$/.test(data) || Number.isNaN(Date.parse(data)) || Date.parse(data) > Date.now()) {
      throw new Error(`${onde}: "autorizacaoAssinadaEm" é obrigatório, no formato AAAA-MM-DD e não pode ser data futura. Sem autorização assinada, o caso não entra no site.`);
    }
  }
  return casos;
}

export const CASOS: Caso[] = validar(CASOS_BRUTOS);
