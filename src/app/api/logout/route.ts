import { responder } from "@/server/http";
import { encerrarSessao } from "@/server/sessao";

export async function POST() {
  await encerrarSessao();
  return responder({ ok: true });
}
