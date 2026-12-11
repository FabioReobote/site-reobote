// Recortes das telas reais (empresa de demonstração), gerados a partir de diretoria/site-insumos/telas
// em 3 larguras. Regra (ata da reunião do site, A3 seção 4): nenhum recorte mostra o menu lateral,
// caixa de loja, nota fiscal de venda ou valor em moeda estrangeira.
export type Recorte = { arquivo: string; larguras: number[]; w: number; h: number; alt: string };

export const RECORTES = {
  "ia-aprovar": { arquivo: "ia-aprovar", larguras: [640, 1080, 1521], w: 1521, h: 1324, alt: "Gaveta de aprovação do texto escrito para a loja: descrição com tópicos, título e descrição para o Google e os botões Gerar de novo com IA e Salvar e aprovar" },
  variacoes: { arquivo: "variacoes", larguras: [640, 1080, 1600], w: 2332, h: 1261, alt: "Produto Vestido Midi Linho com seis variações de cor e tamanho, cada uma com SKU, código de barras e custo médio" },
  "pedidos-ml": { arquivo: "pedidos-ml", larguras: [640, 1080, 1600], w: 2332, h: 1261, alt: "Pedidos do Mercado Livre importados para o sistema, com número, data, cliente, situação e total" },
  notas: { arquivo: "notas", larguras: [640, 1080, 1600], w: 2332, h: 714, alt: "Notas de compra recebidas, com emitente, valor e situação pendente para aceitar" },
  "ia-sugestao": { arquivo: "ia-sugestao", larguras: [640, 1080, 1521], w: 1521, h: 619, alt: "Sugestão da IA para comprar dois itens antes de acabar o estoque, com os botões Aprovar e Recusar" },
} satisfies Record<string, Recorte>;
export type NomeRecorte = keyof typeof RECORTES;
