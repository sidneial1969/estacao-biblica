// Exemplos de telas para as instruções. São desenhados pelas mesmas funções dos jogos, com uma partida de mentira.
// As histórias daqui (TXT.exemplo) não entram nas partidas, para não entregar respostas.
{
const N={a:'Ana',b:'Pedro',c:'Lia'},sala=(g,st,p={})=>({mode:'tv',lv:2,xt:0,g,n:0,fin:0,used:{},O:['a','b','c'],tn:{0:'Os Valentes',1:'Equipe da Lia'},P:Object.fromEntries(Object.entries(N).map(([i,n])=>[i,{n,k:0,p:p[i]||0}])),st:{in:['a','b','c'],p0:{},l:2,...st}});
const E={
testemunha(){const b={s:0,a:{a:0,b:-1,c:1},liar:'b',ord:['a','c','b'],ok:{},vt:{},hi:{}};return[
 ['Cada celular mostra um detalhe secreto. Um deles está errado.',sala('testemunha',{...b,ph:'ver'}),'b'],
 ['Todos contam o que viram, em voz alta, e conversam.',sala('testemunha',{...b,ph:'fala'}),'a'],
 ['Cada um vota em quem está com a versão falsa.',sala('testemunha',{...b,ph:'voto'}),'a'],
 ['A tela revela quem era, como foi de verdade e os pontos.',sala('testemunha',{...b,ph:'fim',win:['a','c'],esc:0},{a:2,c:2})]]},
caravana(){const b={sel:0,rt:0,i:1,re:[6,5,6],vt:{},gd:2,sv:0,ac:1,co:[1,0,2],df:null,oa:0};return[
 ['O anfitrião toca no cartão da rota e depois em Partir.',sala('caravana',{...b,ph:'rota',sel:3}),null,1],
 ['Em cada parada há uma crise. Todos votam pelo celular.',sala('caravana',{...b,ph:'crise'}),'a'],
 ['A tela mostra a decisão da maioria, o que a Bíblia conta e os pontos.',sala('caravana',{...b,ph:'efeito',ch:0,re:[6,5,7],df:[0,0,1],vt:{a:0,b:1,c:0},eqp:1,bon:['a','c'],dsp:0},{a:2,b:1,c:2}),'b'],
 ['O guia da vez responde uma pergunta para ganhar mantimentos.',sala('caravana',{...b,ph:'perg',qo:[1,0,2]}),'c']]},
lugar(){const b={c:0,who:'a',co:[1,0,2],qo:[2,0,3,1],k2:1,e:{},q:{}};return[
 ['Ana está no palco e escolhe em segredo. Os outros tentam adivinhar.',sala('lugar',{...b,ph:'esc'}),'b'],
 ['A tela mostra o que ela escolheu e quem adivinhou.',sala('lugar',{...b,ph:'mos',e:{a:0,b:0,c:1}})],
 ['Todos dão um palpite: quem viveu isso na Bíblia?',sala('lugar',{...b,ph:'quem',e:{a:0,b:0,c:1}}),'c'],
 ['A tela revela o personagem e o que ele fez.',sala('lugar',{...b,ph:'fim',q:{a:0,b:0,c:2}},{a:3,b:3})]]},
cofre(){const lk=TXT.exemplo.cofre,r=(ids,k)=>({ids,lk:[lk,{t:'pal',ans:'LUZ',cl:[]},{t:'soma',ans:'12',cl:[]}],k,rev:0,bad:'',tv:0,ult:'',pa:0}),b={k:0,qt:0,eq:0,venc:-1,end:0};return[
 ['Escolham como jogar: todos juntos ou em grupos.',sala('cofre',{...b,ph:'intro'})],
 ['Em grupos, cada equipe escolhe o seu nome pelo celular. Ele aparece na tela.',sala('cofre',{...b,ph:'times',eq:2,gr:{a:0,b:1,c:1}}),'a'],
 ['Todos juntos: a tábua mostra o código da sala, e cada celular mostra só algumas pistas. Descubram e digitem a senha para abrir a grade.',sala('cofre',{...b,ph:'jogo',sl:[r(['a','b','c'],0)]}),'a'],
 ['Na última sala, o rolo se abre e mostra um versículo.',sala('cofre',{...b,ph:'fim',win:1,fr:['Lâmpada para os meus pés é a tua palavra.','Salmo 119:105'],sl:[r(['a','b','c'],3)]})],
 ['Na corrida, a tela mostra em que sala está cada equipe.',sala('cofre',{...b,ph:'jogo',eq:2,nota:'Avançou: Os Valentes!',sl:[r(['a'],2),r(['b','c'],1)]})]]},
linha(){const i=t=>TXT.linha.findIndex(e=>e[1]===t),x=i('Deus cria o mundo'),y=i('Davi vence Golias'),z=i('Jesus nasce em Belém'),b={h:{a:[x],b:[y],c:[z]},ev:[x,y,z]};return[
 ['Cada um recebe a sua carta. Sem falar, toque em "Colocar agora" quando achar que é a sua vez.',sala('linha',{...b,ph:'mesa',line:[['a',x]]}),'b'],
 ['No fim, as cartas viram e mostram o lugar certo de cada uma.',sala('linha',{...b,ph:'fim',line:[['a',x],['c',z],['b',y]]},{a:1})]]},
cena(){const b={c:0,pal:{a:[2,0,3,1],b:[0,3,1,2],c:[1,2,0,3]},ch:{a:[0]},ok:{}},t={a:[0,2],b:[0,3],c:[1,0]};return[
 ['O palco começa vazio. Cada um escolhe as peças que acha que estão no texto.',sala('cena',{...b,ph:'monta'}),'a'],
 ['A cena aparece completa. O que será que vai sumir?',sala('cena',{...b,ph:'cheia',ch:t})],
 ['O que não está no texto se desfaz, e a tela explica cada peça. No celular, cada um vê o que errou.',sala('cena',{...b,ph:'desfaz',ch:t},{a:1,b:1,c:2}),'b'],
 ['Modo Extremo: quem terminar primeiro acende as luzes, e a escolha acaba para todos.',sala('cena',{...b,ph:'monta',x:1,l:3,mx:{a:3},ch:{a:[0,1,3]}}),'a']]}};
E.nuvem=()=>{const pe=(a,b,c)=>[{ids:['a'],pos:a[0],mana:a[1]},{ids:['b'],pos:b[0],mana:b[1]},{ids:['c'],pos:c[0],mana:c[1]}],q={q:-1,o:[1,0,2],fora:[]},b={lg:1,ini:0,i:4,eq:0,qt:0,sig:2,noite:0,cx:6,cd:6,jo:{},res:[],end:1},j={0:{n:0},1:{n:2,...q,ok:1},2:{n:1,...q,ok:0}};return[
 ['Escolham como jogar: cada um por si ou em equipes.',sala('nuvem',{...b,ph:'intro',pe:[]})],
 ['A nuvem dá um sinal. Em segredo, cada um decide: acampar ou andar.',sala('nuvem',{...b,ph:'marcha',jo:{0:{n:0}},pe:pe([6,1],[4,2],[5,1])}),'b'],
 ['Quem quer andar responde uma pergunta na hora. Se errar e tiver maná, tenta de novo.',sala('nuvem',{...b,ph:'marcha',jo:{0:{n:0},1:{n:2,...q}},pe:pe([6,1],[4,2],[5,1])}),'b'],
 ['A nuvem se levantou: quem acertou anda. Pedro caiu em Elim, uma casa verde, e ganhou maná. O versículo do lugar aparece embaixo.',sala('nuvem',{...b,ph:'nuvem',lev:1,jo:j,vs:6,pe:pe([6,1],[6,3],[5,0]),res:[{n:0,de:6,via:[6],ef:''},{n:2,ok:1,de:4,via:[4,5,6],ef:6},{n:1,ok:0,de:5,via:[5],ef:''}]}),'b'],
 ['Se a nuvem fica parada, quem acampou ganha maná, e quem saiu sem ela volta.',sala('nuvem',{...b,noite:1,i:6,ph:'nuvem',lev:0,sig:1,jo:j,cx:6,nv:'Êxodo 40:37',pe:pe([6,2],[3,2],[4,0]),res:[{n:0,m:1,de:6,via:[6],ef:''},{n:2,ok:1,de:4,via:[4,3],ef:''},{n:1,ok:0,de:5,via:[5,4],ef:''}]}),'a'],
 ['Quem entra primeiro em Canaã vence e ganha 5 pontos a mais.',sala('nuvem',{...b,ph:'fim',venc:[1],win:1,cx:29,pe:pe([24,1],[29,0],[21,2])},{a:12,b:19,c:10})]]};
E.pastor=()=>{const n=(x,y,v,s,k,e=-1)=>({x,y,v,s,n:k,q:-1,o:k===3?[1,0,2]:[0,2],e}),b={um:0,coop:0,ov:'a',pa:'b',lo:['c'],rb:[],ok:{},al:{c:1},ln:3,pr:1,N:5,i:2,end:1,av:'',nos:[n(0,0,0,4,3)]};return[
 ['O jogo sorteia os papéis. Todos sabem quem é a ovelha, mas não quem é o pastor nem quem é lobo.',sala('pastor',{...b,ph:'papel'}),'c'],
 ['Na encruzilhada, cada placa é uma resposta. O pastor vê a certa e chama a ovelha.',sala('pastor',{...b,ph:'bif'}),'b'],
 ['O lobo recebe uma placa errada para defender, fingindo que é o pastor.',sala('pastor',{...b,ph:'bif'}),'c'],
 ['A ovelha ouve todo mundo e escolhe no celular dela.',sala('pastor',{...b,ph:'bif'}),'a'],
 ['Errou? Ela entra no vale escuro, e 1 das 3 lanternas se apaga. O contador fica no alto da tela.',sala('pastor',{...b,ph:'mostra',ln:2,res:{ok:0,q:-1,v:1,ov:'a'},nos:[n(0,0,0,4,3,0),n(980,-290,1,5,2)]},{c:1})],
 ['No vale há outra encruzilhada. Se acertar, ela volta ao caminho certo.',sala('pastor',{...b,ph:'bif',ln:2,nos:[n(980,-290,1,5,2)]}),'a'],
 ['Quando ela chega ao aprisco, vencem a ovelha, o pastor e o rebanho.',sala('pastor',{...b,ph:'mostra',ln:2,pr:5,res:{ok:1,q:-1,v:0,ov:'a'},nos:[{...n(0,0,0,9,3),fim:1}]})],
 ['No fim, a ovelha dá o palpite, e a tela revela quem era quem.',sala('pastor',{...b,ph:'fim',win:1,pal:'b'},{a:11,b:11,c:1})]]};
// troca o conteúdo só enquanto desenha
const comExemplo=(g,f)=>{const x=TXT.exemplo[g],v=TXT[g];if(!x||g==='cofre')return f();TXT[g]=x;try{return f()}finally{TXT[g]=v}};
const parado=h=>h.replace(/ data-end="[^"]*"([^>]*)>/g,'$1>7:42').replace(/ (id|data-(a|v|k|ctl|cod|how))="[^"]*"/g,'');
self.exemplos=(g,blocos)=>`<h3>Exemplos das telas</h3><div class="exs">${E[g]().map(([t,X,quem,real],i)=>{const d=()=>{const m=quem?`<figure class="mini cel"><div class="mbox"><div class="mi" data-g="${g}"><div class="ph">${parado(blocos(G[g].mao(X,quem)))}</div></div></div><figcaption>Celular de ${N[quem]}</figcaption></figure>`:'';
 return`<section class="ex ${quem?'':'so'}"><p><b>${i+1}</b>${esc(t)}</p><div class="par"><figure class="mini tela"><div class="mbox"><div class="mi" data-g="${g}">${art(g,'bgart').replace('</svg>',VEU(g==='linha'?.66:.58,0)+'</svg>')}<div class="wide">${parado(G[g].tela(X)+(ended(X)?placar(X):''))}</div></div></div><figcaption>Tela de todos</figcaption></figure>${m}</div></section>`};return real?d():comExemplo(g,d)}).join('')}</div>`;
// encolhe cada tela para caber na moldura
self.encolher=()=>{for(const b of document.querySelectorAll('.mbox')){const m=b.firstElementChild,z=b.clientWidth/m.offsetWidth;if(z>0){m.style.transform=`scale(${z})`;b.style.height=m.offsetHeight*z+'px'}}};
addEventListener('resize',encolher);
}
