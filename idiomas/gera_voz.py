# Grava a narração da parte infantil com o Kokoro-82M (modelo de voz aberto, licença Apache 2.0) e monta peq/vozes.js.
#   NODE_PATH=... python3 gera_voz.py pt|en|lista     só grava o que falta; apaga o que não é mais usado
import sys,os,json,subprocess,numpy as np
A=os.path.dirname(os.path.abspath(__file__));R=A+'/../peq/voz/';K=os.environ.get('KOKORO','/home/claude/dev/voz/')
VOZ={'pt':('pf_dora','pt-br',.88),'en':('af_heart','en-us',.86)}
# como a voz deve ler o que a escrita não deixa claro
LE={'pt':{},'en':{}}
def ident(t):
    import unicodedata;h=2166136261
    for c in unicodedata.normalize('NFC',t):h^=ord(c);h=h*16777619&0xffffffff
    d='';
    while h:h,r=divmod(h,36);d='0123456789abcdefghijklmnopqrstuvwxyz'[r]+d
    return d or'0'
def falas(l):return[t for t in json.loads(subprocess.check_output(['node',A+'/falas.js',l]))if t[0]!=' ']
def trata(s,r):
    s=np.asarray(s,float);j=int(r*.02);e=np.sqrt(np.convolve(s**2,np.ones(j)/j,'same'));v=np.flatnonzero(e>.006)
    s=s[max(0,v[0]-int(r*.04)):v[-1]+int(r*.12)].copy();e=np.sqrt(np.convolve(s**2,np.ones(j)/j,'same'));s*=10**(-15/20)/np.sqrt((s[e>.02]**2).mean())
    m=abs(s)>.6;s[m]=np.sign(s[m])*(.6+.34*np.tanh((abs(s[m])-.6)/.34));n=int(r*.008);s[:n]*=np.linspace(0,1,n);n=int(r*.05);s[-n:]*=np.linspace(1,0,n);return s
def grava(l):
    os.makedirs(R+l,exist_ok=True);T={ident(t):t for t in falas(l)};F=[i for i in T if not os.path.exists(R+f'{l}/{i}.mp3')]
    for f in os.listdir(R+l):
        if f[:-4]not in T:os.remove(R+l+'/'+f)
    if not F:return print(l,len(T),'tudo gravado')
    from kokoro_onnx import Kokoro;k=Kokoro(K+'kokoro-v1.0.onnx',K+'voices-v1.0.bin');v,g,x=VOZ[l]
    for n,i in enumerate(F):
        s,r=k.create(LE[l].get(T[i],T[i]),voice=v,speed=x,lang=g);s=trata(s,r)
        subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(r),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','56k',R+f'{l}/{i}.mp3'],input=s.astype('<f4').tobytes(),check=True)
        if n%50==0:print(l,n,len(F),flush=True)
def lista():open(R+'../vozes.js','w').write('// falas gravadas da parte infantil (gerado por idiomas/gera_voz.py)\nself.PEQ_VOZES='+json.dumps({l:' '.join(sorted(f[:-4]for f in os.listdir(R+l)if f.endswith('.mp3')))for l in VOZ})+';\n')
if __name__=='__main__':
    for l in sys.argv[1:]:grava(l)if l!='lista'else lista()
    print('pronto')
