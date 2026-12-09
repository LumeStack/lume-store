"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { OpcoesTela } from "@/config/ajustes";
import { carrinhoGuardado } from "@/lib/carrinho-local";
import type { CarrinhoResposta } from "@/server/http";
import { CarrinhoCliente } from "./carrinho-cliente";

/** Sem sessão no servidor: usa a cópia da aba, se houver; senão, manda para o login. */
export function CarrinhoGuardado({ opcoes }: { opcoes: OpcoesTela }) {
  const router = useRouter();
  const [carrinho, setCarrinho] = useState<CarrinhoResposta | null>(null);

  useEffect(() => {
    const copia = carrinhoGuardado();
    if (copia) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- a cópia só existe no navegador
      setCarrinho(copia);
    } else {
      router.replace("/entrar?voltar=/carrinho");
    }
  }, [router]);

  if (!carrinho) return null;
  return <CarrinhoCliente inicial={carrinho} opcoes={opcoes} />;
}
