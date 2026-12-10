// Configuração central do site do Reobote Nexo.
//
// Lançamento: enquanto CADASTRO_ABERTO = false, o botão principal é "Falar com a gente no WhatsApp"
// (mensagem pronta) e o e-mail é a alternativa. Quando a produção abrir, troque para true:
// os botões passam a "Testar grátis por 30 dias" e levam ao cadastro, repassando utm_*.
export const CADASTRO_ABERTO = false;

// Indexação: false = todas as páginas saem com <meta name="robots" content="noindex">.
// Trocar para true só na abertura.
export const INDEXAR = false;

// Domínios: site em reobotenexo.com.br, sistema em app.reobotenexo.com.br.
export const SITE_URL = "https://reobotenexo.com.br";
export const URL_APP = "https://app.reobotenexo.com.br";
export const URL_CADASTRO = `${URL_APP}/cadastro`;

// Contato (mantidos até os e-mails do domínio novo existirem).
export const WHATSAPP = "5511941166964";
export const WHATSAPP_EXIBICAO = "(11) 94116-6964";
export const EMAIL = "comercial@reobote.dev.br";
// Canal de privacidade (LGPD). Trocar por privacidade@ quando o endereço existir.
export const EMAIL_PRIVACIDADE = EMAIL;

// Marca: empresa "Reobote", produto "Reobote Nexo". Nunca escrever o nome do produto pela metade.
export const EMPRESA_NOME = "Reobote";
export const PRODUTO = "Reobote Nexo";
export const DESCRITOR = "Sistema de gestão com IA para lojas";
export const ASSINATURA = "Gestão que pensa junto.";

// Teste grátis. Cópia guardada do valor da API (`teste_dias`):
// nenhum número de dias fica escrito à mão nas páginas.
export const TESTE_DIAS = 30;
export const TESTE_NOTAS_REAIS = 30;
export const TESTE_NOTAS_HOMOLOGACAO = 200;

// Texto da abertura, sempre como previsão.
export const AVISO_ABERTURA = `Teste grátis de ${TESTE_DIAS} dias, sem cartão — previsão de abertura: janeiro de 2027.`;

// Condição de lançamento: selo, linha da home e FAQ somem no primeiro build depois desta data.
export const CONDICAO_LANCAMENTO_ATE = "2027-03-31";
export const CONDICAO_LANCAMENTO_ATE_TEXTO = "31 de março de 2027";
export const CONDICAO_LANCAMENTO_VIGENTE =
  Date.now() <= new Date(`${CONDICAO_LANCAMENTO_ATE}T23:59:59-03:00`).getTime();

// Cookies (Política de Cookies v1.1). Hoje o site só usa o necessário, e a Política diz que,
// por isso, não há aviso de consentimento. O aviso, o painel e o link "Preferências de cookies"
// só aparecem quando esta lista tiver alguma categoria opcional. Antes de incluir uma, o Jurídico
// atualiza a Política (seção 3) e a versão abaixo muda junto.
export type CategoriaCookie = "medicao" | "publicidade";
export const COOKIES_OPCIONAIS: CategoriaCookie[] = [];
export const COOKIES_POLITICA_VERSAO = "1.1";
// A escolha vale por no máximo 12 meses; depois o aviso aparece de novo.
export const COOKIES_VALIDADE_MESES = 12;

export const EMPRESA = {
  razaoSocial: "REOBOTE SISTEMAS E INTEGRACAO LTDA",
  nomeLegivel: "Reobote Sistemas e Integração Ltda",
  cnpj: "58.312.210/0001-03",
  endereco: "Av. Marcondes de Brito, 1250, sala 2, Chácara Seis de Outubro, São Paulo/SP, CEP 03509-000",
  rua: "Av. Marcondes de Brito, 1250, sala 2",
  bairro: "Chácara Seis de Outubro",
  cidade: "São Paulo",
  uf: "SP",
  cep: "03509-000",
  horario: "Segunda a sexta, das 9h às 18h (horário de Brasília), exceto feriados nacionais",
};
