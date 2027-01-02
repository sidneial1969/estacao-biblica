# Estação Bíblica

Estação de jogos bíblicos para a família e os amigos: A Testemunha Falsa, A Caravana, No Lugar Dele, O Cofre do Escriba, Linha do Tempo Muda, A Cena que se Desfaz, Siga a Nuvem e A Voz do Pastor.

Jogar: https://sidneial1969.github.io/estacao-biblica/

- **Com a TV:** a cena fica na tela grande e cada um joga com o próprio celular, pelo QR Code.
- **Só online:** sem TV, com um anfitrião, cada um de onde estiver.
- **Num aparelho só:** passando de mão em mão.
- Três níveis (Crianças, Família e Mestre), e ajuda extra para quem entra como criança.

- **Estação das Crianças:** brincadeiras de tocar, formas, pintura, sombras, pares e 16 historinhas da Bíblia, a partir de 2 anos (`pequeninos.js`; figuras 3D em `modelo3d/pequeninos`).

Arquivos: `textos-pt.js` (histórias e perguntas), `jogos.js` (regras), `exemplos.js` (telas de exemplo das instruções), `musica.js` (trilhas próprias, tocadas pelo navegador), `arte.js` (cenários), `icones.js` (silhuetas), `estacao.js` (telas e ligação entre aparelhos).

Idiomas: português e inglês. A pasta `en/` é gerada a partir dos arquivos em português por `idiomas/gera_en.js`, com as traduções guardadas em `idiomas/`. Não edite `en/` à mão. Versículos em português: Bíblia Livre, com revisão nossa. Em inglês: King James Version e Berean Standard Bible, ambas de domínio público.

Desenvolvimento: Sidnei de Almeida

mqtt.min.js: MQTT.js 5.18.1 (licença MIT), usado para ligar os celulares. Silhuetas: game-icons.net (Lorc, Delapouite e colaboradores), CC BY 3.0. Desenhos de colorir: figuras 3D próprias, montadas por `modelo3d/pequeninos/pinta3d.py` e `modelo3d/pintar/monta.py`.

Narração da parte infantil: em português, as vozes de Sidnei e Denise, clonadas e geradas por eles no ElevenLabs pela página `gravador/`, com o som original, sem tratamento; em inglês, o Kokoro-82M (hexgrad, licença Apache 2.0), por `idiomas/gera_voz.py`, que grava só o que falta. Os arquivos ficam em `peq/voz/` e a lista em `peq/vozes.js`.

Músicas (`mus/`): catálogo do FreePD, em domínio público (CC0). Lista e autores em `mus/CREDITOS.md`. Sem internet, toca a música feita em `musica.js`.

Aberturas dos jogos com voz (`vozes/`): geradas pelo casal no ElevenLabs, na página `gravador/`, com o roteiro de interpretação de `gravador/aberturas.js`. Enquanto não houver gravação, o aparelho lê.

Sons dos animais (`peq/som/`), todos gravações reais de uso livre, cortadas e com o volume acertado:

- ovelha, vaca, pato e jumento: Joseph Sardin, [BigSoundBank](https://bigsoundbank.com) 2343, 2383, 0276 e 1550 (CC0)
- gato: "cat meow", de tuberatanka, [Freesound 110011](https://freesound.org/people/tuberatanka/sounds/110011/) (CC0)
- leão: "Lion raring-sound1TamilNadu178", de தகவலுழவன், Wikimedia Commons (domínio público)
- elefante: "Elephant voice - trumpeting", de தகவலுழவன், Wikimedia Commons (CC0)
- camelo: "Camel Groan", de craigsmith, editado por AntumDeluge, OpenGameArt (CC0)
- urso: "R19-13-Bear Roaring", de craigsmith, [Freesound 479825](https://freesound.org/people/craigsmith/sounds/479825/) (CC0)
- cachorro: "Dog Barking", de Jace, [Freesound 155312](http://www.freesound.org/people/Jace/sounds/155312/) (CC0)
- passarinho: "Song thrush", de urupin, [Freesound 122616](http://www.freesound.org/people/urupin/sounds/122616/) (CC0)
