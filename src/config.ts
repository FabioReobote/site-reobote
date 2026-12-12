// Configuração central do site do Reobote Nexo.
//
// Lançamento: enquanto CADASTRO_ABERTO = false, o botão principal é "Falar com a gente no WhatsApp"
// (mensagem pronta) e o e-mail é a alternativa. Quando o cadastro abrir (convite 05/01, público 12/01),
// troque para true: o botão passa a "Começar teste grátis" e leva ao cadastro no app, com
// ?origem=, ?plano= (só nos cartões de plano) e os utm_* da visita. O WhatsApp fica como apoio.
export const CADASTRO_ABERTO = false;

// Oferta do botão até a abertura (ata da reunião do site de 11/12/2026, A1): "Quero ver a IA escrever um
// produto meu": a pessoa manda 1 produto pelo WhatsApp e recebe o texto em até 1 dia útil. Só vale true
// com o "sim" do dono da empresa (aceito e depois retirado em 11/12/2026: o dono da empresa não quer atender um a um; o caminho é o cadastro sozinho). Com false, o botão é "Falar com a gente no WhatsApp".
export const OFERTA_DEMO = false;

// O que o site pode vender (ata de reavaliação de 10/12/2026, seções 5 e 8). O site só vende o que
// já roda com dado real. Cada flag vira true no build seguinte ao critério da seção 5 da ata.
// NF-e, NFC-e e PDV: conta Focus ativa + 20 notas em homologação sem erro + 1 nota real autorizada
// (PDV: + NFC-e validada e 1 caixa aberto e fechado com venda real). Com false, as páginas fiscais
// não são geradas, /funcionalidades/nota-fiscal e /pdv redirecionam (302) para /o-que-vem-ai e a
// checagem do build barra esses termos fora das páginas permitidas (scripts/checar-palavras.mjs).
export const FISCAL_NO_AR = false;
// Shopify: trava por empresa no ar + 1 loja real conectada em produção com pedido e estoque.
export const SHOPIFY_NO_AR = true;
// Aprovar o texto da IA já envia aos canais (#62 em produção, com registro e "restaurar").
export const ENRIQUECIMENTO_ENVIA = false;
// Plano Serviços e NFS-e de São Paulo: depois da 1ª NFS-e real autorizada da Reobote.
export const SERVICOS_NO_AR = false;

// Indexação: false = todas as páginas saem com <meta name="robots" content="noindex">.
// Trocar para true só na abertura.
export const INDEXAR = false;
// Convidados de 16 a 18/12 (ATA_2026-12-12_LANCAR_HOJE, condição 9; parecer do CPO). Enquanto a A7 trava Mercado Livre,
// Shopify e Nuvemshop em produção, o site marca esses canais como "em liberação" e não fala da conexão como pronta.
export const CANAIS_LIBERADOS = false;
// Contador da IA por produto (PR #89 do sistema). Sem ele, o sistema conta textos (um por canal) e o site diz "textos de produto".
export const IA_CONTA_POR_PRODUTO = true; // PR #89 em produção (1d7f204), 12/12
export const UNIDADE_IA = IA_CONTA_POR_PRODUTO ? "produtos" : "textos de produto";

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
// Canal de pessoa do site: só e-mail (ata do autoatendimento de 11/12/2026, decisão 2). Trocar para
// "suporte@reobotenexo.com.br" quando essa caixa existir e chegar ao dono da empresa (hoje o domínio não recebe e-mail).
export const EMAIL_SUPORTE = EMAIL;

// Marca: empresa "Reobote", produto "Reobote Nexo". Nunca escrever o nome do produto pela metade.
export const EMPRESA_NOME = "Reobote";
export const PRODUTO = "Reobote Nexo";
export const DESCRITOR = "Sistema de gestão com IA para quem vende na internet";
export const ASSINATURA = "Gestão que pensa junto.";

// Teste grátis. Cópia guardada do valor da API (`teste_dias`):
// nenhum número de dias fica escrito à mão nas páginas.
export const TESTE_DIAS = 30;
// Produtos que a IA reescreve durante o teste (ata de reavaliação, seção 3).
export const TESTE_ENRIQUECIMENTOS = 50;
// Só voltam às páginas quando FISCAL_NO_AR = true (regra das notas do teste).
export const TESTE_NOTAS_REAIS = 30;
export const TESTE_NOTAS_HOMOLOGACAO = 200;

// Texto da abertura, sempre como previsão.
export const AVISO_ABERTURA = `Teste grátis de ${TESTE_DIAS} dias, sem cartão — previsão de abertura: janeiro de 2027.`;

// Condição de lançamento: selo, linha da home e FAQ somem no primeiro build depois desta data.
export const CONDICAO_LANCAMENTO_ATE = "2027-03-31";
export const CONDICAO_LANCAMENTO_ATE_TEXTO = "31 de março de 2027";
export const CONDICAO_LANCAMENTO_VIGENTE =
  Date.now() <= new Date(`${CONDICAO_LANCAMENTO_ATE}T23:59:59-03:00`).getTime();

// Cookies (Política de Cookies v1.2). Hoje o site só usa o necessário, e a Política diz que,
// por isso, não há aviso de consentimento. O aviso, o painel e o link "Preferências de cookies"
// só aparecem quando esta lista tiver alguma categoria opcional. Antes de incluir uma, o Jurídico
// atualiza a Política (seção 3) e a versão abaixo muda junto.
export type CategoriaCookie = "medicao" | "publicidade";
export const COOKIES_OPCIONAIS: CategoriaCookie[] = [];
export const COOKIES_POLITICA_VERSAO = "1.2.1";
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
