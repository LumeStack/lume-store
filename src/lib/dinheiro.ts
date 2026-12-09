const formatador = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Valores circulam em centavos (inteiros) para evitar erro de arredondamento. */
export function formatarReais(centavos: number): string {
  return formatador.format(centavos / 100).replace(/ /g, " ");
}

export function centavosParaReais(centavos: number): number {
  return Math.round(centavos) / 100;
}
