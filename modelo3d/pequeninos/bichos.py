from base import *
def pernas(m,casco=None,x=.36,yf=-.12,yt=.72,h=.55,r=.2):
    L=[]
    for sx in(-1,1):
        for y in(yf,yt):
            L.append(cap((sx*x,y,h),(sx*x,y,r*.75),r,r*1.06,m))
            if casco:cil((sx*x,y,.09),r*1.12,.2,casco,bev=.07)
    return L
def ovelha(f=0):
    la=mat('#fffdf8',.9,.1,0,.4);pe=mat('#f6d3b8',.6,.25);ro=mat('#f7a9a8',.6,.3)
    pernas(pe,mat('#7a5546',.5),r=.17,h=.6)
    P=[esf((0,.32,.98),(.74,.9,.66),la)]
    for i in range(70):
        z=1-2*(i+.5)/70;t=i*2.39996;r=(1-z*z)**.5;P.append(esf((r*cos(t)*.72,.32+r*sin(t)*.88,.98+z*.64),.2+.05*random.random(),la,v=16))
    o=funde(P,la,.04,5);pelo(o,.045,6000,16,frisa=.012,luz=.07)
    H=Elip((0,-.42,1.8),(.72,.66,.7));esf(H.c,H.r,pe,v=64)
    T=[esf((0,-.12,2.02),(.74,.58,.6),la)]
    for i in range(26):
        a=i/26*2*pi;T.append(esf((cos(a)*.62,-.16-.1*abs(sin(a)),2.02+sin(a)*.5+.1),.21,la,v=16))
    for a in(-.34,0,.34):T.append(esf((a,-.66+abs(a)*.3,2.38),.23,la,v=16))
    # tira a lã da frente do rosto
    o=funde(T,la,.04,5);pelo(o,.045,3000,16,frisa=.012,luz=.07)
    for s in(-1,1):
        esf((s*.95,-.3,1.86),(.33,.12,.17),pe,(0,s*rad(24),0));esf((s*.97,-.4,1.85),(.23,.05,.1),ro,(0,s*rad(24),0))
    rosto(H,f,eaz=27,eel=-2,er=.16,bel=-33,caz=50,cel=-22,cr=.15);esf(H.p(0,-20,1),(.12,.08,.075),mat('#e98a8a',.3,.3,.6))
def leao(f=0):
    c=mat('#f7b64a',.75,.2,0,.6);ju=mat('#c9641f',.85,.15,0,.7);cl=mat('#fff0d2',.75,.2,0,.5)
    P=pernas(c,r=.23,h=.6)+[esf((0,.35,.92),(.62,.85,.58),c)];o=funde(P,c,.045,10);pelo(o,.035,6000,16)
    for s in(-1,1):esf((s*.36,-.3,.14),(.25,.27,.15),c)
    esf((0,-.42,.86),(.36,.2,.4),cl)
    if not FEM:
        J=[]
        for i in range(18):
            a=i/18*2*pi;J.append(cap((cos(a)*.6,-.14,1.92+sin(a)*.58),(cos(a)*1.08,-.02,1.92+sin(a)*1.02),.3,.2,ju))
        J.append(esf((0,-.05,1.92),(.92,.42,.9),ju));o=funde(J,ju,.045,8);pelo(o,.15,8000,30,cres=.03,luz=.3)
    H=Elip((0,-.45,1.88),(.76,.62,.7));o=esf(H.c,H.r,c,v=64)
    for s in(-1,1):esf((s*.62,-.36,2.5),(.24,.14,.24),c);esf((s*.62,-.47,2.5),(.14,.07,.14),cl)
    F=Elip((0,-.98,1.68),(.34,.24,.24))
    for s in(-1,1):esf((s*.15,-1.0,1.66),(.21,.18,.17),cl)
    esf((0,-1.17,1.8),(.13,.08,.09),mat('#6b2f22',.25,.1,.8));rosto(H,f,eaz=26,eel=10,er=.16,F=Elip((0,-1.0,1.7),(.3,.2,.2)),bel=-34,caz=52,cel=-12)
    q=curva([(.2,1.1,.9),(.8,1.4,1.0),(1.15,1.2,1.5)],.07,c);e=esf((1.18,1.18,1.62),(.18,.18,.24),ju);pelo(e,.12,700,10)

def elefante(f=0):
    c=mat('#9db7d9',.7,.2,0,.5);r=mat('#f9b9c6',.7,.3);u=mat('#fff4e2',.4)
    P=pernas(c,r=.27,x=.4,h=.6)+[esf((0,.35,1.0),(.78,.92,.72),c)];funde(P,c,.045,10)
    for s in(-1,1):
        for y in(-.12,.72):
            for k in(-1,0,1):esf((s*.4+k*.12,y-.25+abs(k)*.04,.09),(.06,.05,.07),u)
    H=Elip((0,-.4,1.95),(.76,.68,.72))
    tr=curva([(0,-.95,1.75),(0,-1.35,1.45),(0,-1.5,1.05),(0.04,-1.72,.85),(.06,-1.95,1.02)],.27,c,r2=.14);funde([esf(H.c,H.r,c,v=64),tr],c,.04,10)
    esf((.06,-2.02,1.09),(.09,.05,.09),r,(rad(-40),0,0))
    for s in(-1,1):esf((s*.98,-.16,1.98),(.56,.12,.64),c,(0,s*rad(8),s*rad(14)));esf((s*1.0,-.26,1.96),(.42,.08,.5),r,(0,s*rad(8),s*rad(14)))
    rosto(H,f,eaz=33,eel=10,er=.15,boca=False,caz=48,cel=-12,cr=.15)
    for k in(-.14,0,.14):cap((k*.5,-.35,2.6),(k,-.42,2.82),.05,.03,mat('#7f9cc4'))
def girafa(f=0):
    c=mat('#ffd15c',.65,.2,0,.4);p=mat('#b8692c',.7,.1);k=mat('#7a4a2a',.5);cl=mat('#fff0d2',.7,.2)
    pernas(c,k,r=.17,x=.32,h=.85);co=Elip((0,.4,1.15),(.56,.78,.5));P=[esf(co.c,co.r,c),cap((0,-.05,1.3),(0,-.28,2.65),.3,.24,c)];funde(P,c,.04,8)
    H=Elip((0,-.42,2.95),(.56,.56,.52));esf(H.c,H.r,c,v=64);F=Elip((0,-.88,2.76),(.36,.3,.26));esf(F.c,F.r,cl)
    for s in(-1,1):
        cap((s*.2,-.32,3.35),(s*.24,-.3,3.68),.05,.05,k);esf((s*.24,-.3,3.74),.1,k)
        esf((s*.68,-.3,3.12),(.26,.09,.14),c,(0,s*rad(-20),0));esf((s*.7,-.37,3.12),(.17,.05,.08),mat('#f7b0a0'),(0,s*rad(-20),0));esf((s*.12,-1.15,2.84),(.035,.03,.045),k)
    for az,el,r in((40,20,.17),(75,-5,.2),(110,25,.17),(-50,10,.18),(-85,-10,.18),(60,-35,.13),(-25,-30,.13)):esf(co.p(az,el,.985),(r,r*.85,.03),p,co.rot(az,el))
    for z,a,r in((1.75,25,.13),(1.95,-35,.12),(2.2,20,.11),(2.4,-25,.1),(1.6,-15,.1)):
        y=-.05-(z-1.3)*.17;R=.3-(z-1.3)*.045;esf((sin(rad(a))*R,y-cos(rad(a))*R*.98,z),(r,r,.03),p,Vector((sin(rad(a)),-cos(rad(a)),0)).to_track_quat('Z','Y').to_euler())
    rosto(H,f,eaz=30,eel=6,er=.135,F=F,bel=-20,caz=58,cel=-14,cr=.12)
def vaca(f=0):
    c=mat('#fffaf2',.65,.2,0,.5);p=mat('#4a3a3a',.65,.05,0,.4);r=mat('#f9b7b4',.55,.3);k=mat('#6b4a3a',.5);ch=mat('#f0dcb4',.4)
    pernas(c,k,r=.21,x=.38,h=.6);co=Elip((0,.38,1.0),(.76,.95,.68));funde([esf(co.c,co.r,c)],c,.04,3)
    for az,el,rr in((62,10,.34),(115,20,.3),(-55,-5,.32),(-100,25,.33),(170,10,.3)):esf(co.p(az,el,.965),(rr,rr*.8,.09),p,co.rot(az,el))
    H=Elip((0,-.45,1.9),(.72,.64,.7));esf(H.c,H.r,c,v=64);esf(H.p(-30,12,.9),(.33,.4,.14),p,H.rot(-30,12))
    F=Elip((0,-.98,1.62),(.5,.3,.32));esf(F.c,F.r,r)
    for s in(-1,1):
        esf((s*.18,-1.25,1.72),(.06,.04,.08),mat('#c97a78'));esf((s*.86,-.36,2.08),(.32,.11,.18),p if s<0 else c,(0,s*rad(12),0));esf((s*.88,-.45,2.07),(.2,.05,.1),r,(0,s*rad(12),0));curva([(s*.36,-.35,2.45),(s*.5,-.36,2.66),(s*.44,-.4,2.84)],.1,ch,r2=.045)
    rosto(H,f,eaz=27,eel=13,er=.15,F=F,bel=-24,caz=58,cel=-4,cr=.13,branco=True)
    if f:tubo([H.p(-27+d,13-4*(1-(d/11)**2),1.09)for d in(-11,-7,-3,0,3,7,11)],.034,mat('#f3e4dc',.4,0,0,0))
def cachorro(f=0):
    c=mat('#e2a668',.7,.2,0,.5);e=mat('#8d5630',.75,.1,0,.5);cl=mat('#fff3df',.7,.2,0,.5)
    P=pernas(c,r=.2,x=.34,h=.55)+[esf((0,.35,.88),(.58,.8,.52),c)];o=funde(P,c,.04,10);pelo(o,.03,6000,14)
    for s in(-1,1):esf((s*.34,-.24,.13),(.23,.27,.15),cl)
    esf((0,-.4,.88),(.34,.2,.36),cl);curva([(0,1.05,1.05),(.12,1.35,1.4),(.35,1.35,1.75)],.11,c,r2=.07)
    H=Elip((0,-.42,1.8),(.76,.64,.7));o=esf(H.c,H.r,c,v=64);esf(H.p(28,13,.93),(.3,.34,.09),e,H.rot(28,13))
    for s in(-1,1):o=funde([cap((s*.62,-.3,2.25),(s*.92,-.36,1.55),.17,.25,e)],e,.04,6);pelo(o,.03,1600,14)
    F=Elip((0,-.98,1.6),(.36,.26,.25));esf(F.c,F.r,cl);esf((0,-1.22,1.73),(.14,.09,.1),mat('#2a1a18',.15,0,1,0))
    esf((0,-1.17,1.38),(.12,.1,.15),mat('#f58a92',.4,.3,.4),(rad(25),0,0));rosto(H,f,eaz=27,eel=12,er=.155,F=F,bel=-20,caz=54,cel=-14,cr=.14)
    t=bpy.ops.mesh.primitive_torus_add(major_radius=.47,minor_radius=.075,location=(0,-.18,1.24),rotation=(rad(18),0,0),major_segments=64);fim(C.object,mat('#e8424f',.4,.1,.6));esf((0,-.66,1.06),.11,mat('#ffd23f',.25,0,1,0,0,.6))
