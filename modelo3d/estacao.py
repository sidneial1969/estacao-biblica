import bpy,math,sys,random
from math import pi,sin,cos,radians as rad
from mathutils import Vector
random.seed(4)
import os;EN=os.environ.get('IDIOMA')=='en' # placas em inglês: IDIOMA=en python3 estacao.py ...
A=sys.argv[1:];MODO=A[0] if A else 'd';RES=float(A[1]) if len(A)>1 else .4;AM=int(A[2]) if len(A)>2 else 24
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;C=bpy.context
def srgb(h):
    h=h.lstrip('#');v=[int(h[i:i+2],16)/255 for i in(0,2,4)];return[(c/12.92 if c<=.04045 else((c+.055)/1.055)**2.4)for c in v]+[1]
M={}
def mat(n,c,met=0,ro=.5,em=0,ec=None,coat=0,bump=0,bs=8):
    if n in M:return M[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=srgb(c);b.inputs['Metallic'].default_value=met;b.inputs['Roughness'].default_value=ro;b.inputs['Coat Weight'].default_value=coat
    if em:b.inputs['Emission Color'].default_value=srgb(ec or c);b.inputs['Emission Strength'].default_value=em
    if bump:
        t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bs;t.inputs['Detail'].default_value=6;u=nt.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;nt.links.new(t.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
        r=nt.nodes.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.3;r.color_ramp.elements[1].position=.75;k=srgb(c);r.color_ramp.elements[0].color=[v*.62 for v in k[:3]]+[1];r.color_ramp.elements[1].color=[min(1,v*1.25)for v in k[:3]]+[1];nt.links.new(t.outputs[0],r.inputs[0]);nt.links.new(r.outputs[0],b.inputs['Base Color'])
    M[n]=m;return m
OURO=mat('ouro','#e8a93a',1,.22);PRETO=mat('preto','#15191c',.55,.3,coat=.6);FERRO=mat('ferro','#59636a',1,.35);ACO=mat('aco','#dfe6ea',1,.18);VERM=mat('verm','#a3141c',.1,.28,coat=1);VERDE=mat('verde','#0f5a52',.1,.3,coat=1);CREME=mat('creme','#f3e3bd',0,.5)
PEDRA=mat('pedra','#c79a66',0,.6,bump=.12,bs=5);PEDRA2=mat('pedra2','#a87848',0,.65,bump=.12,bs=6);BRITA=mat('brita','#5a4c42',0,.95,bump=1,bs=22);MAD=mat('mad','#5b3318',0,.7,bump=.3,bs=9);AMAR=mat('amar','#ffc21f',0,.45);BRANCO=mat('branco','#d9bd8e',0,.55,bump=.08,bs=6)
TEAL=mat('teal','#17868a',.1,.42);TEAL2=mat('teal2','#0f5a60',.1,.45);JAN=mat('jan','#ffc873',0,.3,3.2,'#ffb24d');LUZ=mat('luz','#fff0cc',0,.3,16,'#ffdca0');FAROL=mat('farol','#fff6dd',0,.2,45,'#fff0c8');COURO=mat('couro','#7a3a14',0,.45,coat=.4);AZUL=mat('azul','#14606c',0,.4,coat=.4)
def add(o,m,bev=0,liso=True):
    if m:o.data.materials.clear();o.data.materials.append(m)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3;b.limit_method='ANGLE';b.angle_limit=rad(40)
    if liso and hasattr(o.data,'polygons'):
        for p in o.data.polygons:p.use_smooth=True
        w=o.modifiers.new('w','WEIGHTED_NORMAL');w.keep_sharp=True
        o.data.set_sharp_from_angle(angle=rad(35))
    return o
def box(x,y,z,sx,sy,sz,m,bev=.02,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z),rotation=rot);o=C.object;o.scale=(sx,sy,sz);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return add(o,m,min(bev,min(sx,sy,sz)*.45))
def cil(x,y,z,r,h,m,eixo='y',bev=.015,v=64,r2=None):
    R={'y':(pi/2,0,0),'x':(0,pi/2,0),'z':(0,0,0)}[eixo]
    if r2 is None:bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,location=(x,y,z),rotation=R,vertices=v)
    else:bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,location=(x,y,z),rotation=R,vertices=v)
    return add(C.object,m,bev)
