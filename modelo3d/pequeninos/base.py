import bpy,math,sys,random
from math import pi,sin,cos,radians as rad
from mathutils import Vector
C=bpy.context
def srgb(h):
    h=h.lstrip('#');h=h if len(h)==6 else ''.join(c*2 for c in h);v=[int(h[i:i+2],16)/255 for i in(0,2,4)];return[(c/12.92 if c<=.04045 else((c+.055)/1.055)**2.4)for c in v]+[1]
M={};O=[]
OLHOS=[]
def zera():
    bpy.ops.wm.read_factory_settings(use_empty=True);M.clear();OLHOS.clear();random.seed(3)
def mat(c,ro=.55,sss=.15,coat=0,sheen=.4,em=0,met=0,bump=0,bs=12,alpha=1,trans=0):
    k=(c,ro,sss,coat,sheen,em,met,bump,bs,trans)
    if k in M:return M[k]
    m=bpy.data.materials.new('m');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=srgb(c);I['Roughness'].default_value=ro;I['Coat Weight'].default_value=coat;I['Coat Roughness'].default_value=.12;I['Metallic'].default_value=met
    if sss:I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=(.25,.14,.09);I['Subsurface Scale'].default_value=.35
    if sheen:I['Sheen Weight'].default_value=sheen;I['Sheen Roughness'].default_value=.4
    if trans:I['Transmission Weight'].default_value=trans
    if em:I['Emission Color'].default_value=srgb(c);I['Emission Strength'].default_value=em
    if bump:
        t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=bs;t.inputs['Detail'].default_value=5;u=nt.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.06;nt.links.new(t.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],b.inputs['Normal'])
    M[k]=m;return m
def fim(o,m):
    if m:o.data.materials.clear();o.data.materials.append(m)
    if hasattr(o.data,'polygons'):
        for p in o.data.polygons:p.use_smooth=True
    return o
def esf(p,s,m,rot=(0,0,0),v=40):
    if not hasattr(s,'__len__'):s=(s,s,s)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=p,rotation=rot,segments=v,ring_count=v//2);o=C.object;o.scale=s;return fim(o,m)
def cap(a,b,r1,r2,m,n=10):  # cápsula cônica
    a=Vector(a);b=Vector(b);L=[]
    for i in range(n+1):
        t=i/n;L.append((a.lerp(b,t),r1+(r2-r1)*t))
    return tubo([p for p,_ in L],[r for _,r in L],m)
def tubo(pts,rs,m,res=8,ciclo=False):
    c=bpy.data.curves.new('t','CURVE');c.dimensions='3D';c.bevel_depth=1;c.bevel_resolution=res;c.use_fill_caps=True;s=c.splines.new('POLY');pts=[Vector(p)for p in pts]
    if not hasattr(rs,'__len__'):rs=[rs]*len(pts)
    s.points.add(len(pts)-1)
    for q,p,r in zip(s.points,pts,rs):q.co=(*p,1);q.radius=r
    s.use_cyclic_u=ciclo;o=bpy.data.objects.new('t',c);C.scene.collection.objects.link(o);c.materials.append(m)
    if not ciclo:
        o['caps']=[esf(p,r,m,v=20).name for p,r in((pts[0],rs[0]),(pts[-1],rs[-1]))]
    C.view_layer.update();return o
def curva(pts,r,m,n=24,r2=None):  # catmull-rom
    P=[Vector(p)for p in pts];P=[P[0]*2-P[1]]+P+[P[-1]*2-P[-2]];o=[]
    for i in range(1,len(P)-2):
        for k in range(n):
            t=k/n;a,b,c,d=P[i-1:i+3];o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    o.append(P[-2]);r2=r if r2 is None else r2;return tubo(o,[r+(r2-r)*i/(len(o)-1)for i in range(len(o))],m)
def caixa(p,s,m,bev=.08,rot=(0,0,0),seg=5):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=rot);o=C.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);fim(o,m)
    b=o.modifiers.new('b','BEVEL');b.width=min(bev,min(s)*.48);b.segments=seg;w=o.modifiers.new('w','WEIGHTED_NORMAL');return o
def cil(p,r,h,m,r2=None,bev=.05,rot=(0,0,0),v=64):
    bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r if r2 is None else r2,depth=h,location=p,rotation=rot,vertices=v);o=fim(C.object,m)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=5;b.limit_method='ANGLE';b.angle_limit=rad(35);o.modifiers.new('w','WEIGHTED_NORMAL')
    return o
