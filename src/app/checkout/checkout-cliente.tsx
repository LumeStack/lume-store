"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ResumoValores } from "@/components/resumo-valores";
import type { OpcoesTela } from "@/config/ajustes";
import { chamarApi } from "@/lib/api-cliente";
import { cepLembrado, pedirCotacao, type Cotacao } from "@/lib/cotacao-cliente";
import { formatarReais } from "@/lib/dinheiro";
import type { CarrinhoResposta } from "@/server/http";
import type { Pedido } from "@/server/pedidos";

const UFS = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");

export function CheckoutCliente({ carrinho, opcoes }: { carrinho: CarrinhoResposta; opcoes: OpcoesTela }) {
  const router = useRouter();
  const [cep, setCep] = useState("");
  const [cotacao, setCotacao] = useState<Cotacao | null>(null);
  const [avisoCep, setAvisoCep] = useState<string | null>(null);
  const [pagamento, setPagamento] = useState<"pix" | "cartao">("pix");
  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function cotar(valor: string) {
    setAvisoCep(null);
    if (!valor.trim()) {
      setCotacao(null);
      return;
    }
    const resultado = await pedirCotacao(valor, carrinho.pesoGramas, opcoes.estimarFrete);
    if (resultado.ok) setCotacao(resultado.cotacao);
    else {
      setCotacao(null);
      setAvisoCep(resultado.erro);
    }
  }

  useEffect(() => {
    const guardado = cepLembrado();
    if (!guardado) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- preenche o CEP guardado no navegador
    setCep(guardado);
    cotar(guardado);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- roda uma vez ao abrir a página
  }, []);

  async function confirmar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.currentTarget)) as Record<string, string>;
    setEnviando(true);
    setErro(null);
    const resposta = await chamarApi<{ pedido: Pedido }>("/api/pedidos", "POST", {
      endereco: {
        cep: dados.cep,
        rua: dados.rua,
        numero: dados.numero,
        complemento: dados.complemento,
        bairro: dados.bairro,
        cidade: dados.cidade,
        uf: dados.uf,
      },
      pagamento:
        pagamento === "pix"
          ? { tipo: "pix" }
          : {
              tipo: "cartao",
              numeroCartao: dados.numeroCartao,
              nomeCartao: dados.nomeCartao,
              validade: dados.validade,
              cvv: dados.cvv,
            },
    });
    if (!resposta.ok) {
      setEnviando(false);
      setErro(resposta.erro);
      return;
    }
    router.push(`/pedido-confirmado/${resposta.dados.pedido.numero}`);
    router.refresh();
  }

  const freteCentavos = cotacao ? (carrinho.cupom?.tipo === "frete" ? 0 : cotacao.valorCentavos) : null;
  const descontoNoTotal = opcoes.totalComDesconto ? carrinho.descontoCentavos : 0;
  const totalCentavos = carrinho.subtotalCentavos - descontoNoTotal + (freteCentavos ?? 0);

  return (
    <form onSubmit={confirmar} noValidate>
      <h1 className="mb-5 text-2xl font-bold">Finalizar compra</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <fieldset className="cartao space-y-4 p-4 sm:p-5">
            <legend className="px-1 text-lg font-semibold">Endereço de entrega</legend>
            <div className="grid gap-4 sm:grid-cols-6">
              <div className="sm:col-span-2">
                <label htmlFor="cep" className="rotulo">
                  CEP
                </label>
                <input
                  id="cep"
                  name="cep"
                  inputMode="numeric"
                  placeholder="00000-000"
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  onBlur={(e) => cotar(e.target.value)}
                  className="campo"
                />
              </div>
              <div className="sm:col-span-4">
                <label htmlFor="rua" className="rotulo">
                  Rua
                </label>
                <input id="rua" name="rua" autoComplete="off" className="campo" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="numero" className="rotulo">
                  Número
                </label>
                <input id="numero" name="numero" autoComplete="off" className="campo" />
              </div>
              <div className="sm:col-span-4">
                <label htmlFor="complemento" className="rotulo">
                  Complemento (opcional)
                </label>
                <input id="complemento" name="complemento" autoComplete="off" className="campo" />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="bairro" className="rotulo">
                  Bairro
                </label>
                <input id="bairro" name="bairro" autoComplete="off" className="campo" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="cidade" className="rotulo">
                  Cidade
                </label>
                <input id="cidade" name="cidade" autoComplete="off" className="campo" />
              </div>
              <div className="sm:col-span-1">
                <label htmlFor="uf" className="rotulo">
                  UF
                </label>
                <select id="uf" name="uf" className="campo" defaultValue="">
                  <option value="" disabled>
                    --
                  </option>
                  {UFS.map((uf) => (
                    <option key={uf}>{uf}</option>
                  ))}
                </select>
              </div>
            </div>
            {avisoCep && (
              <p role="alert" className="mensagem-erro">
                {avisoCep}
              </p>
            )}
          </fieldset>

          <fieldset className="cartao space-y-4 p-4 sm:p-5">
            <legend className="px-1 text-lg font-semibold">Pagamento</legend>
            <p className="text-sm text-suave">Pagamento simulado. Nada é cobrado e nenhum dado é validado com banco.</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              {(["pix", "cartao"] as const).map((tipo) => (
                <label
                  key={tipo}
                  className={`flex flex-1 cursor-pointer items-center gap-2 rounded-lg border px-4 py-3 ${
                    pagamento === tipo ? "border-marca-600 bg-marca-50" : "border-linha"
                  }`}
                >
                  <input
                    type="radio"
                    name="pagamento"
                    value={tipo}
                    checked={pagamento === tipo}
                    onChange={() => setPagamento(tipo)}
                  />
                  {tipo === "pix" ? "Pix" : "Cartão de crédito (fictício)"}
                </label>
              ))}
            </div>
            {pagamento === "cartao" && (
              <div className="grid gap-4 sm:grid-cols-4">
                <div className="sm:col-span-4">
                  <label htmlFor="numeroCartao" className="rotulo">
                    Número do cartão
                  </label>
                  <input
                    id="numeroCartao"
                    name="numeroCartao"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder="Invente um número com 16 dígitos"
                    className="campo"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="nomeCartao" className="rotulo">
                    Nome impresso
                  </label>
                  <input id="nomeCartao" name="nomeCartao" autoComplete="off" className="campo" />
                </div>
                <div>
                  <label htmlFor="validade" className="rotulo">
                    Validade
                  </label>
                  <input id="validade" name="validade" placeholder="MM/AA" autoComplete="off" className="campo" />
                </div>
                <div>
                  <label htmlFor="cvv" className="rotulo">
                    CVV
                  </label>
                  <input id="cvv" name="cvv" inputMode="numeric" autoComplete="off" className="campo" />
                </div>
              </div>
            )}
          </fieldset>
        </div>

        <aside className="cartao h-fit space-y-4 p-4 sm:p-5" aria-label="Resumo do pedido">
          <h2 className="text-lg font-semibold">Resumo do pedido</h2>
          <ul className="space-y-2 text-sm">
            {carrinho.itens.map((item) => (
              <li key={item.produtoId} className="flex justify-between gap-3">
                <span>
                  {item.quantidade}× {item.nome}
                </span>
                <span className="shrink-0">{formatarReais(item.totalCentavos)}</span>
              </li>
            ))}
          </ul>
          <ResumoValores
            subtotalCentavos={carrinho.subtotalCentavos}
            descontoCentavos={carrinho.descontoCentavos}
            cupom={carrinho.cupom?.codigo ?? null}
            freteCentavos={freteCentavos}
            totalCentavos={totalCentavos}
            textoSemFrete="Informe o CEP"
          />
          {cotacao && <p className="text-sm text-suave">Entrega em {cotacao.prazoDiasUteis} dias úteis.</p>}
          {erro && (
            <p role="alert" className="mensagem-erro">
              {erro}
            </p>
          )}
          <button type="submit" disabled={enviando} className="botao w-full">
            {enviando ? "Confirmando..." : "Confirmar pedido"}
          </button>
          <Link href="/carrinho" className="block text-center text-sm text-suave hover:text-marca-700">
            Voltar ao carrinho
          </Link>
        </aside>
      </div>
    </form>
  );
}
