import { erro, exigirUsuario, lerCorpo, responder } from "@/server/http";
import { finalizarPedido, listarPedidos, type DadosCheckout } from "@/server/pedidos";

export async function GET() {
  const { usuario, resposta } = await exigirUsuario();
  if (!usuario) return resposta;
  return responder({ pedidos: await listarPedidos(usuario.id) });
}

export async function POST(request: Request) {
  const { usuario, resposta } = await exigirUsuario();
  if (!usuario) return resposta;
  const corpo = (await lerCorpo(request)) as DadosCheckout | null;
  if (!corpo) return erro("Dados do pedido não enviados", 400);

  const resultado = await finalizarPedido(usuario.id, corpo);
  if (!resultado.ok) return erro(resultado.erro, resultado.status);
  return responder({ pedido: resultado.pedido }, 201);
}
