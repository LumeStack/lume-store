import { chamarApi } from "./api-cliente";
import type { CotacaoFrete } from "./frete";

export type Cotacao = { valorCentavos: number; prazoDiasUteis: number; transportadora: string; cep: string };

export type ResultadoCotacao = { ok: true; cotacao: Cotacao } | { ok: false; erro: string };

const CHAVE_CEP = "lume-cep";

export async function pedirCotacao(cepDigitado: string, pesoGramas: number): Promise<ResultadoCotacao> {
  const cep = cepDigitado.trim().replace("-", "");
  const resposta = await chamarApi<CotacaoFrete>("/api/frete", "POST", { cep, pesoGramas });
  if (!resposta.ok) return { ok: false, erro: resposta.erro };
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