def esf(x,y,z,r,m,s=(1,1,1),v=48):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=(x,y,z),segments=v,ring_count=v//2);o=C.object;o.scale=s;return add(o,m)
def tor(x,y,z,R,r,m,eixo='y',v=96):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=(x,y,z),rotation={'y':(pi/2,0,0),'x':(0,pi/2,0),'z':(0,0,0)}[eixo],major_segments=v,minor_segments=16);return add(C.object,m)
def tubo(pts,r,m,ciclo=False):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=6;s=c.splines.new('POLY');s.points.add(len(pts)-1)
    for p,q in zip(s.points,pts):p.co=(*q,1)
    s.use_cyclic_u=ciclo;o=bpy.data.objects.new('t',c);sc.collection.objects.link(o);c.materials.append(m);return o
def malha(vs,fs,m,liso=False):
    d=bpy.data.meshes.new('m');d.from_pydata(vs,[],fs);d.update();o=bpy.data.objects.new('m',d);sc.collection.objects.link(o);d.materials.append(m)
    if liso:
        for p in d.polygons:p.use_smooth=True
    return o
FT={k:bpy.data.fonts.load(f'/home/claude/dev/b3d/f/{k}.ttf')for k in('Cinzel','Limelight')}
def txt(t,x,y,z,s,m,f='Cinzel',rot=(pi/2,0,0),ex=.012):
    c=bpy.data.curves.new('x','FONT');c.body=t;c.font=FT[f];c.size=s;c.extrude=ex;c.bevel_depth=ex*.3;c.align_x='CENTER';c.align_y='CENTER';o=bpy.data.objects.new('x',c);o.location=(x,y,z);o.rotation_euler=rot;sc.collection.objects.link(o);c.materials.append(m);return o
def luz(t,x,y,z,e,c,tam=1,alvo=None,sy=None):
    l=bpy.data.lights.new('l',t);l.energy=e;l.color=srgb(c)[:3]
    if t=='AREA':
        l.size=tam
        if sy:l.shape='RECTANGLE';l.size_y=sy
    elif t=='SPOT':l.spot_size=rad(tam);l.spot_blend=.7;l.shadow_soft_size=.4
    elif t=='SUN':l.angle=rad(tam)
    else:l.shadow_soft_size=tam
    o=bpy.data.objects.new('l',l);o.location=(x,y,z);sc.collection.objects.link(o)
    if alvo:o.rotation_euler=(Vector(alvo)-Vector((x,y,z))).to_track_quat('-Z','Y').to_euler()
    return o
FIM=46;INI=-12
# ---- via e plataformas
box(0,(FIM+INI)/2,-.15,4.6,FIM-INI,.3,BRITA,0)
for i in range(int((FIM-INI)/.72)):box(0,INI+i*.72,.05,2.7,.3,.16,MAD,.03)
for s in(-1,1):
    box(s*.76,(FIM+INI)/2,.24,.075,FIM-INI,.07,ACO,.02);box(s*.76,(FIM+INI)/2,.17,.035,FIM-INI,.12,FERRO,0);box(s*.76,(FIM+INI)/2,.12,.2,FIM-INI,.03,FERRO,0)
    L=8.2;box(s*(2.25+L/2),(FIM+INI)/2,.42,L,FIM-INI,.96,PEDRA2,.03)
    box(s*2.42,(FIM+INI)/2,.95,.46,FIM-INI,.12,BRANCO,.04)
    box(s*2.95,(FIM+INI)/2,.925,.34,FIM-INI,.07,AMAR,.02)
    for l in range(int((FIM-INI)/1.3)):
        for c in range(6):box(s*(3.78+c*1.24),INI+.65+l*1.3,.905,1.2,1.26,.06,PEDRA if(l+c)%2 else mat('pedra3','#e0bd8a',0,.45,bump=.08,bs=5),.02)
# ---- abóbada
R=9.6;ZB=5.2
vs=[];fs=[];N=40;ys=[INI,FIM]
for y in ys:
    for i in range(N+1):
        a=pi*i/N;vs.append((cos(a)*R,y,ZB+sin(a)*R*.62))
