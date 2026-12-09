import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { FormularioConta } from "@/components/formulario-conta";
import { destinoSeguro } from "@/lib/destino";
import { usuarioLogado } from "@/server/sessao";

export const metadata: Metadata = { title: "Entrar" };

export default async function Entrar(props: PageProps<"/entrar">) {
  const voltar = destinoSeguro((await props.searchParams).voltar);
  if (await usuarioLogado()) redirect(voltar);
  return <FormularioConta modo="entrar" voltar={voltar} />;
}
