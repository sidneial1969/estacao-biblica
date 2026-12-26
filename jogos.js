// Regras dos seis jogos. Cada jogo recebe a sala S e guarda o andamento em S.st (só dados simples: vai pela rede e fica salvo).
// tela: o que todos veem. mao: o que só um jogador vê. agir: jogada. ctl: botões do anfitrião. fez: já respondeu nesta fase?
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rnd=n=>Math.floor(Math.random()*n),range=n=>[...Array(n).keys()];
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const nm=(S,id)=>S.P[id]?.n||'Alguém',isKid=(S,id)=>!!S.P[id]?.k,give=(S,id,n)=>{if(S.P[id])S.P[id].p+=n},LV=['Crianças','Família','Mestre'];
// sorteia sem repetir até a lista acabar
function fresh(S,key,ids){const u=S.used[key]||=[];let l=ids.filter(i=>!u.includes(i));if(!l.length){S.used[key]=u.filter(i=>!ids.includes(i));l=ids}const x=l[rnd(l.length)];S.used[key].push(x);return x}
// sorteia n itens diferentes de uma lista, deixando para o fim os que já saíram em outras partidas
function novos(S,key,l,ok,n){const r=[];while(r.length<n){const p=range(l.length).filter(i=>ok(l[i])&&!r.includes(i));if(!p.length)break;r.push(fresh(S,key,p))}return r.map(i=>l[i])}
const all=(S,o)=>S.O.filter(i=>S.st.in.includes(i)).every(i=>o[i]!==undefined),names=(S,a)=>a.length?a.map(i=>nm(S,i)).join(', ').replace(/, ([^,]*)$/,' e $1'):'ninguém';
const low=t=>t[0].toLowerCase()+t.slice(1);
const count=(o,v)=>Object.values(o).filter(x=>x===v).length,secs=n=>Date.now()+n*1000;
const AGAIN=[{b:'Jogar outra vez',a:'de-novo'}],W=t=>({p:t}),plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const clock=e=>`<div class="clock" data-end="${Number(e)}" role="timer"></div>`;