def gato(f=0):
    c=mat('#ffa65a',.7,.2,0,.5);e=mat('#e07a2c',.75,.1,0,.5);cl=mat('#fff6e8',.7,.2,0,.5);r=mat('#ffb3b8',.6,.3)
    P=pernas(c,r=.17,x=.3,h=.5)+[esf((0,.35,.82),(.52,.75,.48),c)];o=funde(P,c,.04,10);pelo(o,.03,6000,14)
    for s in(-1,1):esf((s*.3,-.22,.11),(.19,.23,.13),cl)
    esf((0,-.36,.82),(.3,.18,.32),cl);q=curva([(.1,1.0,.9),(.55,1.3,1.1),(.95,1.1,1.6),(.75,.95,2.0)],.12,c,r2=.09);esf((.75,.95,2.03),(.13,.13,.18),cl)
    H=Elip((0,-.42,1.72),(.8,.64,.68));K=[esf(H.c,H.r,c,v=64)]
    for s in(-1,1):K.append(cap((s*.5,-.38,2.15),(s*.63,-.36,2.55),.24,.05,c))
    o=funde(K,c,.035,8);pelo(o,.022,5000,10)
    for s in(-1,1):cap((s*.51,-.56,2.2),(s*.6,-.48,2.44),.12,.03,r)
    for k in(-1,0,1):
        pts=[H.p(k*13+k*2,t,1.03)for t in(48,58,68)];tubo(pts,[.045,.05,.03],e)
    F=Elip((0,-.98,1.55),(.3,.18,.18))
    for s in(-1,1):esf((s*.12,-1.0,1.53),(.17,.14,.13),cl)
    esf((0,-1.14,1.63),(.075,.05,.055),mat('#f2707c',.3,.3,.6))
    for s in(-1,1):
        for d in(-1,0,1):tubo([(s*.3,-1.02,1.54+d*.05),(s*.82,-1.0,1.56+d*.15)],.012,mat('#fff',.5))
    rosto(H,f,eaz=27,eel=5,er=.165,F=Elip((0,-1.0,1.58),(.26,.15,.15)),bel=-40,caz=55,cel=-15,cr=.13)
def pato(f=0):
    c=mat('#ffd93b',.65,.25,0,.5);l=mat('#ff9433',.4,.25,.5)
    P=[esf((0,.3,.78),(.72,.88,.6),c),cap((0,.95,.95),(0,1.32,1.3),.3,.1,c),cap((0,-.1,1.1),(0,-.25,1.6),.42,.42,c)];o=funde(P,c,.04,10);pelo(o,.04,7000,14)
    for s in(-1,1):o=esf((s*.7,.32,.86),(.16,.52,.36),mat('#ffc61f',.65,.2),(rad(-12),0,s*rad(8)));pelo(o,.03,1200,12);esf((s*.3,-.22,.07),(.24,.36,.075),l);cap((s*.3,.05,.1),(s*.3,.1,.4),.08,.1,l)
    H=Elip((0,-.35,1.85),(.64,.6,.62));o=esf(H.c,H.r,c,v=64);esf((0,-1.02,1.74),(.33,.32,.09),l,(rad(-6),0,0));esf((0,-.96,1.65),(.26,.24,.07),mat('#f07a1e',.4,.2,.4),(rad(8),0,0))
    for a in(-.12,0,.12):cap((a*.3,-.3,2.42),(a,-.22,2.66),.06,.02,c)
    rosto(H,f,eaz=33,eel=14,er=.14,boca=False,caz=52,cel=-10,cr=.13)
def coelho(f=0):
    c=mat('#e9dccd',.7,.2,0,.5);cl=mat('#fffaf4',.7,.2,0,.5);r=mat('#ffb7bf',.6,.3)
    P=[esf((0,.3,.75),(.6,.7,.62),c)]+[cap((s*.26,-.18,.6),(s*.26,-.26,.14),.17,.17,c)for s in(-1,1)];o=funde(P,c,.04,10);pelo(o,.04,6000,16)
    for s in(-1,1):esf((s*.46,.05,.14),(.22,.42,.15),cl)
    e=esf((0,1.0,.75),.24,cl);pelo(e,.06,900,14);esf((0,-.32,.78),(.32,.16,.36),cl)
    H=Elip((0,-.3,1.62),(.68,.6,.62));K=[esf(H.c,H.r,c,v=64)]
    for s in(-1,1):K.append(cap((s*.26,-.2,2.05),(s*(.36 if s<0 else .5),-.14,3.0 if s<0 else 2.88),.15,.17,c))
    o=funde(K,c,.035,8);pelo(o,.03,6000,14)
    for s in(-1,1):cap((s*.28,-.36,2.2),(s*(.36 if s<0 else .5),-.31,2.9 if s<0 else 2.78),.07,.09,r)
    for s in(-1,1):esf((s*.12,-.87,1.45),(.17,.13,.13),cl)
    esf((0,-1.0,1.55),(.07,.05,.05),mat('#f2707c',.3,.3,.6));caixa((0,-.97,1.32),(.13,.05,.13),mat('#fff',.3,.1,.5),.03)
    rosto(H,f,eaz=28,eel=8,er=.15,boca=False,caz=54,cel=-14,cr=.13)
def passarinho(f=0,cor='#5cb6ff',cb='#fff3df',pomba=0,voo=None):
    c=mat(cor,.65,.25,0,.5);b=mat(cb,.65,.2,0,.4);l=mat('#ffab2e',.4,.2,.5)
    P=[esf((0,.1,1.0),(.68,.76,.7),c),cap((0,.7,.95),(0,1.35,1.12),.22,.12,c)];o=funde(P,c,.04,8);pelo(o,.03,6000,14)
    esf((0,-.32,.86),(.46,.36,.46),b)
    if voo is not None:
        # asas abertas, em leque, girando no ombro; pés recolhidos
        for s in(-1,1):
            q=lambda r,d:(s*(.5+r*cos(rad(voo))),.12+d,1.22+r*sin(rad(voo)))
            o=funde([cap(q(0,0),q(.62,.02),.2,.24,c)]+[cap(q(.5,.0),(q(L,.05)[0],q(L,.05)[1],q(L,.05)[2]-dz),.2,.12,c)for L,dz in((1.2,.0),(1.05,.24),(.8,.42))],c,.035,6);pelo(o,.03,2200,12);esf((s*.2,-.3,.36),(.12,.1,.07),l)
    else:
      for s in(-1,1):o=esf((s*.78,.15,1.12),(.13,.42,.5),c,(rad(20),s*rad(-34 if pomba else -20),0));pelo(o,.03,1000,12);cap((s*.2,0,.36),(s*.2,-.05,.1),.045,.045,l);esf((s*.2,-.14,.06),(.12,.18,.05),l)
    H=Elip((0,-.15,1.62),(.58,.54,.54));esf(H.c,H.r,c,v=64);cap((0,-.66,1.56),(0,-.94,1.52),.13,.02,l)
    if not pomba:
        for a in(-.1,0,.1):cap((a*.3,-.1,2.12),(a,0,2.36),.06,.025,c)
    else:
        v=mat('#5da13a',.5,.2);curva([(-.5,-.95,1.6),(0,-.98,1.5),(.62,-.9,1.62)],.025,mat('#7a5a34'))
        for x,z,a in((-.42,1.7,40),(-.3,1.46,-40),(.3,1.66,-35),(.44,1.46,35),(.62,1.72,-60)):esf((x,-.95,z),(.15,.03,.065),v,(0,rad(a),0))
    rosto(H,f,eaz=32,eel=10,er=.13,boca=False,caz=54,cel=-14,cr=.12)
for _k,_a in((1,48),(2,8),(3,-34)):
    globals()[f'voa{_k}']=lambda f=0,a=_a:passarinho(f,voo=a)
    globals()[f'pvoa{_k}']=lambda f=0,a=_a:passarinho(f,'#ffffff','#ffffff',1,a)
def pomba(f=0):passarinho(f,'#ffffff','#ffffff',1)
def peixe(f=0,cor='#ff8a3c',cf='#ffd04a'):
    c=mat(cor,.35,.25,.6,.2);k=mat(cf,.35,.25,.6,.2);b=mat('#fff',.35,.2,.6)
    # de lado, olhando para a esquerda
    H=Elip((0,0,1.35),(1.0,.62,.8));esf(H.c,H.r,c,v=64)
    for x in(.05,.5):
        r=(1-(x/1.0)**2)**.5;bpy.ops.mesh.primitive_torus_add(major_radius=1,minor_radius=.085,location=(x,0,1.35),rotation=(0,pi/2,0),major_segments=64);o=C.object;o.scale=(.8*r*.97,.62*r*.95,1);fim(o,b)
    funde([cap((.85,0,1.35),(1.55,0,1.9),.2,.22,k),cap((.85,0,1.35),(1.55,0,.8),.2,.22,k)],k,.04,8)
    funde([cap((-.1,0,2.05),(.5,0,2.4),.18,.12,k),cap((.1,0,2.0),(.6,0,2.2),.15,.1,k)],k,.04,8);esf((.12,-.66,1.1),(.28,.08,.2),k,(0,rad(30),0))
    p=Vector((-.52,-.5,1.58));OLHOS.append((p,.2))
    if f:tubo([p+Vector((d,-.03+abs(d)*.1,-.06*(1-(d/.16)**2)))for d in(-.16,-.1,-.04,.04,.1,.16)],.03,mat(ESC,.3))
    else:esf(p,(.2,.12,.22),mat('#fff',.15,0,1));esf(p+Vector((-.03,-.08,0)),(.13,.07,.15),mat(ESC,.08,0,1));esf(p+Vector((-.08,-.14,.07)),.045,mat('#fff',.2,0,0,0,1.2))
    curva([(-.92,-.22,1.18),(-.78,-.38,1.08),(-.6,-.46,1.12)],.03,mat('#8a3a18'));esf((-.36,-.57,1.24),(.12,.04,.09),mat('#ff8d8d',.6,.2))
def peixe2(f=0):peixe(f,'#3fa9f5','#8be0d2')
def borboleta(f=0):
    a=mat('#ff8fc7',.5,.3,.3);b=mat('#ffd34d',.5,.3,.3);k=mat('#5b3a6b',.5,.1)
    for s in(-1,1):
        esf((s*.72,.05,1.75),(.62,.07,.58),a,(0,s*rad(-25),s*rad(12)));esf((s*.55,.05,.95),(.44,.07,.42),a,(0,s*rad(20),s*rad(12)));esf((s*.76,-.04,1.78),(.32,.05,.3),b,(0,0,s*rad(12)));esf((s*.56,-.04,.94),(.2,.05,.2),b,(0,0,s*rad(12)));curva([(s*.08,-.1,2.2),(s*.2,-.12,2.5),(s*.38,-.14,2.6)],.03,k);esf((s*.38,-.14,2.6),.07,k)
    cap((0,0,.75),(0,0,1.7),.12,.17,k);H=Elip((0,-.08,1.98),(.33,.3,.31));esf(H.c,H.r,mat('#ffe3c4',.6,.3),v=48);rosto(H,f,eaz=30,eel=4,er=.075,bel=-28,caz=54,cel=-14,cr=.07)
