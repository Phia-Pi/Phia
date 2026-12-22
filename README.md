# Phia Pi Matemática

Portal educacional para o 6º ao 9º ano do Ensino Fundamental e a 1ª à 3ª série do Ensino Médio, com conteúdos teóricos, planos de aula, listas de exercícios, testes e avaliações em PDF.

## Organização

As áreas e os conteúdos em `catalogo.js` constituem uma proposta inicial editável, não uma grade curricular oficial. O catálogo organiza anos e séries, áreas da Matemática e conteúdos.

## Adicionar PDFs

1. Acesse `materiais/<ano-ou-serie>/<area>/<conteudo>/`.
2. Envie apostilas ou resumos à pasta `conteudo`, planos de aula à pasta `planos-de-aula`, listas à pasta `exercicios`, testes à pasta `testes` e avaliações à pasta `avaliacoes`.
3. Faça commit na branch `main`. O índice dos PDFs será atualizado automaticamente na publicação por GitHub Actions.

Exemplo: `materiais/6-ano/numeros/fracoes/conteudo/Resumo - Frações.pdf`.

Use somente arquivos autorizados para publicação pública.

Novos conteúdos podem ser adicionados ao catálogo. Execute `node scripts/preparar_pastas.cjs` para preparar suas pastas. Para testar localmente, execute `python3 scripts/gerar_indice.py`, depois abra `index.html`.

## Publicar

Em Settings → Pages, selecione GitHub Actions como fonte. Em Actions, execute o fluxo Publicar portal de Matemática caso necessário.
Endereço: https://phia-pi.github.io/Phia/
