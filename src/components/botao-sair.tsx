"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { chamarApi } from "@/lib/api-cliente";

export function BotaoSair() {
  const router = useRouter();
  const [saindo, setSaindo] = useState(false);

  async function sair() {
    setSaindo(true);
    await chamarApi("/api/logout", "POST");
    router.push("/");
    router.refresh();
  }

  return (
    <button type="button" onClick={sair} disabled={saindo} className="hover:text-marca-700 disabled:opacity-60">
      Sair
    </button>
  );
}