# ---------- gente
def pessoa(f=0,pele='#e9b48c',cab='#5a3a24',roupa='#4f8fd0',barba=None,veu=None,faixa=None,manto=None,listas=False,bracos='baixo',x=0,cabelo=True,longo=False):
    pl=mat(pele,.6,.3);cb=mat(cab,.75,.05,0,.3);ro=mat(roupa,.8,.05,0,.6,0,0,.25,30);mk=mat('#8a5a34',.6)
    for s in(-1,1):esf((x+s*.24,-.2,.09),(.17,.28,.1),mk);cap((x+s*.22,-.02,.1),(x+s*.2,0,.4),.12,.13,pl)
    T=[(.0,.62,.3),(0,.6,.55),(0,.5,.9),(0,.42,1.25),(0,.34,1.5)]
    o=[cil((x,0,.88),.62,1.25,ro,r2=.36,bev=.1)]
    if bracos=='cima':A=[((s*.34,0,1.4),(s*.78,-.2,1.12),(s*.84,-.34,1.32))for s in(-1,1)]
    elif bracos=='aberto':A=[((s*.3,0,1.38),(s*.72,-.08,1.2),(s*1.05,-.14,1.12))for s in(-1,1)]
    else:A=[((s*.32,0,1.36),(s*.62,-.1,1.05),(s*.68,-.26,.8))for s in(-1,1)]
    for a,b,c in A:
        q=lambda p:(p[0]+x,p[1],p[2]);o.append(cap(q(a),q(b),.17,.2,ro));o.append(cap(q(b),q(c),.2,.22,ro))
    tun=funde(o,ro,.035,6)
    for a,b,c in A:
        d=(Vector(c)-Vector(b)).normalized();p=Vector(c)+d*.24;esf((p.x+x,p.y,p.z),.14,pl)
    if faixa:bpy.ops.mesh.primitive_torus_add(major_radius=.47,minor_radius=.075,location=(x,0,1.02),major_segments=64);o=C.object;o.scale=(1,.98,1);fim(o,mat(faixa,.6,.1))
    H=Elip((x,-.08,2.12),(.66,.6,.62));esf(H.c,H.r,pl,v=64)
    for s in(-1,1):esf((x+s*.65,-.05,2.06),(.1,.12,.14),pl)
    if cabelo:
        K=[esf((x,.06,2.24),(.71,.62,.6),cb)]
        for a in range(-60,61,20):K.append(esf(H.p(a,52-abs(a)*.12,1.0),(.2,.17,.15),cb,H.rot(a,52)))
        if longo:K+=[cap((x+s*.55,.12,2.2),(x+s*.56,.05,1.4),.2,.16,cb)for s in(-1,1)]+[esf((x,.3,1.75),(.6,.3,.6),cb)]
        funde(K,cb,.035,6)
    if veu:
        v=mat(veu,.8,.1,0,.6);K=[esf((x,.1,2.27),(.76,.66,.62),v),esf((x,.35,1.75),(.66,.3,.6),v)];funde(K,v,.035,6);bpy.ops.mesh.primitive_torus_add(major_radius=.71,minor_radius=.055,location=(x,.02,2.42),rotation=(rad(10),0,0),major_segments=64);o=C.object;o.scale=(1,.9,1);fim(o,mat(faixa or '#8a5a34',.6))
    if barba:
        b=mat(barba,.85,.1,0,.4);K=[]
        for a in range(-72,73,12):K.append(esf(H.p(a,-50+abs(a)*.5,.98),(.19,.17,.15),b,H.rot(a,-50)))
        K.append(esf((x,-.46,1.48),(.32,.2,.26),b));funde(K,b,.03,6)
    esf(H.p(0,-6,1.02),(.085,.08,.075),pl);rosto(H,f,eaz=24,eel=4,er=.115,bel=-20 if barba else -27,caz=46,cel=-14,cr=.12)
    for s in(-1,1):tubo([H.p(s*24+d,21-(d/9)**2*2.5,1.012)for d in(-9,-4,0,4,9)],.026,mat(cab if not barba else barba,.8,0,0,0))
    return tun
def pastor_so(f=0):pastor(f,1)  # o pastor antes de pegar a ovelhinha
def pastor(f=0,so=0):
    pessoa(f,'#dba078','#4a2f1e','#c9803f','#5b3b26','#fff2d8','#2f8f83',bracos='cima')
    if so:return
    # a ovelhinha nos ombros
    la=mat('#fffdf8',.9,.1,0,.4);pe=mat('#f6d3b8',.6,.25);P=[esf((0,.5,1.95),(1.0,.36,.42),la)]
    for i in range(46):
        z=1-2*(i+.5)/46;t=i*2.39996;r=(1-z*z)**.5;P.append(esf((z*1.0,.5+r*cos(t)*.36,1.95+r*sin(t)*.42),.16,la,v=14))
    o=funde(P,la,.035,5);pelo(o,.035,4000,14,frisa=.01,luz=.07)
    x=1.22;H=Elip((x,-.12,2.2),(.4,.37,.38));esf(H.c,H.r,pe);e=funde([esf((x,.04,2.38),(.42,.34,.3),la)]+[esf((x+a,-.26+abs(a)*.3,2.54),.13,la,v=14)for a in(-.2,0,.2)],la,.03,4);pelo(e,.03,900,14,luz=.07)
    for s in(-1,1):esf((x+s*.5,-.04,2.22),(.18,.07,.1),pe,(0,s*rad(25),0))
    rosto(H,f,eaz=27,eel=-2,er=.09,bel=-32,caz=50,cel=-24,cr=.085);esf(H.p(0,-20,1),(.06,.04,.04),mat('#e98a8a',.3,.3,.6))
    for s in(-1,1):cap((s*.95,.3,1.75),(s*.86,-.3,1.5),.1,.09,pe);esf((s*.855,-.35,1.47),.105,mat('#7a5546',.5))
def noe(f=0):pessoa(f,'#e0aa82','#f2efe8','#7a5bb0','#f7f4ee',None,'#ffd04a',bracos='aberto')
def jose(f=0,so=0):
    t=pessoa(f,'#e0a67c','#3f281a','#ffffff',bracos='aberto')
    if so:
        for o in list(C.scene.objects):
            if o.type in('MESH','CURVE')and o!=t:o.is_holdout=True
def casal(f=0):
    v=mat('#5fb04a',.8,.2,0,.5)
    pessoa(f,'#d99a70','#4a2f1e','#5fb04a',x=-.72);pessoa(f,'#d99a70','#5b3520','#5fb04a',x=.72,longo=True)
    folhas([(-1.3,-.7,.75,.6),(-.55,-.8,.85,.68),(.25,-.85,.82,.66),(.95,-.8,.85,.66),(1.45,-.55,.7,.52),(0,-.6,1.1,.5),(-1.0,-.45,1.15,.48),(1.0,-.45,1.15,.48)],'#62b84c',flor='#ffe07a')
# ---------- plantas e objetos
def folhas(bolas,cor,flor=None,n=5,dens=1):
    m=mat(cor,.75,.25,0,.5);P=[]
    for x,y,z,r in bolas:
        P.append(esf((x,y,z),r*.86,m,v=24))
        for i in range(34):
            u=1-2*(i+.5)/34;t=i*2.39996+x;q=(1-u*u)**.5;P.append(esf((x+q*cos(t)*r*.84,y+q*sin(t)*r*.84,z+u*r*.84),r*.24,m,v=12))
    o=funde(P,m,.04,3);pelo(o,.05,int(9000*dens),10,cres=.05,luz=.12)
    if flor:
        for i,(x,y,z,r)in enumerate(bolas):
            for a,e in((-35,20),(30,40),(10,-10)):
                d=Vector((sin(rad(a+i*17))*cos(rad(e)),-cos(rad(a+i*17))*cos(rad(e)),sin(rad(e))));florzinha(Vector((x,y,z))+d*r*1.06,d,.1,flor)
def florzinha(p,d,r,cor,miolo='#ffb52e'):
    R=Vector(d).to_track_quat('Z','Y');m=mat(cor,.5,.3)
    for i in range(5):
        a=i/5*2*pi;esf(Vector(p)+R@Vector((cos(a)*r*.75,sin(a)*r*.75,0)),(r*.55,r*.55,r*.25),m,R.to_euler(),v=14)
    esf(Vector(p)+R@Vector((0,0,r*.12)),(r*.42,r*.42,r*.3),mat(miolo,.5),R.to_euler(),v=14)
def arvore(f=0,cor='#6cc04e',fr='#f0483e'):
    t=mat('#a5693c',.8,.1,0,.3,0,0,.5,7);P=[cap((0,0,.05),(0,0,1.5),.36,.22,t),cap((0,0,1.1),(-.5,0,1.8),.17,.12,t),cap((0,0,1.1),(.5,.1,1.75),.17,.12,t)]+[cap((0,0,.2),(cos(a)*.5,sin(a)*.4,.03),.2,.1,t)for a in(0.3,1.9,3.3,4.4,5.4)]
    funde(P,t,.04,6);folhas([(0,0,2.5,.9),(-.72,-.05,2.15,.66),(.74,0,2.12,.68),(0,-.45,2.0,.6),(.3,.1,3.0,.6),(-.4,.1,2.95,.55)],cor)
    if fr:
        m=mat(fr,.25,.2,.8,0)
        for x,y,z in((-.75,-.68,2.15),(-.2,-1.02,2.25),(.42,-.92,2.0),(.95,-.62,2.3),(.12,-.86,2.85),(-.62,-.6,2.75),(.62,-.5,2.95)):esf((x,y,z),.15,m);cap((x,y,z+.13),(x+.03,y,z+.22),.015,.012,t)
def palmeira(f=0):
    t=mat('#b07a45',.8,.1,0,.3);g=mat('#58b551',.55,.25,.2,.4);n=9
    for i in range(n):
        u=i/n;cil((.45*u*u,0,.14+u*2.2),.25-.09*u,.32,t,r2=.29-.09*u,bev=.04)
    top=Vector((.45,0,2.4))
    for i in range(10):
        a=i/10*2*pi+.25;d=Vector((cos(a),sin(a)*.9,0));q=Vector((-d.y,d.x,0)).normalized();vs=[];fs=[];K=16;lg=1.35 if i%2 else 1.15
        for k in range(K+1):
            u=k/K;p=top+d*(lg*u)+Vector((0,0,.62*sin(u*2.2)-.95*u*u));w=(.06+.3*sin(min(1,u*.93+.06)*pi)**.7)*(1+.16*(k%2))
            for j in range(5):
                v=(j-2)/2;vs.append(p+q*w*v-Vector((0,0,.55*w*v*v)))
        for k in range(K):
            for j in range(4):z=k*5+j;fs.append((z,z+1,z+6,z+5))
        me=bpy.data.meshes.new('f');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('f',me);C.scene.collection.objects.link(o);fim(o,g if i%2 else mat('#6cc85f',.55,.25,.2,.4));m=o.modifiers.new('s','SOLIDIFY');m.thickness=.05;m=o.modifiers.new('b','SUBSURF');m.render_levels=2;m.levels=2
    for x,y in((-.15,-.2),(.15,-.24),(0,-.3)):esf(top+Vector((x,y,-.12)),.16,mat('#8a5530',.6))
