// Perguntas sobre o teste grátis, usadas na home e em /ajuda.
// Nota fiscal de venda e caixa de loja física ficam fora daqui enquanto FISCAL_NO_AR = false.
import {
  SHOPIFY_NO_AR, CADASTRO_ABERTO, TESTE_DIAS, TESTE_ENRIQUECIMENTOS,
  CONDICAO_LANCAMENTO_VIGENTE, CONDICAO_LANCAMENTO_ATE_TEXTO,
} from "../config";
import { assistidaPorPlano, produtosIaPorPlano } from "./planos";

export type Pergunta = { p: string; r: string };

export const faqCnpj: Pergunta = {
  p: "Preciso de CNPJ para testar?",
  r: `Não para criar a conta e testar a IA: você entra com nome, e-mail e senha. Para conectar ${SHOPIFY_NO_AR ? "Nuvemshop, Shopify ou Mercado Livre" : "Nuvemshop ou Mercado Livre"} e enviar os textos aos canais, informe o CNPJ da empresa em “Meu plano”. O CNPJ também é pedido para assinar.`,
};
export const faqFranquia: Pergunta = {
  p: "Quantos produtos a IA reescreve?",
  r: `Até ${produtosIaPorPlano()}. No teste, até ${TESTE_ENRIQUECIMENTOS} produtos. O sistema mostra quanto você já usou em “Meu plano”.`,
};
export const faqIaFonte: Pergunta = {
  p: "De onde a IA tira as informações? E se errar?",
  r: 'Ela pesquisa o produto na internet e usa o seu cadastro. A IA pode errar: todo texto passa pela sua revisão antes de ir para a loja. Veja o <a href="/aviso-de-ia">Aviso de IA</a>.',
};
export const faqNota: Pergunta = {
  p: "Emite nota fiscal?",
  r: 'Ainda não. A emissão de nota fiscal de venda está em validação e entra quando a primeira nota real for autorizada; avisamos por e-mail. Se você já emite nota em outro sistema, continue emitindo lá. Hoje o sistema recebe as notas de compra emitidas para o seu CNPJ. <a href="/o-que-vem-ai">Ver o que vem aí</a>.',
};

export const faqDuracao: Pergunta = {
  p: "Quanto tempo dura o teste?",
  r: `${TESTE_DIAS} dias, contados da confirmação do e-mail. Não pedimos cartão de crédito, o CNPJ só entra quando você conectar a loja, e o teste não vira cobrança sozinho.`,
};
export const faqNoTeste: Pergunta = {
  p: "O que posso fazer no teste?",
  r: `Você usa o plano Profissional: a IA reescreve até ${TESTE_ENRIQUECIMENTOS} produtos, com até 5 usuários e o assistente de IA com limite diário. Para conectar sua loja e assinar, informe o CNPJ. Você escolhe o plano só na hora de assinar.`,
};
export const faqMaisProdutos: Pergunta = {
  p: "E se eu usar todos os produtos da IA antes de acabar o teste?",
  r: "Assine durante o teste. Os limites do plano passam a valer na hora e os dias grátis que faltam continuam: a primeira cobrança é no dia seguinte ao fim do teste.",
};
export const faqFimTeste: Pergunta = {
  p: "O que acontece quando o teste acaba?",
  r: "Se você não assinar, a conta fica só para consulta por 90 dias. Nada é apagado no fim do teste, e você pode assinar depois para voltar a usar. Antes de qualquer exclusão, avisamos por e-mail com pelo menos 15 dias de antecedência.",
};
export const faqQuando: Pergunta = {
  p: "Quando posso começar?",
  r: CADASTRO_ABERTO
    ? "Agora: crie sua conta e comece o teste."
    : "A previsão é que o teste grátis comece em janeiro de 2027. Até lá, fale com a gente pelo WhatsApp ou por e-mail.",
};
export const faqCondicao: Pergunta | null = CONDICAO_LANCAMENTO_VIGENTE
  ? {
      p: "O que é a condição de lançamento?",
      r: `Quem criar a conta de teste até ${CONDICAO_LANCAMENTO_ATE_TEXTO} e assinar ganha uma sessão de implantação de 30 minutos com quem faz o sistema e preço sem reajuste por 24 meses. Não é desconto e a data não será prorrogada. <a href="/precos#condicao-de-lancamento">Ver condições</a>.`,
    }
  : null;
export const faqImplantacao: Pergunta = {
  p: "Vocês fazem a implantação?",
  r: `Você mesmo configura, com os modelos de planilha e as instruções de cada tela. Se preferir ajuda, existe a implantação assistida paga (${assistidaPorPlano()}), com 4 horários por mês. No plano Profissional${CONDICAO_LANCAMENTO_VIGENTE ? " e na condição de lançamento" : ""}, há uma sessão de implantação de 30 minutos, grátis.`,
};

export const faqTeste: Pergunta[] = [faqCnpj, faqDuracao, faqNoTeste, faqMaisProdutos, faqFimTeste, faqQuando, ...(faqCondicao ? [faqCondicao] : []), faqImplantacao];
