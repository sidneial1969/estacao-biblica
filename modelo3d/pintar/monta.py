# Monta os desenhos de colorir (peq/pintar.js). Figuras: Fluent Emoji, da Microsoft, licença MIT; cenários da Estação.
import re,json,os
from playwright.sync_api import sync_playwright
A=os.path.dirname(os.path.abspath(__file__));W,H=100,66
def nuvem(x,y,k):return(f'M{x} {y}a{4*k} {4*k} 0 0 1 {1.5*k} {-7.6*k}a{6*k} {6*k} 0 0 1 {11*k} {-1.5*k}a{4.6*k} {4.6*k} 0 0 1 {5*k} {9.1*k}z','#ffffff')
CEU=('M-2 -2H102V68H-2z','#a9dcf7');MORRO=('M-2 50C14 40 30 41 46 47S82 52 102 41V68H-2z','#8fd06a');MORRO2=('M40 68V50C60 34 86 32 102 37V68z','#6bb852')
AREIA=('M-2 51C18 44 38 48 54 51S86 53 102 46V68H-2z','#f2cf8a');DUNA=('M-2 51C10 38 26 37 44 49C28 45 12 47 -2 51z','#e3b565')
MAR=('M-2 42q5.200 -4 10.400 0t10.400 0t10.400 0t10.400 0t10.400 0t10.400 0t10.400 0t10.400 0t10.400 0t10.400 0V68H-2z'.replace('.200','.2').replace('.400','.4'),'#5fb7ec');ONDA=('M-2 56q5.2 -4 10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0V68H-2z','#3f92d6')
BELEM=[('M10 62V38H32V62z','#f0d2a0'),('M8 38V34H34V38z','#d9a96a'),('M30 62V28H56V62z','#f7e2bd'),('M33 28a10 9 0 0 1 20 0z','#e0b070'),('M28 28.5V25.5H58V28.5z','#d9a96a'),('M37.500 62V50a5.5 5.5 0 0 1 11 0V62z'.replace('.500','.5'),'#a5683a'),('M36 41V34H42V41z','#ffd95a'),('M45 41V34H51V41z','#ffd95a'),('M17 51V44H24V51z','#ffd95a')]
PULA={'sailboat':{'#00A6ED'},'dove':{'#9B9B9B'}}
# figura: (arquivo, x, y, tamanho, espelha)
C=[('ovelha',[CEU,nuvem(8,16,.8),('sun',80,3,15,0),MORRO2,MORRO,('deciduous_tree',2,16,32,0),('ewe',36,16,44,0),('tulip',84,46,16,0)]),
('pomba',[CEU,nuvem(4,20,1),nuvem(74,15,.9),MAR,('dove',24,4,50,0),ONDA]),
('leao',[('M-2 -2H102V68H-2z','#c9b39a'),('M-2 68V30C4 4 30 -1 50 -1S96 4 102 30V68H86V34C82 16 66 10 50 10S18 16 14 34V68z','#a08466'),('M-2 56H102V68H-2z','#e3c894'),('lion',24,10,52,0)]),
('peixe',[('M-2 -2H102V68H-2z','#8fd4f5'),('M-2 12q5.2 -4 10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0t10.4 0V68H-2z','#4aa6e4'),('fish',22,8,54,0),('M-2 58C20 52 44 57 60 58S90 60 102 55V68H-2z','#f2cf8a'),('M8 60C2 50 12 46 8 36C16 42 13 50 15 60z','#4fae58'),('M88 60C82 50 92 44 88 34C96 40 94 50 95 60z','#4fae58'),('M14 24a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z','#d9f2ff'),('M10 15.500a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z'.replace('.500','.5'),'#d9f2ff')]),
('camelo',[CEU,('sun',5,4,16,0),DUNA,AREIA,('palm_tree',60,8,40,0),('camel',20,14,46,0)]),
('estrela',[('M-2 -2H102V68H-2z','#31407f'),('star',60,3,27,0),('M12 10a5.5 5.5 0 1 0 9 6a6.5 6.5 0 0 1 -9 -6z','#fff0b0'),MORRO2,MORRO]+BELEM),
('barco',[CEU,nuvem(6,18,1),nuvem(72,16,1),('sun',84,20,13,0),MAR,('sailboat',24,4,52,0),ONDA]),
('corvo',[CEU,nuvem(70,15,.9),('M-2 52C20 46 40 50 56 53S88 53 102 48V68H-2z','#8fd06a'),('bird',18,8,48,0),('bread',66,38,24,0)]),
('borboleta',[CEU,('sun',4,3,15,0),MORRO,('tulip',6,34,28,0),('tulip',70,36,26,0),('butterfly',28,8,46,0)])]
lum=lambda h:.3*int(h[1:3],16)+.59*int(h[3:5],16)+.11*int(h[5:7],16)
TROCA={'corvo':{'bird':{'#F92F60':'#4a4a5e','#F70A8D':'#5d5d75','#CA0B4A':'#33334a'}},'ovelha':{'ewe':{'#CDC4D6':'#fff8ea','#B4ACBC':'#e6d8c2'}},}
def tags(a,cena):
    s=open(f'{A}/{a}.svg').read();o=[]
    for t,at in re.findall(r'<(path|rect|circle|ellipse)\b([^>]*?)/?>',s):
        d=dict(re.findall(r'([\w-]+)="([^"]*)"',at));f=d.pop('fill','');st=d.pop('stroke',None)
        d.pop('fill-rule',None);d.pop('clip-rule',None);ev='evenodd'in at
        if not re.match('#[0-9A-Fa-f]{6}$',f):
            if f=='white':f='#ffffff'
            elif f=='black':f='#1c1c1c'
            elif st:f=None
            else:f='#ffffff'
        if t=='rect':
            x,y,w,h=[float(d.get(k,0))for k in('x','y','width','height')];r=float(d.get('rx',0));p=f'M{x+r} {y}h{w-2*r}a{r} {r} 0 0 1 {r} {r}v{h-2*r}a{r} {r} 0 0 1 {-r} {r}h{-(w-2*r)}a{r} {r} 0 0 1 {-r} {-r}v{-(h-2*r)}a{r} {r} 0 0 1 {r} {-r}z'
        elif t in('circle','ellipse'):
            x,y=float(d.get('cx',0)),float(d.get('cy',0));rx=float(d.get('r',d.get('rx',0)));ry=float(d.get('r',d.get('ry',0)));p=f'M{x-rx} {y}a{rx} {ry} 0 1 0 {2*rx} 0a{rx} {ry} 0 1 0 {-2*rx} 0z'
        else:p=d['d']
        if f is None:o.append((p,None,st,d.get('stroke-width','1'),d.get('transform','')));continue
        if f.upper()in PULA.get(a,()):continue
        f=TROCA.get(cena,{}).get(a,{}).get(f.upper(),f);o.append((p,f,None,ev,d.get('transform','')))
    return o
