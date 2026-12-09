import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FormularioConta } from "@/components/formulario-conta";
import { destinoSeguro } from "@/lib/destino";
import { usuarioLogado } from "@/server/sessao";

export const metadata: Metadata = { title: "Criar conta" };

export default async function Cadastro(props: PageProps<"/cadastro">) {
  const voltar = destinoSeguro((await props.searchParams).voltar);
  if (await usuarioLogado()) redirect(voltar);
  return <FormularioConta modo="cadastro" voltar={voltar} />;
}