for i in range(N):fs.append((i,i+1,N+2+i,N+1+i))
malha(vs,fs,TEAL,True)
def arco(y,r,R0=R,m=OURO,zz=0):tubo([(cos(pi*i/64)*R0,y,ZB+zz+sin(pi*i/64)*R0*.62)for i in range(65)],r,m)
VAOS=[-9+i*5.2 for i in range(11)]
for y in VAOS:arco(y,.24,R-.12);arco(y-.45,.07,R-.2);arco(y+.45,.07,R-.2)
for i in range(1,12):
    a=pi*i/12;tubo([(cos(a)*(R-.06),INI,ZB+sin(a)*(R-.06)*.62),(cos(a)*(R-.06),FIM,ZB+sin(a)*(R-.06)*.62)],.045,OURO)
CORES=['#ff4f7d','#ffa03c','#5f7bff','#b565ff','#4fc8ff','#62e06a','#ff5a4a','#ffc04a','#4fe0c0','#ff7ad0']
for s in(-1,1):
    box(s*(R+.25),(FIM+INI)/2,ZB/2,.5,FIM-INI,ZB+.4,TEAL2,0);box(s*(R-.12),(FIM+INI)/2,ZB+.02,.5,FIM-INI,.3,OURO,.06)
    for k,y in enumerate(VAOS):
        x=s*(R-.55);cil(x,y,1.05,.52,.34,OURO,'z',.05);cil(x,y,1.35,.42,.3,TEAL2,'z',.05);cil(x,y,3,.32,3.6,mat('col','#14767a',.2,.25,coat=1),'z',.01,48,.27);cil(x,y,4.8,.3,.24,OURO,'z',.04,48,.42);box(x,y,5.02,1,1,.2,OURO,.05);tor(x,y,1.55,.36,.05,OURO,'z');tor(x,y,4.6,.29,.04,OURO,'z')
        # lampiões
        lx=x-s*.75;tubo([(x-s*.28,y,3.75),(x-s*.55,y,3.98),(lx,y,3.9),(lx,y,3.72)],.035,OURO);esf(lx,y,3.45,.2,LUZ,v=24);cil(lx,y,3.68,.13,.09,OURO,'z',.02,24);cil(lx,y,3.24,.06,.08,OURO,'z',.02,24)
        if k<8:luz('POINT',lx-s*.1,y-.1,3.4,75,'#ffc680',.2)
    for k in range(10):
        y=VAOS[k]+2.6;c=CORES[(k*2+(s>0))%10];x=s*(R-.04);G=mat('g'+c,c,0,.4,.95,c)
        p=[(x,y+1.25*cos(pi*i/24),3.1+1.25*sin(pi*i/24))for i in range(25)]+[(x,y-1.25,.98),(x,y+1.25,.98)]
        malha(p,[tuple(range(len(p)))],G);tubo(p[25:]+p[:0]+[p[0]],.001,OURO);tubo([(x-s*.03,*q[1:])for q in([p[26]]+p[:25]+[p[25]])],.13,OURO)
        if k<6:luz('AREA',x-s*.4,y,2.4,60,c,1.6,(0,y,1))
# bancos, malas, postes
def banco(x,y,s):
    for i in range(5):box(x-s*(.05+i*.12),y,1.4,.1,2,.05,MAD,.015)
    for i in range(4):box(x+s*(.06+i*.03),y,1.52+i*.13,.04,2,.1,MAD,.015)
    for d in(-.85,.85):tubo([(x-s*.55,y+d,.95),(x-s*.5,y+d,1.36),(x+s*.02,y+d,1.36),(x+s*.2,y+d,1.98)],.03,PRETO);tubo([(x+s*.05,y+d,1.36),(x+s*.15,y+d,.95)],.03,PRETO)
for s in(-1,1):
    for y in(6,16.4,26.8):banco(s*7.6,y,s)
