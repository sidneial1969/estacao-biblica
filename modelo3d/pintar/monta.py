# Monta os desenhos do jogo de Pintar com as figuras 3D (feitas antes por ../pequeninos/pinta3d.py).
# Para cada quadro grava em peq/: <nome>-cor.webp (pintado), <nome>-papel.webp (em branco, com contorno) e <nome>-mapa.png (que parte é cada ponto).
#   python3 monta.py [nomes]
import json,sys,os,numpy as np
from PIL import Image,ImageFilter,ImageDraw
from scipy import ndimage as nd
D='/home/claude/dev/peq/';P=D+'p3/';G=D+'g/';O='/home/claude/estacao-biblica/peq/pinta/';os.makedirs(O,exist_ok=True)
W,H=1200,800
# cor do material -> (parte, cor que a criança escolhe); None = detalhe que já vem pintado; '' = faz parte do que está em volta
_={'#1d1210':None,'#ffffff':None,'#5b2a20':None,'#ff8d8d':'','#a8481c':None,'#274f80':None}
pele=('pele','marrom claro')
F={
'ovelha':{'#fffdf8':('lã','branco'),'#f6d3b8':('rosto','bege'),'#f7a9a8':'','#e98a8a':None,'#7a5546':('patas','marrom')},
'arvore':{'#a5693c':('tronco','marrom'),'#6cc04e':('copa','verde'),'#f0483e':('frutas','vermelho')},
'flores':{'#55a83f':('folhas','verde'),'#ff6f91':('f1','rosa'),'#ffd23f':('f2','amarelo'),'#ffcf3a':('f2','amarelo'),'#fff0a0':('f2','amarelo'),'#b07bff':('f3','roxo'),'#ff8a3c':('f4','laranja'),'#5cc3ff':('f5','azul')},
'arca':{'#b9723a':('casco','marrom'),'#d18a4a':('casco','marrom'),'#8f5226':('casco','marrom'),'#ffce4a':('bolas','amarelo'),'#f2c27a':('casa','bege'),'#d9a35c':('casa','bege'),'#5a3018':('porta','marrom'),'#e2574c':('telhado','vermelho'),'#c4433a':('telhado','vermelho')},
'pomba':{'#ffffff':('penas','branco'),'#ffab2e':('bico','laranja'),'#5da13a':('ramo','verde'),'#7a5a34':('ramo','verde')},
'camelo':{'#dba35f':('pelo','marrom claro'),'#a86a34':('corcova','marrom'),'#f7e0bb':('focinho','bege'),'#7a4a2a':('corcova','marrom'),'#f7b0a0':''},
'palmeira':{'#b07a45':('tronco','marrom'),'#8a5530':('tronco','marrom'),'#58b551':('folhas','verde'),'#6cc85f':('folhas','verde')},
'leao':{'#f7b64a':('pelo','amarelo'),'#c9641f':('juba','marrom'),'#fff0d2':('peito','bege'),'#6b2f22':None},
'daniel':{'#dfa57c':pele,'#4a2f1e':('cabelo','marrom'),'#4a78c4':('roupa','azul'),'#8a5a34':('sandálias','marrom'),'#ffd04a':('cinto','amarelo')},
'peixao':{'#4f8fd6':('corpo','azul'),'#3a74b8':('corpo','azul'),'#eaf4ff':('barriga','branco'),'#ff9dab':''},
'maria':{'#e3ac84':pele,'#4a2f1e':('cabelo','marrom'),'#f7efe6':('vestido','branco'),'#8a5a34':('sandálias','marrom'),'#3f74b8':('véu','azul'),'#4f8fd8':('véu','azul')},
'josep':{'#d99e74':pele,'#5a3a24':('cabelo','marrom'),'#8a6a3f':('roupa','marrom'),'#8a5a34':('sandálias','marrom'),'#7a4a2a':('sandálias','marrom'),'#e6d3aa':('lenço','bege')},
'manjedoura':{'#a9713c':('madeira','marrom'),'#f2cf62':('palha','amarelo'),'#fffdf6':('manto','branco'),'#eab792':pele},
'estrela':{'#ffe06a':('estrela','amarelo')},
'barco':{'#b9723a':('casco','marrom'),'#d18a4a':('casco','marrom'),'#8f5226':('casco','marrom'),'#ffce4a':('bolas','amarelo'),'#fff6e2':('vela','branco')},
'jumento':{'#a9a3ad':('pelo','cinza'),'#5b5360':('crina','preto'),'#f6efe6':('focinho','branco'),'#f7b6b6':'','#8a7f8c':None},
'jesus':{'#dca179':pele,'#5b3822':('cabelo','marrom'),'#fdf8ee':('túnica','branco'),'#8a5a34':('sandálias','marrom'),'#b0443a':('cinto','vermelho')},
'davi':{'#e0a67c':pele,'#8a4a24':('cabelo','marrom'),'#e0b25a':('roupa','amarelo'),'#8a5a34':('sandálias','marrom'),'#7a4a2a':('sandálias','marrom'),'#8f5a34':('sandálias','marrom'),'#c9c6d0':None},
'borboleta':{'#f0801e':('asas','laranja'),'#ffd34d':('bolas','amarelo'),'#3b2620':('corpo','marrom'),'#ffe3c4':('rosto','bege')},
'corvo':{'#2c2d38':('penas','preto'),'#2d2e39':('penas','preto'),'#454653':('penas','preto'),'#55504e':('bico','cinza')},
'pao':{'#d9964a':('pão','marrom claro'),'#f4d9a8':('pão','marrom claro')},
'moita':{'#5db648':('moita','verde'),'#ffffff':('moita','verde'),'#ffb52e':('moita','verde')}}
# quadro: fundo + figuras (nome, centro x, base y, altura, virada)
Q={
'ovelha':('campo',[('ovelha',600,775,610)]),
'arca':('mar',[('arca',590,640,545)]),
'pomba':('campo',[('moita',1010,640,230),('pomba',590,770,590)]),
'camelo':('areia',[('palmeira',190,715,560),('palmeira',1070,668,400,1),('camelo',620,780,650)]),
'leao':('cova',[('daniel',300,755,560),('leao',790,785,600)]),
'peixe':('fundo',[('peixao',600,640,520)]),
'davi':('campo',[('ovelha',930,740,330),('davi',470,775,610)]),
'belem':('noite',[('estrela',600,235,210),('maria',265,720,480),('josep',945,720,500),('manjedoura',605,780,350)]),
'barco':('mar',[('barco',600,700,640)]),
'corvo':('areia',[('pao',890,765,190),('corvo',500,765,620)]),
'jumento':('campo',[('palmeira',1085,645,510),('jumento',770,775,590),('jesus',370,775,600)]),
'borboleta':('campo',[('flores',230,790,330),('flores',970,790,330,1),('borboleta',600,640,540)]),
}
def rgba(f):return Image.open(f).convert('RGBA')
def grad(a,b,h=H):
    t=np.linspace(0,1,h)[:,None,None];return np.repeat(np.array(a)*(1-t)+np.array(b)*t,W,1)