def prisma(poly,y0,y1,m,bev=.06):  # polígono no plano xz, extrudado em y
    n=len(poly);d=bpy.data.meshes.new('p');d.from_pydata([(x,y0,z)for x,z in poly]+[(x,y1,z)for x,z in poly],[],[list(range(n)),list(range(2*n-1,n-1,-1))]+[[i,i+n,(i+1)%n+n,(i+1)%n]for i in range(n)]);d.update()
    o=bpy.data.objects.new('p',d);C.scene.collection.objects.link(o);fim(o,m);C.view_layer.objects.active=o
    import bmesh;bm=bmesh.new();bm.from_mesh(d);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(d);bm.free()
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=5;b.limit_method='ANGLE';b.angle_limit=rad(30)
    o.modifiers.new('w','WEIGHTED_NORMAL');return o
def funde(objs,m,vox=.045,suave=12):  # junta as partes num corpo só, liso
    dg=C.evaluated_depsgraph_get()
    for o in C.selected_objects:o.select_set(False)
    ms=[];objs=list(objs)+[bpy.data.objects[n]for o in objs for n in o.get('caps',[])]
    for o in objs:
        if o.type!='MESH':
            dg=C.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));n=bpy.data.objects.new('x',me);n.matrix_world=o.matrix_world;C.scene.collection.objects.link(n);bpy.data.objects.remove(o);o=n
        ms.append(o)
    for o in ms:o.select_set(True)
    C.view_layer.objects.active=ms[0];bpy.ops.object.join();o=C.object;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=vox;r.use_smooth_shade=True
    s=o.modifiers.new('s','SMOOTH');s.iterations=suave;s.factor=.5
    for x in('r','s'):bpy.ops.object.modifier_apply(modifier=x)
    return fim(o,m)
def pelo(o,comp=.09,n=9000,filhos=12,m2=None,cres=.02,frisa=0,luz=.22):  # pelúcia
    C.view_layer.objects.active=o
    for x in C.selected_objects:x.select_set(False)
    o.select_set(True);bpy.ops.object.particle_system_add();ps=o.particle_systems[-1].settings;ps.type='HAIR';ps.count=n;ps.hair_length=comp;ps.hair_step=4;ps.display_step=3;ps.render_step=4
    ps.child_type='INTERPOLATED';ps.rendered_child_count=filhos;ps.child_length=1;ps.roughness_2=.03;ps.roughness_endpoint=.03;ps.clump_factor=0;ps.root_radius=1;ps.tip_radius=.4;ps.radius_scale=.009;ps.brownian_factor=cres
    if frisa:ps.kink='CURL';ps.kink_amplitude=frisa;ps.kink_frequency=3
    m=(m2 or o.data.materials[0]).copy();b=m.node_tree.nodes['Principled BSDF'].inputs;b['Emission Color'].default_value=b['Base Color'].default_value;b['Emission Strength'].default_value=luz;b['Subsurface Weight'].default_value=0;b['Sheen Weight'].default_value=0;b['Roughness'].default_value=.8
    o.data.materials.append(m);ps.material=len(o.data.materials)
def luzes(k=1):
    def L(p,e,c,t,a=(0,0,1.2)):
        l=bpy.data.lights.new('l','AREA');l.energy=e*k;l.color=srgb(c)[:3];l.size=t;o=bpy.data.objects.new('l',l);o.location=p;o.rotation_euler=(Vector(a)-Vector(p)).to_track_quat('-Z','Y').to_euler();C.scene.collection.objects.link(o)
    L((-4,-6,7),620,'#fff1dc',3);L((5.5,-5,3.5),230,'#ffe0ea',5);L((2,6,6),520,'#dcecff',4);L((0,-7,.4),90,'#fff',5)
    w=bpy.data.worlds.new('w');C.scene.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=srgb('#eaf2ff');w.node_tree.nodes['Background'].inputs[1].default_value=.55*k
