# Lume Store

Loja online fictícia da LumeStack, feita para praticar testes de software. Não use dados reais.

- Catálogo, busca, cadastro, login, carrinho, frete, cupom, promoções, checkout simulado e meus pedidos.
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

## Publicar e operar

- [docs/DEPLOY.md](docs/DEPLOY.md): passo a passo para publicar na Vercel com Redis.
- [docs/OPERACAO.md](docs/OPERACAO.md): limpeza semanal e manual, ajustes, limites e o que fazer se algo der errado.
- [docs/CREDITOS-FOTOS.md](docs/CREDITOS-FOTOS.md): origem e fotógrafos das fotos dos produtos (Pexels).