def mala(x,y,z,a,b,h,m,r=0):
    o=box(x,y,z+h/2,a,b,h,m,.06,(0,0,r));e=Vector((cos(r),sin(r),0))
    for d in(-.28,.28):q=e*d*a;box(x+q.x,y+q.y,z+h/2,.06,b+.02,h+.02,OURO,.01,(0,0,r))
    tubo([(x-e.x*.12,y-e.y*.12,z+h),(x-e.x*.1,y-e.y*.1,z+h+.09),(x+e.x*.1,y+e.y*.1,z+h+.09),(x+e.x*.12,y+e.y*.12,z+h)],.02,PRETO)
def painel(x,y,z,tit,sub,linhas,rot,w=3.05):
    h=1.95;antes=set(sc.objects)
    box(0,0,0,w,.2,h,mat('quadro','#0c1f24',.2,.35,coat=1),.05);tubo([(a*w/2,-.11,b*h/2)for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],.055,OURO,True)
    box(0,-.115,h/2-.3,w-.16,.04,.46,VERM,.02);txt(tit,0,-.15,h/2-.24,.27,mat('letra','#ffe7ad',0,.4,1.1,'#ffdf9a'),'Limelight');txt(sub,0,-.15,h/2-.44,.115,M['letra'])
    for k,t in enumerate(linhas):
        q=h/2-.76-k*.375;box(0,-.115,q,w-.24,.035,.32,mat('aba','#1b3339',.1,.4),.02);txt(t,0,-.145,q-.005,.235,mat('letra2','#fff3d2',0,.4,.9,'#ffe9bd'),'Limelight');box(0,-.137,q,w-.24,.004,.008,PRETO,0)
    for d in(-1,1):tubo([(d*w*.36,0,h/2),(d*w*.36,0,h/2+3.4)],.035,OURO);esf(d*w*.36,0,h/2+.04,.08,OURO,v=20)
    e=bpy.data.objects.new('pn',None);sc.collection.objects.link(e)
    for o in set(sc.objects)-antes-{e}:o.parent=e
    e.location=(x,y,z);e.rotation_euler=(0,0,rot)
# ---- fim do salão: céu, sol, colinas e a cidade
def ceu():
    m=bpy.data.materials.new('ceu');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputMaterial');e=nt.nodes.new('ShaderNodeEmission');r=nt.nodes.new('ShaderNodeValToRGB');t=nt.nodes.new('ShaderNodeTexCoord');s=nt.nodes.new('ShaderNodeSeparateXYZ');nt.links.new(t.outputs['Generated'],s.inputs[0]);nt.links.new(s.outputs['Y'],r.inputs[0]);nt.links.new(r.outputs[0],e.inputs[0]);nt.links.new(e.outputs[0],o.inputs[0]);e.inputs[1].default_value=1.75
    c=r.color_ramp;c.elements[0].color=srgb('#ffe2a0');c.elements[1].color=srgb('#3f7fb0');a=c.elements.new(.3);a.color=srgb('#ffab5e');a=c.elements.new(.55);a.color=srgb('#e0788a');return m
bpy.ops.mesh.primitive_plane_add(size=1,location=(0,150,40),rotation=(pi/2,0,0));o=C.object;o.scale=(260,100,1);o.data.materials.append(ceu())
esf(9,140,17,7,mat('sol','#fff2c4',0,.5,6,'#ffefb8'))
AR=mat('areia','#c97f48',0,.9,.35,'#c0683a')
for x,y,z,a,h in((-45,110,-3,50,14),(48,118,-3,56,17),(0,125,-4,70,11),(-16,95,-4,26,9),(22,98,-4,28,8)):esf(x,y,z,1,AR,(a,14,h))
box(0,80,-.6,160,70,1,AR,0)
CS=mat('casa','#e0a870',0,.85,.32,'#d98a55');CS2=mat('casa2','#c98a5a',0,.85,.3,'#b8683f')
for i in range(46):
    x=random.uniform(-30,30);x+=6*(1 if x>0 else-1);h=random.uniform(3,7)*(1.25-abs(x)/50);w=random.uniform(2.5,5);y=random.uniform(72,92);box(x,y,h/2+random.random()*3,w,w,h+3,CS if i%2 else CS2,.05)
    if i%5==0:esf(x,y,h+3+random.random(),w*.42,CS,(1,1,.9),24)