def camera(alvo=(0,0,1.3),dist=11,az=0,el=10,esc=3.6,orto=False,lente=60):
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);a=Vector(alvo);o.location=a+Vector((sin(rad(az))*cos(rad(el)),-cos(rad(az))*cos(rad(el)),sin(rad(el))))*dist;o.rotation_euler=(a-o.location).to_track_quat('-Z','Y').to_euler();C.scene.collection.objects.link(o);C.scene.camera=o
    if orto:c.type='ORTHO';c.ortho_scale=esc
    else:c.lens_unit='FOV';c.sensor_fit='HORIZONTAL';c.angle=2*math.atan(esc/2/dist)
    return o
def recorte(w,h):  # só a faixa dos olhos, para o piscar
    C.scene.render.resolution_x=w;C.scene.render.resolution_y=h
    from bpy_extras.object_utils import world_to_camera_view as W
    C.view_layer.update();s=C.scene;X=[];Y=[]
    for p,r in OLHOS:
        for d in((-1,0,-1),(1,0,1),(-1,0,1),(1,0,-1)):
            q=W(s,s.camera,p+Vector(d)*r*1.75);X.append(q.x);Y.append(q.y)
    s.render.use_border=True;s.render.border_min_x=min(X);s.render.border_max_x=max(X);s.render.border_min_y=min(Y);s.render.border_max_y=max(Y)
def render(arq,w=700,h=700,am=40,transp=True,exp=-.42):
    s=C.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=am;s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.03;s.cycles.use_denoising=True;s.cycles.denoiser='OPENIMAGEDENOISE';s.cycles.max_bounces=5;s.cycles.caustics_reflective=False;s.cycles.caustics_refractive=False
    s.render.film_transparent=transp;s.render.resolution_x=w;s.render.resolution_y=h;s.render.resolution_percentage=100;s.view_settings.view_transform='Standard';s.view_settings.look='None';s.view_settings.exposure=exp;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA'if transp else'RGB';s.render.filepath=arq;bpy.ops.render.render(write_still=True)
# ponto na superfície de um elipsoide: az graus para a direita, el para cima, na frente (-y)
class Elip:
    def __init__(s,c,r):s.c=Vector(c);s.r=Vector(r)
    def p(s,az,el,f=1):
        d=Vector((sin(rad(az))*cos(rad(el)),-cos(rad(az))*cos(rad(el)),sin(rad(el))));return s.c+Vector((d.x*s.r.x,d.y*s.r.y,d.z*s.r.z))*f
    def n(s,az,el):
        d=s.p(az,el)-s.c;return Vector((d.x/s.r.x**2,d.y/s.r.y**2,d.z/s.r.z**2)).normalized()
    def rot(s,az,el):return s.n(az,el).to_track_quat('Z','Y').to_euler()
ESC='#1d1210';FEM=[]
def rosto(H,fecha=False,eaz=25,eel=6,er=.17,boca=True,baz=0,bel=-26,bl=.17,cor_boca='#5b2a20',boch='#ff8d8d',nariz=None,F=None,caz=46,cel=-14,cr=.17,branco=False):
    for l in(-1,1):
        p=H.p(l*eaz,eel,1.0 if branco else .97);OLHOS.append((p,er))
        if fecha:
            n=H.n(l*eaz,eel);pts=[H.p(l*eaz+d,eel-4*(1-(d/11)**2)*1.0,1.015)for d in(-11,-7,-3,0,3,7,11)];tubo(pts,.032,mat(ESC,.3,0,.5,0))
        else:
            if branco:esf(H.p(l*eaz,eel,.95),(er*1.3,er*1.4,er*.42),mat('#ffffff',.2,.1,1,0),H.rot(l*eaz,eel))
            esf(p,(er*.92,er*1.1,er*.62),mat(ESC,.08,0,1,0),H.rot(l*eaz,eel))
            n=H.n(l*eaz,eel);b=mat('#ffffff',.2,0,0,0,1.2)
            esf(p+n*er*.5+Vector((-er*.3,0,er*.42)),er*.27,b);esf(p+n*er*.52+Vector((er*.28,0,-er*.38)),er*.13,b)
        if cr:esf(H.p(l*caz,cel,.985),(cr*1.15,cr*.8,cr*.16),mat(boch,.7,.3,0,.3),H.rot(l*caz,cel))
    if FEM:FEM[0](H)
    G=F or H
    if boca:
        tubo([G.p(baz+a,bel-9*(1-(a/22)**2),1.012)for a in range(-22,23,4)],.026,mat(cor_boca,.4,0,.3,0))
