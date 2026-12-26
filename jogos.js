// Regras dos seis jogos. Cada jogo recebe a sala S e guarda o andamento em S.st (só dados simples: vai pela rede e fica salvo).
// tela: o que todos veem. mao: o que só um jogador vê. agir: jogada. ctl: botões do anfitrião. fez: já respondeu nesta fase?
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),rnd=n=>Math.floor(Math.random()*n),range=n=>[...Array(n).keys()];
const shuffle=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const nm=(S,id)=>S.P[id]?.n||'Alguém',isKid=(S,id)=>!!S.P[id]?.k,give=(S,id,n)=>{if(S.P[id])S.P[id].p+=n},LV=['Crianças','Família','Mestre'];
// sorteia sem repetir até a lista acabar
function fresh(S,key,ids){const u=S.used[key]||=[];let l=ids.filter(i=>!u.includes(i));if(!l.length){S.used[key]=u.filter(i=>!ids.includes(i));l=ids}const x=l[rnd(l.length)];S.used[key].push(x);return x}
const all=(S,o)=>S.O.filter(i=>S.st.in.includes(i)).every(i=>o[i]!==undefined),names=(S,a)=>a.length?a.map(i=>nm(S,i)).join(', ').replace(/, ([^,]*)$/,' e $1'):'ninguém';
const low=t=>t[0].toLowerCase()+t.slice(1);
const count=(o,v)=>Object.values(o).filter(x=>x===v).length,secs=n=>Date.now()+n*1000;
const AGAIN=[{b:'Jogar outra vez',a:'de-novo'}],W=t=>({p:t}),plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const clock=e=>`<div class="clock" data-end="${Number(e)}" role="timer"></div>`;

