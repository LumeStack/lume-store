# Exemplo de portfólio (Notion)

> Pessoa fictícia, criada para o exemplo. Use como referência de tom e organização; o seu portfólio tem que mostrar o **seu** trabalho.

---

# Joana Exemplo · QA

Analista de testes em formação, vinda de 6 anos de atendimento ao cliente no varejo.

📧 joana.exemplo@exemplo.com · 🔗 linkedin.com/in/joana-exemplo

## Sobre mim

Passei seis anos atendendo clientes em loja e no SAC. Boa parte do meu trabalho era ouvir "o site não deixou eu comprar" e descobrir o que tinha acontecido. Percebi que eu gostava mais de investigar o problema do que de pedir desculpas por ele, e foi assim que cheguei em QA. Hoje eu planejo testes, escrevo casos, encontro defeitos e explico cada um de um jeito que o time consegue corrigir sem precisar me perguntar nada.

## O que eu sei fazer

- Escrever plano de teste com escopo, riscos e critério de saída
- Escrever e executar casos de teste em planilha
- Registrar defeitos com passos, esperado, real, print, gravidade e prioridade
- Testar API no Postman, com verificações automáticas
- Investigar requisições com o DevTools do navegador
- Testar em celular

## Projeto: teste completo de uma loja online

**Loja testada:** Lume Store, loja de treino da LumeStack (https://lume-store-fawn.vercel.app)
**Período:** janeiro de 2027
**Meu papel:** planejei, escrevi os casos, executei e registrei os defeitos sozinha.

### O que eu fiz

| Etapa | Entrega |
|---|---|
| Planejamento | Plano de teste de 2 páginas (subpágina) |
| Casos de teste | 16 casos escritos (subpágina com a planilha) |
| Execução | 16 executados · 15 passaram · 1 falhou |
| Defeitos | Registros completos, com print (subpágina) |
| API | 11 requisições testadas no Postman, com verificações automáticas |
| Celular | Caminho feliz completo no Chrome do Android |

### Um defeito que eu encontrei

**Carrinho calcula frete de R$ 35,00 quando o CEP tem letras, em vez de mostrar "CEP inválido"**

- **Passos:** com 1 produto no carrinho, digitar `abcdefgh` no campo "Calcular frete" e clicar em "Calcular frete".
- **Esperado:** mensagem "CEP inválido", sem frete.
- **Real:** a loja mostra R$ 35,00 em 8 dias úteis e soma ao total.
- **Gravidade / prioridade:** Média / Alta
- _[print]_

Um detalhe que eu gostei de descobrir: abrindo o DevTools, a API respondeu certo ("CEP inválido", status 400). Quem inventa o valor é a tela. Coloquei isso no registro para o time saber onde procurar.

### O que eu aprendi

No começo eu escrevia "deu erro" e achava suficiente. Aprendi que um bom registro é aquele em que ninguém precisa me perguntar nada: o CEP exato, o valor que apareceu, o print. Também aprendi a escrever o resultado esperado antes de testar; quando eu escrevia depois, eu acabava aceitando o que a tela mostrava.

## Ferramentas

Google Planilhas · Postman · DevTools do Chrome · Notion

## Formação

- **Experiência QA**, LumeStack · 2027
- Técnico em Administração · 2016
