import type { CarrinhoResposta } from "@/server/http";

/** Cópia do carrinho guardada na aba do navegador, para a tela abrir mais rápido. */
const CHAVE = "lume-carrinho";

export function guardarCarrinho(carrinho: CarrinhoResposta) {
  try {
    sessionStorage.setItem(CHAVE, JSON.stringify(carrinho));
  } catch {}
}

export function carrinhoGuardado(): CarrinhoResposta | null {
  try {
    const texto = sessionStorage.getItem(CHAVE);
    return texto ? (JSON.parse(texto) as CarrinhoResposta) : null;
  } catch {
    return null;
  }
}

export function esquecerCarrinho() {
  try {
    sessionStorage.removeItem(CHAVE);
  } catch {}
}
