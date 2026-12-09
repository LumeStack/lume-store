import "server-only";
import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { armazenamento } from "./armazenamento";
import { chave } from "./ciclo";
import { buscarPorId, type Usuario } from "./usuarios";

export const COOKIE_SESSAO = "lume_sessao";
const DURACAO_SEGUNDOS = 7 * 24 * 60 * 60;

export async function iniciarSessao(usuario: Usuario): Promise<void> {
  const token = randomBytes(24).toString("base64url");
  await armazenamento.gravar(chave("sessao", token), usuario.id, DURACAO_SEGUNDOS);
  (await cookies()).set(COOKIE_SESSAO, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DURACAO_SEGUNDOS,
  });
}

export async function encerrarSessao(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(COOKIE_SESSAO)?.value;
  if (token) await armazenamento.apagar(chave("sessao", token));
  jar.delete(COOKIE_SESSAO);
}

export async function usuarioLogado(): Promise<Usuario | null> {
  const token = (await cookies()).get(COOKIE_SESSAO)?.value;
  if (!token) return null;
  const id = await armazenamento.ler<string>(chave("sessao", token));
  return id ? buscarPorId(id) : null;
}