const G={
testemunha:{nome:'A Testemunha Falsa',rodadas:1,lema:'Alguém recebeu um detalhe errado. Quem?',min:3,como:["Cada um recebe um detalhe secreto da mesma história. O detalhe de um de vocês está errado.", "Quando todos leem, começa o relógio. Contem o que viram, na ordem da tela, e façam perguntas. Ainda não vale abrir a Bíblia.", "Depois, cada um vota em quem está com a versão falsa. Nem ela sabe que é ela, por isso dá para votar em si mesmo.", "No nível Mestre é diferente: a testemunha falsa sabe e tenta enganar todo mundo."],
 fim:"A rodada termina quando todos votam. A tela mostra quem estava com o detalhe errado, como foi de verdade e onde conferir na Bíblia.",
 ganha:["Quem votou na testemunha falsa ganha 2 pontos.", "Se ela receber metade dos votos ou menos, ela escapa e ganha 3 pontos."],
 start(S){const s=fresh(S,'t',range(TXT.testemunha.length)),h=TXT.testemunha[s],f=h.f[S.lv-1],o=shuffle(S.O),v=shuffle(range(h.v.length).filter(i=>i!==f[3])),a={};o.slice(1).forEach((id,i)=>a[id]=v[i%v.length]);a[o[0]]=-1;S.st={ph:'ver',l:S.lv,s,a,liar:o[0],ord:shuffle(S.O),ok:{},vt:{},hi:{}}},
 h:S=>TXT.testemunha[S.st.s],d(S,id){const h=this.h(S),i=S.st.a[id];return i===-1?h.f[S.st.l-1]:h.v[i]},
 tela(S){const s=S.st,h=this.h(S),T=`<h1>${esc(h.t)}</h1>`;
  if(s.ph==='ver')return T+`<p class="lead">Leia o seu detalhe em segredo. Um de vocês ouviu a história errada.</p>`;
  if(s.ph==='fala')return T+clock(s.end)+`<p class="lead">Contem o que cada um viu, nesta ordem, e depois discutam.</p><div class="row c">${s.ord.map(i=>`<span class="chip">${esc(nm(S,i))}</span>`).join('')}</div>`;
  if(s.ph==='voto')return T+`<p class="lead">Quem está com a versão falsa? Votem agora.</p>`;
  const f=h.f[s.l-1];return `<h1>Era o detalhe de ${esc(nm(S,s.liar))}</h1><div class="pan veredito"><p class="mentira">${esc(f[0])}</p><h3>${esc(f[1])}</h3><p class="ref">Confiram em ${esc(f[2])}</p></div><div class="papeis">${s.ord.filter(i=>i!==s.liar&&S.P[i]).map(i=>{const d=this.d(S,i);return`<div class="papel"><b>${esc(nm(S,i))}</b><p>${esc(d[0])}</p><span class="ref">${esc(d[1])}</span></div>`}).join('')}</div><p class="lead">${s.win.length?`${esc(names(S,s.win))} ${s.win.length>1?'descobriram':'descobriu'}.`:'Ninguém descobriu.'} ${s.esc?esc(nm(S,s.liar))+' escapou da maioria!':''}</p>`},
 fez:(S,id)=>S.st.ph==='ver'?S.st.ok[id]:S.st.ph==='voto'?S.st.vt[id]!==undefined:null,
 mao(S,id){const s=S.st;if(s.ph==='fim')return[W(s.win.includes(id)?'Você descobriu! Ganhou 2 pontos.':id===s.liar?(s.esc?'Você escapou! Ganhou 3 pontos.':'Era você quem estava com a versão falsa.'):'Dessa vez ela escapou de você.')];
  const c=[{h:'O que você viu'},{big:this.d(S,id)[0]}];if(s.l===3&&id===s.liar)c.push(W('Esta é a versão falsa. Conte com convicção e não deixe ninguém perceber!'));
  if(s.ph==='ver')return[...c,s.ok[id]?W('Guarde segredo até todos lerem.'):{b:'Já li',a:'ok',go:1}];if(s.ph==='fala')return[...c,W('Conte com as suas palavras quando chegar a sua vez.')];
  if(s.vt[id]!==undefined)return[W(`Seu voto: ${nm(S,s.vt[id])}. Esperando os outros.`)];
  return[...c,{h:'Quem está com a versão falsa?'},...s.ord.filter(i=>S.P[i]).map(i=>({b:i===id?'Eu mesmo':nm(S,i),a:'voto',v:i})),...(isKid(S,id)?[s.hi[id]?W(`Dica: ${nm(S,s.hi[id])} contou a verdade.`):{b:'Quero uma dica',a:'dica'}]:[])]},
 agir(S,id,a,v){const s=S.st;if(a==='ok'&&s.ph==='ver'){s.ok[id]=1;if(all(S,s.ok))this.prox(S)}
  if(a==='voto'&&s.ph==='voto'&&s.in.includes(v)&&s.vt[id]===undefined){s.vt[id]=v;if(all(S,s.vt))this.prox(S)}
  if(a==='dica'&&isKid(S,id)&&!s.hi[id])s.hi[id]=shuffle(s.in.filter(i=>i!==id&&i!==s.liar))[0]},
 prox(S){const s=S.st;if(s.ph==='ver'){s.ph='fala';s.end=secs(45+s.in.length*20)}else if(s.ph==='fala')s.ph='voto';else if(s.ph==='voto'){s.ph='fim';s.win=s.in.filter(i=>s.vt[i]===s.liar&&(i!==s.liar||s.l<3));s.win.forEach(i=>give(S,i,2));const n=Object.keys(s.vt).length;s.esc=n>0&&count(s.vt,s.liar)<=n/2;if(s.esc)give(S,s.liar,3)}},
 ctl:S=>S.st.ph==='fim'?[{b:'Próxima rodada',a:'de-novo'}]:[{b:{ver:'Todos leram: conversar',fala:'Ir para a votação',voto:'Encerrar a votação'}[S.st.ph],a:'prox'}]},

caravana:{nome:'A Caravana',lema:'Uma viagem, muitas crises, todos juntos.',min:1,como:["Vocês viajam juntos, com água, pão e fé. A partir da segunda parada, cada trecho gasta 1 de água e 1 de pão.", "Em cada parada há uma crise da Bíblia. Todos votam no que fazer, e a maioria decide. No empate, vale o voto do guia.", "Depois, o guia da vez responde uma pergunta. Ela não vale pontos, mas, se ele acertar, a caravana ganha mantimentos. O guia muda a cada parada.", "Quem é criança recebe perguntas do nível Crianças."],
 fim:"O jogo termina na última parada, ou antes, se água, pão ou fé chegar a zero.",
 ganha:["Todos ganham ou perdem juntos: a caravana vence se chegar ao fim sem deixar nada zerar.", "Ponto da equipe: se a maioria escolher certo na crise, todos ganham 1 ponto, até quem errou.", "Ponto individual: quem escolheu certo ganha mais 1, mesmo que a maioria tenha errado. São no máximo 2 pontos por parada.", "No empate, a escolha do guia desempata. Se o guia acertou, vale como maioria certa.", "Se a caravana chegar ao fim, cada um ganha mais 3 pontos."],
 start(S){S.st={ph:'rota',sel:-1,l:S.lv,rt:0,i:0,re:Array(3).fill([7,6,5][S.lv-1]),vt:{},gd:rnd(S.O.length),sv:0,ac:0}},
 R:S=>TXT.caravana[S.st.rt],p(S){return this.R(S).p[S.st.i]},guia:S=>{const l=S.O.filter(i=>S.st.in.includes(i));return l[S.st.gd%l.length]},
 q(S){return this.p(S).q[isKid(S,this.guia(S))?0:S.st.l-1]},
 mapa(S){const s=S.st,r=this.R(S),n=r.p.length,X=i=>70+i*860/(n-1),Y=i=>112+Math.sin(i*1.9)*48;let d=`M${X(0)} ${Y(0)}`;for(let i=1;i<n;i++)d+=`C${X(i-.5)} ${Y(i-1)} ${X(i-.5)} ${Y(i)} ${X(i)} ${Y(i)}`;
  return`<svg class="mapa" viewBox="0 0 1000 230" role="img" aria-label="Caminho da viagem, parada ${s.i+1} de ${n}"><path d="${d}" fill="none" stroke="#d9a95a" stroke-width="16" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#7a4a1a" stroke-width="4" stroke-dasharray="3 14" stroke-linecap="round"/>${r.p.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(i)}" r="${i===s.i?18:12}" fill="${i<s.i?'#7a4a1a':i===s.i?'#ff8a2b':'#fff'}" stroke="#7a4a1a" stroke-width="4"/><text x="${X(i)}" y="${Y(i)+46}" text-anchor="middle">${esc(p.n)}</text>`).join('')}${at(r.i,X(s.i)-34,Y(s.i)-84,68,'#3b2410',r.i==='camel')}</svg>`},
 med(S,old){return`<div class="med">${[['water-drop','Água'],['bread','Pão'],['prayer','Fé']].map(([i,n],k)=>{const v=S.st.re[k],o=S.st.df?.[k]||0;return`<div class="${v<=2?'low':''}">${ic(i)}<b>${Number(v)}</b><span>${n}${old&&o?` (${o>0?'+':''}${Number(o)})`:''}</span></div>`}).join('')}</div>`},
 tela(S){const s=S.st;if(s.ph==='rota'){const e=TXT.caravana[s.sel];return`<h1>Para onde vai a caravana?</h1><p class="lead" role="status">${e?`Rota escolhida: ${esc(e.t)}.`:`São ${TXT.caravana.length} rotas. O anfitrião toca na que vocês querem fazer.`}</p><div class="papeis rotas">${TXT.caravana.map((r,i)=>`<button class="papel" data-ctl="1" data-a="rota" data-v="${i}" data-k="rota${i}" aria-pressed="${s.sel===i}">${ic(r.i)}<h3>${esc(r.t)}</h3><span class="ref">${esc(r.r)}, ${r.p.length} paradas</span></button>`).join('')}</div>`}
  if(s.ph==='fim')return`<h1>${s.win?'A caravana chegou!':'A caravana parou'}</h1><div class="pan">${this.mapa(S)}</div>${this.med(S)}<p class="lead">${s.win?`Vocês passaram por tudo juntos e acertaram ${Number(s.ac)} das ${this.R(S).p.length} perguntas.`:`Faltou ${['água','pão','fé'][s.re.findIndex(x=>x<=0)]||'fôlego'} em ${esc(this.p(S).n)}. Tentem de novo: agora vocês conhecem o caminho.`}</p>`;
  const p=this.p(S),c=p.c[s.ch];return`<div class="pan ${s.ph==='efeito'?'baixinho':''}">${this.mapa(S)}</div>${this.med(S,s.ph!=='crise')}`+(s.ph==='crise'?`<h1>${esc(p.n)}</h1><p class="lead">${esc(p.x)}</p>`:s.ph==='efeito'?`<h3>Vocês decidiram: ${esc(low(c[0]))}</h3><p class="lead">${esc(c[4])}${s.oa?' E aparece um oásis no caminho, bem na hora!':''}</p><div class="placar"><span>${s.eqp?`${s.dsp?'Empate, e o guia desempatou certo':'A maioria acertou'}: <i>+1 para todos</i>`:`A escolha certa era: ${esc(low(p.c[0][0]))}`}</span>${s.bon.length?`<span>Quem escolheu certo, <i>+1</i>: ${esc(names(S,s.bon.filter(i=>S.P[i])))}</span>`:''}</div><div class="pan"><p class="lead">${esc(p.b)}</p><p class="ref">${esc(p.r)}</p></div>`:
   s.ph==='perg'?`<h3>Pergunta para ${esc(nm(S,this.guia(S)))}</h3><h1>${esc(this.q(S)[0])}</h1><p class="lead">Só o guia responde. Os outros podem torcer!</p>`:`<h1>${s.an===0?'Certo!':'Quase!'}</h1><div class="pan"><p class="lead">${esc(s.qq[0])}</p><h3>${esc(s.qq[1][0])}</h3><p class="ref">${esc(s.qq[2])}</p></div>`)},
 fez(S,id){const s=S.st;return s.ph==='crise'?s.vt[id]!==undefined:s.ph==='perg'&&id===this.guia(S)?false:null},
 mao(S,id){const s=S.st;if(s.ph==='crise'){const p=this.p(S);return s.vt[id]!==undefined?[W(`Você votou em: ${low(p.c[s.vt[id]][0])}.`)]:[{h:p.n},W(p.x),...s.co.map(i=>({b:p.c[i][0],a:'voto',v:i}))]}
  if(s.ph==='perg'){if(id!==this.guia(S))return[W(`${nm(S,this.guia(S))} é o guia da vez.`)];const q=this.q(S);return[{h:'Você é o guia'},{big:q[0]},...s.qo.map(i=>({b:q[1][i],a:'resp',v:i}))]}if(s.ph==='efeito'&&s.in.includes(id)){const b=s.vt[id]===0,n=s.eqp+(b?1:0);return[{big:n===2?'Você e a maioria acertaram: 2 pontos!':n&&b?'A maioria errou, mas você acertou: 1 ponto!':n?'A maioria acertou: 1 ponto da equipe para você.':'Desta vez, nenhum ponto. Na próxima parada tem mais!'}]}return[W('Acompanhe a viagem na tela.')]},
 host(S,a,v){if(a==='rota'&&S.st.ph==='rota'&&TXT.caravana[v])S.st.sel=v},
 crise(S){const s=S.st;s.ph='crise';s.vt={};s.co=shuffle([0,1,2]);s.df=null;s.oa=0},
 add(S,d){const s=S.st;s.df=d;s.re=s.re.map((x,k)=>Math.max(0,Math.min(9,x+d[k])));if(s.re.some(x=>x<=0)&&s.l===1&&!s.sv){s.sv=1;s.oa=1;s.re=s.re.map(x=>Math.max(3,x))}},
 agir(S,id,a,v){const s=S.st;if(a==='voto'&&s.ph==='crise'&&[0,1,2].includes(v)&&s.vt[id]===undefined){s.vt[id]=v;if(all(S,s.vt))this.prox(S)}
  if(a==='resp'&&s.ph==='perg'&&id===this.guia(S)&&[0,1,2].includes(v)){s.an=v;s.qq=this.q(S);s.ph='resp';if(v===0){s.ac++;if(s.l<3)this.add(S,[1,1,0]);else{const m=s.re.indexOf(Math.min(...s.re));this.add(S,s.re.map((_,k)=>k===m?2:0))}}else this.add(S,[0,0,0])}},
 prox(S,v){const s=S.st;if(s.ph==='rota'){if(!TXT.caravana[s.sel])return;s.rt=s.sel;this.crise(S)}
  else if(s.ph==='crise'){const c=[0,1,2].map(i=>count(s.vt,i)),m=Math.max(...c),g=s.vt[this.guia(S)];s.ch=m===0?s.co[0]:c[g]===m?g:shuffle([0,1,2].filter(i=>c[i]===m))[0];
   // a escolha 0 é a certa: 1 ponto para todos se a maioria acertou e mais 1 para cada um que acertou
   s.eqp=m>0&&s.ch===0?1:0;s.bon=s.in.filter(i=>s.vt[i]===0);s.dsp=m>0&&c.filter(x=>x===m).length>1?1:0;for(const i of s.in)give(S,i,s.eqp+(s.vt[i]===0?1:0));const e=this.p(S).c[s.ch],t=s.i?1:0;this.add(S,[e[1]-t,e[2]-t,e[3]]);s.ph='efeito'}
  else if(s.ph==='efeito'){if(s.re.some(x=>x<=0)){s.ph='fim';s.win=0}else{s.ph='perg';s.qo=shuffle([0,1,2])}}
  else if(s.ph==='perg'){s.ph='resp';s.an=-1;s.qq=this.q(S);s.df=null}
  else if(s.ph==='resp'){s.gd++;if(s.i+1>=this.R(S).p.length){s.ph='fim';s.win=1;s.in.forEach(i=>give(S,i,3))}else{s.i++;this.crise(S)}}},
 ctl:S=>S.st.ph==='rota'?[...(S.st.sel>=0?[{b:'Partir nesta rota',a:'prox'}]:[]),...TXT.caravana.map((r,i)=>({b:r.t,a:'rota',v:i,cel:1,on:S.st.sel===i}))]:S.st.ph==='fim'?AGAIN:[{b:{crise:'Encerrar a votação',efeito:'Continuar',perg:'Pular a pergunta',resp:'Seguir viagem'}[S.st.ph],a:'prox'}]},

lugar:{nome:'No Lugar Dele',rodadas:1,lema:'A decisão é sua. De quem era a história?',min:2,como:["Uma pessoa é o protagonista da vez. Ela vive uma situação da Bíblia sem saber de quem é.", "Ela escolhe em segredo o que faria. Os outros tentam adivinhar a escolha. Vale ser sincero!", "Depois, todos tentam descobrir quem viveu aquilo na Bíblia."],
 fim:"A rodada termina quando a tela revela o personagem e o que ele fez. Na próxima história, o protagonista é outro. Joguem até todos passarem pelo palco.",
 ganha:["Quem adivinha a escolha ganha 1 ponto, e o protagonista ganha 1 por pessoa que acertou.", "Quem descobre o personagem ganha 2 pontos."],
 start(S){const c=fresh(S,'l',range(TXT.lugar.length).filter(i=>TXT.lugar[i].n===S.lv)),w=fresh(S,'lw',[...S.O]);S.st={ph:'esc',l:S.lv,c,who:w,co:shuffle([0,1,2]),qo:shuffle([0,1,2,3]),k2:1+rnd(3),e:{},q:{}}},
 c:S=>TXT.lugar[S.st.c],
 tela(S){const s=S.st,c=this.c(S),w=esc(nm(S,s.who));if(s.ph==='esc')return`<h3>${w} está no palco</h3><p class="lead sit">${esc(c.x)}</p><div class="papeis tres">${s.co.map(i=>`<div class="papel"><p>${esc(c.c[i])}</p></div>`).join('')}</div>`;
  if(s.ph==='mos'){const g=Object.keys(s.e).filter(i=>i!==s.who&&s.e[i]===s.e[s.who]);return`<h3>${w} faria assim:</h3><h1>${s.e[s.who]===undefined?'Não respondeu':esc(c.c[s.e[s.who]])}</h1><p class="lead">${g.length?`Quem adivinhou: ${esc(names(S,g))}.`:'Ninguém adivinhou.'}</p>`}
  if(s.ph==='quem')return`<h1>Quem viveu isso na Bíblia?</h1><p class="lead sit">${esc(c.x)}</p>`;
  const ok=Object.keys(s.q).filter(i=>s.q[i]===0);return`${ic(c.i).replace('ic"','ic gigante"')}<h1>${esc(c.q[0])}</h1><div class="pan"><p class="lead">${esc(c.b)}</p><p class="ref">${esc(c.r)}</p></div><p class="lead">${ok.length?`Acertaram: ${esc(names(S,ok))}.`:'Dessa vez ninguém acertou.'}</p>`},
 fez:(S,id)=>S.st.ph==='esc'?S.st.e[id]!==undefined:S.st.ph==='quem'?S.st.q[id]!==undefined:null,
 mao(S,id){const s=S.st,c=this.c(S);if(s.ph==='esc')return s.e[id]!==undefined?[W('Resposta guardada. Esperando os outros.')]:[{h:id===s.who?'O que você faria?':`O que ${nm(S,s.who)} vai escolher?`},{big:c.x},...s.co.map(i=>({b:c.c[i],a:'esc',v:i}))];
  if(s.ph==='quem')return s.q[id]!==undefined?[W(`Seu palpite: ${c.q[s.q[id]]}.`)]:[{h:'De quem é essa história?'},...s.qo.filter(i=>!isKid(S,id)||i===0||i===s.k2).map(i=>({b:c.q[i],a:'quem',v:i}))];
  return[W(s.ph==='fim'?(s.q[id]===0?'Você acertou! Mais 2 pontos.':`Era ${c.q[0]}.`):'Olhe a cena.')]},
 agir(S,id,a,v){const s=S.st;if(a==='esc'&&s.ph==='esc'&&[0,1,2].includes(v)&&s.e[id]===undefined){s.e[id]=v;if(all(S,s.e))this.prox(S)}if(a==='quem'&&s.ph==='quem'&&[0,1,2,3].includes(v)&&s.q[id]===undefined){s.q[id]=v;if(all(S,s.q))this.prox(S)}},
 prox(S){const s=S.st;if(s.ph==='esc'){s.ph='mos';if(s.e[s.who]!==undefined)for(const i in s.e)if(i!==s.who&&s.e[i]===s.e[s.who]){give(S,i,1);give(S,s.who,1)}}else if(s.ph==='mos')s.ph='quem';else if(s.ph==='quem'){s.ph='fim';for(const i in s.q)if(s.q[i]===0)give(S,i,2)}},
 ctl:S=>S.st.ph==='fim'?[{b:'Próxima história',a:'de-novo'}]:[{b:{esc:'Mostrar a escolha',mos:'De quem é a história?',quem:'Revelar'}[S.st.ph],a:'prox'}]},

cofre:{nome:'O Cofre do Escriba',lema:'Cada um tem um pedaço da senha.',min:1,como:["O cofre tem três trancas, e o tempo está correndo.", "Cada celular mostra só algumas pistas. Contem uns aos outros o que receberam.", "Podem e devem abrir a Bíblia: cada pista diz onde procurar. Dividam as tarefas: um procura, outro digita.", "Senha errada custa 15 segundos, e uma dica custa 30.", "Em grupos: depois da abertura, a tela pergunta como vocês vão jogar. Dá para dividir os jogadores em 2, 3 ou 4 equipes, cada uma com o seu cofre.", "Cada equipe escolhe o seu nome pelo celular. Pode ser o nome do capitão ou outro que vocês inventarem, como Os Valentes. É esse nome que aparece na tela. Quem não escolher fica com Grupo do Leão, do Cordeiro, da Pomba ou do Camelo.", "Uma equipe também pode usar um celular só: ao entrar na estação, digitem o nome da equipe no lugar do nome da pessoa.", "Corrida: a tela mostra só a barra de progresso de cada equipe. Nela, senha errada trava a fechadura por 15 segundos, e dica, por 30. Na mesma sala, falem baixo!", "Modo Extremo: ligue ao tocar em \"Jogar no Modo Extremo\", aqui embaixo, ou na tela em que vocês escolhem os grupos. São cinco trancas, com uma mensagem cifrada e uma linha do tempo embaralhada. As pistas dizem só o livro, sem o versículo, e a senha errada custa 30 segundos."],
 fim:"O jogo termina quando a última tranca se abre ou quando o tempo acaba: 10 minutos no nível Crianças, 9 no Família, 8 no Mestre e 10 no Extremo. Na corrida, termina assim que um grupo abre o cofre.",
 ganha:["Todos juntos: o grupo inteiro vence se abrir todas as trancas a tempo.", "Corrida: vence o grupo que abrir o cofre primeiro. Se o tempo acabar, vence quem abriu mais trancas.", "Cada tranca aberta vale 1 ponto para todos do grupo, não importa quem digitou a senha.", "O grupo que vence ganha mais 3 pontos para cada um."],
 GR:[['Grupo do Leão','lion'],['Grupo do Cordeiro','sheep'],['Grupo da Pomba','dove'],['Grupo do Camelo','camel']],
 nivel:S=>S.xt?4:S.lv,
 // nome da equipe: o que ela escolheu ou, se não escolheu, o do bicho
 eqn(S,g){return S.tn?.[g]||this.GR[g][0]},
 selo:S=>S.st.l===4?'<span class="selo">Modo Extremo</span>':'',
 // as trancas de um cofre
 trancas(S){const l=this.nivel(S),x=l===4,C=TXT.cofre,ks=shuffle(['key','lion','dove','sail','harp','wheat','star','grapes']),n=x?5:l===1?3:4,ok=v=>x?v[0]>=2:v[0]<=l&&v[0]>=l-1,pick=novos(S,'num',C.num,v=>x?v[0]===3:ok(v),n),w=C.palavra[l-1],word=w[fresh(S,'w'+l,range(w.length))],ja=[],
  // se o livro tem o nome da resposta, a referência entregaria o segredo
  R=(r,nome)=>nome&&plain(r).includes(plain(nome))?'Esta vem sem referência. Pensem bem!':x?'Procurem em '+r.replace(/\s\d+:.*$/,''):r,
  letra=c=>{const o=C.letra[c],bom=v=>l>1||!v[3],p=range(o.length).filter(i=>bom(o[i])),q=p.filter(i=>!ja.includes(o[i][0])),v=o[fresh(S,'L'+c,q.length?q:p)];ja.push(v[0]);return v};
  const b=novos(S,'gr',C.grande,ok,n);let sg,sum;do{sg=b.map((_,i)=>i===0||l===1?1:Math.random()<.5?1:-1);sum=b.reduce((t,v,i)=>t+v[1]*sg[i],0)}while(sum<1);
  const lk=[
   {t:'num',ans:pick.map(v=>v[1]).join(''),sy:ks.slice(0,n),cl:shuffle(pick.map((v,i)=>({i:ks[i],q:v[2],r:R(v[3]),e:shuffle([v[1],v[1]<8?v[1]+2:v[1]-2]).join(' ou ')})))},
   {t:'pal',ans:word,cl:shuffle([...word].map((c,i)=>{const v=letra(c);return{n:`${i+1}ª letra`,q:v[1],r:R(v[2],v[0])}}))},
   {t:'soma',ans:String(sum),cl:shuffle(b.map((v,i)=>({n:sg[i]>0?'Some':'Tire',q:v[2],r:R(v[3]),e:l===1?String(v[1]):''})))}];
  if(x){// mensagem cifrada: cada letra andou tantas casas quanto a resposta da pista
   const f=C.cifra[fresh(S,'cf',range(C.cifra.length))],k=novos(S,'num',C.num,v=>v[0]>=2&&v[1]>1&&v[1]<7&&!pick.includes(v),1)[0],AZ='ABCDEFGHIJKLMNOPQRSTUVWXYZ';lk.splice(2,0,{t:'cifra',ans:f[0],sy:[...f[0]].map(c=>AZ[(AZ.indexOf(c)+k[1])%26]),cl:shuffle([{n:'O segredo da cifra',q:'Cada letra andou algumas casas para a frente no alfabeto de A a Z. Voltem o mesmo número de casas.',r:'De Z, volta para Y'},{n:'Quantas casas',q:k[2],r:R(k[3])},{n:'Quem é',q:f[1],r:R(f[2],f[0])}])});
   const ev=shuffle(range(TXT.linha.length)).slice(0,5),L=shuffle(['A','B','C','D','E']),o=ev.map((e,i)=>[e,L[i]]).sort((a,b)=>a[0]-b[0]);lk.push({t:'ordem',ans:o.map(v=>v[1]).join(''),cl:shuffle(o).map(([e,z])=>({n:'Letra '+z,q:TXT.linha[e][1],r:''}))})}
  return lk},
 // sl: as salas em jogo (uma, com todos juntos, ou duas, na corrida)
 start(S){S.st={ph:'intro',l:S.lv,k:0,qt:0,eq:0,venc:-1,sl:[]}},
 sorteia(S){const g={};shuffle(S.st.in).forEach((id,i)=>g[id]=i%S.st.eq);S.st.gr=g},
 abre(S){const s=S.st,sala=(ids,lk)=>({ids,lk,k:0,rev:0,bad:'',tv:0,ult:''}),a=this.trancas(S);s.l=this.nivel(S);
  // na mesma sala (com TV), senhas diferentes para ninguém copiar de ouvido; à distância, cofres iguais
  s.sl=s.eq?range(s.eq).map(g=>sala(s.in.filter(i=>s.gr[i]===g),g&&S.mode!=='on'?this.trancas(S):JSON.parse(JSON.stringify(a)))):[sala([...s.in],a)];if(s.eq){s.ph='larga';s.end=secs(5)}else this.vale(S)},
 vale(S){const s=S.st;s.ph='jogo';s.end=secs([600,540,480,600][s.l-1])},
 minha:(S,id)=>S.st.sl.findIndex(r=>r.ids.includes(id)),
 meus(r,id){const c=r.lk[r.k].cl,j=r.ids.indexOf(id),n=r.ids.length;return j<0?[]:j>=c.length?[c[j%c.length]]:c.filter((_,i)=>i%n===j)},
 trilho:r=>`<div class="trancas">${r.lk.map((_,i)=>`<span class="${i<r.k?'ab':i===r.k?'at':''}">Tranca ${i+1}${i<r.k?': aberta':''}</span>`).join('')}</div>`,
 visor(r){const k=r.lk[r.k],a=k.ans;return`<h3>${{num:'Cada desenho vale um número. Descubram a senha.',pal:'A primeira letra de cada resposta forma uma palavra.',soma:'Façam a conta com todas as pistas.',cifra:'Decifrem a mensagem do escriba.',ordem:'Ponham as letras em ordem, do acontecimento mais antigo ao mais recente.'}[k.t]}</h3><div class="discos">${k.t==='soma'?`<div class="disco larga">${r.rev?`termina em ${esc(a.slice(-1))}`:'?'}</div>`:[...a].map((c,i)=>`<div class="disco">${k.t==='num'?ic(k.sy[i]):k.t==='cifra'?`<i class="cf">${esc(k.sy[i])}</i>`:`<i>${i+1}ª</i>`}<b>${i<r.rev?esc(c):'?'}</b></div>`).join('')}</div>`},
 // na corrida, a tela mostra só a barra: ninguém vê senhas nem pistas do outro grupo
 grupos(S,ids,meio){return`<div class="duelo n${Number(S.st.eq)} ${S.st.ph==='fim'?'acabou':''}">${range(S.st.eq).map(g=>`<section class="g${g} ${S.st.venc===g?'venceu':''}"><h2>${ic(this.GR[g][1])}<span>${esc(this.eqn(S,g))}</span></h2><p class="gente">${esc(ids(g).map(i=>nm(S,i)).join(', '))||'Ninguém ainda'}</p>${meio(g)}</section>`).join('')}</div>`},
 barra(S,r,g){const p=Math.round(100*r.k/r.lk.length);return`<div class="barra" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(this.eqn(S,g))}"><div style="width:${p}%"></div><span style="left:${p}%">${ic(this.GR[g][1])}</span></div>`},
 tela(S){const s=S.st;if(s.ph==='intro'){const n=s.in.length,um=S.mode==='um',C=(v,i,t,x,ok)=>`<button class="papel" data-ctl="1" data-a="modo" data-v="${v}" data-k="modo${v}" aria-pressed="${s.qt===v}" ${ok?'':'disabled'}><span class="ics">${i.map(ic).join('')}</span><h3>${t}</h3><span class="ref">${x}</span></button>`;
   return`<h1>Como vocês vão jogar?</h1><p class="lead">${um?'Num aparelho só, joguem todos juntos.':`${n===1?'1 jogador conectado':`${Number(n)} jogadores conectados`}. Toquem na opção que vocês querem.`}</p><div class="papeis modos">${C(0,['scroll-unfurled'],'Todos juntos','Um cofre só para o grupo inteiro abrir',true)}${[2,3,4].map(g=>C(g,this.GR.slice(0,g).map(x=>x[1]),`${g} grupos`,um?'Precisa dos celulares':n<g?`Precisa de ${g} jogadores ou mais. ${g-n>1?'Faltam '+(g-n):'Falta 1'}.`:'Corrida: quem abre o cofre primeiro?',!um&&n>=g)).join('')}</div><button class="papel extremo" data-ctl="1" data-a="extremo" data-v="null" data-k="extremo" aria-pressed="${!!S.xt}">${ic('hourglass')}<h3>Modo Extremo: ${S.xt?'ligado':'desligado'}</h3><span class="ref">Cinco trancas, uma mensagem cifrada e pistas sem o versículo</span></button>`}
  if(s.ph==='times')return`<h1>Corrida dos cofres</h1><p class="lead">${Number(s.eq)} grupos, ${Number(s.eq)} cofres. No celular, escolham o nome da equipe ou troquem de grupo.</p>${this.grupos(S,g=>s.in.filter(i=>S.P[i]&&s.gr[i]===g),()=>'')}${this.pronto(S)?'':'<p class="lead">Cada grupo precisa de pelo menos uma pessoa.</p>'}`;
  const r=s.sl[0],n=k=>k===1?'1 tranca':`${Number(k)} trancas`;
  if(s.ph==='larga')return this.selo(S)+`<h1>Preparar...</h1><div class="clock gig" data-s="1" data-end="${Number(s.end)}" role="timer"></div><p class="lead">Abram a Bíblia. As pistas já vão aparecer nos celulares.</p>`;
  if(s.eq){const fim=s.ph==='fim',v=s.sl[s.venc];return(fim?`<h1>${v?`Vitória: ${esc(this.eqn(S,s.venc))}!`:'Empate!'}</h1><p class="lead">${v?(v.k>=v.lk.length?`No rolo estava escrito: ${esc(s.fr?.[0]||'')} (${esc(s.fr?.[1]||'')}) São ${v.k+3} pontos para cada um da equipe.`:`O tempo acabou, e este grupo foi mais longe: ${Number(v.k+3)} pontos para cada um.`):'O tempo acabou, e ninguém ficou sozinho na frente.'}</p>`:`${this.selo(S)}${clock(s.end)}<p class="lead" role="status">${esc(s.nota||'Valendo!')}</p>`)+this.grupos(S,g=>s.sl[g].ids.filter(i=>S.P[i]),g=>{const q=s.sl[g];return this.barra(S,q,g)+(fim?`<p>${q.k<q.lk.length?`Faltavam: ${esc(q.lk.slice(q.k).map(x=>x.ans).join(', '))}`:'Cofre aberto!'}</p>`:'')})}
  if(s.ph==='fim')return`<h1>${s.win?'O cofre se abriu!':'O tempo acabou'}</h1><div class="pan"><p class="lead">${s.win?`No rolo do escriba estava escrito: ${esc(s.fr?.[0]||TXT.cofre.frases[0][0])}`:`As senhas que faltavam: ${esc(r.lk.slice(r.k).map(x=>x.ans).join(', '))}.`}</p><p class="ref">${s.win?esc(s.fr?.[1]||TXT.cofre.frases[0][1]):''}</p></div><p class="lead">${s.win?`Trabalho em equipe: ${r.k+3} pontos para cada um.`:r.k?`Vocês abriram ${n(r.k)}: ${r.k===1?'1 ponto':`${Number(r.k)} pontos`} para cada um.`:'Tentem de novo: agora vocês já sabem como funciona.'}</p>`;
  return this.selo(S)+this.trilho(r)+clock(s.end)+this.visor(r)+(r.bad?`<p class="lead" role="status">${esc(r.bad)}</p>`:'')},
 fez:()=>null,
 mao(S,id){const s=S.st;if(s.ph==='intro')return[W('Prepare a sua Bíblia. As pistas vão aparecer aqui.')];
  if(s.ph==='times')return[{h:'Sua equipe'},{big:this.eqn(S,s.gr[id])},{cod:'Escolham o nome da equipe',a:'nome',max:18,btn:'Usar este nome',ex:'Pode ser o nome do capitão'},...range(s.eq).filter(g=>g!==s.gr[id]).map(g=>({b:'Mudar para: '+this.eqn(S,g),i:this.GR[g][1],a:'troca',v:g}))];
  const g=this.minha(S,id),r=s.sl[g];if(!r)return[W('Você entra no próximo jogo.')];
  if(s.ph==='fim')return[W(s.eq?(s.venc===g?'Seu grupo venceu a corrida!':s.venc<0?'Empate! Que tal um desempate?':'Outro grupo chegou antes. Peçam a revanche!'):s.win?`Vocês conseguiram! ${r.k+3} pontos para cada um.`:'Foi por pouco. Tentem outra vez.')];
  if(s.ph==='larga')return[{h:this.eqn(S,g)},W('Preparar... As pistas vão aparecer aqui!')];
  const k=r.lk[r.k],kid=isKid(S,id);return[...(s.eq?[{h:this.eqn(S,g)},{visor:g}]:[]),{h:'Suas pistas'},...this.meus(r,id).map(c=>({pista:c.q,r:c.r,i:c.i,n:c.n||'',e:kid&&c.e?`Ajuda: ${c.e}`:''})),...(r.tv?[W('A fechadura travou! Aproveitem para conferir as pistas.')]:[{cod:k.t==='pal'||k.t==='cifra'?'Palavra':k.t==='ordem'?'Letras em ordem':'Senha',a:'cod',max:k.ans.length+2},...(s.eq?[{b:'Pedir dica (trava por 30 segundos)',a:'dicag',v:r.k}]:[])])]},
 // custo de um erro ou dica: na corrida trava a fechadura do grupo; com todos juntos, tira tempo do relógio
 custa(S,r,n){if(S.st.eq)r.tv=secs(n);else S.st.end-=n*1000},
 dica(S,r){const m=r.lk[r.k].t==='soma'?1:r.lk[r.k].ans.length-1;if(r.rev<m){r.rev++;this.custa(S,r,30)}},
 agir(S,id,a,v){const s=S.st;if(a==='troca'&&s.ph==='times'&&id in s.gr&&range(s.eq).includes(v)){s.gr[id]=v;return}if(a==='nome'&&s.ph==='times'&&id in s.gr){const n=String(v??'').replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,18);if(n)(S.tn||={})[s.gr[id]]=n;return}if(s.ph!=='jogo')return;const g=this.minha(S,id),r=s.sl[g];if(!r||r.tv)return;
  if(a==='dicag'&&s.eq&&v===r.k)return this.dica(S,r);if(a!=='cod')return;v=plain(String(v)).slice(0,14);if(!v||v===r.ult)return;
  if(v===r.lk[r.k].ans){r.bad='';r.rev=0;r.k++;r.ult=v;s.k++;r.ids.forEach(i=>give(S,i,1));s.nota=`Avançou: ${this.eqn(S,g)}!`;if(r.k>=r.lk.length)this.acaba(S,g)}
  else{const n=s.l===4?30:15;this.custa(S,r,n);r.bad=`${nm(S,id)} tentou ${v}. Não abriu: ${s.eq?`fechadura travada por ${n} segundos`:`menos ${n} segundos`}.`;s.err=(s.err||0)+1}},
 acaba(S,g){const s=S.st;s.ph='fim';s.fr=novos(S,'fr',TXT.cofre.frases,()=>true,1)[0];s.venc=g;s.win=g>=0?1:0;if(s.win)s.sl[g].ids.forEach(i=>give(S,i,3))},
 pronto:S=>range(S.st.eq).every(g=>S.st.in.some(i=>S.P[i]&&S.st.gr[i]===g)),
 prox(S){const s=S.st;if(s.ph==='intro'){if(s.qt&&s.in.length>=s.qt&&S.mode!=='um'){s.eq=s.qt;s.ph='times';this.sorteia(S)}else this.abre(S)}else if(s.ph==='times'&&this.pronto(S))this.abre(S)},
 host(S,a,v){const s=S.st;if(a==='modo'&&s.ph==='intro'&&(v===0||[2,3,4].includes(v)&&v<=s.in.length&&S.mode!=='um'))s.qt=v;if(a==='extremo'&&s.ph==='intro')S.xt=S.xt?0:1;if(a==='dica'&&s.ph==='jogo'&&!s.eq)this.dica(S,s.sl[0]);if(s.ph==='times'){if(a==='sorteia'){S.tn={};this.sorteia(S)}if(a==='volta'){s.eq=0;s.ph='intro'}}},
 // segundos que faltam, para a trilha acelerar
 falta:S=>(S.st.end-Date.now())/1000,
 tick(S){const s=S.st,t=Date.now();if(s.ph==='larga'&&t>s.end){this.vale(S);return true}if(s.ph!=='jogo')return;let m=false;for(const r of s.sl)if(r.tv&&t>r.tv){r.tv=0;m=true}
  if(t>s.end){m=true;const M=Math.max(...s.sl.map(r=>r.k)),l=s.sl.filter(r=>r.k===M);this.acaba(S,s.eq&&l.length===1?s.sl.indexOf(l[0]):-1)}return m},
 ctl(S){const s=S.st;return s.ph==='fim'?AGAIN:s.ph==='intro'?[{b:s.qt?'Montar os grupos':'Começar o tempo',a:'prox'},{b:'Todos juntos',a:'modo',v:0,cel:1,on:s.qt===0},...(S.mode==='um'?[]:[2,3,4].filter(n=>n<=s.in.length).map(n=>({b:`${n} grupos`,a:'modo',v:n,cel:1,on:s.qt===n}))),{b:'Modo Extremo: '+(S.xt?'ligado':'desligado'),a:'extremo',cel:1,on:!!S.xt}]:s.ph==='times'?[{b:'Começar a corrida',a:'prox'},{b:'Sortear de novo',a:'sorteia'},{b:'Voltar',a:'volta'}]:s.eq?[]:[{b:'Pedir dica (menos 30 segundos)',a:'dica'}]}},

