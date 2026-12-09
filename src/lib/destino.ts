/** Só aceita caminhos internos da loja, para o "voltar" não levar a outro site. */
export function destinoSeguro(valor: unknown, padrao = "/"): string {
  return typeof valor === "string" && valor.startsWith("/") && !valor.startsWith("//") ? valor : padrao;
}
