# Como publicar a Lume Store na Vercel

Tempo: uns 20 minutos. Custo: zero (plano Hobby da Vercel + plano gratuito do Upstash Redis).

## Antes de começar

- O código precisa estar no GitHub em `LumeStack/lume-store`.
- Você vai usar a conta do GitHub que tem acesso à organização LumeStack.

## 1. Criar o projeto na Vercel

1. Abra https://vercel.com e clique em **Sign Up** (ou **Log In**). Escolha **Continue with GitHub**.
2. Se perguntar o plano, escolha **Hobby**.
3. No painel, clique em **Add New… → Project**.
4. Em **Import Git Repository**, procure `lume-store`.
   - Se a organização LumeStack não aparecer, clique em **Adjust GitHub App Permissions**, escolha **LumeStack** e libere o repositório `lume-store`.
5. Clique em **Import**.
6. Na tela de configuração, não mude nada: a Vercel reconhece o Next.js sozinha. Clique em **Deploy**.
7. Espere terminar (2 a 3 minutos). A loja já abre, mas os dados ainda ficam em memória e somem a toda hora. O passo 2 resolve isso.

## 2. Ligar o Redis (onde ficam contas, carrinhos e pedidos)

1. No projeto, abra a aba **Storage**.
2. Clique em **Create Database** e escolha **Upstash for Redis** (fica em *Marketplace Database Providers*).
3. Aceite os termos do Upstash, escolha o plano **Free** e a região **São Paulo (sa-east-1)**. Confira o limite gratuito mostrado na tela.
4. Dê um nome (ex.: `lume-store`) e clique em **Create**.
5. Na tela seguinte, conecte ao projeto `lume-store`, marcando os ambientes **Production** e **Preview**. Clique em **Connect**.
6. Confirme em **Settings → Environment Variables** que existem `KV_REST_API_URL` e `KV_REST_API_TOKEN`.

## 3. Criar a chave de limpeza manual

1. Gere um texto aleatório longo. No PowerShell:
   ```powershell
   -join ((48..57 + 65..90 + 97..122) | Get-Random -Count 40 | ForEach-Object { [char]$_ })
   ```
2. Em **Settings → Environment Variables**, crie `CRON_SECRET` com esse texto (ambientes Production e Preview). Guarde o valor num lugar seguro.

## 4. Publicar de novo com as variáveis

1. Aba **Deployments** → no último deploy, clique em **⋯ → Redeploy**.
2. Quando terminar, clique em **Visit**. Esse é o endereço da loja (algo como `https://lume-store-xxxx.vercel.app`).
3. Para um endereço mais bonito: **Settings → Domains**. Dá para trocar o nome `.vercel.app` ou ligar um domínio próprio.

## 5. Conferir se está tudo certo

No seu computador, dentro da pasta `lume-store`:

```powershell
$env:BASE_URL = "https://endereco-da-loja"
npx playwright test
```

Todos os testes devem passar (o teste de limpeza com chave é pulado contra a loja publicada).

## Deploys seguintes

Todo `git push` na branch `main` publica sozinho. Não precisa fazer nada na Vercel.
