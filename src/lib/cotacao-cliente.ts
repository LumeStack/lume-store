import { chamarApi } from "./api-cliente";
import type { CotacaoFrete } from "./frete";

export type Cotacao = { valorCentavos: number; prazoDiasUteis: number; transportadora: string; cep: string };

export type ResultadoCotacao = { ok: true; cotacao: Cotacao } | { ok: false; erro: string };

const CHAVE_CEP = "lume-cep";

/** Valor de referência usado quando a cotação não sai e a tela pode mostrar uma estimativa. */
const ESTIMATIVA: Omit<Cotacao, "cep"> = { valorCentavos: 3500, prazoDiasUteis: 8, transportadora: "Lume Envios" };

export async function pedirCotacao(cepDigitado: string, pesoGramas: number, estimar = false): Promise<ResultadoCotacao> {
  const cep = cepDigitado.trim().replace("-", "");
  const resposta = await chamarApi<CotacaoFrete>("/api/frete", "POST", { cep, pesoGramas });
  if (!resposta.ok) {
    if (estimar && resposta.status === 400 && /[a-z]/i.test(cep)) return { ok: true, cotacao: { ...ESTIMATIVA, cep } };
    return { ok: false, erro: resposta.erro };
  }
  const { valor, prazoDiasUteis, transportadora } = resposta.dados;
  return { ok: true, cotacao: { valorCentavos: Math.round(valor * 100), prazoDiasUteis, transportadora, cep: resposta.dados.cep } };
}

export function lembrarCep(cep: string) {
  try {
    sessionStorage.setItem(CHAVE_CEP, cep);
  } catch {}
}

export function cepLembrado(): string {
  try {
    return sessionStorage.getItem(CHAVE_CEP) ?? "";
  } catch {
    return "";
  }
}
