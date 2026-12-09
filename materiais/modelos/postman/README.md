# Coleção do Postman: API de frete da Lume Store

Dois arquivos:

- `lume-store-frete.postman_collection.json`: as requisições, já com as verificações prontas.
- `lume-store.postman_environment.json`: o endereço da loja (variável `baseUrl`).

## Como importar

1. Baixe os dois arquivos (no GitHub: abra o arquivo e clique no botão de download, "Download raw file").
2. Abra o Postman e clique em **Import** (canto superior esquerdo).
3. Arraste os dois arquivos para a janela e clique em **Import**.
4. No canto superior direito, onde está escrito "No environment", escolha **Lume Store**.

## Como usar

1. Na barra da esquerda, abra a coleção **Lume Store - Frete**.
2. Clique em uma requisição e depois em **Send**.
3. Embaixo, abra a aba **Test Results**: verde é verificação que passou, vermelho é verificação que falhou.
4. Quer ver o que cada verificação confere? Na requisição, abra a aba **Scripts** → **Post-response**. Você não precisa mexer ali.

Para rodar tudo de uma vez: clique nos três pontinhos da coleção → **Run collection** → **Run**.

## As três pastas

| Pasta | O que tem |
|---|---|
| 1. Casos que devem funcionar | CEP e peso corretos. Tudo deve ficar verde. |
| 2. Casos que devem ser recusados | Dados errados que a API precisa recusar com status 400. Tudo deve ficar verde. |
| 3. Seus testes | Requisições com o corpo para você preencher. As verificações já estão prontas: você só escolhe o dado. |

Se alguma verificação ficar vermelha, você pode ter achado um defeito. Registre com o modelo de registro de defeito: o "passo a passo" é a requisição (método, endereço e corpo) e o "resultado real" é o status e a resposta que voltaram.

Documentação da API: https://lume-store-fawn.vercel.app/api-docs
