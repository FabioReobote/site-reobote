// FONTE ÚNICA dos planos do site: preços (/precos, home, cartões), tabela comparativa
// e dados estruturados (JSON-LD) leem daqui.
// Para mudar a linha de planos, edite só este arquivo. O layout aceita 2 ou 3 planos.
//
// Linha vigente (ata de reavaliação de 10/12/2026, seção 2, aprovada):
// Essencial R$ 149 · Profissional R$ 349, só mensal (o anual não aparece antes de existir).
// Loja e Completo saíram do site. O plano Serviços (R$ 99) entra com SERVICOS_NO_AR.
// Regras do site: a IA aparece em produtos por mês, nunca em moeda estrangeira e nunca sem limite.
// Nota fiscal de produto e caixa de loja física não aparecem nos itens nem no comparativo enquanto
// FISCAL_NO_AR = false (ficam em /o-que-vem-ai, "em validação", sem data).
// Outros sistemas de gestão aparecem só como origem de dados na troca de sistema.
// O `codigo` é o que vai no ?plano= do cadastro (só pré-seleciona o cartão na tela Assinar).

import { CONDICAO_LANCAMENTO_VIGENTE, ENRIQUECIMENTO_ENVIA } from "../config";

/** Sessão grátis de implantação no Essencial: só pela condição de lançamento. */
const CONDICAO: boolean | string = CONDICAO_LANCAMENTO_VIGENTE ? "condição de lançamento (até 31/03/2027)" : false;

export type CodigoPlano = "essencial" | "profissional";

/** Valor de uma célula da tabela comparativa: true/false (sim/não) ou um texto curto. */
export type Celula = boolean | string;

export type Plano = {
  codigo: CodigoPlano;
  nome: string;
  preco: number; // R$ por mês
  paraQuem: string;
  destaque?: boolean;
  /** Produtos reescritos pela IA por mês (franquia). */
  produtosIa: number;
  /** Itens do cartão de preço. */
  itens: string[];
  naoInclui?: string[];
  /** Valores da tabela comparativa, na ordem de COMPARATIVO. */
  tabela: Record<string, Celula>;
};

const fmt = (n: number) => n.toLocaleString("pt-BR");
const conteudoCanais = ENRIQUECIMENTO_ENVIA
  ? "texto aprovado enviado aos canais"
  : "texto aprovado pronto para publicar";

export const PLANOS: Plano[] = [
  {
    codigo: "essencial",
    nome: "Essencial",
    preco: 149,
    produtosIa: 150,
    paraQuem: "Para a loja que vende na loja própria e/ou no Mercado Livre.",
    itens: [
      "A IA reescreve até 150 produtos por mês: título, descrição, ficha técnica e SEO para cada canal, com a sua aprovação",
      "Catálogo e estoque: variações, código de barras, NCM, tabela de preço, estoque por local e planilha",
      `Nuvemshop e Mercado Livre: catálogo, preço e estoque, pedidos e ${conteudoCanais}`,
      "Clientes, pedidos e entrada da nota de compra pelo XML",
      "Notas de compra que chegam sozinhas (com CNPJ e certificado A1)",
      "Assistente e automações de IA, com limite diário de uso",
      "Até 5 usuários",
    ],
    tabela: {
      produtosIa: fmt(150),
      usuarios: "até 5",
      ia: "incluído",
      suporte: "1 dia útil",
      sessao: CONDICAO,
      assistida: "R$ 490",
    },
  },
  {
    codigo: "profissional",
    nome: "Profissional",
    preco: 349,
    produtosIa: 400,
    paraQuem: "O mesmo do Essencial, com mais produtos, mais gente e suporte mais rápido.",
    destaque: true,
    itens: [
      "Tudo do Essencial",
      "A IA reescreve até 400 produtos por mês",
      "Limite diário do assistente e das automações de IA em dobro",
      "Primeira resposta do suporte em até 4 horas úteis (meta)",
      "Sessão de implantação de 30 minutos, grátis",
      "Até 15 usuários",
    ],
    tabela: {
      produtosIa: fmt(400),
      usuarios: "até 15",
      ia: "incluído, o dobro do Essencial",
      suporte: "4 horas úteis",
      sessao: true,
      assistida: "R$ 790",
    },
  },
];

/** Linhas da tabela comparativa. `chave` aponta para Plano.tabela; sem chave, o valor é igual em todos. */
export const COMPARATIVO: { grupo: string; linhas: { rotulo: string; chave?: string; todos?: Celula }[] }[] = [
  {
    grupo: "Limites",
    linhas: [
      { rotulo: "Produtos reescritos pela IA por mês", chave: "produtosIa" },
      { rotulo: "Usuários", chave: "usuarios" },
      { rotulo: "Assistente e automações de IA (limite diário de uso)", chave: "ia" },
      { rotulo: "Pedidos de venda", todos: "sem limite" },
    ],
  },
  {
    grupo: "Funcionalidades",
    linhas: [
      { rotulo: "Conteúdo de produto com IA, um texto para cada canal, com aprovação", todos: true },
      { rotulo: "Catálogo de produtos, variações e estoque por local", todos: true },
      { rotulo: "Importação de planilha e de outro sistema", todos: "grátis" },
      { rotulo: "Nuvemshop e Mercado Livre", todos: true },
      { rotulo: "Clientes e pedidos de venda", todos: true },
      { rotulo: "Entrada da nota de compra pelo XML", todos: true },
      { rotulo: "Notas de compra recebidas da Sefaz (com CNPJ e certificado A1)", todos: true },
      { rotulo: "Contas a pagar e a receber (lançamento)", todos: true },
    ],
  },
  {
    grupo: "Atendimento",
    linhas: [
      { rotulo: "Meta de primeira resposta do suporte", chave: "suporte" },
      { rotulo: "Incidente crítico (sistema fora do ar, pedidos dos canais parados)", todos: "2 horas úteis" },
      { rotulo: "Sessão de implantação de 30 min", chave: "sessao" },
      { rotulo: "Implantação por conta própria", todos: "grátis" },
      { rotulo: "Implantação assistida (opcional)", chave: "assistida" },
    ],
  },
];

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0, maximumFractionDigits: 0 });

export const planoPorCodigo = (c: string) => PLANOS.find((p) => p.codigo === c);

/** Plano em que o teste roda e padrão dos cartões (ata de reavaliação, seção 8.1). */
export const PLANO_PADRAO: CodigoPlano = "profissional";

const lista = (t: string[]) => (t.length > 1 ? `${t.slice(0, -1).join(", ")} e ${t[t.length - 1]}` : t[0]);

/** "Essencial e Profissional" — para textos que listam os planos. */
export const nomesDosPlanos = () => lista(PLANOS.map((p) => p.nome));

/** Texto dos usuários por plano, ex.: "até 5 no Essencial e até 15 no Profissional". */
export const usuariosPorPlano = () => lista(PLANOS.map((p) => `${p.tabela.usuarios} no ${p.nome}`));

/** Implantação assistida, ex.: "R$ 490 no Essencial e R$ 790 no Profissional". */
export const assistidaPorPlano = () => lista(PLANOS.map((p) => `${p.tabela.assistida} no ${p.nome}`));

/** Franquia de IA, ex.: "150 produtos por mês no Essencial e 400 no Profissional". */
export const produtosIaPorPlano = () =>
  lista(PLANOS.map((p, i) => (i === 0 ? `${fmt(p.produtosIa)} produtos por mês no ${p.nome}` : `${fmt(p.produtosIa)} no ${p.nome}`)));
