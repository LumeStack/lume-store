import { expect, request as criarRequest, test } from "@playwright/test";
import { criarConta, emailUnico, SENHA } from "../apoio";

test.describe("contas", () => {
  test("cadastro, sessão, logout e login", async ({ request }) => {
    const { email } = await criarConta(request, "Maria Teste");
    expect((await (await request.get("/api/sessao")).json()).usuario.email).toBe(email);

    await request.post("/api/logout");
    expect((await (await request.get("/api/sessao")).json()).usuario).toBeNull();

    const login = await request.post("/api/login", { data: { email, senha: SENHA } });
    expect(login.status()).toBe(200);
    expect((await (await request.get("/api/sessao")).json()).usuario.nome).toBe("Maria Teste");
  });

  test("não deixa cadastrar o mesmo e-mail duas vezes", async ({ request }) => {
    const { email } = await criarConta(request);
    const repetido = await request.post("/api/cadastro", { data: { nome: "Outra", email, senha: SENHA } });
    expect(repetido.status()).toBe(409);
  });

  test("senha errada não entra", async ({ request }) => {
    const { email } = await criarConta(request);
    await request.post("/api/logout");
    const login = await request.post("/api/login", { data: { email, senha: "errada123" } });
    expect(login.status()).toBe(401);
    expect(await login.json()).toEqual({ erro: "E-mail ou senha incorretos" });
  });

  test("conta de teste padrão sempre existe", async ({ request }) => {
    const login = await request.post("/api/login", { data: { email: "ana@lumestore.test", senha: "lume1234" } });
    expect(login.status()).toBe(200);
  });

  test("senha curta é recusada", async ({ request }) => {
    const resposta = await request.post("/api/cadastro", { data: { nome: "Pessoa", email: emailUnico(), senha: "123" } });
    expect(resposta.status()).toBe(400);
  });
});

test.describe("carrinho e pedidos", () => {
  test("sem login, carrinho responde 401", async ({ request }) => {
    expect((await request.get("/api/carrinho")).status()).toBe(401);
  });

  test("o carrinho de um aluno não aparece para outro", async ({ baseURL }) => {
    const aluno1 = await criarRequest.newContext({ baseURL });
    const aluno2 = await criarRequest.newContext({ baseURL });
    await criarConta(aluno1);
    await criarConta(aluno2);

    await aluno1.post("/api/carrinho/itens", { data: { produtoId: "p01", quantidade: 2 } });
    expect((await (await aluno1.get("/api/carrinho")).json()).quantidadeItens).toBe(2);
    expect((await (await aluno2.get("/api/carrinho")).json()).quantidadeItens).toBe(0);

    await aluno1.dispose();
    await aluno2.dispose();
  });

  test("cupom válido aplica 10% e cupom desconhecido é recusado", async ({ request }) => {
    await criarConta(request);
    await request.post("/api/carrinho/itens", { data: { produtoId: "p13", quantidade: 1 } });

    const invalido = await request.post("/api/carrinho/cupom", { data: { codigo: "NAOEXISTE" } });
    expect(invalido.status()).toBe(400);
    expect(await invalido.json()).toEqual({ erro: "Cupom inválido" });

    const valido = await request.post("/api/carrinho/cupom", { data: { codigo: "bemvindo10" } });
    expect(valido.status()).toBe(200);
    const carrinho = await valido.json();
    expect(carrinho.subtotalCentavos).toBe(3990);
    expect(carrinho.descontoCentavos).toBe(399);
  });

  test("pedido salvo tem os valores calculados no servidor", async ({ request }) => {
    await criarConta(request);
    await request.post("/api/carrinho/itens", { data: { produtoId: "p01", quantidade: 1 } });
    await request.post("/api/carrinho/cupom", { data: { codigo: "FRETEGRATIS" } });
    const resposta = await request.post("/api/pedidos", {
      data: {
        endereco: { cep: "01310-100", rua: "Rua Exemplo", numero: "100", bairro: "Centro", cidade: "São Paulo", uf: "SP" },
        pagamento: { tipo: "pix" },
      },
    });
    expect(resposta.status()).toBe(201);
    const { pedido } = await resposta.json();
    expect(pedido.numero).toMatch(/^LS-\d+$/);
    expect(pedido.freteCentavos).toBe(0);
    expect(pedido.totalCentavos).toBe(4990);

    const lista = await (await request.get("/api/pedidos")).json();
    expect(lista.pedidos.map((p: { numero: string }) => p.numero)).toContain(pedido.numero);
    expect((await (await request.get("/api/carrinho")).json()).quantidadeItens).toBe(0);
  });
});
