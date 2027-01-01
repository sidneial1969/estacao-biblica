# Figuras para o jogo de Pintar: imagem colorida + mapa das partes (uma cor chapada para cada material).
#   python3 pinta3d.py 900 28 ovelha arca ...   -> /home/claude/dev/peq/p3/<nome>.png, <nome>_id.png, <nome>.json
import sys,json,os,bpy
import bichos as B
from base import *
D='/home/claude/dev/peq/p3/';os.makedirs(D,exist_ok=True)
# cores de verdade para o que era colorido de brinquedo
RECOR={'corvo':{'#5cb6ff':'#2c2d38','#fff3df':'#2d2e39','#ffab2e':'#55504e','#ff8d8d':'#2c2d38','#5b2a20':'#15151a'},'borboleta':{'#ff8fc7':'#f0801e','#ffd34d':'#ffd34d','#5b3a6b':'#3b2620'}}
SEM_ROSTO={'estrela','nuvem','sol'};ROSTO=B.rosto
def hexa(c):return'#'+''.join('%02x'%round(255*(x*12.92 if x<=.0031308 else 1.055*x**(1/2.4)-.055))for x in c[:3])
def monta(n,ids):
    B.zera();m='passarinho'if n=='corvo'else n;B.rosto=(lambda*a,**k:None)if n in SEM_ROSTO else(lambda*a,**k:ROSTO(*a,**{**k,'branco':True,'boca':False}))if n=='corvo'else ROSTO;getattr(B,m)(0)
    for k in bpy.data.materials if n in RECOR else():
        b=k.node_tree.nodes['Principled BSDF'].inputs;h=hexa(b['Base Color'].default_value);R=RECOR[n]
        if h in R:v=srgb(R[h]);b['Base Color'].default_value=v;b['Emission Color'].default_value=v
    B.luzes();z,l,cx=(*B.CAM.get(m,(1.35,3.3)),0)[:3];B.camera((cx,0,z),12,az=-38 if m=='camelo'or n=='corvo'else 0 if m in B.RETO else -14,el=7 if m!='arca'else 6,esc=l)
    if not ids:return
    if ids==2:  # cada peça do modelo com uma cor, para o contorno de dentro
        dono={c:o.name for o in bpy.data.objects for c in o.get('caps',[])};num={}
        for o in list(bpy.data.objects):
            if o.type not in('MESH','CURVE'):continue
            i=num.setdefault(dono.get(o.name,o.name),len(num)%215+1);k=bpy.data.materials.new('i');k.use_nodes=True;nt=k.node_tree;nt.nodes.clear();e=nt.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=(i%6/5,i//6%6/5,i//36/5,1);u=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(e.outputs[0],u.inputs[0])
            if o.data.users>1:o.data=o.data.copy()
            if not len(o.data.materials):o.data.materials.append(k)
            for j in range(len(o.data.materials)):o.data.materials[j]=k
        return
    K=[]
    for k in bpy.data.materials:
        nt=k.node_tree;b=nt.nodes['Principled BSDF'].inputs;h=hexa(b['Base Color'].default_value)
        if h not in K:K.append(h)
        i=K.index(h)+1;nt.nodes.clear();e=nt.nodes.new('ShaderNodeEmission');e.inputs[0].default_value=((i%4)/3,(i//4%4)/3,(i//16%4)/3,1);o=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(e.outputs[0],o.inputs[0])
    return K
if __name__=='__main__':
    t,am=int(sys.argv[1]),int(sys.argv[2])
    for n in sys.argv[3:]:
        try:
            if am>0:monta(n,0);B.render(D+n+'.png',t,t,am)
            q='_id'if am>=0 else'_ob';K=monta(n,1 if am>=0 else 2);s=C.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=1;s.cycles.use_adaptive_sampling=False;s.cycles.use_denoising=False;s.cycles.pixel_filter_type='BOX';s.cycles.filter_width=.01;s.cycles.max_bounces=0;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=t;s.view_settings.view_transform='Raw';s.view_settings.exposure=0;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.filepath=D+n+q+'.png';bpy.ops.render.render(write_still=True)
            K and json.dump(K,open(D+n+'.json','w'))
        except Exception:
            import traceback;print('FALHOU',n);traceback.print_exc()
