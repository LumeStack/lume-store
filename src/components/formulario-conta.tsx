"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { chamarApi } from "@/lib/api-cliente";

type Props = { modo: "entrar" | "cadastro"; voltar: string };

export function FormularioConta({ modo, voltar }: Props) {
  const router = useRouter();
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const cadastro = modo === "cadastro";

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.currentTarget));
    setEnviando(true);
    setErro(null);
    const resposta = await chamarApi(cadastro ? "/api/cadastro" : "/api/login", "POST", dados);
    if (!resposta.ok) {
      setEnviando(false);
      setErro(resposta.erro);
      return;
    }
    router.push(voltar);
    router.refresh();
  }

  const sufixo = voltar !== "/" ? `?voltar=${encodeURIComponent(voltar)}` : "";

  return (
    <div className="mx-auto max-w-md">
      <div className="cartao p-5 sm:p-7">
        <h1 className="text-2xl font-bold">{cadastro ? "Criar conta" : "Entrar"}</h1>
        <p className="mt-1 text-sm text-suave">
          {cadastro ? "Use um e-mail inventado. Esta é uma loja de treino." : "Acesse sua conta para comprar."}
        </p>
        <form onSubmit={enviar} noValidate className="mt-6 space-y-4">
          {cadastro && (
            <div>
              <label htmlFor="nome" className="rotulo">
                Nome
              </label>
              <input id="nome" name="nome" autoComplete="name" className="campo" />
            </div>
          )}
          <div>
            <label htmlFor="email" className="rotulo">
              E-mail
            </label>
            <input id="email" name="email" type="email" autoComplete="email" inputMode="email" className="campo" />
          </div>
          <div>
            <label htmlFor="senha" className="rotulo">
              Senha
            </label>
            <input
              id="senha"
              name="senha"
              type="password"
              autoComplete={cadastro ? "new-password" : "current-password"}
              className="campo"
            />
            {cadastro && <p className="mt-1 text-xs text-suave">Mínimo de 6 caracteres.</p>}
          </div>
          {erro && (
            <p role="alert" className="mensagem-erro">
              {erro}
            </p>
          )}
          <button type="submit" disabled={enviando} className="botao w-full">
            {enviando ? "Enviando..." : cadastro ? "Criar conta" : "Entrar"}
          </button>
        </form>
      </div>
      <p className="mt-4 text-center text-sm text-suave">
        {cadastro ? (
          <>
            Já tem conta?{" "}
            <Link href={`/entrar${sufixo}`} className="font-medium text-marca-700 underline">
              Entrar
            </Link>
          </>
        ) : (
          <>
            Ainda não tem conta?{" "}
            <Link href={`/cadastro${sufixo}`} className="font-medium text-marca-700 underline">
              Criar conta
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
