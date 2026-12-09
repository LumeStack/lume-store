# Exemplo: checklist aplicado a um registro (antes e depois)

## Antes: a primeira versão do defeito nº 1

> **Título:** Frete com problema
>
> **Passos:** coloquei um CEP errado e calculei o frete.
>
> **Esperado:** dar erro.
>
> **Real:** deu frete.

### Revisão com o checklist

| Parte | Está ok? | O que falta |
|---|---|---|
| 1. Título | ❌ | Não diz onde (carrinho) nem o que acontece (calcula R$ 35,00 para CEP com letras). "Problema" não explica nada. |
| 2. Passos | ❌ | Não diz qual CEP foi digitado, nem que precisa estar logada e com produto no carrinho. "CEP errado" pode ser qualquer coisa. |
| 3. Esperado | ❌ | "Dar erro" é vago. Qual mensagem? |
| 4. Real | ❌ | Não diz o valor nem o prazo que apareceram. Não tem print. |
| Gravidade e prioridade | ❌ | Não foram marcadas. |
| Teste do "aqui funcionou" | ❌ | Quem for corrigir vai digitar um CEP qualquer, ver que funciona e responder "aqui funcionou". |

## Depois: a versão revisada

> **Título:** Carrinho calcula frete de R$ 35,00 quando o CEP tem letras, em vez de mostrar "CEP inválido"
>
> **Antes de começar:** estar logada e ter 1 produto no carrinho.
>
> **Passos:**
> 1. Entrar na loja com a minha conta.
> 2. Abrir o produto "Camiseta Básica de Algodão" e clicar em "Adicionar ao carrinho".
> 3. Clicar em "Carrinho".
> 4. No campo "Calcular frete", digitar `abcdefgh`.
> 5. Clicar em "Calcular frete".
>
> **Esperado:** a loja mostra "CEP inválido" e não calcula frete.
>
> **Real:** a loja mostra "R$ 35,00 · entrega em 8 dias úteis" e soma R$ 35,00 ao total. _[print]_
>
> **Gravidade:** Média · **Prioridade:** Alta

### Revisão com o checklist

| Parte | Está ok? |
|---|---|
| 1. Título | ✅ Diz onde (carrinho), o que (frete de R$ 35,00) e quando (CEP com letras). |
| 2. Passos | ✅ Numerados, com pré-condição e o CEP exato. |
| 3. Esperado | ✅ Mensagem concreta: "CEP inválido". |
| 4. Real | ✅ Valor, prazo e print. |
| Gravidade e prioridade | ✅ Marcadas e explicadas. |
| Teste do "aqui funcionou" | ✅ Qualquer pessoa digita `abcdefgh` e vê o mesmo resultado. |

O registro completo está em [registro-de-defeito.md](registro-de-defeito.md).