def moita(f=0):folhas([(-.85,0,.6,.62),(0,-.15,.85,.85),(.85,0,.62,.64),(-.4,-.45,.5,.5),(.45,-.45,.5,.5)],'#5db648','#ffffff')
def pedra(f=0):
    m=mat('#b9b4c4',.8,.05,0,.3,0,0,.6,5);g=mat('#79bf55',.8,.2);P=[esf((0,0,.75),(1.25,.8,.8),m),esf((-.7,-.1,.5),(.75,.6,.55),m),esf((.8,-.05,.55),(.7,.6,.6),m),esf((.2,0,1.2),(.7,.55,.45),m)];funde(P,m,.05,8)
    o=funde([esf((.15,-.05,1.55),(.55,.45,.16),g),esf((-.5,-.05,1.28),(.35,.35,.13),g)],g,.035,4);pelo(o,.05,1500,10)
    for x in(-1.2,-.95,1.15,1.35):florzinha((x,-.7,.32),(0,-1,.4),.12,'#ff9cc2');cap((x,-.66,0),(x,-.66,.3),.02,.02,mat('#4c9a3a'))
def tenda(f=0):
    a=mat('#f7e3b8',.85,.15,0,.5,0,0,.2,25);b=mat('#e8705a',.85,.15,0,.5,0,0,.2,25);d=mat('#5a3520',.9,0);pau=mat('#9a6638',.7)
    n=10;R=1.35;Z=2.35
    for i in range(n):
        t0=(i-.5)/n*2*pi-pi/2;t1=(i+.5)/n*2*pi-pi/2
        if i==0:continue
        me=bpy.data.meshes.new('t');K=8;vs=[];fs=[]
        for k in range(K+1):
            u=k/K;r=.1+(R-.1)*(u**1.25)
            for j in range(5):
                t=t0+(t1-t0)*j/4;s=1-.05*sin(j/4*pi);vs.append((cos(t)*r*s,sin(t)*r*s*.85,Z*(1-u)+.03))
        for k in range(K):
            for j in range(4):q=k*5+j;fs.append((q,q+1,q+6,q+5))
        me.from_pydata(vs,[],fs);o=bpy.data.objects.new('t',me);C.scene.collection.objects.link(o);fim(o,a if i%2 else b);s=o.modifiers.new('s','SOLIDIFY');s.thickness=.05
    esf((0,.25,.8),(.7,.3,1.2),d);cap((0,0,2.2),(0,0,2.75),.05,.05,pau);prisma([(0.03,2.75),(.55,2.6),(.03,2.42)],-.03,.03,mat('#ffd04a',.6),.02)
    for s in(-1,1):o=esf((s*.42,-1.02,.55),(.16,.1,.62),a,(rad(-22),s*rad(-22),0))
# sol, lua e estrela sem rosto: são só o sol, a lua e as estrelas que Deus fez
def sol(f=0):
    c=mat('#ffd23a',.45,.3,.3,.2,.45);r=mat('#ff9f2e',.45,.3,.3,.2,.35)
    for i in range(12):
        a=i/12*2*pi;R=1.42 if i%2 else 1.52;cap((cos(a)*1.12,.1,1.35+sin(a)*1.12),(cos(a)*R,.1,1.35+sin(a)*R),.17,.09,r)
    H=Elip((0,0,1.35),(1.0,.5,1.0));esf(H.c,H.r,c,v=64)
def lua(f=0):
    c=mat('#fff0b0',.5,.3,.3,.2,.35);P=[]
    for i in range(33):
        a=rad(60+i*7.5);u=i/32;P.append(esf((cos(a)*.85+.25,0,1.35+sin(a)*.95),(.06+.4*sin(u*pi)**.8,.3*max(.25,sin(u*pi)),.06+.4*sin(u*pi)**.8),c,v=24))
    funde(P,c,.035,10)
def estrela(f=0):
    c=mat('#ffe06a',.4,.3,.4,.2,.5);P=[(cos(pi/2+i*pi/5)*(1.2 if i%2==0 else .62),1.35+sin(pi/2+i*pi/5)*(1.2 if i%2==0 else .62))for i in range(10)];o=prisma(P,-.22,.22,c,.02);funde([o],c,.04,14)
def nuvem(f=0):
    c=mat('#ffffff',.9,.4,0,.6,.12);P=[esf(p,r,c)for p,r in(((0,0,1.35),.75),((-.75,0,1.15),.55),((.78,0,1.15),.58),((-.35,-.1,1.65),.5),((.4,-.05,1.7),.55),((0,-.2,1.0),.55),((-1.2,0,1.0),.34),((1.25,0,1.0),.36))];funde(P,c,.05,8)
def flores(f=0):
    g=mat('#55a83f',.6,.2)
    for x,y,h,cor in((-.95,.1,1.3,'#ff6f91'),(-.4,-.15,1.75,'#ffd23f'),(.2,.05,1.35,'#b07bff'),(.7,-.1,1.85,'#ff8a3c'),(1.15,.1,1.2,'#5cc3ff')):
        curva([(x,y,0),(x+.06,y,h*.5),(x,y,h)],.045,g);florzinha((x,y-.08,h),(0,-1,.25),.34,cor,'#fff0a0'if cor=='#ffd23f'else'#ffcf3a')
        for s in(-1,1):esf((x+s*.17,y,h*.35),(.2,.05,.085),g,(0,s*rad(-35),0))
def balde(cor):
    def _(f=0):
        a=mat('#f3f6fa',.25,0,.9,0,0,.35);t=mat(cor,.6,.1,0,0,.35);cil((0,0,.85),.78,1.5,a,r2=.95,bev=.05);cil((0,0,.8),.8,1.0,t,r2=.915,bev=.02)
        esf((0,0,1.6),(.92,.92,.12),t);bpy.ops.mesh.primitive_torus_add(major_radius=.95,minor_radius=.07,location=(0,0,1.6),major_segments=80);fim(C.object,a)
        K=[esf((-.3,-.88,1.45),(.2,.1,.2),t),cap((-.3,-.93,1.4),(-.3,-.86,.95),.12,.14,t),esf((.12,-.92,1.45),(.16,.09,.16),t),cap((.12,-.95,1.42),(.12,-.9,1.15),.09,.11,t)];funde(K,t,.03,5)
        curva([(-.98,0,1.45),(-.9,-.1,2.2),(0,-.15,2.6),(.9,-.1,2.2),(.98,0,1.45)],.045,mat('#c9d2dc',.2,0,.5,0,0,.8))
    return _
CORES={'azul':'#2563d8','amarelo':'#ffc81f','vermelho':'#d92b2f','marrom':'#8a4f26','verde':'#2f9e44'}
for k,v in CORES.items():globals()['balde_'+k]=balde(v)
def tabuas(m):return m
def casco(y0=-.75,y1=.75,L=2.0,z=0,op=0):
    w=mat('#b9723a',.6,.1,.25,.3,0,0,.25,6);w2=mat('#d18a4a',.6,.1,.25,.3,0,0,.25,6)
    N=5
    for i in range(N):
        u0=i/N;h=.26;zz=z+.13+i*.25;l=L*(.62+.38*((i+1)/N)**.7)
        caixa((0,(y0+y1)/2,zz),(l*2,(y1-y0)*(.72+.28*(i+1)/N),h),w if i%2 else w2,.09)
    for s in(-1,1):
        curva([(s*L*.62,0,z+.1),(s*L*.95,0,z+.75),(s*L*1.12,0,z+1.55)],.15,mat('#8f5226',.6,.1,.3),r2=.12);esf((s*L*1.12,0,z+1.62),.18,mat('#ffce4a',.35,.1,.6))
def arca(f=0,porta=1):
    casco();a=mat('#f2c27a',.65,.15,.2,.3,0,0,.2,7);t=mat('#e2574c',.55,.1,.3);esc=mat('#5a3018',.8);j=mat('#8f5226',.6,.1,.3)
    caixa((0,0,1.72),(2.5,1.1,.95),a,.08)
    for x in(-1.0,-.35,.35,1.0):caixa((x,-.56,1.72),(.05,.03,.9),mat('#d9a35c',.7),.01)
    o=prisma([(-1.62,2.12),(1.62,2.12),(1.05,2.95),(-1.05,2.95)],-.78,.78,t,.08)
    for k in range(3):caixa((0,-.80,2.28+k*.24),(3.0-k*.38,.05,.05),mat('#c4433a',.6),.02)
    for x in(-.72,.72):
        cil((x,-.57,1.76),.3,.08,j,rot=(pi/2,0,0),bev=.03);cil((x,-.6,1.76),.22,.06,esc,rot=(pi/2,0,0),bev=.01)
    if porta:caixa((0,-.76,.75),(.86,.12,1.15),j,.05);caixa((0,-.82,.72),(.68,.05,.98),esc,.04)
def so_casco(f=0):casco()
def bloco(poly,cor,y=(-.3,.3),bev=.2):
    def _(f=0):prisma(poly,*y,mat(cor,.4,.15,.5,.1,0,0,.08,9),bev)
    return _
def circ(r,z,n=72,x=0):return[(x+cos(i/n*2*pi)*r,z+sin(i/n*2*pi)*r)for i in range(n)]
Q={'quadrado':([(-.95,.4),(.95,.4),(.95,2.3),(-.95,2.3)],'#ffcf33'),'triangulo':([(-1.25,.5),(1.25,.5),(0,2.35)],'#ef4444'),'circulo':(circ(.95,1.35),'#35a7ff'),'retangulo':([(-.6,.2),(.6,.2),(.6,2.5),(-.6,2.5)],'#46bd57')}
for k,(p,c)in Q.items():globals()['f_'+k]=bloco(p,c)
def blocos(f=0):  # brinquedo de encaixe, para o quarto
    prisma([(-1.35,0),(1.35,0),(1.35,.5),(-1.35,.5)],-.6,.6,mat('#c98a4c',.6,.1,.3,.2,0,0,.2,6),.1)
    prisma([(-1.25,.5),(-.25,.5),(-.25,1.5),(-1.25,1.5)],-.35,.35,mat('#ffcf33',.4,.15,.5),.1);prisma(circ(.52,1.02,x=.68),-.35,.35,mat('#35a7ff',.4,.15,.5),.1);prisma([(-1.35,1.5),(-.15,1.5),(-.75,2.45)],-.35,.35,mat('#ef4444',.4,.15,.5),.1);prisma([(.35,1.54),(1.02,1.54),(1.02,2.45),(.35,2.45)],-.3,.3,mat('#46bd57',.4,.15,.5),.1)
