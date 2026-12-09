import "server-only";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";
import { armazenamento } from "./armazenamento";
import { chave, VALIDADE_SEGUNDOS } from "./ciclo";

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  senhaHash: string;
};

export type UsuarioPublico = Omit<Usuario, "senhaHash">;

/**
 * Contas de teste que existem sempre, mesmo depois da limpeza semanal.
 * São compartilhadas: o aluno deve criar a própria conta para praticar.
 */
const SENHA_PADRAO = "lume1234";
const CONTAS_PADRAO: Usuario[] = [
  { id: "u-padrao-ana", nome: "Ana Teste", email: "ana@lumestore.test", senhaHash: bcrypt.hashSync(SENHA_PADRAO, 8) },
  { id: "u-padrao-bruno", nome: "Bruno Teste", email: "bruno@lumestore.test", senhaHash: bcrypt.hashSync(SENHA_PADRAO, 8) },
];

export function normalizarEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function publico({ id, nome, email }: Usuario): UsuarioPublico {
  return { id, nome, email };
}

export async function buscarPorEmail(email: string): Promise<Usuario | null> {
  const alvo = normalizarEmail(email);
  const padrao = CONTAS_PADRAO.find((u) => u.email === alvo);
  if (padrao) return padrao;
  return armazenamento.ler<Usuario>(chave("usuario", alvo));
}

export async function buscarPorId(id: string): Promise<Usuario | null> {
  const padrao = CONTAS_PADRAO.find((u) => u.id === id);
  if (padrao) return padrao;
  const email = await armazenamento.ler<string>(chave("usuario-id", id));
  return email ? armazenamento.ler<Usuario>(chave("usuario", email)) : null;
}

export async function criarUsuario(nome: string, email: string, senha: string): Promise<Usuario | null> {
  const alvo = normalizarEmail(email);
  if (CONTAS_PADRAO.some((u) => u.email === alvo)) return null;
  const usuario: Usuario = {
    id: randomUUID(),
    nome: nome.trim(),
    email: alvo,
    senhaHash: await bcrypt.hash(senha, 8),
  };
  const criado = await armazenamento.gravarSeNaoExiste(chave("usuario", alvo), usuario, VALIDADE_SEGUNDOS);
  if (!criado) return null;
  await armazenamento.gravar(chave("usuario-id", usuario.id), alvo, VALIDADE_SEGUNDOS);
  return usuario;
}

export async function conferirSenha(usuario: Usuario, senha: string): Promise<boolean> {
  return bcrypt.compare(senha, usuario.senhaHash);
}
