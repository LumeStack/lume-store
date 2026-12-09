# Plano de teste: compra completa na Lume Store

**Autora:** Joana Exemplo · **Data:** 19/01/2027 · **Versão:** 1

## 1. Objetivo

Verificar se uma pessoa consegue criar conta, montar o carrinho, calcular o frete, usar cupom e finalizar a compra sem erros de valor, tanto no computador quanto no celular.

## 2. O que vou testar (escopo)

- Cadastro e login.
- Busca e página de produto.
- Carrinho: adicionar, alterar e remover produtos.
- Cálculo de frete pelo CEP.
- Cupons de desconto.
- Checkout (endereço e pagamento) e tela de pedido confirmado.
- "Meus pedidos".
- API de frete (`POST /api/frete`), pelo Postman.

## 3. O que NÃO vou testar (fora do escopo)

- Pagamento real: a loja é de treino e não cobra nada.
- Velocidade da loja com muitos acessos ao mesmo tempo (teste de carga): precisa de ferramenta e autorização específicas.
- Outros navegadores além do Chrome: fica para uma próxima rodada por falta de tempo.

## 4. Onde vou testar (ambiente)

| Item | Valor |
|---|---|
| Site | https://lume-store-fawn.vercel.app |
| Aparelhos e navegadores | Chrome no notebook (Windows); Chrome no celular Android |
| Contas de teste | Uma conta criada por mim e a conta padrão ana@lumestore.test |
| Ferramentas | Planilha de casos de teste, Postman, DevTools do Chrome |

## 5. Como vou testar (abordagem)

- ☒ **Caminho feliz:** fazer uma compra completa com dados corretos, do cadastro ao "Meus pedidos".
- ☒ **Dados inválidos:** CEP com letras, campos vazios, cupom que não existe.
- ☒ **Limites:** valores mínimos e máximos nos campos de número e de texto.
- ☒ **Celular:** repetir o caminho feliz no celular e conferir se tudo cabe na tela.
- ☒ **API:** testar a API de frete com CEP válido, inválido e sem peso.

## 6. Riscos (o que mais me preocupa)

| Risco | Por que preocupa | O que vou fazer |
|---|---|---|
| Valor errado no total | Cliente paga diferente do anunciado | Conferir a conta (subtotal − desconto + frete) em cada tela |
| Frete calculado para CEP inválido | Pedido impossível de entregar | Testar CEPs válidos e inválidos |
| Cupom aplicado indevidamente | Perda de dinheiro para a loja | Testar cupons válidos e inválidos |

## 7. Quando o teste termina (critério de saída)

- Todos os casos da planilha executados no computador; os casos do caminho feliz também no celular.
- Todo defeito encontrado registrado com passos, esperado, real e print.

## 8. O que vou entregar

- ☒ Planilha de casos de teste com o resultado de cada um
- ☒ Registros de defeito
- ☒ Resumo final: quantos casos passaram, quantos falharam, principais riscos
