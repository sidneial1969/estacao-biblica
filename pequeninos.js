// Cantinho dos Pequeninos: cinco brincadeiras para crianças de 1 ano e meio a 3 anos, para brincar com um adulto ao lado.
// Não há pontos, tempo nem erro: todo toque faz algo bonito. As figuras foram modeladas em 3D para a Estação (modelo3d/pequeninos).
(()=>{'use strict';
const V=(document.currentScript?.src.match(/v=(\d+)/)||[])[1]||0,DIR='peq/',M=self.PEQ_MEDIDAS||{};
const guarda={get(){try{return localStorage.getItem('estacao-peq-modo')||'toca'}catch{return'toca'}},set(v){try{localStorage.setItem('estacao-peq-modo',v)}catch{}}};
let livre=false,raiz=null,cena=null,vez=0,modo=guarda.get(),timers=[],falaEl=null,ultimo=0,dica=null,noQuarto=false,foco=null;
const FIM=Symbol('fim'),E=(t,c,h='')=>{const e=document.createElement(t);if(c)e.className=c;e.innerHTML=h;return e},url=n=>`${DIR}${n}.webp?v=${V}`,sorteia=l=>[...l].map(x=>[Math.random(),x]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),um=l=>l[Math.random()*l.length|0];
const IC={casa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3 2.6 11.2c-.7.6-.3 1.8.7 1.8H5v6.4c0 .9.7 1.6 1.6 1.6H10v-5.4h4V21h3.4c.9 0 1.6-.7 1.6-1.6V13h1.7c1 0 1.4-1.2.7-1.8z"/></svg>',denovo:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5M19.8 2.8v4.6h-4.6"/></svg>'};
/* ---------- tempo: tudo para quando a criança sai da brincadeira ---------- */
const espera=ms=>new Promise((ok,no)=>{const v=vez;timers.push(setTimeout(()=>v===vez?ok():no(FIM),ms))});
function limpa(){vez++;livre=false;somAte=0;mudo=0;timers.forEach(clearTimeout);timers=[];clearInterval(dica);try{speechSynthesis.cancel()}catch{}}
/* ---------- voz ---------- */
let vozes=[],falaN=0;const achaVoz=()=>{try{const l=speechSynthesis.getVoices().filter(v=>/^pt[-_]BR/i.test(v.lang));vozes=[...l.filter(v=>/luciana|francisca|google|camila|vit[oó]ria|maria/i.test(v.name)),...l]}catch{}};
// diz a frase e só segue quando ela termina (ou quando já daria tempo, se o aparelho não tiver voz)
function diz(t,mostra=t){if(mudo)return Promise.resolve();ultimo=Date.now();const falta=Math.max(0,somAte-Date.now());if(falaEl)falaEl.textContent=mostra;const v=vez;return new Promise((ok,no)=>{let foi=0;const fim=()=>{if(!foi++){ultimo=Date.now();v===vez?ok():no(FIM)}};timers.push(setTimeout(fim,falta+900+t.length*(self.speechSynthesis?110:62)));
 try{speechSynthesis.cancel()}catch{}const minha=++falaN,fala=()=>{if(v!==vez||minha!==falaN)return;try{const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';if(!vozes.length)achaVoz();if(vozes[0])u.voice=vozes[0];u.rate=.86;u.pitch=1.15;const t0=Date.now();u.onend=()=>{const d=Date.now()-t0;setTimeout(fim,d<250?t.length*62:260)};u.onerror=()=>setTimeout(fim,t.length*62);self.PEQ._u=u;speechSynthesis.resume();speechSynthesis.speak(u)}catch{setTimeout(fim,t.length*62)}};falta?timers.push(setTimeout(fala,falta)):fala()})}
/* ---------- sons ---------- */
function nota(f,t=0,d=.5,v=.12,tipo='sine'){try{const a=SOM.ctx(),o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g).connect(a.destination);o.start(s);o.stop(s+d+.05)}catch{}}
// até quando dura o som que está tocando: a voz espera por ele
let somAte=0,mudo=0;const ocupa=ms=>{somAte=Math.max(somAte,Date.now()+ms)},DURA={ovelha:900,vaca:1450,leao:1350,elefante:1100,cachorro:600,gato:850,pato:800,passarinho:850,girafa:900,coelho:400,peixe:450,peixe2:450,borboleta:500,agua:1500},som=n=>{if(SONS[n]&&speaking())try{speechSynthesis.cancel()}catch{}SONS[n]?.();ocupa(DURA[n]||0)};
const plim=(k=0)=>ocupa(420)||[784,988,1175].forEach((f,i)=>nota(f*(1+k*.06),i*.07,.6,.09)),festa=()=>ocupa(650)||[523,659,784,1047,1319].forEach((f,i)=>nota(f,i*.11,.9,.1)),pop=()=>nota(520,0,.14,.12,'triangle');
// voz de bicho: uma fonte de som passando por "bocas" (formantes)
function bicho({p,d,tipo='sawtooth',f=[700,1200],q=5,v=.3,trem=0,ruido=0,ini=0}){try{const a=SOM.ctx(),s=a.currentTime+ini,g=a.createGain(),o=a.createOscillator();o.type=tipo;p.forEach(([t,h],i)=>i?o.frequency.linearRampToValueAtTime(h,s+t*d):o.frequency.setValueAtTime(h,s));
 g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+Math.min(.06,d*.2));g.gain.setValueAtTime(v,s+d*.65);g.gain.exponentialRampToValueAtTime(.0001,s+d);
 if(trem){const l=a.createOscillator(),lg=a.createGain();l.frequency.value=trem;lg.gain.value=v*.45;l.connect(lg).connect(g.gain);l.start(s);l.stop(s+d)}
 const src=[o];if(ruido){const n=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1)*ruido;n.buffer=b;src.push(n)}
 for(const h of f){const b=a.createBiquadFilter();b.type='bandpass';b.frequency.value=h;b.Q.value=q;src.forEach(x=>x.connect(b));b.connect(g)}g.connect(a.destination);src.forEach(x=>{x.start(s);x.stop?.(s+d+.02)})}catch{}}
const SONS={
 ovelha(){bicho({p:[[0,330],[.2,390],[1,320]],d:.85,f:[620,1500,2400],trem:11,v:.34})},
 vaca(){bicho({p:[[0,150],[.25,185],[1,125]],d:1.4,f:[330,720],q:4,v:.5})},
 leao(){bicho({p:[[0,95],[.3,150],[1,70]],d:1.3,f:[300,750,1300],trem:24,ruido:.4,q:2,v:.4})},
 elefante(){bicho({p:[[0,420],[.25,760],[.6,820],[1,520]],d:1.05,f:[900,1900,2900],trem:32,q:3,v:.3})},
 cachorro(){for(const t of[0,.3])bicho({p:[[0,420],[.3,560],[1,240]],d:.2,f:[650,1300],ruido:.15,q:3,v:.5,ini:t})},
 gato(){bicho({p:[[0,480],[.35,760],[1,430]],d:.8,f:[900,1700,2700],q:4,v:.3})},
 pato(){for(const t of[0,.26,.52])bicho({p:[[0,300],[1,230]],d:.17,f:[1100,1900],q:4,v:.42,ini:t})},
 passarinho(){[0,.16,.34,.5].forEach((t,i)=>{for(let k=0;k<3;k++)nota(2300+i*180+k*260,t+k*.03,.07,.06)})},
 girafa(){nota(196,0,.5,.12,'triangle');nota(220,.25,.6,.12,'triangle')},coelho(){[0,.13,.26].forEach(t=>nota(900,t,.08,.08,'triangle'))},
 peixe(){[0,.12,.22].forEach((t,i)=>nota(420+i*170,t,.12,.12))},borboleta(){plim(3)},agua(){try{const a=SOM.ctx(),n=a.createBufferSource(),b=a.createBuffer(1,a.sampleRate*2.6,a.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()*2-1);n.buffer=b;const f=a.createBiquadFilter(),g=a.createGain(),s=a.currentTime;f.type='lowpass';f.frequency.setValueAtTime(300,s);f.frequency.linearRampToValueAtTime(1100,s+1);f.frequency.linearRampToValueAtTime(260,s+2.5);g.gain.setValueAtTime(.0001,s);g.gain.linearRampToValueAtTime(.16,s+.9);g.gain.linearRampToValueAtTime(.0001,s+2.55);n.connect(f).connect(g).connect(a.destination);n.start()}catch{}}};
// nomes das cores na voz (a versão em inglês troca esta lista)
const COR={},cor=n=>COR[n]||n,Cor=n=>cor(n).replace(/^./,x=>x.toUpperCase());
const BICHOS={ovelha:['ovelha','a','béé!'],leao:['leão','o','Uáárr!'],elefante:['elefante','o','Fuóóó!'],girafa:['girafa','a',''],vaca:['vaca','a','Muuu!'],cachorro:['cachorro','o','Au, au!'],gato:['gato','o','Miau!'],pato:['pato','o','Quá, quá!'],coelho:['coelho','o',''],passarinho:['passarinho','o','Piu, piu!'],peixe:['peixe','o','Glub, glub!'],peixe2:['peixe','o','Glub, glub!'],borboleta:['borboleta','a','']};
const conta=n=>{const b=BICHOS[n];return b[2]?`${b[1].toUpperCase()} ${b[0]} faz: ${b[2]}`:n==='girafa'?'A girafa! Que pescoço comprido!':`${b[1].toUpperCase()} ${b[0]}!`};
// a voz diz o nome e só depois vem o som do bicho
const apresenta=async(n,antes='',par)=>{const b=BICHOS[n];if(par){const p=diz(dois(n),dois(n)+(b[2]?' '+b[2]:'')),k=falaN;await p;if(k!==falaN)return;som(n);return espera(DURA[n]||300)}const p=diz(antes+(n==='girafa'?'A girafa!':`${b[1].toUpperCase()} ${b[0]}!`),antes+conta(n)),k=falaN;await p;if(k!==falaN)return;som(n);await espera(DURA[n]||300)};
// em dupla, para a arca: "Dois leões!", "Duas vacas!"
const PL={leao:'leões'},plural=n=>PL[n]||BICHOS[n][0]+'s',fem=n=>BICHOS[n][1]==='a',dois=n=>`${fem(n)?'Duas':'Dois'} ${plural(n)}!`;
/* ---------- figuras ---------- */
const VIVOS=new Set('ovelha leao elefante girafa vaca cachorro gato pato coelho passarinho pomba peixe peixe2 borboleta pastor noe jose casal'.split(' '));
// pos: [x,y] em paisagem e [x,y] em retrato, em % da tela; w em vmin
const ASA=(n,st='')=>`<span class="asa" style="${st}"><img alt="" src="${url(n)}" draggable="false"></span>`;
// macho e fêmea, um de frente para o outro
const alt=x=>M[x][3]*M[x][1]/M[x][0],PAR=n=>[(M[n][3]+M[n+'_f'][3])*.87,Math.max(alt(n),alt(n+'_f'))];
const DUPLA=n=>[n,n+'_f'].map((x,i)=>`<span class="um${i}" style="width:${M[x][3]/PAR(n)[0]*100}%;aspect-ratio:${M[x][0]}/${M[x][1]}"><img alt="" src="${url(x)}" draggable="false"><img class="p" alt="" src="${url(x+'_p')}" draggable="false"></span>`).join('');
function sp(n,pos,w,o={}){const m0=M[n]||[1,1],m=o.par?PAR(n):m0,e=E(o.toca?'button':'div','sp '+(o.c||''),`<span class="c">${n.endsWith('voa')?ASA(n):o.par?DUPLA(n):`<img alt="" src="${url(n)}" draggable="false">`}${VIVOS.has(n)&&!o.par?`<img class="p" alt="" src="${url(n+'_p')}" draggable="false">`:''}</span>`);e.n=n;e.pos=pos;e.w=w;if(o.toca){e.classList.add('toca');e.type='button';e.setAttribute('aria-label',o.nome||BICHOS[n]?.[0]||n)}
 e.style.setProperty('--ar',m[0]+'/'+m[1]);if(o.z)e.style.setProperty('--z',o.z);if(o.d!=null)e.style.setProperty('--d',o.d);poe(e);(o.em||cena).append(e);if(o.nasce!==false&&o.nasce!==undefined)nasce(e,o.nasce);return e}
const deitado=()=>innerWidth>=innerHeight;
function poe(e){const p=typeof e.pos==='function'?e.pos():e.pos,k=!deitado()&&p.length>2?2:0;e.style.setProperty('--x',p[k]);e.style.setProperty('--y',p[k+1]);e.style.setProperty('--w',!deitado()&&e.w2?e.w2:e.w)}
const vai=(e,pos,w,t=1)=>{e.style.setProperty('--t',t+'s');e.pos=pos;if(w)e.w=w;poe(e)};
const anima=(e,k,ms,o={})=>e.querySelector('.c').animate(k,{duration:ms,easing:'ease-in-out',...o});
const nasce=(e,dl=0)=>anima(e,[{transform:'scale(0)',opacity:0},{transform:'scale(1.12,.92)',opacity:1,offset:.6},{transform:'scale(.95,1.06)',offset:.8},{transform:'none'}],750,{delay:dl,fill:'backwards'});
const pula=(e,n=2)=>anima(e,[{transform:'none'},{transform:'scale(1.1,.86)',offset:.2},{transform:'translateY(-22%) scale(.94,1.08)',offset:.5},{transform:'scale(1.08,.9)',offset:.82},{transform:'none'}],520,{iterations:n});
const treme=e=>anima(e,[{transform:'none'},{transform:'rotate(-5deg)'},{transform:'rotate(5deg)'},{transform:'rotate(-4deg)'},{transform:'none'}],480);
function brilha(x,y,n=12,cores=['#ffd84a','#ffffff','#ff9db5','#8fd6ff']){for(let i=0;i<n;i++){const s=8+Math.random()*16,p=E('i','part',`<svg viewBox="0 0 24 24" width="${s*1.6}" height="${s*1.6}"><path fill="${um(cores)}" d="M12 1l3 7.6 8 .5-6.2 5 2 7.9L12 17.6 5.2 22l2-7.9L1 9.1l8-.5z"/></svg>`),a=Math.random()*6.28,r=60+Math.random()*130;p.style.left=x+'px';p.style.top=y+'px';raiz.append(p);p.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r-40}px) scale(1) rotate(${a*60}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*r*1.15}px,${Math.sin(a)*r+50}px) scale(.5)`,opacity:0}],{duration:1000+Math.random()*500,easing:'ease-out'}).onfinish=()=>p.remove()}}
const meio=e=>{const b=e.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2]},brilhaEm=(e,n)=>brilha(...meio(e),n);
// espera um toque numa das peças; enquanto ninguém toca, chama a atenção com calma
function toque(l,insiste){l=[].concat(l);const v=vez;return new Promise((ok,no)=>{const fim=(e,ev)=>{for(const x of l){x.removeEventListener('pointerdown',x._pd);x.onclick=null}clearInterval(dica);ultimo=Date.now();if(v!==vez)return no(FIM);SOM.solta();pop();ok(e)};
 for(const x of l){x._pd=ev=>{ev.preventDefault();fim(x,ev)};x.addEventListener('pointerdown',x._pd);x.onclick=ev=>{if(!ev.detail)fim(x,ev)}}
 chama(v,insiste)})}
// convite para tocar: a voz repete uma vez só; depois a peça apenas se mexe, em silêncio
function chama(v,insiste,pode=()=>1){let k=0;clearInterval(dica);if(insiste)dica=setInterval(()=>{if(v===vez&&pode()&&Date.now()-ultimo>9000){ultimo=Date.now();mudo=k++>0;try{insiste()}finally{mudo=0}}},1000)}
/* ---------- cenários ---------- */
function monta(c,h=''){falaEl?.remove();cena?.remove();cena=E('div','cena '+c,h);raiz.append(cena);falaEl=E('div','fala');falaEl.setAttribute('role','status');raiz.append(falaEl);return cena}
const ceu=on=>{const c=E('div','ceu',['escuro','claro','dia','tarde','cinza'].map(k=>`<i class="${k}${k===on?' on':''}"></i>`).join(''));cena.append(c);return k=>{for(const i of c.children)i.classList.toggle('on',i.classList[0]===k)}};
const campo=f=>{const e=E('img','campo'+(f?' fora':''));e.alt='';e.src=url('campo');cena.append(e);return e};
const mar=f=>{const e=E('div','mar'+(f?' fora':''),`<b style="top:22vmin"></b>`+[3,2,1].map((k,i)=>`<img alt="" src="${url('onda'+k)}" style="top:${i*7}vmin;animation-delay:${-i*1.7}s;animation-duration:${5-i*.6}s">`).join('')+'<b style="top:calc(4vmin + max(22vw,22vh))"></b>');cena.append(e);return e};
const nuvens=(n=true)=>[sp('nuvem',[20,27,22,30],30,{c:'boia ar',d:-.5,z:2,nasce:n?0:false}),sp('nuvem',[82,20,80,23],22,{c:'boia ar',d:-.3,z:2,nasce:n?300:false})];
const casa=()=>{const b=E('button','bola casa',IC.casa);b.type='button';b.setAttribute('aria-label','Voltar para o quarto');b.onclick=()=>quarto();cena.append(b)};
async function final(frase,volta){festa();for(let i=0;i<4;i++)timers.push(setTimeout(()=>brilha(innerWidth*(.2+.2*i),innerHeight*(.3+.1*(i%2)),14),i*260));await diz(frase);const f=E('div','fimb',`<button type="button">${IC.denovo}De novo</button><button type="button">${IC.casa}Quarto</button>`);f.children[0].onclick=()=>joga(volta);f.children[1].onclick=()=>quarto();cena.append(f)}
// tocar à vontade: no primeiro toque, o nome e depois o som; nos outros, só o som
const solta=l=>{const ditos=new Set();livre=true;for(const e of l){e.classList.add('toca');e.addEventListener('pointerdown',ev=>{ev.preventDefault();SOM.solta();pula(e,1);brilhaEm(e,5);if(e.aoTocar)e.aoTocar();const n=e.n==='peixe2'?'peixe':e.n;if(!livre||!BICHOS[n])return;
  if(!ditos.has(n)){ditos.add(n);somAte=0;apresenta(n).catch(()=>{})}else if(Date.now()>=somAte&&!speaking())som(n)})}};
const speaking=()=>{try{return speechSynthesis.speaking}catch{return false}};

const JOGOS={
/* ---------- 1. Deus fez tudo (Gênesis 1) ---------- */
async criacao(){monta('');// segue Gênesis 1: 1º a luz (v. 3); 2º o céu separa as águas (v. 6-8); 3º a terra seca e só depois as plantas (v. 9-13);
 // 4º sol, lua e estrelas (v. 14-19); 5º peixes e aves (v. 20-23); 6º bichos e depois gente (v. 24-31); 7º descanso (2:1-3). A água já existia no começo (v. 2)
 const c=ceu('escuro'),tudo=E('button','sp toca');tudo.type='button';tudo.setAttribute('aria-label','Tocar na tela');tudo.style.cssText='left:0;top:0;width:100%;height:100%;transform:none;aspect-ratio:auto;z-index:45';tudo.innerHTML='<span class="c"></span>';
 const m=mar(),t=campo(1),verde=campo();m.classList.add('abismo','noescuro');t.src=url('campo_seco');verde.classList.add('brota');const noite=E('div','peqnoite');cena.append(noite,tudo);casa();
 const selo=E('div','dia1');cena.append(selo);const NOME=['','Primeiro','Segundo','Terceiro','Quarto','Quinto','Sexto','Sétimo'];
 // o número do dia nasce grande no meio da tela e vai para o canto
 const dia=async k=>{selo.innerHTML=`<b>${k}º</b><span>dia</span>`;selo.classList.remove('on','canto');void selo.offsetWidth;selo.classList.add('on');nota(392+k*49,0,.9,.1);nota((392+k*49)*1.5,.14,.9,.07);ocupa(450);await diz(NOME[k]+' dia!');await espera(250);selo.classList.add('canto');await espera(350)};
 const passo=async f=>{await toque(tudo,()=>{brilha(innerWidth/2,innerHeight*.5,10);diz(f).catch(()=>{})});brilha(innerWidth/2,innerHeight*.45,8)};
 await diz('No começo, tudo era escuro, e só havia água.');diz('Toque na tela!').catch(()=>{});await passo('Toque na tela!');
 await dia(1);cena.append(E('div','clarao'));c('claro');m.classList.remove('noescuro');festa();await diz('Deus disse: haja luz! E a luz apareceu.');await passo('Toque outra vez!');
 await dia(2);c('dia');m.classList.remove('abismo');som('agua');await espera(900);nuvens();await diz('Deus fez o céu, lá em cima das águas.');await passo('Toque outra vez!');
 await dia(3);som('agua');t.classList.remove('fora');await diz('Deus juntou as águas, e apareceu a terra seca.');await passo('Toque outra vez!');
 verde.classList.add('on');plim();await diz('E Deus fez nascer a grama.');
 const pl=[['arvore',[14,78,16,70],40,0],['palmeira',[88,80,86,72],38,250],['flores',[31,90,24,92],20,500],['flores',[72,93,78,94],17,700]].map(a=>sp(a[0],a[1],a[2],{c:'som resp',d:.5,z:a[1][1]|0,nasce:a[3]}));plim(1);await diz('E as flores, e as árvores com frutas!');await passo('Toque outra vez!');
 await dia(4);const sol=sp('sol',[50,34,50,33],27,{c:'boia ar',z:2,d:-.6,nasce:0});plim(2);await diz('Deus fez o sol, para brilhar de dia!');sol.classList.add('some');c('tarde');noite.classList.add('on');const lua=sp('lua',[62,32,68,36],20,{c:'boia ar',z:2,d:-.6,nasce:0}),es=[[36,20,30,26],[46,30,48,20],[76,14,86,34]].map((p,i)=>sp('estrela',p,9,{c:'boia ar',z:2,d:-.4,nasce:200+i*250}));await diz('E a lua e as estrelas, para a noite.');await espera(500);c('dia');noite.classList.remove('on');sol.classList.remove('some');for(const e of[lua,...es])e.classList.add('some');await passo('Toque outra vez!');
 await dia(5);const px=[sp('peixe',[40,55,46,52],16,{c:'ar',z:4}),sp('peixe2',[64,56,62,53],14,{c:'ar',z:4})];px.forEach((e,i)=>anima(e,[{transform:'translate(60%,90%) rotate(35deg)'},{transform:'translate(10%,-50%) rotate(0deg)',offset:.45},{transform:'translate(-60%,90%) rotate(-40deg)'}],2300,{iterations:Infinity,delay:-i*1100}));som('peixe');await diz('Deus fez os peixes.');
 // o passarinho voa batendo as asas e depois pousa no alto da árvore; quando alguém toca nele, dá outra volta
 const pou=sp('passarinho',[-12,40,-16,40],13,{c:'resp voando',z:79,d:.5}),arv=pl[0],a=M.passarinho,b=M.voa,au=a[3]*a[1]/a[0],bu=b[3]*b[1]/b[0];
 pou.querySelector('.c').insertAdjacentHTML('beforeend',ASA('voa',`width:${b[3]/a[3]*100}%;height:${bu/au*100}%;left:${50+(b[2]-a[2]-b[3]/2)/a[3]*100}%;bottom:${(b[4]-a[4])/au*100}%`));
 const galho=()=>{const w=Math.min(innerWidth,innerHeight)/100,h=arv.w*w*M.arvore[1]/M.arvore[0],k=deitado()?0:2;return[arv.pos[k]+1.5*w/innerWidth*100,arv.pos[k+1]-h*.93/innerHeight*100]};
 let voando=0;const voa=async()=>{if(voando)return;voando=1;pou.classList.add('voando');for(const[p,t]of[[[34,40,46,34],1.5],[[62,50,74,44],1.6],[[70,34,60,30],1.1],[[40,42,40,42],1.6],[galho,1.5]]){vai(pou,p,13,t);await espera(t*1000)}pou.classList.remove('voando');voando=0};
 voa().catch(()=>{});som('passarinho');await diz('E fez os passarinhos.');await passo('Toque outra vez!');
 await dia(6);const B=[['ovelha',[25,82,22,80],21],['leao',[41,80,48,78],22],['elefante',[60,82,76,82],25],['girafa',[76,76,66,70],22]].map((a,i)=>sp(a[0],a[1],a[2],{c:'som resp',d:.9,z:a[1][1]+10|0,nasce:i*350}));await diz('Deus fez os bichos!');som('elefante');await espera(1000);await passo('Toque outra vez!');
 const gente=sp('casal',[50,99,50,97],38,{c:'som resp',d:1.2,z:99,nasce:0});plim(2);await diz('E Deus fez o homem e a mulher. Deus fez você também!');tudo.remove();
 if(modo==='cade')for(const n of sorteia(['ovelha','leao','elefante','girafa']).slice(0,3))await cade(B,n);
 else{pou.aoTocar=()=>voa().catch(()=>{});await diz('Toque nos bichos!');solta([...B,...px,pou,sol,gente]);await espera(16000);livre=false}
 while(speaking()||Date.now()<somAte)await espera(200);await diz('Deus viu que tudo era muito bom.');while(voando)await espera(200);c('tarde');noite.classList.add('on');sol.classList.add('some');for(const e of[lua,...es])e.classList.remove('some');for(const e of[...B,pou,gente])e.classList.add('dorme');px.forEach(e=>e.classList.add('some'));[784,659,523,392].forEach((f,i)=>nota(f,i*.5,1.4,.07));await dia(7);await diz('Deus descansou. Shhh!');await final('Deus fez tudo com amor!','criacao')},
/* ---------- 2. Cadê a ovelhinha? (Lucas 15) ---------- */
async ovelha(){monta('');ceu('dia');nuvens(false);sp('sol',[50,28,52,24],20,{c:'boia ar',z:2,d:-.6});campo();
 const L=[['moita',[21,82,27,62],42],['pedra',[52,72,75,72],38],['tenda',[81,86,29,91],42]].map(a=>sp(a[0],a[1],a[2],{c:'som',d:.8,z:a[1][1]|0,toca:1,nome:{moita:'moita',pedra:'pedra',tenda:'tenda'}[a[0]]})),onde={moita:'na moita',pedra:'atrás da pedra',tenda:'na tenda'};casa();
 const o=sp('ovelha',[50,96,50,60],30,{c:'som resp',d:1,z:96});nasce(o);som('ovelha');await diz('Oi! Eu sou a ovelhinha!');
 const am=sorteia(['coelho','pato','borboleta','gato']);let u=-1;
 for(let r=0;r<3;r++){let k;do k=Math.random()*3|0;while(k===u);u=k;const a=L[k],ap=a.pos;
  // esconde bem: corre para trás do esconderijo e só de vez em quando dá uma espiadinha
  pula(o,3);vai(o,[ap[0],ap[1]-1,ap[2],ap[3]-1],19,1.1);await espera(1150);o.style.setProperty('--z',(ap[1]|0)-1);o.classList.remove('som','resp');const lona=a.n==='tenda',vm=Math.min(innerWidth,innerHeight)/100;
  vai(o,()=>{const k=deitado()?0:2;return[ap[k]-(lona?4*vm/innerWidth*100:0),ap[k+1]-(lona?1:3.4*vm/innerHeight*100)]},modo==='cade'?16:18,.4);await espera(420);o.classList.add(lona?'espial':'espia');som('ovelha');
  const q=r?'Cadê a ovelhinha?':'A ovelhinha se escondeu! Toque na moita, na pedra ou na tenda, para achar!';diz(q).catch(()=>{});o.classList.add('toca');for(;;){const t=await toque([...L,o],()=>{treme(a);diz(`Toque ${lona?'na tenda':a.n==='pedra'?'na pedra':'na moita'}!`).catch(()=>{})});if(t===a||t===o||modo!=='cade'){if(t!==a)treme(a);break}
   const n=am[(r+u)%am.length]||'pato',kk=deitado()?0:2,porta=t.n==='tenda',x=sp(n,[t.pos[kk],t.pos[kk+1]+(porta?1:-15*vm/innerHeight*100)],porta?15:18,{c:n==='borboleta'?'bate':'',z:(t.pos[1]|0)+(porta?1:-1),nasce:0});treme(t);som(n);am.push(am.shift());await diz(`Olha! ${n==='borboleta'?'Uma borboleta':n==='coelho'?'Um coelhinho':n==='gato'?'Um gatinho':'Um patinho'}!`);x.remove();diz('Cadê a ovelhinha?').catch(()=>{})}
  o.classList.remove('toca');  o.classList.remove('espia','espial');o.style.setProperty('--z',97);vai(o,[50,97,64,95],32,.9);pula(o,3);som('ovelha');plim(r);await espera(600);o.classList.add('som','resp');brilhaEm(o,14);await diz(um(['Achou!','Achou! Muito bem!','Aqui está ela!'])+` Ela estava ${onde[a.n]}.`,`Achou! Ela estava ${onde[a.n]}.`);await espera(400)}
 const p=sp('pastor',[-20,97,-30,95],52,{c:'som',z:98,d:1.2});p.classList.add('some');L.forEach(e=>e.disabled=true);vai(o,[58,97,64,95],26,.5);await diz('Lá vem o pastor!');p.classList.remove('some');vai(p,[44,97,52,95],52,2);anima(p,[{transform:'rotate(-2deg)'},{transform:'rotate(2deg) translateY(-2%)'}],300,{iterations:7,direction:'alternate'});await espera(1300);o.classList.add('some');await espera(550);o.remove();await espera(250);p.classList.add('resp');brilhaEm(p,16);festa();await diz('O pastor achou a ovelhinha e ficou muito feliz!');await final('Jesus é o bom pastor. Ele ama você!','ovelha')},
/* ---------- 3. A arca de Noé (Gênesis 6 a 9) ---------- */
async arca(){monta('');const c=ceu('dia');const nu=nuvens(false),sol=sp('sol',[38,25,82,24],19,{c:'boia ar',z:2,d:-.6}),m=mar(1),t=campo();
 const A=sp('arca',[70,76,54,60],74,{c:'',d:.7,z:20}),vagas=E('span','c');A.prepend(vagas);A.w2=82;poe(A);const noe=sp('noe',[45,73,14,66],22,{c:'som resp',d:.9,z:22});noe.w2=20;poe(noe);casa();
 await diz('Este é Noé. Ele fez um barco bem grande: a arca!');await diz('Vamos chamar os bichos, de dois em dois?');
 const ordem=sorteia(['ovelha','leao','elefante','girafa','vaca','cachorro','gato','pato']),P=[[17,40],[83,40],[34,-13],[45,-13],[56,-13],[67,-13],[10,45],[91,45]],dentro=[];
 const sobe=async(e,i)=>{const n=e.n;pula(e,2);brilhaEm(e,8);await apresenta(n,'',1);pula(e,3);vai(e,[70,74,54,58],n==='girafa'?14:20,1.1);await espera(900);e.classList.add('some');plim(i%4);const s=sp(n,[P[i][0],P[i][1]+26],1,{c:'',em:vagas,nasce:0});s.style.cssText+=`;width:${n==='girafa'?11:14}%;z-index:0;transform:translate(-50%,-100%);pointer-events:none`;dentro.push(s);timers.push(setTimeout(()=>e.remove(),700))};
 const lug=modo==='cade'?[[13,98,17,93],[37,99,50,98],[61,98,83,93]]:[[23,97,50,96]];
 if(modo!=='cade')for(let i=0;i<8;i++){const e=sp(ordem[i],lug[0],ordem[i]==='girafa'?32:46,{c:'som resp chama',d:1.2,z:60,toca:1,nasce:0,par:1,nome:dois(ordem[i])});await toque(e,()=>{treme(e);diz('Toque nos bichos!').catch(()=>{})});e.classList.remove('chama');await sobe(e,i)}
 else{const fila=[...ordem],aq=[];for(let i=0;i<8;i++){lug.forEach((p,k)=>{if(!aq[k]&&fila.length)aq[k]=sp(fila[0],p,fila[0]==='girafa'?24:32,{c:'som resp',d:1.2,z:60+k,toca:1,nasce:k*150,par:1,nome:dois(fila.shift())})});const l=aq.filter(Boolean),e=await cade(l,um(l).n,1,1);aq[aq.indexOf(e)]=null;await sobe(e,i)}}
 noe.classList.remove('som');vai(noe,[66,72,50,57],12,1);await espera(900);noe.classList.add('some');await diz('Todos entraram, e Deus fechou a porta.');
 const ch=E('div','chuva',Array.from({length:46},(_,i)=>`<i style="left:${(i*37)%100}%;animation-duration:${1.1+(i%5)*.16}s;animation-delay:${-(i*.13)%1.6}s"></i>`).join(''));cena.append(ch);c('cinza');sol.classList.add('some');ch.classList.add('on');som('agua');await diz('Choveu, choveu!');t.classList.add('fora');m.classList.remove('fora');m.classList.add('cheio');m.style.zIndex=21;vai(A,[50,76,50,70],78,2.4);A.classList.add('barco');som('agua');await diz('A arca boiou na água, e todos estavam guardados por Deus.');await espera(900);
 ch.classList.remove('on');c('dia');sol.classList.remove('some');await diz('A chuva parou!');const po=sp('pvoa',[-12,30,-15,36],24,{c:'boia ar',z:40,d:1.2});vai(po,[22,48,24,44],24,2.6);plim(2);await diz('A pombinha trouxe um raminho verde.');
 const cores=[['vermelho','#e8413c'],['laranja','#f58b2c'],['amarelo','#ffd83a'],['verde','#4fb558'],['azul','#3f9be8'],['anil','#3b5cc0'],['violeta','#8a55c0']],arco=E('div','');arco.innerHTML=`<svg class="arcoiris" viewBox="0 0 1000 520">${cores.map(([n,k],i)=>`<path pathLength="1" data-n="${n}" stroke="${k}" d="M${60+i*20} 520A${440-i*20} ${440-i*20} 0 0 1 ${940-i*20} 520"/>`).join('')}</svg>`;cena.insertBefore(arco.firstChild,m);nu.forEach(e=>e.classList.add('some'));const fx=[...cena.querySelectorAll('.arcoiris path')];
 diz('E Deus pôs o arco-íris no céu!').catch(()=>{});for(const[i,f]of fx.entries()){f.classList.add('on');nota([523,587,659,698,784,880,988][i],0,.8,.1);await espera(480)}await espera(700);
 fx.forEach((f,i)=>f.addEventListener('pointerdown',e=>{e.preventDefault();nota([523,587,659,698,784,880,988][i],0,.7,.12);if(!f.dito){f.dito=1;ocupa(500);diz(Cor(cores[i][0])+'!').catch(()=>{})}}));await diz('Era a promessa de Deus!');await final('Deus cuidou de Noé, e cuida de você!','arca')},
/* ---------- 4. A túnica de José (Gênesis 37) ---------- */
async tunica(){monta('');ceu('dia');nuvens(false);campo();sp('tenda',[15,70,14,52],34,{c:'som',d:.4,z:12});sp('palmeira',[87,68,88,50],36,{c:'som resp',d:.4,z:12});
 const J=sp('jose',[50,76,50,68],60,{c:'som resp',d:1,z:30}),K=[['azul','#2563d8'],['amarelo','#ffc81f'],['vermelho','#d92b2f'],['marrom','#9a5a2c'],['verde','#2f9e44']];J.w2=78;poe(J);casa();
 // listras em pé, do meio para fora; [largura em cima, largura embaixo], em % da figura
 const X=[[0,0],[4.4,5.4],[7.6,9.2],[12.6,15.4],[17.2,30],[60,60]],F=K.map((k,i)=>{const a=X[i],b=X[i+1];return`<path data-n="${k[0]}" fill="${k[1]}" d="M${50-b[0]} 0H${50-a[0]}L${50-a[1]} 100H${50-b[1]}zM${50+a[0]} 0H${50+b[0]}L${50+b[1]} 100H${50+a[1]}z"/>`}).join('');
 const s=E('span','');s.innerHTML=`<svg class="tinta" viewBox="0 0 100 100" preserveAspectRatio="none">${F}</svg>`;const T=s.firstChild,mk=`url("${new URL(url('tunica_m'),document.baseURI)}")`;T.style.webkitMaskImage=mk;T.style.maskImage=mk;J.querySelector('.c').append(T);
 await diz('Este é José. O papai dele fez uma túnica colorida!');
 const B=sorteia(K).map((k,i)=>{const e=sp('balde_'+k[0],[14+i*18,98,...[[20,84],[50,84],[80,84],[35,99],[65,99]][i]],22,{c:'som',d:1.2,z:60,toca:1,nome:cor(k[0]),nasce:i*120});e.cor=k[0];return e});
 const pinta=async e=>{T.querySelector(`[data-n=${e.cor}]`).classList.add('on');pula(e,1);brilha(...meio(J),14,[K.find(k=>k[0]===e.cor)[1],'#fff']);plim();await diz(Cor(e.cor)+'!');e.classList.add('some');B.splice(B.indexOf(e),1)};
 if(modo!=='cade'){diz('Toque numa cor!').catch(()=>{});while(B.length)await pinta(await toque(B,()=>{B.forEach(treme);diz('Toque numa cor!').catch(()=>{})}))}
 else for(const k of sorteia(K)){const q=`Cadê o ${cor(k[0])}?`,certo=B.find(e=>e.cor===k[0]);diz(q).catch(()=>{});for(;;){const e=await toque(B,()=>{treme(certo);diz(q).catch(()=>{})});if(e===certo)break;treme(e);await diz(`Esse é o ${cor(e.cor)}.`);treme(certo);diz(q).catch(()=>{})}await pinta(certo)}
 vai(J,[50,90,50,82],74,.9);J.w2=90;poe(J);await espera(700);pula(J,3);festa();await diz('Que linda túnica! José ficou muito feliz.');await final('O papai Jacó amava José. E Deus ama você!','tunica')},
/* ---------- 5. Monte a arca ---------- */
async formas(){monta('');ceu('dia');nuvens(false);sp('sol',[34,28,84,24],20,{c:'boia ar',z:2,d:-.6});campo();const noe=sp('noe',[13,72,14,66],30,{c:'som resp',d:.7,z:22});noe.w2=22;poe(noe);
 const C=sp('so_casco',[52,71,54,62],62,{c:'som',d:1,z:24});C.w2=80;poe(C);const bd=E('div','bandeja');cena.append(bd);casa();
 // lugar de cada forma, em % do quadro do casco (medidas do modelo 3D)
 const F={quadrado:['quadrado',.72,0,1.95],triangulo:['triângulo',.8,0,3.23],circulo:['círculo',.45,-.85,.72],retangulo:['retângulo',.45,.85,.74]},cx=M.so_casco,un=cx[3];
 const V={};for(const k in F){const[n,e,x,z]=F[k],m=M['f_'+k],v=E('span','vaga',`<img alt="" src="${url('f_'+k)}">`);v.style.cssText=`--sx:${50+x/un*100};--sy:${100-(z-cx[4])/un*100*cx[0]/cx[1]};--sw:${m[3]*e/un*100};--ar:${m[0]}/${m[1]}`;C.querySelector('.c').append(v);V[k]=v}
 await diz('Noé vai fazer um barco. Vamos ajudar?');
 const ks=sorteia(Object.keys(F)),B=ks.map((k,i)=>{const e=sp('f_'+k,[20+i*20,95],k==='retangulo'?10.5:19,{c:'',d:0,z:70,toca:1,nome:F[k][0],nasce:i*130});e.k=k;e.orig=[...e.pos];return e});
 const cheia=async e=>{e.style.zIndex=90;const v=V[e.k],b=v.getBoundingClientRect(),vm=Math.min(innerWidth,innerHeight)/100;vai(e,[(b.left+b.width/2)/innerWidth*100,b.bottom/innerHeight*100],b.width/vm,.6);await espera(620);v.classList.remove('luz');v.classList.add('on');e.remove();B.splice(B.indexOf(e),1);treme(C);brilhaEm(v,12);plim();const n=F[e.k][0];await diz(n[0].toUpperCase()+n.slice(1)+'!')};
 // arrastar também vale: solta em qualquer lugar fora da bandeja, e a peça acha o seu lugar
 const pega=(insiste)=>{const v=vez;return new Promise((ok,no)=>{let e0=null,x0,y0,mv;chama(v,insiste,()=>!e0);const tira=()=>{clearInterval(dica);for(const e of B){e.onpointerdown=e.onpointermove=e.onpointerup=e.onpointercancel=e.onclick=null}ultimo=Date.now()};
  for(const e of B){e.onpointerdown=ev=>{if(e0)return;ev.preventDefault();SOM.solta();pop();e0=e;x0=ev.clientX;y0=ev.clientY;mv=0;try{e.setPointerCapture(ev.pointerId)}catch{}e.style.setProperty('--t','0s');e.style.zIndex=90};
   e.onpointermove=ev=>{if(e0!==e)return;mv=Math.max(mv,Math.hypot(ev.clientX-x0,ev.clientY-y0));if(mv>12){e.style.setProperty('--x',e.orig[0]+(ev.clientX-x0)/innerWidth*100);e.style.setProperty('--y',e.orig[1]+(ev.clientY-y0)/innerHeight*100)}};
   e.onpointerup=e.onpointercancel=()=>{if(e0!==e)return;e0=null;if(v!==vez)return no(FIM);if(mv<=12||meio(e)[1]<bd.getBoundingClientRect().top+10){tira();ok(e)}else{e.style.zIndex='';vai(e,e.orig,0,.4)}};
   e.onclick=ev=>{if(!ev.detail){tira();v===vez?ok(e):no(FIM)}}}})};
 if(modo!=='cade'){diz('Toque numa peça!').catch(()=>{});while(B.length)await cheia(await pega(()=>{B.forEach(treme);diz('Toque numa peça!').catch(()=>{})}))}
 else for(const k of sorteia(ks)){const q=`Cadê o ${F[k][0]}?`,certo=B.find(e=>e.k===k);V[k].classList.add('luz');diz(q).catch(()=>{});for(;;){const e=await pega(()=>{treme(certo);diz(q).catch(()=>{})});if(e===certo)break;e.style.zIndex='';vai(e,e.orig,0,.4);treme(e);await diz(`Esse é o ${F[e.k][0]}.`);treme(certo);diz(q).catch(()=>{})}await cheia(certo)}
 bd.animate([{transform:'none'},{transform:'translateY(130%)'}],{duration:700,fill:'forwards'});vai(C,[52,88,52,76],76,1);C.w2=92;poe(C);pula(noe,3);festa();await diz('A arca ficou pronta!');
 const b=['ovelha','leao','girafa'].map((n,i)=>sp(n,[[27,45,72][i],[97,99,97][i],[26,50,76][i],[86,88,86][i]],n==='girafa'?20:22,{c:'som resp',d:1.3,z:80,nasce:i*300}));som('ovelha');solta(b);await espera(1600);await final('Noé obedeceu a Deus. Muito bem!','formas')}};
// "Cadê o leão?": quem toca em outro bicho ouve o nome dele, e o certo se mexe para ajudar
async function cade(l,n,quieto,par){const b=BICHOS[n],q=par?`Cadê ${b[1]}s ${plural(n)}?`:`Cadê ${b[1]} ${b[0]}?`,certo=l.find(e=>e.n===n);l.forEach(e=>e.classList.add('toca'));diz(q).catch(()=>{});for(;;){const e=await toque(l,()=>{treme(certo);diz(q).catch(()=>{})});if(e===certo)break;treme(e);const x=BICHOS[e.n];await diz(par?`${x[1]==='a'?'Essas':'Esses'} são ${x[1]}s ${plural(e.n)}.`:`${x[1]==='a'?'Essa':'Esse'} é ${x[1]} ${x[0]}.`);pula(certo,1);diz(q).catch(()=>{})}
 if(!quieto){pula(certo,2);brilhaEm(certo,14);plim();await apresenta(n,'Achou! ')}return certo}
/* ---------- o quarto ---------- */
const BRQ=[['criacao','mundo','Deus fez tudo',[18,79,27,61.5],27],['ovelha','ovelha','Cadê a ovelhinha?',[34.5,85,73,61.5],25],['arca','arca','A arca de Noé',[54,80,50,79],34],['tunica','tunica','A túnica de José',[72.5,85,25,88],25],['formas','blocos','Monte a arca',[87.5,78,76,88],24]];
function quarto(){limpa();noQuarto=true;monta('quarto',`<img class="fundo" alt="" src="${url('quarto')}"><div class="prat"></div><h1>Estação das Crianças</h1>`);falaEl.remove();falaEl=null;
 for(const[g,n,t,p,w]of BRQ){const e=sp(n,p,w,{c:'brq som resp',d:1,toca:1,nome:t,nasce:BRQ.findIndex(b=>b[0]===g)*110});e.insertAdjacentHTML('beforeend',`<span class="n">${t}</span>`);e.onclick=()=>{SOM.solta();pop();joga(g)}}
 const pe=E('div','pe',`<div class="dupla" role="group" aria-label="Jeito de brincar"><button type="button" data-m="toca">Só tocar <small>1 ano e meio</small></button><button type="button" data-m="cade">Cadê? <small>2 anos ou mais</small></button></div><button type="button" class="sair"><span>Voltar<i> à Estação</i> (segure)</span></button>`);cena.append(pe);
 const md=()=>pe.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===modo));md();pe.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{modo=b.dataset.m;guarda.set(modo);md();pop()});
 const s=pe.querySelector('.sair');let t;const larga=()=>{clearTimeout(t);s.classList.remove('seg')};s.onpointerdown=e=>{e.preventDefault();s.classList.add('seg');t=setTimeout(()=>PEQ.fecha(),2000)};s.onpointerup=s.onpointerleave=s.onpointercancel=larga;s.onclick=e=>{if(!e.detail)PEQ.fecha()};
 diz('Oi! Escolha um brinquedo!').catch(()=>{})}
function joga(g){limpa();noQuarto=false;JOGOS[g]().catch(e=>{if(e!==FIM)console.error(e)})}
/* ---------- profundidade: as camadas andam em ritmos diferentes ---------- */
let mx=0,my=0,ax=0,ay=0,anda=0;const calmo=matchMedia('(prefers-reduced-motion: reduce)');
function quadro(t){if(!raiz)return;anda=requestAnimationFrame(quadro);if(calmo.matches)return;const X=mx+Math.sin(t/3100)*.55,Y=my+Math.cos(t/4300)*.4;ax+=(X-ax)*.05;ay+=(Y-ay)*.05;raiz.style.setProperty('--dx',ax.toFixed(3));raiz.style.setProperty('--dy',ay.toFixed(3))}
addEventListener('resize',()=>{if(cena&&raiz)for(const e of cena.querySelectorAll('.sp'))if(e.pos&&!e.closest('.c'))poe(e)});
self.PEQ={get aberto(){return!!raiz},_t:{joga,JOGOS,get modo(){return modo},set modo(m){modo=m}},
 abre(){if(raiz)return;foco=document.activeElement;raiz=E('div');raiz.id='peq';raiz.setAttribute('role','dialog');raiz.setAttribute('aria-modal','true');raiz.setAttribute('aria-label','Estação das Crianças');document.body.append(raiz);document.documentElement.classList.add('peq-on');for(const e of document.body.children)if(e!==raiz&&!/SCRIPT|STYLE/.test(e.tagName)&&!e.inert){e.inert=true;e.dataset.peqInerte=1}
  raiz.addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5)*2;my=(e.clientY/innerHeight-.5)*2},{passive:true});raiz.addEventListener('contextmenu',e=>e.preventDefault());SOM.solta();try{MUSICA.toca('pequenos')}catch{}
  history.pushState({...history.state,peq:1},'');quarto();anda=requestAnimationFrame(quadro);clearInterval(this._p);this._p=setInterval(()=>{const l=cena?.querySelectorAll('.sp .p');if(!l?.length)return;const e=l[Math.random()*l.length|0].closest('.sp');if(e.matches('.some,.voando'))return;e.classList.add('pisca');setTimeout(()=>e.classList.remove('pisca'),170)},650)},
 fecha(volta){if(!raiz)return;limpa();cancelAnimationFrame(anda);clearInterval(this._p);raiz.remove();raiz=cena=falaEl=null;document.documentElement.classList.remove('peq-on');for(const e of document.querySelectorAll('[data-peq-inerte]')){e.inert=false;delete e.dataset.peqInerte}try{MUSICA.para()}catch{}if(!volta&&history.state?.peq){PEQ._volta=1;history.back()};self.PEQ.aoSair?.();foco?.focus?.()}};
// o botão de voltar do aparelho: da brincadeira para o quarto, e do quarto para a Estação
addEventListener('popstate',e=>{if(PEQ._volta){PEQ._volta=0;return e.stopImmediatePropagation()}if(!raiz)return;e.stopImmediatePropagation();if(noQuarto)PEQ.fecha(1);else{history.pushState({...history.state,peq:1},'');quarto()}},{capture:true});
})();
