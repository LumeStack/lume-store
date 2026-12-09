"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { chamarApi } from "@/lib/api-cliente";

type Props = { produtoId: string; minimo: number | null; maximo: number | null; logado: boolean; voltar: string };

export function AdicionarAoCarrinho({ produtoId, minimo, maximo, logado, voltar }: Props) {
  const router = useRouter();
  const [quantidade, setQuantidade] = useState("1");
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);

  if (!logado) {
    return (
      <div className="cartao p-4">
        <p className="text-sm text-suave">Entre na sua conta para comprar.</p>
        <Link href={`/entrar?voltar=${encodeURIComponent(voltar)}`} className="botao mt-3 w-full sm:w-auto">
          Entrar para comprar
        </Link>
      </div>
    );
  }

  async function adicionar() {
    setEnviando(true);
    setMensagem(null);
    const resposta = await chamarApi("/api/carrinho/itens", "POST", { produtoId, quantidade: Number(quantidade) });
    setEnviando(false);
    if (!resposta.ok) {
      setMensagem({ tipo: "erro", texto: resposta.erro });
      return;
    }
    setMensagem({ tipo: "ok", texto: "Produto adicionado ao carrinho." });
    router.refresh();
  }

  return (
    <div className="space-y-3">
      <div className="flex items-end gap-3">
        <div className="w-24">
          <label htmlFor="quantidade" className="rotulo">
            Quantidade
          </label>
          <input
            id="quantidade"
            type="number"
            inputMode="numeric"
            min={minimo ?? undefined}
            max={maximo ?? undefined}
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            className="campo"
          />
        </div>
        <button type="button" onClick={adicionar} disabled={enviando} className="botao flex-1 sm:flex-none">
          {enviando ? "Adicionando..." : "Adicionar ao carrinho"}
        </button>
      </div>
      {mensagem && (
        <p role="status" className={mensagem.tipo === "ok" ? "mensagem-ok" : "mensagem-erro"}>
          {mensagem.texto}{" "}
          {mensagem.tipo === "ok" && (
            <Link href="/carrinho" className="font-semibold underline">
              Ir para o carrinho
            </Link>
          )}
        </p>
      )}
    </div>
  );
}
