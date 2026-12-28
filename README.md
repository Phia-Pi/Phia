# Phia Pi Matemática

Portal educacional para o 6º ao 9º ano do Ensino Fundamental e a 1ª à 3ª série do Ensino Médio, com conteúdos teóricos, planos de aula, listas de exercícios, testes e avaliações em PDF e Word (.docx e .doc).

## Organização

As áreas e os conteúdos em `catalogo.js` constituem uma proposta inicial editável, não uma grade curricular oficial. O catálogo organiza anos e séries, áreas da Matemática e conteúdos.

## Adicionar arquivos PDF e Word

1. Acesse `materiais/<ano-ou-serie>/<area>/<conteudo>/`.
2. Envie apostilas ou resumos à pasta `conteudo`, planos de aula à pasta `planos-de-aula`, listas à pasta `exercicios`, testes à pasta `testes` e avaliações à pasta `avaliacoes`.
3. Faça commit na branch `main`. O índice dos arquivos PDF e Word será atualizado automaticamente na publicação por GitHub Actions.

Exemplos:
- `materiais/6-ano/numeros/fracoes/conteudo/Resumo - Frações.pdf`
- `materiais/6-ano/numeros/fracoes/conteudo/Resumo - Frações.docx`

Os arquivos podem ser enviados nos dois formatos, inclusive na mesma pasta. Cada categoria apresenta duas áreas separadas — PDF e Word — inclusive quando não há arquivos. O site identifica o formato e lista cada arquivo na área correspondente, oferecendo o download. As extensões .docx e .doc são reconhecidas; arquivos temporários do Word são ignorados.

Use somente arquivos autorizados para publicação pública.

Novos conteúdos podem ser adicionados ao catálogo. Execute `node scripts/preparar_pastas.cjs` para preparar suas pastas. Para testar localmente, execute `node scripts/testar.cjs` e `python3 scripts/testar_indice.py`. Para atualizar o índice, execute `python3 scripts/gerar_indice.py` e abra `index.html`. Esses testes usam arquivos fictícios apenas em memória ou em uma pasta temporária; não publicam materiais de exemplo.

## Pesquisa

A pesquisa aceita nomes de etapas de ensino, anos e séries, áreas, assuntos e nomes de arquivos. Também reconhece PDF, Word e as categorias dos materiais quando houver arquivos cadastrados. Acentos e diferenças de maiúsculas/minúsculas não impedem a busca.

## Publicar

Em Settings → Pages, selecione GitHub Actions como fonte. Em Actions, execute o fluxo Publicar portal de Matemática caso necessário.
Endereço: https://phia-pi.github.io/Phia/
