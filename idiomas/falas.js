// lista tudo o que a voz diz na parte infantil: node falas.js pt|en  (usado por gera_voz.py)
const fs=require('fs'),ac=require('acorn'),w=require('acorn-walk'),L=process.argv[2]||'pt',s=fs.readFileSync(__dirname+(L==='pt'?'/../':'/../en/')+'pequeninos.js','utf8'),R=new Set(),A=ac.parse(s,{ecmaVersion:'latest'}),T={};
w.simple(A,{Literal(n){if(typeof n.value==='string'&&/^[A-ZÀ-Ú][^<>]*[.!?]$/.test(n.value))R.add(n.value)},VariableDeclarator(n){if(['BICHOS','COR','PES','TINTAS','NOME','QUADROS'].includes(n.id.name)&&n.init)try{T[n.id.name]=eval('('+s.slice(n.init.start,n.init.end)+')')}catch{}
 if(n.id.name==='F'&&n.init?.type==='ObjectExpression')try{const c=s.slice(n.init.start,n.init.end);Object.assign(T.F||={},eval('('+c+')'))}catch{}}});
const up=t=>t[0].toUpperCase()+t.slice(1),{BICHOS:B,COR,PES,TINTAS,NOME,F}=T,cores=[...new Set([...Object.keys(TINTAS),'anil','violeta'])].map(c=>COR[c]||c),pt=L==='pt',PL=pt?{leao:'leões'}:{ovelha:'sheep',peixe:'fish'};
for(const c of cores)for(const t of pt?[up(c)+'!',`Cadê o ${c}?`,`Esse é o ${c}.`,`Aqui é ${c}!`]:[up(c)+'!',`Where is ${c}?`,`That is ${c}.`,`This part is ${c}!`])R.add(t);
for(const k in F){const n=F[k][0];for(const t of pt?[`Cadê o ${n}?`,`Esse é o ${n}.`,up(n)+'!']:[`Where is the ${n}?`,`That is the ${n}.`,up(n)+'!'])R.add(t)}
for(const k in{...B,...PES}){const p=PES[k]||B[k],a=p[1],n=p[0],e=pt?a:0;for(const t of pt?[`Cadê ${a} ${n}?`,`${a==='a'?'Essa':'Esse'} é ${a} ${n}.`]:[`Where is ${PES[k]?'':'the '}${n}?`,`That is ${PES[k]?'':'the '}${n}.`])R.add(t.replace('  ',' '))}
for(const k in B){const[n,a]=B[k],p=PL[k]||n+'s';for(const t of pt?[`${up(a)} ${n}!`,`Achou! ${up(a)} ${n}!`,`${up(p)}!`,`${a==='a'?'Duas':'Dois'} ${p}!`,`Cadê ${a}s ${p}?`,`${a==='a'?'Essas':'Esses'} são ${a}s ${p}.`]:[`The ${n}!`,`You found it! The ${n}!`,`${up(p)}!`,`Two ${p}!`,`Where are the ${p}?`,`Those are the ${p}.`])R.add(t)}
if(NOME)for(const n of NOME)R.add(n+(pt?' dia!':' day!'));
if(pt){for(const o of['na moita','atrás da pedra','na tenda'])for(const a of['Achou!','Achou! Muito bem!','Aqui está ela!'])R.add(`${a} Ela estava ${o}.`);for(const o of['na tenda','na pedra','na moita'])R.add(`Toque ${o}!`);for(const o of['Uma borboleta','Um coelhinho','Um gatinho','Um patinho'])R.add(`Olha! ${o}!`)}
fs.writeFileSync(1,JSON.stringify([...R].sort(),null,0)+'\n');
