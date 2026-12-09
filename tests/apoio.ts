import { randomUUID } from "node:crypto";
import type { APIRequestContext } from "@playwright/test";

export const SENHA = "senha-de-teste";

export function emailUnico(prefixo = "aluno"): string {
  return `${prefixo}-${randomUUID().slice(0, 8)}@exemplo.test`;
}

/** Cria uma conta nova pela API. O cookie de sessão fica no contexto recebido. */
export async function criarConta(request: APIRequestContext, nome = "Pessoa Teste") {
  const email = emailUnico();
  const resposta = await request.post("/api/cadastro", { data: { nome, email, senha: SENHA } });
  if (resposta.status() !== 201) throw new Error(`Cadastro falhou: ${resposta.status()} ${await resposta.text()}`);
  return { email, nome };
}
