# Lume Store

Loja online fictícia da LumeStack, feita para praticar testes de software. Não use dados reais.

- Catálogo, busca, cadastro, login, carrinho, frete, cupom, checkout simulado e meus pedidos.
- API pública de frete: `POST /api/frete` (documentação em `/api-docs`).
- Os dados de contas, carrinhos e pedidos são apagados toda semana. As contas de teste padrão voltam automaticamente.

## Rodar no seu computador

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Sem configurar nada, os dados ficam em memória e somem quando o servidor para.

## Testes

```bash
npx playwright install chromium
npm test
```

Para rodar contra a loja publicada:

```bash
BASE_URL=https://endereco-da-loja npm test
```
