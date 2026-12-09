import { expect, test } from "@playwright/test";

test("documentação da API abre e não quebra no celular", async ({ page }) => {
  await page.goto("/api-docs");
  await expect(page.getByRole("heading", { name: "API de frete da Lume Store" })).toBeVisible();
  await expect(page.getByText('"prazoDiasUteis": 3')).toBeVisible();
  const rolagem = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(rolagem).toBe(false);
});
