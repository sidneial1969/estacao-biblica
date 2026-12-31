from bichos import *
def quarto():
    pa=mat('#bfe6ee',.9,0,0,.2,0,0,.08,20);pb=mat('#fff6e6',.8,0,0,.2);ch=mat('#e8b57e',.45,.05,.3,.1,0,0,.1,3);br=mat('#ffffff',.4,.05,.4)
    caixa((0,4.2,4),(16,.3,8.4),pa,.02);caixa((0,4.0,.95),(16,.12,1.9),pb,.02);caixa((0,3.92,1.93),(16,.16,.14),br,.05);caixa((0,3.92,.16),(16,.16,.32),br,.05)
    for i in range(-20,21):caixa((i*.4,3.93,1.0),(.03,.03,1.75),mat('#f0e2c8',.8,0),.005)
    for i in range(-14,15):caixa((i*.62,0,-.1),(.605,9,.2),ch if i%2 else mat('#dfa86e',.45,.05,.3,.1,0,0,.1,3),.02)
    # tapete
    for k,(c,r)in enumerate((('#7fb9dc',3.6),('#f3dfb8',3.4),('#a9d4ea',2.5),('#f3dfb8',2.35))):
        o=cil((0,-.2,.03+k*.018),r,.05,mat(c,.95,.1,0,.7,0,0,.5,40),bev=.02,v=96);o.scale.y=.62
    # janela
    cj=mat('#8fd6ff',.5,0,0,0,1.1);caixa((0,4.03,4.35),(3.3,.05,2.7),cj,.01)
    g=mat('#7dcf5c',.8,.1,0,.3,.25);esf((-.75,3.98,3.3),(1.1,.03,.62),g);esf((.75,3.97,3.25),(1.1,.03,.55),mat('#66bd4b',.8,.1,0,.3,.25));esf((.95,3.98,5.05),(.33,.03,.33),mat('#ffd84a',.5,0,0,0,1.6))
    for p,r in((-.95,.3),(-.65,.38),(-.3,.27)):esf((p,3.96,4.75+(r-.27)*.6),(r,.03,r*.8),mat('#fff',.8,0,0,0,.9))
    for x in(-1.72,0,1.72):caixa((x,3.93,4.35),(.16 if x else .1,.2,2.9),br,.05)
    for z in(2.95,4.35,5.75):caixa((0,3.93,z),(3.6,.2 if z!=4.35 else .16,.16 if z!=4.35 else .1),br,.05)
    caixa((0,3.8,2.86),(3.9,.42,.12),br,.05)
    cu=mat('#ff9fb0',.85,.2,0,.6)
    for s in(-1,1):
        for i in range(7):cap((s*(1.75+i*.17),3.72+.07*(i%2),6.0),(s*(1.95+i*.13),3.72+.07*(i%2),2.5),.13,.12,cu)
    cap((-3.3,3.7,6.08),(3.3,3.7,6.08),.06,.06,mat('#c98a4c',.5));[esf((s*3.35,3.7,6.08),.13,mat('#ffce4a',.35))for s in(-1,1)]
    # prateleiras com brinquedos
    m=mat('#c98a4c',.55,.1,.2,.2,0,0,.1,4)
    for s in(-1,1):
        for z in(3.3,4.75):caixa((s*4.95,3.75,z),(2.5,.6,.12),m,.05)
    cs=['#ef6b5e','#4aa8f0','#ffc93f','#5cbf6a','#fff1d6','#ff9a4a']
    for i in range(6):h=.62+.12*(i%3);caixa((-5.9+i*.2,3.7,3.36+h/2),(.17,.42,h),mat(cs[i],.6,.1,.2),.03)
    for i in range(5):h=.7-.1*(i%2);caixa((4.5+i*.21,3.7,4.81+h/2),(.18,.42,h),mat(cs[-i-1],.6,.1,.2),.03)
    for i,(x,z)in enumerate(((-4.35,3.61),(-3.95,3.61),(-4.15,4.0))):caixa((x,3.7,z),(.38,.38,.38),mat(cs[i+1],.5,.15,.4),.05,(0,0,rad(8*i-6)))
    def urso(x,y,z,k,c):
        a=mat(c,.8,.2,0,.6);b=mat('#ffe9cc',.8,.2,0,.5);P=[esf((x,y,z+.42*k),(.36*k,.32*k,.4*k),a),esf((x,y-.05*k,z+1.02*k),.36*k,a)]+[esf((x+q*.28*k,y,z+1.33*k),.13*k,a)for q in(-1,1)]+[cap((x+q*.3*k,y-.1*k,z+.6*k),(x+q*.46*k,y-.3*k,z+.4*k),.13*k,.13*k,a)for q in(-1,1)]+[cap((x+q*.2*k,y-.2*k,z+.15*k),(x+q*.3*k,y-.5*k,z+.14*k),.15*k,.16*k,a)for q in(-1,1)]
        pelo(funde(P,a,.03*k+.01,5),.035,5000,10);F=Elip((x,y-.05*k,z+1.02*k),(.38*k,.38*k,.38*k));esf(F.p(0,-14,.95),(.17*k,.1*k,.13*k),b);esf(F.p(0,-6,1.16),(.06*k,.05*k,.04*k),mat(ESC,.2,0,1))
        for q in(-1,1):esf(F.p(q*24,8,1.02),.045*k,mat(ESC,.1,0,1))
    urso(5.6,3.6,3.36,1.0,'#c58a55');urso(-5.2,3.6,4.81,.85,'#d9a7c7')
    for x,h,c in((4.35,.0,'#4aa8f0'),(4.75,.0,'#ffc93f')):esf((x,3.6,3.36+.2),.2,mat(c,.35,.15,.7))
    # bandeirinhas e luzinhas
    pts=[(-6.6+i*.44,3.6,6.95-.55*sin(((i%10)/10)*pi)) for i in range(31)];curva(pts,.018,mat('#fff',.6),6)
    for i,(x,y,z)in enumerate(pts):
        if i%10 not in(0,):prisma([(x-.16,z),(x+.16,z),(x,z-.38)],y-.02,y+.02,mat(cs[i%6],.8,.1,0,.4),.01)
    # cestos dos lados
    for x,y in((-6.0,1.7),(6.0,1.7)):
        ce=mat('#e3b778',.9,.05,0,.3,0,0,.9,30);cil((x,y,.5),.8,1.0,ce,r2=.95,bev=.1);[tor2((x,y,z),.84+z*.13,.06,ce)for z in(.15,.4,.65,.98)]
    for x,y,r,c in((-6.3,1.6,.4,'#ff6f61'),(-5.7,1.55,.36,'#4aa8f0'),(-6.0,1.95,.42,'#ffc93f')):esf((x,y,1.2),r,mat(c,.4,.15,.6))
    folhas([(6.0,1.7,1.75,.6),(5.5,1.6,1.45,.42),(6.5,1.65,1.5,.42)],'#5db648',dens=.7)
