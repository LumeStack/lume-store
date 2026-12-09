import { expect, test } from "@playwright/test";

test("a página inicial responde", async ({ request }) => {
  const resposta = await request.get("/");
  expect(resposta.status()).toBe(200);
});
