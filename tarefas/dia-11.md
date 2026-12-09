# Dia 11 · Casos de cadastro e login

## Objetivo do dia

Escrever 5 casos de teste de cadastro e login, chegando a 10 casos na planilha.

## Roteiro do vídeo (≈ 6 min)

1. **A porta de entrada (1 min).** "Se a pessoa não consegue criar conta, ela não compra nada. E se a loja aceita qualquer coisa no cadastro, depois não consegue falar com o cliente."
2. **O que tem para testar (2 min).** Mostrar os campos do cadastro (nome, e-mail, senha) e do login. Para cada campo: o que é um valor válido? O que é inválido? "E-mail tem um formato. Qual é? O que acontece se faltar um pedaço?"
3. **Casos positivos e negativos (2 min).** "Positivo: dado certo, deve funcionar. Negativo: dado errado, deve ser recusado com mensagem clara." Bons planos têm dos dois.
4. **Dica de dados (1 min).** "Para cadastro, use e-mails inventados como `teste1@exemplo.com`, `teste2@exemplo.com`. Cada cadastro precisa de um e-mail novo."

## Passo a passo

1. Abra a loja deslogada e olhe as telas **Criar conta** e **Entrar**. Anote os campos e as regras que aparecem (ex.: "mínimo 6 caracteres").
2. Na planilha, escreva 5 casos com as funcionalidades **Cadastro** e **Login**, continuando a numeração (CT-06 em diante). Ideias:
   - criar conta com dados válidos;
   - criar conta com um campo vazio;
   - criar conta com senha curta;
   - criar conta com e-mail em formato errado;
   - criar conta com e-mail que já existe;
   - entrar com senha errada;
   - entrar e sair da conta.
3. Coloque em **Dados de teste** exatamente o que você vai digitar.
4. No esperado, escreva a mensagem que a loja deveria mostrar ou a tela para onde ela deveria levar.

## Entrega do dia

**10 casos de teste** na planilha (5 do carrinho + 5 de cadastro e login).

## Se travar

Versão mínima: 3 casos novos (total de 8). Posta a dúvida no canal da turma e segue para o dia 12.
