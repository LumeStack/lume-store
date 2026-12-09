import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { opcoesTela } from "@/config/ajustes";
import { lerCarrinho } from "@/server/carrinho";
import { carrinhoComTotais } from "@/server/http";
import { usuarioLogado } from "@/server/sessao";
import { CheckoutCliente } from "./checkout-cliente";

export const metadata: Metadata = { title: "Finalizar compra" };

export default async function PaginaCheckout() {
  const usuario = await usuarioLogado();
  if (!usuario) redirect("/entrar?voltar=/checkout");
  const carrinho = carrinhoComTotais(await lerCarrinho(usuario.id));
  if (carrinho.itens.length === 0) redirect("/carrinho");
  return <CheckoutCliente carrinho={carrinho} opcoes={opcoesTela()} />;
}
