import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { lerCarrinho } from "@/server/carrinho";
import { carrinhoComTotais } from "@/server/http";
import { usuarioLogado } from "@/server/sessao";
import { CarrinhoCliente } from "./carrinho-cliente";

export const metadata: Metadata = { title: "Carrinho" };

export default async function PaginaCarrinho() {
  const usuario = await usuarioLogado();
  if (!usuario) redirect("/entrar?voltar=/carrinho");
  const carrinho = carrinhoComTotais(await lerCarrinho(usuario.id));
  return <CarrinhoCliente inicial={carrinho} />;
}
