// Gera a versão em inglês (pasta en/) a partir dos arquivos em português.
//   node idiomas/gera_en.js        (precisa dos pacotes acorn e acorn-walk)
// Se aparecer um texto novo em português sem tradução, o programa para e mostra qual é.
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),U=require('./unidades.js'),ac=require('acorn'),wk=require('acorn-walk');
const le=f=>fs.readFileSync(path.join(R,f),'utf8'),C=JSON.parse(le('idiomas/en-conteudo.json')),falta=[],AV=process.argv.includes('-v');
fs.mkdirSync(path.join(R,'en'),{recursive:true});const grava=(f,t)=>fs.writeFileSync(path.join(R,'en',f),t);
const mapa=f=>new Map(le('idiomas/'+f).trimEnd().split('\n').map(l=>{const i=l.indexOf(' => ');return i<0?null:[l.slice(0,i),l.slice(i+4)]}).filter(Boolean));
/* ---------- referências ---------- */
const LIV={'Gênesis':'Genesis','Êxodo':'Exodus','Levítico':'Leviticus','Números':'Numbers','Deuteronômio':'Deuteronomy','Josué':'Joshua','Juízes':'Judges','Rute':'Ruth','Samuel':'Samuel','Reis':'Kings','Crônicas':'Chronicles','Esdras':'Ezra','Neemias':'Nehemiah','Ester':'Esther','Jó':'Job','Salmos':'Psalms','Salmo':'Psalm','Provérbios':'Proverbs','Eclesiastes':'Ecclesiastes','Cântico dos Cânticos':'Song of Songs','Cânticos':'Song of Songs','Isaías':'Isaiah','Jeremias':'Jeremiah','Lamentações':'Lamentations','Ezequiel':'Ezekiel','Daniel':'Daniel','Oseias':'Hosea','Joel':'Joel','Amós':'Amos','Obadias':'Obadiah','Jonas':'Jonah','Miqueias':'Micah','Naum':'Nahum','Habacuque':'Habakkuk','Sofonias':'Zephaniah','Ageu':'Haggai','Zacarias':'Zechariah','Malaquias':'Malachi','Mateus':'Matthew','Marcos':'Mark','Lucas':'Luke','João':'John','Atos':'Acts','Romanos':'Romans','Coríntios':'Corinthians','Gálatas':'Galatians','Efésios':'Ephesians','Filipenses':'Philippians','Colossenses':'Colossians','Tessalonicenses':'Thessalonians','Timóteo':'Timothy','Tito':'Titus','Filemom':'Philemon','Hebreus':'Hebrews','Tiago':'James','Pedro':'Peter','Judas':'Jude','Apocalipse':'Revelation'};
const REF=/^(?:[123] )?[A-ZÊÂÉÍÓÁ][a-zçãâáéêíóõôúü]+(?: dos Cânticos)? \d+(?:[:\-–, ;e\d]|(?:[123] )?[A-ZÊ][a-zçãâáéêíóõôúü]+ \d)*$/;
const ref=r=>r.replace(/[A-ZÊÂÉÍÓÁ][a-zçãâáéêíóõôúü]+(?: dos Cânticos)?/g,b=>LIV[b]||(falta.push('livro: '+b+' em '+r),b)).replace(/ e /g,' and ');
/* ---------- textos e versículos ---------- */
global.self=global;require('../textos-pt.js');require('../icones.js');const COD=new Set(['num','casa','junto','para','mana']);
const passa=(x,m,onde)=>{if(typeof x==='string'){if(REF.test(x))return ref(x);if(m[x]!==undefined)return m[x];if(/^\d{1,3}(\.\d{3})+$/.test(x))return x.replace(/\./g,',');if(ICO[x]||COD.has(x)||/^#[0-9a-f]+$/.test(x)||!/[a-zà-ú]/i.test(x))return x;falta.push(onde+': '+x);return x}
 if(Array.isArray(x))return x.map(y=>passa(y,m,onde));if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,passa(v,m,onde)]));return x};
