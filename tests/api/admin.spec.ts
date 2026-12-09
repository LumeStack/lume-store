import { expect, test } from "@playwright/test";
import { criarConta } from "../apoio";

const SEGREDO = "segredo-de-teste-com-mais-de-16";

test("limpeza sem a chave é recusada", async ({ request }) => {
  expect((await request.post("/api/admin/limpar")).status()).toBe(401);
  const errada = await request.post("/api/admin/limpar", { headers: { Authorization: "Bearer chave-errada-qualquer" } });
  expect(errada.status()).toBe(401);
});

test("limpeza com a chave apaga contas da semana e mantém as padrão", async ({ request }) => {
  test.skip(!!process.env.BASE_URL, "Só roda contra a loja local");
  await criarConta(request);
  expect((await (await request.get("/api/sessao")).json()).usuario).not.toBeNull();

  const limpeza = await request.post("/api/admin/limpar", { headers: { Authorization: `Bearer ${SEGREDO}` } });
  expect(limpeza.status()).toBe(200);
  expect(typeof (await limpeza.json()).chavesApagadas).toBe("number");

  expect((await (await request.get("/api/sessao")).json()).usuario).toBeNull();
  const padrao = await request.post("/api/login", { data: { email: "ana@lumestore.test", senha: "lume1234" } });
  expect(padrao.status()).toBe(200);
});