class Tela:
    def __init__(s):s.cor=np.zeros((H,W,3));s.id=np.zeros((H,W),int);s.reg=[];s.peca=np.zeros((H,W),int);s.np=0;s.loc={}
    def nova(s,c,k):s.reg.append([c,k]);return len(s.reg)
    def poe(s,im,al,mapa):
        al=al[...,None];s.cor=s.cor*(1-al)+im*al;d=(al[...,0]>.5);s.id[d]=mapa[d];s.peca[d]=0
    def faixa(s,im,nome,cor,y,k=1):  # fundo: imagem inteira de uma cor só
        a=np.asarray(im).astype(float);al=np.zeros((H,W));B=np.zeros((H,W,3));h=min(H-y,a.shape[0]);al[y:y+h]=a[:h,:,3]/255;B[y:y+h]=a[:h,:,:3]
        i=s.nova(nome,cor);s.poe(B,al,np.full((H,W),i))
    def fig(s,n,cx,base,alt,vira=0,ate=0):
        c=rgba(P+n+'.png');q=np.asarray(rgba(P+n+'_id.png')).astype(int);K=json.load(open(P+n+'.json'));M={**_,**F[n]}
        e=np.rint(q[...,:3]/85).astype(int);e=e[...,0]+4*e[...,1]+16*e[...,2];e[q[...,3]<128]=0
        loc=s.loc if n=='flores'else{};m=np.zeros(e.shape,int)
        for i,h in enumerate(K):
            v=M.get(h)
            if h=='#ffffff'and n in('pomba','moita'):v=F[n][h]
            t=e==i+1
            if h not in M and t.any():print('   sem dono:',n,h,t.sum())
            if v is None:m[t]=-2
            else:
                if v=='':v=next(x for x in F[n].values()if x and x[0]in('rosto','pele','penas','corpo','pelo'))
                if v not in loc:loc[v]=s.nova(*v)
                m[t]=loc[v]
        # peças do modelo (só para o contorno de dentro), também alisadas
        z=np.rint(np.asarray(rgba(P+n+'_ob.png')).astype(float)[...,:3]/51).astype(int);z=z[...,0]+6*z[...,1]+36*z[...,2];z[q[...,3]<128]=0;z[m==-2]=0
        if n=='corvo'and'#2d2e39'in K:z[(e==K.index('#2d2e39')+1)]=np.bincount(z[(e==1)&(np.mgrid[0:e.shape[0],0:e.shape[1]][0]>e.shape[0]*.6)]).argmax()
        ix=nd.distance_transform_edt(z==0,return_distances=False,return_indices=True);z=z[tuple(ix)]
        Rz=[v for v in np.unique(z)if(z==v).sum()>400];z=np.array(Rz)[np.stack([nd.gaussian_filter((z==v).astype('float32'),3.2)for v in Rz]).argmax(0)]
        # o brilho dos olhos da pomba é branco como as penas: fica com o olho
        if n=='pomba':
            olho=nd.binary_closing(m==-2,iterations=9);m[olho&(e>0)]=-2
        # alisa o contorno entre as partes (pelos soltos) e espalha para os furinhos
        m0=m.copy();ok=m!=0;ok&=m!=-1;ix=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True);cheio=m[tuple(ix)]
        al=np.asarray(c)[...,3]/255;Rg=[r for r in np.unique(cheio)]
        fx=cheio==-2;votos=np.stack([nd.gaussian_filter((cheio==r).astype(float),2.2 if r!=-2 else 1.0)for r in Rg]);liso=np.array(Rg)[votos.argmax(0)];liso[fx]=-2;cheio=liso
        b=Image.fromarray((al*255).astype('uint8')).point(lambda v:255 if v>40 else 0).getbbox();k=alt/(b[3]-b[1]);tam=(round((b[2]-b[0])*k),alt)
        ci=c.crop(b).resize(tam,Image.LANCZOS);mi=Image.fromarray(cheio.astype('int16').astype('int32'),'I').crop(b).resize(tam,Image.NEAREST)
        if vira:ci=ci.transpose(0);mi=mi.transpose(0)
        zi=Image.fromarray(z.astype('int32'),'I').crop(b).resize(tam,Image.NEAREST);zi=zi.transpose(0)if vira else zi;x,y=round(cx-tam[0]/2),base-alt;T=Image.new('RGBA',(W,H));T.paste(ci,(x,y));U=Image.new('I',(W,H),0);U.paste(mi,(x,y));T=np.array(T).astype(float);T[ate or H:,:,3]=0;U=np.asarray(U)
        # sombra macia no chão
        if n not in('estrela','borboleta','arca','barco','peixao')and not ate:
            Y,X=np.mgrid[0:H,0:W];sb=np.exp(-(((X-cx)/(tam[0]*.40))**2+((Y-base+alt*.02)/(alt*.045+4))**2)**1.5)*.38;s.cor*=(1-sb[...,None])
        s.poe(T[...,:3],T[...,3]/255,U);V=Image.new('I',(W,H),0);V.paste(zi,(x,y));V=np.asarray(V);d=T[...,3]>127;s.peca[d]=V[d]+s.np;s.np+=300
