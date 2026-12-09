import { buscarProdutoPorId, type Produto } from "./catalogo";
import { encontrarCupom, type Cupom } from "./cupons";

export type ItemCarrinho = { produtoId: string; quantidade: number };

export type LinhaCarrinho = {
  produto: Produto;
  quantidade: number;
  totalCentavos: number;
};

export type Totais = {
  linhas: LinhaCarrinho[];
  quantidadeItens: number;
  pesoGramas: number;
  subtotalCentavos: number;
  descontoCentavos: number;
  freteCentavos: number | null;
  totalCentavos: number;
  cupom: Cupom | null;
};

export function montarLinhas(itens: ItemCarrinho[]): LinhaCarrinho[] {
  return itens.flatMap((item) => {
    const produto = buscarProdutoPorId(item.produtoId);
    return produto ? [{ produto, quantidade: item.quantidade, totalCentavos: produto.precoCentavos * item.quantidade }] : [];
  });
}

/** freteCentavos = null quando o frete ainda não foi calculado. */
export function calcularTotais(itens: ItemCarrinho[], codigoCupom: string | null, freteCentavos: number | null): Totais {
  const linhas = montarLinhas(itens);
  const subtotalCentavos = linhas.reduce((soma, l) => soma + l.totalCentavos, 0);
  const cupom = codigoCupom ? encontrarCupom(codigoCupom) ?? null : null;
  const descontoCentavos = cupom?.tipo === "percentual" ? Math.round((subtotalCentavos * cupom.percentual) / 100) : 0;
  const frete = freteCentavos === null ? null : cupom?.tipo === "frete" ? 0 : freteCentavos;
  return {
    linhas,
    quantidadeItens: linhas.reduce((soma, l) => soma + l.quantidade, 0),
    pesoGramas: linhas.reduce((soma, l) => soma + l.produto.pesoGramas * l.quantidade, 0),
    subtotalCentavos,
    descontoCentavos,
    freteCentavos: frete,
    totalCentavos: subtotalCentavos - descontoCentavos + (frete ?? 0),
    cupom,
  };
}
