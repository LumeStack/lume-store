import { expect, test } from "@playwright/test";
import { emailUnico, SENHA } from "../apoio";

test("caminho feliz: cadastro, carrinho, frete, cupom, checkout e meus pedidos", async ({ page }) => {
  const email = emailUnico("caminho");

  await test.step("cadastro", async () => {
    await page.goto("/cadastro");
    await page.getByLabel("Nome").fill("Maria Teste");
    await page.getByLabel("E-mail").fill(email);
    await page.getByLabel("Senha").fill(SENHA);
    await page.getByRole("button", { name: "Criar conta" }).click();
    await expect(page.getByRole("heading", { name: "Novidades da semana" })).toBeVisible();
  });

  await test.step("sair e entrar de novo", async () => {
    await page.getByRole("button", { name: "Sair" }).click();
    await expect(page.getByRole("link", { name: "Entrar" })).toBeVisible();
    await page.getByRole("link", { name: "Entrar" }).click();
    await page.getByLabel("E-mail").fill(email);
    await page.getByLabel("Senha").fill(SENHA);
    await page.getByRole("button", { name: "Entrar" }).click();
    await expect(page.getByRole("button", { name: "Sair" })).toBeVisible();
  });

  await test.step("adicionar produto", async () => {
    await page.getByRole("link", { name: /Camiseta Básica de Algodão/ }).click();
    await expect(page.getByRole("heading", { name: "Camiseta Básica de Algodão" })).toBeVisible();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    await expect(page.getByText("Produto adicionado ao carrinho.")).toBeVisible();
    await expect(page.getByTestId("contador-carrinho")).toHaveText("1");
  });

  await test.step("calcular frete com CEP válido", async () => {
    await page.getByRole("link", { name: /Carrinho com/ }).click();
    await expect(page.getByTestId("item-carrinho")).toHaveCount(1);
    await page.getByLabel("Calcular frete").fill("01310-100");
    await page.getByRole("button", { name: "Calcular frete" }).click();
    await expect(page.getByTestId("resultado-frete")).toContainText("R$ 15,90");
    await expect(page.getByTestId("resultado-frete")).toContainText("3 dias úteis");
  });

  await test.step("aplicar BEMVINDO10", async () => {
    await page.getByLabel("Cupom de desconto").fill("BEMVINDO10");
    await page.getByRole("button", { name: "Aplicar" }).click();
    await expect(page.getByTestId("cupom-aplicado")).toHaveText("BEMVINDO10");
    await expect(page.getByTestId("valor-desconto")).toContainText("4,99");
    await expect(page.getByTestId("valor-total")).toHaveText("R$ 60,81");
  });

  let numero = "";
  await test.step("finalizar compra", async () => {
    await page.getByRole("link", { name: "Finalizar compra" }).click();
    await expect(page.getByLabel("CEP")).toHaveValue("01310-100");
    await expect(page.getByTestId("valor-frete")).toHaveText("R$ 15,90");
    await page.getByLabel("Rua").fill("Rua Exemplo");
    await page.getByLabel("Número", { exact: true }).fill("100");
    await page.getByLabel("Bairro").fill("Centro");
    await page.getByLabel("Cidade").fill("São Paulo");
    await page.getByLabel("UF").selectOption("SP");
    await page.getByRole("button", { name: "Confirmar pedido" }).click();
    await expect(page.getByText("Pedido confirmado", { exact: true })).toBeVisible();
    numero = (await page.getByTestId("numero-pedido").textContent()) ?? "";
    expect(numero).toMatch(/^LS-\d+$/);
    await expect(page.getByTestId("valor-total")).toHaveText("R$ 60,81");
    await expect(page.getByTestId("contador-carrinho")).toHaveText("0");
  });

  await test.step("ver o pedido em Meus pedidos", async () => {
    await page.getByRole("link", { name: "Ver meus pedidos" }).click();
    const pedido = page.getByTestId("pedido").filter({ hasText: numero });
    await expect(pedido).toBeVisible();
    await expect(pedido).toContainText("R$ 60,81");
  });
});

test("pagamento com cartão fictício também finaliza", async ({ page }) => {
  await page.request.post("/api/cadastro", { data: { nome: "João Teste", email: emailUnico(), senha: SENHA } });
  await page.request.post("/api/carrinho/itens", { data: { produtoId: "p13", quantidade: 2 } });
  await page.goto("/checkout");
  await page.getByLabel("CEP").fill("20040-002");
  await page.getByLabel("Rua").fill("Avenida Exemplo");
  await page.getByLabel("Número", { exact: true }).fill("10");
  await page.getByLabel("Bairro").fill("Centro");
  await page.getByLabel("Cidade").fill("Rio de Janeiro");
  await page.getByLabel("UF").selectOption("RJ");
  await page.getByText("Cartão de crédito (fictício)").click();
  await page.getByLabel("Número do cartão").fill("1234 5678 9012 3456");
  await page.getByLabel("Nome impresso").fill("JOAO TESTE");
  await page.getByLabel("Validade").fill("12/30");
  await page.getByLabel("CVV").fill("123");
  await page.getByRole("button", { name: "Confirmar pedido" }).click();
  await expect(page.getByText("Cartão final 3456 (simulado)")).toBeVisible();
});

test("busca encontra produto pelo nome", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("cartao-produto")).toHaveCount(18);
  await page.getByRole("searchbox", { name: "Buscar produtos" }).fill("caneca");
  await page.getByRole("button", { name: "Buscar" }).click();
  await expect(page.getByRole("heading", { name: "Resultados para “caneca”" })).toBeVisible();
  await expect(page.getByTestId("cartao-produto")).toHaveCount(1);
  await expect(page.getByTestId("cartao-produto")).toContainText("Caneca de Cerâmica 350 ml");
});

test("sem login, comprar leva para a tela de entrar", async ({ page }) => {
  await page.goto("/produto/bone-aba-curva");
  await page.getByRole("link", { name: "Entrar para comprar" }).click();
  await expect(page).toHaveURL(/\/entrar\?voltar=/);
});

test("banner de loja de treino aparece", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Loja de treino da LumeStack. Não use dados reais.")).toBeVisible();
});
