import { ajusteAtivo } from "@/config/ajustes";
import { validarCadastro } from "@/lib/validacao";
import { erro, lerCorpo, responder } from "@/server/http";
import { dentroDoLimite } from "@/server/limite";
import { iniciarSessao } from "@/server/sessao";
import { criarUsuario, publico } from "@/server/usuarios";

export async function POST(request: Request) {
  if (!(await dentroDoLimite(request, "conta"))) return erro("Muitas tentativas. Espere um minuto.", 429);
  const corpo = await lerCorpo(request);
  const nome = typeof corpo?.nome === "string" ? corpo.nome : "";
  const email = typeof corpo?.email === "string" ? corpo.email : "";
  const senha = typeof corpo?.senha === "string" ? corpo.senha : "";

  const problema = validarCadastro(nome, email, senha, !ajusteAtivo("a06"));
  if (problema) return erro(problema, 400);

  const usuario = await criarUsuario(nome, email, senha);
  if (!usuario) return erro("Este e-mail já está cadastrado", 409);

  await iniciarSessao(usuario);
  return responder({ usuario: publico(usuario) }, 201);
}
