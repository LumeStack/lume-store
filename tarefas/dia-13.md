# Dia 13 · Casos de cupom e checkout

## Objetivo do dia

Escrever 5 casos de teste de cupom e checkout, fechando 20 casos na planilha.

## Roteiro do vídeo (≈ 7 min)

1. **O fim da compra é onde o dinheiro aparece (1 min).** "Cupom e checkout são as telas com mais conta. É onde o QA mais protege a empresa."
2. **Escreva a conta no esperado (3 min).** Fazer junto, na tela: camiseta R$ 49,90, cupom de 10%, frete R$ 15,90. "Desconto = R$ 4,99. Total = 49,90 − 4,99 + 15,90 = R$ 60,81." "Seu esperado não é 'total correto'. É o número."
3. **Conferir em todas as telas (2 min).** "O mesmo valor aparece no carrinho, no resumo do checkout, na confirmação e em 'Meus pedidos'. Um bom caso diz em qual tela olhar." Não precisa ser um caso por tela: pode ser um passo de conferência em cada uma.
4. **Tarefa (1 min).** 5 casos: cupons e checkout, sempre com a conta escrita. "Um deles eu quero de todo mundo: finalizar compra com cupom e conferir o total no resumo."

## Passo a passo

1. Na planilha, escreva 5 casos com as funcionalidades **Cupom** e **Checkout** (CT-16 em diante).
2. Um deles é obrigatório: **finalizar compra com cupom e conferir o total no resumo**. Use `BEMVINDO10`, escreva a conta no esperado e diga em quais telas o total deve aparecer igual: carrinho, resumo do pedido no checkout, confirmação e "Meus pedidos".
3. Para os outros 4, ideias:
   - aplicar `BEMVINDO10` e conferir o desconto;
   - aplicar `FRETEGRATIS` e conferir o frete;
   - aplicar um cupom que não existe;
   - finalizar compra com Pix, sem cupom;
   - tentar confirmar com o endereço incompleto.
4. Em cada caso com valor, escreva a conta completa no **Resultado esperado** (subtotal, desconto, frete e total).
5. Confira a numeração: CT-01 a CT-20.
6. Revise os 20 casos com uma pergunta: alguém que nunca viu a loja conseguiria executar só lendo?

## Entrega do dia

**20 casos de teste** na planilha, prontos para executar amanhã, incluindo o caso "finalizar compra com cupom e conferir o total no resumo".

## Se travar

Versão mínima: 3 casos novos (total de 18), e um deles tem que ser "finalizar compra com cupom e conferir o total no resumo". Amanhã é dia de executar e também de recuperar. Posta a dúvida no canal da turma e segue.
