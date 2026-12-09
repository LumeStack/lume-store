import { formatarReais } from "@/lib/dinheiro";
import { formatarCep } from "@/lib/frete";
import type { Pedido } from "@/server/pedidos";
import { ResumoValores } from "./resumo-valores";

export function formatarData(iso: string) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" }).format(
    new Date(iso),
  );
}

export function DetalhePedido({ pedido }: { pedido: Pedido }) {
  const e = pedido.endereco;
  return (
    <div className="space-y-4">
      <ul className="space-y-2 text-sm">
        {pedido.itens.map((item) => (
          <li key={item.produtoId} className="flex justify-between gap-3">
            <span>
              {item.quantidade}× {item.nome}
            </span>
            <span className="shrink-0">{formatarReais(item.precoCentavos * item.quantidade)}</span>
          </li>
        ))}
      </ul>
      <ResumoValores
        subtotalCentavos={pedido.subtotalCentavos}
        descontoCentavos={pedido.descontoCentavos}
        cupom={pedido.cupom}
        freteCentavos={pedido.freteCentavos}
        totalCentavos={pedido.totalCentavos}
      />
      <div className="grid gap-3 border-t border-linha pt-3 text-sm sm:grid-cols-2">
        <div>
          <p className="font-medium">Entrega</p>
          <p className="text-suave">
            {e.rua}, {e.numero}
            {e.complemento ? ` – ${e.complemento}` : ""}
            <br />
            {e.bairro} · {e.cidade}/{e.uf} · CEP {formatarCep(e.cep)}
            <br />
            Prazo: {pedido.prazoDiasUteis} dias úteis
          </p>
        </div>
        <div>
          <p className="font-medium">Pagamento</p>
          <p className="text-suave">
            {pedido.pagamento.tipo === "pix" ? "Pix (simulado)" : `Cartão final ${pedido.pagamento.finalCartao} (simulado)`}
          </p>
        </div>
      </div>
    </div>
  );
}
