import { formatarReais } from "@/lib/dinheiro";

type Props = {
  subtotalCentavos: number;
  descontoCentavos: number;
  cupom: string | null;
  freteCentavos: number | null;
  totalCentavos: number;
  textoSemFrete?: string;
};

export function ResumoValores({ subtotalCentavos, descontoCentavos, cupom, freteCentavos, totalCentavos, textoSemFrete }: Props) {
  return (
    <dl className="space-y-2 text-sm" data-testid="resumo-valores">
      <div className="flex justify-between">
        <dt className="text-suave">Subtotal</dt>
        <dd data-testid="valor-subtotal">{formatarReais(subtotalCentavos)}</dd>
      </div>
      {descontoCentavos > 0 && (
        <div className="flex justify-between text-marca-700">
          <dt>Desconto{cupom ? ` (${cupom})` : ""}</dt>
          <dd data-testid="valor-desconto">− {formatarReais(descontoCentavos)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-suave">Frete</dt>
        <dd data-testid="valor-frete">
          {freteCentavos === null ? (
            <span className="text-suave">{textoSemFrete ?? "Calcule com seu CEP"}</span>
          ) : freteCentavos === 0 ? (
            "Grátis"
          ) : (
            formatarReais(freteCentavos)
          )}
        </dd>
      </div>
      <div className="flex justify-between border-t border-linha pt-3 text-base font-bold">
        <dt>Total</dt>
        <dd data-testid="valor-total">{formatarReais(totalCentavos)}</dd>
      </div>
    </dl>
  );
}