def nuvens(t,L):
    im=Image.new('L',(W*2,H*2));d=ImageDraw.Draw(im)
    for x,y,k in L:
        for a,b,r in((-95,10,42),(-48,-18,58),(14,-32,70),(72,-8,52),(112,14,36)):d.ellipse([2*(x+(a-r)*k),2*(y+(b-r)*k),2*(x+(a+r)*k),2*(y+(b+r)*k)],fill=255)
        d.rectangle([2*(x-95*k),2*(y+5*k),2*(x+112*k),2*(y+50*k)],fill=255);d.rectangle([2*(x-150*k),2*(y+50*k),2*(x+160*k),2*(y+130*k)],fill=0)
    al=np.asarray(im.resize((W,H),Image.LANCZOS))/255;al=nd.gaussian_filter(al,1.2);s=nd.gaussian_filter(al,16);g=np.clip((np.roll(s,14,0)-.25)/.75,0,1);B=np.array([214,228,243])*(1-g[...,None])+np.array([255,255,255])*g[...,None];t.poe(B,al,np.full((H,W),t.nova('nuvens','branco')))
def sol(t,x,y,r):
    Y,X=np.mgrid[0:H,0:W];d=np.hypot(X-x,Y-y);t.cor+=(np.array([255,244,190])-t.cor)*(np.clip(1-d/(r*2.1),0,1)**2*.75)[...,None]
    q=np.clip(np.hypot(X-x+r*.3,Y-y+r*.35)/(r*1.5),0,1)[...,None];t.poe(np.array([255,232,110])*(1-q)+np.array([250,176,40])*q,np.clip(r-d+.5,0,1),np.full((H,W),t.nova('sol','amarelo')))
