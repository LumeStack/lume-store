import { regrasCep } from "@/config/ajustes";
import { cepValido, cotar, limparCep, pesoValido } from "@/lib/frete";
import { erro, lerCorpo, responder } from "@/server/http";
import { dentroDoLimite } from "@/server/limite";

export async function POST(request: Request) {
  if (!(await dentroDoLimite(request, "frete"))) {
    return erro("Muitas requisições. Espere um minuto e tente de novo.", 429);
  }
  const corpo = await lerCorpo(request);
  if (!corpo) return erro("Envie um JSON com cep e pesoGramas", 400);

  if (!cepValido(corpo.cep, regrasCep())) return erro("CEP inválido", 400);
  if (corpo.pesoGramas === undefined || corpo.pesoGramas === null) return erro("Peso obrigatório", 400);
  if (!pesoValido(corpo.pesoGramas)) return erro("Peso inválido", 400);

  return responder(cotar(limparCep(corpo.cep), corpo.pesoGramas));
}
