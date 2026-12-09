export type CotacaoFrete = {
  cep: string;
  valor: number;
  prazoDiasUteis: number;
  transportadora: string;
};

type Faixa = { baseCentavos: number; prazo: number; transportadora: string };

/** Uma faixa por primeiro dígito do CEP. Não é realista, é previsível. */
const FAIXAS: Record<string, Faixa> = {
  "0": { baseCentavos: 1590, prazo: 3, transportadora: "Lume Envios" },
  "1": { baseCentavos: 1790, prazo: 3, transportadora: "Lume Envios" },
  "2": { baseCentavos: 1990, prazo: 4, transportadora: "Lume Envios" },
  "3": { baseCentavos: 2190, prazo: 5, transportadora: "Lume Envios" },
  "4": { baseCentavos: 2790, prazo: 7, transportadora: "Lume Expresso" },
  "5": { baseCentavos: 2990, prazo: 8, transportadora: "Lume Expresso" },
  "6": { baseCentavos: 3490, prazo: 10, transportadora: "Lume Expresso" },
  "7": { baseCentavos: 2490, prazo: 6, transportadora: "Lume Expresso" },
  "8": { baseCentavos: 2290, prazo: 5, transportadora: "Lume Envios" },
  "9": { baseCentavos: 2490, prazo: 6, transportadora: "Lume Envios" },
};

/** A cada 500 g acima dos primeiros 500 g, soma R$ 2,00. */
const ADICIONAL_POR_FAIXA_DE_PESO = 200;
export const PESO_MAXIMO_GRAMAS = 30000;
const MENOR_CEP = 1000000;

export function limparCep(entrada: string): string {
  return entrada.trim().replace(/^(\d{5})-(\d{3})$/, "$1$2");
}

export function formatarCep(cep: string): string {
  return /^\d{8}$/.test(cep) ? `${cep.slice(0, 5)}-${cep.slice(5)}` : cep;
}

export type Regras = { menorCep: number };
export const REGRAS_PADRAO: Regras = { menorCep: MENOR_CEP };

export function cepValido(entrada: unknown, regras: Regras = REGRAS_PADRAO): entrada is string {
  if (typeof entrada !== "string") return false;
  const cep = limparCep(entrada);
  return /^\d{8}$/.test(cep) && Number(cep) >= regras.menorCep;
}

export function pesoValido(peso: unknown): peso is number {
  return typeof peso === "number" && Number.isInteger(peso) && peso > 0 && peso <= PESO_MAXIMO_GRAMAS;
}

export function calcularFreteCentavos(cepLimpo: string, pesoGramas: number) {
  const faixa = FAIXAS[cepLimpo[0]];
  const excedente = Math.max(0, Math.ceil((pesoGramas - 500) / 500));
  return {
    valorCentavos: faixa.baseCentavos + excedente * ADICIONAL_POR_FAIXA_DE_PESO,
    prazoDiasUteis: faixa.prazo,
    transportadora: faixa.transportadora,
  };
}

export function cotar(cepLimpo: string, pesoGramas: number): CotacaoFrete {
  const r = calcularFreteCentavos(cepLimpo, pesoGramas);
  return {
    cep: cepLimpo,
    valor: r.valorCentavos / 100,
    prazoDiasUteis: r.prazoDiasUteis,
    transportadora: r.transportadora,
  };
}