def ceu(t,a=(112,186,240),b=(214,240,253)):t.cor[:]=grad(a,b);t.id[:]=t.nova('céu','azul claro')
def chao(im,x0,larg):
    k=W/larg;im=im.crop((x0,0,x0+larg,im.height));return im.resize((W,round(im.height*k)),Image.LANCZOS)
def tinge(im,f,g=(0,0,0)):
    a=np.asarray(im).astype(float);a[...,:3]=np.clip(a[...,:3]*np.array(f)+np.array(g),0,255);return Image.fromarray(a.astype('uint8'),'RGBA')
def mar(t,y,cor='azul'):
    L=[rgba(G+f'onda{i}.png')for i in(1,2,3)];B=Image.new('RGBA',(W,H-y))
    for j,i in enumerate((2,1,0,1,0)):
        o=L[i].crop((40+j*137,0,40+j*137+W,300));u=Image.new('RGBA',B.size);u.paste(o,(0,j*92));
        f=np.asarray(u.crop((0,min(u.height-1,j*92+250),W,min(u.height,j*92+251))).resize((W,u.height)));B=Image.alpha_composite(B,u)
    t.faixa(B,'mar',cor,y)
def fundo(t,q,n):
    if q=='campo':
        ceu(t)
        if n!='pomba':sol(t,{'ovelha':1040,'jumento':150}.get(n,1060),120,62)
        nuvens(t,{'ovelha':[(430,120,.8)],'pomba':[(210,170,1),(1000,130,.85)],'davi':[(200,150,1),(760,105,.7)],'jumento':[(600,105,.8)],'borboleta':[(190,150,1)]}[n])
        t.faixa(chao(rgba(G+'campo.png'),{'pomba':150,'borboleta':250,'jumento':330}.get(n,300),1180),'grama','verde',{'borboleta':400}.get(n,360))
    elif q=='areia':ceu(t,(104,184,242),(253,236,206));sol(t,1000 if n=='camelo'else 1050,130,66);nuvens(t,[(380 if n=='camelo'else 200,110,.75)]);t.faixa(tinge(chao(rgba(G+'campo_seco.png'),300,1200),(1.18,1.32,1.28),(18,26,10)),'areia','bege',430)
    elif q=='mar':ceu(t);sol(t,1030,130,66);nuvens(t,[(210,150,1)])
    elif q=='fundo':
        t.cor[:]=grad((126,206,240),(30,104,178));t.id[:]=t.nova('água','azul claro');Y,X=np.mgrid[0:H,0:W]
        for c,l in((250,60),(520,95),(820,70),(1050,50)):t.cor+=(np.exp(-((X-c-Y*.28)/l)**2)*(1-Y/H)*34)[...,None]
        t.faixa(tinge(chao(rgba(G+'campo_seco.png'),300,1200),(1.18,1.32,1.28),(18,26,10)),'areia','bege',455)
        algas(t)
    elif q=='noite':
        t.cor[:]=grad((18,28,84),(70,84,160));t.id[:]=t.nova('céu','azul escuro');r=np.random.default_rng(4);Y,X=np.mgrid[0:H,0:W]
        for _i in range(70):x,y,s=r.integers(0,W),r.integers(0,430),r.uniform(.8,2);t.cor+=(np.exp(-((X-x)**2+(Y-y)**2)/(2*s*s))*200)[...,None]
        t.cor+=(np.exp(-((X-600)**2+(Y-130)**2)/(2*150**2))[...,None]*np.array([120,110,50]))
        t.faixa(tinge(chao(rgba(G+'campo_seco.png'),200,1300),(.95,1.0,1.0),(10,10,16)),'chão','marrom',470)
    elif q=='cova':
        r=np.random.default_rng(7);pts=np.stack([r.uniform(-60,W+60,70),r.uniform(-60,620,70)],1);Y,X=np.mgrid[0:H,0:W];wx=X+nd.zoom(r.normal(0,16,(9,13)),(H/9,W/13),order=3)[:H,:W];wy=Y+nd.zoom(r.normal(0,16,(9,13)),(H/9,W/13),order=3)[:H,:W]
        d=np.stack([np.hypot((wx-a)*.72,wy-b)for a,b in pts]);o=np.sort(d,0);e=np.clip((o[1]-o[0])/26,0,1)**.6;tom=r.uniform(.86,1.1,70)[d.argmin(0)];lz=1.12-.45*np.hypot((X-600)/900,(Y-120)/700)
        nz=nd.gaussian_filter(r.normal(0,1,(H,W)),2)*6;pd=(np.array([160,154,150])*(tom*lz*(.5+.5*e))[...,None]+nz[...,None]);t.cor[:]=np.clip(pd,0,255);t.id[:]=t.nova('pedras','cinza')
        t.faixa(chao(rgba(G+'campo_seco.png'),300,1200),'chão','marrom',430)
