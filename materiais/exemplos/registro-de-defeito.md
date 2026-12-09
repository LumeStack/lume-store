# Registro de defeito nº 1

**Título:**
Carrinho calcula frete de R$ 35,00 quando o CEP tem letras, em vez de mostrar "CEP inválido"

**Onde testei:**
- Site: https://lume-store-fawn.vercel.app
- Navegador e aparelho: Chrome no notebook (Windows)
- Data do teste: 12/01/2027

**Antes de começar (pré-condição):**
Estar logada e ter 1 produto no carrinho.

**Passos para reproduzir:**
1. Entrar na loja com a minha conta.
2. Abrir o produto "Camiseta Básica de Algodão" e clicar em "Adicionar ao carrinho".
3. Clicar em "Carrinho", no topo da página.
4. No campo "Calcular frete", digitar `abcdefgh`.
5. Clicar no botão "Calcular frete".

**Resultado esperado:**
A loja mostra a mensagem "CEP inválido" e não calcula nenhum frete.

**Resultado real:**
A loja mostra "R$ 35,00 · entrega em 8 dias úteis (Lume Envios)" e soma R$ 35,00 ao total do carrinho.

**Print:**
_[print do quadro "Calcular frete" com abcdefgh digitado e o valor R$ 35,00 aparecendo]_

**Gravidade:** ☐ Crítica ☐ Alta ☒ Média ☐ Baixa

**Prioridade:** ☒ Alta ☐ Média ☐ Baixa

**Por que escolhi essa gravidade e essa prioridade:**
O cliente vê um frete e um total que não existem. Testei ir até o fim da compra com esse CEP e a loja recusou na confirmação, então ninguém paga o valor errado: por isso a gravidade é média. Mas o carrinho é uma das telas mais usadas da loja, então muita gente veria a informação errada: por isso a prioridade é alta.
