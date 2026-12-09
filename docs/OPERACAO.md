# Operação da Lume Store

## Limpeza semanal (automática)

- Contas, sessões, carrinhos e pedidos ficam guardados por semana.
- Toda **segunda-feira à 00h (horário de Brasília)** a loja passa a usar uma semana nova e vazia. Os dados da semana anterior deixam de aparecer e são apagados sozinhos pelo Redis em até 15 dias.
- Não precisa de cron nem de botão.
- As contas de teste padrão funcionam sempre:
  - `ana@lumestore.test` / `lume1234`
  - `bruno@lumestore.test` / `lume1234`
  - Elas são compartilhadas por todo mundo. Oriente cada aluno a criar a própria conta.
- Produtos, preços, estoques e cupons ficam no código (`src/lib/catalogo.ts` e `src/lib/cupons.ts`) e nunca mudam com o uso. Não precisam de reset.

## Limpeza manual (quando precisar zerar no meio da semana)

```powershell
curl.exe -X POST -H "Authorization: Bearer SUA_CRON_SECRET" https://endereco-da-loja/api/admin/limpar
```

Resposta esperada: `{"ok":true,"chavesApagadas":123}`. Todo mundo é deslogado e as contas criadas na semana somem.

## Ajustes de comportamento

Alguns comportamentos da loja são controlados por ajustes em `src/config/ajustes.ts` (ids `a01` a `a09`). Todos começam ligados.

Para desligar um ou mais sem mexer no código:

1. Vercel → projeto → **Settings → Environment Variables**.
2. Crie (ou edite) `AJUSTES_DESLIGADOS` com os ids separados por vírgula, por exemplo `a04,a07`. Use `todos` para desligar todos.
3. **Deployments → ⋯ → Redeploy**.

Para ligar de novo, tire o id da variável (ou apague a variável) e faça Redeploy.

## Limites de uso

- API de frete e login/cadastro: 120 chamadas por minuto por IP (configurável com `LIMITE_FRETE_POR_MINUTO` e `LIMITE_CONTA_POR_MINUTO`). Uma turma inteira pode sair pelo mesmo IP; se aparecer "Muitas requisições", aumente o número e faça Redeploy.
- Redis gratuito do Upstash: confira o consumo no painel do Upstash. Cada página aberta usa de 2 a 5 comandos.

## Se algo der errado

- **Loja fora do ar:** Vercel → Deployments → abra o último deploy e veja os logs. Para voltar uma versão, clique em **⋯ → Promote to Production** num deploy anterior.
- **Ninguém consegue entrar / carrinho some:** confira se `KV_REST_API_URL` e `KV_REST_API_TOKEN` existem em Settings → Environment Variables.
