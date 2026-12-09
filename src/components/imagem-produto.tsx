import Image from "next/image";
import type { Produto } from "@/lib/catalogo";

const CORES: Record<Produto["categoria"], string> = {
  roupa: "from-sky-100 to-sky-200 text-sky-800",
  acessorio: "from-amber-100 to-amber-200 text-amber-800",
  casa: "from-rose-100 to-rose-200 text-rose-800",
};

export function ImagemProduto({ produto, prioridade = false }: { produto: Produto; prioridade?: boolean }) {
  if (produto.imagem) {
    return (
      <div className="relative aspect-square overflow-hidden rounded-lg bg-linha">
        <Image
          src={produto.imagem}
          alt={produto.nome}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
          priority={prioridade}
        />
      </div>
    );
  }
  const iniciais = produto.nome
    .split(" ")
    .filter((p) => p.length > 2)
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
  return (
    <div
      role="img"
      aria-label={produto.nome}
      className={`flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br text-4xl font-bold ${CORES[produto.categoria]}`}
    >
      {iniciais}
    </div>
  );
}
