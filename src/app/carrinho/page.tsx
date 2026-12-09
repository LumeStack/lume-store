import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { opcoesTela } from "@/config/ajustes";
import { lerCarrinho } from "@/server/carrinho";
import { carrinhoComTotais } from "@/server/http";
import { usuarioLogado } from "@/server/sessao";
import { CarrinhoCliente } from "./carrinho-cliente";
import { CarrinhoGuardado } from "./carrinho-guardado";

export const metadata: Metadata = { title: "Carrinho" };

export default async function PaginaCarrinho() {
  const opcoes = opcoesTela();
  const usuario = await usuarioLogado();
  if (!usuario) {
    if (opcoes.guardarCarrinhoNoNavegador) return <CarrinhoGuardado opcoes={opcoes} />;
    redirect("/entrar?voltar=/carrinho");
  }
  const carrinho = carrinhoComTotais(await lerCarrinho(usuario.id));
  return <CarrinhoCliente inicial={carrinho} opcoes={opcoes} />;
}