def tor2(p,R,r,m):bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=p,major_segments=64);return fim(C.object,m)
def luzquarto():
    def L(p,e,c,t,a):
        l=bpy.data.lights.new('l','AREA');l.energy=e;l.color=srgb(c)[:3];l.size=t;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(Vector(a)-Vector(p)).to_track_quat('-Z','Y').to_euler();C.scene.collection.objects.link(o)
    L((-5,-6,9),1300,'#fff0d8',4,(0,1,1));L((6,-5,7),480,'#ffe3ec',5,(0,2,1.5));L((0,3.4,5.2),160,'#fff6d8',2.6,(0,-2,0))
    w=bpy.data.worlds.new('w');C.scene.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=srgb('#fff3e4');w.node_tree.nodes['Background'].inputs[1].default_value=.5
def monte(cx,cy,h,rx,ry):return lambda x,y:h*math.exp(-((x-cx)/rx)**2-((y-cy)/ry)**2)
def campo(seco=0):
    H=[monte(-5.5,5,2.1,4,3),monte(5.5,5.5,1.7,4.2,3),monte(0,8,1.2,5,2.5)];f=lambda x,y:sum(h(x,y)for h in H)+.06*sin(x*1.3+y)
    vs=[];fs=[];X=100;Y=60
    for j in range(Y+1):
        for i in range(X+1):x=-13+26*i/X;y=-5.5+14*j/Y;vs.append((x,y,f(x,y)))
    for j in range(Y):
        for i in range(X):a=j*(X+1)+i;fs.append((a,a+1,a+X+2,a+X+1))
    me=bpy.data.meshes.new('c');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('c',me);C.scene.collection.objects.link(o);g=mat('#7a4a28',.95,0,0,.1,0,0,1,14)if seco else mat('#7ccb54',.85,.1,0,.5);fim(o,g)
    if seco:
        random.seed(5)
        for i in range(70):
            x=random.uniform(-9,9);y=random.uniform(-3.8,5);r=random.uniform(.07,.24);p=esf((x,y,f(x,y)+r*.2),(r*1.25,r,r*.7),mat(random.choice(['#8f6a4a','#a5825f','#75543a']),.9,0,0,.2,0,0,.4,6),(0,0,random.random()*3),v=16)
        return
    pelo(o,.13,42000,16,cres=.04,luz=.1)
    random.seed(8)
    for i in range(110):
        x=random.uniform(-9,9);y=random.uniform(-3.6,4.5)
        if abs(x)<4.2 and y<2.2 and random.random()<.75:continue
        r=random.uniform(.1,.15);z=f(x,y);florzinha((x,y,z+.2),(0,-.75,.66),r,random.choice(['#ffffff','#ff8fb0','#ffd84a','#b99cff','#ff9d5c']),'#ffb52e')
    for x,y,k in((-7.6,4.6,1.0),(7.9,5.0,.9)):
        z=f(x,y);t=mat('#a5693c',.8);cap((x,y,z),(x,y,z+.9*k),.17*k,.12*k,t);folhas([(x,y,z+1.5*k,.62*k),(x-.42*k,y,z+1.25*k,.42*k),(x+.42*k,y,z+1.25*k,.42*k)],'#5bb548',dens=.5)
