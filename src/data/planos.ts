// FONTE ÚNICA dos planos do site: preços (/precos, home, cartões), tabela comparativa,
// Clientes Fundadores e dados estruturados (JSON-LD) leem daqui.
// Para mudar a linha de planos, edite só este arquivo. O layout aceita 2 ou 3 planos.
//
// Linha vigente (decisão do fundador de 10/12/2026, acima da ata): só Loja e Completo.
// O plano Conecta (código "hub") saiu: a Reobote concorre com outros sistemas de gestão,
// que aparecem apenas como origem de dados na troca de sistema (/trocar-de-sistema).
// O `codigo` é o que vai no ?plano= do cadastro.

export type CodigoPlano = "loja" | "completo";

/** Valor de uma célula da tabela comparativa: true/false (sim/não) ou um texto curto. */
export type Celula = boolean | string;

export type Plano = {
  codigo: CodigoPlano;
  nome: string;
  preco: number; // R$ por mês
  precoFundador: number; // 30% de desconto por 12 meses (ata 2.3)
  paraQuem: string;
  destaque?: boolean;
  /** Itens do cartão de preço. */
  itens: string[];
  naoInclui?: string[];
  /** Valores da tabela comparativa, na ordem de COMPARATIVO. */
  tabela: Record<string, Celula>;
};

export const PLANOS: Plano[] = [
  {
    codigo: "loja",
    nome: "Loja",
    preco: 179,
    precoFundador: 125,
    paraQuem: "Para a loja do Simples Nacional que quer tudo num lugar: balcão, nota fiscal e internet.",
    destaque: true,
    itens: [
      "Catálogo de produtos e estoque",
      "Entrada de nota de compra pelo XML",
      "Clientes e pedidos de venda",
      "NF-e e NFC-e somente para empresas do Simples Nacional (até 500 notas por mês)",
      "Frente de caixa (PDV) no navegador, com NFC-e",
      "Mercado Livre e Nuvemshop: publicar, sincronizar preço e estoque, receber pedidos",
      "Assistente e automações de IA incluídos, com limite diário de uso",
      "Até 10 usuários",
    ],
    tabela: {
      usuarios: "até 10",
      notas: "500",
      ia: "incluído",
      variasEmpresas: false,
      suporte: "1 dia útil",
      sessao: "só fundadores",
      assistida: "R$ 690",
    },
  },
  {
    codigo: "completo",
    nome: "Completo",
    preco: 399,
    precoFundador: 279,
    paraQuem: "Para quem tem mais gente, mais notas ou mais de uma empresa.",
    itens: [
      "Tudo do Loja",
      "Várias empresas na mesma conta",
      "Até 1.500 notas por mês (NF-e e NFC-e, somente Simples Nacional)",
      "Limite diário de IA em dobro, comparado ao Loja",
      "Primeira resposta do suporte em até 4 horas úteis (meta)",
      "Sessão de boas-vindas de 30 minutos, grátis",
      "Até 30 usuários",
    ],
    tabela: {
      usuarios: "até 30",
      notas: "1.500",
      ia: "incluído, em dobro",
      variasEmpresas: true,
      suporte: "4 horas úteis",
      sessao: true,
      assistida: "R$ 990",
    },
  },
];

/** Linhas da tabela comparativa. `chave` aponta para Plano.tabela; sem chave, o valor é igual em todos. */
export const COMPARATIVO: { grupo: string; linhas: { rotulo: string; chave?: string; todos?: Celula }[] }[] = [
  {
    grupo: "Limites",
    linhas: [
      { rotulo: "Usuários", chave: "usuarios" },
      { rotulo: "Notas fiscais por mês (NF-e + NFC-e)", chave: "notas" },
      { rotulo: "Assistente e automações de IA (limite diário de uso)", chave: "ia" },
      { rotulo: "Várias empresas na mesma conta", chave: "variasEmpresas" },
      { rotulo: "Pedidos de venda", todos: "sem limite" },
    ],
  },
  {
    grupo: "Funcionalidades",
    linhas: [
      { rotulo: "Catálogo de produtos e estoque", todos: true },
      { rotulo: "Importar e exportar produtos por planilha", todos: true },
      { rotulo: "Entrada de nota de compra pelo XML", todos: true },
      { rotulo: "Clientes e pedidos de venda", todos: true },
      { rotulo: "NF-e e NFC-e (somente Simples Nacional)", todos: true },
      { rotulo: "Frente de caixa (PDV) no navegador", todos: true },
      { rotulo: "Mercado Livre e Nuvemshop", todos: true },
      { rotulo: "Trazer produtos, preços e estoque do sistema atual", todos: true },
    ],
  },
  {
    grupo: "Atendimento",
    linhas: [
      { rotulo: "Meta de primeira resposta do suporte", chave: "suporte" },
      { rotulo: "Incidente crítico (sistema fora do ar, nota que não sai, PDV parado)", todos: "2 horas úteis" },
      { rotulo: "Sessão de boas-vindas de 30 min", chave: "sessao" },
      { rotulo: "Implantação self-service (passo a passo, artigos e vídeos)", todos: "grátis" },
      { rotulo: "Implantação assistida (opcional)", chave: "assistida" },
    ],
  },
];

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0, maximumFractionDigits: 0 });

export const planoPorCodigo = (c: string) => PLANOS.find((p) => p.codigo === c);

/** Plano usado nos botões genéricos e como padrão do cadastro (ata 2.10: `loja`). */
export const PLANO_PADRAO: CodigoPlano = "loja";

/** "Loja e Completo" / "Loja, Loja Plus e Completo" — para textos que listam os planos. */
export const nomesDosPlanos = () => {
  const n = PLANOS.map((p) => p.nome);
  return n.length > 1 ? `${n.slice(0, -1).join(", ")} e ${n[n.length - 1]}` : n[0];
};

/** Texto dos usuários por plano, ex.: "até 10 no Loja e até 30 no Completo". */
export const usuariosPorPlano = () => {
  const t = PLANOS.map((p) => `${p.tabela.usuarios} no ${p.nome}`);
  return t.length > 1 ? `${t.slice(0, -1).join(", ")} e ${t[t.length - 1]}` : t[0];
};

/** Preços de fundador, ex.: "Loja por R$ 125 e Completo por R$ 279". */
export const fundadoresPorPlano = () => {
  const t = PLANOS.map((p) => `${p.nome} por ${brl(p.precoFundador)}`);
  return t.length > 1 ? `${t.slice(0, -1).join(", ")} e ${t[t.length - 1]}` : t[0];
};

/** Implantação assistida, ex.: "R$ 690 no Loja e R$ 990 no Completo". */
export const assistidaPorPlano = () => {
  const t = PLANOS.map((p) => `${p.tabela.assistida} no ${p.nome}`);
  return t.length > 1 ? `${t.slice(0, -1).join(", ")} e ${t[t.length - 1]}` : t[0];
};