def mundo(f=0):  # globo com jardim dentro, para o quarto
    b=mat('#8a5bd1',.4,.1,.6);cil((0,0,.22),1.0,.44,b,r2=.86,bev=.1);esf((0,0,.62),(.95,.95,.35),mat('#78c850',.8,.2))
    esf((-.3,-.35,.95),(.34,.34,.14),mat('#46b6ff',.2,.1,.8));cap((.35,0,.9),(.35,0,1.4),.09,.07,mat('#a5693c'));funde([esf((.35,0,1.7),.38,mat('#4faf45')),esf((.1,0,1.55),.25,mat('#4faf45')),esf((.6,0,1.55),.26,mat('#4faf45'))],mat('#4faf45',.7,.2),.04,4)
    esf((-.45,.1,2.0),.23,mat('#ffd23a',.4,.2,.3,.1,.8));funde([esf((-.05,-.3,2.15),.17,mat('#fff')),esf((.15,-.3,2.12),.14,mat('#fff')),esf((-.24,-.3,2.1),.13,mat('#fff'))],mat('#ffffff',.9,.3,0,.5,.2),.03,4)
    for x,y,c in((-.55,-.55,'#ff6f91'),(.1,-.75,'#ffd23f'),(.5,-.6,'#ff8a3c')):florzinha((x,y,.98),(0,-.8,.6),.1,c)
    g=bpy.data.materials.new('v');g.use_nodes=True;nt=g.node_tree;nt.nodes.clear();out=nt.nodes.new('ShaderNodeOutputMaterial');mx=nt.nodes.new('ShaderNodeMixShader');tr=nt.nodes.new('ShaderNodeBsdfTransparent');gl=nt.nodes.new('ShaderNodeBsdfGlossy');gl.inputs['Roughness'].default_value=.04;lw=nt.nodes.new('ShaderNodeLayerWeight');lw.inputs[0].default_value=.22;nt.links.new(lw.outputs[1],mx.inputs[0]);nt.links.new(tr.outputs[0],mx.inputs[1]);nt.links.new(gl.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],out.inputs[0]);esf((0,0,1.5),1.16,g,v=64)
def tunica(f=0):  # no cabide, para o quarto
    L=list(CORES.values());o=[cil((0,0,1.15),.85,1.6,mat('#fff'),r2=.46,bev=.1)]
    for s in(-1,1):o.append(cap((s*.36,0,1.8),(s*1.0,-.05,1.35),.22,.26,mat('#fff')))
    m=bpy.data.materials.new('faixas');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.85;b.inputs['Sheen Weight'].default_value=.5
    g=nt.nodes.new('ShaderNodeNewGeometry');sp=nt.nodes.new('ShaderNodeSeparateXYZ');ab=nt.nodes.new('ShaderNodeMath');ab.operation='ABSOLUTE';r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.interpolation='CONSTANT'
    r.color_ramp.elements[0].color=srgb(L[0]);r.color_ramp.elements[1].position=.17;r.color_ramp.elements[1].color=srgb(L[1])
    for p,c in((.27,L[2]),(.46,L[3]),(.64,L[4])):e=r.color_ramp.elements.new(p);e.color=srgb(c)
    nt.links.new(g.outputs['Position'],sp.inputs[0]);nt.links.new(sp.outputs[0],ab.inputs[0]);nt.links.new(ab.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs['Base Color']);funde(o,m,.035,6)
    w=mat('#c98a4c',.5,.1,.4);curva([(-.62,0,1.98),(0,0,2.2),(.62,0,1.98)],.07,w);curva([(0,0,2.2),(0,0,2.45),(.18,0,2.6),(0,0,2.75),(-.14,0,2.65)],.035,mat('#c9d2dc',.2,0,.5,0,0,.9))
# bichos e brinquedos das brincadeiras novas (pintar, formas da Bíblia, sombra e pares)
def camelo(f=0):
    c=mat('#dba35f',.75,.2,0,.5);e=mat('#a86a34',.8,.1,0,.5);cl=mat('#f7e0bb',.7,.2);k=mat('#7a4a2a',.5)
    P=pernas(c,k,r=.17,x=.33,h=.85,yf=-.02,yt=.9)+[esf((0,.5,1.15),(.6,.9,.5),c),cap((0,.72,1.4),(0,.72,2.15),.5,.25,c),curva([(0,-.1,1.15),(0,-.5,1.2),(0,-.55,1.75),(0,-.5,2.35)],.28,c,r2=.25)];o=funde(P,c,.04,10);pelo(o,.03,6000,14)
    q=esf((0,.72,2.32),(.26,.26,.2),e);pelo(q,.09,1200,14)
    H=Elip((0,-.62,2.62),(.6,.56,.52));esf(H.c,H.r,c,v=64);F=Elip((0,-1.1,2.42),(.4,.32,.28));esf(F.c,F.r,cl)
    t=funde([esf((0,-.5,3.08),(.24,.22,.15),e),esf((.14,-.48,3.05),.15,e),esf((-.14,-.48,3.05),.15,e)],e,.03,4);pelo(t,.07,900,12)
    for s in(-1,1):esf((s*.6,-.45,2.92),(.2,.09,.15),c,(0,s*rad(-32),0));esf((s*.61,-.53,2.92),(.12,.04,.08),mat('#f7b0a0'),(0,s*rad(-32),0));esf((s*.13,-1.38,2.52),(.04,.03,.05),k)
    rosto(H,f,eaz=29,eel=8,er=.14,F=F,bel=-22,caz=58,cel=-10,cr=.12)
def jumento(f=0):
    c=mat('#a9a3ad',.75,.2,0,.5);e=mat('#5b5360',.8,.1,0,.5);cl=mat('#f6efe6',.7,.2);r=mat('#f7b6b6',.6,.3)
    P=pernas(c,e,r=.19,x=.34,h=.65)+[esf((0,.38,1.0),(.62,.88,.55),c)];o=funde(P,c,.04,10);pelo(o,.03,6000,14)
    esf((0,-.38,.95),(.34,.2,.36),cl);q=curva([(0,1.15,1.15),(.35,1.4,1.15),(.62,1.35,.9)],.07,c);p=esf((.68,1.33,.78),(.12,.12,.2),e);pelo(p,.09,600,10)
    H=Elip((0,-.42,1.88),(.7,.62,.66));K=[esf(H.c,H.r,c,v=64)]
    for s in(-1,1):K.append(cap((s*.34,-.28,2.3),(s*(.62 if s<0 else .72),-.24,3.12 if s<0 else 3.0),.17,.13,c))
    o=funde(K,c,.035,8);pelo(o,.025,5000,10)
    for s in(-1,1):cap((s*.37,-.44,2.42),(s*(.61 if s<0 else .7),-.38,3.02 if s<0 else 2.9),.09,.07,r)
    m=funde([cap((0,-.1+i*.11,2.52-i*i*.012),(0,-.34+i*.12,2.78-i*i*.02),.14,.09,e)for i in range(-1,4)]+[esf((.05,-.72,2.5),(.13,.16,.14),e)],e,.03,4);pelo(m,.09,1500,12)
    F=Elip((0,-.98,1.6),(.44,.32,.3));esf(F.c,F.r,cl)
    for s in(-1,1):esf((s*.15,-1.28,1.7),(.045,.03,.055),mat('#8a7f8c'))
    rosto(H,f,eaz=27,eel=12,er=.15,F=F,bel=-22,caz=56,cel=-8,cr=.13)
def urso(f=0):
    c=mat('#9c6236',.8,.15,0,.5);cl=mat('#f2d6ac',.75,.2,0,.5)
    P=pernas(c,r=.24,x=.36,h=.55)+[esf((0,.32,.9),(.66,.82,.6),c)];o=funde(P,c,.04,10);pelo(o,.05,7000,16)
    for s in(-1,1):esf((s*.37,-.32,.14),(.25,.25,.14),cl)
    q=esf((0,-.36,.88),(.4,.2,.4),cl);H=Elip((0,-.42,1.82),(.8,.66,.7));K=[esf(H.c,H.r,c,v=64)]
    for s in(-1,1):K.append(esf((s*.6,-.3,2.4),(.27,.17,.27),c))
    o=funde(K,c,.035,6);pelo(o,.045,6000,16)
    for s in(-1,1):esf((s*.6,-.47,2.4),(.15,.07,.15),cl)
    F=Elip((0,-1.02,1.62),(.38,.26,.27));esf(F.c,F.r,cl);esf((0,-1.27,1.74),(.14,.08,.1),mat('#2f1c16',.2,0,1,0))
    rosto(H,f,eaz=27,eel=12,er=.15,F=F,bel=-22,caz=54,cel=-10,cr=.14,branco=False)
def _est(R,r,z):return[(cos(pi/2+i*pi/5)*(R if i%2==0 else r),z+sin(pi/2+i*pi/5)*(R if i%2==0 else r))for i in range(10)]
def _cor(k,z,n=80):return[(k*16*sin(t)**3,z+k*(13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)))for t in(i/n*2*pi for i in range(n))]
def f_estrela(f=0):prisma(_est(1.2,.6,1.3),-.3,.3,mat('#a663e8',.4,.15,.5,.1,0,0,.08,9),.13)
def f_coracao(f=0):m=mat('#ff6fa5',.35,.15,.6,.1);funde([prisma(_cor(.068,1.42),-.3,.3,m,0)],m,.035,16)
def tabuas(f=0):  # as duas tábuas dos mandamentos (Êxodo 31:18)
    p=mat('#d9cdb8',.8,.15,0,.3,0,0,.5,9);t=mat('#8f8068',.9)
    for s in(-1,1):
        x=s*.64;prisma([(x-.58,.1),(x+.58,.1),(x+.58,1.9)]+[(x+cos(a/12*pi)*.58,1.9+sin(a/12*pi)*.5)for a in range(1,12)]+[(x-.58,1.9)],-.18,.18,p,.09)
        for k in range(5):caixa((x+(0 if k%2 else -.05),-.2,1.95-k*.36),(.72-(k%3)*.1,.05,.075),t,.03)
def tabua(f=0):  # uma tábua lisa, para a luz escrever os mandamentos
    p=mat('#d9cdb8',.8,.15,0,.3,0,0,.5,9);prisma([(-.95,.05),(.95,.05),(.95,2.0)]+[(cos(a/16*pi)*.95,2.0+sin(a/16*pi)*.62)for a in range(1,16)]+[(-.95,2.0)],-.16,.16,p,.09)
def sinai(f=0):  # o monte Sinai: rocha avermelhada, com cristas
    from mathutils import noise as N
    n=240;V=[];F=[];L=3.1
    for j in range(n+1):
        for i in range(n+1):
            x=(i/n*2-1)*L;y=(j/n*2-1)*2.2;d=math.hypot(x/2.75,y/1.9);h=0
            for cx,cy,a,w in((0,0,3.5,.62),(-1.25,.1,2.0,.5),(1.3,.15,1.75,.52),(.55,-.6,1.3,.42),(-.6,-.7,1.1,.4)):h=max(h,a*max(0,1-math.hypot((x-cx)/1.55,(y-cy)/1.5)/(w*1.75))**1.12)
            h=2.75*(1-math.exp(-(h/2.0)**1.5));g=N.ridged_multi_fractal(Vector((x*1.3,y*1.3,3.1)),.9,2.2,6,1,2);h*=.62+.27*g;h+=.10*N.noise(Vector((x*4,y*4,1)))*min(1,h);V.append((x,y,max(0,h-.10-max(0,d-.90)*2)));
    for j in range(n):
        for i in range(n):a=j*(n+1)+i;F.append((a,a+1,a+n+2,a+n+1))
    F=[q for q in F if max(V[k][2]for k in q)>0]
    d=bpy.data.meshes.new('s');d.from_pydata(V,[],F);d.update();o=bpy.data.objects.new('s',d);C.scene.collection.objects.link(o);fim(o,mat('#b5734a',.9,.05,0,.2,0,0,.8,5))
