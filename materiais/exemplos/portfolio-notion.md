# Exemplo de portfólio (Notion)

> Pessoa fictícia, criada para o exemplo. Use como referência de tom e organização; o seu portfólio tem que mostrar o **seu** trabalho, com os seus 5 defeitos.

---

# Joana Exemplo · QA

📧 joana.exemplo@exemplo.com · 🔗 linkedin.com/in/joana-exemplo

## Apresentação

Passei seis anos atendendo clientes em loja e no SAC. Boa parte do meu trabalho era ouvir "o site não deixou eu comprar" e descobrir o que tinha acontecido. Percebi que eu gostava mais de investigar o problema do que de pedir desculpas por ele, e foi assim que cheguei em QA. Hoje eu planejo testes, escrevo casos, encontro defeitos e explico cada um de um jeito que o time consegue corrigir sem precisar me perguntar nada.

**Projeto:** teste completo da Lume Store, loja de treino da LumeStack (https://lume-store-fawn.vercel.app) · janeiro de 2027

| O que eu fiz | Números |
|---|---|
| Plano de teste | 1 plano de 2 páginas |
| Casos de teste | 16 escritos · 15 passaram · 1 falhou |
| Defeitos | registros completos, com print |
| Testes de API | 11 requisições no Postman com verificações automáticas |

**Ferramentas:** Google Planilhas · Postman · DevTools do Chrome · Notion

## Defeitos

Encontrei os defeitos testando fora do caminho feliz: dados inválidos, campos vazios e valores no limite. Todos os registros têm passos, resultado esperado, resultado real, print, gravidade e prioridade.

### Defeito em destaque: carrinho calcula frete de R$ 35,00 quando o CEP tem letras, em vez de mostrar "CEP inválido"

- **Passos para reproduzir:** com 1 produto no carrinho, digitar `abcdefgh` no campo do CEP e clicar em "Calcular frete".
- **Resultado esperado:** mensagem "CEP inválido", sem frete.
- **Resultado real:** a loja mostra R$ 35,00 em 8 dias úteis e soma ao total.
- **Gravidade / prioridade:** Média / Alta
- _[print]_

Um detalhe que eu gostei de descobrir: abrindo o DevTools, a API respondeu certo ("CEP inválido", status 400). Quem inventa o valor é a tela. Coloquei isso no registro para o time saber onde procurar.

_[Subpágina "Defeitos" com todos os registros completos]_

## Plano de teste

Planejei antes de clicar: o objetivo foi garantir que uma pessoa consegue comprar do cadastro até "Meus pedidos" sem erro de valor, no computador e no celular. Deixei de fora pagamento real e teste de carga. O maior risco que apontei foi o total da compra: cupom e frete mexem no valor em várias telas.

_[Subpágina "Plano de teste" com o plano completo]_

## Casos de teste

Escrevi 16 casos cobrindo a compra inteira e executei todos: 15 passaram e 1 falhou, que virou registro de defeito.

| Funcionalidade | Casos |
|---|---|
| Cadastro e login | 3 |
| Busca | 2 |
| Carrinho | 2 |
| Frete | 3 |
| Cupom | 3 |
| Checkout e Meus pedidos | 3 |

_[Planilha no Google Planilhas, com "qualquer pessoa com o link pode ver"]_

## Testes de API

A tela do carrinho calcula o frete chamando uma API. Testei essa API direto no Postman, sem a tela: 11 requisições, com CEP válido, CEP inválido, peso ausente e peso fora do limite. Cada requisição tem verificações automáticas de status e de resposta.

- _[Print do Run collection com o resultado das verificações]_
- _[Arquivo da coleção exportada do Postman]_

---

**O que eu aprendi:** no começo eu escrevia "deu erro" e achava suficiente. Aprendi que um bom registro é aquele em que ninguém precisa me perguntar nada: o CEP exato, o valor que apareceu, o print. Também aprendi a escrever o resultado esperado antes de testar; quando eu escrevia depois, eu acabava aceitando o que a tela mostrava.

**Formação:** Experiência QA, LumeStack · 2027 · Técnico em Administração · 2016
