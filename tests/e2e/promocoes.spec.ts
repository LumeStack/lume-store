import { expect, test } from "@playwright/test";

test("Promoções lista os cupons ativos e os encerrados com a validade", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Promoções" }).click();
  await expect(page.getByRole("heading", { name: "Promoções", level: 1 })).toBeVisible();

  const ativos = page.getByRole("region", { name: "Cupons ativos" });
  await expect(ativos.getByText("BEMVINDO10")).toBeVisible();
  await expect(ativos.getByText("10% de desconto")).toBeVisible();
  await expect(ativos.getByText("FRETEGRATIS")).toBeVisible();
  await expect(ativos.getByText("Frete grátis")).toBeVisible();

  const encerrados = page.getByRole("region", { name: "Promoções encerradas" });
  await expect(encerrados.getByText("BLACK2023")).toBeVisible();
  await expect(encerrados.getByText("Valeu até 30/11/2023")).toBeVisible();

  const rolagem = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
  expect(rolagem).toBe(false);
});
