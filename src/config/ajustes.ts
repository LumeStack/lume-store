import "server-only";
import { REGRAS_PADRAO, type Regras } from "@/lib/frete";

/**
 * Ajustes de comportamento da loja de treino.
 *
 * Cada ajuste tem um id curto e começa ligado. Para desligar sem mexer no código,
 * use a variável de ambiente AJUSTES_DESLIGADOS com os ids separados por vírgula
 * (ex.: "a04,a07") ou "todos". Depois, faça um novo deploy.
 */
export const AJUSTES = {
  a01: true,
  a02: true,
  a03: true,
  a04: true,
  a05: true,
  a06: true,
  a07: true,
  a08: true,
  a09: true,
} as const satisfies Record<string, boolean>;

export type IdAjuste = keyof typeof AJUSTES;

function desligados(): Set<string> {
  const valor = (process.env.AJUSTES_DESLIGADOS ?? "").trim().toLowerCase();
  if (valor === "todos") return new Set(Object.keys(AJUSTES));
  return new Set(valor.split(",").map((v) => v.trim()).filter(Boolean));
}

export function ajusteAtivo(id: IdAjuste): boolean {
  return AJUSTES[id] && !desligados().has(id);
}

export function regrasCep(): Regras {
  return ajusteAtivo("a07") ? { menorCep: 0 } : REGRAS_PADRAO;
}

/** Opções que as telas recebem do servidor. */
export type OpcoesTela = {
  estimarFrete: boolean;
  quantidadeMinima: number | null;
  limitarAoEstoque: boolean;
  totalComDesconto: boolean;
  guardarCarrinhoNoNavegador: boolean;
  limiteBusca: number | null;
};

export function opcoesTela(): OpcoesTela {
  return {
    estimarFrete: ajusteAtivo("a01"),
    quantidadeMinima: ajusteAtivo("a02") ? null : 1,
    limitarAoEstoque: !ajusteAtivo("a03"),
    totalComDesconto: !ajusteAtivo("a05"),
    guardarCarrinhoNoNavegador: ajusteAtivo("a08"),
    limiteBusca: ajusteAtivo("a09") ? null : 100,
  };
}
