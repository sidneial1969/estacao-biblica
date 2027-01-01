// unidades de texto do código: pedaços fora das etiquetas html, e rótulos
const fs=require('fs'),ac=require('acorn'),w=require('acorn-walk');
const COD=/^(?:[a-z][\w-]*(?: [a-z][\w-]*)*|[\s\d.,:;()%#+*/<>=\-_|&[\]{}'"!?×·…→^$]*|[A-Z]|[MLHVCQSATZmlhvcqsatz0-9 ,.\-]+|#[0-9a-f]+|[\w./:%?=&#-]+\.(?:webp|js|css|mp3|png)\S*)$/;
const PAL=/^(?:e|ou|de|do|da|em|com|por|para|a|o|as|os|um|uma|no|na|pontos?|casas?|vezes|vez|segundos?|minutos?|jogadores|pessoas|equipes?|grupos?|voltar|escolha|agora|sem|mais|menos|certo|errado|dia|faz|que|se|seu|sua|ele|ela|você|vocês|pontos para|estação|celular|tela|água|pão|fé|maná|sala|salas|lanternas?|perguntas?|paradas?|etapas?|falta|faltam|já|foi|está|estão|rebanho|pastor|lobo|ovelha|votos?|e mais)$/;
exports.PAL=PAL;
exports.lista=(src)=>{const A=ac.parse(src,{ecmaVersion:'latest'}),R=[];
 const seg=(t,i,antes,depois)=>{ // t é código bruto (como está no arquivo)
  // rótulos dentro das etiquetas
  const re=/(aria-label|title|placeholder|alt)="([^"<>]*)/g;let m;const pego=[];while(m=re.exec(t)){const s=i+m.index+m[1].length+2;if(/[A-Za-zÀ-ú]{2}/.test(m[2]))R.push([s,s+m[2].length,m[2],'@'+m[1]]);pego.push(m.index)}
  // texto fora das etiquetas
  let j=0,dentro=antes.tag;const n=t.length;let ini=dentro?-1:0;for(;j<=n;j++){if(j===n){if(ini>=0)push(ini,n);break}const c=t[j];if(ini>=0&&c==='<'&&/[a-z/!]/i.test(t[j+1]||'')){push(ini,j);ini=-1;dentro=true}else if(ini<0&&c==='>'){dentro=false;ini=j+1}}
  antes.tag=dentro;
  function push(a,b){const x=t.slice(a,b);const l=x.replace(/^\s+/,'').length;const s=a+(x.length-l),y=t.slice(s,b).trimEnd();if(y)R.push([i+s,i+s+y.length,y,(a===0&&antes.expr?'…':'')+(b===n&&depois?'→':''),(x.length-l)>0,y.length<b-s])}};
 w.fullAncestor(A,(n,_,anc)=>{const p=anc[anc.length-2];if(n.type==='Literal'&&typeof n.value==='string'){if(p&&p.type==='Property'&&p.key===n&&!/[A-ZÀ-ú ]/.test(n.value))return;const raw=src.slice(n.start+1,n.end-1);seg(raw,n.start+1,{tag:/^[^<]*"[^<]*>/.test(raw)&&!/^[^<>]*</.test(raw)&&/=|"/.test(raw.split('>')[0]),expr:0},0)}
  if(n.type==='TemplateLiteral'){const st={tag:false,expr:0};n.quasis.forEach((q,k)=>{st.expr=k>0;seg(src.slice(q.start,q.end),q.start,st,k<n.quasis.length-1)})}});
 const v=R.filter(r=>/[A-Za-zÀ-ú]/.test(r[2])&&(!COD.test(r[2])||PAL.test(r[2])||r[3][0]==='@'&&!/^\$/.test(r[2]))).sort((a,b)=>a[0]-b[0]);const o=[];for(const r of v)if(!o.length||r[0]!==o[o.length-1][0])o.push(r);return o};
if(require.main===module){const s=fs.readFileSync('../estacao-biblica/'+process.argv[2],'utf8');const u=exports.lista(s),vis=new Set();
 for(const[a,b,t,m]of u){const k=t+'|'+m;if(vis.has(t))continue;vis.add(t);const dep=m.includes('→')?s.slice(b).match(/^\s*\$\{(.{0,34})/)?.[1]||'':'';const an=m.includes('…')?(s.slice(Math.max(0,a-34),a).match(/([^{]*)\}\s*$/)||['',''])[1].slice(-26):'';console.log((an?'{'+an+'} ':'')+t+(dep?' {'+dep.split('}')[0]+'}':'')+(m[0]==='@'?' '+m:''))}}
