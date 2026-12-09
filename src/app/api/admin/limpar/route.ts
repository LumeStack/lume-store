import { timingSafeEqual } from "node:crypto";
import { armazenamento } from "@/server/armazenamento";
import { prefixoDoCiclo } from "@/server/ciclo";
import { erro, responder } from "@/server/http";

function autorizado(request: Request): boolean {
  const segredo = process.env.CRON_SECRET;
  const enviado = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!segredo || segredo.length < 16) return false;
  const a = Buffer.from(segredo);
  const b = Buffer.from(enviado);
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * Apaga agora as contas, sessões, carrinhos e pedidos da semana atual.
 * As contas de teste padrão continuam funcionando. Uso:
 *   curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://endereco-da-loja/api/admin/limpar
 */
export async function POST(request: Request) {
  if (!autorizado(request)) return erro("Não autorizado", 401);
  const apagadas = await armazenamento.apagarComPrefixo(prefixoDoCiclo());
  return responder({ ok: true, chavesApagadas: apagadas });
}
