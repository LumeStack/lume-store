import type { Metadata } from "next";
import { connection } from "next/server";
import { CUPONS, cupomVencido, descricaoCupom, type Cupom } from "@/lib/cupons";

export const metadata: Metadata = { title: "Promoções" };

function formatarValidade(data: string): string {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

function ListaCupons({ cupons, encerrados }: { cupons: Cupom[]; encerrados: boolean }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {cupons.map((cupom) => (
        <li key={cupom.codigo} className={`cartao p-4 ${encerrados ? "opacity-70" : ""}`} data-testid="cupom">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <code className="rounded bg-marca-50 px-2 py-1 text-lg font-bold tracking-wide text-marca-700">
              {cupom.codigo}
            </code>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                encerrados ? "bg-gray-200 text-gray-700" : "bg-green-100 text-green-800"
              }`}
            >
              {encerrados ? "Encerrado" : "Ativo"}
            </span>
          </div>
          <p className="mt-3 font-medium">{descricaoCupom(cupom)}</p>
          <p className="mt-1 text-sm text-suave">
            {encerrados ? "Valeu até" : "Válido até"} {formatarValidade(cupom.validoAte)}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default async function Promocoes() {
  await connection();
  const agora = new Date();
  const ativos = CUPONS.filter((c) => !cupomVencido(c, agora));
  const encerrados = CUPONS.filter((c) => cupomVencido(c, agora));

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="mb-1 text-2xl font-bold">Promoções</h1>
        <p className="text-sm text-suave">
          Digite o código do cupom no carrinho, no campo “Cupom de desconto”. Vale um cupom por compra.
        </p>
      </div>

      <section aria-labelledby="ativos">
        <h2 id="ativos" className="mb-3 text-lg font-semibold">
          Cupons ativos
        </h2>
        <ListaCupons cupons={ativos} encerrados={false} />
      </section>

      <section aria-labelledby="encerrados">
        <h2 id="encerrados" className="mb-3 text-lg font-semibold">
          Promoções encerradas
        </h2>
        {encerrados.length === 0 ? (
          <p className="text-sm text-suave">Nenhuma promoção encerrada.</p>
        ) : (
          <ListaCupons cupons={encerrados} encerrados />
        )}
      </section>
    </div>
  );
}
