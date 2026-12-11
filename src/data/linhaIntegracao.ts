// Linha de credibilidade da consultoria de integração para a home e /sobre (decisoes/cmo-cases-nexus.md, seção 6).
// Sem a marca da loja virtual (regra SHOPIFY_NO_AR), sem citação e sem nome de cliente: só aponta para /consultoria#casos.
import { INTEGRACAO_MILLENNIUM_DESDE } from "../config";
import { CASOS_INTEGRACAO } from "./casosIntegracao";

export function linhaIntegracao(): { texto: string; href: string; rotulo: string } | null {
  if (CASOS_INTEGRACAO.length > 0) {
    return {
      texto: "Além do Reobote Nexo, a Reobote integra o ERP Millennium com lojas virtuais de marcas de moda, num projeto à parte.",
      href: "/consultoria#casos",
      rotulo: "Ver projetos em operação",
    };
  }
  if (INTEGRACAO_MILLENNIUM_DESDE) {
    return {
      texto: `Além do Reobote Nexo, a Reobote integra o ERP Millennium com lojas virtuais desde ${INTEGRACAO_MILLENNIUM_DESDE}, num projeto à parte.`,
      href: "/consultoria",
      rotulo: "Conhecer a consultoria",
    };
  }
  return null;
}

export const TEM_CASOS_INTEGRACAO = CASOS_INTEGRACAO.length > 0;