const T={};for(const k of['exemplo','abertura','testemunha','caravana','lugar','cofre','linha','cena','nuvem','solta','pastorq'])if(k!=='cofre')T[k]=passa(TXT[k],C[k],k);else{const c=T.cofre={};for(const q in TXT.cofre)if(q==='palavra')c.palavra=C.palavra;else if(q==='letra'){const L={};
  for(const l of Object.values(TXT.cofre.letra))for(const v of l){const e=passa(v,C['cofre.letra'],'letra');(L[e[0][0].toUpperCase()]||=[]).push(e)}for(const e of C.letra_extra)(L[e[0][0]]||=[]).push(e);c.letra=Object.fromEntries(Object.keys(L).sort().map(k=>[k,L[k]]))}
 else c[q]=passa(TXT.cofre[q],C['cofre.'+q]||{},'cofre.'+q)}
if(TXT.exemplo.cofre&&T.exemplo)T.exemplo.cofre.ans=TXT.exemplo.cofre.ans;
C.palavra.forEach((l,n)=>{for(const w of l)for(const c of w)if((T.cofre.letra[c]||[]).filter(v=>n||!v[3]).length<3)falta.push(`letra ${c} com poucas pistas (${w})`)});
for(const k in TXT)if(!T[k])falta.push('seção nova: '+k);
grava('textos-en.js','// Gerado por idiomas/gera_en.js a partir de textos-pt.js. Não edite aqui.\nself.TXT='+JSON.stringify(T)+';\n');
const usados=new Set();{const V=JSON.parse(le('idiomas/en-versos.json'));global.TXT={...T};require('../versos-pt.js');const fora=Object.keys(TXT.versos).map(ref).filter(k=>!V[k]);fora.forEach(k=>falta.push('versículo: '+k));
 const K=JSON.parse(le('idiomas/en-versos-kjv.json')),j=x=>JSON.stringify(x).replace(/","/g,'",\n"');for(const k in V)if(!K[k])falta.push('versículo na King James: '+k);
 grava('versos-en.js',"/* Bible verses in two public domain translations: King James Version (default; words in brackets are ours) and Berean Standard Bible (berean.bible). */\n{const T={kjv:"+j(K)+",\nbsb:"+j(V)+"};\nself.BIBLIA='kjv';self.biblia=v=>{BIBLIA=T[v]?v:'kjv';self.TXT.versos=T[BIBLIA]};let g;try{g=localStorage.getItem('estacao-biblia')}catch{}biblia(g)}\n")}
