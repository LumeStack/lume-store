import { adicionarItem } from "@/server/carrinho";
import { carrinhoComTotais, erro, exigirUsuario, lerCorpo, responder } from "@/server/http";

export async function POST(request: Request) {
  const { usuario, resposta } = await exigirUsuario();
  if (!usuario) return resposta;
  const corpo = await lerCorpo(request);
  if (typeof corpo?.produtoId !== "string") return erro("Produto não informado", 400);

  const resultado = await adicionarItem(usuario.id, corpo.produtoId, corpo.quantidade ?? 1);
  if (!resultado.ok) return erro(resultado.erro, resultado.status);
  return responder(carrinhoComTotais(resultado.carrinho), 201);
}