def peitoral(f=0):  # o peitoral do sacerdote: quadrado, com doze pedras em quatro fileiras (Êxodo 28:15-21)
    o=mat('#ffce4a',.3,.1,.6,0,0,.5);caixa((0,0,1.35),(2.0,.25,2.0),o,.14);caixa((0,-.1,1.35),(1.7,.12,1.7),mat('#2f5fc0',.8,.1,0,.5),.05)
    C12=['#d92b2f','#ffc81f','#2f9e44','#35a7ff','#8a4fd0','#f4f4f4','#ff8a3c','#7a4a2a','#46c8b0','#f58bb5','#3a3a55','#b8e05a']
    for i,c in enumerate(C12):esf((-.52+(i%3)*.52,-.2,1.95-(i//3)*.4),(.18,.1,.145),mat(c,.12,.1,1,0))
    for s in(-1,1):bpy.ops.mesh.primitive_torus_add(major_radius=.14,minor_radius=.04,location=(s*.8,0,2.45),rotation=(pi/2,0,0));fim(C.object,o)
def giz(f=0):  # caixa de giz de cera, para o quarto
    b=mat('#ffd166',.6,.1,.3)
    for i,(x,c,h)in enumerate(((-.82,'#d92b2f',2.15),(-.41,'#2f9e44',2.4),(0,'#8a4f26',2.2),(.41,'#2563d8',2.45),(.82,'#ff6fa5',2.12))):
        m=mat(c,.5,.15,.3);cil((x,0,h/2),.185,h,m,bev=.03);cil((x,0,h+.16),.16,.34,m,r2=.06,bev=.03)
        cil((x,0,h-.25),.192,.07,mat('#fff6e0',.7),bev=.01)
    caixa((0,0,.68),(2.25,.62,1.3),b,.1);caixa((0,-.3,.68),(1.95,.06,.75),mat('#fff8ea',.7),.04);prisma([(x*.55,.68+(z-1.3)*.55)for x,z in _est(.55,.27,1.3)],-.38,-.3,mat('#ff8a3c',.5,.1,.4),.02)
def cubo(f=0):  # cubo de encaixar formas, para o quarto
    w=mat('#46b6e8',.5,.15,.4);caixa((0,0,1.0),(1.9,1.7,1.9),w,.18);e=mat('#1f6f96',.9)
    prisma([(x*.42-.42,1.42+(z-1.3)*.42)for x,z in _est(1.0,.5,1.3)],-.9,-.8,e,.01);prisma([(x*.75+.45,1.05+(z-1.42)*.75)for x,z in _cor(.026,1.95)],-.9,-.8,e,.01);prisma(circ(.27,.55,x=-.42),-.9,-.8,e,.01);prisma([(.18,.3),(.72,.3),(.45,.8)],-.9,-.8,e,.01)
    prisma([(x*.5+.35,2.5+(z-1.3)*.5)for x,z in _est(1.15,.58,1.3)],-.25,.1,mat('#ffcf33',.4,.15,.5),.1);prisma([(x-.6,z+.75)for x,z in _cor(.03,1.55)],-.35,0,mat('#ff6fa5',.4,.15,.5),.1)
# ---------- personagens e objetos das historinhas
def moises(f=0):
    pessoa(f,'#d99e74','#8a7a6a','#c0492f','#d9d2c8',None,'#f0c24a',bracos='cima');w=mat('#8f5a2c',.6,.1,.3,.3,0,0,.3,6);curva([(.98,-.42,.05),(.96,-.42,1.2),(.98,-.42,2.3),(1.1,-.42,2.75),(1.32,-.42,2.72)],.06,w)
def povo(f=0):  # três pessoas do povo de Israel, com trouxas
    pessoa(f,'#d99e74','#4a2f1e','#3f8f7f','#4a2f1e','#f2e2bf','#a8582c',x=-1.45);pessoa(f,'#e3ac84','#3a2418','#c86a8a',None,'#f7efe0','#7a5bb0',x=0,bracos='cima');pessoa(f,'#d08f66','#5b3520','#d9973a',None,None,'#3f5fa0',x=1.45)
def cestinho(f=0):  # o cestinho de juncos, com o bebê
    c=mat('#c99a55',.85,.1,0,.4);e=mat('#a87838',.85,.1)
    for i in range(6):
        z=.14+i*.15;r=.95+.35*(i/5)**.7
        bpy.ops.mesh.primitive_torus_add(major_radius=1,minor_radius=.1,location=(0,0,z),major_segments=72);o=C.object;o.scale=(r*1.2,r*.8,1);fim(o,c if i%2 else e)
    esf((0,0,.25),(1.2,.78,.24),e);esf((0,.05,.72),(1.3,.85,.3),mat('#dff0ff',.9,.2,0,.6));m=mat('#8fc4f0',.9,.2,0,.6);esf((.45,-.05,1.0),(.85,.55,.34),m)
    pl=mat('#e3ac84',.6,.3);H=Elip((-.62,-.2,1.25),(.5,.46,.47));esf(H.c,H.r,pl,v=48);esf((-.62,.0,1.46),(.46,.42,.36),mat('#4a2f1e',.8,.05,0,.3))
    rosto(H,f,eaz=25,eel=-2,er=.085,bel=-32,caz=46,cel=-20,cr=.1)
def juncos(f=0):
    g=mat('#5aa84a',.6,.25);k=mat('#8a5a30',.8)
    for x,y,h,t in((-.95,.1,2.0,-.1),(-.6,-.1,2.6,.05),(-.25,.15,2.2,-.06),(.1,-.1,2.9,.08),(.45,.1,2.3,.12),(.8,-.05,2.6,.05),(1.1,.1,1.9,.16)):
        curva([(x,y,0),(x+t*.5,y,h*.5),(x+t,y,h)],.05,g);cap((x+t,y,h-.1),(x+t*1.1,y,h+.35),.1,.1,k)
        for s in(-1,1):curva([(x,y-.05,0),(x+s*.2,y-.08,h*.45),(x+s*.42,y-.1,h*.62)],.065,g,r2=.015)
def princesa(f=0):pessoa(f,'#c98d60','#1f1714','#fffaf0',None,None,'#ffce4a',bracos='aberto',longo=True);o=bpy.ops.mesh.primitive_torus_add(major_radius=.7,minor_radius=.06,location=(0,-.02,2.5),rotation=(rad(12),0,0),major_segments=64);fim(C.object,mat('#ffce4a',.25,.05,1,0,0,.6))
def davi(f=0):
    pessoa(f,'#e0a67c','#8a4a24','#e0b25a',None,None,'#7a4a2a',bracos='cima');c=mat('#8f5a34',.7);curva([(.9,-.42,1.42),(1.05,-.45,1.0),(1.12,-.45,.75)],.03,c);esf((1.13,-.46,.68),(.14,.1,.1),c);esf((1.13,-.5,.74),(.09,.08,.08),mat('#c9c6d0',.6))
def golias(f=0):  # o gigante: armadura de bronze, rosto bravo de brinquedo
    b=mat('#c98a3a',.3,.05,.7,0,0,.7);r=mat('#a83a30',.8,.1,0,.5);pessoa(f,'#cf9468','#2f1f18',"#8a4a34",'#2f1f18',None,None,bracos='aberto')
    esf((0,-.16,1.15),(.5,.4,.42),b);H=Elip((0,-.03,2.3),(.74,.68,.6));esf(H.c,H.r,b,v=64)
    for k in range(7):esf((0,-.35+k*.17,2.98-abs(k-2.5)*.06),(.1,.14,.3),r)
    bpy.ops.mesh.primitive_torus_add(major_radius=.73,minor_radius=.07,location=(0,-.03,2.2),major_segments=64);o=C.object;o.scale=(1,.92,1);fim(o,mat('#8f5f22',.3,.05,.7,0,0,.7));esf((0,-.62,1.98),(.5,.12,.32),mat('#cf9468',.6,.3))
    for l in(-1,1):esf((l*.24,-.72,2.04),(.1,.06,.12),mat(ESC,.1,0,1,0));cap((l*.38,-.74,2.24),(l*.13,-.78,2.17),.045,.04,mat('#2f1f18',.8));esf((l*.27,-.77,2.08),.03,mat('#ffffff',.2,0,0,0,1.2))
    cil((1.25,-.3,1.0),.55,.12,b,rot=(pi/2,0,0));cil((1.25,-.38,1.0),.2,.12,r,rot=(pi/2,0,0))
def pedrinha(f=0):esf((0,0,1.3),(.9,.7,.66),mat('#c4bfcc',.35,.1,.5,.1,0,0,.12,5),v=64)
def daniel(f=0):pessoa(f,'#dfa57c','#4a2f1e','#4a78c4','#4a2f1e',None,'#ffd04a',bracos='aberto')
def jonas(f=0):pessoa(f,'#dfa57c','#6b4226','#d9a441','#6b4226',None,'#3f6fb0',bracos='aberto')
def sansao(f=0):
    pessoa(f,'#d99e74','#4a2a18','#c4663a','#4a2a18',None,'#ffce4a',bracos='cima',longo=True)
    cb=mat('#4a2a18',.75,.05,0,.3)
    for s in(-1,1):
        for k in range(5):esf((s*(.66+.02*k),-.22,1.75-k*.24),(.13,.12,.15),cb)
        esf((s*.67,-.1,1.27),(.28,.25,.25),mat('#d99e74',.6,.3))
def portao(f=0):  # o portão da cidade de Gaza
    w=mat('#a9713c',.7,.1,.1,.3,0,0,.3,6);w2=mat('#8a5629',.7,.1,.1,.3,0,0,.3,6);b=mat('#6b6470',.4,.05,.3,0,0,.6)
    for s in(-1,1):
        for k in range(4):caixa((s*(.22+k*.36),0,1.35),(.34,.18,2.5),w if (k+(s>0))%2 else w2,.05)
        caixa((s*1.62,0,1.45),(.28,.36,2.9),w2,.07);esf((s*1.62,0,3.0),.2,w2);esf((s*.3,-.2,1.3),(.12,.08,.12),b)
        for z in(.55,2.15):caixa((s*.78,-.12,z),(1.4,.06,.14),b,.03)
def maria(f=0):pessoa(f,'#e3ac84','#4a2f1e','#f7efe6',None,'#4f8fd8','#3f74b8',bracos='cima')
def josep(f=0):pessoa(f,'#d99e74','#5a3a24','#8a6a3f','#5a3a24','#e6d3aa','#7a4a2a',bracos='aberto')
def manjedoura(f=0):
    w=mat('#a9713c',.7,.1,.1,.3,0,0,.3,6);p=mat('#f2cf62',.85,.15,0,.5)
    for s in(-1,1):
        for y in(-1,1):cap((s*.95,y*.38,.05),(s*.6,-y*.3,.95),.09,.09,w)
        caixa((s*1.05,0,.85),(.1,.8,.5),w,.04,(0,s*rad(14),0))
    for s in(-1,1):caixa((0,s*.38,.8),(2.1,.09,.44),w,.04,(s*rad(-20),0,0))
    caixa((0,0,.62),(1.9,.6,.1),w,.03);o=esf((0,0,.98),(1.0,.44,.22),p);pelo(o,.16,2600,8,cres=.06)
    m=mat('#fffdf6',.9,.2,0,.6);esf((.22,-.1,1.25),(.66,.32,.26),m);pl=mat('#eab792',.6,.35);H=Elip((-.52,-.18,1.42),(.37,.34,.35));esf(H.c,H.r,pl,v=48);esf((-.5,-.02,1.5),(.38,.34,.34),m)
    rosto(H,f,eaz=25,eel=-2,er=.062,bel=-32,caz=46,cel=-20,cr=.075)
def anjo(f=0):
    w=mat('#ffffff',.8,.2,0,.5,.12)
    for s in(-1,1):o=funde([esf((s*.95,.35,1.9),(.55,.12,.62),w,(0,s*rad(28),0)),esf((s*1.05,.35,1.35),(.42,.1,.42),w,(0,s*rad(-20),0)),esf((s*.5,.3,1.55),(.4,.12,.4),w)],w,.035,6);pelo(o,.07,2600,12,luz=.2)
    pessoa(f,'#eab792','#c98a3a','#fdfaf0',None,None,'#ffd04a',bracos='cima',longo=True)
def jesus(f=0):pessoa(f,'#dca179','#5b3822','#fdf8ee','#5b3822',None,'#b0443a',bracos='aberto',longo=True)
# três pessoas com sede, cada uma com a sua roupa e um copo de barro (Êxodo 17)
def copo(x=.98,y=-.5,z=1.42):
    b=mat('#c27a45',.6,.1,.2);cil((x,y,z),.13,.34,b,r2=.19,bev=.03);cil((x,y,z+.165),.15,.02,mat('#6fc1ee',.15,.1,.8),bev=0)
def sede1(f=0):pessoa(f,'#d99e74','#4a2f1e','#c8352f','#4a2f1e',None,'#f0c24a',bracos='cima');copo()
def sede2(f=0):pessoa(f,'#e3ac84','#3a2418','#2f6fd0',None,'#f7efe0','#f0c24a',bracos='cima');copo()
def sede3(f=0):pessoa(f,'#dfa57c','#6b3f22','#4fa84a',None,None,'#8a5a34',bracos='cima');copo()
def _rio(k):  # seis pedras do Jordão, cada uma de um jeito (Josué 4)
    def _(f=0):
        from mathutils import noise as N
        c,s,e=[('#a9a49c',(1.0,.72,.62),.5),('#c2a27c',(.92,.7,.7),.62),('#8d8a90',(1.06,.7,.58),.42),('#b08868',(.96,.72,.66),.7),('#cfc6b4',(.9,.7,.64),.5),('#97806b',(1.04,.74,.6),.6)][k]
        o=esf((0,0,0),1,mat(c,.88,.05,0,.2,0,0,.7,6),v=96);q=lambda v,x:math.copysign(abs(v)**x,v)
        for v in o.data.vertices:
            p=v.co;u=Vector((p.x*1.4+k*7,p.y*1.4,p.z*1.4));r=1+.22*N.noise(u)+.07*N.noise(u*3);v.co=Vector((q(p.x,e)*s[0],q(p.y,e)*s[1],q(p.z,e)*s[2]))*r
        o.location=(0,0,s[2]);o.rotation_euler=(0,rad((-3,2,0,4,-2,1)[k]),rad(k*9))
    return _
for _k in range(6):globals()['rio%d'%(_k+1)]=_rio(_k)
def menino(f=0):pessoa(f,'#dfa57c','#3f281a','#46a58a',None,None,'#f0c24a',bracos='cima')
def pao(f=0):
    c=mat('#d9964a',.7,.25,.1,.3,0,0,.15,8);e=mat('#f4d9a8',.8,.2);esf((0,0,1.2),(1.05,.8,.52),c,v=64)
    for k in(-1,0,1):esf((k*.5,-.42,1.5),(.1,.34,.1),e,(rad(-32),0,rad(18)))
def cesto(f=0):  # cesto cheio de pães
    c=mat('#c99a55',.85,.1,0,.4);e=mat('#a87838',.85,.1)
    for i in range(7):
        z=.14+i*.16;r=.72+.28*(i/6);bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=.1,location=(0,0,z),major_segments=64);fim(C.object,c if i%2 else e)
    cil((0,0,.55),.72,1.0,e,r2=.92);p=mat('#d9964a',.7,.25,.1,.3,0,0,.15,8)
    for x,y,z,r in((-.42,-.3,1.25,20),(.4,-.28,1.27,-25),(0,.2,1.35,5),(0,-.4,1.48,-8)):esf((x,y,z),(.48,.36,.26),p,(0,rad(r),0))
def cesto_vazio(f=0,frente=0):  # cesto vazio, visto um pouco de cima
    c=mat('#c99a55',.85,.1,0,.4);e=mat('#a87838',.85,.1);d=mat('#7d5628',.95);L=[]
    for i in range(7):
        z=.14+i*.16;r=.72+.28*(i/6);bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=.1,location=(0,0,z),major_segments=96);L.append(fim(C.object,c if i%2 else e))
    if frente:
        import bmesh
        for o in L:bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.y>.001],context='VERTS');bm.to_mesh(o.data);bm.free()
    else:cil((0,0,.2),.74,.12,d,bev=0)
