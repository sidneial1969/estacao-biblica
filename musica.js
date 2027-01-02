// Trilhas feitas para a Estação, tocadas nota por nota pelo navegador: sem arquivos de áudio e sem música de outros autores.
// Cada compasso tem 16 passos. bx: baixo, me: melodia (semitons acima da raiz), bu: bumbo, ch: chocalho, tc: o "tchan" no fim da frase
// SOM: um só motor de áudio para trilhas, toques e avisos. No iPad e no iPhone, o som só sai depois de um toque na tela,
// e o modo silencioso cala a página, a não ser que ela se declare como reprodução de mídia (audioSession e um áudio mudo tocando)
{
let ctx,mudo,falaSolta=0,ja=0,tocado=0;
const maca=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
function silencio(){const n=8000,b=new Uint8Array(44+n),d=new DataView(b.buffer),t=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));t(0,'RIFF');d.setUint32(4,36+n,true);t(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);t(36,'data');d.setUint32(40,n,true);b.fill(128,44);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
self.SOM={falou:0,aoLigar:null,
 ctx(){return ctx||=new(self.AudioContext||self.webkitAudioContext)()},
 ligado:()=>tocado&&ctx?.state==='running',
 // chamada dentro de cada toque: tem de ser na hora, sem espera, senão o iPad recusa
 solta(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
  try{const c=this.ctx();if(c.state!=='running')c.resume();if(!ja){const s=c.createBufferSource();s.buffer=c.createBuffer(1,1,22050);s.connect(c.destination);s.start(0)}}catch{}
  if(maca)try{if(!mudo){mudo=new Audio(silencio());mudo.loop=true;mudo.setAttribute('playsinline','')}if(mudo.paused)mudo.play().catch(()=>{})}catch{}
  if(!falaSolta&&self.speechSynthesis)try{falaSolta=1;speechSynthesis.getVoices();if(!speechSynthesis.speaking){const u=new SpeechSynthesisUtterance(' ');u.lang='pt-BR';u.volume=0;speechSynthesis.speak(u)}}catch{}
  tocado=1;if(!ja){ja=1;this.aoLigar?.()}}};
