# Dia 12 · Casos de frete e CEP

## Objetivo do dia

Escrever 5 casos de teste de frete, chegando a 15 casos na planilha.

## Roteiro do vídeo (≈ 7 min)

1. **Frete tem regra escrita (2 min).** Abrir a página de documentação da loja (link "Documentação da API de frete" no rodapé, ou /api-docs). Mostrar a tabela de faixas de CEP: cada região tem um valor e um prazo. "Agora você não precisa adivinhar o esperado: ele está escrito."
2. **Usar a documentação como fonte do esperado (2 min).** "O CEP começa com 2? A tabela diz o valor e o prazo. Esse é o seu resultado esperado." Mostrar também a seção que diz quais CEPs são válidos.
3. **Formatos de CEP (2 min).** Com hífen, sem hífen, curto, comprido, com letras, vazio. "Você já conhece um desses: é o seu defeito nº 1. Ele entra na planilha também."
4. **Tarefa (1 min).** 5 casos de frete: pelo menos 2 de regiões diferentes e pelo menos 2 de CEP inválido.

## Passo a passo

1. Abra https://lume-store-fawn.vercel.app/api-docs e leia a tabela de faixas de CEP e a parte que explica quais CEPs são válidos.
2. Na planilha, escreva 5 casos com a funcionalidade **Frete** (CT-11 em diante). Ideias:
   - CEP válido de São Paulo (`01310-100`);
   - CEP válido de outra região (escolha um pela tabela);
   - CEP com letras (o seu defeito nº 1: coloque o número dele na coluna **Defeito nº**);
   - CEP com número a menos;
   - CEP vazio.
3. No esperado dos CEPs válidos, use o valor e o prazo da tabela (para 1 produto leve).
4. No esperado dos inválidos, use a mensagem que a documentação indica.

## Entrega do dia

**15 casos de teste** na planilha.

## Se travar

Versão mínima: 3 casos novos (total de 13). Posta a dúvida no canal da turma e segue para o dia 13.
