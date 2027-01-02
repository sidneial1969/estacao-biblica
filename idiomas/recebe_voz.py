# Põe no jogo as vozes geradas no gravador: python3 recebe_voz.py vozes-estacao.zip
import sys,os,io,json,zipfile,subprocess,numpy as np
import gera_voz as G
z=zipfile.ZipFile(sys.argv[1]);J=json.loads(z.read('falas.json'));T={l:{G.ident(t)for t in G.falas(l)}for l in('pt','en')};n=0;D=os.path.join(G.R,'..','..','vozes')
# aberturas dos jogos: pasta vozes/, separada das falas infantis
import re;FA=json.loads(re.search(r'self\.FALAS=(.*);',open(os.path.join(G.R,'..','..','gravador','falas.js')).read())[1]);AB={l:{f[0]for x in FA[l] if x.get('ab') for f in x['falas']}for l in FA}
for k in J:
    l,i=k.split('/')
    if i in AB.get(l,()):
        os.makedirs(f'{D}/{l}',exist_ok=True);open(f'{D}/{k}.mp3','wb').write(z.read(k+'.mp3'));n+=1;continue
    if l not in T or i not in T[l]:print('não é mais usada:',J[k]['fala']);continue
    open(G.R+k+'.mp3','wb').write(z.read(k+'.mp3'));n+=1 # som original, sem mexer no volume
G.lista();open(D+'/lista.js','w').write('// aberturas dos jogos já gravadas (gerado por idiomas/recebe_voz.py)\nself.VOZ_JOGOS='+json.dumps({l:' '.join(sorted(f[:-4]for f in os.listdir(f'{D}/{l}')))if os.path.isdir(f'{D}/{l}')else''for l in('pt','en')})+';\n');print(n,'falas no lugar')
