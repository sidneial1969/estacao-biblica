# corta as margens das figuras, grava em webp e anota as medidas para o jogo
import os,json,re,sys;from PIL import Image
sys.path.insert(0,'.')
G='g/';O='/home/claude/estacao-biblica/peq/';os.makedirs(O,exist_ok=True);M={}
src=open('bichos.py').read();CAM=eval(re.search(r'^CAM=(\{.*\})$',src,re.M)[1])
L=sorted(f[:-4]for f in os.listdir(G)if f.endswith('.png')and not f.endswith('_p.png'))
if sys.argv[1:]:L=[n for n in L if n in sys.argv[1:]];M=json.loads(open(O+'medidas.js').read().split('PEQ_MEDIDAS=')[1].strip().rstrip(';'))  # só as figuras pedidas
def cx(im):return im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox()
for n in L:
    im=Image.open(G+n+'.png')
    if n=='quarto':
        for y in range(537,552):im.paste(im.crop((720,y+16,1080,y+17)),(720,y))
        im.convert('RGB').save(O+n+'.webp',quality=84,method=6);continue
    im=im.convert('RGBA');W,H=im.size
    if n.startswith('campo')or n.startswith('onda'):im.save(O+n+'.webp',quality=82,method=6);continue
    b=cx(Image.open(G+'jose.png').convert('RGBA')if n=='tunica_m'else im)
    if 'voa'in n:q=[cx(Image.open(G+n[:-1]+str(k)+'.png').convert('RGBA'))for k in(1,2,3)];b=(min(x[0]for x in q),min(x[1]for x in q),max(x[2]for x in q),max(x[3]for x in q))
    if 'voa'in n:
        if n[-1]=='1':
            q=[Image.open(G+n[:-1]+k+'.png').convert('RGBA').crop(b)for k in'1232'];t=Image.new('RGBA',(4*(b[2]-b[0]),b[3]-b[1]))
            for i,x in enumerate(q):t.paste(x,(i*(b[2]-b[0]),0))
            t.save(O+n[:-1]+'.webp',quality=86,method=6);k=CAM.get(n)[1]/W;M[n[:-1]]=[b[2]-b[0],b[3]-b[1],round(((b[0]+b[2])/2-W/2)*k,4),round((b[2]-b[0])*k,4),round(CAM[n][0]+(H/2-b[3])*k,4)]
        for x in(O+n+'.webp',):
            if os.path.exists(x):os.remove(x)
        continue
    c=im.crop(b);c.save(O+n+'.webp',quality=86,method=6)
    z,l=CAM.get(n.removesuffix('_f'),(1.35,3.3))[:2];k=l/W;M[n]=[b[2]-b[0],b[3]-b[1],round(((b[0]+b[2])/2-W/2)*k,4),round((b[2]-b[0])*k,4),round(z+(H/2-b[3])*k,4)]
    if os.path.exists(G+n+'_p.png'):Image.open(G+n+'_p.png').convert('RGBA').crop(b).save(O+n+'_p.webp',quality=86,method=6)
if os.path.exists(O+'ovelha.webp'):c=Image.open(O+'ovelha.webp');c.thumbnail((200,200));c.save(O+'capa.webp',quality=88)
open(O+'medidas.js','w').write('// largura, altura e medidas do modelo 3D de cada figura (gerado por corta.py)\nself.PEQ_MEDIDAS='+json.dumps(M,separators=(',',':'))+';\n');print(len(M),sum(os.path.getsize(O+f)for f in os.listdir(O))//1024,'KB')