for(const e of['touchend','click','keydown'])addEventListener(e,()=>SOM.solta(),{capture:true,passive:true});
// ao voltar de outro aplicativo, o iPad deixa o som parado: liga de novo
document.addEventListener('visibilitychange',()=>{if(document.hidden){mudo?.pause()}else{ja=0;falaSolta=0;ctx?.resume?.()}});
}
{
const _=null,x=1;
const TRILHA={
pequenos:{bpm:76,raiz:48,ac:[0,5,-3,-5],bx:[0,_,_,_,_,_,_,_,7,_,_,_,_,_,_,_],me:[12,_,16,_,19,_,16,_,21,_,19,_,16,_,_,_],m2:[19,_,16,_,14,_,12,_,14,_,16,_,12,_,_,_],bu:[],ch:[],on:'sine',oi:12,vol:.42},
cofre:{bpm:92,raiz:45,ac:[0,0,-4,1],bx:[0,_,_,_,_,_,0,_,_,_,_,_,0,_,_,_],me:[0,_,3,_,6,_,3,_,0,_,3,_,7,_,6,_],bu:[x,_,_,x,_,_,_,_,x,_,_,x,_,_,_,_],ch:[_,_,x,_,_,_,x,_,_,_,x,_,_,_,x,_],on:'triangle',oi:24,tc:[0,6,11],vol:.8},
testemunha:{bpm:100,raiz:43,ac:[0,0,5,-1],bx:[0,_,_,_,3,_,_,_,6,_,_,_,5,_,_,_],me:[_,_,7,_,_,_,6,_,_,_,_,_,3,_,_,_],bu:[x,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],ch:[_,_,_,_,x,_,_,_,_,_,_,_,x,_,_,_],on:'triangle',oi:24,tc:[0,3,8],vol:.75},
caravana:{bpm:104,raiz:50,ac:[0,0,1,0],bx:[0,_,_,_,_,_,0,_,0,_,_,_,_,_,_,_],me:[0,_,1,_,4,_,5,4,1,_,4,_,1,_,0,_],m2:[7,_,8,_,7,_,5,_,4,_,5,4,1,_,0,_],bu:[x,_,_,_,_,_,_,_,x,_,_,_,_,_,_,_],ch:[_,_,x,_,_,_,x,_,_,_,_,_,x,_,x,_],on:'sawtooth',oi:12,vol:.55},
lugar:{bpm:66,raiz:48,ac:[0,-4,-7,-2],bx:[0,_,_,_,_,_,_,_,7,_,_,_,_,_,_,_],me:[0,_,7,_,12,_,15,_,12,_,7,_,_,_,_,_],bu:[],ch:[],on:'sine',oi:12,vol:.9},
linha:{bpm:56,raiz:52,ac:[0,5,-3,-5],bx:[0,_,_,_,_,_,_,_,_,_,_,_,_,_,_,_],me:[12,_,_,_,_,_,19,_,_,_,16,_,_,_,_,_],m2:[_,_,14,_,_,_,_,_,21,_,_,_,_,_,19,_],bu:[],ch:[],on:'sine',oi:12,vol:.8},
nuvem:{bpm:80,raiz:45,ac:[0,0,1,-2],bx:[0,_,_,0,_,_,0,_,_,_,_,_,-5,_,_,_],me:[_,_,_,_,0,_,1,_,4,_,_,_,1,_,_,_],m2:[7,_,_,_,8,_,7,_,_,_,5,_,4,_,1,_],bu:[x,_,_,x,_,_,x,_,_,_,_,_,x,_,x,_],ch:[_,_,_,_,x,_,_,_,_,_,x,_,x,_,_,_],on:'triangle',oi:24,tc:[0,1,7],vol:.85},
pastor:{bpm:92,raiz:50,ac:[0,0,-2,-5],bx:[0,_,_,_,_,_,7,_,0,_,_,_,_,_,7,_],me:[0,_,_,3,_,_,5,_,7,_,_,5,_,3,_,_],m2:[10,_,_,7,_,_,5,_,3,_,_,2,_,0,_,_],bu:[x,_,_,_,_,_,x,_,_,_,x,_,_,_,_,_],ch:[_,_,_,_,x,_,_,_,_,_,_,_,x,_,x,_],on:'triangle',oi:12,vol:.75},
vale:{bpm:72,raiz:43,ac:[0,1,0,-1],bx:[0,_,_,0,_,_,_,_,0,_,_,0,_,_,_,_],me:[_,_,_,_,12,_,_,_,_,_,13,_,_,_,_,_],m2:[_,_,18,_,_,_,_,_,15,_,_,_,_,_,_,_],bu:[x,_,x,_,_,_,_,_,x,_,x,_,_,_,_,_],ch:[_,_,_,_,_,_,_,_,_,_,_,_,_,_,x,_],on:'triangle',oi:24,tc:[0,1,6],vol:.95},
cena:{bpm:84,raiz:53,ac:[0,-3,5,-5],bx:[0,_,_,_,_,_,7,_,_,_,_,_,_,_,_,_],me:[12,_,16,_,19,_,_,_,16,_,14,_,12,_,_,_],m2:[19,_,_,_,16,_,14,_,12,_,_,_,14,_,_,_],bu:[],ch:[],on:'triangle',oi:12,vol:.6}};
// uma musiquinha para cada historinha; o menu e os joguinhos ficam com a dos pequenos
const fr=s=>s.split(' ').map(n=>n==='.'?_:+n),conto=(bpm,raiz,ac,me,m2,o={})=>({bpm,raiz,ac,bx:fr(o.b||'0 . . . . . . . 7 . . . . . . .'),me:fr(me),m2:fr(m2),bu:o.bu?fr(o.bu):[],ch:o.ch?fr(o.ch):[],on:o.on||'sine',oi:o.oi||12,vol:o.vol||.42});
Object.assign(TRILHA,{
h_criacao:conto(66,48,[0,5,0,7],'0 . 4 . 7 . 12 . 14 . 12 . 7 . . .','16 . . 14 . . 12 . . . 7 . 9 . . .',{vol:.34}),
h_ovelha:conto(84,53,[0,-5,5,0],'4 . 7 . 9 . 7 . 4 . 2 . 4 . . .','12 . 9 . 7 . 4 . 2 . 4 . 0 . . .'),
h_arca:conto(108,50,[0,5,7,0],'0 . 4 . 0 . 4 . 7 . 9 . 7 . . .','9 . 7 . 4 . 7 . 4 . 2 . 0 . . .',{b:'0 . . . 7 . . . 0 . . . 7 . . .',on:'triangle',vol:.34}),
h_tunica:conto(92,55,[0,0,5,7],'4 . 7 . 4 . 2 . 4 . 9 . 7 . . .','12 . . 9 . 7 . 4 . 7 . 2 . 0 . .'),
h_babel:conto(100,48,[0,0,5,7],'0 . 2 . 4 . 7 . 9 . 12 . 14 . 16 .','16 . 14 . 12 . 9 . 7 . 4 . 2 . 0 .',{b:'0 . . . 0 . . . 7 . . . 0 . . .',on:'triangle',vol:.34,bu:'1 . . . . . . . 1 . . . . . . .'}),
h_cestinho:conto(60,53,[0,5,0,-5],'4 . . . 7 . 4 . 2 . . . 4 . . .','9 . . . 7 . 4 . 2 . . . 0 . . .',{vol:.34}),
h_marvermelho:conto(88,45,[0,-2,-4,0],'0 . . 3 . . 5 . 7 . . 5 . 3 . .','7 . . 10 . . 12 . 10 . . 7 . . . .',{on:'triangle',oi:24,vol:.34}),
h_mana:conto(96,57,[0,5,0,-5],'16 . 12 . 9 . 7 . 4 . 7 . 9 . . .','14 . 12 . 7 . 4 . 2 . 4 . 0 . . .'),
h_rocha:conto(80,50,[0,5,7,0],'12 . . 7 . . 9 . . 4 . . 7 . . .','9 . . 12 . . 7 . . 4 . . 0 . . .'),
h_mandamentos:conto(62,48,[0,7,5,0],'0 . . . 7 . . . 12 . . . 7 . . .','4 . . . 9 . . . 7 . . . . . . .',{vol:.34}),
h_jordao:conto(86,55,[0,5,0,7],'0 2 4 . 7 . 4 . 9 7 4 . 2 . . .','7 9 12 . 9 . 7 . 4 2 4 . 0 . . .'),
h_sansao:conto(104,43,[0,0,5,7],'0 . 0 . 7 . . . 9 . 7 . 4 . . .','0 . 4 . 7 . . . 12 . 9 . 7 . . .',{b:'0 . . . 0 . . . 7 . . . 0 . . .',on:'triangle',oi:24,vol:.34,bu:'1 . . . . . . . 1 . 1 . . . . .'}),
h_davi:conto(112,50,[0,5,7,0],'0 . 4 7 . 4 7 . 12 . 7 . 9 . 7 .','12 . 9 7 . 9 7 . 4 . 2 . 0 . . .',{on:'triangle',vol:.34}),
h_daniel:conto(74,45,[0,-2,-4,0],'7 . . 3 . . 5 . . 0 . . 3 . . .','10 . . 7 . . 5 . . 3 . . 0 . . .',{oi:24}),
h_jonas:conto(90,48,[0,5,0,7],'0 . 4 . . 7 . . 9 . 7 . . 4 . .','7 . 9 . . 12 . . 9 . 7 . . 2 . .',{b:'0 . . . . 7 . . 0 . . . . 7 . .'}),
h_belem:conto(58,55,[0,5,7,0],'4 . . . 12 . . . 9 . . . 7 . . .','2 . . . 7 . . . 4 . . . 0 . . .',{vol:.34}),
h_cana:conto(116,52,[0,5,7,0],'7 . 7 9 . 7 4 . 7 . 4 2 . 4 0 .','12 . 12 9 . 7 9 . 7 . 4 2 . 4 0 .',{b:'0 . . . 7 . . . 0 . . . 7 . . .',on:'triangle',vol:.34,ch:'. . 1 . . . 1 . . . 1 . . . 1 .'}),
h_pesca:conto(94,47,[0,5,0,7],'0 . 7 . 4 . 7 . 2 . 9 . 7 . . .','12 . 7 . 9 . 4 . 7 . 2 . 0 . . .'),
h_paes:conto(100,53,[0,-5,5,0],'4 4 . 7 . . 9 . 7 7 . 4 . . 2 .','9 9 . 12 . . 9 . 7 4 . 2 . . 0 .',{on:'triangle',vol:.34}),
h_zaqueu:conto(120,57,[0,5,0,7],'0 . . 4 0 . . 4 7 . . 9 7 . . .','12 . . 9 12 . . 9 7 . . 4 0 . . .',{b:'0 . . . . . . . 7 . . . . . . .'})});
// os joguinhos das crianças
Object.assign(TRILHA,{
h_formas:conto(104,52,[0,5,0,7],'0 . 4 . 7 . 4 . 9 . 7 . 4 . . .','7 . 4 . 2 . 4 . 2 . . . 0 . . .',{b:'0 . . . 7 . . . 0 . . . 7 . . .',on:'triangle',vol:.34}),
h_pintar:conto(78,50,[0,5,7,0],'9 . . 7 . . 4 . . 2 . . 4 . . .','4 . . 7 . . 9 . . 12 . . 7 . . .'),
h_encaixe:conto(96,55,[0,0,5,7],'0 . . 2 4 . . 7 . . 4 . 2 . . .','9 . . 7 4 . . 2 . . 4 . 0 . . .'),
h_sombra:conto(84,47,[0,5,0,-5],'0 . . . 7 . 4 . . . 9 . 7 . . .','2 . . . 9 . 7 . . . 4 . 0 . . .',{oi:24,vol:.34}),
h_pares:conto(114,53,[0,5,7,0],'4 . 4 . 7 . 7 . 9 . 9 . 7 . . .','2 . 2 . 4 . 4 . 7 . 4 . 0 . . .',{b:'0 . . . 7 . . . 0 . . . 7 . . .',on:'triangle',vol:.34})});
// cada jogo grande tem três músicas, e cada partida começa com a próxima
const outra=(g,n,o)=>{TRILHA[g+n]={...TRILHA[g],...Object.fromEntries(Object.entries(o).map(([k,v])=>[k,typeof v==='string'&&v.includes(' ')?fr(v):v]))}};
outra('cofre','_b',{bpm:86,raiz:43,ac:[0,1,0,-2],bx:'0 . . 0 . . . . 0 . . . . . 7 .',me:'7 . . 6 . . 3 . . . 0 . . 3 . .',bu:'1 . . . . . 1 . . . 1 . . . . .'});
outra('cofre','_c',{bpm:98,raiz:47,ac:[0,-2,-4,-5],me:'0 . . 7 . . 8 . 7 . . 3 . . 2 .',ch:'1 . . . 1 . 1 . 1 . . . 1 . 1 .'});
outra('testemunha','_b',{bpm:94,raiz:45,ac:[0,0,-4,1],bx:'0 . . . 5 . . . 3 . . . 7 . . .',me:'. . 3 . . 7 . . . . 10 . . 7 . .'});
outra('testemunha','_c',{bpm:108,raiz:41,ac:[0,3,0,-2],bx:'0 . 0 . . . 3 . 0 . 0 . . . 6 .',me:'. . . . 12 . . . 10 . . . 7 . . .'});
outra('caravana','_b',{bpm:96,raiz:48,ac:[0,0,-2,0],me:'7 . 8 7 5 . 4 . 5 . 4 1 0 . . .',m2:'0 . 4 . 5 . 7 . 8 . 7 5 4 . . .'});
outra('caravana','_c',{bpm:112,raiz:52,ac:[0,5,1,0],me:'0 . 0 4 . 5 7 . 5 . 4 . 1 . 0 .',m2:'12 . 11 8 . 7 8 . 7 . 5 4 1 . 0 .',bu:'1 . . 1 . . 1 . . . 1 . . . . .'});
outra('lugar','_b',{bpm:62,raiz:50,ac:[0,5,-2,-5],me:'12 . . 7 . . 3 . 5 . . 7 . . . .'});
outra('lugar','_c',{bpm:68,raiz:45,ac:[0,-4,3,-2],me:'0 . 3 . 7 . . . 10 . 7 . 3 . . .'});
outra('linha','_b',{bpm:60,raiz:50,ac:[0,-5,5,0],me:'7 . . . . . 12 . . . . . 9 . . .',m2:'. . . . 4 . . . . . 7 . . . 2 .'});
outra('linha','_c',{bpm:54,raiz:55,ac:[0,-3,5,-5],me:'4 . . . 7 . . . . . . . 12 . . .',m2:'. . 14 . . . . . 12 . . . . . 7 .'});
outra('nuvem','_b',{bpm:86,raiz:47,ac:[0,-2,0,1],me:'0 . . . 4 . 5 . 7 . . . 5 . 4 .',m2:'8 . . . 7 . 5 . 4 . . . 1 . 0 .'});
outra('nuvem','_c',{bpm:76,raiz:43,ac:[0,0,5,-2],me:'7 . . 5 . . 7 . 10 . . . 7 . . .',m2:'5 . . 3 . . 5 . 7 . . . 0 . . .',tc:[0,3,7]});
outra('pastor','_b',{bpm:88,raiz:48,ac:[0,5,-2,0],me:'7 . . 10 . . 12 . 10 . . 7 . 5 . .',m2:'5 . . 7 . . 10 . 7 . . 3 . 0 . .'});
outra('pastor','_c',{bpm:98,raiz:53,ac:[0,-2,3,-5],me:'0 . 3 . 5 . 7 . . . 10 . 7 . . .',m2:'12 . 10 . 7 . 5 . . . 3 . 0 . . .'});
outra('cena','_b',{bpm:92,raiz:50,ac:[0,5,7,0],me:'0 . 4 . 7 . . . 9 . 7 . 4 . . .',m2:'12 . . . 9 . 7 . 4 . . . 2 . . .'});
outra('cena','_c',{bpm:78,raiz:55,ac:[0,-5,5,0],me:'7 . . . 9 . 12 . . . 9 . 7 . . .',m2:'4 . . . 7 . 2 . . . 4 . 0 . . .'});
let ac,saida,filtro,ruido,relogio=0,T=null,passo=0,prox=0,quem='',ritmo=1;
const hz=m=>440*2**((m-69)/12);
function abrir(){if(ac)return;ac=SOM.ctx();saida=ac.createGain();saida.gain.value=0;filtro=ac.createBiquadFilter();filtro.type='lowpass';filtro.frequency.value=2400;const eco=ac.createDelay(1),volta=ac.createGain(),mix=ac.createGain();eco.delayTime.value=.33;volta.gain.value=.32;mix.gain.value=.3;
 filtro.connect(saida);filtro.connect(eco);eco.connect(volta).connect(eco);eco.connect(mix).connect(saida);saida.connect(ac.destination);ruido=ac.createBuffer(1,ac.sampleRate*.1,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)}
function nota(f,t,d,tipo,v,f2){const o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(filtro);o.start(t);o.stop(t+d+.03)}
function chiado(t,v){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=ruido;g.gain.value=v;s.connect(g).connect(saida);s.start(t);s.stop(t+.06)}
function tocar(p,t){const i=p%16,c=Math.floor(p/16),r=T.raiz+T.ac[c%4],b=T.bx[i],m=(c%2&&T.m2||T.me)[i],lento=T.bpm<70;if(b!=null)nota(hz(r+b-12),t,lento?2.4:.55,'triangle',.3);if(m!=null)nota(hz(r+m+T.oi),t,lento?1.7:T.on==='sawtooth'?.3:.24,T.on,T.on==='sawtooth'?.055:.12);
 if(T.bu[i])nota(120,t,.2,'sine',.5,42);if(T.ch[i])chiado(t,.05);if(T.tc&&c%4===3&&(i===8||i===11||i===14))for(const n of T.tc)nota(hz(r+n),t,i===14?1.3:.28,'sawtooth',.085)}
function girar(){if(!ac)return;if(grav){grav.g.gain.setTargetAtTime(grav.vol*(document.hidden?0:SOM.falando||self.speechSynthesis?.speaking?/* bem baixinho: há trechos sussurrados */.14:1),ac.currentTime,.3);grav.s.playbackRate.setTargetAtTime(1+(ritmo-1)*.15,ac.currentTime,.6)}if(!T)return;const d=60/(T.bpm*ritmo)/4;if(prox<ac.currentTime)prox=ac.currentTime+.06;while(prox<ac.currentTime+.35){tocar(passo++,prox);prox+=d}
 saida.gain.setTargetAtTime(T.vol*(SOM.falando||self.speechSynthesis?.speaking?.35:1.05),ac.currentTime,.25)}
/* músicas gravadas (pasta mus/): cada arquivo é um trecho que se repete sem emenda, com 0,25 s de sobra em cada ponta.
   Enquanto baixa, silêncio; se não baixar, toca a música feita aqui mesmo */
const musDir=([...document.scripts].find(e=>/mus\/lista\.js/.test(e.src))?.src||'mus/').replace(/lista\.js.*$/,'');let grav=null,pedido=0;
function paraGrav(){pedido++;const x=grav;grav=null;if(x)try{x.g.gain.cancelScheduledValues(ac.currentTime);x.g.gain.setTargetAtTime(0,ac.currentTime,.3);x.s.stop(ac.currentTime+1.5)}catch{}}
function tocaGrav(g,f){paraGrav();const n=pedido;T=null;fetch(musDir+f+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>{ac.decodeAudioData(a,ok,no)?.catch?.(no)})).then(b=>{if(n!==pedido||quem!==g)return;const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.25;s.loopEnd=b.duration-.25;v.gain.value=0;s.connect(v).connect(ac.destination);s.start(0,.25);grav={s,g:v,vol:/^h_|^pequenos/.test(g)?.4:.5}}).catch(()=>{if(n===pedido&&quem===g){T=TRILHA[g]||TRILHA.pequenos;passo=0;prox=ac.currentTime+.1}})}
let quer='',vez={},ligada=true;try{ligada=JSON.parse(localStorage.getItem('estacao-mus'))!==false}catch{}
const proxima=g=>{const l=self.FAIXAS?.[g]||[g,g+'_b',g+'_c'].filter(k=>TRILHA[k]);let n=0;try{n=+localStorage.getItem('estacao-faixa-'+g)||0;if(l.length>1)localStorage.setItem('estacao-faixa-'+g,(n+1)%l.length)}catch{}return l[n%l.length]};
document.addEventListener('visibilitychange',()=>girar());
self.MUSICA={tem:g=>!!TRILHA[g],
 // ligada ou desligada vale para a Estação inteira, e fica lembrada neste aparelho
 get ligada(){return ligada},liga(v){ligada=!!v;try{localStorage.setItem('estacao-mus',JSON.stringify(ligada))}catch{}const q=quer;if(ligada)q&&this.toca(q);else{this.para();quer=q}return ligada},
 // toca a trilha do jogo g; chamar de novo com o mesmo jogo não recomeça
 toca(g){if(!TRILHA[g])return this.para();quer=g;if(!ligada)return;try{abrir();if(ac.state!=='running')ac.resume();if(quem!==g){quem=g;const f=vez[g]||=proxima(g);if(self.FAIXAS?.[g]){saida.gain.setTargetAtTime(0,ac.currentTime,.25);tocaGrav(g,f)}else{paraGrav();T=TRILHA[f]}passo=0;ritmo=1;prox=ac.currentTime+.1}if(!relogio)relogio=setInterval(girar,90)}catch{}},
 para(){vez={};paraGrav();quer='';T=null;quem='';clearInterval(relogio);relogio=0;if(ac)saida.gain.setTargetAtTime(0,ac.currentTime,.25)},
 // o relógio apertando: a trilha acelera
 pressa(r){ritmo=r},
 get faixa(){return vez[quem]||''},get tocando(){return quem},get gravada(){return!!grav},get volume(){return ac?grav?grav.g.gain.value:saida.gain.value:0}};
}