linha:{nome:'Linha do Tempo Muda',lema:'Coloquem tudo em ordem. Sem falar!',min:2,como:["Cada um recebe acontecimentos da Bíblia.", "O grupo precisa colocar todos em ordem, do mais antigo ao mais recente, sem dizer uma palavra.", "Valem gestos, caretas e mímica. Quando achar que é a sua vez, toque em \"Colocar agora\".", "Quem joga à distância pode ligar a câmera e desligar o microfone."],
 fim:"O jogo termina quando a última carta é colocada. Então a tela vira as cartas e mostra o lugar certo de cada uma.",
 ganha:["O desafio é do grupo: a linha perfeita é a que tem todas as cartas no lugar.", "Cada carta no lugar certo vale 1 ponto para o dono."],
 start(S){const n=S.O.length,per=n<3?3:n<5?2:1,T=n*per,L=TXT.linha,p=range(L.length).filter(i=>L[i][0]<=S.lv),w=S.lv===3?Math.min(p.length,Math.ceil(T*1.7)):p.length,o=rnd(p.length-w+1),ev=shuffle(p.slice(o,o+w)).slice(0,T),h={};S.O.forEach((id,i)=>h[id]=ev.slice(i*per,i*per+per).sort((a,b)=>a-b));S.st={ph:'mesa',l:S.lv,h,ev:[...ev].sort((a,b)=>a-b),line:[]}},
 tela(S){const s=S.st,L=TXT.linha,fim=s.ph==='fim';if(fim&&!s.line.length)return'<h1>Rodada encerrada</h1>';const ok=s.line.filter(([,e],i)=>s.ev[i]===e).length;return`<h1>${!fim?'Silêncio!':ok===s.ev.length?'Linha perfeita!':`${ok} de ${s.ev.length} no lugar certo`}</h1><p class="lead">${fim?(ok===s.ev.length?'E ninguém falou nada. Será?':'Cada carta mostra a posição certa.'):'Do mais antigo ao mais recente. Só gestos.'}</p><div class="fio">${s.ev.map((_,i)=>{const c=s.line[i];if(!c)return`<div class="carta vazia"><span>${i+1}</span></div>`;const e=L[c[1]],p=s.ev.indexOf(c[1]);return fim?`<div class="carta aberta ${p===i?'certa':'errada'}" style="animation-delay:${i*.35}s"><b>${esc(e[1])}</b><span class="ref">${esc(e[2])}</span><i>${p===i?'No lugar':`Era a ${p+1}ª`}</i></div>`:`<div class="carta verso"><span>${i+1}</span><b>${esc(nm(S,c[0]))}</b></div>`}).join('')}</div>`},
 rest:(S,id)=>(S.st.h[id]||[]).filter(e=>!S.st.line.some(c=>c[1]===e)),fez(S,id){return S.st.ph==='mesa'?!this.rest(S,id).length:null},
 mao(S,id){if(S.st.ph==='fim')return[W('Vejam a linha revelada.')];const r=this.rest(S,id);return r.length?[{h:'Suas cartas: não mostre nem fale!'},...r.flatMap(e=>{const x=TXT.linha[e];return[{big:x[1],r:isKid(S,id)||S.st.l===1?x[3]:''},{b:'Colocar agora',a:'por',v:e,go:1}]})]:[W('Suas cartas já estão na linha. Continue em silêncio!')]},
 agir(S,id,a,v){const s=S.st;if(a==='por'&&s.ph==='mesa'&&this.rest(S,id).includes(v)){s.line.push([id,v]);if(s.line.length===s.ev.length)this.prox(S)}},
 prox(S){const s=S.st;if(s.ph!=='mesa')return;s.ph='fim';s.line.forEach(([id,e],i)=>s.ev[i]===e&&give(S,id,1))},
 host(S,a){if(a==='desfaz'&&S.st.ph==='mesa')S.st.line.pop()},
 ctl:S=>S.st.ph==='fim'?AGAIN:[...(S.st.line.length?[{b:'Devolver a última carta',a:'desfaz'}]:[]),{b:'Encerrar e revelar',a:'prox'}]},

