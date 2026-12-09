import "server-only";
import { NextResponse } from "next/server";
import { calcularTotais } from "@/lib/totais";
import type { Carrinho } from "./carrinho";
import { usuarioLogado } from "./sessao";
import type { Usuario } from "./usuarios";

export function responder(dados: unknown, status = 200) {
  return NextResponse.json(dados, { status, headers: { "Cache-Control": "no-store" } });
}

export function erro(mensagem: string, status: number) {
  return responder({ erro: mensagem }, status);
}

export async function lerCorpo(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const corpo: unknown = await request.json();
    return corpo && typeof corpo === "object" && !Array.isArray(corpo) ? (corpo as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

type ComUsuario = { usuario: Usuario; resposta?: undefined } | { usuario?: undefined; resposta: Response };

export async function exigirUsuario(): Promise<ComUsuario> {
  const usuario = await usuarioLogado();
  return usuario ? { usuario } : { resposta: erro("Faça login para continuar", 401) };
}

export function carrinhoComTotais(carrinho: Carrinho) {
  const totais = calcularTotais(carrinho.itens, carrinho.cupom, null);
  return {
    itens: totais.linhas.map((l) => ({
      produtoId: l.produto.id,
      nome: l.produto.nome,
      slug: l.produto.slug,
      precoCentavos: l.produto.precoCentavos,
      estoque: l.produto.estoque,
      quantidade: l.quantidade,
      totalCentavos: l.totalCentavos,
    })),
    cupom: totais.cupom ? { codigo: totais.cupom.codigo, tipo: totais.cupom.tipo, percentual: totais.cupom.percentual } : null,
    quantidadeItens: totais.quantidadeItens,
    pesoGramas: totais.pesoGramas,
    subtotalCentavos: totais.subtotalCentavos,
    descontoCentavos: totais.descontoCentavos,
  };
}

export type CarrinhoResposta = ReturnType<typeof carrinhoComTotais>;