def onda(cor):
    n=360;W=10;pt=[(-W+2*W*i/n,1.0+.34*(1-abs(sin((i/n)*pi*8)))**1.4+.02)for i in range(n+1)];prisma([(-W,-1)]+[(W,-1)]+pt[::-1],-.35,.35,mat(cor,.18,.25,1,0),.09)
    b=mat('#ffffff',.5,.3,.3)
    tubo([(x,-.33,z-.13)for x,z in pt],.05,b,4)
    for k in range(8):
        x=-W+(k+.5)*2*W/8;esf((x+.55,-.34,.5),(.17,.05,.1),mat('#d9f6ff',.2,.2,.8));esf((x-.35,-.34,.25),(.1,.05,.07),mat('#d9f6ff',.2,.2,.8))
if __name__=='__main__':
    q=sys.argv[1];k=float(sys.argv[2]);am=int(sys.argv[3]);zera();D='/home/claude/dev/peq/'+('g/'if k>=1 else'')
    if q=='quarto':quarto();luzquarto();camera((0,1.5,2.75),12,el=11,esc=11.2);render(D+'quarto.png',int(1800*k),int(1200*k),am,False,-.38)
    elif q in('campo','campo_seco'):campo(q!='campo');luzes(2.6);camera((0,1,1.0),13,el=17,esc=14);render(D+q+'.png',int(1800*k),int(900*k),am,True,-.75)
    else:
        i=int(q[-1]);onda(('#5cc6f5','#2f9fe6','#1f7fd0')[i-1]);luzes();camera((0,0,.74),14,el=4,esc=10,orto=True);render(D+q+'.png',int(2000*k),int(300*k),am)
