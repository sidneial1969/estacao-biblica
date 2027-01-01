# Estação Bíblica

Estação de jogos bíblicos para a família e os amigos: A Testemunha Falsa, A Caravana, No Lugar Dele, O Cofre do Escriba, Linha do Tempo Muda, A Cena que se Desfaz, Siga a Nuvem e A Voz do Pastor.

Jogar: https://sidneial1969.github.io/estacao-biblica/

- **Com a TV:** a cena fica na tela grande e cada um joga com o próprio celular, pelo QR Code.
- **Só online:** sem TV, com um anfitrião, cada um de onde estiver.
- **Num aparelho só:** passando de mão em mão.
- Três níveis (Crianças, Família e Mestre), e ajuda extra para quem entra como criança.

- **Estação das Crianças:** brincadeiras de tocar, formas, pintura, sombras, pares e 15 historinhas da Bíblia, a partir de 1 ano e meio (`pequeninos.js`; figuras 3D em `modelo3d/pequeninos`).

Arquivos: `textos-pt.js` (histórias e perguntas), `jogos.js` (regras), `exemplos.js` (telas de exemplo das instruções), `musica.js` (trilhas próprias, tocadas pelo navegador), `arte.js` (cenários), `icones.js` (silhuetas), `estacao.js` (telas e ligação entre aparelhos).

Idiomas: português e inglês. A pasta `en/` é gerada a partir dos arquivos em português por `idiomas/gera_en.js`, com as traduções guardadas em `idiomas/`. Não edite `en/` à mão. Versículos em português: Bíblia Livre, com revisão nossa. Em inglês: King James Version e Berean Standard Bible, ambas de domínio público.

Desenvolvimento: Sidnei de Almeida

mqtt.min.js: MQTT.js 5.18.1 (licença MIT), usado para ligar os celulares. Silhuetas: game-icons.net (Lorc, Delapouite e colaboradores), CC BY 3.0. Desenhos de colorir: figuras 3D próprias, montadas por `modelo3d/pequeninos/pinta3d.py` e `modelo3d/pintar/monta.py`.

Narração da parte infantil: gravada com o Kokoro-82M (hexgrad, licença Apache 2.0) por `idiomas/gera_voz.py`. Os arquivos ficam em `peq/voz/` e a lista em `peq/vozes.js`. Depois de mudar alguma fala, rode o programa de novo: ele grava só o que falta.
