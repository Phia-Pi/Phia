const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),cat=fs.readFileSync(path.join(root,'catalogo.js'),'utf8'),app=fs.readFileSync(path.join(root,'assets','app.js'),'utf8');
const icons=fs.readFileSync(path.join(root,'assets','icons.js'),'utf8');
const I=vm.runInNewContext(icons+'\nPHIA_ICONS;');
const countIcons=html=>(html.match(/class="math-icon"/g)||[]).length;
const catalog=vm.runInNewContext(cat+'\nCATALOGO;');
const fixture={};
for(const tipo of ['conteudo','planos-de-aula','exercicios','testes','avaliacoes']){
  const base='materiais/6-ano/numeros/fracoes/'+tipo+'/';
  fixture['6-ano/numeros/fracoes/'+tipo]=[
    {titulo:({conteudo:'Resumo de teste','planos-de-aula':'Plano de aula exemplo',exercicios:'Exercício exemplo',testes:'Teste exemplo',avaliacoes:'Avaliação exemplo'})[tipo],url:base+'teste.pdf',formato:'PDF'},
    {titulo:'Resumo editável',url:base+'resumo.docx',formato:'DOCX'},
    {titulo:'Resumo Word antigo',url:base+'resumo-antigo.DOC'}
  ];
}
fixture['6-ano/numeros/fracoes/conteudo'].push({titulo:'Formato não aceito',url:'materiais/arquivo.zip',formato:'ZIP'});
const arquivos='const ARQUIVOS='+JSON.stringify(fixture)+';';
function render(hash){const page={innerHTML:'',querySelectorAll:()=>[]};const document={title:'',getElementById:id=>id==='page'?page:{addEventListener(){}},querySelectorAll:()=>[]};vm.runInNewContext(cat+'\n'+arquivos+'\n'+icons+'\n'+app,{document,location:{hash},window:{scrollTo(){},addEventListener(){}},URLSearchParams,encodeURIComponent,decodeURIComponent});return page.innerHTML}
assert.equal(catalog.length,7);
const home=render('#/');
assert.match(home,/Aprenda e explore a Matemática com a/);assert.match(home,/Desenvolva o raciocínio matemático e aprofunde seus conhecimentos/);assert.match(home,/Ensino Fundamental/);assert.match(home,/Ensino Médio/);
assert.equal(countIcons(home),catalog.length);
let areas=0,total=0;
for(const a of catalog){
 assert.ok(I.has('grade',a.id),a.id);
 assert.equal(countIcons(render('#/'+a.id)),1+a.materias.length);
 for(const m of a.materias){
  areas++;
  assert.ok(I.has('area',m.id),m.id);
  assert.equal(countIcons(render('#/'+a.id+'/'+m.id)),1+m.conteudos.length);
  for(const t of m.conteudos){
   assert.ok(I.has('topic',t[0]),t[0]);
   const content=render('#/'+a.id+'/'+m.id+'/'+t[0]);
   assert.equal(countIcons(content),6);
   assert.equal((content.match(/data-format="pdf"/g)||[]).length,5);
   assert.equal((content.match(/data-format="word"/g)||[]).length,5);
  }
 }
}
for(const k of ['conteudo','planos-de-aula','exercicios','testes','avaliacoes'])assert.ok(I.has('resource',k),k);
console.log('Ícones: '+catalog.length+' anos/séries, '+areas+' áreas, 5 tipos de material.');
for(const a of catalog){
 assert.ok(home.includes(a.titulo));
 assert.ok(render('#/'+a.id).includes(a.titulo+' do '+a.etapa));
 assert.ok(render('#/busca?q='+encodeURIComponent(a.titulo)).includes(a.materias[0].conteudos[0][1]));
 for(const m of a.materias){ assert.ok(render('#/'+a.id+'/'+m.id).includes(m.titulo));for(const t of m.conteudos){const html=render('#/'+a.id+'/'+m.id+'/'+t[0]); assert.ok(html.includes(t[1])&&html.includes('Conteúdos teóricos')&&html.includes('Planos de aula')&&html.includes('Listas de exercícios')&&html.includes('Testes')&&html.includes('Avaliações')); for(const tipo of ['conteudo','planos-de-aula','exercicios','testes','avaliacoes'])assert.ok(fs.existsSync(path.join(root,'materiais',a.id,m.id,t[0],tipo)));total++;}}
}
const formatos=render('#/6-ano/numeros/fracoes');
assert.match(formatos,/Abrir PDF/);
assert.match(formatos,/<span class="pdf-badge">DOCX<\/span>/);
assert.match(formatos,/<span class="pdf-badge">DOC<\/span>/);
assert.match(formatos,/Baixar Word/);

