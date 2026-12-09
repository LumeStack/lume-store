import { pesquisarProdutos } from "@/lib/catalogo";
import { responder } from "@/server/http";

export async function GET(request: Request) {
  const busca = new URL(request.url).searchParams.get("busca") ?? "";
  return responder({ produtos: pesquisarProdutos(busca) });
}
