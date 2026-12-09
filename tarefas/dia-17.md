# Dia 17 · Testes de API com as verificações prontas

## Objetivo do dia

Rodar cerca de 8 testes de API com verificações automáticas e registrar o defeito que a API esconde.

## Roteiro do vídeo (≈ 9 min)

1. **De chamada a teste (2 min).** "Ontem você chamou e olhou a resposta com os seus olhos. Teste de API é quando o Postman confere sozinho: 'o status é 400?', 'veio a mensagem certa?'. Verde passou, vermelho falhou."
2. **Importar a coleção pronta (2 min).** Mostrar o Import com os dois arquivos e a escolha do ambiente "Lume Store". "As verificações já estão escritas. Você não programa nada: só troca valores."
3. **Rodar e ler o resultado (2 min).** Send numa requisição, aba **Test Results**. Depois **Run collection** para rodar tudo de uma vez.
4. **A pasta "Seus testes" (2 min).** "A coleção testa o óbvio. O defeito está onde ninguém olhou. Lê a documentação de novo, presta atenção em **quais CEPs são válidos**, e escolhe um que deveria ser recusado. Lembra do dia 4: limite."
5. **Registrar defeito de API (1 min).** "Os passos são a requisição: método, endereço e corpo. O real é o status e a resposta. O print é o Postman com o vermelho."

## Passo a passo

1. Baixe os dois arquivos da pasta [materiais/modelos/postman](../materiais/modelos/postman/) (abra cada um no GitHub e clique em "Download raw file"). Leia também o [README da pasta](../materiais/modelos/postman/README.md).
2. No Postman, clique em **Import** e arraste os dois arquivos.
3. No canto superior direito, escolha o ambiente **Lume Store**.
4. Abra a coleção **Lume Store · API de frete** e rode as pastas **1** e **2**: clique em cada requisição → **Send** → aba **Test Results**. Tudo deve ficar verde.
5. Releia https://lume-store-fawn.vercel.app/api-docs, principalmente a parte que diz quais CEPs são válidos.
6. Na pasta **3. Seus testes**, abra **Seu teste: um CEP que deveria ser recusado**. No **Body**, troque `COLOQUE_O_CEP_AQUI` por um CEP que, pela documentação, deveria ser recusado. Clique em **Send**.
7. Repita com outros CEPs: dentro da faixa, fora dela, nas pontas. Use **Duplicate** para guardar cada tentativa.
8. Faça o mesmo com **Seu teste: um CEP que deveria funcionar**, usando CEPs de regiões diferentes e conferindo o valor com a tabela.
9. Quando alguma verificação ficar **vermelha**, tire print e registre o defeito: **defeito nº 5**.

## Entrega do dia

Cerca de **8 testes de API** executados (print do **Test Results** ou do **Run collection**) + **defeito nº 5** registrado.

## Se travar

Versão mínima: importe a coleção, rode as pastas 1 e 2 e tire print do resultado verde. Posta a dúvida no canal da turma e segue para o dia 18.