def algas(t):
    im=Image.new('L',(W*2,H*2));d=ImageDraw.Draw(im)
    for x0,h in((70,230),(120,310),(170,200),(1040,210),(1095,330),(1150,250)):
        for k in range(h*2):
            f=k/(h*2);x=2*(x0+np.sin(f*9+x0)*13);y=2*770-k;r=22*(1-f)**.55+3;d.ellipse([x-r,y-r,x+r,y+r],fill=255)
    al=np.asarray(im.resize((W,H),Image.LANCZOS))/255;g=nd.gaussian_filter(al,7);l=np.clip(.72+.42*(np.roll(g,-5,1)-np.roll(g,5,1))+.3*g,0,1.2)[...,None];t.poe(np.clip(np.array([70,160,72])*l,0,255),al,np.full((H,W),t.nova('algas','verde')))
def monta(n):
    q,figs=Q[n];t=Tela();fundo(t,q,n)
    for f in figs:t.fig(*f)
    if n=='barco':t.fig('jesus',480,610,370,0,458)
    if q=='mar':mar(t,{'arca':590,'barco':640}[n])
    # detalhes soltos e restos pequenos passam para a parte vizinha
    m=t.id.copy();c=np.bincount(m[m>0],minlength=len(t.reg)+1)
    for i in range(1,len(t.reg)+1):
        if 0<c[i]<900:print('   resto',n,t.reg[i-1],c[i]);m[m==i]=0
    for i in range(1,len(t.reg)+1):  # ilhotas de poucos pontos
        L,k=nd.label(m==i)
        if k>1:a=np.bincount(L.ravel());m[np.isin(L,np.flatnonzero(a<60))]=0
    ok=m!=0;ix=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True);m=m[tuple(ix)]
    usa=[i for i in range(1,len(t.reg)+1)if(m==i).any()];R=[t.reg[i-1]for i in usa];N=np.zeros((H,W),int)
    for j,i in enumerate(usa):N[m==i]=j+1
    fix=m==-2;cor=np.clip(t.cor,0,255)
    # papel: branco, com sombreado leve e contorno escuro bem definido
    lum=cor@np.array([.3,.59,.11]);pap=np.full((H,W),252.)
    par=N*100000+t.peca
    for u in np.unique(par):
        d=par==u;j=u//100000-1;ft=0 if R[j][0]in('céu','água')else .45 if R[j][0]in('grama','areia','chão')else .9;s=5 if R[j][0]in('grama','areia','chão','copa','moita')else 1.1
        pz=nd.gaussian_filter(np.where(d,1.,0),s)+1e-6;l=nd.gaussian_filter(np.where(d,lum,0),s)/pz;v=l[d];md=np.percentile(v,85);pap[d]-=np.clip((1-v/max(md,30))*105*ft,-4,70)
    papel=np.repeat(pap[...,None],3,2)*np.array([1,.99,.97]);
    X=np.where(fix,-1,N);e=np.zeros((H,W),bool)
    for a in(0,1):
        q2=X!=np.roll(X,1,a);q2[(0,)if a==0 else(slice(None),0)]=False;e|=q2&~(fix|np.roll(fix,1,a))
    if n=='corvo':
        for a in(0,1):e|=fix!=np.roll(fix,1,a)
    # contorno entre figuras da mesma cor também conta, pois cada parte tem o seu número
    Z=t.peca;e2=np.zeros((H,W),bool)
    for a in(0,1):
        q2=(Z!=np.roll(Z,1,a))&(N==np.roll(N,1,a));q2[(0,)if a==0 else(slice(None),0)]=False;e2|=q2&~(fix|np.roll(fix,1,a))
    e2&=~nd.binary_dilation(e,iterations=3)
    lin=lambda e,g:nd.gaussian_filter(np.clip(g-nd.distance_transform_edt(~e),0,1),.6)
    tr=np.maximum(lin(e,2.35),lin(e2,1.7)*.7)[...,None]
    tinta=np.array([58,40,32]);papel=papel*(1-tr)+tinta*tr;f=nd.gaussian_filter(fix.astype(float),.7)[...,None];papel=papel*(1-f)+cor*f
    tr2=lin(e,2.0)[...,None]*.5;cor=cor*(1-tr2)+cor*.35*tr2
    Image.fromarray(cor.astype('uint8')).save(O+n+'-cor.webp',quality=84,method=6);Image.fromarray(np.clip(papel,0,255).astype('uint8')).save(O+n+'-papel.webp',quality=84,method=6);Image.fromarray(np.clip(papel,0,255).astype('uint8')).resize((420,280),Image.LANCZOS).save(O+n+'-mini.webp',quality=82,method=6)
    Image.fromarray((np.where(fix,0,N)*8).astype('uint8'),'L').resize((W//2,H//2),Image.NEAREST).save(O+n+'-mapa.png',optimize=True)
    return[[r[1],int((N==j+1).sum())]for j,r in enumerate(R)],R
if __name__=='__main__':
    A=O+'../pintar.js';J=json.loads(open(A).read().split('=',1)[1].rstrip(';\n'))if os.path.exists(A)and'caminho'not in open(A).read()[:80]and'\n'in open(A).read()[:200]and'quadros do Pintar'in open(A).read()else{}
    for n in sys.argv[1:]or Q:
        r,R=monta(n);J[n]=[a for a,_x in r];print(n,len(r),sorted(set(J[n])),[x[0]for x in R])
    open(A,'w').write('// quadros do Pintar: a cor verdadeira de cada parte (gerado por modelo3d/pintar/monta.py)\nself.PEQ_PINTAR='+json.dumps({k:J[k]for k in Q if k in J},ensure_ascii=False,separators=(',',':'))+';\n')
