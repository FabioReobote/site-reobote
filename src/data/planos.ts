// Planos, preços e limites conforme a ATA de 07/12/2026 (seções 2.1, 2.2 e 2.3).
// O código interno do plano (hub/loja/completo) é o que vai no ?plano= do cadastro.

export type Plano = {
  codigo: "hub" | "loja" | "completo";
  nome: string;
  preco: number; // R$ por mês
  precoFundador: number; // 30% de desconto por 12 meses
  paraQuem: string;
  destaque?: boolean;
  usuarios: number;
  notasMes: number;
  itens: string[];
  naoInclui?: string[];
};

export const PLANOS: Plano[] = [
  {
    codigo: "hub",
    nome: "Conecta",
    preco: 119,
    precoFundador: 83,
    paraQuem: "Para quem já usa Bling ou Tiny e quer vender no Mercado Livre e na Nuvemshop com a IA de olho.",
    usuarios: 3,
    notasMes: 0,
    itens: [
      "Conexão com Bling e Tiny (produtos, preços e estoque)",
      "Mercado Livre e Nuvemshop: publicar, sincronizar preço e estoque, receber pedidos",
      "Catálogo de produtos e estoque",
      "Assistente e automações de IA incluídos, com limite diário de uso",
      "Até 3 usuários",
    ],
    naoInclui: ["Não emite nota fiscal (continue emitindo pelo seu sistema atual)"],
  },
  {
    codigo: "loja",
    nome: "Loja",
    preco: 179,
    precoFundador: 125,
    paraQuem: "Para a loja do Simples Nacional que quer tudo num lugar: balcão, nota fiscal e internet.",
    destaque: true,
    usuarios: 10,
    notasMes: 500,
    itens: [
      "Tudo do Conecta",
      "Entrada de nota de compra pelo XML",
      "Clientes e pedidos de venda",
      "NF-e e NFC-e somente para empresas do Simples Nacional (até 500 notas por mês)",
      "Frente de caixa (PDV) no navegador, com NFC-e",
      "Até 10 usuários",
    ],
  },
  {
    codigo: "completo",
    nome: "Completo",
    preco: 399,
    precoFundador: 279,
    paraQuem: "Para quem tem mais gente, mais notas ou mais de uma empresa.",
    usuarios: 30,
    notasMes: 1500,
    itens: [
      "Tudo do Loja",
      "Várias empresas na mesma conta",
      "Até 1.500 notas por mês (NF-e e NFC-e, somente Simples Nacional)",
      "Limite diário de IA em dobro, comparado ao Loja",
      "Primeira resposta do suporte em até 4 horas úteis (meta)",
      "Sessão de boas-vindas de 30 minutos, grátis",
      "Até 30 usuários",
    ],
  },
];

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0, maximumFractionDigits: 0 });

export const planoPorCodigo = (c: string) => PLANOS.find((p) => p.codigo === c);
