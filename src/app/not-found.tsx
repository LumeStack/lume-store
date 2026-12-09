import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="cartao mx-auto max-w-lg p-8 text-center">
      <h1 className="text-2xl font-bold">Página não encontrada</h1>
      <p className="mt-2 text-suave">O endereço pode estar errado ou a página não existe mais.</p>
      <Link href="/" className="botao mt-5">
        Voltar para a loja
      </Link>
    </div>
  );
}
