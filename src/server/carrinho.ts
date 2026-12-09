import "server-only";
import { ajusteAtivo } from "@/config/ajustes";
import { buscarProdutoPorId } from "@/lib/catalogo";
import { validarCupom } from "@/lib/cupons";
import type { ItemCarrinho } from "@/lib/totais";
import { armazenamento } from "./armazenamento";
import { chave, VALIDADE_SEGUNDOS } from "./ciclo";

export type Carrinho = { itens: ItemCarrinho[]; cupom: string | null };

export type Resultado = { ok: true; carrinho: Carrinho } | { ok: false; erro: string; status: number };

const VAZIO: Carrinho = { itens: [], cupom: null };

export async function lerCarrinho(usuarioId: string): Promise<Carrinho> {
  return (await armazenamento.ler<Carrinho>(chave("carrinho", usuarioId))) ?? { ...VAZIO, itens: [] };
}

async function salvar(usuarioId: string, carrinho: Carrinho): Promise<Resultado> {
  await armazenamento.gravar(chave("carrinho", usuarioId), carrinho, VALIDADE_SEGUNDOS);
  return { ok: true, carrinho };
}

export async function esvaziarCarrinho(usuarioId: string): Promise<void> {
  await armazenamento.apagar(chave("carrinho", usuarioId));
}

function conferirQuantidade(produtoId: string, quantidade: unknown): { ok: true } | { ok: false; erro: string; status: number } {
  const produto = buscarProdutoPorId(produtoId);
  if (!produto) return { ok: false, erro: "Produto não encontrado", status: 404 };
  if (typeof quantidade !== "number" || !Number.isInteger(quantidade)) {
    return { ok: false, erro: "Quantidade inválida", status: 400 };
  }
  if (quantidade < 1 && !ajusteAtivo("a02")) return { ok: false, erro: "A quantidade mínima é 1", status: 400 };
  if (quantidade > produto.estoque && !ajusteAtivo("a03")) {
    return { ok: false, erro: `Só temos ${produto.estoque} unidade(s) em estoque`, status: 400 };
  }
  return { ok: true };
}

export async function adicionarItem(usuarioId: string, produtoId: string, quantidade: unknown): Promise<Resultado> {
  const carrinho = await lerCarrinho(usuarioId);
  const existente = carrinho.itens.find((i) => i.produtoId === produtoId);
  const nova = typeof quantidade === "number" ? (existente?.quantidade ?? 0) + quantidade : quantidade;
  const conferencia = conferirQuantidade(produtoId, nova);
  if (!conferencia.ok) return conferencia;
  if (existente) existente.quantidade = nova as number;
  else carrinho.itens.push({ produtoId, quantidade: nova as number });
  return salvar(usuarioId, carrinho);
}

export async function alterarQuantidade(usuarioId: string, produtoId: string, quantidade: unknown): Promise<Resultado> {
  const carrinho = await lerCarrinho(usuarioId);
  const item = carrinho.itens.find((i) => i.produtoId === produtoId);
  if (!item) return { ok: false, erro: "Este produto não está no carrinho", status: 404 };
  const conferencia = conferirQuantidade(produtoId, quantidade);
  if (!conferencia.ok) return conferencia;
  item.quantidade = quantidade as number;
  return salvar(usuarioId, carrinho);
}

export async function removerItem(usuarioId: string, produtoId: string): Promise<Resultado> {
  const carrinho = await lerCarrinho(usuarioId);
  carrinho.itens = carrinho.itens.filter((i) => i.produtoId !== produtoId);
  if (!carrinho.itens.length) carrinho.cupom = null;
  return salvar(usuarioId, carrinho);
}

export async function aplicarCupom(usuarioId: string, codigo: unknown): Promise<Resultado> {
  const carrinho = await lerCarrinho(usuarioId);
  if (!carrinho.itens.length) return { ok: false, erro: "Seu carrinho está vazio", status: 400 };
  const resultado = validarCupom(typeof codigo === "string" ? codigo : "", new Date(), {
    conferirValidade: !ajusteAtivo("a04"),
  });
  if (!resultado.ok) return { ok: false, erro: resultado.erro, status: 400 };
  carrinho.cupom = resultado.cupom.codigo;
  return salvar(usuarioId, carrinho);
}

export async function removerCupom(usuarioId: string): Promise<Resultado> {
  const carrinho = await lerCarrinho(usuarioId);
  carrinho.cupom = null;
  return salvar(usuarioId, carrinho);
}