const G={
testemunha:{nome:'A Testemunha Falsa',lema:'Alguém recebeu um detalhe errado. Quem?',min:3,como:["Cada um recebe um detalhe secreto da mesma história. O detalhe de um de vocês está errado.", "Quando todos leem, começa o relógio. Contem o que viram, na ordem da tela, e façam perguntas. Ainda não vale abrir a Bíblia.", "Depois, cada um vota em quem está com a versão falsa. Nem ela sabe que é ela, por isso dá para votar em si mesmo.", "No nível Mestre é diferente: a testemunha falsa sabe e tenta enganar todo mundo."],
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
 ctl:S=>S.st.ph==='fim'?AGAIN:[{b:{ver:'Todos leram: conversar',fala:'Ir para a votação',voto:'Encerrar a votação'}[S.st.ph],a:'prox'}]},

caravana:{nome:'A Caravana',lema:'Uma viagem, muitas crises, todos juntos.',min:1,como:["Vocês viajam juntos, com água, pão e fé. A partir da segunda parada, cada trecho gasta 1 de água e 1 de pão.", "Em cada parada há uma crise da Bíblia. Todos votam no que fazer, e a maioria decide. No empate, vale o voto do guia.", "Depois, o guia da vez responde uma pergunta. Se acertar, a caravana ganha mantimentos. O guia muda a cada parada.", "Quem é criança recebe perguntas do nível Crianças."],
 fim:"O jogo termina na última parada, ou antes, se água, pão ou fé chegar a zero.",
 ganha:["Todos ganham ou perdem juntos: a caravana vence se chegar ao fim sem deixar nada zerar.", "Chegando ao fim, cada um ganha 3 pontos.", "O guia ganha 2 pontos por pergunta certa."],
 start(S){S.st={ph:'rota',l:S.lv,rt:0,i:0,re:Array(3).fill([7,6,5][S.lv-1]),vt:{},gd:rnd(S.O.length),sv:0,ac:0}},
 R:S=>TXT.caravana[S.st.rt],p(S){return this.R(S).p[S.st.i]},guia:S=>{const l=S.O.filter(i=>S.st.in.includes(i));return l[S.st.gd%l.length]},
 q(S){return this.p(S).q[isKid(S,this.guia(S))?0:S.st.l-1]},
 mapa(S){const s=S.st,r=this.R(S),n=r.p.length,X=i=>70+i*860/(n-1),Y=i=>112+Math.sin(i*1.9)*48;let d=`M${X(0)} ${Y(0)}`;for(let i=1;i<n;i++)d+=`C${X(i-.5)} ${Y(i-1)} ${X(i-.5)} ${Y(i)} ${X(i)} ${Y(i)}`;
  return`<svg class="mapa" viewBox="0 0 1000 230" role="img" aria-label="Caminho da viagem, parada ${s.i+1} de ${n}"><path d="${d}" fill="none" stroke="#d9a95a" stroke-width="16" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#7a4a1a" stroke-width="4" stroke-dasharray="3 14" stroke-linecap="round"/>${r.p.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(i)}" r="${i===s.i?18:12}" fill="${i<s.i?'#7a4a1a':i===s.i?'#ff8a2b':'#fff'}" stroke="#7a4a1a" stroke-width="4"/><text x="${X(i)}" y="${Y(i)+46}" text-anchor="middle">${esc(p.n)}</text>`).join('')}${at(r.i,X(s.i)-34,Y(s.i)-84,68,'#3b2410',r.i==='camel')}</svg>`},
 med(S,old){return`<div class="med">${[['water-drop','Água'],['bread','Pão'],['prayer','Fé']].map(([i,n],k)=>{const v=S.st.re[k],o=S.st.df?.[k]||0;return`<div class="${v<=2?'low':''}">${ic(i)}<b>${Number(v)}</b><span>${n}${old&&o?` (${o>0?'+':''}${Number(o)})`:''}</span></div>`}).join('')}</div>`},
 tela(S){const s=S.st;if(s.ph==='rota')return`<h1>Para onde vai a caravana?</h1><p class="lead">São ${TXT.caravana.length} rotas. O anfitrião escolhe uma.</p><div class="papeis rotas">${TXT.caravana.map(r=>`<div class="papel">${ic(r.i)}<h3>${esc(r.t)}</h3><span class="ref">${esc(r.r)}, ${r.p.length} paradas</span></div>`).join('')}</div>`;
  if(s.ph==='fim')return`<h1>${s.win?'A caravana chegou!':'A caravana parou'}</h1><div class="pan">${this.mapa(S)}</div>${this.med(S)}<p class="lead">${s.win?`Vocês passaram por tudo juntos e acertaram ${Number(s.ac)} das ${this.R(S).p.length} perguntas.`:`Faltou ${['água','pão','fé'][s.re.findIndex(x=>x<=0)]||'fôlego'} em ${esc(this.p(S).n)}. Tentem de novo: agora vocês conhecem o caminho.`}</p>`;
  const p=this.p(S),c=p.c[s.ch];return`<div class="pan">${this.mapa(S)}</div>${this.med(S,s.ph!=='crise')}`+(s.ph==='crise'?`<h1>${esc(p.n)}</h1><p class="lead">${esc(p.x)}</p>`:s.ph==='efeito'?`<h3>Vocês decidiram: ${esc(low(c[0]))}</h3><p class="lead">${esc(c[4])}${s.oa?' E aparece um oásis no caminho, bem na hora!':''}</p><div class="pan"><p class="lead">${esc(p.b)}</p><p class="ref">${esc(p.r)}</p></div>`:
   s.ph==='perg'?`<h3>Pergunta para ${esc(nm(S,this.guia(S)))}</h3><h1>${esc(this.q(S)[0])}</h1><p class="lead">Só o guia responde. Os outros podem torcer!</p>`:`<h1>${s.an===0?'Certo!':'Quase!'}</h1><div class="pan"><p class="lead">${esc(s.qq[0])}</p><h3>${esc(s.qq[1][0])}</h3><p class="ref">${esc(s.qq[2])}</p></div>`)},
 fez(S,id){const s=S.st;return s.ph==='crise'?s.vt[id]!==undefined:s.ph==='perg'&&id===this.guia(S)?false:null},
 mao(S,id){const s=S.st;if(s.ph==='crise'){const p=this.p(S);return s.vt[id]!==undefined?[W(`Você votou em: ${low(p.c[s.vt[id]][0])}.`)]:[{h:p.n},W(p.x),...s.co.map(i=>({b:p.c[i][0],a:'voto',v:i}))]}
  if(s.ph==='perg'){if(id!==this.guia(S))return[W(`${nm(S,this.guia(S))} é o guia da vez.`)];const q=this.q(S);return[{h:'Você é o guia'},{big:q[0]},...s.qo.map(i=>({b:q[1][i],a:'resp',v:i}))]}return[W('Acompanhe a viagem na tela.')]},
 crise(S){const s=S.st;s.ph='crise';s.vt={};s.co=shuffle([0,1,2]);s.df=null;s.oa=0},
 add(S,d){const s=S.st;s.df=d;s.re=s.re.map((x,k)=>Math.max(0,Math.min(9,x+d[k])));if(s.re.some(x=>x<=0)&&s.l===1&&!s.sv){s.sv=1;s.oa=1;s.re=s.re.map(x=>Math.max(3,x))}},
 agir(S,id,a,v){const s=S.st;if(a==='voto'&&s.ph==='crise'&&[0,1,2].includes(v)&&s.vt[id]===undefined){s.vt[id]=v;if(all(S,s.vt))this.prox(S)}
  if(a==='resp'&&s.ph==='perg'&&id===this.guia(S)&&[0,1,2].includes(v)){s.an=v;s.qq=this.q(S);s.ph='resp';if(v===0){s.ac++;give(S,id,2);if(s.l<3)this.add(S,[1,1,0]);else{const m=s.re.indexOf(Math.min(...s.re));this.add(S,s.re.map((_,k)=>k===m?2:0))}}else this.add(S,[0,0,0])}},
 prox(S,v){const s=S.st;if(s.ph==='rota'){s.rt=TXT.caravana[v]?v:0;this.crise(S)}
  else if(s.ph==='crise'){const c=[0,1,2].map(i=>count(s.vt,i)),m=Math.max(...c),g=s.vt[this.guia(S)];s.ch=m===0?s.co[0]:c[g]===m?g:c.indexOf(m);const e=this.p(S).c[s.ch],t=s.i?1:0;this.add(S,[e[1]-t,e[2]-t,e[3]]);s.ph='efeito'}
  else if(s.ph==='efeito'){if(s.re.some(x=>x<=0)){s.ph='fim';s.win=0}else{s.ph='perg';s.qo=shuffle([0,1,2])}}
  else if(s.ph==='perg'){s.ph='resp';s.an=-1;s.qq=this.q(S);s.df=null}
  else if(s.ph==='resp'){s.gd++;if(s.i+1>=this.R(S).p.length){s.ph='fim';s.win=1;s.in.forEach(i=>give(S,i,3))}else{s.i++;this.crise(S)}}},
 ctl:S=>S.st.ph==='rota'?TXT.caravana.map((r,i)=>({b:r.t,a:'prox',v:i})):S.st.ph==='fim'?AGAIN:[{b:{crise:'Encerrar a votação',efeito:'Continuar',perg:'Pular a pergunta',resp:'Seguir viagem'}[S.st.ph],a:'prox'}]},

lugar:{nome:'No Lugar Dele',lema:'A decisão é sua. De quem era a história?',min:2,como:["Uma pessoa é o protagonista da vez. Ela vive uma situação da Bíblia sem saber de quem é.", "Ela escolhe em segredo o que faria. Os outros tentam adivinhar a escolha. Vale ser sincero!", "Depois, todos tentam descobrir quem viveu aquilo na Bíblia."],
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

cofre:{nome:'O Cofre do Escriba',lema:'Cada um tem um pedaço da senha.',min:1,como:["O cofre tem três trancas, e o tempo está correndo.", "Cada celular mostra só algumas pistas. Contem uns aos outros o que receberam.", "Podem e devem abrir a Bíblia: cada pista diz onde procurar.", "Qualquer um pode digitar a senha. Senha errada custa 15 segundos.", "O anfitrião pode pedir uma dica: revela uma parte da senha e custa 30 segundos."],
 fim:"O jogo termina quando a terceira tranca se abre ou quando o tempo acaba: 10 minutos no nível Crianças, 9 no Família e 8 no Mestre.",
 ganha:["Todos ganham ou perdem juntos: vocês vencem se abrirem as três trancas a tempo.", "Cada tranca aberta vale 1 ponto para todos, não importa quem digitou a senha.", "Se o cofre abrir, cada um ganha mais 3 pontos. No total, 6 para cada um."],
 start(S){const l=S.lv,C=TXT.cofre,ks=shuffle(['key','lion','dove','sail','harp','wheat','star','grapes']),n=l===1?3:4,pick=shuffle(C.num.filter(x=>x[0]<=l&&x[0]>=l-1)).slice(0,n),w=C.palavra[l-1],word=w[fresh(S,'w'+l,range(w.length))],use={};
  let b,sg,sum;do{b=shuffle(C.grande.filter(x=>x[0]<=l&&x[0]>=l-1)).slice(0,n);sg=b.map((_,i)=>i===0||l===1?1:Math.random()<.5?1:-1);sum=b.reduce((t,x,i)=>t+x[1]*sg[i],0)}while(sum<1);
  S.st={ph:'intro',l,k:0,rev:0,bad:'',lk:[
   {t:'num',ans:pick.map(x=>x[1]).join(''),sy:ks.slice(0,n),cl:shuffle(pick.map((x,i)=>({i:ks[i],q:x[2],r:x[3],e:shuffle([x[1],x[1]<8?x[1]+2:x[1]-2]).join(' ou ')})))},
   {t:'pal',ans:word,cl:shuffle([...word].map((c,i)=>{const o=C.letra[c],j=(use[c]=(use[c]??-1)+1)%o.length;return{n:i+1,q:o[j][0],r:o[j][1]}}))},
   {t:'soma',ans:String(sum),cl:shuffle(b.map((x,i)=>({s:sg[i],q:x[2],r:x[3],e:l===1?String(x[1]):''})))}]}},
 meus(S,id){const c=S.st.lk[S.st.k].cl,l=S.st.in,j=l.indexOf(id),n=l.length;return j<0?[]:j>=c.length?[c[j%c.length]]:c.filter((_,i)=>i%n===j)},
 tela(S){const s=S.st;if(s.ph==='intro')return`<h1>O Cofre do Escriba</h1><p class="lead">Um escriba guardou um tesouro atrás de três trancas. As pistas estão espalhadas entre vocês. Peguem uma Bíblia!</p>`;
  if(s.ph==='fim')return`<h1>${s.win?'O cofre se abriu!':'O tempo acabou'}</h1><div class="pan"><p class="lead">${s.win?'O tesouro do escriba era um rolo com uma frase: a palavra de Deus é lâmpada para os pés e luz para o caminho.':`As senhas que faltavam: ${esc(s.lk.slice(s.k).map(x=>x.ans).join(', '))}.`}</p><p class="ref">${s.win?'Salmo 119:105':''}</p></div><p class="lead">${s.win?'Trabalho em equipe: 6 pontos para cada um.':s.k?`Vocês abriram ${s.k===1?'1 tranca: 1 ponto':`${Number(s.k)} trancas: ${Number(s.k)} pontos`} para cada um.`:'Tentem de novo: agora vocês já sabem como funciona.'}</p>`;
  const k=s.lk[s.k],a=k.ans;return`<div class="trancas">${s.lk.map((_,i)=>`<span class="${i<s.k?'ab':i===s.k?'at':''}">Tranca ${i+1}${i<s.k?': aberta':''}</span>`).join('')}</div>${clock(s.end)}<h3>${{num:'Cada desenho vale um número. Descubram a senha.',pal:'A primeira letra de cada resposta forma uma palavra.',soma:'Façam a conta com todas as pistas.'}[k.t]}</h3><div class="discos">${k.t==='soma'?`<div class="disco larga">${s.rev?`termina em ${esc(a.slice(-1))}`:'?'}</div>`:[...a].map((c,i)=>`<div class="disco">${k.t==='num'?ic(k.sy[i]):`<i>${i+1}ª</i>`}<b>${i<s.rev?esc(c):'?'}</b></div>`).join('')}</div>${s.bad?`<p class="lead" role="status">${esc(s.bad)}</p>`:''}`},
 fez:()=>null,
 mao(S,id){const s=S.st;if(s.ph==='intro')return[W('Prepare a sua Bíblia. As pistas vão aparecer aqui.')];if(s.ph==='fim')return[W(s.win?'Vocês conseguiram! 6 pontos para cada um.':'Foi por pouco. Tentem outra vez.')];
  const k=s.lk[s.k],kid=isKid(S,id);return[{h:'Suas pistas'},...this.meus(S,id).map(c=>({pista:c.q,r:c.r,i:c.i,n:c.n?`${c.n}ª letra`:c.s?(k.cl.length&&c.s>0?'Some':'Tire'):'',e:kid&&c.e?`Ajuda: ${c.e}`:''})),{cod:k.t==='pal'?'Palavra':'Senha',a:'cod',max:k.ans.length+2}]},
 agir(S,id,a,v){const s=S.st;if(a!=='cod'||s.ph!=='jogo')return;v=plain(String(v)).slice(0,10);if(!v)return;if(v===s.lk[s.k].ans){s.bad='';s.rev=0;s.k++;s.in.forEach(i=>give(S,i,1));if(s.k>=s.lk.length){s.ph='fim';s.win=1;s.in.forEach(i=>give(S,i,3))}}else{s.end-=15000;s.bad=`${nm(S,id)} tentou ${v}. Não abriu: menos 15 segundos.`}},
 prox(S){const s=S.st;if(s.ph==='intro'){s.ph='jogo';s.end=secs([600,540,480][s.l-1])}},
 host(S,a){const s=S.st;if(a==='dica'&&s.ph==='jogo'){const m=s.lk[s.k].t==='soma'?1:s.lk[s.k].ans.length-1;if(s.rev<m){s.rev++;s.end-=30000}}},
 tick(S){const s=S.st;if(s.ph==='jogo'&&Date.now()>s.end){s.ph='fim';s.win=0;return true}},
 ctl(S){return S.st.ph==='fim'?AGAIN:S.st.ph==='intro'?[{b:'Começar o tempo',a:'prox'}]:[{b:'Pedir dica (menos 30 segundos)',a:'dica'}]}},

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

cena:{nome:'A Cena que se Desfaz',lema:'O que a Bíblia diz, e o que a gente imagina.',min:1,como:["O teatro de sombras começa vazio. Cada um escolhe as peças que acha que estão no texto daquela história.", "Quando todos terminam, a cena aparece completa.", "Conversem: o que vai sumir? Então tudo o que não está no texto se desfaz.", "No nível Mestre, as peças são bem mais difíceis de julgar."],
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
  const t=(s.ch[id]||[]);return s.ph==='cheia'?[W('Suas peças estão no palco: '+t.map(i=>c.e[i][2]).join(', ')+'.')]:[W(`Das suas ${t.length} peças, ${t.filter(i=>c.e[i][3]).length} ficaram na cena.`)]},
 agir(S,id,a,v){const s=S.st;if(s.ph!=='monta'||s.ok[id])return;const ch=s.ch[id]||=[];if(a==='peca'&&s.pal[id]?.includes(v)){const j=ch.indexOf(v);if(j>=0)ch.splice(j,1);else if(ch.length<this.max(S,id))ch.push(v)}if(a==='ok'&&ch.length){s.ok[id]=1;if(all(S,s.ok))this.prox(S)}},
 prox(S){const s=S.st;if(s.ph==='monta')s.ph='cheia';else if(s.ph==='cheia'){s.ph='desfaz';const c=this.c(S);for(const i of s.in)give(S,i,(s.ch[i]||[]).filter(x=>c.e[x][3]).length)}},
 ctl:S=>S.st.ph==='desfaz'?[{b:'Outra cena',a:'de-novo'}]:[{b:S.st.ph==='monta'?'Acender as luzes':'Desfazer o que não está no texto',a:'prox'}]}
};
// abertura: a história do jogo, contada antes da primeira rodada
const abertura=S=>{const a=TXT.abertura[S.g];return`<div class="wide abre"><div class="medalha">${ic(a.i)}</div><div class="conto"><h1>${esc(a.t)}</h1>${a.p.map((t,i)=>`<p class="lead" style="animation-delay:${.5+i*1.6}s">${esc(t)}</p>`).join('')}${a.r?`<p class="ref">${esc(a.r)}</p>`:''}</div></div>`};
const ctlDe=S=>S.ab?[{b:S.g==='cofre'?'Começar o tempo':'Começar',a:'abrir'}]:G[S.g].ctl(S);
const GS=['testemunha','caravana','lugar','cofre','linha','cena'];
function begin(S,g){S.g=g;S.fin=0;S.n++;G[g].start(S);S.st.in=[...S.O];S.st.p0=Object.fromEntries(S.O.map(i=>[i,S.P[i].p]))}
// placar no fim de cada rodada e pódio da estação
const ended=S=>!!S.g&&['fim','desfaz'].includes(S.st.ph),rank=S=>[...S.O].sort((a,b)=>S.P[b].p-S.P[a].p),lugarDe=(S,id)=>1+S.O.filter(i=>S.P[i].p>S.P[id].p).length;
const placar=S=>`<div class="placar"><b>Placar</b>${rank(S).map(i=>{const d=S.P[i].p-(S.st.p0?.[i]??S.P[i].p);return`<span>${lugarDe(S,i)}º ${esc(nm(S,i))}: ${Number(S.P[i].p)}${d>0?` <i>+${Number(d)}</i>`:''}</span>`}).join('')}</div>`;
function podio(S){const l=rank(S).filter(i=>S.P[i].p>0),c=l.filter(i=>lugarDe(S,i)===1);if(!c.length)return'<div class="wide"><h1>Ainda não há pontos</h1></div>';const top=l.slice(0,3),o=top.length>1?[top[1],top[0],...top.slice(2)]:top;
 return`<div class="wide"><h1>${c.length>1?'Empate no topo!':esc(nm(S,c[0]))+' venceu!'}</h1><p class="lead">${c.length>1?`${esc(names(S,c))} dividem o primeiro lugar.`:'Parabéns a todos que jogaram.'}</p><div class="podio">${o.map(i=>`<div class="d${lugarDe(S,i)}"><h3>${esc(nm(S,i))}</h3><div><b>${lugarDe(S,i)}º</b><span>${Number(S.P[i].p)} ${S.P[i].p===1?'ponto':'pontos'}</span></div></div>`).join('')}</div>${l.length>3?`<div class="placar">${l.slice(3).map(i=>`<span>${lugarDe(S,i)}º ${esc(nm(S,i))}: ${Number(S.P[i].p)}</span>`).join('')}</div>`:''}</div>`}
// toda jogada passa por aqui, no aparelho do anfitrião
function doAct(S,id,a,v){if(!S.g||S.ab||!S.P[id]||!S.st.in.includes(id))return;G[S.g].agir(S,id,a,v)}
function doHost(S,a,v){const g=G[S.g];if(!g)return;if(S.ab){if(a==='abrir'){S.ab=0;if(S.g==='cofre')g.prox(S)}return}if(a==='de-novo'){if(S.O.length>=g.min)begin(S,S.g);else return'poucos'}else if(a==='prox')g.prox(S,v);else g.host?.(S,a)}
if(typeof module!=='undefined')module.exports={G,GS,begin,doAct,doHost,ended,placar,podio,abertura,ctlDe};
