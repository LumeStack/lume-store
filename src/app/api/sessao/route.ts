import { responder } from "@/server/http";
import { usuarioLogado } from "@/server/sessao";
import { publico } from "@/server/usuarios";

export async function GET() {
  const usuario = await usuarioLogado();
  return responder({ usuario: usuario ? publico(usuario) : null });
}
