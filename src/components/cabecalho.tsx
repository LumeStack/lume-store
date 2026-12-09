import Link from "next/link";
import { Suspense } from "react";
import { opcoesTela } from "@/config/ajustes";
import { lerCarrinho } from "@/server/carrinho";
import { usuarioLogado } from "@/server/sessao";
import { BotaoSair } from "./botao-sair";
import { CampoBusca } from "./campo-busca";

export async function Cabecalho() {
  const opcoes = opcoesTela();
  const usuario = await usuarioLogado();
  const carrinho = usuario ? await lerCarrinho(usuario.id) : null;
  const quantidade = carrinho?.itens.reduce((soma, i) => soma + i.quantidade, 0) ?? 0;

  return (
    <header className="border-b border-linha bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3">
        <Link href="/" className="text-xl font-bold tracking-tight text-marca-700">
          Lume<span className="text-tinta"> Store</span>
        </Link>

        <nav aria-label="Conta" className="ml-auto flex items-center gap-3 text-sm sm:order-3">
          <Link href="/promocoes" className="hover:text-marca-700">
            Promoções
          </Link>
          {usuario ? (
            <>
              <span className="hidden text-suave md:inline" data-testid="saudacao">
                Olá, {usuario.nome.split(" ")[0]}
              </span>
              <Link href="/meus-pedidos" className="hover:text-marca-700">
                Meus pedidos
              </Link>
              <BotaoSair manterCopiaLocal={opcoes.guardarCarrinhoNoNavegador} />
            </>
          ) : (
            <>
              <Link href="/entrar" className="hover:text-marca-700">
                Entrar
              </Link>
              <Link href="/cadastro" className="font-medium text-marca-700 hover:underline">
                Criar conta
              </Link>
            </>
          )}
          <Link
            href="/carrinho"
            className="relative rounded-lg border border-linha px-3 py-1.5 font-medium hover:border-marca-600"
            aria-label={`Carrinho com ${quantidade} item(ns)`}
          >
            Carrinho
            <span
              data-testid="contador-carrinho"
              className="ml-1.5 inline-flex min-w-5 justify-center rounded-full bg-marca-600 px-1.5 text-xs font-semibold text-white"
            >
              {quantidade}
            </span>
          </Link>
        </nav>

        <Suspense fallback={<div className="h-10 w-full sm:order-2 sm:max-w-md sm:flex-1" />}>
          <CampoBusca limite={opcoes.limiteBusca} />
        </Suspense>
      </div>
    </header>
  );
}
