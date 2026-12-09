import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImagemProduto } from "@/components/imagem-produto";
import { opcoesTela } from "@/config/ajustes";
import { buscarProdutoPorSlug, NOMES_CATEGORIA } from "@/lib/catalogo";
import { formatarReais } from "@/lib/dinheiro";
import { usuarioLogado } from "@/server/sessao";
import { AdicionarAoCarrinho } from "./adicionar-ao-carrinho";

export async function generateMetadata(props: PageProps<"/produto/[slug]">): Promise<Metadata> {
  const produto = buscarProdutoPorSlug((await props.params).slug);
  return { title: produto?.nome ?? "Produto não encontrado" };
}

export default async function PaginaProduto(props: PageProps<"/produto/[slug]">) {
  const produto = buscarProdutoPorSlug((await props.params).slug);
  if (!produto) notFound();
  const usuario = await usuarioLogado();
  const opcoes = opcoesTela();

  return (
    <div>
      <Link href="/" className="text-sm text-suave hover:text-marca-700">
        ← Voltar para a loja
      </Link>
      <div className="mt-4 grid gap-6 md:grid-cols-2 md:gap-10">
        <ImagemProduto produto={produto} prioridade />
        <div>
          <span className="text-sm uppercase tracking-wide text-suave">{NOMES_CATEGORIA[produto.categoria]}</span>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{produto.nome}</h1>
          <p className="mt-3 text-3xl font-bold" data-testid="preco-produto">
            {formatarReais(produto.precoCentavos)}
          </p>
          <p className="mt-1 text-sm text-suave" data-testid="estoque-produto">
            {produto.estoque} unidade(s) em estoque
          </p>
          <p className="mt-5 leading-relaxed text-suave">{produto.descricao}</p>
          <div className="mt-6">
            <AdicionarAoCarrinho
              produtoId={produto.id}
              minimo={opcoes.quantidadeMinima}
              maximo={opcoes.limitarAoEstoque ? produto.estoque : null}
              logado={!!usuario}
              voltar={`/produto/${produto.slug}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
