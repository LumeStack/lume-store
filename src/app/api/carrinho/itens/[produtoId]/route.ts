import { alterarQuantidade, removerItem } from "@/server/carrinho";
import { carrinhoComTotais, erro, exigirUsuario, lerCorpo, responder } from "@/server/http";

export async function PATCH(request: Request, ctx: RouteContext<"/api/carrinho/itens/[produtoId]">) {
  const { usuario, resposta } = await exigirUsuario();
  if (!usuario) return resposta;
  const { produtoId } = await ctx.params;
  const corpo = await lerCorpo(request);

  const resultado = await alterarQuantidade(usuario.id, produtoId, corpo?.quantidade);
  if (!resultado.ok) return erro(resultado.erro, resultado.status);
  return responder(carrinhoComTotais(resultado.carrinho));
}

export async function DELETE(_request: Request, ctx: RouteContext<"/api/carrinho/itens/[produtoId]">) {
  const { usuario, resposta } = await exigirUsuario();
  if (!usuario) return resposta;
  const { produtoId } = await ctx.params;

  const resultado = await removerItem(usuario.id, produtoId);
  if (!resultado.ok) return erro(resultado.erro, resultado.status);
  return responder(carrinhoComTotais(resultado.carrinho));
}
