export type Cupom = {
  codigo: string;
  tipo: "percentual" | "frete";
  percentual: number;
  validoAte: string;
};

/** Cupons fixos da loja. `validoAte` é o último dia de uso (horário de Brasília). */
export const CUPONS: readonly Cupom[] = [
  { codigo: "BEMVINDO10", tipo: "percentual", percentual: 10, validoAte: "2099-12-31" },
  { codigo: "FRETEGRATIS", tipo: "frete", percentual: 0, validoAte: "2099-12-31" },
  { codigo: "BLACK2023", tipo: "percentual", percentual: 20, validoAte: "2023-11-30" },
];

export type ResultadoCupom = { ok: true; cupom: Cupom } | { ok: false; erro: string };

function hojeEmBrasilia(agora: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(agora);
}

export function encontrarCupom(codigo: string): Cupom | undefined {
  const alvo = codigo.trim().toUpperCase();
  return CUPONS.find((c) => c.codigo === alvo);
}

export function cupomVencido(cupom: Cupom, agora = new Date()): boolean {
  return hojeEmBrasilia(agora) > cupom.validoAte;
}

export function validarCupom(
  codigo: string,
  agora = new Date(),
  { conferirValidade = true }: { conferirValidade?: boolean } = {},
): ResultadoCupom {
  if (!codigo.trim()) return { ok: false, erro: "Digite um cupom" };
  const cupom = encontrarCupom(codigo);
  if (!cupom) return { ok: false, erro: "Cupom inválido" };
  if (conferirValidade && cupomVencido(cupom, agora)) return { ok: false, erro: "Cupom expirado" };
  return { ok: true, cupom };
}

export function descricaoCupom(cupom: Cupom): string {
  return cupom.tipo === "frete" ? "Frete grátis" : `${cupom.percentual}% de desconto`;
}
