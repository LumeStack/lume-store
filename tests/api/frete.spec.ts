import { expect, test } from "@playwright/test";

test.describe("POST /api/frete", () => {
  test("CEP válido devolve valor, prazo e transportadora", async ({ request }) => {
    const resposta = await request.post("/api/frete", { data: { cep: "01310100", pesoGramas: 500 } });
    expect(resposta.status()).toBe(200);
    expect(await resposta.json()).toEqual({
      cep: "01310100",
      valor: 15.9,
      prazoDiasUteis: 3,
      transportadora: "Lume Envios",
    });
  });

  test("aceita CEP com hífen", async ({ request }) => {
    const resposta = await request.post("/api/frete", { data: { cep: "01310-100", pesoGramas: 500 } });
    expect(resposta.status()).toBe(200);
    expect((await resposta.json()).cep).toBe("01310100");
  });

  test("é previsível: mesma entrada, mesma resposta", async ({ request }) => {
    const corpo = { data: { cep: "40010000", pesoGramas: 1200 } };
    const [a, b] = await Promise.all([request.post("/api/frete", corpo), request.post("/api/frete", corpo)]);
    expect(await a.json()).toEqual(await b.json());
    expect(await a.json()).toEqual({ cep: "40010000", valor: 31.9, prazoDiasUteis: 7, transportadora: "Lume Expresso" });
  });

  test("peso maior aumenta o valor", async ({ request }) => {
    const leve = await (await request.post("/api/frete", { data: { cep: "20040002", pesoGramas: 500 } })).json();
    const pesado = await (await request.post("/api/frete", { data: { cep: "20040002", pesoGramas: 3000 } })).json();
    expect(pesado.valor).toBeGreaterThan(leve.valor);
    expect(pesado.prazoDiasUteis).toBe(leve.prazoDiasUteis);
  });

  for (const [descricao, cep] of [
    ["vazio", ""],
    ["só com letras", "abcdefgh"],
    ["com 7 dígitos", "0131010"],
    ["com 9 dígitos", "013101000"],
    ["com espaço no meio", "01310 100"],
    ["como número", 1310100],
  ] as const) {
    test(`CEP ${descricao} devolve 400 "CEP inválido"`, async ({ request }) => {
      const resposta = await request.post("/api/frete", { data: { cep, pesoGramas: 500 } });
      expect(resposta.status()).toBe(400);
      expect(await resposta.json()).toEqual({ erro: "CEP inválido" });
    });
  }

  test("sem CEP devolve 400", async ({ request }) => {
    const resposta = await request.post("/api/frete", { data: { pesoGramas: 500 } });
    expect(resposta.status()).toBe(400);
    expect(await resposta.json()).toEqual({ erro: "CEP inválido" });
  });

  test("sem peso devolve 400", async ({ request }) => {
    const resposta = await request.post("/api/frete", { data: { cep: "01310100" } });
    expect(resposta.status()).toBe(400);
    expect((await resposta.json()).erro).toBeTruthy();
  });

  for (const peso of [0, -100, 10.5, "500", 30001]) {
    test(`peso ${JSON.stringify(peso)} devolve 400`, async ({ request }) => {
      const resposta = await request.post("/api/frete", { data: { cep: "01310100", pesoGramas: peso } });
      expect(resposta.status()).toBe(400);
      expect(await resposta.json()).toEqual({ erro: "Peso inválido" });
    });
  }

  test("corpo que não é JSON devolve 400", async ({ request }) => {
    const resposta = await request.post("/api/frete", {
      headers: { "Content-Type": "application/json" },
      data: "isso não é json",
    });
    expect(resposta.status()).toBe(400);
  });
});
