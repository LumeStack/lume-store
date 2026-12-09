import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { DetalhePedido } from "@/components/detalhe-pedido";
import { buscarPedido } from "@/server/pedidos";
import { usuarioLogado } from "@/server/sessao";

export const metadata: Metadata = { title: "Pedido confirmado" };

export default async function PedidoConfirmado(props: PageProps<"/pedido-confirmado/[numero]">) {
  const { numero } = await props.params;
  const usuario = await usuarioLogado();
  if (!usuario) redirect(`/entrar?voltar=/pedido-confirmado/${numero}`);
  const pedido = await buscarPedido(usuario.id, numero);
  if (!pedido) notFound();

  return (
    <div className="mx-auto max-w-2xl">
      <div className="cartao p-5 sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-wide text-marca-700">Pedido confirmado</p>
        <h1 className="mt-1 text-2xl font-bold">
          Pedido <span data-testid="numero-pedido">{pedido.numero}</span>
        </h1>
        <p className="mt-1 text-suave">Obrigado! Como esta é uma loja de treino, nada será entregue de verdade.</p>
        <div className="mt-6">
          <DetalhePedido pedido={pedido} />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Link href="/meus-pedidos" className="botao-secundario flex-1">
          Ver meus pedidos
        </Link>
        <Link href="/" className="botao flex-1">
          Continuar comprando
        </Link>
      </div>
    </div>
  );
}
