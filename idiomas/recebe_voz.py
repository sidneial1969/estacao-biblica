# Põe no jogo as vozes geradas no gravador: python3 recebe_voz.py vozes-estacao.zip
import sys,os,io,json,zipfile,subprocess,numpy as np
import gera_voz as G
z=zipfile.ZipFile(sys.argv[1]);J=json.loads(z.read('falas.json'));T={l:{G.ident(t)for t in G.falas(l)}for l in('pt','en')};n=0
for k in J:
    l,i=k.split('/')
    if l not in T or i not in T[l]:print('não é mais usada:',J[k]['fala']);continue
    open(G.R+k+'.mp3','wb').write(z.read(k+'.mp3'));n+=1 # som original, sem mexer no volume
G.lista();print(n,'falas no lugar')