for x in():
    for d in range(3):
        px=x+(d-1)*2.4*(1 if x>0 else-1);py=56+d*4;tubo([(px,py,0),(px+.3,py,3),(px+.1,py,6)],.22,MAD)
        for a in range(9):
            t=a/9*2*pi;tubo([(px+.1,py,6),(px+.1+cos(t)*1.4,py+sin(t)*1.4,6.6),(px+.1+cos(t)*2.7,py+sin(t)*2.7,5.4)],.13,mat('folha','#2c7a45',0,.7))
# ---- locomotiva
Z=2.55;RB=1.02
def roda(x,y,r,raios,s):
    tor(x,y,r+.28,r-.05,.075,ACO,'x',64);tor(x,y,r+.28,r-.14,.07,VERM,'x',64);cil(x,y,r+.28,.16,.2,VERM,'x',.03,32);cil(x+s*.1,y,r+.28,.08,.12,OURO,'x',.02,24)
    for i in range(raios):
        a=i*2*pi/raios;tubo([(x,y,r+.28),(x,y+cos(a)*(r-.12),r+.28+sin(a)*(r-.12))],.035,VERM)
box(0,4.6,1.12,1.5,9.6,.34,PRETO,.04)
cil(0,4.4,Z,RB,7,PRETO,bev=.03,v=96);cil(0,1.5,Z,RB+.045,1.3,PRETO,bev=.03,v=96)
for y in(2.2,3.6,5,6.4,7.7):cil(0,y,Z,RB+.05,.09,OURO,bev=.02,v=96)
# frente
tor(0,.86,Z,RB-.01,.085,OURO);cil(0,.84,Z,RB-.06,.12,PRETO,bev=.05,v=96)
for i in range(20):
    a=i*2*pi/20;esf(cos(a)*(RB-.01),.77,Z+sin(a)*(RB-.01),.035,ACO,v=12)
esf(0,.82,Z,.84,mat('porta','#1c2529',.6,.28,coat=1),(1,.2,1),64);tor(0,.8,Z,.83,.035,OURO)
# a Bíblia aberta, em ouro e marfim, na porta da caldeira
def livro(cx,cy,cz,w,h):
    for s in(-1,1):
        n=14;v=[];f=[]
        for i in range(n+1):
            u=i/n;x=s*u*w;d=-(.09*sin(u*pi*.9)+.05*u)
            for z in(-h/2,h/2):v+=[(cx+x,cy+d*1.0-.03,cz+z+.05*sin(u*pi))]
        for i in range(n):f.append((2*i,2*i+1,2*i+3,2*i+2))
        o=malha(v,f,mat('pag','#fff4d8',0,.6,.5,'#ffe9b8'),True);k=o.modifiers.new('s','SOLIDIFY');k.thickness=.05
        for l in range(5):
            z=cz+h*.3-l*h*.145;tubo([(cx+s*w*(.14+.7*j/8),cy-(.09*sin((.14+.7*j/8)*pi*.9)+.05*(.14+.7*j/8))-.075,z+.05*sin((.14+.7*j/8)*pi))for j in range(9)],.011,mat('tinta','#7a5a2a'))
    box(cx,cy+.02,cz-.01,w*2.12,.05,h*1.12,VERM,.02);tubo([(cx,cy-.05,cz-h/2),(cx,cy-.05,cz+h/2)],.018,OURO)