cena:{nome:'A Cena que se Desfaz',rodadas:1,lema:'O que a Bíblia diz, e o que a gente imagina.',min:1,como:["O teatro de sombras começa vazio. Cada um escolhe as peças que acha que estão no texto daquela história.", "Quando todos terminam, a cena aparece completa.", "Conversem: o que vai sumir? Então tudo o que não está no texto se desfaz.", "No celular, cada um vê as peças que colocou: as erradas aparecem riscadas, com a explicação.", "No nível Mestre, as peças são bem mais difíceis de julgar."],
 fim:"A rodada termina quando a cena se desfaz. A tela explica cada peça e diz onde conferir.",
 ganha:["Cada peça sua que fica na cena vale 1 ponto. As que somem não tiram pontos."],
 start(S){const c=fresh(S,'c',range(TXT.cena.length)),E=TXT.cena[c].e,pal={};for(const id of S.O){const k=isKid(S,id),l=k?1:S.lv,n=k||l===1?4:6,p=range(E.length).filter(i=>E[i][0]<=l),t=shuffle(p.filter(i=>E[i][3])),f=shuffle(p.filter(i=>!E[i][3]));let a=[...t.slice(0,2),...f.slice(0,2)];a=[...a,...shuffle(p.filter(i=>!a.includes(i))).slice(0,n-a.length)];pal[id]=shuffle(a)}S.st={ph:'monta',l:S.lv,c,pal,ch:{},ok:{}}},
 c:S=>TXT.cena[S.st.c],max:(S,id)=>S.st.pal[id]?.length>4?3:2,
 pecas:S=>[...new Set(S.st.in.flatMap(i=>S.st.ch[i]||[]))].sort((a,b)=>a-b),
 tela(S){const s=S.st,c=this.c(S),p=this.pecas(S),fim=s.ph==='desfaz',CEU=['star','dove','raven','angel-outfit','angel-wings','rainbow','heavy-rain','lightning-storm','snowflake-1','sunbeams','windy-stripes','talk','fire','night-sleep','flaming-sword','olive'],sky=p.filter(i=>CEU.includes(c.e[i][1])),gr=p.filter(i=>!sky.includes(i)),h=c.h.map(x=>/^#[0-9a-f]{6}$/.test(x)?x:'#000');
  const row=(l,cl)=>`<div class="${cl}">${s.ph==='monta'?'':l.map(i=>`<figure class="${fim?(c.e[i][3]?'fica':'some'):''}">${ic(c.e[i][1])}<figcaption>${esc(c.e[i][2])}</figcaption></figure>`).join('')}</div>`;
  const falta=c.e.filter((e,i)=>e[3]&&e[0]<=s.l&&!p.includes(i));
  return`<h1>${esc(c.t)}</h1><div class="sombra ${fim?'curta':''}" style="--ceu:${h[0]};--chao:${h[1]}">${row(sky,'alto')}${row(gr,'baixo')}${s.ph==='monta'?`<p class="lead">O palco está vazio. O que havia nesta história?</p>`:''}</div>${s.ph==='cheia'?'<p class="lead">Olhem bem. O que vocês acham que vai sumir?</p>':fim?`<div class="papeis">${p.map(i=>c.e[i]).map(e=>`<div class="papel ${e[3]?'':'nao'}"><b>${esc(e[2])}: ${e[3]?'está no texto':'não está'}</b><p>${esc(e[4])}</p><span class="ref">${esc(e[5])}</span></div>`).join('')}</div>${falta.length?`<p class="lead">Ninguém lembrou: ${esc(falta.map(e=>e[2]).join(', '))}.</p>`:''}`:''}<p class="ref">Leiam a história em ${esc(c.r)}</p>`},
 fez:(S,id)=>S.st.ph==='monta'?!!S.st.ok[id]:null,
 mao(S,id){const s=S.st,c=this.c(S);if(s.ph==='monta'){if(s.ok[id])return[W('Peças entregues. Esperando os outros.')];const ch=s.ch[id]||[],m=this.max(S,id);return[{h:`Escolha ${m} peças que estão no texto`},...(s.pal[id]||[]).map(i=>({b:c.e[i][2],i:c.e[i][1],a:'peca',v:i,on:ch.includes(i),dis:!ch.includes(i)&&ch.length>=m})),{b:'Pronto',a:'ok',go:1,dis:!ch.length}]}
  const t=s.ch[id]||[],n=t.filter(i=>c.e[i][3]).length;if(!t.length)return[W('Você não colocou peças nesta cena.')];
  if(s.ph==='cheia')return[{h:'O que você colocou'},...t.map(i=>({peca:c.e[i][2],i:c.e[i][1]})),W('Será que alguma vai sumir?')];
  return[{h:n===t.length?'Você acertou tudo!':n?`Você acertou ${n} de ${t.length}`:'Desta vez, tudo se desfez'},...t.map(i=>{const e=c.e[i];return{peca:e[2],i:e[1],ok:e[3]?1:0,x:e[4],r:e[5]}})]},
 agir(S,id,a,v){const s=S.st;if(s.ph!=='monta'||s.ok[id])return;const ch=s.ch[id]||=[];if(a==='peca'&&s.pal[id]?.includes(v)){const j=ch.indexOf(v);if(j>=0)ch.splice(j,1);else if(ch.length<this.max(S,id))ch.push(v)}if(a==='ok'&&ch.length){s.ok[id]=1;if(all(S,s.ok))this.prox(S)}},
 prox(S){const s=S.st;if(s.ph==='monta')s.ph='cheia';else if(s.ph==='cheia'){s.ph='desfaz';const c=this.c(S);for(const i of s.in)give(S,i,(s.ch[i]||[]).filter(x=>c.e[x][3]).length)}},
 ctl:S=>S.st.ph==='desfaz'?[{b:'Outra cena',a:'de-novo'}]:[{b:S.st.ph==='monta'?'Acender as luzes':'Desfazer o que não está no texto',a:'prox'}]}
};
// abertura: a história do jogo, contada antes da primeira rodada
const abertura=S=>{const a=TXT.abertura[S.g];return`<div class="wide abre"><div class="medalha">${ic(a.i)}</div><div class="conto"><h1>${esc(a.t)}</h1>${a.p.map((t,i)=>`<p class="lead" style="animation-delay:${.5+i*1.6}s">${esc(t)}</p>`).join('')}${a.r?`<p class="ref">${esc(a.r)}</p>`:''}</div></div>`};
const ctlDe=S=>S.ab?[{b:'Começar',a:'abrir'}]:G[S.g].ctl(S);
const GS=['testemunha','caravana','lugar','cofre','linha','cena'];
// cada jogo começa do zero; nos jogos de rodadas curtas (rodadas:1), os pontos somam de uma rodada para a outra
const zera=S=>{for(const i of S.O)S.P[i].p=0};
function begin(S,g){S.g=g;S.fin=0;S.n++;G[g].start(S);S.st.in=[...S.O];S.st.p0=Object.fromEntries(S.O.map(i=>[i,S.P[i].p]))}
// placar no fim de cada rodada e pódio da estação
const ended=S=>!!S.g&&['fim','desfaz'].includes(S.st.ph),rank=S=>[...S.O].sort((a,b)=>S.P[b].p-S.P[a].p),lugarDe=(S,id)=>1+S.O.filter(i=>S.P[i].p>S.P[id].p).length;
const placar=S=>`<div class="placar"><b>Placar</b>${rank(S).map(i=>{const d=S.P[i].p-(S.st.p0?.[i]??S.P[i].p);return`<span>${lugarDe(S,i)}º ${esc(nm(S,i))}: ${Number(S.P[i].p)}${d>0?` <i>+${Number(d)}</i>`:''}</span>`}).join('')}</div>`;
function podio(S){const l=rank(S).filter(i=>S.P[i].p>0),c=l.filter(i=>lugarDe(S,i)===1);if(!c.length)return'<div class="wide"><h1>Ainda não há pontos</h1></div>';const top=l.slice(0,3),o=top.length>1?[top[1],top[0],...top.slice(2)]:top;
 return`<div class="wide"><h1>${c.length>1?'Empate no topo!':esc(nm(S,c[0]))+' venceu!'}</h1><p class="lead">${c.length>1?`${esc(names(S,c))} dividem o primeiro lugar.`:'Parabéns a todos que jogaram.'}</p><div class="podio">${o.map(i=>`<div class="d${lugarDe(S,i)}"><h3>${esc(nm(S,i))}</h3><div><b>${lugarDe(S,i)}º</b><span>${Number(S.P[i].p)} ${S.P[i].p===1?'ponto':'pontos'}</span></div></div>`).join('')}</div>${l.length>3?`<div class="placar">${l.slice(3).map(i=>`<span>${lugarDe(S,i)}º ${esc(nm(S,i))}: ${Number(S.P[i].p)}</span>`).join('')}</div>`:''}</div>`}
// toda jogada passa por aqui, no aparelho do anfitrião
function doAct(S,id,a,v){if(!S.g||S.ab||!S.P[id]||!S.st.in.includes(id))return;G[S.g].agir(S,id,a,v)}
function doHost(S,a,v){const g=G[S.g];if(!g)return;if(S.ab){if(a==='abrir'){S.ab=0}return}if(a==='de-novo'){if(S.O.length<g.min)return'poucos';if(!g.rodadas)zera(S);begin(S,S.g)}else if(a==='prox')g.prox(S,v);else g.host?.(S,a,v)}
if(typeof module!=='undefined')module.exports={G,GS,begin,doAct,doHost,zera,ended,placar,podio,abertura,ctlDe};
