"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

export function CampoBusca({ limite }: { limite: number | null }) {
  const router = useRouter();
  const params = useSearchParams();
  const [termo, setTermo] = useState(params.get("busca") ?? "");

  function buscar(evento: FormEvent) {
    evento.preventDefault();
    const alvo = termo.trim();
    router.push(alvo ? `/?busca=${encodeURIComponent(alvo)}` : "/");
  }

  return (
    <form role="search" onSubmit={buscar} className="flex w-full gap-2 sm:order-2 sm:w-auto sm:flex-1 sm:max-w-md">
      <label htmlFor="busca" className="sr-only">
        Buscar produtos
      </label>
      <input
        id="busca"
        name="busca"
        type="search"
        value={termo}
        onChange={(e) => setTermo(e.target.value)}
        placeholder="Buscar produtos"
        maxLength={limite ?? undefined}
        className="campo py-2"
      />
      <button type="submit" className="botao py-2">
        Buscar
      </button>
    </form>
  );
}
