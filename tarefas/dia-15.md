# Dia 15 · API explicada pelo frete

## Objetivo do dia

Entender o que é uma API usando o cálculo do frete e encontrar a chamada da API no DevTools do navegador, sem programar nada.

## Roteiro do vídeo (≈ 9 min)

1. **A analogia do restaurante (2 min).** "A tela é o salão. A cozinha é o servidor. A API é o garçom: leva o pedido e traz o prato. Quando você clica em 'Calcular frete', a tela manda um pedido para a API: 'CEP tal, peso tal'. A API responde: 'valor tal, prazo tal'."
2. **Pedido e resposta (2 min).** Mostrar na tela de /api-docs: o que vai (CEP e peso) e o que volta (cep, valor, prazo, transportadora). Explicar o **status**: 200 é "deu certo", 400 é "você mandou algo errado".
3. **Abrir o DevTools ao vivo (3 min).** No computador: botão direito → **Inspecionar** → aba **Network** (Rede). Calcular o frete e mostrar a linha `frete` aparecendo. Clicar nela: **Payload** é o que a tela mandou; **Response** é o que a API respondeu.
4. **O gancho (1 min).** Calcular o frete com `abcdefgh`. "Olha a API: status 400, 'CEP inválido'. Ela respondeu certo! Agora olha a tela: R$ 35,00. Quem inventou o valor foi a tela." "Isso muda o seu registro: agora você sabe onde está o defeito."
5. **Por que QA precisa disso (1 min).** "Na vaga, testar API aparece em quase toda descrição. E você acabou de ver uma, sem escrever uma linha de código."

## Passo a passo

> Hoje precisa ser no computador. O DevTools não existe no navegador do celular.

1. Leia a página de documentação: https://lume-store-fawn.vercel.app/api-docs
2. Entre na loja, coloque um produto no carrinho e abra o **Carrinho**.
3. Abra o DevTools: botão direito em qualquer lugar da página → **Inspecionar** (ou tecla `F12`).
4. Clique na aba **Network** (pode aparecer como **Rede**). Se não aparecer, clique em `>>` para ver mais abas.
5. Na loja, digite `01310-100` e clique em **Calcular frete**.
6. Na lista do Network, clique na linha **frete**.
7. Veja as abas:
   - **Headers** (Cabeçalhos): o endereço chamado e o **Status Code**.
   - **Payload**: o que a tela mandou.
   - **Response** (Resposta): o que a API respondeu.
8. Tire um print mostrando o Payload e a Response.
9. Repita com o CEP `abcdefgh` e compare a resposta da API com o que aparece na tela.
10. Escreva, com as suas palavras, 3 a 5 linhas explicando o que aconteceu nas duas chamadas.

## Entrega do dia

**Print do DevTools com a explicação** do pedido e da resposta. Bônus: acrescente ao seu defeito nº 1 a informação de que a API responde 400 e o valor vem da tela.

## Se travar

Versão mínima: o print da aba Network com a linha `frete` aparecendo e uma frase dizendo o que ela é. Posta a dúvida no canal da turma e segue para o dia 16.
