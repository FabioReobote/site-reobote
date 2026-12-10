// Textos legais v1.1 (Jurídico, 10/12/2026), em src/legal/*.md, publicados sem alterar o texto.
// O Markdown vira HTML no build (títulos, listas, tabelas, negrito). Aqui só se acrescentam
// links nas remissões entre os documentos e uma moldura de rolagem nas tabelas.

export const DOCUMENTOS = [
  { href: "/termos", rotulo: "Termos de Uso" },
  { href: "/privacidade", rotulo: "Privacidade" },
  { href: "/cookies", rotulo: "Cookies" },
  { href: "/uso-aceitavel", rotulo: "Uso aceitável" },
  { href: "/cancelamento-e-reembolso", rotulo: "Cancelamento e reembolso" },
  { href: "/aviso-de-ia", rotulo: "Aviso de IA" },
];

// Frases do texto que remetem a outro documento. \s+ cobre a quebra de linha do Markdown.
const frase = (s: string) => new RegExp(s.split(" ").join("\s+"), "g");

function remissoes(ancoraAnexo: string) {
  return [
    { re: frase("Política de Cancelamento e Reembolso"), href: "/cancelamento-e-reembolso" },
    { re: frase("Política de Uso Aceitável"), href: "/uso-aceitavel" },
    { re: frase("Política de Privacidade"), href: "/privacidade" },
    { re: frase("Política de Cookies"), href: "/cookies" },
    { re: frase("Aviso sobre Inteligência Artificial"), href: "/aviso-de-ia" },
    { re: frase("Aviso de IA"), href: "/aviso-de-ia" },
    { re: frase("Anexo I dos Termos de Uso"), href: `/termos#${ancoraAnexo}` },
    { re: /Anexo\s+I(?![\wÀ-ú])/g, href: `/termos#${ancoraAnexo}` },
    { re: frase("Termos de Uso"), href: "/termos" },
    { re: frase("página de preços"), href: "/precos" },
  ];
}

/** Acrescenta links às remissões (fora de títulos e de links já existentes) sem mudar o texto. */
export function prepararDocumento(html: string, proprio: string, ancoraAnexo: string): string {
  const regras = remissoes(ancoraAnexo).filter((r) => r.href !== proprio);
  const partes = html.split(/(<[^>]+>)/);
  let dentroDeTitulo = 0;
  let dentroDeLink = 0;
  const saida = partes.map((p) => {
    if (p.startsWith("<")) {
      if (/^<h[1-6][\s>]/i.test(p)) dentroDeTitulo++;
      else if (/^<\/h[1-6]>/i.test(p)) dentroDeTitulo--;
      else if (/^<a[\s>]/i.test(p)) dentroDeLink++;
      else if (/^<\/a>/i.test(p)) dentroDeLink--;
      return p;
    }
    if (dentroDeTitulo || dentroDeLink || !p.trim()) return p;
    // Marca os trechos já ligados para que uma regra não pegue o texto de outra.
    const ligados: string[] = [];
    let texto = p;
    for (const r of regras) {
      texto = texto.replace(r.re, (m) => {
        ligados.push(`<a href="${r.href}">${m}</a>`);
        return `\u0000${ligados.length - 1}\u0000`;
      });
    }
    return texto.replace(/\u0000(\d+)\u0000/g, (_, i) => ligados[Number(i)]);
  });
  return saida
    .join("")
    .replace(/<table>/g, '<div class="tabela"><table>')
    .replace(/<\/table>/g, "</table></div>");
}
