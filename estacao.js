{
const $=i=>document.getElementById(i),store={get(k){try{return JSON.parse(localStorage.getItem('estacao-'+k))}catch{return null}},set(k,v){try{localStorage.setItem('estacao-'+k,JSON.stringify(v))}catch{}}};
const AB='ABCDEFGHJKMNPQRSTUVWXYZ23456789',newId=n=>[...crypto.getRandomValues(new Uint32Array(n))].map(x=>AB[x%AB.length]).join(''),okId=i=>typeof i==='string'&&/^[A-Z2-9]{5}$/.test(i),clean=t=>String(t??'').replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,14);
const WEB=self.ESTACAO_WEB??/(^|\.)(github\.io|localhost)$/.test(location.hostname),BASE=location.href.split('#')[0];
let S=null,ME=null,priv=null,privPh='',off=0,voz=store.get('voz')!==false; // S: a sala. ME: meu jogador, quando jogo neste aparelho
$('hall').innerHTML=HALL();
// idioma desta página: a versão em inglês fica em en/ e é gerada a partir desta (idiomas/gera_en.js)
const IDIOMA='pt',OUTRA='en/',muda=l=>{try{localStorage.setItem('estacao-idioma',l)}catch{}};
const VERSAO='7.3',ATUALIZADA='01/01/2027 22:43';$('ver').textContent=`Versão ${VERSAO}, atualizada em ${ATUALIZADA}`; // data e hora de Cuiabá

/* ---------- ligação entre aparelhos ----------
   A mesma do Bingo: três servidores públicos de mensagens ao mesmo tempo (basta um funcionar), com tudo criptografado por uma chave tirada do código da sala. */
const BROKERS=self.ESTACAO_BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt',['wss://public.cloud.shiftr.io:443',{username:'public',password:'public'}]];
const enc=new TextEncoder(),un64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)),b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s)};
let net=null;const isUp=()=>!!net?.cl.some(x=>x.connected);
async function keysOf(c){const raw=await crypto.subtle.importKey('raw',enc.encode('estacao:'+c),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode('estacao-biblica'),iterations:150000},raw,384));
 return{key:await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),room:'estacaobiblica/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('')}}
async function connect(code,host,on){hang();const my=net={code,host,cl:[],t0:Date.now(),seen:new Set()};if(!self.mqtt||!crypto.subtle)return;try{Object.assign(my,await keysOf(code))}catch{return}if(net!==my)return;
 for(const b of BROKERS)try{const[u,o]=[].concat(b),x=mqtt.connect(u,{...o,clientId:'est_'+newId(12),clean:true,keepalive:25,reconnectPeriod:3000,connectTimeout:9000});my.cl.push(x);
  x.on('connect',()=>x.subscribe(my.room+(host?'/j':'/h'),()=>net===my&&on.up()));x.on('close',()=>net===my&&on.up());x.on('error',()=>{});
  x.on('message',async(t,p)=>{try{const d=un64(p.toString()),o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:d.slice(0,12)},my.key,d.slice(12))));if(net!==my||my.seen.has(o.m))return;my.seen.add(o.m);if(my.seen.size>400)my.seen=new Set([...my.seen].slice(-200));on.msg(o)}catch{}})}catch{}}
async function send(o,n=net){if(!n?.key||!n.cl.some(x=>x.connected))return;const iv=crypto.getRandomValues(new Uint8Array(12)),d=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},n.key,enc.encode(JSON.stringify({...o,m:newId(8)})))),u=new Uint8Array(12+d.length);u.set(iv);u.set(d,12);const m=b64(u);for(const x of n.cl)if(x.connected)x.publish(n.room+(n.host?'/h':'/j'),m)}
function hang(){if(net)for(const x of net.cl)x.end(true);net=null}
addEventListener('visibilitychange',()=>{if(document.hidden)return;awake();net?.cl.forEach(x=>{if(!x.connected&&!x.disconnecting)try{x.reconnect()}catch{}});if(net&&!net.host)hello()});
let wl;async function awake(){try{wl=await navigator.wakeLock.request('screen')}catch{}}

