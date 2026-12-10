// FONTE ÚNICA dos planos do site: preços (/precos, home, cartões), tabela comparativa
// e dados estruturados (JSON-LD) leem daqui.
// Para mudar a linha de planos, edite só este arquivo. O layout aceita 2 ou 3 planos.
//
// Linha vigente (adendos de 10/12/2026): Essencial R$ 99 · Loja R$ 179 · Completo R$ 399,
// preço de lista, sem desconto. Outros sistemas de gestão aparecem só como origem de dados
// na troca de sistema (/trocar-de-sistema). Financeiro e NFS-e não aparecem nas páginas de
// venda até o CPO verificar e estarem em produção (só em /o-que-vem-ai, "em validação").
// O `codigo` é o que vai no ?plano= do cadastro.

import { CONDICAO_LANCAMENTO_VIGENTE } from "../config";

/** Sessão grátis de implantação no Essencial e no Loja: só pela condição de lançamento. */
const CONDICAO: boolean | string = CONDICAO_LANCAMENTO_VIGENTE ? "condição de lançamento (até 31/03/2027)" : false;

export type CodigoPlano = "essencial" | "loja" | "completo";

/** Valor de uma célula da tabela comparativa: true/false (sim/não) ou um texto curto. */
export type Celula = boolean | string;

export type Plano = {
  codigo: CodigoPlano;
  nome: string;
  preco: number; // R$ por mês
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
    codigo: "essencial",
    nome: "Essencial",
    preco: 99,
    paraQuem: "Para a loja que vende principalmente no Mercado Livre e na Nuvemshop, sem caixa no balcão.",
    itens: [
      "Catálogo de produtos e estoque",
      "Entrada de nota de compra pelo XML",
      "Clientes e pedidos de venda",
      "NF-e e NFC-e somente para empresas do Simples Nacional (até 100 notas por mês)",
      "Mercado Livre e Nuvemshop: publicar, sincronizar preço e estoque, receber pedidos",
      "Assistente e automações de IA incluídos, com limite diário de uso",
      "Até 3 usuários",
    ],
    naoInclui: ["Sem frente de caixa (PDV)"],
    tabela: {
      usuarios: "até 3",
      notas: "100",
      ia: "incluído",
      pdv: false,
      suporte: "1 dia útil",
      sessao: CONDICAO,
      assistida: "R$ 690",
    },
  },
  {
    codigo: "loja",
    nome: "Loja",
    preco: 179,
    paraQuem: "Para a loja do Simples Nacional que quer tudo num lugar: balcão, nota fiscal e internet.",
    destaque: true,
    itens: [
      "Tudo do Essencial",
      "Frente de caixa (PDV) no navegador, com NFC-e",
      "Até 500 notas por mês (NF-e e NFC-e, somente Simples Nacional)",
      "Limite diário de IA maior que o do Essencial",
      "Até 10 usuários",
    ],
    tabela: {
      usuarios: "até 10",
      notas: "500",
      ia: "incluído, limite maior",
      pdv: true,
      suporte: "1 dia útil",
      sessao: CONDICAO,
      assistida: "R$ 690",
    },
  },
  {
    codigo: "completo",
    nome: "Completo",
    preco: 399,
    paraQuem: "Para a loja com mais gente, mais notas e resposta mais rápida do suporte.",
    itens: [
      "Tudo do Loja",
      "Até 1.500 notas por mês (NF-e e NFC-e, somente Simples Nacional)",
      "Limite diário de IA em dobro, comparado ao Loja",
      "Primeira resposta do suporte em até 4 horas úteis (meta)",
      "Sessão de implantação de 30 minutos, grátis",
      "Até 30 usuários",
    ],
    tabela: {
      usuarios: "até 30",
      notas: "1.500",
      ia: "incluído, o dobro do Loja",
      pdv: true,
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
      { rotulo: "Frente de caixa (PDV) no navegador", chave: "pdv" },
      { rotulo: "Mercado Livre e Nuvemshop", todos: true },
      { rotulo: "Troca de sistema por conta própria (produtos e preços)", todos: "grátis" },
    ],
  },
  {
    grupo: "Atendimento",
    linhas: [
      { rotulo: "Meta de primeira resposta do suporte", chave: "suporte" },
      { rotulo: "Incidente crítico (sistema fora do ar, nota que não sai, PDV parado)", todos: "2 horas úteis" },
      { rotulo: "Sessão de implantação de 30 min", chave: "sessao" },
      { rotulo: "Implantação por conta própria", todos: "grátis" },
      { rotulo: "Migração e implantação assistida (opcional)", chave: "assistida" },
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

/** Implantação assistida, ex.: "R$ 690 no Loja e R$ 990 no Completo". */
export const assistidaPorPlano = () => {
  const t = PLANOS.map((p) => `${p.tabela.assistida} no ${p.nome}`);
  return t.length > 1 ? `${t.slice(0, -1).join(", ")} e ${t[t.length - 1]}` : t[0];
};