def cesto_frente(f=0):cesto_vazio(0,1)
def tijolo(f=0):caixa((0,0,1.2),(2.3,1.0,.95),mat('#cf7c4e',.75,.1,.1,.3,0,0,.35,7),.16)
def torre(f=0):  # só o andar de cima, para empilhar
    a=mat('#e0a468',.75,.1,.1,.3,0,0,.3,7);d=mat('#7a4526',.9);b=mat('#c27a45',.75,.1)
    cil((0,0,.62),1.45,1.15,a,r2=1.32,bev=.06);cil((0,0,1.25),1.5,.18,b,bev=.06)
    for k in range(-2,3):
        g=rad(k*32);x=sin(g)*1.38;y=-cos(g)*1.38;esf((x,y,.62),(.17,.1,.3),d,(0,0,g))
def barco(f=0):
    casco(-.6,.6,1.75);w=mat('#8f5226',.6,.1,.3);cap((0,0,1.2),(0,0,3.6),.08,.06,w);cap((-1.05,0,3.25),(1.05,0,3.25),.05,.05,w)
    v=mat('#fff6e2',.9,.2,0,.5);me=bpy.data.meshes.new('v');N=14;vs=[];fs=[]
    for i in range(N+1):
        for j in range(N+1):
            x=(j/N-.5)*2.1;z=3.2-i/N*1.55;vs.append((x,-.08-.38*sin(i/N*pi)*cos(x/2.1*pi),z))
    for i in range(N):
        for j in range(N):q=i*(N+1)+j;fs.append((q,q+1,q+N+2,q+N+1))
    me.from_pydata(vs,[],fs);o=bpy.data.objects.new('v',me);C.scene.collection.objects.link(o);fim(o,v);m=o.modifiers.new('s','SOLIDIFY');m.thickness=.04
def rede(f=0):  # a rede cheia de peixes
    for x,z,r,c in((-.75,.8,12,'#ff8a3c'),(.7,.75,-14,'#4aa3e8'),(0,.62,4,'#ffd23f'),(-.4,1.35,-10,'#5cc3a0'),(.42,1.38,14,'#ff7f9e'),(0,1.95,-4,'#8fb8f0')):
        m=mat(c,.35,.2,.7,0);esf((x,0,z),(.5,.24,.32),m,(0,rad(r),0));esf((x+.52,0,z),(.16,.06,.26),m);esf((x-.27,-.22,z+.07),.07,mat(ESC,.1,0,1,0));esf((x-.29,-.28,z+.1),.022,mat('#fff',.2,0,0,0,1.2))
    n=mat('#e8d9b0',.8)
    for a in range(-5,6):
        for s in(-1,1):
            pts=[]
            for k in range(9):
                u=k/8;z=.1+u*2.6;w=1.35*sin((.16+.8*(1-u))*pi*.62+.15);x=max(-1,min(1,a/5+s*(u-.5)*.5))*w;pts.append((x,-.36*math.sqrt(max(0,1-(x/(w+.01))**2))-.02,z))
            tubo(pts,.018,n,res=2)
    curva([(0,-.1,2.6),(.1,-.1,3.0),(.3,-.1,3.3)],.05,n)
def pote(f=0,cor='#c9784a',liq=None):
    c=mat(cor,.6,.1,.3,.1,0,0,.1,6);P=[esf((0,0,1.0),(.95,.95,.85),c,v=64),cil((0,0,.2),.5,.35,c,r2=.62),cil((0,0,1.95),.5,.5,c,r2=.62)];funde(P,c,.035,8)
    bpy.ops.mesh.primitive_torus_add(major_radius=.64,minor_radius=.1,location=(0,0,2.18),major_segments=64);fim(C.object,c)
    for s in(-1,1):curva([(s*.55,0,2.0),(s*1.05,0,1.95),(s*.95,0,1.35)],.09,c)
    bpy.ops.mesh.primitive_torus_add(major_radius=.955,minor_radius=.04,location=(0,0,1.05),major_segments=64);fim(C.object,mat('#f2d8a8',.6));cil((0,0,2.2),.56,.06,mat(liq or '#3b2418',.05 if liq else .9,.1,1 if liq else 0,0),bev=.01)
def livro(f=0):  # o livro das histórias, para o quarto
    c=mat('#b5382f',.5,.1,.3,.3);p=mat('#fffaf0',.8,.1);o=mat('#ffce4a',.25,.05,.8,0,0,.5)
    caixa((0,.1,1.35),(1.95,.5,2.5),c,.12,(rad(-8),0,0));caixa((.08,.1,1.35),(1.9,.38,2.34),p,.04,(rad(-8),0,0));caixa((0,-.17,1.37),(1.95,.1,2.5),c,.06,(rad(-8),0,0))
    for x,z in((-.8,.28),(.8,.28),(-.8,2.44),(.8,2.44)):esf((x,-.235-(1.37-z)*.14,z),(.16,.05,.16),o)
    q=prisma([(x*.62,1.45+(z-1.3)*.62)for x,z in _est(1.15,.58,1.3)],-.31,-.2,o,.03)
