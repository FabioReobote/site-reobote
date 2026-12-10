// Perguntas sobre o teste grátis, usadas na home e em /ajuda.
import {
  CADASTRO_ABERTO, TESTE_DIAS, TESTE_NOTAS_REAIS, TESTE_NOTAS_HOMOLOGACAO,
  CONDICAO_LANCAMENTO_VIGENTE, CONDICAO_LANCAMENTO_ATE_TEXTO,
} from "../config";
import { assistidaPorPlano } from "./planos";

const h = TESTE_NOTAS_HOMOLOGACAO;
export type Pergunta = { p: string; r: string };

export const faqDuracao: Pergunta = {
  p: "Quanto tempo dura o teste?",
  r: `${TESTE_DIAS} dias, em qualquer plano. Não pedimos cartão de crédito e o teste não vira cobrança sozinho.`,
};
export const faqNoTeste: Pergunta = {
  p: "O que posso fazer no teste?",
  r: `Usar os recursos do plano que você escolheu, com os mesmos usuários. Você pode emitir até ${TESTE_NOTAS_REAIS} notas fiscais de verdade e até ${h} notas de teste na Sefaz (sem valor fiscal). O assistente de IA está incluído, com limite diário.`,
};
export const faqMaisNotas: Pergunta = {
  p: "E se eu precisar de mais notas antes de acabar o teste?",
  r: "Assine durante o teste. Os limites do plano passam a valer na hora e os dias grátis que faltam continuam: você só começa a pagar quando o teste terminaria.",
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
  r: `Você mesmo configura, com os modelos de planilha e as instruções de cada tela. Se preferir ajuda, existe a implantação assistida paga (${assistidaPorPlano()}), com 4 horários por mês. No plano Completo${CONDICAO_LANCAMENTO_VIGENTE ? " e na condição de lançamento" : ""}, há uma sessão de implantação de 30 minutos, grátis.`,
};

export const faqTeste: Pergunta[] = [faqDuracao, faqNoTeste, faqMaisNotas, faqFimTeste, faqQuando, ...(faqCondicao ? [faqCondicao] : []), faqImplantacao];
