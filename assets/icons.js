// Ilustrações matemáticas originais, em vetores leves e sem bibliotecas externas.
const PHIA_ICONS = (() => {
  'use strict';
  const C={ink:'#650F25',rose:'#C99483',blush:'#F2D5D0',ivory:'#FFF9F2',teal:'#579A91',mint:'#D8EDE4',blue:'#638DBA',sky:'#DDEAF6',purple:'#9279B1',lilac:'#E9DFF2',amber:'#C68A58',peach:'#F7E2CE',paper:'#FFFCF8'};
  const R=(x,y,w,h,f=C.paper,stroke=C.ink,rx=3,sw=1.55)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const L=(x1,y1,x2,y2,s=C.ink,w=1.8)=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const P=(d,f='none',s=C.ink,w=1.65)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const O=(x,y,r,f=C.blush,s=C.ink,w=1.6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const T=(x,y,t,size=12,f=C.ink)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-family="Arial, sans-serif" font-weight="700" font-size="${size}" fill="${f}">${t}</text>`;
  const poly=(pts,f=C.blush,s=C.ink)=>`<polygon points="${pts}" fill="${f}" stroke="${s}" stroke-width="1.65" stroke-linejoin="round"/>`;
  const icon=(body,bg=C.ivory)=>`<svg class="math-icon" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect x="1" y="1" width="62" height="62" rx="15" fill="${bg}" stroke="${C.rose}" stroke-opacity=".26"/>${body}</svg>`;
  const math=(a,b,fill=C.blush)=>R(9,12,46,40,C.paper,C.rose,7)+R(13,16,38,18,fill, 'none',4)+T(32,25,a,a.length>6?9.4:13)+T(32,42,b,b.length>8?8.8:11,C.teal);
  const tiles=(labels)=>labels.map((t,i)=>R(8+i*16,24,14,17,[C.blush,C.sky,C.mint][i],C.ink,3)+T(15+i*16,33,t,10)).join('')+L(9,47,55,47,C.rose)+P('M50 43L55 47 50 51','none',C.rose);
  const fraction=(n=1,d=4)=>O(33,30,19,C.paper)+P('M33 30V11A19 19 0 0 1 52 30Z',C.teal)+L(14,30,52,30)+L(33,11,33,49)+T(13,53,n+'/'+d,10,C.ink);
  const percent=(add=false)=>O(22,22,7,C.blush)+O(42,41,7,C.sky)+L(17,46,47,17,C.ink,3.2)+(add?L(45,13,55,13,C.teal,2.4)+L(50,8,50,18,C.teal,2.4):'');
  const axis=(grid=true)=> (grid?[18,28,38,48].map(v=>L(12,v,53,v,C.rose,.65)+L(v,11,v,52,C.rose,.65)).join(''):'')+L(11,44,55,44)+L(20,53,20,9)+P('M51 41L55 44 51 47 M17 13L20 9 23 13','none',C.ink,1.4);
  const graph=(type)=>axis()+({
    linear:P('M13 49L52 15','none',C.blue,2.7),
    parabola:P('M12 15Q32 70 52 15','none',C.purple,2.6),
    exponential:P('M23 42C35 41 45 37 52 12','none',C.teal,2.8),
    logarithm:P('M24 49C25 22 37 18 53 16','none',C.blue,2.8),
    sine:P('M10 55 C14 56 17 50 20 44 C25 34 31 34 36 44 S47 54 52 44','none',C.purple,2.6),
    system:P('M13 49L52 16','none',C.teal,2.4)+P('M13 17L51 47','none',C.purple,2.4)+O(33,32,3,C.rose,C.ink),
    inverse:P('M23 12C27 32 36 39 54 41','none',C.purple,2.5),
    points:O(24,36,2.7,C.teal)+O(34,28,2.7,C.rose)+O(45,18,2.7,C.purple),
    scatter:[[25,38],[29,35],[32,39],[34,27],[39,30],[42,22],[49,19]].map(([x,y])=>O(x,y,2.5,C.teal,'none')).join('')+L(22,40,52,17,C.purple,2),
    distance:L(26,38,49,19,C.teal,2.2)+O(26,38,3,C.blue)+O(49,19,3,C.rose)+O(37.5,28.5,2.4,C.ivory),
    parallel:P('M13 38L47 12M23 50L56 24','none',C.blue,2.4),
    circle:O(36,30,15,C.sky,C.blue)+O(36,30,2,C.ink,'none')+L(36,30,51,30,C.teal,1.8),
    polynomial:P('M11 45C21 10 28 11 34 34S47 52 53 13','none',C.purple,2.5)
  }[type]||'');
  const triangle=(mode='plain')=>poly('12,49 52,49 12,13',C.sky,C.blue)+P('M12 41H20V49','none',C.ink,1.3)+(mode==='pythag'?T(32,55,'h²=c²+c²',9):mode==='trig'?P('M42 49A10 10 0 0 0 44 42','none',C.rose,2)+T(39,42,'θ',10):mode==='metric'?L(12,49,30,30,C.purple,1.7)+T(25,42,'h',9):'');
  const twoTriangles=(congruent=false)=>poly('8,46 27,46 8,25',C.mint,C.teal)+poly(congruent?'36,46 55,46 36,25':'32,46 57,46 32,15',C.lilac,C.purple)+L(12,49,23,49,C.rose)+L(38,49,52,49,C.rose);
  const polygons=(kind='regular')=>kind==='quad'?poly('10,20 31,16 29,47 9,43',C.sky,C.blue)+poly('39,17 55,17 55,43 39,43',C.blush,C.ink):poly('21,12 44,14 53,34 36,51 13,45 8,25',C.lilac,C.purple)+ (kind==='area'?P('M21 12L36 51M8 25L44 14M13 45L53 34','none',C.ink,1.1):L(21,12,36,51,C.rose,1.3));
  const cube=(block=false)=>poly(block?'9,23 22,13 55,13 43,23':'12,24 27,14 51,14 36,24',C.sky,C.blue)+poly(block?'9,23 43,23 43,49 9,49':'12,24 36,24 36,50 12,50',C.mint,C.teal)+poly(block?'43,23 55,13 55,39 43,49':'36,24 51,14 51,40 36,50',C.blush,C.ink);
  const pyramid=()=>poly('32,12 10,44 28,53 54,43',C.peach,C.amber)+poly('32,12 10,44 28,53',C.lilac,C.purple)+L(32,12,28,53,C.ink);
  const cylinder=()=>P('M15 19V43A17 7 0 0 0 49 43V19',C.mint,C.teal)+`<ellipse cx="32" cy="19" rx="17" ry="7" fill="${C.sky}" stroke="${C.blue}" stroke-width="1.6"/>`+P('M15 43A17 7 0 0 0 49 43','none',C.teal);
  const cone=()=>P('M32 11L15 47A17 5 0 0 0 49 47Z',C.peach,C.amber)+`<ellipse cx="32" cy="47" rx="17" ry="5" fill="${C.blush}" stroke="${C.ink}" stroke-width="1.4"/>`;
  const sphere=()=>O(32,32,21,C.sky,C.blue)+`<ellipse cx="32" cy="32" rx="8" ry="21" fill="none" stroke="${C.teal}" stroke-width="1.5"/><ellipse cx="32" cy="32" rx="21" ry="7" fill="none" stroke="${C.purple}" stroke-width="1.5"/>`;
  const circle=(mode='plain')=>O(32,31,20,mode==='area'?C.mint:C.paper,C.teal,2)+O(32,31,2,C.ink,'none')+L(32,31,52,31,C.blue,1.8)+(mode==='arc'?P('M49 21A20 20 0 0 1 41 49','none',C.rose,4)+L(32,31,41,49,C.ink):mode==='length'?P('M14 20A20 20 0 0 1 52 31','none',C.rose,3.4)+T(32,55,'2πr',9):mode==='area'?T(32,54,'πr²',10):T(42,27,'r',9));
  const angle=(mode='plain')=>L(11,47,54,47,C.blue,2.4)+L(11,47,44,12,C.teal,2.4)+P('M25 47A14 14 0 0 0 21 37','none',C.rose,2.6)+(mode==='parallel'?L(9,25,55,25,C.blue,2):mode==='bisector'?L(11,47,50,30.2,C.purple,1.6):T(35,39,'θ',10));
  const bisectors=()=>P('M9 17H55','none',C.blue,2)+L(32,8,32,26,C.teal,2)+P('M32 21H36V17','none',C.ink,1.2)+L(19,14,19,20,C.ink,1.2)+L(45,14,45,20,C.ink,1.2)+O(32,17,1.7,C.rose,'none')+L(11,54,54,54,C.blue,2)+L(11,54,44,30,C.teal,2)+L(11,54,50,41.3,C.purple,1.7)+P('M21 54A10 10 0 0 0 19 48','none',C.rose,1.5);
  const dispersion=()=>L(9,53,55,53,C.ink,1.5)+L(32,10,32,53,C.purple,1.6)+[13,21,27,32,37,43,51].map((x,i)=>O(x,[42,42,34,25,34,42,42][i],2.9,i===3?C.rose:C.teal,'none')).join('')+T(32,15,'x̄',9,C.purple);
  const mirror=()=>poly('8,17 25,27 14,47 8,39',C.sky,C.blue)+poly('56,17 39,27 50,47 56,39',C.lilac,C.purple)+P('M32 8V56','none',C.rose,1.7)+P('M25 32H39','none',C.teal,1.5);
  const ruler=()=>`<g transform="rotate(-30 32 32)">${R(7,22,50,20,C.peach,C.amber,3)}${[13,19,25,31,37,43,49].map((x,i)=>L(x,22,x,i%2?28:32,C.ink,1.3)).join('')}</g>`;
  const measure=()=>ruler()+O(45,17,8,C.sky,C.blue)+L(45,17,45,12,C.ink,1.2)+L(45,17,49,19,C.ink,1.2);
  const area=()=>R(13,14,39,36,C.mint,C.teal,2)+[23,33,43].map(x=>L(x,14,x,50,C.teal,.8)).join('')+[23,32,41].map(y=>L(13,y,52,y,C.teal,.8)).join('')+P('M13 55H52','none',C.rose,2);
  const bars=(variant=0)=>L(9,53,55,53)+L(9,53,9,10)+[15,28,41].map((x,i)=>{const h=(variant===1?[30,21,38]:variant===2?[18,39,28]:[19,31,41])[i];return R(x,53-h,10,h,[C.sky,C.blush,C.mint][i],[C.blue,C.rose,C.teal][i],2)}).join('')+(variant===2?L(9,29,54,29,C.purple,1.5):'');
  const dataTable=()=>R(11,12,42,40,C.paper,C.ink,4)+R(11,12,42,10,C.blush,C.rose,2)+[25,37].map(x=>L(x,12,x,52,C.rose,1)).join('')+[32,42].map(y=>L(11,y,53,y,C.rose,1)).join('')+R(14,35,8,4,C.teal,'none',1)+R(28,45,7,4,C.blue,'none',1)+R(40,25,9,4,C.purple,'none',1);
  const die=(n,dx,dy,fill)=>R(dx,dy,26,26,fill,C.ink,5)+[[7,7],[19,19],[7,19],[19,7],[13,13]].slice(0,n).map(([x,y])=>O(dx+x,dy+y,2,C.ink,'none')).join('');
  const dice=()=>die(4,9,11,C.sky)+die(5,29,28,C.blush);
  const sample=()=>[12,25,38,51].map((x,i)=>[15,29,43].map((y,j)=>O(x,y,4,(i+j)%3===0?C.teal:C.blush,(i+j)%3===0?C.teal:C.rose,1)).join('')).join('');
  const venn=()=>O(24,31,17,C.sky,C.blue)+`<circle cx="40" cy="31" r="17" fill="${C.blush}" fill-opacity=".75" stroke="${C.rose}" stroke-width="1.7"/>`+T(17,30,'A',10)+T(47,30,'B',10);
  const lineNumber=(mode='integer')=>L(8,35,56,35)+P('M11 32L8 35 11 38M53 32L56 35 53 38','none',C.ink)+[16,24,32,40,48].map((x,i)=>L(x,31,x,39)+T(x,46,['−2','−1','0','1','2'][i],7.3)).join('')+(mode==='interval'?L(24,25,48,25,C.teal,3)+O(24,25,3,C.paper,C.teal)+O(48,25,3,C.teal,C.teal):P('M24 23Q33 10 41 23','none',C.purple,2)+P('M37 21L41 23 41 18','none',C.purple));
  const balance=()=>L(32,12,32,49,C.ink,2.3)+L(20,51,44,51,C.ink,2)+L(13,19,51,19,C.teal,2)+O(32,19,3,C.blush)+P('M13 19L5 35H21Z',C.sky,C.blue)+P('M51 19L43 35H59Z',C.blush,C.rose)+T(13,30,'x',10)+T(51,30,'3',10);
  const abacus=()=>R(10,10,44,44,C.paper,C.rose,6)+[20,32,44].map((y,i)=>L(14,y,50,y,C.ink,1)+[17+i*3,25+i*3,33+i*3].map((x,j)=>O(x,y,3.6,[C.teal,C.purple,C.rose][j],'none')).join('')).join('');
  const compass=()=>O(32,14,4,C.blush)+P('M29 17L16 51 21 48 33 19','none',C.ink,2.2)+P('M35 17L48 51 43 48 31 19','none',C.ink,2.2)+P('M12 45A25 25 0 0 1 52 45','none',C.blue,2);
  const matrix=(mode='matrix')=>P('M19 13H12V51H19 M45 13H52V51H45','none',mode==='det'?C.rose:C.ink,2)+[17,32,47].map((y,i)=>[22,32,42].map((x,j)=>R(x-3,y-3,6,6,i===j?C.teal:[C.blush,C.sky,C.lilac][i],'none',1)).join('')).join('');
  const tree=(mode='count')=>L(13,32,30,17,C.rose)+L(13,32,30,47,C.rose)+L(30,17,50,10,C.blue)+L(30,17,50,24,C.blue)+L(30,47,50,40,C.teal)+L(30,47,50,54,C.teal)+O(13,32,4,C.blush)+O(30,17,4,C.sky)+O(30,47,4,C.mint)+[10,24,40,54].map((y,i)=>O(50,y,3,i<2?C.blue:C.teal,'none')).join('');
  const cycle=()=>O(32,32,20,C.paper,C.teal)+L(9,32,55,32)+L(32,9,32,55)+L(32,32,47,18,C.purple,2)+O(47,18,3,C.rose)+P('M42 32A10 10 0 0 0 39 25','none',C.rose,2);
  const coins=()=>[0,1,2].map(i=>`<ellipse cx="${22+i*11}" cy="${46-i*8}" rx="11" ry="5" fill="${[C.peach,C.blush,C.sky][i]}" stroke="${C.ink}" stroke-width="1.2"/>`).join('')+P('M14 30L27 20 35 26 51 12','none',C.teal,2.5)+P('M43 12H51V20','none',C.teal,2);
  const sequence=(mode='arithmetic')=>[0,1,2].map(i=>R(9+16*i,25,13,13,[C.sky,C.blush,C.mint][i],C.ink,3)+T(15.5+i*16,32,mode==='geometric'?[2,4,8][i]:[2,4,6][i],10)).join('')+T(32,18,mode==='geometric'?'×2':'+2',11,C.teal)+L(10,44,55,44,C.rose);
  const blocks=(mode='factor')=>R(12,12,23,23,C.sky,C.blue,1)+R(35,12,16,23,C.blush,C.rose,1)+R(12,35,23,16,C.lilac,C.purple,1)+R(35,35,16,16,C.mint,C.teal,1)+(mode==='factor'?T(23.5,24,'a²',10)+T(43,24,'ab',8)+T(23,43,'ab',8)+T(43,43,'b²',8):'');
  const book=()=>P('M32 17Q19 8 9 14V47Q22 42 32 51Q42 42 55 47V14Q45 8 32 17Z',C.sky,C.blue)+L(32,17,32,51)+[23,30,37].map(y=>L(14,y,26,y,C.rose,1.4)+L(38,y,50,y,C.teal,1.4)).join('');
  const calendar=()=>R(12,14,40,40,C.paper,C.rose,5)+R(12,14,40,12,C.blush,C.rose,3)+L(21,10,21,19)+L(43,10,43,19)+[20,31,42].map((x,i)=>[34,44].map((y,j)=>R(x-3,y-3,6,6,(i+j)%2?C.sky:C.mint,'none',1)).join('')).join('');
  const paper=(mode='check')=>R(15,9,34,46,C.paper,C.rose,4)+[22,33,44].map((y,i)=>R(20,y-3,6,6,[C.mint,C.sky,C.blush][i],C.teal,1,1.2)+P(`M21 ${y}l2 2 4 -5`,'none',C.teal,1.4)+L(30,y,44,y,C.rose,1.8)).join('')+(mode==='pencil'?poly('40,40 49,13 55,16 46,43 39,49',C.peach,C.amber):mode==='grade'?O(47,46,9,C.blush,C.rose)+T(47,46,'✓',12,C.ink):'');
  const shapes=(a,b)=>`<g transform="translate(-2 7) scale(.7)">${a}</g><g transform="translate(29 24) scale(.55)">${b}</g>`;
  const grades={
    '6-ano':shapes(fraction(),ruler()),
    '7-ano':shapes(balance(),lineNumber()),
    '8-ano':shapes(graph('system'),math('√16','2²',C.lilac)),
    '9-ano':shapes(triangle('pythag'),graph('parabola')),
    '1-serie':shapes(venn(),graph('linear')),
    '2-serie':shapes(cube(),cycle()),
    '3-serie':shapes(graph('scatter'),coins())
  };
  const areas={
    'numeros':abacus(),'algebra':math('2x+3=11','x = 4',C.lilac),'geometria':compass(),
    'grandezas-e-medidas':measure(),'probabilidade-e-estatistica':shapes(bars(),dice()),
    'conjuntos-e-numeros':venn(),'funcoes':graph('parabola'),
    'sequencias-e-matematica-financeira':shapes(sequence(),coins()),
    'geometria-plana':shapes(triangle(),polygons()),'estatistica':bars(),
    'trigonometria':cycle(),'geometria-espacial':cube(),
    'analise-combinatoria-e-probabilidade':tree(),'geometria-analitica':graph('distance'),
    'estatistica-e-probabilidade':shapes(bars(2),dice()),'matematica-financeira-e-revisao':coins()
  };
  const topics={
    'sistema-de-numeracao-decimal':abacus(),'operacoes-com-numeros-naturais':math('＋ −','× ÷',C.mint),
    'multiplos-e-divisores':tiles(['2','4','8']),'mmc-e-mdc':math('MMC','MDC',C.sky),
    'fracoes':fraction(),'numeros-decimais':math('0,75','3/4',C.sky),'porcentagem':percent(),
    'sequencias-numericas':sequence(),'propriedades-da-igualdade':balance(),
    'partilha-em-partes-proporcionais':R(10,24,14,18,C.blush,C.rose,2)+R(24,24,30,18,C.mint,C.teal,2)+T(17,33,'1',10)+T(39,33,'2',10),
    'plano-cartesiano':graph('points'),'retas-e-angulos':angle(),'poligonos':polygons(),
    'prismas-e-piramides':shapes(cube(),pyramid()),'simetria-e-ampliacao-de-figuras':mirror(),
    'comprimento-massa-e-tempo':measure(),'perimetro-e-area':area(),'volume-e-capacidade':cylinder(),
    'tabelas-e-graficos':shapes(dataTable(),bars()),'pesquisa-estatistica':dataTable(),'probabilidade-basica':dice(),
    'numeros-inteiros':lineNumber(),'operacoes-com-inteiros':math('−3 + 5','= 2',C.sky),'numeros-racionais':math('3/4','0,75',C.mint),
    'porcentagem-e-acrescimos':percent(true),'linguagem-algebrica':math('x + 2','2a + b',C.lilac),
    'equacoes-do-1-grau':balance(),'razao-e-proporcao':math('2/3','4/6',C.mint),
    'grandezas-diretamente-e-inversamente-proporcionais':shapes(graph('linear'),graph('inverse')),
    'angulos-e-retas-paralelas':angle('parallel'),'triangulos':triangle(),'poligonos-regulares':polygons(),
    'transformacoes-geometricas':mirror(),'circunferencia':circle(),'areas-de-figuras-planas':area(),
    'volume-de-blocos-retangulares':cube(true),'comprimento-da-circunferencia':circle('length'),
    'media-e-amplitude':bars(2),'graficos-e-pesquisas':shapes(bars(1),dataTable()),'probabilidade-experimental':shapes(dice(),bars()),
    'potenciacao-e-radiciacao':math('2³','√16',C.lilac),'notacao-cientifica':math('3,2','×10³',C.sky),
    'dizimas-periodicas':math('0,333…','1/3',C.blush),'principio-multiplicativo':tree(),
    'expressoes-algebricas':math('2x + 3','x² + y',C.lilac),'sistemas-de-equacoes-do-1-grau':graph('system'),
    'equacoes-do-tipo-ax-b':math('ax² = b','x² = b/a',C.sky),'sequencias-e-proporcionalidade':shapes(sequence(),graph('linear')),
    'congruencia-de-triangulos':twoTriangles(true),'quadrilateros':polygons('quad'),'mediatriz-e-bissetriz':bisectors(),
    'area-de-poligonos':polygons('area'),'area-do-circulo':circle('area'),
    'espaco-amostral-e-probabilidade':shapes(dice(),venn()),'graficos-estatisticos':bars(1),
    'media-moda-e-mediana':math('x̄  Mo','Md',C.mint),'pesquisa-amostral':sample(),
    'numeros-irracionais-e-reais':math('π  √2','ℝ',C.lilac),'potencias-e-radicais':math('3²','√9',C.sky),
    'porcentagens-sucessivas':shapes(percent(),coins()),'produtos-notaveis':blocks(),
    'fatoracao':math('ab + ac','a(b+c)',C.lilac),'equacoes-do-2-grau':graph('parabola'),
    'funcoes-e-graficos':shapes(graph('linear'),graph('parabola')),'proporcionalidade':graph('linear'),
    'semelhanca-de-triangulos':twoTriangles(),'teorema-de-tales':P('M13 13L50 51 M37 13L16 51','none',C.ink,2)+[20,32,44].map(y=>L(9,y,55,y,C.blue,2)).join(''),
    'teorema-de-pitagoras':triangle('pythag'),'relacoes-metricas-no-triangulo-retangulo':triangle('metric'),
    'arcos-e-angulos-na-circunferencia':circle('arc'),'unidades-de-medida':ruler(),
    'volume-de-prismas-e-cilindros':shapes(cube(),cylinder()),'eventos-dependentes-e-independentes':tree(),
    'probabilidade':dice(),'graficos-e-analise-de-dados':graph('scatter'),
    'teoria-dos-conjuntos':venn(),'conjuntos-numericos':O(32,32,23,C.sky,C.blue)+O(32,32,17,C.mint,C.teal)+O(32,32,10,C.blush,C.rose)+T(32,32,'ℕ',10)+T(32,13,'ℝ',9),
    'intervalos-reais':lineNumber('interval'),'razoes-e-proporcoes':math('a/b','c/d',C.mint),
    'conceito-de-funcao':R(9,16,18,32,C.sky,C.blue,7)+R(37,16,18,32,C.mint,C.teal,7)+[24,32,40].map(y=>O(18,y,2.5,C.blue,'none')+O(46,y,2.5,C.teal,'none')+L(22,y,42,y,C.rose,1.3)).join(''),
    'funcao-afim':graph('linear'),'funcao-quadratica':graph('parabola'),'funcao-exponencial':graph('exponential'),'funcao-logaritmica':graph('logarithm'),
    'progressao-aritmetica':sequence(),'progressao-geometrica':sequence('geometric'),'juros-simples-e-compostos':coins(),
    'angulos-e-poligonos':shapes(angle(),polygons()),'semelhanca-e-congruencia':twoTriangles(),'relacoes-metricas':triangle('metric'),'perimetros-e-areas':area(),
    'medidas-de-tendencia-central':bars(2),'medidas-de-dispersao':dispersion(),
    'razoes-trigonometricas':triangle('trig'),'ciclo-trigonometrico':cycle(),'funcoes-trigonometricas':graph('sine'),
    'lei-dos-senos-e-lei-dos-cossenos':poly('10,49 55,49 35,13',C.lilac,C.purple)+T(32,54,'a',9)+T(18,30,'c',9)+T(48,30,'b',9),
    'poliedros':shapes(cube(),pyramid()),'cilindros-e-cones':shapes(cylinder(),cone()),'esferas':sphere(),
    'matrizes':matrix(),'determinantes':matrix('det'),'sistemas-lineares':graph('system'),
    'principio-fundamental-da-contagem':tree(),'permutacoes':tiles(['C','A','B']),'arranjos-e-combinacoes':math('A(n,p)','C(n,p)',C.lilac),
    'probabilidade-condicional':venn(),'distancia-entre-pontos-e-ponto-medio':graph('distance'),
    'equacoes-da-reta':graph('linear'),'posicoes-relativas-de-retas':graph('parallel'),'equacao-da-circunferencia':graph('circle'),
    'numeros-complexos':axis(false)+O(41,25,3,C.teal)+L(20,44,41,25,C.purple,2)+T(45,18,'z',11),
    'polinomios':math('x³+2x','− 1',C.lilac),'equacoes-polinomiais':graph('polynomial'),
    'variancia-e-desvio-padrao':dispersion(),'probabilidade-e-estatistica':shapes(dice(),bars()),
    'interpretacao-de-graficos':bars(1),'porcentagem-e-juros':shapes(percent(),coins()),
    'geometria-e-medidas':shapes(compass(),ruler()),'resolucao-de-problemas':paper('pencil')
  };
  const resources={'conteudo':book(),'planos-de-aula':calendar(),'exercicios':paper('pencil'),'testes':paper(),'avaliacoes':paper('grade')};
  const draw=(kind,id)=>icon(({grade:grades,area:areas,topic:topics,resource:resources}[kind]||{})[id]||book());
  return {draw,has:(kind,id)=>Object.hasOwn(({grade:grades,area:areas,topic:topics,resource:resources}[kind]||{}),id)};
})();