/* ---------- código ---------- */
const IGN=/^(?:transform="$|"? ?(?:fill|stroke)[-=\w"]|fill-rule|ABCDEF|[a-z]*\/$|wss:|estacao:|PBKDF2|AES-GCM|estacaobiblica|\/[jh]$|[.#\[(][\w\-#:\[\]=. (),]*$|\S*\.(?:lead|arch|sp)|h1,h3|data-|class=|style=|aria-|placeholder=|--|2d$|\{?[A-Z_]+$|NFD|scale|translate|rotate|left:|;width|url\(|rgb\(|opacity|stroke|x2=|stop|#|width:|%|" stroke|px|deg\)|_[fp]$|(?:X{0,2}(?:IX|IV|V?I{0,4}))$|\.webp|dialog\[|ic"|en\/)/;
const FORA={arte:new Set(['foi','a','para']),estacao:new Set(['a','um','pastor','sala']),pequeninos:new Set(['pastor','dia','a']),exemplos:new Set(['a','voto','pastor']),jogos:new Set(['pastor','foi'])};
function codigo(nome,mapas,antes=[],depois=[]){let s=le(nome+'.js');const troca=(l,q)=>{for(const[a,b,n=1]of l){const k=s.split(a).length-1;if(k!==n)falta.push(`${nome}.js mudou (${k} vezes, ${q}): ${a.slice(0,90)}`);s=s.split(a).join(b)}};troca(antes,'antes');const novos=antes.map(x=>x[1]).join('\n');
 const A=ac.parse(s,{ecmaVersion:'latest'}),M=new Map(),lits=new Map(),tps=[],m=k=>{for(const x of mapas)if(x.has(k))return x.get(k)};
 // palavra solta que é código (comparação, nome de ação, chave): fica como está
 wk.fullAncestor(A,(n,_,an)=>{if(n.type==='Literal'&&typeof n.value==='string'){const p=an[an.length-2],q=an[an.length-3];const cod=p&&(p.type==='BinaryExpression'&&/[=<>]/.test(p.operator)||p.type==='SwitchCase'||p.type==='CallExpression'&&p.callee!==n&&/^(?:includes|has|get|set|add|remove|toggle|toca|chuva|openRoom|\$|E|sp|som|ic|art|novos|fresh|ceu|cade|final|sorteia|pickOf)$/.test(p.callee.name||p.callee.property?.name||'')||p.type==='AssignmentExpression'&&p.left.property?.name==='ph'||p.type==='Property'&&p.value===n&&/^(?:ph|a|k|t|i|v|n)$/.test(p.key.name||'')&&/^[a-z]+$/.test(n.value)||p.type==='Property'&&p.key===n);lits.set(n.start,[n.end,s[n.start],cod])}else if(n.type==='TemplateLiteral')tps.push([n.start,n.end])});
 const E=[];const quem=i=>{for(const[a,[b,q,c]]of lits)if(i>a&&i<b)return[q,c,a,b];return['`',false]};
 for(const[a,b,t]of U.lista(s)){if(FORA[nome]?.has(t))continue;const[q,cod]=quem(a);if(cod&&/^[a-zà-ú]+$/.test(t))continue;const u=t.replace(/\\(["'`])/g,'$1');let e=m(t)??m(u)??m(t.trim());if(e===undefined){if(!novos.includes(t)&&!IGN.test(t)&&!/^[\d.\s,%;:()\-+*/a-z]*$/.test(t))falta.push(nome+'.js: '+t);continue}e=t.match(/^\s*/)[0]+e.trim()+t.match(/\s*$/)[0];E.push([a,b,e.replace(/\\(["'`])/g,'$1').split(q).join('\\'+q),t])}
 // pedaços minúsculos dentro dos modelos, que o filtro deixa de fora
 for(const[t,en]of mapas[0])if(/^[a-zà-ú .A-Z]+$/.test(t)&&['das','Sala','termina em','jogadores conectados','grade travada por','tentou','no lugar certo','e ganhou','e voltou','As','casas.','pensou que o pastor era','escolhe agora'].includes(t))for(const[x,y]of tps){let i=x;while((i=s.indexOf(t,i))>=0&&i<y){if(!/[\wÀ-ú]/.test(s[i-1])&&!/[\wÀ-ú]/.test(s[i+t.length])&&!E.some(r=>r[0]<=i&&r[1]>=i+t.length)&&/[\s>}`]/.test(s[i-1]))E.push([i,i+t.length,en,t]);i+=t.length}}
 if(nome==='jogos')for(const w of['descobriram','descobriu','venceram','venceu','ligado','desligado','os lobos vencem','a partida acaba'])for(const[a,[b,q,cod]]of lits)if(s.slice(a+1,b-1)===w&&!cod&&!(w==='venceu'&&!/length>1\?'venceram':$/.test(s.slice(a-24,a)))&&!E.some(r=>r[0]===a+1))E.push([a+1,b-1,mapas[0].get(w),w]);
 E.sort((x,y)=>y[0]-x[0]);if(AV)for(const[a,b,e,t]of E)if(/^[a-zà-ú]{1,10}$/.test(t))console.log(nome,t,'>',e,' << ',s.slice(a-50,b+40).replace(/\n/g,' '));
 for(const[a,b,e]of E)s=s.slice(0,a)+e+s.slice(b);troca(depois,'depois');ac.parse(s,{ecmaVersion:'latest'});return'// Generated by idiomas/gera_en.js from '+nome+'.js. Do not edit here.\n'+s}
const J=mapa('en-jogos.txt'),L=mapa('en-telas.txt');
grava('jogos.js',codigo('jogos',[J,L],[['${lugarDe(S,i)}º','${ord(lugarDe(S,i))}',3],['`${i+1}ª letra`','`${ord(i+1)} letter`'],['<i>${i+1}ª</i>','<i>${ord(i+1)}</i>'],["k===1?'1 sala'","k===1?'1 room'"],['`Era a ${p+1}ª`','`It was ${ord(p+1)}`'],["n===1?'1 casa'","n===1?'1 space'",2],["s.lo.length+' lobos'","s.lo.length+' wolves'"],["s.rb.length+' do rebanho'","s.rb.length+' of the flock'"],["pergunta ${p.pos===C.length-2?'':['','fácil','média','difícil'][n]}`","${p.pos===C.length-2?'':['','easy','medium','hard'][n]} question`"],['parada ${s.i+1} de ${n}"','stop ${s.i+1} of ${n}"']],[["S.P[i].p>S.P[id].p).length","S.P[i].p>S.P[id].p).length,ord=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th')"]]));
grava('arte.js',codigo('arte',[L],[],[['estacao-d.webp','estacao-d.webp',le('arte.js').split('estacao-d.webp').length-1]]));
grava('exemplos.js',codigo('exemplos',[L]));
const mes=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dt=le('estacao.js').match(/ATUALIZADA='(\d+)\/(\d+)\/(\d+) (\d+:\d+)'/);
grava('estacao.js',codigo('estacao',[L],[["IDIOMA='pt',OUTRA='en/'","IDIOMA='en',OUTRA='../'"],['`Versão ${VERSAO}, atualizada em ${ATUALIZADA}`','`Version ${VERSAO}, updated on ${ATUALIZADA}`'],[dt[0],`ATUALIZADA='${mes[dt[2]-1]} ${+dt[1]}, ${dt[3]} at ${dt[4]}'`],["'versao.json?t='","'../versao.json?t='"],['Você terminou em ${lugarDe(S,id)}º lugar, com ${S.P[id].p}','You finished in ${ord(lugarDe(S,id))} place, with ${S.P[id].p}'],['Jogar no nível ${LV[S.lv-1]}','Play on the ${LV[S.lv-1]} level'],['/^pt[-_]BR/i','/^en[-_]/i'],["u.lang='pt-BR'","u.lang='en-US'"],
 // a tradução da Bíblia escolhida pelo anfitrião vale para todos os aparelhos
 ["S.i=IDIOMA;","S.i=IDIOMA;S.vb=BIBLIA;"],["S=o.s;const me","S=o.s;biblia(S.vb);const me"],["S=g;S.host=1;","S=g;if(S.vb)biblia(S.vb);S.host=1;"],
 ["$('lingua').onclick=","const bL=()=>{$('biblia').textContent='Bible text: '+(BIBLIA==='kjv'?'King James Version':'Berean Standard Bible (modern English)')};bL();$('biblia').onclick=()=>{biblia(BIBLIA==='kjv'?'bsb':'kjv');try{localStorage.setItem('estacao-biblia',BIBLIA)}catch{}bL()};$('lingua').onclick="]]));
grava('pequeninos.js',codigo('pequeninos',[L],[["DIR='peq/'","DIR='../peq/'"],['/^pt[-_]BR/i','/^en[-_]/i'],["u.lang='pt-BR'","u.lang='en-US'"],['/luciana|francisca|google|camila|vit[oó]ria|maria/i','/samantha|ava|allison|jenny|aria|google us|zira/i'],
 ['const COR={}',"const COR={vermelho:'red',laranja:'orange',amarelo:'yellow',verde:'green',azul:'blue',anil:'indigo',violeta:'violet',marrom:'brown',rosa:'pink',branco:'white',roxo:'purple',cinza:'gray'}"],
 [le('pequeninos.js').match(/const BICHOS=\{.*\};/)[0],"const BICHOS={ovelha:['sheep','','Baa!'],leao:['lion','','Roar!'],elefante:['elephant','','Toot!'],girafa:['giraffe','',''],vaca:['cow','','Moo!'],cachorro:['dog','','Woof, woof!'],gato:['cat','','Meow!'],pato:['duck','','Quack, quack!'],coelho:['rabbit','',''],passarinho:['bird','','Tweet, tweet!'],peixe:['fish','','Blub, blub!'],peixe2:['fish','','Blub, blub!'],borboleta:['butterfly','',''],camelo:['camel','','Brrruuu!'],jumento:['donkey','','Hee-haw!'],urso:['bear','','Grrrr!']};"],
 ["b[2]?`${b[1].toUpperCase()} ${b[0]} faz: ${b[2]}`:n==='girafa'?'A girafa! Que pescoço comprido!':`${b[1].toUpperCase()} ${b[0]}!`","b[2]?`The ${b[0]} says: ${b[2]}`:n==='girafa'?'The giraffe! What a long neck!':`The ${b[0]}!`"],
 ["(n==='girafa'?'A girafa!':`${b[1].toUpperCase()} ${b[0]}!`)","`The ${b[0]}!`"],
 [le('pequeninos.js').match(/const PL=\{.*;/)[0],"const PL={ovelha:'sheep',peixe:'fish'},plural=n=>PL[n]||BICHOS[n][0]+'s',dois=n=>`Two ${plural(n)}!`;"],
 ["par?`Cadê ${b[1]}s ${plural(n)}?`:`Cadê ${b[1]} ${b[0]}?`","par?`Where are the ${plural(n)}?`:`Where is the ${b[0]}?`"],
 ["par?`${x[1]==='a'?'Essas':'Esses'} são ${x[1]}s ${plural(e.n)}.`:`${x[1]==='a'?'Essa':'Esse'} é ${x[1]} ${x[0]}.`","par?`Those are the ${plural(e.n)}.`:`That is the ${x[0]}.`"],
 ["'Primeiro','Segundo','Terceiro','Quarto','Quinto'","'First','Second','Third','Fourth','Fifth'"],['<b>${k}º</b><span>dia</span>','<span>Day</span><b>${k}</b>'],
 ["{moita:'moita',pedra:'pedra',tenda:'tenda'}[a[0]]","{moita:'bush',pedra:'rock',tenda:'tent'}[a[0]]"],["{moita:'na moita',pedra:'atrás da pedra',tenda:'na tenda'}","{moita:'in the bush',pedra:'behind the rock',tenda:'in the tent'}"],
 ["`Toque ${lona?'na tenda':a.n==='pedra'?'na pedra':'na moita'}!`","`Tap the ${lona?'tent':a.n==='pedra'?'rock':'bush'}!`"],
 ["`Olha! ${n==='borboleta'?'Uma borboleta':n==='coelho'?'Um coelhinho':n==='gato'?'Um gatinho':'Um patinho'}!`","`Look! ${n==='borboleta'?'A butterfly':n==='coelho'?'A bunny':n==='gato'?'A kitten':'A duckling'}!`"],
 ['` Ela estava ${onde[a.n]}.`,`Achou! Ela estava ${onde[a.n]}.`','` It was ${onde[a.n]}.`,`You found it! It was ${onde[a.n]}.`'],
 ['`Cadê o ${cor(k[0])}?`','`Where is ${cor(k[0])}?`'],['`Esse é o ${cor(e.cor)}.`','`That is ${cor(e.cor)}.`'],['`Cadê o ${F[k][0]}?`','`Where is the ${F[k][0]}?`'],['`Esse é o ${F[e.k][0]}.`','`That is the ${F[e.k][0]}.`'],
 ["quadrado:['quadrado'","quadrado:['square'",2],["estrela:['estrela','estrela'","estrela:['star','estrela'"],["apresenta(n,'Achou! ')","apresenta(n,'You found it! ')"]]));
/* ---------- página ---------- */
{let h=le('index.html');const P=mapa('en-pagina.txt'),guarda=[];
 const pega=re=>{h=h.replace(re,x=>{guarda.push(x);return`\u0001${guarda.length-1}\u0001`})};
 h=h.replace(/<script>\/\* quem já escolheu[\s\S]*?<\/script>/,"<script>try{if(!location.hash&&!sessionStorage.getItem('estacao-volta')&&localStorage.getItem('estacao-idioma')==='pt')location.replace('../')}catch{}</script>");
 pega(/<div id="idioma"[\s\S]*?<\/div><\/div>/);pega(/<(style|script)\b[^>]*>[\s\S]*?<\/\1>/g);
 h=h.replace(/>([^<]+)</g,(x,t)=>{const k=t.trim();if(!/[A-Za-zÀ-ú]{2}/.test(k)||k==='game-icons.net')return x;const e=P.get(k);if(e===undefined&&!/^CC BY/.test(k)){falta.push('index.html: '+k);return x}return e===undefined?x:'>'+t.replace(k,()=>e)+'<'});
 h=h.replace(/(aria-label|title|placeholder|alt|content)="([^"]+)"/g,(x,a,t)=>{const e=P.get(t.trim());if(e===undefined){if(/[À-ú]|\b(?:de|para|com)\b/.test(t))falta.push('index.html: '+t);return x}return`${a}="${e}"`});
 // crédito da Bíblia
 h=h.replace(/<a href="https:\/\/sites\.google\.com\/site\/biblialivre\/">([^<]*)<\/a>, <a[^>]*>CC BY 3\.0 BR<\/a>/,'King James Version and <a href="https://berean.bible">$1</a>');
 h=h.replace('<button class="inst">','<button id="biblia" title="Change the Bible translation"></button><button class="inst">');if(!h.includes('id="biblia"'))falta.push('index.html: botão da tradução');
 h=h.replace(/\u0001(\d+)\u0001/g,(_,i)=>guarda[i]);
 h=h.replace('<html lang="pt-BR"','<html lang="en"').replace(/(<button type="button" id="lingua" lang=")en"/,'$1pt-BR"');
 h=h.replace(/((?:src|href)=")(?!https?:|#|data:|\.\.)([^"]+)/g,(x,a,f)=>{const n=f.replace(/\?.*/,'');if(n==='textos-pt.js')return a+f.replace('-pt','-en');if(n==='versos-pt.js')return a+f.replace('-pt','-en');return['arte.js','jogos.js','pequeninos.js','exemplos.js','estacao.js','manifest.webmanifest'].includes(n)?x:a+'../'+f});
 if(!/<html lang="en"/.test(h))falta.push('index.html: lang');grava('index.html',h)}
{const m=JSON.parse(le('manifest.webmanifest'));Object.assign(m,{name:'Bible Station',short_name:'Bible Station',description:'Eight Bible games for family and friends: with a TV, online only or on one device.',lang:'en',scope:'../'});for(const i of m.icons)i.src='../'+i.src;grava('manifest.webmanifest',JSON.stringify(m,null,1)+'\n')}
if(falta.length){console.error('FALTA TRADUZIR OU CONFERIR:\n'+[...new Set(falta)].join('\n'));process.exit(1)}
console.log('versão em inglês gerada');
