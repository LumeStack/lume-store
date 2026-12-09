import { lerCarrinho } from "@/server/carrinho";
import { carrinhoComTotais, exigirUsuario, responder } from "@/server/http";

export async function GET() {
  const { usuario, resposta } = await exigirUsuario();
  if (!usuario) return resposta;
  return responder(carrinhoComTotais(await lerCarrinho(usuario.id)));
}
