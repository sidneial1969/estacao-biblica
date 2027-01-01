# Põe no jogo as vozes geradas no gravador: python3 recebe_voz.py vozes-estacao.zip
import sys,os,io,json,zipfile,subprocess,numpy as np
import gera_voz as G
z=zipfile.ZipFile(sys.argv[1]);J=json.loads(z.read('falas.json'));T={l:{G.ident(t)for t in G.falas(l)}for l in('pt','en')};n=0
for k in J:
    l,i=k.split('/')
    if l not in T or i not in T[l]:print('não é mais usada:',J[k]['fala']);continue
    s=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-f','f32le','-ar','44100','-ac','1','-'],input=z.read(k+'.mp3'),capture_output=True,check=True).stdout,'<f4');s=G.trata(s,44100)
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-c:a','libmp3lame','-b:a','64k',G.R+k+'.mp3'],input=s.astype('<f4').tobytes(),check=True);n+=1
G.lista();print(n,'falas no lugar')