livro(0,.56,Z+.1,.46,.56)
box(0,.6,Z-.52,1.02,.07,.25,OURO,.03);txt('JOHN 3:16' if EN else 'JOÃO 3:16',0,.555,Z-.525,.18,mat('esc','#2a0d06',0,.5))
for s in(-1,1):tubo([(s*.8,.72,Z+.28),(s*.42,.63,Z+.34)],.03,OURO);tubo([(s*.8,.72,Z-.22),(s*.55,.64,Z-.22)],.03,OURO)
# farol, chaminé, domos
box(0,1,Z+1.13,.5,.5,.12,PRETO,.03);cil(0,.95,Z+1.5,.31,.55,PRETO,bev=.04);tor(0,.67,Z+1.5,.31,.045,OURO);cil(0,.68,Z+1.5,.27,.04,FAROL,bev=.01);cil(0,1.05,Z+1.86,.09,.18,OURO,'z',.02,32)
cil(0,1.95,Z+1.35,.27,.95,PRETO,'z',.02,64,.33);cil(0,1.95,Z+.98,.42,.2,OURO,'z',.05,64,.29);cil(0,1.95,Z+1.98,.33,.34,PRETO,'z',.02,64,.52);tor(0,1.95,Z+2.16,.51,.06,OURO,'z');cil(0,1.95,Z+2.17,.46,.02,mat('fundo','#050505'),'z',0)
for y,r in((4.1,.42),(5.7,.36)):cil(0,y,Z+1.1,r,.5,OURO,'z',.05);esf(0,y,Z+1.35,r,OURO,(1,1,.8))
cil(0,3.05,Z+1.5,.13,.24,OURO,'z',.03,32,.05)
# passadiço, cilindros, bielas
for s in(-1,1):
    box(s*1.28,4.7,1.86,.62,7.4,.07,VERM,.02);tubo([(s*1.58,1,1.86),(s*1.58,8.4,1.86)],.03,OURO)
    tubo([(s*(RB+.12),1.2,Z+.42),(s*(RB+.12),7.9,Z+.42)],.03,OURO)
    for i in range(5):esf(s*(RB+.06),1.4+i*1.6,Z+.42,.05,OURO,v=16)
    box(s*1.32,1.7,1.12,.62,1.25,.72,VERM,.08);cil(s*1.36,1.05,1.05,.3,.12,OURO,bev=.03);cil(s*1.36,1,1.05,.2,.12,ACO,bev=.03);cil(s*1.36,1.06,1.42,.17,.1,OURO,bev=.02)
    roda(s*.98,2.95,.5,10,s)
    for y in(4.3,6.1,7.9):roda(s*.98,y,.82,14,s)
    box(s*1.2,6.1,.95,.07,3.9,.13,ACO,.03);box(s*1.3,3.6,1.02,.07,2.8,.1,ACO,.03)
    tubo([(s*1.1,.75,1.9),(s*1.1,.45,1.35)],.025,OURO)
# para-choque e limpa-trilhos
box(0,.42,1.08,3.1,.2,.46,mat('viga','#b3161f',0,.55,.12,'#a3141c'),.05);tubo([(-1.5,.3,1.28),(1.5,.3,1.28)],.02,OURO);tubo([(-1.5,.3,.88),(1.5,.3,.88)],.02,OURO)
for s in(-1,1):cil(s*1.08,.2,1.08,.13,.3,FERRO,bev=.02);cil(s*1.08,.02,1.08,.29,.08,PRETO,bev=.03);tor(s*1.08,0,1.08,.27,.02,ACO)
for i in range(13):
    x=(i-6)/6;tubo([(x*.62,.25,.86),(x*1.32,-.62+abs(x)*.72,.3)],.036,OURO if i%2==0 else VERM)
tubo([(-1.36,.12,.3),(-.7,-.34,.3),(0,-.66,.3),(.7,-.34,.3),(1.36,.12,.3)],.05,ACO)
for s in(-1,1):box(s*1.3,.55,1.56,.2,.2,.22,PRETO,.03);cil(s*1.3,.43,1.56,.09,.05,mat('lant','#ffd98a',0,.3,14,'#ffb84a'),bev=.01,v=24);tor(s*1.3,.41,1.56,.09,.018,OURO)
# cabine e vagões
box(0,9.1,2.75,2.9,1.9,2.1,VERM,.06)
for s in(-1,1):box(s*1.02,8.13,3.2,.5,.05,.6,JAN,.02);tubo([(s*1.02+a*.27,8.1,3.2+b*.32)for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],.03,OURO,True);box(s*1.46,9.1,3.15,.03,1,.7,JAN,.01)
def teto(y0,y1,w,z,h,m):
    v=[];f=[];n=24
    for y in(y0,y1):
        for i in range(n+1):a=pi*i/n;v.append((cos(a)*w,y,z+sin(a)*h))
    for i in range(n):f.append((i,i+1,n+2+i,n+1+i))
    f+=[tuple(range(n,-1,-1)),tuple(range(n+1,2*n+2))];o=malha(v,f,m,False);o.data.set_sharp_from_angle(angle=rad(30))
    for p in o.data.polygons:p.use_smooth=True
    for y in(y0,y1):tubo([(cos(pi*i/24)*w,y,z+sin(pi*i/24)*h)for i in range(25)],.04,OURO)
