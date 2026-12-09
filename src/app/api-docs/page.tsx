import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "API de frete" };

function Codigo({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg bg-tinta p-4 text-sm leading-relaxed text-white">
      <code>{children}</code>
    </pre>
  );
}

function Secao({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="cartao space-y-3 p-5 sm:p-6">
      <h2 className="text-xl font-bold">{titulo}</h2>
      {children}
    </section>
  );
}

const FAIXAS = [
  ["0", "R$ 15,90", "3", "Lume Envios"],
  ["1", "R$ 17,90", "3", "Lume Envios"],
  ["2", "R$ 19,90", "4", "Lume Envios"],
  ["3", "R$ 21,90", "5", "Lume Envios"],
  ["4", "R$ 27,90", "7", "Lume Expresso"],
  ["5", "R$ 29,90", "8", "Lume Expresso"],
  ["6", "R$ 34,90", "10", "Lume Expresso"],
  ["7", "R$ 24,90", "6", "Lume Expresso"],
  ["8", "R$ 22,90", "5", "Lume Envios"],
  ["9", "R$ 24,90", "6", "Lume Envios"],
];

export default function ApiDocs() {
  return (
    <article className="mx-auto max-w-3xl space-y-5 leading-relaxed">
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-marca-700">Documentação</p>
        <h1 className="mt-1 text-3xl font-bold">API de frete da Lume Store</h1>
        <p className="mt-2 text-suave">
          Esta página explica, sem termos difíceis, como pedir o valor do frete direto para o servidor da loja. É a mesma
          conversa que a tela do carrinho faz quando você clica em “Calcular frete”.
        </p>
      </header>

      <Secao titulo="O que é uma API, em uma frase">
        <p>
          É um “balcão de atendimento” do servidor: você entrega um pedido num formato combinado e recebe uma resposta
          também num formato combinado. Aqui, você entrega um CEP e um peso, e recebe o valor e o prazo do frete.
        </p>
      </Secao>

      <Secao titulo="Endereço e método">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Método:</strong> <code>POST</code> (você está enviando dados para o servidor calcular)
          </li>
          <li>
            <strong>Endereço:</strong> <code>/api/frete</code>, no mesmo site da loja. Exemplo completo:{" "}
            <code>https://endereco-da-loja/api/frete</code>
          </li>
          <li>
            <strong>Cabeçalho:</strong> <code>Content-Type: application/json</code> (avisa que o corpo está em JSON)
          </li>
        </ul>
      </Secao>

      <Secao titulo="O que enviar (corpo da requisição)">
        <p>Um JSON com dois campos:</p>
        <Codigo>{`{
  "cep": "01310100",
  "pesoGramas": 500
}`}</Codigo>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <code>cep</code>: texto com 8 números. Pode ter hífen (<code>&quot;01310-100&quot;</code>).
          </li>
          <li>
            <code>pesoGramas</code>: número inteiro, de 1 a 30000. É o peso do pacote em gramas.
          </li>
        </ul>
      </Secao>

      <Secao titulo="O que volta quando dá certo">
        <p>
          Código de status <strong>200</strong> (quer dizer “deu certo”) e este JSON:
        </p>
        <Codigo>{`{
  "cep": "01310100",
  "valor": 15.9,
  "prazoDiasUteis": 3,
  "transportadora": "Lume Envios"
}`}</Codigo>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <code>valor</code>: preço do frete em reais (15.9 = R$ 15,90).
          </li>
          <li>
            <code>prazoDiasUteis</code>: em quantos dias úteis chega.
          </li>
          <li>
            <code>transportadora</code>: quem entrega (empresas fictícias).
          </li>
        </ul>
      </Secao>

      <Secao titulo="O que volta quando algo está errado">
        <p>
          Código de status <strong>400</strong> (quer dizer “o pedido veio errado”) e uma mensagem no campo{" "}
          <code>erro</code>:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead className="border-b border-linha text-suave">
              <tr>
                <th className="py-2 pr-4 font-medium">Situação</th>
                <th className="py-2 pr-4 font-medium">Status</th>
                <th className="py-2 font-medium">Resposta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linha">
              <tr>
                <td className="py-2 pr-4">CEP vazio, com letras ou sem 8 números</td>
                <td className="py-2 pr-4">400</td>
                <td className="py-2">
                  <code>{`{"erro": "CEP inválido"}`}</code>
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Sem o campo pesoGramas</td>
                <td className="py-2 pr-4">400</td>
                <td className="py-2">
                  <code>{`{"erro": "Peso obrigatório"}`}</code>
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Peso zero, negativo, com vírgula ou acima de 30000</td>
                <td className="py-2 pr-4">400</td>
                <td className="py-2">
                  <code>{`{"erro": "Peso inválido"}`}</code>
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-4">Muitas chamadas em um minuto</td>
                <td className="py-2 pr-4">429</td>
                <td className="py-2">Espere um minuto e tente de novo</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Secao>

      <Secao titulo="Como o valor é calculado">
        <p>
          O cálculo é sempre o mesmo para a mesma entrada, então dá para prever o resultado antes de testar. O primeiro
          número do CEP define a faixa:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="border-b border-linha text-suave">
              <tr>
                <th className="py-2 pr-4 font-medium">CEP começa com</th>
                <th className="py-2 pr-4 font-medium">Valor (até 500 g)</th>
                <th className="py-2 pr-4 font-medium">Prazo (dias úteis)</th>
                <th className="py-2 font-medium">Transportadora</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-linha">
              {FAIXAS.map(([digito, valor, prazo, transportadora]) => (
                <tr key={digito}>
                  <td className="py-2 pr-4">{digito}</td>
                  <td className="py-2 pr-4">{valor}</td>
                  <td className="py-2 pr-4">{prazo}</td>
                  <td className="py-2">{transportadora}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          A cada 500 g a mais (ou parte disso) acima dos primeiros 500 g, soma <strong>R$ 2,00</strong>. Exemplo: 1.200 g
          para um CEP que começa com 4 custa R$ 27,90 + R$ 4,00 = <strong>R$ 31,90</strong>.
        </p>
        <p className="text-sm text-suave">CEPs válidos vão de 01000-000 a 99999-999.</p>
      </Secao>

      <Secao titulo="Exemplos para testar">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <code>01310100</code> com 500 g → 200, R$ 15,90, 3 dias úteis
          </li>
          <li>
            <code>20040002</code> com 500 g → 200, R$ 19,90, 4 dias úteis
          </li>
          <li>
            <code>&quot;&quot;</code> (vazio) → 400, CEP inválido
          </li>
          <li>Sem pesoGramas → 400</li>
        </ul>
        <p>
          Para testar sem programar, use o Postman: crie uma requisição <code>POST</code>, cole o endereço, vá em{" "}
          <em>Body → raw → JSON</em>, cole o JSON acima e clique em <em>Send</em>.
        </p>
      </Secao>
    </article>
  );
}
