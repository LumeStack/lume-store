# Dia 16 · Postman: a primeira chamada

## Objetivo do dia

Chamar a API de frete pelo Postman, sem a tela da loja, com um CEP válido e um inválido.

## Roteiro do vídeo (≈ 9 min)

1. **Por que testar sem a tela (1 min).** "Ontem você viu que a tela pode esconder o que a API faz. No Postman você fala direto com a API, sem intermediário."
2. **Instalar e criar conta (1 min).** Mostrar o site do Postman e a versão para computador. "Também dá para usar no navegador."
3. **Montar a primeira chamada (4 min).** Ao vivo:
   - método **POST**;
   - endereço `https://lume-store-fawn.vercel.app/api/frete`;
   - aba **Body** → **raw** → **JSON**;
   - corpo com CEP e peso;
   - **Send**.
   Mostrar o status 200 e a resposta.
4. **Agora errado (2 min).** Trocar o CEP por `abcdefgh`. Status 400, "CEP inválido". "Repara: mesma coisa que você viu no DevTools ontem."
5. **Salvar em coleção (1 min).** "Coleção é uma pasta de chamadas. Você vai entregar a sua no portfólio."

## Passo a passo

1. Baixe o Postman em https://www.postman.com/downloads/ e crie uma conta gratuita (ou use a versão web, em https://web.postman.co).
2. Clique em **New** → **Collection**. Dê o nome `Lume Store - Frete`.
3. Dentro da coleção, clique em **Add a request** (ou nos três pontinhos → **Add request**). Nome: `Frete - CEP válido`.
4. Ao lado do endereço, troque **GET** por **POST**.
5. No endereço, cole: `https://lume-store-fawn.vercel.app/api/frete`
6. Clique na aba **Body** → marque **raw** → no menu do lado, escolha **JSON**.
7. Cole o corpo:
   ```json
   { "cep": "01310100", "pesoGramas": 500 }
   ```
8. Clique em **Send**. Veja embaixo o **Status** e a resposta. Clique em **Save**.
9. Crie mais duas requisições do mesmo jeito (dica: botão direito na requisição → **Duplicate**):
   - `Frete - CEP inválido`, com `"cep": "abcdefgh"`;
   - `Frete - Sem peso`, com só `{ "cep": "01310100" }`.
10. Envie cada uma e salve. Tire print de uma delas mostrando o status e a resposta.

## Entrega do dia

**Coleção `Lume Store - Frete` com 3 requisições** salvas: Frete - CEP válido, Frete - CEP inválido e Frete - Sem peso.

## Se travar

Versão mínima: uma requisição com CEP válido funcionando (status 200). Posta a dúvida no canal da turma e segue para o dia 17.