teto(7.9,10.3,1.68,3.78,.5,PRETO)
box(0,11.6,1.9,2.6,2.2,1.5,VERM,.05);tubo([(-1.32,10.5,2.66),(1.32,10.5,2.66),(1.32,12.7,2.66),(-1.32,12.7,2.66)],.04,OURO,True)
for i in range(60):esf(random.uniform(-1.1,1.1),random.uniform(10.7,12.5),2.62+random.random()*.25,random.uniform(.12,.22),PRETO,v=8)
for k in range(2):
    y0=13.6+k*12;m=VERM
    box(0,y0+5.5,2.55,2.9,11,2.35,m,.07);teto(y0-.25,y0+11.25,1.62,3.7,.62,mat('tetov','#26343a',.3,.4));box(0,y0+5.5,1.15,2.2,10.6,.4,PRETO,.03)
    for s in(-1,1):
        for z in(2.32,3.62,1.5):tubo([(s*1.47,y0+.05,z),(s*1.47,y0+10.95,z)],.03,OURO)
        for i in range(7):
            y=y0+.95+i*1.52;box(s*1.45,y,2.97,.05,1.02,.92,JAN,.02);tubo([(s*1.485,y+a*.53,2.97+b*.48)for a,b in((-1,-1),(1,-1),(1,1),(-1,1))],.035,OURO,True)
        for d in(1.4,2.6,8.4,9.6):roda(s*.95,y0+d,.42,8,s)
    for s in(-1,1):box(s*.8,y0-.02,2.97,.6,.05,.9,JAN,.02)
# ---- relógio
def relogio(x,y,z,r,rot):
    e=bpy.data.objects.new('rel',None);e.location=(x,y,z);sc.collection.objects.link(e);ini=len(sc.objects);antes=set(sc.objects)
    cil(0,.16,0,r*1.05,.3,OURO,bev=.06,v=128);tor(0,0,0,r,.13*r,OURO,v=128);tor(0,-.06,0,r*.86,.035*r,mat('bronze','#6b3a10',1,.3),v=128);cil(0,-.02,0,r*.86,.06,mat('mostr','#fff3d4',0,.5,.55,'#ffeec4'),bev=0,v=128)
    for i in range(60):
        a=i*pi/30;q=i%5==0;box(sin(a)*r*.8,-.07,cos(a)*r*.8,.045*r if q else .014*r,.02,(.1 if q else .05)*r,mat('num','#2a1406',0,.5),0,(0,a,0))
    for i,t in enumerate('XII I II III IIII V VI VII VIII IX X XI'.split()):a=i*pi/6;txt(t,sin(a)*r*.62,-.07,cos(a)*r*.62,.2*r,M['num'])
    for o in set(sc.objects)-antes:o.parent=e
    e.rotation_euler=rot;return e
