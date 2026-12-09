import { aplicarCupom, removerCupom } from "@/server/carrinho";
import { carrinhoComTotais, erro, exigirUsuario, lerCorpo, responder } from "@/server/http";

export async function POST(request: Request) {
  const { usuario, resposta } = await exigirUsuario();
  if (!usuario) return resposta;
  const corpo = await lerCorpo(request);

  const resultado = await aplicarCupom(usuario.id, corpo?.codigo);
  if (!resultado.ok) return erro(resultado.erro, resultado.status);
  return responder(carrinhoComTotais(resultado.carrinho));
}

export async function DELETE() {
  const { usuario, resposta } = await exigirUsuario();
  if (!usuario) return resposta;
  const resultado = await removerCupom(usuario.id);
  if (!resultado.ok) return erro(resultado.erro, resultado.status);
  return responder(carrinhoComTotais(resultado.carrinho));
}