/* ---------- som e voz ---------- */
function tone(f,t=0,d=.25,v=.09){try{const ac=SOM.ctx();if(ac.state!=='running')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch{}}
/* a fala vai em frases curtas, uma depois da outra: o Chrome emudece com textos longos ou quando fala logo depois de um cancelamento */
/* abertura de cada jogo com a voz gravada (pasta vozes/): um parágrafo de cada vez, com uma pausa entre eles. Sem gravação, lê a voz do aparelho */
let vezAb=0,abSom=null;const abDir=([...document.scripts].find(e=>/lista\.js/.test(e.src))?.src||'vozes/lista').replace(/lista.*$/,'');const ABER=new Set((self.VOZ_JOGOS?.[IDIOMA]||'').split(' ').filter(Boolean)),abId=t=>{let h=2166136261;for(const c of t.normalize('NFC')){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(36)},abGuarda=new Map(),espera=ms=>new Promise(r=>setTimeout(r,ms));
const abPega=i=>{if(!abGuarda.has(i))abGuarda.set(i,fetch(abDir+IDIOMA+'/'+i+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(a=>new Promise((ok,no)=>{SOM.ctx().decodeAudioData(a,ok,no)?.catch?.(no)})).catch(()=>{abGuarda.delete(i);return null}));return abGuarda.get(i)};
const abTextos=g=>{const a=TXT.abertura[g];return[a.t,...a.p]},abTem=g=>abTextos(g).every(t=>ABER.has(abId(t)));
async function abrirFala(g){calar();const v=vezAb,T=abTextos(g),B=T.map(t=>abPega(abId(t)));await espera(500);for(const[i,t]of T.entries()){const b=await B[i];if(v!==vezAb)return;if(!b)return dizer(T.slice(i));const c=SOM.ctx();if(c.state!=='running')await Promise.race([c.resume(),espera(400)]);if(v!==vezAb)return;if(c.state!=='running')return;
  const el=[...document.querySelectorAll('.abre h1,.abre .lead')][i];el?.classList.add('agora');SOM.falando=1;SOM.falou=1;await new Promise(ok=>{const s=c.createBufferSource();s.buffer=b;s.connect(c.destination);s.onended=ok;abSom=s;s.start()});if(v!==vezAb)return;abSom=null;el?.classList.remove('agora');await espera(i?1100:900);if(v!==vezAb)return}SOM.falando=0}
let falas=[],falaT;function calar(){vezAb++;const s=abSom;abSom=null;if(s){SOM.falando=0;try{s.onended=null;s.stop()}catch{}}for(const e of document.querySelectorAll('.abre .agora'))e.classList.remove('agora');clearTimeout(falaT);falas=[];self.speechSynthesis?.cancel()}
function pedacos(t){const o=[];for(const f of t.match(/[^.!?:]+[.!?:]+["”)]*|[^.!?:]+$/g)||[]){let p=f.trim();while(p.length>150){const v=p.lastIndexOf(',',150),k=v>40?v+1:p.lastIndexOf(' ',150);if(k<1)break;o.push(p.slice(0,k).trim());p=p.slice(k).trim()}if(p)o.push(p)}return o}
function dizer(t){if(!voz||!self.speechSynthesis)return;calar();const vs=speechSynthesis.getVoices().filter(v=>/^pt[-_]BR/i.test(v.lang)),fins=new Set(),lista=[].concat(t).flatMap((p,i,A)=>{const l=pedacos(p);l.length&&(fins.n=(fins.n||0)+l.length,fins.add(fins.n));return l});let k=0,erros=0;const vez=falas=[];
 const fala=()=>{if(falas!==vez||k>=lista.length)return;const u=new SpeechSynthesisUtterance(lista[k]);let foi=0;vez.push(u);u.lang='pt-BR';/* se uma voz falhar, tenta a próxima do aparelho */const v=vs[erros%(vs.length||1)];if(v)u.voice=v;const segue=ok=>{if(foi||falas!==vez)return;foi=1;clearTimeout(falaT);if(ok){k++;/* respira entre um parágrafo e outro */fins.size>1&&fins.has(k)?falaT=setTimeout(fala,900):fala()}else if(++erros<4){speechSynthesis.cancel();falaT=setTimeout(fala,150)}};
  u.onstart=()=>{SOM.falou=1;clearTimeout(falaT);falaT=setTimeout(()=>segue(true),4000+lista[k].length*160)};u.onend=()=>segue(true);u.onerror=e=>segue(/interrupted|canceled/.test(e.error)&&falas!==vez);speechSynthesis.resume();speechSynthesis.speak(u);falaT=setTimeout(()=>segue(false),3500)};
 falaT=setTimeout(fala,120)}
function falar(){if(!voz)return;if(S.ab&&S.g&&abTem(S.g))return abrirFala(S.g);if(!self.speechSynthesis)return;calar();if(S.ab&&S.g)return dizer(abTextos(S.g));if(S.g==='linha'&&S.st.ph==='mesa'&&!S.ab)return;dizer([...$('stage').querySelectorAll('h1,h3,.lead,.verso p')].filter(e=>!e.closest('.papeis')).map(e=>e.textContent.trim().replace(/([^.!?:])$/,'$1.')).join(' '))}
const sndL=()=>$('snd').textContent=voz?'Voz ligada':'Voz desligada';sndL();
let mus=store.get('mus')!==false;const musL=()=>$('mus').textContent=mus?'Música ligada':'Música desligada';musL();$('mus').onclick=()=>{mus=MUSICA.liga(!mus);musL();trilha()};
// a trilha toca no aparelho do anfitrião (TV ou computador) da abertura até o fim da rodada; no cofre, acelera quando o tempo aperta
function trilha(){if(self.PEQ?.aberto)return;if(!mus||!S||!isHost()||!S.g||ended(S))return MUSICA.para();const s=S.st,vale=S.g==='pastor'&&!S.ab&&s.ph!=='anda'&&s.nos?.at(-1)?.v;MUSICA.toca(S.g==='pastor'&&!S.ab&&(vale||s.ph==='anda'&&MUSICA.tocando==='vale')?'vale':S.g);if(S.g==='pastor'&&!S.ab){const r=s.ph==='bif'&&s.end?(s.end-Date.now())/1000:999;return MUSICA.pressa(r<10?1.5:r<22?1.25:1)}if(S.g==='nuvem'&&!S.ab){const r=s.ph==='marcha'&&s.end?(s.end-Date.now())/1000:999;return MUSICA.pressa(s.ph==='olhar'?1.9:r<10?1.6:r<25?1.3:1)}const r=S.g==='cofre'&&!S.ab&&s.ph==='jogo'?G.cofre.falta(S):999;MUSICA.pressa(r<30?1.5:r<60?1.3:r<120?1.14:1)}
function final(){if(['cofre','caravana','nuvem','pastor'].includes(S.g))(S.st.win?[523,659,784,1047,1319]:[330,311,262,196]).forEach((f,i)=>tone(f,.35+i*.16,.5,.13))}
$('snd').onclick=()=>{voz=!voz;store.set('voz',voz);sndL();voz?falar():calar()};

/* ---------- tela cheia ---------- o botão só aparece onde o aparelho permite (o Safari do iPhone não permite) */
const cheia=()=>document.fullscreenElement||document.webkitFullscreenElement,podeFS=document.fullscreenEnabled||document.webkitFullscreenEnabled;
function fsL(){const c=!!cheia(),t=c?'Sair da tela cheia':'Tela cheia';for(const b of document.querySelectorAll('.fs')){b.hidden=!podeFS;b.title=t;b.setAttribute('aria-label',t);const s=b.querySelector('span');if(s)s.textContent=t;b.querySelector('path').setAttribute('d',c?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')}}
async function fsT(){const d=document,e=d.documentElement;try{cheia()?await(d.exitFullscreen||d.webkitExitFullscreen).call(d):await(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}catch{}fsL()}
for(const v of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(v,fsL);for(const b of document.querySelectorAll('.fs'))b.onclick=fsT;fsL();

/* ---------- botão Atualizar ----------
   Uma versão nova nunca muda a tela sozinha: o botão do rodapé acende, e a página só recarrega quando alguém toca nele.
   O anfitrião volta para a mesma sala. Quando ele atualiza, os celulares acompanham. */
let nova='',avT;const jogando=()=>!!(S?.g&&!ended(S));
const vn=v=>String(v).split('.').map(Number),maior=(a,b)=>{const x=vn(a),y=vn(b);return x[0]>y[0]||x[0]===y[0]&&x[1]>y[1]};
function atL(t){const b=$('atz');b.textContent=t||(nova?`Atualizar para ${nova}`:'Atualizar');b.classList.toggle('tem',!!nova);clearTimeout(avT);if(t)avT=setTimeout(()=>atL(),4000);self.PEQ?.aviso?.(nova,t)}
// a parte das crianças tem o seu próprio botão, e volta para o mesmo lugar depois de atualizar
self.ATZ={semVolta(){try{sessionStorage.removeItem('estacao-peq')}catch{}},get nova(){return nova},ja(onde){if(!nova||$('atz').disabled)return;try{sessionStorage.setItem('estacao-peq',onde)}catch{}recarrega(nova)}};
async function verNova(){try{const r=await fetch('versao.json?t='+Date.now(),{cache:'no-store'}),j=await r.json();nova=/^\d+\.\d+$/.test(j.v)&&maior(j.v,VERSAO)?j.v:'';if(!$('atz').disabled)atL();return true}catch{return false}}
async function recarrega(v){$('atz').disabled=true;atL('Atualizando...');try{const t=await(await fetch(BASE,{cache:'reload'})).text();if(!t.includes(`data-versao="${v}"`)){$('atz').disabled=false;ATZ.semVolta();return atL('Ainda chegando. Tente em 1 minuto')}}catch{$('atz').disabled=false;ATZ.semVolta();return atL('Sem internet agora')}
 try{if(S&&isHost()&&!S.pend)sessionStorage.setItem('estacao-volta','1')}catch{}location.reload()}
$('atz').onclick=async()=>{atL('Procurando...');if(!await verNova())return atL('Sem internet agora');if(!nova)return atL('Já é a mais nova');if(jogando())return $('d-atz').showModal();recarrega(nova)};
$('atz-ja').onclick=()=>{$('d-atz').close();recarrega(nova)};
setTimeout(verNova,4000);setInterval(verNova,300000);

/* ---------- instalar como aplicativo ---------- */
const instalado=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,UA=navigator.userAgent,meu=/iPhone|iPad|iPod/.test(UA)||/Macintosh/.test(UA)&&navigator.maxTouchPoints>1?'i-ios':/Android/.test(UA)?'i-and':/Macintosh/.test(UA)&&!/Chrome|Firefox|Edg/.test(UA)?'i-mac':'i-pc';
let convite=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();convite=e;$('inst-ja').hidden=false});
addEventListener('appinstalled',()=>{convite=null;$('d-inst').close();for(const b of document.querySelectorAll('.inst'))b.hidden=true});
for(const b of document.querySelectorAll('.inst')){b.hidden=instalado;b.onclick=()=>{$('d-inst').showModal();$('d-inst').scrollTop=0}}
// o aparelho de quem está lendo vem primeiro, em destaque
{const m=$(meu);m.classList.add('meu');$('i-ios').parentNode.insertBefore(m,$('i-ios').parentNode.querySelector('section'))}
$('inst-ja').onclick=async()=>{if(!convite)return;const c=convite;convite=null;$('inst-ja').hidden=true;try{await c.prompt()}catch{}};

/* ---------- telas ---------- */
const show=id=>{for(const m of['home','app','phone','join'])$(m).hidden=m!==id};
const put=(el,h)=>{if(el._h===h)return false;const a=document.activeElement,k=el.contains(a)&&a.dataset?.k;el._h=h;el.innerHTML=h;if(k)[...el.querySelectorAll('[data-k]')].find(x=>x.dataset.k===k)?.focus();return true};
const alive=id=>S.mode==='um'||id===ME||S.P[id]?.loc||Date.now()-(seen[id]||0)<21000,seen={};
const qr=t=>{try{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;return`<svg viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges" role="img" aria-label="QR Code da estação"><path d="${d}"/></svg>`}catch{return''}};
function stationHTML(host){const withQR=host&&S.mode!=='um';return`<div class="bgart salaobg">${HALL()}</div><div class="hallst ${withQR?'qr':''}"><div class="wide" style="width:100%"><h1>Escolham o portal</h1><div class="arches">${GS.map(g=>`<button class="arch" data-g="${g}" data-how="${g}"><i class="janela">${art(g)}</i><b>${G[g].nome}</b><span>${G[g].lema}</span></button>`).join('')}</div></div>${withQR?`<div class="side"><svg class="relo" viewBox="-104 -104 208 216" aria-hidden="true">${RELOGIO('sr')}</svg><b>Leia com o celular e entre</b>${qr(BASE+'#sala-'+S.code)}<div class="code">${esc(S.code)}</div>${S.mode==='on'?'<button id="copy" style="background:#072b2b;color:#fff">Copiar o convite</button>':''}</div>`:''}</div>`}
// nomes dos portais: o tamanho se ajusta à palavra mais comprida, igual nos seis, para nada ficar cortado
const regua=document.createElement('canvas').getContext('2d');
function caber(){let m=99;for(const b of document.querySelectorAll('.arch b')){const s=getComputedStyle(b),w=b.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight);if(w<=0)return;regua.font=`${s.fontWeight} 100px ${s.fontFamily}`;m=Math.min(m,96*w/Math.max(...b.textContent.split(' ').map(p=>regua.measureText(p).width)))}document.documentElement.style.setProperty('--fa',m.toFixed(1)+'px')}
addEventListener('resize',caber);document.fonts?.addEventListener('loadingdone',caber);
// antes de o jogo começar, o QR Code continua na tela: dá tempo de mais gente entrar
const entra=h=>`<div class="comqr">${h}<aside class="side"><b>Ainda dá para entrar!</b>${qr(BASE+'#sala-'+S.code)}<div class="code">${esc(S.code)}</div></aside></div>`;
function stageHTML(host){const h=palco(host);if(!host||S.mode==='um'||!S.g||!(S.ab||['intro','rota','times'].includes(S.st.ph)))return h;const i=h.indexOf('</svg>')+6;return h.slice(0,i)+entra(h.slice(i))}
function palco(host){return S.g&&S.ab?art(S.g,'bgart').replace('</svg>',VEU(.74,.06)+'</svg>')+abertura(S):S.g?art(S.g,'bgart').replace('</svg>',VEU(S.g==='linha'?.66:.58,0)+'</svg>')+`<div class="wide">${G[S.g].tela(S)}${ended(S)?placar(S):''}</div>`:S.fin?podio(S):stationHTML(host)}
function phases(el){const k=S.n+S.g+(S.ab?'ab':'')+(S.fin||'')+(S.st?.ph||'')+(S.st?.i??'')+(S.st?.k??'')+(S.g==='cofre'&&S.st?.sl?.some(r=>r.pa)?'pa':'');if(el._p===k)return false;const f=el._p!==undefined;el._p=k;return f}

function blocks(l){return l.map(b=>b.visor!==undefined?(r=>`<div class="visor">${G.cofre.relogio(S,r).replace('class="clock','class="clock '+(r.tv?'trava':''))}${G.cofre.trilho(r)}${G.cofre.cova(r)}${r.bad?`<p role="status">${esc(r.bad)}</p>`:''}</div>`)(S.st.sl[b.visor]):b.h?`<h2>${esc(b.h)}</h2>`:b.verso?versiculo(b.verso):b.p?`<div class="pan">${esc(b.p)}</div>`:b.big?`<div class="pan big">${esc(b.big)}${b.r?`<span class="ref">${esc(b.r)}</span>`:''}</div>`:b.peca?`<div class="pan peca ${b.ok===undefined?'':b.ok?'certa':'errada'}"><div class="row"><span class="des">${ic(b.i)}</span><b>${esc(b.peca)}</b>${b.ok===undefined?'':`<i>${b.ok?'Está no texto':'Não está'}</i>`}</div>${b.x?`<span>${esc(b.x)}</span><span class="ref">${esc(b.r)}</span>`:''}</div>`:b.pista?`<div class="pan"><div class="row">${b.i?`<span style="font-size:52px;display:flex">${ic(b.i)}</span>`:''}<b>${esc(b.n)}</b></div><b>${esc(b.pista)}</b><span class="ref">${esc(b.r)}</span>${b.e?`<span>${esc(b.e)}</span>`:''}</div>`:b.cod?(n=>`<form class="ph" data-cod="${b.a}" style="padding:0"><label for="${n}">${esc(b.cod)}</label><input id="${n}" class="${n}" data-k="${n}" maxlength="${Number(b.max)}" autocomplete="off" autocapitalize="${b.btn?'words':'characters'}" ${b.ex?`placeholder="${esc(b.ex)}"`:''}><button class="go">${esc(b.btn||'Tentar abrir')}</button></form>`)(b.btn?'nome-eq':'cod'):b.b?`<button class="${b.go?'go':''} ${b.on?'on':''} ${b.ctl?'ctl':''} ${b.meio?'meio':''} ${b.fixo?'fixo':''}" data-a="${esc(b.a)}" data-v="${esc(JSON.stringify(b.v??null))}" data-k="${esc(b.a+b.v)}" ${b.ctl?'data-ctl="1"':''} ${b.dis?'disabled':''} ${b.on!==undefined?`aria-pressed="${!!b.on}"`:''}>${b.i?ic(b.i):''}<span>${esc(b.b)}</span></button>`:'').join('')}
const hand=id=>!S.P[id]?[W('Entrando na estação...')]:!S.g?[W(S.fin?(S.P[id].p?`Você terminou em ${lugarDe(S,id)}º lugar, com ${S.P[id].p} ${S.P[id].p===1?'ponto':'pontos'}.`:'Obrigado por jogar!'):'Você está na estação. Escolham um jogo.')]:S.ab?[{h:TXT.abertura[S.g].t},W(S.mode==='on'?'Leia a abertura na cena acima. O anfitrião vai começar.':'Acompanhe a abertura na tela.')]:!S.st.in.includes(id)?[W('Este jogo já começou. Você entra no próximo.')]:G[S.g].mao(S,id);
function drawHand(el,id,extra=[]){const old=[...el.querySelectorAll('input')].map(i=>[i.id,i.value]);if(put(el,`<div class="ph">${blocks([...hand(id),...extra])}</div>`))for(const[i,v]of old){const n=v&&el.querySelector('#'+i);if(n)n.value=v}}
const codeKey=()=>S.g+S.st?.k;

// o QR Code à mão durante o jogo: para quem caiu voltar, ou quem chega entrar. O botão acende quando alguém sai do ar
const foraDoAr=()=>S.O.filter(i=>!S.P[i].loc&&!alive(i));
function qrL(){const b=$('qrb'),f=foraDoAr();b.hidden=!S.g||S.mode==='um'||!!S.ab;b.querySelector('span').textContent=f.length&&!b.hidden?(f.length>1?`${f.length} saíram: QR Code`:`${nm(S,f[0])} saiu: QR Code`):'QR Code';b.classList.toggle('tem',!!f.length);
 if($('d-qr').open)put($('qrc'),`${qr(BASE+'#sala-'+S.code)}<div class="code">${esc(S.code)}</div>${f.length?`<p class="fora">Fora do ar agora: ${esc(f.map(i=>nm(S,i)).join(', '))}</p>`:''}`)}
$('qrb').onclick=()=>{$('d-qr').showModal();qrL()};
function paint(){if(!S||!isHost())return;const g=S.g,a=$('app');document.body.dataset.g=g||'';show('app');put($('ttl'),g?esc(G[g].nome):'Estação Bíblica');$('back').hidden=!g;qrL();
 $('lvs').hidden=!!g;put($('lvs'),LV.map((l,i)=>`<button data-lv="${i+1}" aria-pressed="${S.lv===i+1}">${l}</button>`).join(''));
 put($('stage'),stageHTML(true));if(!g)caber();tick();
 const f=id=>g&&!S.ab&&S.st.in.includes(id)?G[g].fez(S,id):null;
 put($('who'),[...S.O].map(id=>{const d=f(id),t=esc(nm(S,id))+(S.P[id].p&&!(S.g==='cofre'&&S.st.eq&&!ended(S))?` <b>${Number(S.P[id].p)}</b>`:''),um=S.mode==='um'&&g&&!S.ab;return`<button class="chip ${um?(d===false?'ok':''):d?'ok':''} ${alive(id)?'':'off'}" data-pl="${id}">${t}${um&&d===false?' (sua vez)':d?' (pronto)':''}</button>`}).join('')+(!g&&S.mode!=='tv'?`<button class="chip" id="addp">${S.mode==='um'?'Adicionar jogador':'Adicionar quem está sem celular'}</button>`:''));
 put($('ctl'),(S.mode==='um'&&g&&!S.ab?'<p style="width:100%;text-align:center">Toque no nome de quem vai jogar e passe o aparelho.</p>':'')+(g?ctlDe(S).filter(c=>!c.cel).map((c,i)=>`<button class="${i===0&&!['cofre','nuvem'].includes(g)||S.ab||['intro','times'].includes(S.st.ph)&&i===0?'go':''}" data-ctl="1" data-a="${c.a}" data-v="${esc(JSON.stringify(c.v??null))}">${esc(c.b)}</button>`).join('')+(ended(S)?'<button data-est="fim">Ver o campeão</button>'+(G[g].rodadas?'<button data-est="zerar">Zerar os pontos</button>':''):'')+'<button data-how="'+g+'">Como se joga</button>':S.fin?'<button class="go" data-est="portais">Voltar aos portais</button>':(S.O.some(i=>S.P[i].p)?'<button data-est="fim">Ver o campeão</button>':'')+(!isUp()&&S.mode!=='um'?`<p role="status">${Date.now()-(net?.t0||0)<12000?'Ligando os celulares...':'Sem ligação com os celulares. Confira a internet.'}</p>`:'')));
 $('me').hidden=S.mode!=='on';if(S.mode==='on')drawHand($('me'),ME);
 if(priv){if(g&&!f(priv)&&S.st.ph===privPh)drawHand($('priv').lastElementChild,priv);else closePriv()}
 if($('d-how').open)howLive();trilha();if((S.st?.err||0)>(a._bad||0)){tone(150,0,.35,.16);tone(142,.05,.4,.16)}a._bad=S.st?.err||0;
 if(phases(a)){const pa=S.g==='cofre'&&S.st.ph==='jogo'&&!S.ab&&S.st.sl.some(r=>r.pa);if(pa){calar();[92,78,98,70,110].forEach((f,i)=>tone(f,i*.24,.34,.1));/* passos no escuro e, no fim, o achado */const ag=S.st.sl.some(r=>r.pa&&G.cofre.agua(r)),e=ag?4.6:0;if(ag){[900,620,410,260,170].forEach((f,i)=>tone(f,2.5+i*.06,.22,.1));/* bolhas */for(let i=0;i<15;i++)tone(260+(i*137)%340,3.2+i*.26,.09,.07);[180,280,430,640,940].forEach((f,i)=>tone(f,7.1+i*.06,.2,.1))}for(let i=0;i<7;i++)tone(i%2?62:70,3.3+e+i*.58,.16,.16);[392,523,659].forEach((f,i)=>tone(f,7.7+e+i*.13,.5,.09))}else{tone(523,0,.18);tone(784,.1,.3)}if((g||S.fin)&&!pa)falar();if(ended(S))final();scrollTo({top:0})}}
// o navegador (no iPad, sempre) só solta o som depois de um toque nesta tela: até lá, um botão avisa
function avisaSom(){const p=S&&isHost()&&(mus||voz)&&!SOM.ligado();$('ligasom').hidden=!p}
SOM.aoLigar=()=>{setTimeout(()=>{avisaSom();if(S&&isHost()){trilha();if(S.g&&voz&&!SOM.falou&&self.speechSynthesis&&!speechSynthesis.speaking)falar()}},700)};setInterval(avisaSom,1500);
const isHost=()=>S&&(S.mode==='um'||net?.host||S.host);
function commit(){S.i=IDIOMA;chegou(S);S.host=undefined;store.set('sala',S);store.set('sala-t',Date.now());store.set('usados',S.used);S.host=1;paint();push()}
function push(){if(S&&net?.host){const{host,used,...o}=S;o.ver=VERSAO;send({k:'st',s:o,t:Date.now()})}}
function act(id,a,v){const pk=S.g&&S.st.ph;doAct(S,id,a,v);commit()}
function hostAct(a,v){if(doHost(S,a,v)==='poucos')howTo(S.g);else commit()}
function tick(){if(['cofre','nuvem','pastor','vale'].includes(MUSICA.tocando))trilha();for(const e of document.querySelectorAll('[data-end]')){const r=Math.max(0,Math.ceil((+e.dataset.end-Date.now()-off)/1000)),t=e.dataset.s?String(r):`${Math.floor(r/60)}:${String(r%60).padStart(2,'0')}`;if(e.textContent!==t){e.textContent=t;if(r&&r<=10&&isHost())tone(880,0,.08,.05)}}
 if(S&&isHost()&&S.g&&G[S.g].tick?.(S))commit()}
setInterval(tick,300);

/* ---------- anfitrião ---------- */
// a sala é do aparelho do anfitrião: abrir de novo no mesmo dia usa o mesmo código, e os celulares que ficaram ligados voltam sozinhos
const recente=k=>Date.now()-(store.get(k)||0)<216e5,velha=()=>{const o=store.get('sala');return o?.v===1&&o.mode!=='um'&&recente('sala-t')&&/^[A-Z2-9]{6}$/.test(o.code)?o.code:null};
const aba=v=>{try{v?sessionStorage.setItem('estacao-volta','1'):sessionStorage.removeItem('estacao-volta')}catch{}};
function openRoom(mode){store.set('dentro',null);S={v:1,code:mode!=='um'&&velha()||newId(6),mode,lv:2,P:{},O:[],g:null,st:null,used:{...store.get('usados'),lw:[]},n:0,host:1};ME=null;awake();if(mode==='tv'){start()}else{S.pend=1;$('plt').textContent=mode==='on'?'Seu nome, anfitrião':'Quem vai jogar?';segura();plDlg()}}
function start(){delete S.pend;aba(1);segura();if(S.mode!=='um')connect(S.code,true,{up:()=>{paint();push()},msg:fromPlayer});store.set('me',ME);commit()}
function plDlg(){$('ple').textContent='';$('pn').value='';$('pk').checked=false;const one=S.pend&&S.mode==='on';$('pladd').hidden=one;$('plok').textContent=one?'Abrir a estação':'Pronto';pll();if(!$('d-pl').open)$('d-pl').showModal();$('pn').focus()}
const pll=()=>$('pll').innerHTML=S.O.map(i=>`<span class="chip" style="background:#0f4c4a;color:#fff">${esc(nm(S,i))}${isKid(S,i)?' (criança)':''}</span>`).join('');
function addP(){const n=clean($('pn').value);if(!n)return false;if(S.O.some(i=>S.P[i].n.toLowerCase()===n.toLowerCase())){$('ple').textContent='Já existe alguém com esse nome.';return false}if(S.O.length>=12){$('ple').textContent='A estação aceita até 12 jogadores.';return false}const id=newId(5);S.P[id]={n,k:$('pk').checked?1:0,p:0,loc:1};S.O.push(id);$('pn').value='';$('pk').checked=false;$('ple').textContent='';pll();$('pn').focus();return id}
$('plf').onsubmit=e=>{e.preventDefault();if(S.pend&&S.mode==='on')return $('plok').click();if(!addP()&&!$('ple').textContent)$('ple').textContent='Escreva um nome.'};
$('plok').onclick=()=>{const typed=clean($('pn').value),id=typed&&addP();if(typed&&!id)return;if(!S.O.length){$('ple').textContent='Escreva pelo menos um nome.';return}if(S.pend&&S.mode==='on')ME=id||S.O[0];$('d-pl').close();S.pend?start():commit()};
// desistir: com a sala ainda por abrir, volta à tela inicial; no meio da estação, só fecha a janela
const plSai=()=>{$('d-pl').close();if(S?.pend){S=null;home()}else if(S)commit()};$('plv').onclick=plSai;$('d-pl').addEventListener('cancel',e=>{e.preventDefault();plSai()});
// tocar fora de uma janela fecha; se já há nomes na lista, não, para ninguém perder o que digitou
let foraD=null;const fora=e=>{const d=e.target;if(d.tagName!=='DIALOG')return null;const b=d.getBoundingClientRect();return e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom?d:null};
document.addEventListener('pointerdown',e=>{foraD=fora(e)});document.addEventListener('click',e=>{const d=foraD&&fora(e);foraD=null;if(!d)return;if(d.id!=='d-pl')d.close();else if(!S?.pend||!S.O.length)plSai()});
const xara={};
function fromPlayer(o){if(!S||!okId(o.id))return;const P=S.P[o.id];if(o.k==='tchau'){delete seen[o.id];if(P&&!P.loc&&!S.g){delete S.P[o.id];S.O=S.O.filter(i=>i!==o.id)}commit();return}
 if(P?.loc)return;if(!P){if(o.k!=='oi')return;
  // voltou por outro navegador ou outro celular, com o mesmo nome: devolve o lugar dele. Se o xará ainda dá sinal, espera um pouco para saber se são duas pessoas
  const q=clean(o.n).toLowerCase(),x=q&&S.O.find(i=>!S.P[i].loc&&S.P[i].n.toLowerCase()===q);if(x){if(Date.now()-(seen[x]||0)>7000)return send({k:'volta',de:o.id,id:x});if(Date.now()-(xara[o.id]||=Date.now())<9000)return}
  if(S.O.length>=12)return;let n=clean(o.n)||'Visitante',b=n,c=2;while(S.O.some(i=>S.P[i].n===n))n=b.slice(0,11)+' '+c++;S.P[o.id]={n,k:o.c?1:0,p:0};S.O.push(o.id);tone(660,0,.12);tone(990,.09,.2)}
 const was=seen[o.id]&&alive(o.id);seen[o.id]=Date.now();if(o.k==='a'&&o.n===S.n&&o.f===S.st?.ph){o.ctl?S.O.find(i=>!S.P[i].loc)===o.id&&ctlDe(S).some(c=>c.a===o.a&&!c.tv)&&hostAct(o.a,o.v):act(o.id,o.a,o.v);return}
 if(!P||!was)commit();else if(o.k==='oi')push()}
setInterval(()=>{if(net?.host&&S){push();paint()}else if(net&&S0)hello()},5000);setInterval(()=>{if(net&&!net.host&&S0&&!S?.P?.[S0.id])hello()},2000);
function howTo(g){const x=G[g];$('d-how').dataset.g=g;$('how').innerHTML=`<h2>${x.nome}</h2><div id="hon" role="status"></div><ol>${x.como.map(t=>`<li>${t}</li>`).join('')}</ol>${x.extra?.()||''}${exemplos(g,blocks)}<h3>Quando termina</h3><p>${x.fim}</p><h3>Quem ganha</h3><ul>${x.ganha.map(t=>`<li>${t}</li>`).join('')}</ul><p>${x.rodadas?'O placar aparece no fim de cada rodada, e os pontos somam de uma rodada para a outra. Quando quiserem parar, o anfitrião toca em "Ver o campeão".':'O placar aparece no fim do jogo.'} Cada jogo começa com todos no zero.</p><div class="row">${!S.g&&isHost()?`<button class="go" id="play">Jogar no nível ${LV[S.lv-1]}</button>${g==='cofre'||g==='pastor'||g==='cena'&&S.mode!=='um'?'<button class="go xt" id="playx">Jogar no Modo Extremo</button>':''}`:''}<button data-close>Fechar</button></div>`;howLive();$('d-how').showModal();encolher();document.fonts?.ready.then(encolher);$('d-how').scrollTop=0}
$('d-how').addEventListener('close',()=>$('how').replaceChildren());
// quem está online, atualizado na hora com a janela das regras aberta
function howLive(){const e=$('hon');if(!e||!S)return;if(!isHost()){e.hidden=true;return}const min=G[$('d-how').dataset.g].min,on=S.O.filter(alive),n=on.length,falta=min-n,um=S.mode==='um';
 put(e,`<span>${!n?(um?'Nenhum jogador ainda.':'Ninguém entrou ainda. Leiam o QR Code para entrar.'):um?`${n} ${n>1?'jogadores':'jogador'} na partida:`:`${n} ${n>1?'jogadores':'jogador'} online:`}</span>${n?`<div class="row">${on.map(i=>`<span class="chip">${esc(nm(S,i))}</span>`).join('')}</div>`:''}<span class="${falta>0?'err':''}">${falta>0?`Este jogo precisa de pelo menos ${min} ${min>1?'jogadores':'jogador'}. ${falta>1?'Faltam '+falta:'Falta 1'}.`:S.g?'':'Tudo certo para começar!'}</span>`);
 for(const b of['play','playx'])if($(b))$(b).disabled=falta>0}
function plMenu(id){const p=S.P[id];$('pd').innerHTML=`<h2>${esc(p.n)}</h2><label class="kid"><input type="checkbox" id="pdk" ${p.k?'checked':''}> É criança (recebe ajuda durante os jogos)</label><div class="row">${id!==ME?`<button data-tira="${id}">Tirar da estação</button>`:''}<button data-close>Fechar</button></div>`;$('pdk').onchange=e=>{p.k=e.target.checked?1:0;commit()};$('d-p').showModal()}
function openPriv(id){const e=$('priv');priv=null;e.hidden=false;e.innerHTML=`<div class="ph" style="text-align:center"><h1 style="font-size:44px">${esc(nm(S,id))}</h1><p>Só ${esc(nm(S,id))} olha a tela agora.</p><button class="go" id="sou">Sou eu, pode mostrar</button><button class="ctl" data-shut>Voltar</button></div>`;$('sou').focus();$('sou').onclick=()=>{priv=id;privPh=S.st.ph;e.innerHTML=`<div class="ph"><button class="ctl" data-shut style="order:2">Fechar e passar o aparelho</button></div><div></div>`;e._h='';drawHand(e.lastElementChild,id)}}
function closePriv(){priv=null;$('priv').hidden=true;$('priv').innerHTML=''}

/* ---------- jogador no próprio celular ---------- */
let S0=null,last=0,got=0;
function hello(){if(S0)send({k:'oi',id:S0.id,n:S0.n,c:S0.c})}
function openPhone(code,n,c){const k='eu-'+code,old=store.get(k);S0={code,id:old?.id||newId(5),n,c};store.set(k,S0);store.set('nome',{n,c});awake();S=null;last=0;store.set('dentro',code);store.set('dentro-t',Date.now());segura();show('phone');$('pname').textContent=n;$('pnet').textContent='Entrando na estação...';put($('pstage'),'');put($('pme'),'');aba(0);history.replaceState?.({sala:1},'','#sala-'+code);connect(code,false,{up:()=>{if(isUp())hello();netL()},msg:fromHost})}
function netL(){$('pnet').textContent=!isUp()?'Sem ligação. Tentando de novo...':!got?'Entrando na estação...':Date.now()-got>16000?'O anfitrião está fora do ar. Esperando...':''}
setInterval(()=>S0&&netL(),2000);
function fromHost(o){if(o.k==='fim')return saiu();if(o.k==='volta'){if(S0&&o.de===S0.id&&okId(o.id)){S0.id=o.id;store.set('eu-'+S0.code,S0);hello()}return}if(o.k!=='st'||!o.s||!(o.t>last)||(o.s.g&&!GS.includes(o.s.g)))return;last=o.t;got=Date.now();store.set('dentro-t',got);if(o.s.ver&&/^\d+\.\d+$/.test(o.s.ver)&&maior(o.s.ver,VERSAO)){let ja;try{ja=sessionStorage.getItem('estacao-ver');sessionStorage.setItem('estacao-ver',o.s.ver)}catch{}if(ja!==o.s.ver)return location.reload();nova=o.s.ver;atL()}if((o.s.i||'pt')!==IDIOMA)return location.href=OUTRA+'#sala-'+S0.code;off=o.t-Date.now();if(Math.abs(off)<1500)off=0;S=o.s;const me=S.P[S0.id];document.body.dataset.g=S.g||'';$('phow').hidden=!S.g;$('pname').textContent=(me?.n||S0.n)+(me?.p?`: ${Number(me.p)} ${me.p===1?'ponto':'pontos'}`:'');
 try{put($('pstage'),S.mode==='on'&&(S.g||S.fin)?`<div id="stage">${stageHTML(false)}</div>`:'');const boss=S.O.find(i=>!S.P[i].loc)===S0.id&&S.mode==='tv'&&S.g?ctlDe(S).filter(c=>!c.tv).map(c=>({...c,ctl:1})):[];drawHand($('pme'),S0.id,boss);if(phases($('phone'))){tone(660,0,.15);try{navigator.vibrate?.(60)}catch{}}tick()}catch(e){console.error(e)}netL()}
$('pout').onclick=()=>{send({k:'tchau',id:S0.id});saiu()};
function saiu(){store.set('dentro',null);const n=net;net=null;setTimeout(()=>n?.cl.forEach(x=>x.end(true)),1000);S0=S=null;got=0;$('phow').hidden=true;document.body.dataset.g='';history.replaceState?.(null,'',location.pathname+location.search);home()}
$('jf').onsubmit=e=>{e.preventDefault();const c=plain($('jc').value),n=clean($('jn').value);$('je').textContent=!/^[A-Z2-9]{6}$/.test(c)?'O código tem 6 letras e números. Confira com o anfitrião.':!n?'Escreva seu nome.':'';if(!$('je').textContent)openPhone(c,n,$('jk').checked?1:0)};
const jSai=()=>{history.replaceState?.(null,'',location.pathname+location.search);home()};$('jv').onclick=jSai;
function openJoin(c=''){segura();show('join');$('jc').value=c;const m=store.get('nome');if(m){$('jn').value=m.n||'';$('jk').checked=!!m.c}(c?$('jn'):$('jc')).focus()}

/* ---------- toques ---------- */
document.addEventListener('submit',e=>{const f=e.target.closest('[data-cod]');if(!f)return;e.preventDefault();const i=f.querySelector('input'),v=i.value;i.value='';if(!v)return;const id=priv||(isHost()?ME:S0?.id);const a=f.dataset.cod;isHost()?act(id,a,v):send({k:'a',id,a,v,n:S.n,f:S.st.ph})});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if(d.est==='zerar'){zera(S);S.st.p0={};return commit()}if(d.est){closePriv();S.ab=0;S.g=null;S.st=null;S.fin=d.est==='fim'?1:0;calar();return commit()}if('close' in d)return t.closest('dialog').close();if('shut' in d)return closePriv();if(d.lv){S.lv=+d.lv;return commit()}
 if(t.id==='play'||t.id==='playx'){S.xt=t.id==='playx'?1:0;const g=$('d-how').dataset.g;$('d-how').close();zera(S);begin(S,g);S.ab=1;return commit()}
 if(t.id==='phow')return S?.g&&howTo(S.g);if(d.how)return isHost()&&howTo(d.how);if(t.id==='addp'){$('plt').textContent='Quem vai jogar?';return plDlg()}
 if(d.tira){delete S.P[d.tira];S.O=S.O.filter(i=>i!==d.tira);$('d-p').close();return commit()}
 if(d.pl)return S.ab?0:S.g&&S.P[d.pl].loc&&d.pl!==ME?openPriv(d.pl):!S.g&&plMenu(d.pl);
 if(t.id==='copy'){const L=BASE+'#sala-'+S.code;navigator.clipboard?.writeText(`Venha jogar na Estação Bíblica! ${L} (código ${S.code})`).then(()=>t.textContent='Convite copiado',()=>t.textContent=S.code);return}
 if(d.a){const v=JSON.parse(d.v);if(isHost())return d.ctl?hostAct(d.a,v):act(priv||ME,d.a,v);send({k:'a',id:S0.id,a:d.a,v,n:S.n,f:S.st.ph,ctl:d.ctl?1:0});if(!d.ctl&&d.a!=='peca')t.classList.add('on')}});
const outro=()=>{closePriv();S.ab=0;S.fin=0;S.g=null;S.st=null;calar();commit()};$('back').onclick=outro;
const encerra=()=>{closePriv();calar();aba(0);if(S.mode!=='um'){send({k:'fim'});store.set('sala',null)}const n=net;net=null;setTimeout(()=>n?.cl.forEach(x=>x.end(true)),1000);S=null;MUSICA.para();document.body.dataset.g='';home()};
$('quit').onclick=()=>S.mode==='um'?encerra():$('d-sair').showModal();$('sai-fim').onclick=()=>{$('d-sair').close();encerra()};$('sai-fica').onclick=()=>{$('d-sair').close();if(S.g)outro()};
// o botão Voltar do navegador ou do celular nunca derruba a sala: no anfitrião ele volta aos portais, no celular nada muda
function segura(){if(!history.state?.sala)history.pushState({sala:1},'')}
addEventListener('popstate',()=>{if(!S&&!S0)return $('join').hidden?0:jSai();segura();const d=document.querySelector('dialog[open]');if(d)return d.id==='d-pl'?plSai():d.close();if(S&&isHost()&&!S.pend)S.g?outro():$('quit').click()});
$('m-tv').onclick=()=>openRoom('tv');$('m-on').onclick=()=>openRoom('on');$('m-um').onclick=()=>openRoom('um');$('m-in').onclick=()=>openJoin();$('m-peq').onclick=$('b-peq').onclick=()=>{calar();PEQ.abre()};PEQ.aoSair=()=>{mus=MUSICA.ligada;musL();if(S&&isHost())trilha()};
$('resume').onclick=()=>{const g=store.get('sala');if(g.g&&(g.i||'pt')!==IDIOMA){try{sessionStorage.setItem('estacao-volta','1')}catch{}return location.href=OUTRA}S=g;S.host=1;ME=store.get('me');awake();start()};
function home(){show('home');$('resume').hidden=!(store.get('sala')?.v===1&&(WEB||store.get('sala').mode==='um'));$('noweb').hidden=WEB;for(const i of['m-tv','m-on','m-in'])$(i).disabled=!WEB}
function route(){try{if(sessionStorage.getItem('estacao-volta')&&store.get('sala')?.v===1&&!S&&!S0)return $('resume').onclick()}catch{}const m=location.hash.match(/^#sala-([A-Z2-9]{6})$/i);if(m&&WEB&&!S&&!S0){const c=m[1].toUpperCase(),o=store.get('eu-'+c);o?openPhone(c,o.n,o.c):openJoin(c)}else if(!S&&!S0){const c=store.get('dentro'),o=c&&recente('dentro-t')&&store.get('eu-'+c);WEB&&o?openPhone(c,o.n,o.c):home()}}
$('lingua').onclick=()=>{muda(IDIOMA==='pt'?'en':'pt');location.href=OUTRA};for(const b of document.querySelectorAll('#idioma button'))b.onclick=()=>{const l=b.dataset.idioma;muda(l);$('idioma').remove();if(l!==IDIOMA)location.href=OUTRA};
addEventListener('hashchange',route);route();
}
// a capa e os portais acompanham o mouse ou o dedo
addEventListener('pointermove',e=>{const h=document.getElementById('home'),x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;for(const el of[h,document.getElementById('stage')])if(el){el.style.setProperty('--px',x.toFixed(3));el.style.setProperty('--py',y.toFixed(3))}
 const a=e.target.closest?.('.arch');if(a){const b=a.getBoundingClientRect();a.style.setProperty('--ry',(((e.clientX-b.left)/b.width-.5)*22).toFixed(1)+'deg');a.style.setProperty('--rx',((.5-(e.clientY-b.top)/b.height)*16).toFixed(1)+'deg')}},{passive:true});
// os relógios da estação marcam a hora do aparelho
const horas=()=>{const d=new Date(),s=d.getSeconds(),m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;for(const[c,a]of[['pt-h',h*30],['pt-m',m*6],['pt-s',s*6]])for(const e of document.getElementsByClassName(c))e.setAttribute('transform',`rotate(${a.toFixed(1)})`)};horas();setInterval(horas,1000);
// voltou de uma atualização pedida na parte das crianças: abre de novo no mesmo lugar
try{const o=sessionStorage.getItem('estacao-peq');if(o){ATZ.semVolta();calar();PEQ.abre();if(o==='historias')PEQ.vaPara(o)}}catch{}