vert=MODO=='v'
# ---- câmera
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co
if vert:co.location=(2.0,-9.4,3.3);alvo=Vector((.12,2,3.0));cam.lens=34;cam.sensor_fit='HORIZONTAL';W,H=1200,1600
else:co.location=(2.3,-9.6,3.05);alvo=Vector((.0,2,3.12));cam.lens=24;W,H=1920,1080
cam.sensor_width=36;sc.render.resolution_x=W;sc.render.resolution_y=H;co.rotation_euler=(alvo-co.location).to_track_quat('-Z','Y').to_euler()
CX,CY,CZ,CR=(.0,.8,7.0,.9) if vert else(-.15,.8,6.45,.8)
from bpy_extras.object_utils import world_to_camera_view as wc
C.view_layer.update()
for _ in range(30):CX+=(.5-wc(sc,co,Vector((CX,CY,CZ))).x)*9
ang=math.atan2(co.location.x-CX,CY-co.location.y);rel=relogio(CX,CY,CZ,CR,(0,0,ang));tubo([(CX,CY+.16,CZ+CR),(CX,CY+.16,ZB+R*.62)],.07,OURO)
for s in(-1,1):tubo([(CX+s*CR*1.02,CY+.16,CZ+.1),(CX+s*CR*1.3,CY+.16,CZ+.35),(CX+s*CR*1.42,CY+.16,CZ+.8),(CX+s*.1,CY+.16,CZ+CR+.9)],.045,OURO)
AT=['Gênesis','Êxodo','Salmos'];NT=['Evangelhos','Atos','Apocalipse'];PL,TA,TN='Plataforma','ANTIGO TESTAMENTO','NOVO TESTAMENTO'
if EN:AT=['Genesis','Exodus','Psalms'];NT=['Gospels','Acts','Revelation'];PL,TA,TN='Platform','OLD TESTAMENT','NEW TESTAMENT'
if vert:painel(-3.5,2.2,4.4,PL+' 1',TA,AT,.32,2.75);painel(3.95,2.2,4.4,PL+' 2',TN,NT,-.1,2.75);mala(4.1,.2,.94,.9,.42,.55,COURO,.2);mala(4.05,.22,1.5,.66,.36,.4,AZUL,.05);mala(-4,1,.94,.8,.4,.6,VERDE,-.25)
else:painel(-4.75,2.4,4.35,PL+' 1',TA,AT,.4);painel(4.72,2.4,4.3,PL+' 2',TN,NT,-.2);mala(4.5,-.1,.94,.9,.42,.55,COURO,.3);mala(4.45,-.06,1.5,.66,.36,.4,AZUL,.1);mala(-4.3,1.2,.94,.8,.4,.6,VERDE,-.25);mala(-5.2,1.6,.94,.95,.42,.5,COURO,-.1)
# ---- luzes
luz('SUN',0,60,40,1.8,'#ffb066',3,(0,-10,4));luz('AREA',-5,-8,7,900,'#ffe3b8',4,(0,1,2));luz('AREA',6,-7,6,520,'#ffd2a0',4,(0,1,2.4));luz('AREA',0,8,10.4,900,'#a8e4e0',9,(0,8,0),30);luz('AREA',0,-7,1.2,130,'#fff0d8',5,(0,1,2));luz('SPOT',0,.4,Z+1.5,900,'#ffeebf',60,(0,-9,.3))
luz('AREA',0,30,10.2,700,'#ffcf98',9,(0,30,0),24)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=srgb('#2f5560');w.node_tree.nodes['Background'].inputs[1].default_value=.8
# ---- render
sc.render.engine='CYCLES';cy=sc.cycles;cy.device='CPU';cy.samples=AM;cy.use_adaptive_sampling=True;cy.adaptive_threshold=.045;cy.use_denoising=True;cy.denoiser='OPENIMAGEDENOISE';sc.render.threads_mode='AUTO';cy.max_bounces=5;cy.diffuse_bounces=2;cy.glossy_bounces=3;cy.sample_clamp_indirect=4;cy.caustics_reflective=False;cy.caustics_refractive=False
sc.render.resolution_x=int(W*RES);sc.render.resolution_y=int(H*RES);sc.render.resolution_percentage=100
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.25
from bpy_extras.object_utils import world_to_camera_view as wc
C.view_layer.update()
def pos(v):p=wc(sc,co,rel.matrix_world@Vector(v));return[round(p.x*W,1),round((1-p.y)*H,1)]
print('RELOGIO',W,H,'centro',pos((0,-.08,0)),'direita',pos((CR,-.08,0)),'cima',pos((0,-.08,CR)),'chamine',[round(a,3)for a in wc(sc,co,Vector((0,1.95,Z+2.2)))][:2],'farol',[round(a,3)for a in wc(sc,co,Vector((0,.6,Z+1.5)))][:2])
sc.render.image_settings.file_format='PNG';sc.render.filepath=f'/home/claude/dev/b3d/{MODO}{"-en" if EN else ""}.png';bpy.ops.render.render(write_still=True)