saida={};prova=''
with sync_playwright()as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);x=b.new_page(viewport={'width':1530,'height':1060})
    x.set_content('<svg id=s viewBox="0 0 100 66" width="1000"></svg>')
    for n,l in C:
        P=[]
        for it in l:
            if len(it)==2:P.append(dict(d=it[0],c=it[1],p=1));continue
            a,X,Y,T,_=it;k=round(T/32,4)
            for p,f,st,ev,tr in tags(a,n):
                t=f'translate({X} {Y})scale({k})'+tr
                if f is None:P.append(dict(d=p,s=st,w=round(float(ev),2),t=t,p=0));continue
                bb=x.evaluate("([d,t])=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);s.append(e);const b=e.getBBox(),L=e.getTotalLength();e.remove();return[b.width,b.height]}",[p,t]);w,h=bb[0]*k,bb[1]*k
                P.append(dict(d=p,c=f,t=t,p=int(lum(f)>62 and max(w,h)>=5 and min(w,h)>=2.3 or n=='corvo'and a=='bird'and max(w,h)>=5),**({'e':1}if ev else{}),k=k))
        saida[n]=P;print(n,len(P),sum(q['p']for q in P))
    def svg(P,cor):
        return'<svg viewBox="0 0 100 66" width="500">'+''.join(f'<path d="{q["d"]}" transform="{q.get("t","")}" '+(f'fill="none" stroke="{q["s"]}" stroke-width="{q["w"]}"/>'if'c'not in q else f'fill="{q["c"]if cor or not q["p"]else"#fff"}" stroke="#3b2a20" stroke-width="{.55/q.get("k",1)}" stroke-linejoin="round" {"fill-rule=evenodd"if q.get("e")else""}/>')for q in P)+'</svg>'
    for cor in(0,1):x.set_content('<body style="margin:0;font-size:0">'+''.join(svg(P,cor)for P in saida.values()));x.screenshot(path=f'/tmp/pint{cor}.png')
open(A+'/../../peq/pintar.js','w').write('// Desenhos de colorir (gerado por modelo3d/pintar/monta.py). Figuras: Fluent Emoji, (c) Microsoft Corporation, licença MIT.\nself.PEQ_PINTAR='+json.dumps(saida,separators=(',',':'))+';\n')
