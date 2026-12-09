import { erro, lerCorpo, responder } from "@/server/http";
import { dentroDoLimite } from "@/server/limite";
import { iniciarSessao } from "@/server/sessao";
import { buscarPorEmail, conferirSenha, publico } from "@/server/usuarios";

export async function POST(request: Request) {
  if (!(await dentroDoLimite(request, "conta"))) return erro("Muitas tentativas. Espere um minuto.", 429);
  const corpo = await lerCorpo(request);
  const email = typeof corpo?.email === "string" ? corpo.email : "";
  const senha = typeof corpo?.senha === "string" ? corpo.senha : "";
  if (!email.trim() || !senha) return erro("Informe e-mail e senha", 400);

  const usuario = await buscarPorEmail(email);
  if (!usuario || !(await conferirSenha(usuario, senha))) return erro("E-mail ou senha incorretos", 401);

  await iniciarSessao(usuario);
  return responder({ usuario: publico(usuario) });
}
