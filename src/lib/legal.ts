// As páginas legais foram publicadas como HTML estático (Termos e Privacidade v1.0).
// Para não alterar nenhuma vírgula, o conteúdo de <main> do arquivo original é usado tal como está.
export function conteudoPrincipal(html: string): string {
  const inicio = html.indexOf("<main>");
  const fim = html.indexOf("</main>");
  if (inicio < 0 || fim < 0) throw new Error("Documento legal sem <main>");
  return html.slice(inicio + "<main>".length, fim);
}
