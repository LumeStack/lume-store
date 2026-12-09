import "server-only";
import { regrasCep } from "@/config/ajustes";
import { cepValido, calcularFreteCentavos, limparCep } from "@/lib/frete";
import { calcularTotais } from "@/lib/totais";
import { armazenamento } from "./armazenamento";
import { lerCarrinho, esvaziarCarrinho } from "./carrinho";
import { chave, VALIDADE_SEGUNDOS } from "./ciclo";

export type Endereco = {
  cep: string;
  rua: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
};

export type Pagamento = { tipo: "pix" } | { tipo: "cartao"; finalCartao: string };

export type Pedido = {
  numero: string;
  criadoEm: string;
  itens: { produtoId: string; nome: string; precoCentavos: number; quantidade: number }[];
  subtotalCentavos: number;
  descontoCentavos: number;
  freteCentavos: number;
  totalCentavos: number;
  cupom: string | null;
  prazoDiasUteis: number;
  endereco: Endereco;
  pagamento: Pagamento;
};

export type DadosCheckout = {
  endereco?: Partial<Record<keyof Endereco, unknown>>;
  pagamento?: { tipo?: unknown; numeroCartao?: unknown; nomeCartao?: unknown; validade?: unknown; cvv?: unknown };
};

type Resultado = { ok: true; pedido: Pedido } | { ok: false; erro: string; status: number };

const texto = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function validarEndereco(bruto: DadosCheckout["endereco"]): Endereco | string {
  const e = {
    cep: limparCep(texto(bruto?.cep)),
    rua: texto(bruto?.rua),
    numero: texto(bruto?.numero),
    complemento: texto(bruto?.complemento),
    bairro: texto(bruto?.bairro),
    cidade: texto(bruto?.cidade),
    uf: texto(bruto?.uf).toUpperCase(),
  };
  if (!cepValido(e.cep, regrasCep())) return "CEP inválido";
  if (!e.rua || !e.numero || !e.bairro || !e.cidade) return "Preencha o endereço completo";
  if (!/^[A-Z]{2}$/.test(e.uf)) return "Informe a UF com 2 letras";
  return e;
}

function validarPagamento(bruto: DadosCheckout["pagamento"]): Pagamento | string {
  if (bruto?.tipo === "pix") return { tipo: "pix" };
  if (bruto?.tipo === "cartao") {
    const numero = texto(bruto.numeroCartao).replace(/\D/g, "");
    if (numero.length < 12 || !texto(bruto.nomeCartao) || !texto(bruto.validade) || !texto(bruto.cvv)) {
      return "Preencha os dados do cartão";
    }
    return { tipo: "cartao", finalCartao: numero.slice(-4) };
  }
  return "Escolha a forma de pagamento";
}

export async function finalizarPedido(usuarioId: string, dados: DadosCheckout): Promise<Resultado> {
  const carrinho = await lerCarrinho(usuarioId);
  if (!carrinho.itens.length) return { ok: false, erro: "Seu carrinho está vazio", status: 400 };
  const endereco = validarEndereco(dados.endereco);
  if (typeof endereco === "string") return { ok: false, erro: endereco, status: 400 };
  const pagamento = validarPagamento(dados.pagamento);
  if (typeof pagamento === "string") return { ok: false, erro: pagamento, status: 400 };

  const parcial = calcularTotais(carrinho.itens, carrinho.cupom, null);
  const frete = calcularFreteCentavos(endereco.cep, parcial.pesoGramas);
  const totais = calcularTotais(carrinho.itens, carrinho.cupom, frete.valorCentavos);

  const sequencia = await armazenamento.incrementar(chave("sequencia-pedido"), VALIDADE_SEGUNDOS);
  const pedido: Pedido = {
    numero: `LS-${String(100000 + sequencia)}`,
    criadoEm: new Date().toISOString(),
    itens: totais.linhas.map((l) => ({
      produtoId: l.produto.id,
      nome: l.produto.nome,
      precoCentavos: l.produto.precoCentavos,
      quantidade: l.quantidade,
    })),
    subtotalCentavos: totais.subtotalCentavos,
    descontoCentavos: totais.descontoCentavos,
    freteCentavos: totais.freteCentavos ?? 0,
    totalCentavos: totais.totalCentavos,
    cupom: totais.cupom?.codigo ?? null,
    prazoDiasUteis: frete.prazoDiasUteis,
    endereco,
    pagamento,
  };

  const pedidos = await listarPedidos(usuarioId);
  await armazenamento.gravar(chave("pedidos", usuarioId), [pedido, ...pedidos], VALIDADE_SEGUNDOS);
  await esvaziarCarrinho(usuarioId);
  return { ok: true, pedido };
}

export async function listarPedidos(usuarioId: string): Promise<Pedido[]> {
  return (await armazenamento.ler<Pedido[]>(chave("pedidos", usuarioId))) ?? [];
}

export async function buscarPedido(usuarioId: string, numero: string): Promise<Pedido | null> {
  return (await listarPedidos(usuarioId)).find((p) => p.numero === numero) ?? null;
}
