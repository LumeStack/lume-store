import "server-only";
import { armazenamento } from "./armazenamento";

const JANELA_SEGUNDOS = 60;

/** Limites por minuto e por IP. Uma turma inteira pode sair pelo mesmo IP, então são folgados. */
const LIMITES = {
  frete: () => Number(process.env.LIMITE_FRETE_POR_MINUTO ?? 120),
  conta: () => Number(process.env.LIMITE_CONTA_POR_MINUTO ?? 120),
};

function ipDe(request: Request): string {
  const encaminhado = request.headers.get("x-forwarded-for");
  return encaminhado?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
}

export async function dentroDoLimite(request: Request, grupo: keyof typeof LIMITES): Promise<boolean> {
  const janela = Math.floor(Date.now() / (JANELA_SEGUNDOS * 1000));
  const total = await armazenamento.incrementar(`ls:limite:${grupo}:${ipDe(request)}:${janela}`, JANELA_SEGUNDOS * 2);
  return total <= LIMITES[grupo]();
}
