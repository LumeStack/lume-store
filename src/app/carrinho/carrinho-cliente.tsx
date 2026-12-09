"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ResumoValores } from "@/components/resumo-valores";
import type { OpcoesTela } from "@/config/ajustes";
import { guardarCarrinho } from "@/lib/carrinho-local";
import { chamarApi } from "@/lib/api-cliente";
import { cepLembrado, lembrarCep, pedirCotacao, type Cotacao } from "@/lib/cotacao-cliente";
import { descricaoCupom, type Cupom } from "@/lib/cupons";
import { formatarReais } from "@/lib/dinheiro";
import type { CarrinhoResposta } from "@/server/http";

type Mensagem = { tipo: "ok" | "erro"; texto: string } | null;

export function CarrinhoCliente({ inicial, opcoes }: { inicial: CarrinhoResposta; opcoes: OpcoesTela }) {
  const router = useRouter();
  const [carrinho, setCarrinho] = useState(inicial);

  useEffect(() => {
    if (opcoes.guardarCarrinhoNoNavegador) guardarCarrinho(carrinho);
  }, [carrinho, opcoes.guardarCarrinhoNoNavegador]);
  const [avisoItens, setAvisoItens] = useState<Mensagem>(null);
  const [ocupado, setOcupado] = useState(false);

  const [cep, setCep] = useState("");
  const [cotacao, setCotacao] = useState<Cotacao | null>(null);
  const [avisoFrete, setAvisoFrete] = useState<Mensagem>(null);

  const [codigoCupom, setCodigoCupom] = useState("");
  const [avisoCupom, setAvisoCupom] = useState<Mensagem>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lê o CEP guardado no navegador só depois de montar
    setCep(cepLembrado());
  }, []);

  async function atualizar(promessa: ReturnType<typeof chamarApi<CarrinhoResposta>>, onde: (m: Mensagem) => void, ok?: string) {
    setOcupado(true);
    const resposta = await promessa;
    setOcupado(false);
    if (!resposta.ok) {
      onde({ tipo: "erro", texto: resposta.erro });
      return false;
    }
    const pesoMudou = resposta.dados.pesoGramas !== carrinho.pesoGramas;
    setCarrinho(resposta.dados);
    if (pesoMudou && cotacao) {
      setCotacao(null);
      setAvisoFrete({ tipo: "ok", texto: "O carrinho mudou. Calcule o frete de novo." });
    }
    onde(ok ? { tipo: "ok", texto: ok } : null);
    router.refresh();
    return true;
  }

  function mudarQuantidade(produtoId: string, quantidade: number) {
    return atualizar(
      chamarApi<CarrinhoResposta>(`/api/carrinho/itens/${produtoId}`, "PATCH", { quantidade }),
      setAvisoItens,
    );
  }

  function remover(produtoId: string) {
    return atualizar(chamarApi<CarrinhoResposta>(`/api/carrinho/itens/${produtoId}`, "DELETE"), setAvisoItens);
  }

  async function calcularFrete(evento: FormEvent) {
    evento.preventDefault();
    setAvisoFrete(null);
    setOcupado(true);
    const resultado = await pedirCotacao(cep, carrinho.pesoGramas, opcoes.estimarFrete);
    setOcupado(false);
    if (!resultado.ok) {
      setCotacao(null);
      setAvisoFrete({ tipo: "erro", texto: resultado.erro });
      return;
    }
    setCotacao(resultado.cotacao);
    lembrarCep(cep);
  }

  async function aplicarCupom(evento: FormEvent) {
    evento.preventDefault();
    const ok = await atualizar(
      chamarApi<CarrinhoResposta>("/api/carrinho/cupom", "POST", { codigo: codigoCupom }),
      setAvisoCupom,
      "Cupom aplicado.",
    );
    if (ok) setCodigoCupom("");
  }

  function tirarCupom() {
    return atualizar(chamarApi<CarrinhoResposta>("/api/carrinho/cupom", "DELETE"), setAvisoCupom);
  }

  if (carrinho.itens.length === 0) {
    return (
      <div className="cartao mx-auto max-w-lg p-8 text-center">
        <h1 className="text-2xl font-bold">Seu carrinho está vazio</h1>
        <p className="mt-2 text-suave">Escolha um produto na loja para começar.</p>
        <Link href="/" className="botao mt-5">
          Ver produtos
        </Link>
      </div>
    );
  }

  const freteCentavos = cotacao ? (carrinho.cupom?.tipo === "frete" ? 0 : cotacao.valorCentavos) : null;
  const totalCentavos = carrinho.subtotalCentavos - carrinho.descontoCentavos + (freteCentavos ?? 0);

  return (
    <div>
      <h1 className="mb-5 text-2xl font-bold">Carrinho</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section aria-label="Itens do carrinho" className="space-y-3">
          {carrinho.itens.map((item) => (
            <article key={item.produtoId} className="cartao flex flex-col gap-3 p-4 sm:flex-row sm:items-center" data-testid="item-carrinho">
              <div className="flex-1">
                <Link href={`/produto/${item.slug}`} className="font-medium hover:text-marca-700">
                  {item.nome}
                </Link>
                <p className="text-sm text-suave">
                  {formatarReais(item.precoCentavos)} cada · {item.estoque} em estoque
                </p>
              </div>
              <ControleQuantidade
                nome={item.nome}
                quantidade={item.quantidade}
                minimo={opcoes.quantidadeMinima}
                maximo={opcoes.limitarAoEstoque ? item.estoque : null}
                desabilitado={ocupado}
                aoMudar={(q) => mudarQuantidade(item.produtoId, q)}
              />
              <div className="flex items-center justify-between gap-4 sm:w-40 sm:justify-end">
                <span className="font-semibold" data-testid="total-item">
                  {formatarReais(item.totalCentavos)}
                </span>
                <button
                  type="button"
                  onClick={() => remover(item.produtoId)}
                  disabled={ocupado}
                  className="text-sm text-red-700 hover:underline disabled:opacity-60"
                  aria-label={`Remover ${item.nome}`}
                >
                  Remover
                </button>
              </div>
            </article>
          ))}
          {avisoItens && (
            <p role="alert" className={avisoItens.tipo === "ok" ? "mensagem-ok" : "mensagem-erro"}>
              {avisoItens.texto}
            </p>
          )}
        </section>

        <aside className="space-y-4">
          <form onSubmit={calcularFrete} noValidate className="cartao space-y-2 p-4">
            <label htmlFor="cep" className="rotulo">
              Calcular frete
            </label>
            <div className="flex gap-2">
              <input
                id="cep"
                name="cep"
                inputMode="numeric"
                placeholder="00000-000"
                value={cep}
                onChange={(e) => setCep(e.target.value)}
                className="campo"
              />
              <button type="submit" disabled={ocupado} className="botao-secundario shrink-0">
                Calcular frete
              </button>
            </div>
            {cotacao && (
              <p className="mensagem-ok" data-testid="resultado-frete">
                {formatarReais(cotacao.valorCentavos)} · entrega em {cotacao.prazoDiasUteis} dias úteis ({cotacao.transportadora})
              </p>
            )}
            {avisoFrete && (
              <p role="alert" className={avisoFrete.tipo === "ok" ? "mensagem-ok" : "mensagem-erro"}>
                {avisoFrete.texto}
              </p>
            )}
          </form>

          <div className="cartao space-y-2 p-4">
            {carrinho.cupom ? (
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm">
                  Cupom <strong data-testid="cupom-aplicado">{carrinho.cupom.codigo}</strong>:{" "}
                  {descricaoCupom(carrinho.cupom as Cupom)}
                </p>
                <button type="button" onClick={tirarCupom} disabled={ocupado} className="text-sm text-red-700 hover:underline">
                  Remover
                </button>
              </div>
            ) : (
              <form onSubmit={aplicarCupom} noValidate className="space-y-2">
                <label htmlFor="cupom" className="rotulo">
                  Cupom de desconto
                </label>
                <div className="flex gap-2">
                  <input
                    id="cupom"
                    name="cupom"
                    value={codigoCupom}
                    onChange={(e) => setCodigoCupom(e.target.value)}
                    autoCapitalize="characters"
                    className="campo uppercase"
                  />
                  <button type="submit" disabled={ocupado} className="botao-secundario shrink-0">
                    Aplicar
                  </button>
                </div>
              </form>
            )}
            {avisoCupom && (
              <p role="alert" className={avisoCupom.tipo === "ok" ? "mensagem-ok" : "mensagem-erro"}>
                {avisoCupom.texto}
              </p>
            )}
          </div>

          <div className="cartao space-y-4 p-4">
            <ResumoValores
              subtotalCentavos={carrinho.subtotalCentavos}
              descontoCentavos={carrinho.descontoCentavos}
              cupom={carrinho.cupom?.codigo ?? null}
              freteCentavos={freteCentavos}
              totalCentavos={totalCentavos}
            />
            <Link href="/checkout" className="botao w-full">
              Finalizar compra
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

type ControleProps = {
  nome: string;
  quantidade: number;
  minimo: number | null;
  maximo: number | null;
  desabilitado: boolean;
  aoMudar: (quantidade: number) => Promise<boolean>;
};

function ControleQuantidade({ nome, quantidade, minimo, maximo, desabilitado, aoMudar }: ControleProps) {
  const [texto, setTexto] = useState(String(quantidade));
  const [anterior, setAnterior] = useState(quantidade);
  if (anterior !== quantidade) {
    setAnterior(quantidade);
    setTexto(String(quantidade));
  }

  async function confirmar() {
    const numero = Number(texto);
    if (texto.trim() === "" || numero === quantidade) {
      setTexto(String(quantidade));
      return;
    }
    const ok = await aoMudar(numero);
    if (!ok) setTexto(String(quantidade));
  }

  return (
    <div className="flex items-center gap-1" role="group" aria-label={`Quantidade de ${nome}`}>
      <button
        type="button"
        className="botao-secundario h-10 w-10 px-0"
        onClick={() => aoMudar(quantidade - 1)}
        disabled={desabilitado || (minimo !== null && quantidade <= minimo)}
        aria-label="Diminuir quantidade"
      >
        −
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={minimo ?? undefined}
        max={maximo ?? undefined}
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        onBlur={confirmar}
        onKeyDown={(e) => {
          if (e.key === "Enter") e.currentTarget.blur();
        }}
        className="campo h-10 w-16 px-2 text-center"
        aria-label="Quantidade"
      />
      <button
        type="button"
        className="botao-secundario h-10 w-10 px-0"
        onClick={() => aoMudar(quantidade + 1)}
        disabled={desabilitado || (maximo !== null && quantidade >= maximo)}
        aria-label="Aumentar quantidade"
      >
        +
      </button>
    </div>
  );
}
