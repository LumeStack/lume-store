import Link from "next/link";
import { ImagemProduto } from "@/components/imagem-produto";
import { opcoesTela } from "@/config/ajustes";
import { NOMES_CATEGORIA, pesquisarProdutos } from "@/lib/catalogo";
import { formatarReais } from "@/lib/dinheiro";

export default async function Home(props: PageProps<"/">) {
  const { busca } = await props.searchParams;
  const { limiteBusca } = opcoesTela();
  const recebido = typeof busca === "string" ? busca.trim() : "";
  const termo = limiteBusca ? recebido.slice(0, limiteBusca) : recebido;
  const produtos = pesquisarProdutos(termo);

  return (
    <div>
      {termo ? (
        <div className="mb-6">
          <h1 className={`text-2xl font-bold ${limiteBusca ? "break-words" : "whitespace-nowrap"}`}>
            Resultados para “{termo}”
          </h1>
          <p className="mt-1 text-suave">
            {produtos.length} produto(s) encontrado(s).{" "}
            <Link href="/" className="text-marca-700 underline">
              Ver todos
            </Link>
          </p>
        </div>
      ) : (
        <div className="mb-6">
          <h1 className="text-2xl font-bold sm:text-3xl">Novidades da semana</h1>
          <p className="mt-1 text-suave">Roupas, acessórios e itens para casa.</p>
        </div>
      )}

      {produtos.length === 0 ? (
        <p className="cartao p-6 text-center text-suave">Nenhum produto encontrado. Tente outra palavra.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4" aria-label="Produtos">
          {produtos.map((produto, i) => (
            <li key={produto.id}>
              <Link
                href={`/produto/${produto.slug}`}
                className="cartao flex h-full flex-col p-3 transition hover:border-marca-600 hover:shadow-sm"
                data-testid="cartao-produto"
              >
                <ImagemProduto produto={produto} prioridade={i < 4} />
                <span className="mt-3 text-xs uppercase tracking-wide text-suave">{NOMES_CATEGORIA[produto.categoria]}</span>
                <span className="mt-0.5 font-medium leading-snug">{produto.nome}</span>
                <span className="mt-auto pt-2 text-lg font-bold">{formatarReais(produto.precoCentavos)}</span>
                <span className="text-xs text-suave">{produto.estoque} em estoque</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