const pdfSection=formatos.match(/data-format="pdf">([\s\S]*?)<\/section>/)[1];
const wordSection=formatos.match(/data-format="word">([\s\S]*?)<\/section>/)[1];
assert.match(pdfSection,/materiais\/6-ano\/numeros\/fracoes\/conteudo\/teste.pdf/);
assert.doesNotMatch(pdfSection,/resumo.docx/);
assert.match(wordSection,/materiais\/6-ano\/numeros\/fracoes\/conteudo\/resumo.docx/);
assert.doesNotMatch(wordSection,/Abrir PDF/);
assert.match(render('#/7-ano/numeros/numeros-inteiros'),/Nenhum arquivo disponível/);
assert.doesNotMatch(formatos,/Formato não aceito/);
assert.match(formatos,/href="materiais\/6-ano\/numeros\/fracoes\/conteudo\/resumo.docx" download/);
assert.equal((formatos.match(/Abrir PDF ↗/g)||[]).length,5);
assert.equal((formatos.match(/Baixar Word ↓/g)||[]).length,10);
assert.match(render('#/busca?q=Word'),/Frações/);
assert.match(render('#/busca?q=Resumo%20edit%C3%A1vel'),/Frações/);
assert.match(render('#/6-ano/numeros/fracoes'),/Resumo de teste/);assert.match(render('#/6-ano/numeros/fracoes'),/Baixar/);
assert.match(render('#/busca?q=fracoes'),/Frações/);assert.match(render('#/busca?q=Resumo%20de%20teste'),/Frações/);assert.match(render('#/6-ano/numeros/fracoes'),/Teste exemplo/);assert.match(render('#/6-ano/numeros/fracoes'),/Avaliação exemplo/);assert.match(render('#/busca?q=avaliação%20exemplo'),/Frações/);assert.match(render('#/busca?q=teste%20exemplo'),/Frações/);assert.match(render('#/6-ano/numeros/fracoes'),/Plano de aula exemplo/);assert.match(render('#/busca?q=plano%20de%20aula%20exemplo'),/Frações/);assert.match(render('#/inexistente'),/Página não encontrada/);
// Pesquisas por etapa, ano/série explícito, acentos, hífen e materiais.
const search=q=>render('#/busca?q='+encodeURIComponent(q));
const results=html=>[...html.matchAll(/class="topic [^"]+" href="#\/([^/]+)\//g)].map(m=>m[1]);
for(const etapa of ['Ensino Fundamental','Ensino Médio']){
  const anos=catalog.filter(a=>a.etapa===etapa);
  const expected=anos.flatMap(a=>a.materias.flatMap(m=>m.conteudos.map(()=>a.id)));
  assert.deepEqual(results(search(etapa)),Array.from(expected));
}
for(const q of ['6º ano','6 ano','6-ano','6ano','ensino fundamental 6º ano']){
  assert.equal(new Set(results(search(q))).size,1);
  assert.ok(results(search(q)).every(id=>id==='6-ano'));
}
for(const q of ['1ª série','1 serie','ensino medio 1-serie']){
  assert.equal(new Set(results(search(q))).size,1);
  assert.ok(results(search(q)).every(id=>id==='1-serie'));
}
for(const q of ['PDF','Word','Avaliação','Lista de exercícios','Teste','Plano de aula','Conteúdo teórico']){
  assert.match(search(q),/Frações/);
}
assert.equal(results(search('ensino médio Word')).length,0);
assert.match(render('#/busca/rota-invalida'),/Página não encontrada/);
assert.match(search('assunto inexistente xyz'),/Nenhum conteúdo corresponde/);
assert.match(search('Frações <script>'),/&lt;script&gt;/);
assert.doesNotMatch(search('Frações <script>'),/<script>/);
console.log('OK: '+catalog.length+' anos/séries; '+total+' conteúdos; rotas, pesquisa, PDFs, Word, 2 seções por categoria e pastas testados.');