def pote_agua(f=0):pote(f,liq='#5fc0f5')
def pote_suco(f=0):pote(f,liq='#7a2a8a')
def noivos(f=0):
    pessoa(f,'#d99e74','#4a2f1e','#3f5fa0','#4a2f1e',None,'#ffd04a',x=-.75);pessoa(f,'#e3ac84','#3a2418','#fffdf8',None,'#fffdf8','#ffb3cf',x=.75,bracos='cima')
    for a in(-.2,0,.2):florzinha((.75+a,-.58,1.42+abs(a)*-.3),(a,-1,.4),.17,('#ff8fb0','#ffd23f','#ff8a3c')[int(a*5+1)])
def zaqueu(f=0):pessoa(f,'#d99e74','#3a2418','#8a4fb0',"#3a2418",None,'#ffce4a',bracos='cima')
def sicomoro(f=0):  # árvore grande, com um galho livre para Zaqueu
    t=mat('#a5693c',.8,.1,0,.3,0,0,.5,7);P=[cap((0,0,.05),(0,0,1.7),.42,.3,t),cap((0,0,1.3),(-1.35,-.25,2.05),.24,.17,t),cap((0,0,1.5),(.8,.1,2.4),.22,.15,t)]+[cap((0,0,.2),(cos(a)*.6,sin(a)*.5,.03),.24,.1,t)for a in(0.3,1.9,3.3,4.4,5.4)]
    funde(P,t,.04,6);folhas([(.3,.1,3.3,.9),(1.15,0,2.8,.75),(-.6,.3,3.35,.7),(.5,-.2,2.65,.6),(-1.5,.3,3.0,.6),(.1,.1,3.95,.6),(-1.1,.35,3.6,.55)],'#62b84c')
def mana(f=0):
    m=mat('#fffdf4',.7,.35,0,.4,.08)
    for i in range(26):
        a=i*2.4;r=.27*i**.5;esf((cos(a)*r*.85,sin(a)*r*.5,.16+.1*random.random()+max(0,.5-r*.35)),(.2+.06*random.random(),.2,.11),m,(random.random()*.5,0,a),v=18)
def arca_alianca(f=0):  # a arca da aliança, com as varas e os dois querubins (Êxodo 25)
    o=mat('#ffc93a',.25,.05,.8,0,0,.65);o2=mat('#e0a020',.25,.05,.8,0,0,.65);caixa((0,0,1.0),(2.2,1.1,1.0),o,.08);caixa((0,0,1.55),(2.35,1.25,.14),o2,.05)
    for y in(-.6,.6):cap((-2.0,y,.95),(2.0,y,.95),.07,.07,o2)
    for s in(-1,1):esf((s*.72,0,1.9),(.18,.18,.3),o);esf((s*.7,0,2.28),.16,o);esf((s*.38,0,2.25),(.42,.1,.16),o,(0,s*rad(-28),0))
def rocha(f=0):
    m=mat('#c49a6c',.85,.05,0,.3,0,0,.7,4);P=[esf((0,.1,1.1),(1.25,.8,1.15),m),esf((-.85,0,.65),(.75,.6,.7),m),esf((.9,0,.75),(.7,.6,.8),m),esf((.25,.1,1.95),(.75,.55,.6),m)];funde(P,m,.05,7)
def reizinho(f=0):
    pessoa(f,'#d99e74','#2f1f18','#7a3fb0','#2f1f18',None,'#ffce4a',bracos='aberto');o=mat('#ffce4a',.25,.05,1,0,0,.6);cil((0,.02,2.78),.48,.22,o,r2=.52,bev=.03)
    for k in range(8):a=k/8*2*pi;cap((cos(a)*.5,.02+sin(a)*.5,2.85),(cos(a)*.54,.02+sin(a)*.54,3.1),.09,.03,o)
def peixao(f=0):  # o grande peixe de Jonas
    c=mat('#4f8fd6',.5,.25,.4,.3);b=mat('#eaf4ff',.55,.25,.2);H=Elip((0,0,1.5),(1.75,1.1,1.25));esf(H.c,H.r,c,v=72);esf((-.25,-.2,1.05),(1.5,.98,.85),b,v=64)
    for s in(-1,1):esf((2.25,0,1.75+s*.42),(.7,.16,.34),c,(0,s*rad(-42),0))
    esf((1.6,0,1.6),(.6,.5,.45),c);esf((.3,0,2.75),(.55,.12,.36),mat('#3a74b8',.5,.2,.4),(0,rad(25),0));esf((.35,-1.1,1.1),(.5,.1,.26),mat('#3a74b8',.5,.2,.4),(0,rad(28),0))
    for x in(-1.05,-.35):
        p=Vector((x,-.86 if x<-.5 else -1.04,1.85));OLHOS.append((p,.19))
        if f:tubo([(x+d,p.y-.1,1.85-.05*(1-(d/.2)**2))for d in(-.2,-.1,0,.1,.2)],.035,mat(ESC,.3,0,.5,0))
        else:esf(p,(.19,.12,.23),mat(ESC,.08,0,1,0));esf(p+Vector((-.06,-.11,.09)),.055,mat('#fff',.2,0,0,0,1.2))
    for x in(-1.28,-.02):esf((x,-.86 if x<-.5 else -1.06,1.45),(.17,.05,.11),mat('#ff9dab',.7,.3))
    tubo([H.p(-52+i*3.4,-7-7*sin(i/9*pi),1.05)for i in range(10)],.04,mat('#274f80',.4))
# fêmeas: a leoa sem juba, e todas com uma florzinha perto da orelha [azimute, altura, distância, tamanho, cor]
FLOR={'ovelha':(34,46,1.3,.2,'#ff8fb0'),'leao':(30,56,1.06,.19,'#ff8fb0'),'elefante':(34,52,1.06,.19,'#ff8fb0'),'girafa':(38,48,1.07,.15,'#ff8fb0'),'vaca':(24,58,1.06,.17,'#ff8fb0'),'cachorro':(26,56,1.06,.19,'#ff8fb0'),'gato':(16,56,1.1,.18,'#ff8fb0'),'pato':(34,46,1.08,.18,'#ff8fb0')}
def _fem(n):
    def _(f=0):
        a,e,d,r,c=FLOR[n];FEM[:]=[lambda H:florzinha(H.p(a,e,d),H.n(a,e*.45),r,c)]
        try:globals()[n](f)
        finally:FEM.clear()
    return _
for _n in FLOR:globals()[_n+'_f']=_fem(_n)
# enquadramento: alvo z, largura, azimute
CAM={'pastor_so':(1.4,3.9,.3),**{f'rio{k}':(.65,2.7)for k in range(1,7)},'sede1':(1.45,3.1),'sede2':(1.45,3.1),'sede3':(1.45,3.1),'cesto_vazio':(.7,2.6),'cesto_frente':(.7,2.6),'tabua':(1.33,3.0),'sinai':(1.5,5.6),'povo':(1.5,5.0),'cestinho':(1.0,3.5),'juncos':(1.6,3.6),'moises':(1.5,3.3,.2),'princesa':(1.45,3.1),'davi':(1.45,3.1,.1),'golias':(1.6,3.6,.2),'pedrinha':(1.3,2.2),'sansao':(1.45,3.1),'portao':(1.6,4.1),'manjedoura':(.95,2.9),'anjo':(1.5,3.4),'jesus':(1.45,3.1),'pao':(1.25,2.5),'cesto':(.95,2.6),'tijolo':(1.2,2.8),'torre':(.7,3.4),'barco':(1.85,4.9),'rede':(1.6,3.8),'livro':(1.35,3.0),'pote':(1.15,2.7),'pote_agua':(1.15,2.7),'pote_suco':(1.15,2.7),'noivos':(1.45,3.7),'sicomoro':(2.3,5.2),'mana':(.35,3.0),'arca_alianca':(1.25,4.5),'rocha':(1.35,3.9),'reizinho':(1.55,3.3),'peixao':(1.55,5.2,.5),'camelo':(1.72,4.1,.15),'jumento':(1.55,3.8),'urso':(1.35,3.3),'tabuas':(1.25,2.9),'peitoral':(1.45,2.9),'giz':(1.35,3.1),'cubo':(1.5,3.3),**{f'{p}voa{k}':(1.3,4.3)for p in('','p')for k in(1,2,3)},'girafa':(1.95,4.1),'leao':(1.5,3.6),'elefante':(1.45,3.75),'peixe':(1.5,3.3,.35),'peixe2':(1.5,3.3,.35),'arvore':(1.83,4.2),'palmeira':(1.6,3.9,.25),'coelho':(1.58,3.6),'pato':(1.3,3.0),'passarinho':(1.2,2.9),'pomba':(1.2,2.9),'borboleta':(1.6,2.9),'casal':(1.4,4.9),'pastor':(1.4,3.9,.3),'noe':(1.4,3.1),'jose':(1.4,3.1),'tunica_m':(1.4,3.1),'arca':(1.45,5.2),'so_casco':(1.9,5.2),'tenda':(1.35,3.4),'pedra':(.85,3.4),'moita':(.85,3.7),'nuvem':(1.4,3.5),'gato':(1.35,3.1),'cachorro':(1.35,3.2),'sol':(1.35,3.5),'lua':(1.35,2.9),'flores':(1.1,3.2,.1),'mundo':(1.32,3.0),'blocos':(1.2,3.1),'tunica':(1.45,2.9)}
HIST='sede1 sede2 sede3 moises povo cestinho princesa davi golias daniel jonas sansao maria josep manjedoura anjo jesus menino noivos zaqueu reizinho'.split()
RETO=set(HIST)|{'pastor_so',*(f'rio{k}'for k in range(1,7)),'cesto_vazio','cesto_frente','tabua','sinai','juncos','pedrinha','portao','pao','cesto','tijolo','torre','barco','rede','pote_agua','pote_suco','sicomoro','mana','rocha','peixao'}|{'tabuas','peitoral','giz','peixe','peixe2','jose','tunica_m','arca','sol','lua','estrela','nuvem','flores','casal','pastor','noe','borboleta','moita','pedra','tenda','tunica'}
VIVO='ovelha leao elefante girafa vaca cachorro gato pato coelho passarinho pomba peixe peixe2 borboleta pastor noe jose casal'.split()
COISA='arvore palmeira moita pedra tenda sol lua estrela nuvem flores arca blocos mundo tunica'.split()+['balde_'+k for k in CORES]+['f_'+k for k in Q]
def faz(n,t,am,f=0):
    zera()
    if n=='tunica_m':jose(0,1)
    else:globals()[n](f)
    luzes();z,l,cx=(*CAM.get(n.removesuffix('_f'),(1.35,3.3)),0)[:3];p=n.startswith('f_');bd=n.startswith(('balde','pote','cesto_'));camera((cx,0,z),12,az=-38 if n=='camelo' else 0 if n in RETO or p or n=='so_casco' else -14,el=0 if p or n in('jose','tunica_m','so_casco')else 22 if bd else 7 if n!='arca'else 6,esc=l,orto=p or n=='so_casco')
    if f:recorte(t,t)
    render(f'/home/claude/dev/peq/{"g/"if t>400 else""}{n}{"_p"if f else""}.png',t,t,am)
if __name__=='__main__':
    t=int(sys.argv[1]);am=int(sys.argv[2]);f=int(sys.argv[3])
    for n in sys.argv[4:]:
        try:faz(n,t,am,f)
        except Exception as e:
            import traceback;print('FALHOU',n);traceback.print_exc()
