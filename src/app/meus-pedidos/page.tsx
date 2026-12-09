import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DetalhePedido, formatarData } from "@/components/detalhe-pedido";
import { formatarReais } from "@/lib/dinheiro";
import { listarPedidos } from "@/server/pedidos";
import { usuarioLogado } from "@/server/sessao";

export const metadata: Metadata = { title: "Meus pedidos" };

export default async function MeusPedidos() {
  const usuario = await usuarioLogado();
  if (!usuario) redirect("/entrar?voltar=/meus-pedidos");
  const pedidos = await listarPedidos(usuario.id);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-1 text-2xl font-bold">Meus pedidos</h1>
      <p className="mb-5 text-sm text-suave">Os pedidos ficam guardados até a limpeza semanal da loja de treino, toda segunda-feira.</p>
      {pedidos.length === 0 ? (
        <div className="cartao p-8 text-center">
          <p className="text-suave">Você ainda não fez nenhum pedido.</p>
          <Link href="/" className="botao mt-4">
            Ver produtos
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {pedidos.map((pedido) => (
            <li key={pedido.numero}>
              <details className="cartao group p-4" data-testid="pedido">
                <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2">
                  <span>
                    <span className="font-semibold">{pedido.numero}</span>
                    <span className="ml-2 text-sm text-suave">{formatarData(pedido.criadoEm)}</span>
                  </span>
                  <span className="font-semibold">{formatarReais(pedido.totalCentavos)}</span>
                </summary>
                <div className="mt-4 border-t border-linha pt-4">
                  <DetalhePedido pedido={pedido} />
                </div>
              </details>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
