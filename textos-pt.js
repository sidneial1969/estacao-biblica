// Conteúdo dos jogos em português. Para o inglês, basta criar textos-en.js com esta mesma estrutura.
// Os fatos estão contados com palavras próprias; a referência diz onde conferir em qualquer tradução.
// Nível: 1 = Crianças, 2 = Família, 3 = Mestre
self.TXT={

/* ---------- Exemplos ---------- histórias usadas só nas instruções, nunca nas partidas */
exemplo:{
testemunha:[{t:'O bebê no cesto',r:'Êxodo 2',i:'manjedoura',v:[['A mãe escondeu o bebê durante três meses.','Êxodo 2:2'],['O cesto foi coberto com betume e piche.','Êxodo 2:3']],f:[['Quem achou o cesto foi um pescador.','Foi a filha do faraó.','Êxodo 2:5'],['Quem achou o cesto foi um pescador.','Foi a filha do faraó.','Êxodo 2:5'],['Quem achou o cesto foi um pescador.','Foi a filha do faraó.','Êxodo 2:5']]}],
caravana:[{t:'De Nazaré a Belém',r:'Lucas 2',i:'camel',p:[{n:'Nazaré'},{n:'Estrada',r:'Lucas 2:4-5',x:'A viagem é longa, e está escurecendo. O que a caravana faz?',c:[['Parar juntos e descansar',0,0,1,'Todos descansam, e ninguém fica para trás.'],['Cada um seguir no seu ritmo',-1,0,-1,''],['Voltar para casa',-1,-1,-1,'']],b:'José foi de Nazaré a Belém com Maria, para o recenseamento.',q:[['Para que cidade José e Maria foram?',['Belém','Roma','Jericó'],'Lucas 2:4'],['Para que cidade José e Maria foram?',['Belém','Roma','Jericó'],'Lucas 2:4'],['Para que cidade José e Maria foram?',['Belém','Roma','Jericó'],'Lucas 2:4']]},{n:'Belém'}]}],
lugar:[{n:2,x:'Um anjo aparece e diz que Deus tem uma missão enorme para você.',c:['Aceito, mesmo sem entender tudo','Peço um tempo para pensar','Digo que é melhor chamar outra pessoa'],a:0,q:['Maria','Marta','Ester','Raquel'],b:'Maria respondeu que era serva do Senhor e aceitou.',r:'Lucas 1:26-38',i:'angel-outfit'}],
cofre:{t:'num',ans:'473',sy:['scroll-unfurled','harp','shepherds-crook'],cl:[{i:'scroll-unfurled',q:'Quantos Evangelhos há na Bíblia?',r:'Mateus, Marcos, Lucas e João'},{i:'harp',q:'Quantas vezes por dia o salmista louvava a Deus?',r:'Salmo 119:164'},{i:'shepherds-crook',q:'Quantas cruzes havia no Calvário?',r:'Lucas 23:33'}]},
cena:[{t:'Zaqueu',r:'Lucas 19:1-10',h:['#ffd08a','#5a3a1a'],e:[[1,'fruit-tree','Árvore',1,'Zaqueu subiu numa árvore para ver Jesus.','Lucas 19:4'],[1,'house','Casa de Zaqueu',1,'Jesus quis ficar na casa dele.','Lucas 19:5'],[1,'sheep','Rebanho',0,'Nenhum rebanho aparece no relato.','Lucas 19'],[1,'crown','Rei',0,'Nenhum rei aparece nessa cena.','Lucas 19:1-10']]}]},

/* ---------- Aberturas ---------- a história contada (e narrada) antes de cada jogo; i: desenho */
abertura:{
testemunha:{i:'gavel',t:'Por que a testemunha falsa?',p:['Em Israel, muitos casos eram julgados na porta da cidade, diante dos anciãos.','A Lei pedia duas ou três testemunhas, e um dos Dez Mandamentos proíbe o falso testemunho.','Hoje a porta da cidade é aqui. Cada um de vocês viu um pedaço da história, mas um dos relatos está errado. Descubram qual!'],r:'Deuteronômio 19:15; Êxodo 20:16'},
caravana:{i:'camel',t:'Por que uma caravana?',p:['Nos tempos da Bíblia, viajar sozinho era perigoso: havia deserto, sede e ladrões.','Por isso as pessoas iam em grupo. A família de Jesus também voltou de Jerusalém numa caravana.','Agora é a vez de vocês. Cuidem da água, do pão e da fé, e decidam juntos: ninguém fica para trás.'],r:'Lucas 2:44'},
lugar:{i:'drama-masks',t:'Por que no lugar dele?',p:['Quando lemos a Bíblia, já sabemos como a história termina. Quem viveu aquilo não sabia.','Eles sentiram medo, dúvida e pressa, e mesmo assim precisaram escolher.','Subam ao palco e respondam com sinceridade: no lugar deles, o que vocês fariam?'],r:''},
cofre:{i:'scroll-quill',t:'Por que o cofre do escriba?',p:['Antes da imprensa, cada livro era copiado à mão. Entre o povo de Israel, os escribas copiavam as Escrituras e ensinavam a Lei. Esdras foi um deles.','No nosso jogo, um velho escriba guardou um rolo precioso atrás de três trancas. Só quem conhece a Palavra consegue abrir.','As pistas estão espalhadas entre vocês, e o tempo é curto. Peguem uma Bíblia e ajudem o escriba a abrir o cofre!'],r:'Esdras 7:6, 10'},
linha:{i:'hourglass',t:'Por que uma linha do tempo muda?',p:['A Bíblia foi escrita ao longo de muitos séculos, por dezenas de pessoas, e conta uma história só, do Gênesis ao Apocalipse.','O tempo não fala, mas põe cada coisa no seu lugar.','Façam como ele: coloquem os acontecimentos em ordem, em silêncio. Só valem os gestos!'],r:'Eclesiastes 3:1'},
cena:{i:'shepherds-crook',t:'Por que a cena se desfaz?',p:['Muita coisa que imaginamos das histórias bíblicas veio de pinturas, presépios e filmes, e não do texto.','Em Bereia, as pessoas foram elogiadas porque conferiam nas Escrituras tudo o que ouviam.','Montem a cena neste teatro de sombras. Quando a luz da Palavra acender, só vai ficar o que está escrito.'],r:'Atos 17:11'}},

/* ---------- A Testemunha Falsa ----------
   v: detalhes verdadeiros [texto, referência]
   f: um detalhe falso por nível [texto, como foi de verdade, referência, nº do verdadeiro que o contradiz e por isso fica fora] */
testemunha:[
{t:'Davi e Golias',r:'1 Samuel 17',i:'sling',v:[
['Golias desafiou o exército de Israel durante 40 dias.','1 Samuel 17:16'],
['Davi foi ao acampamento levar comida para os irmãos.','1 Samuel 17:17-18'],
['Davi vestiu a armadura de Saul, mas a tirou.','1 Samuel 17:38-39'],
['Davi escolheu cinco pedras lisas no ribeiro.','1 Samuel 17:40'],
['Davi já tinha enfrentado um leão e um urso.','1 Samuel 17:34-36'],
['Um escudeiro caminhava na frente de Golias.','1 Samuel 17:7'],
['A pedra acertou a testa do gigante.','1 Samuel 17:49']],f:[
['Davi venceu Golias com arco e flecha.','Davi usou uma funda e uma pedra.','1 Samuel 17:50',6],
['Davi cortou a cabeça do gigante com a própria espada.','Davi não tinha espada: usou a do próprio Golias.','1 Samuel 17:50-51'],
['O irmão mais velho de Davi o incentivou a lutar.','Eliabe, o mais velho, ficou irritado com Davi.','1 Samuel 17:28']]},
{t:'Daniel na cova dos leões',r:'Daniel 6',i:'lion',v:[
['Daniel orava três vezes por dia.','Daniel 6:10'],
['As janelas de Daniel davam para o lado de Jerusalém.','Daniel 6:10'],
['Uma pedra tapou a entrada da cova, e o rei a selou com seu anel.','Daniel 6:17'],
['O rei passou a noite sem comer e sem conseguir dormir.','Daniel 6:18'],
['O rei correu até a cova bem cedo.','Daniel 6:19'],
['O decreto do rei valia por 30 dias.','Daniel 6:7'],
['O rei tentou livrar Daniel até o pôr do sol.','Daniel 6:14']],f:[
['Daniel lutou com os leões e venceu.','Deus mandou um anjo que fechou a boca dos leões.','Daniel 6:22'],
['O rei dessa história era Nabucodonosor.','O rei era Dario.','Daniel 6:1, 9'],
['Daniel ficou três noites na cova.','Foi uma noite só: o rei voltou na manhã seguinte.','Daniel 6:18-19',4]]},
{t:'Jonas e o grande peixe',r:'Jonas 1 a 4',i:'sperm-whale',v:[
['Jonas embarcou no porto de Jope para fugir.','Jonas 1:3'],
['Jonas dormia no porão enquanto a tempestade caía.','Jonas 1:5'],
['Os marinheiros lançaram sortes, e a sorte caiu em Jonas.','Jonas 1:7'],
['O próprio Jonas disse que o jogassem ao mar.','Jonas 1:12'],
['Jonas ficou três dias e três noites dentro do peixe.','Jonas 1:17'],
['Em Nínive, até os animais foram cobertos com pano de saco.','Jonas 3:8'],
['Um verme atacou a planta que dava sombra a Jonas.','Jonas 4:6-7']],f:[
['Jonas obedeceu na primeira vez e foi direto para Nínive.','Jonas fugiu num navio que ia para Társis.','Jonas 1:3',0],
['Os marinheiros jogaram Jonas no mar sem tentar mais nada.','Antes, eles remaram com força para voltar à terra.','Jonas 1:13'],
['Jonas ficou muito feliz quando Nínive foi poupada.','Jonas ficou bravo com isso.','Jonas 4:1']]},
{t:'A arca de Noé',r:'Gênesis 6 a 9',i:'sail',v:[
['A arca foi coberta com betume por dentro e por fora.','Gênesis 6:14'],
['A arca tinha três andares.','Gênesis 6:16'],
['Choveu durante 40 dias e 40 noites.','Gênesis 7:12'],
['Noé tinha 600 anos quando o dilúvio veio.','Gênesis 7:6'],
['Foi o Senhor quem fechou a porta da arca.','Gênesis 7:16'],
['Noé soltou um corvo.','Gênesis 8:7'],
['A pomba voltou com uma folha nova de oliveira.','Gênesis 8:11']],f:[
['As aves ficaram de fora, porque podiam voar.','As aves também entraram na arca.','Gênesis 7:8-9'],
['De todos os animais entrou só um casal.','Dos animais limpos entraram sete de cada (ou sete pares, conforme a tradução).','Gênesis 7:2'],
['As águas começaram a baixar logo depois dos 40 dias de chuva.','As águas dominaram a terra por 150 dias.','Gênesis 7:24']]},
{t:'A coragem de Ester',r:'Ester 2 a 7',i:'queen-crown',v:[
['Ester foi criada por Mardoqueu.','Ester 2:7'],
['Ester guardou segredo sobre o povo a que pertencia.','Ester 2:10'],
['Entrar no pátio do rei sem ser chamado podia custar a vida.','Ester 4:11'],
['Ester pediu que todos jejuassem por três dias.','Ester 4:16'],
['Numa noite sem sono, o rei mandou ler o livro das crônicas.','Ester 6:1'],
['Hamã teve que conduzir Mardoqueu a cavalo pela cidade.','Ester 6:11'],
['O rei estendeu o cetro de ouro para Ester.','Ester 5:2']],f:[
['Ester contou no primeiro dia que era judia.','Ela não contou, porque Mardoqueu pediu segredo.','Ester 2:10',1],
['Ester fez seu pedido ao rei logo no primeiro banquete.','Ela esperou: só pediu no segundo banquete.','Ester 5:7-8; 7:1-3'],
['Mardoqueu era irmão de Ester.','Eram primos: Ester era filha do tio dele.','Ester 2:7']]},
{t:'Paulo e Silas na prisão',r:'Atos 16',i:'manacles',v:[
['Paulo e Silas foram açoitados com varas antes de serem presos.','Atos 16:22-23'],
['Os pés deles ficaram presos no tronco.','Atos 16:24'],
['Perto da meia-noite, eles oravam e cantavam.','Atos 16:25'],
['Um terremoto abriu todas as portas da prisão.','Atos 16:26'],
['O carcereiro pensou que os presos tinham fugido.','Atos 16:27'],
['O carcereiro lavou as feridas de Paulo e Silas.','Atos 16:33'],
['Paulo e Silas eram cidadãos romanos.','Atos 16:37']],f:[
['Quando as portas se abriram, eles correram para fugir.','Todos ficaram ali, e Paulo acalmou o carcereiro.','Atos 16:28'],
['Isso aconteceu na cidade de Roma.','Foi em Filipos, na Macedônia.','Atos 16:12'],
['O carcereiro foi batizado uma semana depois.','Ele e os seus foram batizados naquela mesma noite.','Atos 16:33',5]]},
{t:'As muralhas de Jericó',r:'Josué 2 e 6',i:'trumpet',v:[
['Sete sacerdotes levavam sete trombetas de chifre.','Josué 6:4'],
['Durante seis dias, o povo deu uma volta por dia.','Josué 6:3'],
['No sétimo dia, foram sete voltas.','Josué 6:4'],
['O povo andou em silêncio até receber a ordem de gritar.','Josué 6:10'],
['A arca da aliança acompanhou as voltas.','Josué 6:6-8'],
['Raabe e sua família foram salvas.','Josué 6:25'],
['Um cordão vermelho marcava a janela de Raabe.','Josué 2:18, 21']],f:[
['O povo derrubou o muro com martelos.','O muro caiu quando o povo gritou.','Josué 6:20'],
['Eles deram sete voltas em todos os dias.','Uma volta nos seis primeiros dias e sete só no último.','Josué 6:3-4',1],
['Os sacerdotes das trombetas iam atrás da arca.','Eles iam à frente da arca.','Josué 6:8']]},
{t:'Elias no monte Carmelo',r:'1 Reis 18',i:'fire-bowl',v:[
['Havia 450 profetas de Baal contra um profeta do Senhor.','1 Reis 18:22'],
['Os profetas de Baal clamaram da manhã até o meio-dia.','1 Reis 18:26'],
['Elias zombou: talvez o deus deles estivesse dormindo.','1 Reis 18:27'],
['Elias usou doze pedras no altar.','1 Reis 18:31'],
['Elias mandou derramar água três vezes sobre a lenha.','1 Reis 18:33-34'],
['O fogo secou até a água que estava na valeta.','1 Reis 18:38'],
['Depois apareceu uma nuvem pequena como a mão de um homem.','1 Reis 18:44']],f:[
['Elias acendeu a lenha com uma tocha.','O fogo do Senhor caiu sobre o altar.','1 Reis 18:38',5],
['Elias pediu que secassem bem a lenha antes de orar.','Ele fez o contrário: mandou molhar tudo.','1 Reis 18:33-34',4],
['O servo de Elias viu a nuvem na terceira vez que foi olhar.','Foi só na sétima vez.','1 Reis 18:43-44']]},
{t:'José vendido pelos irmãos',r:'Gênesis 37',i:'robe',v:[
['O pai deu a José uma túnica especial.','Gênesis 37:3'],
['José sonhou com feixes de trigo que se curvavam.','Gênesis 37:7'],
['José sonhou com o sol, a lua e onze estrelas.','Gênesis 37:9'],
['Rúben queria salvar José e devolvê-lo ao pai.','Gênesis 37:21-22'],
['A cisterna estava vazia, sem água.','Gênesis 37:24'],
['José foi vendido por vinte peças de prata.','Gênesis 37:28'],
['Os irmãos mancharam a túnica com sangue de bode.','Gênesis 37:31']],f:[
['Os irmãos fizeram festa quando ouviram os sonhos de José.','Eles o odiaram ainda mais por causa dos sonhos.','Gênesis 37:8'],
['José foi vendido por trinta peças de prata.','Foram vinte. Trinta foi o preço pago a Judas por Jesus.','Gênesis 37:28; Mateus 26:15',5],
['Foi Rúben quem deu a ideia de vender José.','A ideia foi de Judá.','Gênesis 37:26-27',3]]},
{t:'Cinco pães e dois peixes',r:'João 6',i:'bread',v:[
['Um menino tinha cinco pães e dois peixinhos.','João 6:9'],
['Os pães eram feitos de cevada.','João 6:9'],
['Eram uns cinco mil homens, sem contar mulheres e crianças.','Mateus 14:21'],
['Havia muita relva no lugar onde o povo se sentou.','João 6:10'],
['Sobraram doze cestos cheios.','João 6:13'],
['Filipe disse que duzentos denários de pão não bastariam.','João 6:7'],
['O povo se sentou em grupos de cem e de cinquenta.','Marcos 6:40']],f:[
['A comida acabou, e muita gente ficou com fome.','Todos comeram até ficar satisfeitos.','João 6:11-12',4],
['Sobraram sete cestos cheios.','Foram doze. Sete sobraram em outra ocasião, com quatro mil homens.','João 6:13; Mateus 15:37-38',4],
['Foi Filipe quem falou do menino com os pães.','Foi André, irmão de Simão Pedro.','João 6:8-9',5]]}],

/* ---------- A Caravana ----------
   c: escolhas, a certa primeiro [texto, água, pão, fé, o que aconteceu com a caravana]; b: o que a Bíblia conta; q: uma pergunta por nível, certa primeiro */
caravana:[
{t:'Do Egito a Canaã',r:'Êxodo a Josué',i:'camel',p:[
{n:'Mar Vermelho',r:'Êxodo 14',x:'O mar está à frente e os carros do faraó vêm atrás. A caravana entra em pânico.',c:[
['Ficar firme e avançar quando Deus mandar',0,0,2,'Vocês atravessam com o coração cheio de coragem.'],
['Voltar e pedir perdão ao faraó',0,1,-2,'Ganham um pouco de pão, mas a esperança murcha.'],
['Procurar um desvio pela praia',-1,-1,0,'O desvio cansa todo mundo e não leva a lugar nenhum.']],
b:'Moisés disse ao povo que não tivesse medo. Deus abriu o mar, e Israel passou em terra seca.',q:[
['O que Moisés estendeu sobre o mar?',['A mão','Um tapete','Uma rede'],'Êxodo 14:21'],
['O que soprou a noite toda e fez o mar recuar?',['Um forte vento do leste','Uma chuva de pedras','Um vento do norte'],'Êxodo 14:21'],
['Quantos carros escolhidos o faraó levou, além dos outros?',['600','300','1.000'],'Êxodo 14:7']]},
{n:'Mara',r:'Êxodo 15',x:'Depois de três dias sem água, vocês acham uma fonte. Mas a água é amarga!',c:[
['Orar e esperar a orientação de Deus',2,0,1,'A água fica boa, e todos bebem.'],
['Reclamar com o líder',0,0,-1,'A sede continua, e o clima fica pesado.'],
['Beber assim mesmo',1,-1,0,'Mata a sede, mas ninguém consegue comer depois.']],
b:'O povo reclamou, Moisés clamou a Deus e lançou na água um pedaço de madeira. A água ficou doce.',q:[
['Como era o gosto da água de Mara?',['Amarga','Doce','Salgada'],'Êxodo 15:23'],
['O que Moisés jogou na água?',['Madeira','Sal','Uma pedra'],'Êxodo 15:25'],
['Quantas fontes havia em Elim, a parada seguinte?',['12','7','70'],'Êxodo 15:27']]},
{n:'Deserto de Sim',r:'Êxodo 16',x:'A comida acabou. De manhã, algo fino e branco cobre o chão.',c:[
['Colher só o necessário para hoje',0,3,1,'Todos comem, e ninguém passa falta.'],
['Guardar o máximo que puder',0,1,-1,'De manhã, o que sobrou está estragado.'],
['Não tocar: pode fazer mal',0,-1,0,'A fome aperta ainda mais.']],
b:'Era o maná. Quem guardava para o dia seguinte via estragar, menos na véspera do sábado, quando se colhia em dobro.',q:[
['Que nome o povo deu ao pão do céu?',['Maná','Trigo','Fermento'],'Êxodo 16:31'],
['Em que dia se colhia porção dobrada?',['No sexto dia','No primeiro dia','No sétimo dia'],'Êxodo 16:22'],
['O maná tinha gosto de bolo feito com quê?',['Mel','Leite','Figo'],'Êxodo 16:31']]},
{n:'Refidim',r:'Êxodo 17',x:'Os amalequitas atacam. Moisés está no monte, e seus braços estão cansando.',c:[
['Ajudar a sustentar os braços de Moisés',0,-1,2,'Unidos, vocês aguentam até o fim do dia.'],
['Cada um cuidar da própria tenda',-1,-1,-1,'Sozinhos, todos perdem um pouco.'],
['Correr para longe',-2,0,0,'Vocês escapam, mas os odres de água ficam para trás.']],
b:'Arão e Hur seguraram as mãos de Moisés até o pôr do sol, e Josué venceu.',q:[
['Quem lutou no vale enquanto Moisés estava no monte?',['Josué','Davi','Noé'],'Êxodo 17:9-10'],
['Quem ajudou Arão a segurar os braços de Moisés?',['Hur','Calebe','Jetro'],'Êxodo 17:12'],
['Nesse mesmo lugar, de onde saiu água para o povo?',['Da rocha','De um poço antigo','Do rio Jordão'],'Êxodo 17:6']]},
{n:'Monte Sinai',r:'Êxodo 32',x:'Moisés demora a descer do monte. Alguns querem fazer um deus de ouro.',c:[
['Esperar por Moisés com fidelidade',-1,0,2,'A espera é longa, mas vocês continuam firmes.'],
['Entregar os brincos para fazer o ídolo',0,1,-3,'A festa dura pouco, e a culpa pesa muito.'],
['Ficar calado e só olhar',0,0,-1,'Quem se cala também se enfraquece.']],
b:'Arão fez um bezerro de ouro. Moisés desceu, quebrou as tábuas e depois intercedeu pelo povo.',q:[
['Que animal de ouro o povo fez?',['Um bezerro','Um leão','Um camelo'],'Êxodo 32:4'],
['Quantos dias Moisés ficou no monte?',['40','7','12'],'Êxodo 24:18'],
['Que tribo ficou ao lado de Moisés quando ele chamou?',['Levi','Judá','Efraim'],'Êxodo 32:26']]},
{n:'Cades',r:'Números 13 e 14',x:'Os espias voltam: a terra é boa, mas tem gigantes. Em quem acreditar?',c:[
['Em Josué e Calebe: com Deus, dá para vencer',0,1,2,'A caravana recebe uvas e muita coragem.'],
['Nos outros dez: é impossível',-1,-1,-2,'O medo faz o caminho ficar bem mais comprido.'],
['Votar e decidir amanhã',-1,-1,0,'A discussão vira a noite e gasta mantimentos.']],
b:'O povo acreditou nos dez e andou 40 anos no deserto. Só Josué e Calebe, daquela geração, entraram na terra.',q:[
['Que fruta enorme os espias trouxeram?',['Uvas','Bananas','Maçãs'],'Números 13:23'],
['Quantos espias foram ver a terra?',['12','10','7'],'Números 13:2-15'],
['Os espias se sentiram pequenos como que inseto?',['Gafanhoto','Formiga','Abelha'],'Números 13:33']]},
{n:'Rio Jordão',r:'Josué 3 e 4',x:'O Jordão está cheio até as margens. A terra prometida fica do outro lado.',c:[
['Seguir os sacerdotes que levam a arca',1,0,2,'A água para, e vocês passam a pé.'],
['Construir jangadas',0,-2,0,'Dá trabalho e gasta toda a força.'],
['Esperar a época da seca',-1,-2,0,'Os mantimentos vão sumindo enquanto vocês esperam.']],
b:'Quando os pés dos sacerdotes tocaram a água, o rio parou. Israel passou em terra seca.',q:[
['Quem liderava o povo depois de Moisés?',['Josué','Abraão','Pedro'],'Josué 1:1-2'],
['Quantas pedras eles tiraram do rio como lembrança?',['12','10','40'],'Josué 4:3'],
['O que parou de cair depois que o povo comeu os frutos da terra?',['O maná','A chuva','O orvalho'],'Josué 5:12']]}]},
{t:'Paulo rumo a Roma',r:'Atos 27 e 28',i:'sail',p:[
{n:'Sidom',r:'Atos 27',x:'O navio para em Sidom. O centurião Júlio trata Paulo com bondade. O que fazer na parada?',c:[
['Visitar os amigos e aceitar ajuda',1,2,1,'Os irmãos enchem as sacolas de vocês.'],
['Aproveitar para fugir',0,0,-2,'A confiança do centurião quase se perde.'],
['Ficar no navio sozinho',0,-1,0,'O dia passa, e a comida não chega.']],
b:'Júlio deixou Paulo visitar os amigos e receber cuidados.',q:[
['Para qual cidade Paulo estava sendo levado?',['Roma','Belém','Nínive'],'Atos 27:1; 28:14'],
['Que cargo Júlio tinha?',['Centurião','Rei','Pescador'],'Atos 27:1'],
['A quem Paulo tinha apelado para ser julgado?',['A César','A Herodes','Ao Sinédrio'],'Atos 25:11']]},
{n:'Mirra',r:'Atos 27',x:'Em Mirra é preciso trocar de navio. Há um grande, carregado de trigo, que vai para a Itália.',c:[
['Orar juntos e embarcar no navio de trigo',0,2,1,'O grupo sobe a bordo confiante, e pão não vai faltar.'],
['Esperar um navio melhor',-1,-1,0,'Os dias passam, e nenhum navio aparece.'],
['Seguir a pé pela costa',-1,-1,0,'O caminho não acaba nunca, e a comida acaba logo.']],
b:'O centurião achou um navio de Alexandria que ia para a Itália. Ele levava trigo.',q:[
['Em que Paulo viajou?',['Num navio','Num camelo','Numa carruagem'],'Atos 27:2'],
['De que cidade era o navio que seguia para a Itália?',['Alexandria','Atenas','Damasco'],'Atos 27:6'],
['Que companheiro macedônio viajava com Paulo?',['Aristarco','Barnabé','Tito'],'Atos 27:2']]},
{n:'Bons Portos',r:'Atos 27',x:'O tempo está ficando perigoso. Paulo avisa que seguir viagem trará prejuízo.',c:[
['Ouvir Paulo e ficar',1,-1,2,'Vocês descansam e enchem os odres.'],
['Seguir o conselho do piloto',-1,0,-1,'O vento muda, e o arrependimento chega rápido.'],
['Tirar na sorte',0,-1,-1,'Decidir sem pensar abala o grupo.']],
b:'O centurião confiou mais no piloto e no dono do navio do que em Paulo, e eles partiram.',q:[
['Quem avisou que a viagem era perigosa?',['Paulo','Jonas','Um anjo'],'Atos 27:9-10'],
['Em que ilha ficava Bons Portos?',['Creta','Malta','Chipre'],'Atos 27:7-8'],
['Em que porto eles queriam passar o inverno?',['Fênix','Jope','Cesareia'],'Atos 27:12']]},
{n:'A tempestade',r:'Atos 27',x:'O vento é violento, e há dias não se vê sol nem estrelas. O navio pesa demais.',c:[
['Aliviar a carga e confiar na promessa de Deus',0,-1,3,'O navio fica leve, e a esperança volta.'],
['Pegar o bote e abandonar os outros',-2,-1,-1,'O bote é solto antes de vocês chegarem até ele.'],
['Guardar toda a carga',-1,0,-1,'O navio aderna, e a água doce derrama.']],
b:'Um anjo disse a Paulo que ninguém morreria. Só o navio se perderia.',q:[
['Quem apareceu a Paulo de noite, no navio?',['Um anjo','Um pirata','O rei Davi'],'Atos 27:23'],
['Quantas pessoas morreram nesse naufrágio?',['Nenhuma','Três','Doze'],'Atos 27:22, 44'],
['Que nome tinha o vento forte?',['Euroaquilão','Siroco','Áfrico'],'Atos 27:14']]},
{n:'Malta',r:'Atos 28',x:'Vocês chegam molhados à praia. O povo da ilha acende uma fogueira. Falta lenha.',c:[
['Ajudar a juntar gravetos',1,1,1,'Todos se aquecem e dividem o que têm.'],
['Só sentar perto do fogo',0,0,-1,'O fogo quase apaga, e a turma fica chateada.'],
['Explorar a ilha no frio',-1,-1,0,'Vocês voltam com frio e de mãos vazias.']],
b:'Paulo juntou gravetos, e uma víbora se prendeu na mão dele. Ele a sacudiu no fogo e não sofreu mal algum.',q:[
['Que bicho se prendeu na mão de Paulo?',['Uma cobra','Um caranguejo','Um rato'],'Atos 28:3'],
['Quem Paulo curou em Malta?',['O pai de Públio','A sogra de Pedro','O filho do rei'],'Atos 28:7-8'],
['Quantos meses eles ficaram na ilha?',['Três','Um','Doze'],'Atos 28:11']]},
{n:'Praça de Ápio',r:'Atos 28',x:'Roma já está perto. Paulo está cansado, e irmãos de Roma vêm ao encontro de vocês.',c:[
['Parar para abraçar e agradecer a Deus',0,1,2,'O encontro renova todo mundo.'],
['Seguir sem perder tempo',-1,-1,0,'Vocês andam mais rápido, mas chegam esgotados.'],
['Pedir que eles voltem para casa',0,0,-2,'O silêncio na estrada pesa.']],
b:'Ao ver os irmãos, Paulo deu graças a Deus e se animou.',q:[
['O que Paulo fez quando viu os irmãos?',['Agradeceu a Deus','Fugiu','Dormiu'],'Atos 28:15'],
['Em Roma, onde Paulo pôde morar?',['Numa casa, com um soldado de guarda','No palácio de César','Numa cova'],'Atos 28:16, 30'],
['Por quanto tempo Paulo pregou na casa que alugou?',['Dois anos','Seis meses','Sete anos'],'Atos 28:30']]}]},
// rotas da versão 1.2
{t:"Abraão rumo à promessa",r:"Gênesis 12 a 22",i:"star",p:[
{"n": "Harã", "r": "Gênesis 12", "x": "Deus chama Abrão para uma terra que ele ainda não conhece. A família inteira olha para vocês.", "c": [["Partir, confiando em Deus", 0, 0, 2, "Vocês partem sem mapa, mas com uma promessa."], ["Esperar até saber o endereço", -1, -1, 0, "O tempo passa, e o endereço não chega."], ["Voltar para a antiga cidade", 0, 1, -2, "Lá tem comida, mas a promessa fica para trás."]], "b": "Abrão saiu de Harã como Deus tinha mandado, com Sarai e Ló.", "q": [["Para onde Deus mandou Abrão ir?", ["Para uma terra que Ele mostraria", "Para Roma", "Para uma ilha"], "Gênesis 12:1"], ["Quantos anos Abrão tinha quando saiu de Harã?", ["75", "40", "100"], "Gênesis 12:4"], ["Como se chamava o pai de Abrão?", ["Terá", "Naor", "Labão"], "Gênesis 11:31"]]},
{"n": "Siquém", "r": "Gênesis 12", "x": "Vocês chegam à terra prometida, mas já mora gente nela!", "c": [["Agradecer e confiar na promessa", 0, 0, 2, "O coração se acalma, mesmo sem ter terra ainda."], ["Reclamar que a promessa falhou", 0, 0, -1, "A reclamação se espalha pelas tendas."], ["Pegar água do poço dos outros sem pedir", 1, 0, -1, "Vocês matam a sede, mas ficam envergonhados."]], "b": "Deus prometeu dar aquela terra à descendência de Abrão, e ele construiu um altar ali.", "q": [["O que Abrão construiu em Siquém?", ["Um altar", "Uma torre", "Um barco"], "Gênesis 12:7"], ["Que povo morava naquela terra?", ["Os cananeus", "Os romanos", "Os gregos"], "Gênesis 12:6"], ["Depois, Abrão armou a tenda entre quais cidades?", ["Betel e Ai", "Jope e Jericó", "Sodoma e Gomorra"], "Gênesis 12:8"]]},
{"n": "Egito", "r": "Gênesis 12", "x": "Falta comida na terra. No Egito tem, mas vocês têm medo do faraó.", "c": [["Ir ao Egito e falar a verdade", 0, 2, 1, "Vocês voltam com pão e a consciência tranquila."], ["Ir ao Egito e esconder a verdade", 0, 2, -2, "O pão vem, mas a mentira é descoberta."], ["Ficar e dividir o pouco que há", -1, -1, 1, "A fome aperta, mas o grupo se une."]], "b": "Com medo, Abrão disse que Sarai era sua irmã. O faraó descobriu e mandou os dois embora.", "q": [["Por que Abrão foi ao Egito?", ["Porque havia fome", "Para uma festa", "Para ver as pirâmides"], "Gênesis 12:10"], ["Abrão disse que Sarai era o quê dele?", ["Irmã", "Prima", "Vizinha"], "Gênesis 12:13"], ["O que Deus mandou sobre a casa do faraó?", ["Pragas", "Um incêndio", "Uma enchente"], "Gênesis 12:17"]]},
{"n": "Betel", "r": "Gênesis 13", "x": "Os pastores brigam: não há pasto para tantos rebanhos.", "c": [["Deixar o outro grupo escolher primeiro", 1, 0, 2, "A briga acaba, e sobra um bom poço para vocês."], ["Correr e pegar a melhor parte", 1, 1, -2, "Vocês ganham o pasto e perdem a amizade."], ["Continuar todos apertados", -1, -1, 0, "A água e a paciência vão acabando."]], "b": "Abrão deixou Ló escolher primeiro. Ló ficou com a planície do Jordão, e Abrão com Canaã.", "q": [["Ló era o quê de Abrão?", ["Sobrinho", "Irmão", "Avô"], "Gênesis 12:5"], ["Que lugar Ló escolheu?", ["A planície do Jordão", "O deserto", "A beira do mar"], "Gênesis 13:11"], ["Ló foi morar perto de que cidade?", ["Sodoma", "Damasco", "Hebrom"], "Gênesis 13:12"]]},
{"n": "Vale do Rei", "r": "Gênesis 14", "x": "Notícia urgente: reis inimigos levaram Ló e tudo o que ele tinha.", "c": [["Ir socorrer Ló", 0, 1, 2, "Ló está livre, e alguém espera vocês com pão e vinho."], ["Cada um que cuide de si", 0, 0, -2, "Ninguém consegue dormir naquela noite."], ["Mandar mantimentos como resgate", -1, -2, 0, "Os reis ficam com os mantimentos e com Ló."]], "b": "Abrão resgatou Ló. Na volta, Melquisedeque trouxe pão e vinho e o abençoou.", "q": [["Quem Abrão foi resgatar?", ["Ló", "Isaque", "Davi"], "Gênesis 14:14-16"], ["O que Melquisedeque trouxe?", ["Pão e vinho", "Ouro e prata", "Leite e mel"], "Gênesis 14:18"], ["Quantos homens Abrão levou?", ["318", "300", "400"], "Gênesis 14:14"]]},
{"n": "Manre", "r": "Gênesis 18", "x": "Na hora mais quente do dia, três desconhecidos param perto da tenda.", "c": [["Correr para recebê-los com comida", 0, -1, 3, "A visita traz a melhor notícia da viagem."], ["Oferecer só um pouco de água", -1, 0, 1, "Eles agradecem e descansam na sombra."], ["Fingir que não viu", 0, 0, -2, "Fica aquela sensação de ter perdido algo grande."]], "b": "Abraão recebeu os visitantes, e veio a promessa: em cerca de um ano, Sara teria um filho.", "q": [["Quantos visitantes apareceram?", ["Três", "Dois", "Doze"], "Gênesis 18:2"], ["O que Sara fez quando ouviu que teria um filho?", ["Riu", "Cantou", "Saiu correndo"], "Gênesis 18:12"], ["Que animal Abraão escolheu para a refeição?", ["Um novilho", "Um cabrito", "Um pombo"], "Gênesis 18:7"]]},
{"n": "Moriá", "r": "Gênesis 22", "x": "É a prova mais difícil. Isaque olha em volta e pergunta: onde está o cordeiro?", "c": [["Confiar que Deus vai providenciar", 0, 0, 3, "No momento certo, a resposta está ali perto."], ["Dar meia-volta no caminho", -1, -1, -1, "A volta é longa e silenciosa."], ["Fingir que não ouviu a pergunta", 0, 0, -1, "O silêncio pesa na subida."]], "b": "Deus não deixou que nada acontecesse a Isaque. Ele providenciou um carneiro para o sacrifício.", "q": [["Que animal estava preso no mato?", ["Um carneiro", "Um boi", "Um camelo"], "Gênesis 22:13"], ["Quantos dias eles andaram até avistar o lugar?", ["Três", "Sete", "Quarenta"], "Gênesis 22:4"], ["Que nome Abraão deu ao lugar?", ["O Senhor proverá", "Casa de Deus", "Poço do Juramento"], "Gênesis 22:14"]]}]},
{t:"Elias pelo deserto",r:"1 Reis 17 a 19",i:"raven",p:[
{"n": "Querite", "r": "1 Reis 17", "x": "Uma seca começa. Deus manda vocês se esconderem perto de um ribeiro.", "c": [["Ficar ali e confiar", 1, 1, 1, "De manhã e à tarde, chega comida pelo ar."], ["Procurar uma cidade grande", -1, 0, -1, "Lá também não chove, e o rei está à procura de vocês."], ["Cavar um poço", 0, -1, 0, "Muito esforço, muita areia, nada de água."]], "b": "Deus mandou corvos levarem pão e carne a Elias, e ele bebia do ribeiro.", "q": [["Que aves levaram comida a Elias?", ["Corvos", "Pombas", "Águias"], "1 Reis 17:6"], ["O que elas levavam?", ["Pão e carne", "Peixe e mel", "Só frutas"], "1 Reis 17:6"], ["A que rei Elias anunciou a seca?", ["Acabe", "Saul", "Ezequias"], "1 Reis 17:1"]]},
{"n": "Sarepta", "r": "1 Reis 17", "x": "Uma viúva tem só um punhado de farinha e um pouco de azeite.", "c": [["Repartir e confiar", 0, 1, 2, "A panela não esvazia. Todo dia ainda tem mais um pouco."], ["Esconder o que vocês têm", 0, 0, -2, "A comida perde o gosto."], ["Bater em outra casa", -1, -1, 0, "As outras portas estão fechadas."]], "b": "A viúva repartiu, e a farinha e o azeite não acabaram durante a seca.", "q": [["Quem recebeu Elias em casa?", ["Uma viúva", "Um rei", "Um pescador"], "1 Reis 17:9-10"], ["O que não acabou naquela casa?", ["Farinha e azeite", "Leite e mel", "Uvas e figos"], "1 Reis 17:16"], ["Sarepta pertencia a que cidade?", ["Sidom", "Damasco", "Jericó"], "1 Reis 17:9"]]},
{"n": "Carmelo", "r": "1 Reis 18", "x": "O povo não decide a quem vai servir. Todos olham para vocês.", "c": [["Ficar do lado do Senhor", 2, 0, 1, "O fogo cai e, depois, a chuva enche os odres!"], ["Ficar em cima do muro", 0, 0, -2, "Não escolher também cansa a alma."], ["Esperar para ver quem ganha", -1, 0, -1, "O sol castiga quem só assiste."]], "b": "O fogo do Senhor caiu sobre o altar. Depois de muito tempo de seca, choveu forte.", "q": [["O que caiu do céu sobre o altar?", ["Fogo", "Neve", "Maná"], "1 Reis 18:38"], ["Quantas pedras Elias usou no altar?", ["12", "7", "10"], "1 Reis 18:31"], ["Que servo do rei escondeu cem profetas?", ["Obadias", "Geazi", "Naamã"], "1 Reis 18:3-4"]]},
{"n": "Jezreel", "r": "1 Reis 19", "x": "A rainha está furiosa e manda um recado: vocês têm até amanhã.", "c": [["Parar e pedir coragem a Deus", 0, 0, 2, "O medo não some, mas fica menor."], ["Fugir sem olhar para trás", -1, -1, -1, "Na pressa, metade da bagagem fica no caminho."], ["Discutir com o mensageiro", 0, 0, -1, "Ele só trouxe o recado."]], "b": "Elias teve medo e fugiu para longe. Deus não o abandonou por isso.", "q": [["Que rainha ameaçou Elias?", ["Jezabel", "Ester", "Vasti"], "1 Reis 19:1-2"], ["Elias correu à frente do carro de quem até Jezreel?", ["Acabe", "Davi", "Josué"], "1 Reis 18:46"], ["Em que cidade Elias deixou o seu servo?", ["Berseba", "Betel", "Jericó"], "1 Reis 19:3"]]},
{"n": "Deserto", "r": "1 Reis 19", "x": "Elias está exausto e desanimado. Ele dorme debaixo de um arbusto.", "c": [["Deixá-lo descansar e comer", 1, 1, 1, "Descanso, pão quentinho e água fresca para todos."], ["Mandar que levante e ande logo", -1, -1, -1, "Ninguém vai longe sem forças."], ["Seguir viagem sem ele", 0, 0, -2, "A caravana fica triste e quieta."]], "b": "Um anjo tocou em Elias e lhe deu pão e água, duas vezes. Só depois ele seguiu viagem.", "q": [["Quem acordou Elias para comer?", ["Um anjo", "Um corvo", "Um menino"], "1 Reis 19:5"], ["Com a força daquela comida, por quantos dias Elias andou?", ["40", "3", "7"], "1 Reis 19:8"], ["Onde o pão tinha sido assado?", ["Sobre pedras quentes", "Num forno de ferro", "Numa panela"], "1 Reis 19:6"]]},
{"n": "Horebe", "r": "1 Reis 19", "x": "Vem um vento forte. Depois, um terremoto. Depois, fogo. Onde está Deus?", "c": [["Esperar em silêncio", 0, 0, 3, "E então vem uma voz mansa."], ["Correr montanha abaixo", -1, -1, -1, "Na descida, caem os odres e o pão."], ["Gritar mais alto que o vento", 0, 0, -1, "Vocês ficam roucos e não ouvem nada."]], "b": "Deus não estava no vento, no terremoto nem no fogo. Ele falou numa voz mansa e suave.", "q": [["Onde Elias passou a noite?", ["Numa caverna", "Num navio", "Num palácio"], "1 Reis 19:9"], ["O que veio logo depois do vento forte?", ["Um terremoto", "A chuva", "A neve"], "1 Reis 19:11"], ["Com que Elias cobriu o rosto?", ["Com a capa", "Com as mãos", "Com folhas"], "1 Reis 19:13"]]},
{"n": "Abel-Meolá", "r": "1 Reis 19", "x": "Um moço chamado Eliseu trabalha no campo com seus bois.", "c": [["Convidá-lo para seguir junto", 0, 1, 2, "Ele prepara uma refeição de despedida e vem com vocês."], ["Passar direto", 0, 0, -1, "Vocês sentem que faltou alguém."], ["Dizer que volte a falar no ano que vem", -1, -1, 0, "O campo fica para trás, e a chance também."]], "b": "Elias lançou sua capa sobre Eliseu, que se despediu dos seus e passou a servi-lo.", "q": [["O que Elias lançou sobre Eliseu?", ["A capa", "Uma rede", "Uma coroa"], "1 Reis 19:19"], ["O que Eliseu fazia quando foi chamado?", ["Arava a terra", "Pescava", "Cuidava de ovelhas"], "1 Reis 19:19"], ["Com quantas juntas de bois Eliseu trabalhava?", ["12", "2", "7"], "1 Reis 19:19"]]}]},
{t:"De volta a Jerusalém",r:"Esdras e Neemias",i:"scroll-unfurled",p:[
{"n": "Babilônia", "r": "Esdras 1", "x": "Depois de muitos anos, o rei Ciro deixa o povo voltar. Mas aqui vocês já têm casa.", "c": [["Partir para reconstruir", 0, 1, 2, "Os vizinhos ajudam com presentes para a viagem."], ["Ficar no conforto", 0, 1, -2, "A despensa está cheia, e o coração, vazio."], ["Ir só se a casa nova estiver pronta", -1, -1, 0, "Ninguém vai construir por vocês."]], "b": "Deus moveu o coração de Ciro, e os vizinhos ajudaram o povo com prata, ouro e animais.", "q": [["O que o povo ia reconstruir em Jerusalém?", ["O templo", "A arca de Noé", "Uma pirâmide"], "Esdras 1:2-3"], ["Que rei deixou o povo voltar?", ["Ciro", "Faraó", "Herodes"], "Esdras 1:1-3"], ["Que objetos Ciro devolveu?", ["Os utensílios do templo", "As coroas dos reis", "As trombetas de Jericó"], "Esdras 1:7"]]},
{"n": "Rio Aava", "r": "Esdras 8", "x": "A estrada é perigosa, e há crianças e tesouros na caravana.", "c": [["Jejuar e pedir a proteção de Deus", 0, -1, 3, "Vocês partem com menos pão e muito mais coragem."], ["Pedir soldados ao rei", 0, 0, -1, "Mas vocês tinham dito a ele que Deus protege os seus!"], ["Viajar escondidos no escuro", -1, -1, -1, "No escuro, a caravana se perde."]], "b": "Esdras teve vergonha de pedir soldados, porque tinha falado ao rei da proteção de Deus. O povo jejuou e orou.", "q": [["O que o povo fez antes de partir?", ["Jejuou e orou", "Fez uma corrida", "Construiu barcos"], "Esdras 8:21-23"], ["Quem liderava essa caravana?", ["Esdras", "Josué", "Pedro"], "Esdras 8:15-21"], ["Quantos dias eles acamparam junto ao rio?", ["Três", "Sete", "Quarenta"], "Esdras 8:15"]]},
{"n": "Estrada", "r": "Esdras 8", "x": "Alguém viu sinais de emboscada mais adiante.", "c": [["Seguir todos juntos, atentos", 1, 0, 1, "Unidos, vocês passam e ainda acham uma fonte."], ["Dividir a caravana em grupos", -1, -1, -1, "Cada grupo sente falta do que ficou com o outro."], ["Largar a carga e correr", -1, -2, 0, "Vocês correm mais, mas com fome."]], "b": "Deus livrou a caravana dos inimigos e das emboscadas, e eles chegaram a Jerusalém.", "q": [["A que cidade eles chegaram?", ["Jerusalém", "Roma", "Nínive"], "Esdras 8:32"], ["Quanto tempo durou a viagem de Esdras?", ["Uns quatro meses", "Uma semana", "Dez anos"], "Esdras 7:9"], ["Além de sacerdote, Esdras era o quê?", ["Escriba", "Copeiro", "Carpinteiro"], "Esdras 7:11"]]},
{"n": "Alicerces", "r": "Esdras 3", "x": "Os alicerces do templo estão prontos. Uns gritam de alegria, e outros choram de saudade.", "c": [["Cantar e abraçar quem chora", 1, 0, 2, "Risos e lágrimas se misturam, e todos se sentem em casa."], ["Dizer que antes era melhor", 0, 0, -2, "O desânimo derruba mais que o vento."], ["Parar até ter pedras mais bonitas", -1, -1, 0, "As pedras perfeitas nunca chegam."]], "b": "Não dava para separar o som do choro do som da alegria, e de longe se ouvia o barulho.", "q": [["O que o povo fez ao ver os alicerces?", ["Louvou a Deus", "Foi embora", "Dormiu"], "Esdras 3:11"], ["Que instrumento os sacerdotes tocaram?", ["Trombetas", "Violões", "Sinos"], "Esdras 3:10"], ["De onde vinha a madeira de cedro?", ["Do Líbano", "Do Egito", "De Creta"], "Esdras 3:7"]]},
{"n": "Templo", "r": "Esdras 4 a 6", "x": "Os inimigos conseguiram parar a obra. Já faz anos que ninguém mexe nela.", "c": [["Ouvir os profetas e recomeçar", 0, 1, 2, "A primeira pedra é a mais difícil. As outras vêm logo."], ["Cuidar só da própria casa", 0, 1, -2, "A casa fica linda, e o templo, abandonado."], ["Passar o dia discutindo com os inimigos", -1, -1, 0, "Muita conversa, nenhuma parede."]], "b": "Os profetas animaram o povo, a obra recomeçou, e o templo foi terminado.", "q": [["O que o povo precisava terminar?", ["O templo", "Um navio", "Uma ponte"], "Esdras 6:14-15"], ["Que profetas animaram o povo?", ["Ageu e Zacarias", "Elias e Eliseu", "Jonas e Naum"], "Esdras 5:1"], ["Que rei confirmou a ordem de Ciro?", ["Dario", "Saul", "Belsazar"], "Esdras 6:1-12"]]},
{"n": "Muros", "r": "Neemias 4", "x": "Agora são os muros. Os inimigos zombam e ameaçam atacar.", "c": [["Uns constroem, outros vigiam", 1, -1, 2, "Todo mundo tem tarefa, e o muro cresce."], ["Desistir por causa da zombaria", 0, 0, -2, "As risadas deles ficam mais altas."], ["Sair para encontrar os inimigos", -1, -1, -1, "Era uma armadilha! Vocês voltam a tempo."]], "b": "Metade trabalhava e metade ficava de guarda. O muro ficou pronto em 52 dias.", "q": [["Quem liderou a obra dos muros?", ["Neemias", "Noé", "Sansão"], "Neemias 2:17-18"], ["Em quantos dias o muro ficou pronto?", ["52", "7", "365"], "Neemias 6:15"], ["Quem disse que até uma raposa derrubaria o muro?", ["Tobias", "Ciro", "Hamã"], "Neemias 4:3"]]},
{"n": "Praça", "r": "Neemias 8", "x": "O povo se junta na praça e pede para ouvir a Lei de Deus.", "c": [["Ouvir e ajudar os outros a entender", 1, 1, 2, "O dia termina com festa e comida repartida."], ["Ir para casa descansar", 0, 0, -1, "De longe, vocês ouvem a festa que perderam."], ["Ficar só no comecinho", 0, -1, 0, "Vocês saem antes da hora de comer."]], "b": "Esdras leu desde cedo até o meio-dia. O povo chorou, mas foi convidado a se alegrar e a repartir comida.", "q": [["O que Esdras leu para o povo?", ["O livro da Lei", "Uma carta de Paulo", "Um livro de receitas"], "Neemias 8:1-3"], ["Qual era a força do povo?", ["A alegria do Senhor", "Os muros altos", "O ouro do rei"], "Neemias 8:10"], ["Em que o povo morou durante a festa que veio depois?", ["Em cabanas de ramos", "Em barcos", "Em cavernas"], "Neemias 8:14-17"]]}]},
{t:"Com Jesus até Emaús",r:"Evangelhos",i:"sandal",p:[
{"n": "Caná", "r": "João 2", "x": "É festa de casamento, e o vinho acabou. Jesus manda encher as talhas com água.", "c": [["Encher as talhas até a boca", 2, 0, 1, "Vocês obedecem sem entender, e a festa continua!"], ["Sair para comprar mais vinho", -1, -1, 0, "Está tarde, e tudo fechou."], ["Espalhar a fofoca", 0, 0, -1, "Os noivos ficam envergonhados."]], "b": "Jesus transformou a água em vinho. João diz que foi o primeiro dos seus sinais.", "q": [["Em que Jesus transformou a água?", ["Em vinho", "Em leite", "Em mel"], "João 2:9"], ["Quantas talhas de pedra havia?", ["Seis", "Três", "Doze"], "João 2:6"], ["Quem provou primeiro o vinho novo?", ["O encarregado da festa", "O noivo", "Pedro"], "João 2:9"]]},
{"n": "Sicar", "r": "João 4", "x": "Ao meio-dia, vocês param num poço. Uma mulher samaritana vem buscar água.", "c": [["Conversar com ela com respeito", 2, 0, 1, "Ela conta a novidade, e a cidade inteira vem ouvir."], ["Evitar falar, porque ela é samaritana", -1, 0, -1, "O preconceito deixa todo mundo com sede."], ["Esperar ela ir embora", 0, -1, 0, "O tempo passa, e a fome chega."]], "b": "Jesus pediu água à mulher e falou da água viva. Muitos daquela cidade creram.", "q": [["O que Jesus pediu à mulher?", ["Água", "Pão", "Peixe"], "João 4:7"], ["De quem era o poço, segundo a tradição do lugar?", ["De Jacó", "De Davi", "De Noé"], "João 4:6, 12"], ["Quantos dias Jesus ficou com os samaritanos?", ["Dois", "Sete", "Um"], "João 4:40"]]},
{"n": "Galileia", "r": "Marcos 4", "x": "Uma tempestade enche o barco de água. Jesus está dormindo.", "c": [["Chamar Jesus", 0, 0, 2, "Uma palavra dele, e o mar se acalma."], ["Jogar os mantimentos no mar", -1, -2, 0, "O barco fica leve, e a barriga também."], ["Cada um remar para um lado", -1, 0, -1, "O barco só gira."]], "b": "Jesus se levantou, falou ao vento e ao mar, e tudo ficou calmo.", "q": [["O que Jesus fazia durante a tempestade?", ["Dormia", "Pescava", "Remava"], "Marcos 4:38"], ["O que aconteceu quando Jesus falou ao mar?", ["Ficou calmo", "Virou gelo", "Secou"], "Marcos 4:39"], ["Em que Jesus apoiava a cabeça?", ["Numa almofada", "Numa rede", "Num remo"], "Marcos 4:38"]]},
{"n": "Betsaida", "r": "Lucas 9", "x": "Está anoitecendo, e milhares de pessoas estão com fome.", "c": [["Entregar a Jesus o pouco que têm", 0, 2, 1, "Todos comem, e ainda sobra para a viagem."], ["Mandar o povo embora", 0, 0, -1, "Muitos vão cair de fome no caminho."], ["Comer escondido", 0, 1, -2, "Difícil engolir com tanta gente olhando."]], "b": "Jesus alimentou a multidão com cinco pães e dois peixes.", "q": [["Quantos pães havia?", ["Cinco", "Cem", "Um"], "Lucas 9:13"], ["Quantos cestos sobraram?", ["Doze", "Sete", "Três"], "Lucas 9:17"], ["Que festa dos judeus estava perto?", ["A Páscoa", "O Pentecostes", "O Purim"], "João 6:4"]]},
{"n": "Jericó", "r": "Marcos 10", "x": "Na beira da estrada, um cego grita o nome de Jesus. Muitos mandam que ele se cale.", "c": [["Levá-lo até Jesus", 0, 0, 2, "Ele se levanta num pulo!"], ["Mandar que ele se cale", 0, 0, -2, "Ele grita mais alto, e vocês ficam sem graça."], ["Dar comida e seguir em frente", 0, -1, 0, "Ele agradece, mas queria outra coisa."]], "b": "Jesus parou, chamou Bartimeu e o curou. Ele passou a seguir Jesus pelo caminho.", "q": [["O que Bartimeu queria?", ["Ver", "Ouro", "Um camelo"], "Marcos 10:51"], ["O que Bartimeu largou para ir até Jesus?", ["A capa", "O cajado", "As sandálias"], "Marcos 10:50"], ["Como se chamava o pai de Bartimeu?", ["Timeu", "Zebedeu", "Alfeu"], "Marcos 10:46"]]},
{"n": "Betânia", "r": "Lucas 10", "x": "Marta e Maria recebem vocês. Há muito serviço na cozinha, e Jesus está ensinando.", "c": [["Ouvir Jesus e depois ajudar juntos", 0, 1, 2, "O coração se enche, e a mesa também."], ["Só trabalhar e reclamar dos outros", 0, 1, -2, "O jantar sai, mas com cara feia."], ["Comer e ir embora sem conversar", 0, 0, -1, "Vocês saem sem ter aproveitado a visita."]], "b": "Marta estava preocupada com muitas coisas. Jesus disse que Maria tinha escolhido a boa parte.", "q": [["Quem se sentou para ouvir Jesus?", ["Maria", "Marta", "Ester"], "Lucas 10:39"], ["Quem reclamou de estar fazendo tudo sozinha?", ["Marta", "Maria", "Raquel"], "Lucas 10:40"], ["Quem era o irmão delas?", ["Lázaro", "Tiago", "Nicodemos"], "João 11:1-2"]]},
{"n": "Emaús", "r": "Lucas 24", "x": "Dois discípulos andam tristes. Um viajante se junta a vocês e explica as Escrituras.", "c": [["Convidá-lo para ficar e comer", 0, 1, 2, "Ele parte o pão, e de repente vocês entendem tudo."], ["Andar mais rápido, sozinhos", -1, -1, 0, "Vocês chegam antes, e nada muda."], ["Mudar de assunto", 0, 0, -1, "A melhor conversa da viagem termina cedo demais."]], "b": "Era Jesus ressuscitado! Eles o reconheceram quando ele partiu o pão, e voltaram na mesma hora para contar aos outros.", "q": [["Quem era o viajante?", ["Jesus", "Pedro", "Moisés"], "Lucas 24:15"], ["Quando eles o reconheceram?", ["Quando ele partiu o pão", "Quando atravessaram um rio", "Quando amanheceu"], "Lucas 24:30-31"], ["Como se chamava um dos dois discípulos?", ["Cleopas", "Matias", "Estêvão"], "Lucas 24:18"]]}]}],

/* ---------- No Lugar Dele ----------
   n: nível; x: a situação; c: escolhas (a: qual delas a pessoa fez); q: quem era, certo primeiro */
lugar:[
{n:1,x:'Você é o menor da família. Um inimigo enorme zomba do seu povo, e nenhum soldado quer lutar.',c:['Eu me ofereço para enfrentar','Volto para casa bem quietinho','Procuro alguém mais forte'],a:0,q:['Davi','Sansão','Josué','Pedro'],b:'Davi disse ao rei Saul que lutaria com Golias, confiando que Deus o livraria.',r:'1 Samuel 17:32-37',i:'sling'},
{n:1,x:'Mandam você construir um barco gigante, e ainda não há sinal de tanta água.',c:['Construo do jeito que me mandaram','Espero chover para começar','Faço um menor, que dá menos trabalho'],a:0,q:['Noé','Jonas','Moisés','André'],b:'Noé fez tudo exatamente como Deus tinha mandado.',r:'Gênesis 6:22',i:'sail'},
{n:1,x:'Alguém famoso vai passar, mas você é baixinho e a multidão tapa tudo.',c:['Subo numa árvore','Peço licença, empurrando','Desisto e vou embora'],a:0,q:['Zaqueu','Mateus','Tiago','Bartimeu'],b:'Zaqueu subiu numa árvore, e Jesus foi à casa dele naquele dia.',r:'Lucas 19:1-6',i:'palm-tree'},
{n:1,x:'De noite, você ouve alguém chamar seu nome. Já é a terceira vez.',c:['Levanto e vou perguntar quem é','Cubro a cabeça e durmo','Grito para pararem'],a:0,q:['Samuel','Davi','Timóteo','José'],b:'O menino Samuel correu até Eli, e Eli entendeu que era o Senhor quem chamava.',r:'1 Samuel 3:8-10',i:'lantern-flame'},
{n:1,x:'Você tem o lanche na mão. Uma multidão está com fome.',c:['Entrego meu lanche','Como escondido','Digo que não tenho nada'],a:0,q:['O menino dos pães e peixes','O filho pródigo','Samuel','Davi'],b:'Jesus usou os cinco pães e dois peixes para alimentar mais de cinco mil pessoas.',r:'João 6:9-11',i:'bread'},
{n:2,x:'Seu patrão confia em você. A esposa dele insiste para você trair essa confiança, e ninguém está vendo.',c:['Saio correndo dali','Converso com ela com calma','Conto logo ao patrão'],a:0,q:['José','Daniel','Neemias','Jacó'],b:'José fugiu e deixou a capa nas mãos dela. Foi acusado injustamente e preso, mas Deus estava com ele.',r:'Gênesis 39:7-21',i:'manacles'},
{n:2,x:'Seu marido morreu. Sua sogra vai voltar para a terra dela e pede que você fique com o seu povo.',c:['Vou com ela, aconteça o que acontecer','Volto para a casa dos meus pais','Acompanho só até a fronteira'],a:0,q:['Rute','Orfa','Ester','Ana'],b:'Rute decidiu ir com Noemi, e adotou o povo e o Deus dela.',r:'Rute 1:16-18',i:'wheat'},
{n:2,x:'Você deveria entregar um aviso na cidade dos seus inimigos. E se eles se arrependerem?',c:['Vou no mesmo dia','Pego um navio para o outro lado','Mando um mensageiro'],a:1,q:['Jonas','Elias','Amós','Paulo'],b:'Jonas fugiu para Társis. Só foi a Nínive na segunda vez que Deus mandou.',r:'Jonas 1:3; 3:1-3',i:'sperm-whale'},
{n:2,x:'No pátio, uma criada diz bem alto que você andava com o homem que acabou de ser preso.',c:['Confirmo que é verdade','Digo que não o conheço','Fico calado'],a:1,q:['Pedro','João','Judas','Tomé'],b:'Pedro negou três vezes, o galo cantou, e ele chorou amargamente. Depois Jesus o restaurou.',r:'Lucas 22:55-62; João 21:15-17',i:'campfire'},
{n:2,x:'Você é general e está muito doente. O profeta manda você se lavar sete vezes num rio barrento, e nem sai para recebê-lo.',c:['Obedeço na hora','Fico furioso e vou embora','Peço um tratamento diferente'],a:1,q:['Naamã','Gideão','Cornélio','Joabe'],b:'Naamã se irritou primeiro. Seus servos o convenceram, ele mergulhou sete vezes e ficou curado.',r:'2 Reis 5:10-14',i:'river'},
{n:2,x:'Um rei manda todos se curvarem diante de uma estátua. Quem não se curvar vai para a fornalha.',c:['Me curvo só por fora','Não me curvo, e digo isso ao rei','Fujo da cidade antes'],a:1,q:['Os três amigos de Daniel','Os irmãos de José','Paulo e Silas','Os discípulos de João'],b:'Sadraque, Mesaque e Abede-Nego disseram ao rei que não se curvariam, mesmo que Deus não os livrasse.',r:'Daniel 3:16-18',i:'fire'},
{n:3,x:'Você tem 32 mil soldados, e o inimigo é uma multidão. Deus diz que você tem gente demais.',c:['Mando quase todos para casa','Escondo uma parte do exército','Peço para lutar com todos'],a:0,q:['Gideão','Josué','Josafá','Baraque'],b:'Gideão obedeceu, e ficou com apenas 300 homens.',r:'Juízes 7:2-7',i:'trumpet'},
{n:3,x:'Seu marido ofendeu um guerreiro, que vem furioso com 400 homens.',c:['Levo comida e vou ao encontro dele','Acordo meu marido para resolver','Tranco a casa e espero'],a:0,q:['Abigail','Mical','Débora','Raabe'],b:'Abigail agiu depressa, levou alimentos e evitou que Davi derramasse sangue.',r:'1 Samuel 25:18-33',i:'bread'},
{n:3,x:'O homem que quer matar você entra sozinho na caverna onde você está escondido. Seus amigos dizem que é a sua chance.',c:['Corto só um pedaço do manto dele','Ataco antes que ele me veja','Fico imóvel até ele sair'],a:0,q:['Davi','Elias','Absalão','Jônatas'],b:'Davi cortou a ponta do manto de Saul e não lhe fez mal. Até disso o coração dele o acusou depois.',r:'1 Samuel 24:3-7',i:'robe'},
{n:3,x:'Um conhecido perseguidor dos cristãos ficou cego e está na sua cidade. Deus manda você ir orar por ele.',c:['Argumento com Deus, mas vou','Digo que não vou','Mando outra pessoa'],a:0,q:['Ananias de Damasco','Barnabé','Estêvão','Filipe'],b:'Ananias falou do seu receio, mas foi, e chamou Saulo de irmão.',r:'Atos 9:10-17',i:'prayer'},
{n:3,x:'Você serve o vinho do rei. Chega a notícia de que sua cidade natal está em ruínas, e o rei percebe sua tristeza.',c:['Oro e peço licença para reconstruí-la','Disfarço e digo que está tudo bem','Peço que o rei mande alguém'],a:0,q:['Neemias','Esdras','Zorobabel','Mardoqueu'],b:'Neemias orou ali mesmo e pediu ao rei para ir reconstruir Jerusalém.',r:'Neemias 2:1-5',i:'jeweled-chalice'}],

/* ---------- O Cofre do Escriba ----------
   num: pistas de 1 algarismo; grande: números para a conta; letra: pistas de nomes; palavra: por nível */
cofre:{
num:[
[1,2,'Quantas tábuas de pedra Moisés recebeu no monte?','Êxodo 31:18'],
[1,3,'Quantos dias Jonas ficou dentro do peixe?','Jonas 1:17'],
[1,5,'Quantos pães o menino tinha?','João 6:9'],
[1,7,'Em que dia da semana da criação Deus descansou?','Gênesis 2:2'],
[1,5,'Quantas pedras lisas Davi pegou no ribeiro?','1 Samuel 17:40'],
[1,3,'Quantas vezes Pedro negou Jesus?','Lucas 22:61'],
[1,1,'Quantas ovelhas se perderam das cem do pastor?','Lucas 15:4'],
[1,3,'Quantos filhos Noé tinha?','Gênesis 6:10'],
[1,6,'Em quantos dias Deus fez o céu, a terra e tudo o que há neles?','Êxodo 20:11'],
[2,8,'Quantas pessoas se salvaram na arca?','1 Pedro 3:20'],
[2,4,'Lázaro estava havia quantos dias no túmulo?','João 11:17'],
[2,6,'Quantas talhas de pedra havia no casamento em Caná?','João 2:6'],
[2,9,'Dos leprosos curados, quantos não voltaram para agradecer?','Lucas 17:17'],
[2,7,'Quantas vezes Naamã mergulhou no Jordão?','2 Reis 5:14'],
[2,4,'Quantos homens carregavam o paralítico que desceu pelo telhado?','Marcos 2:3'],
[2,5,'Quantas das dez virgens eram prudentes?','Mateus 25:2'],
[2,2,'Quantos espias Josué mandou a Jericó?','Josué 2:1'],
[2,7,'O Apocalipse foi enviado a quantas igrejas?','Apocalipse 1:4'],
[3,8,'Com quantos anos Josias começou a reinar?','2 Reis 22:1'],
[3,4,'O rio que saía do Éden se dividia em quantos braços?','Gênesis 2:10'],
[3,6,'Quantas asas tinha cada serafim na visão de Isaías?','Isaías 6:2'],
[3,5,'Quantos pavilhões tinha o tanque de Betesda?','João 5:2'],
[3,8,'Quantos filhos Jessé tinha, segundo 1 Samuel?','1 Samuel 17:12'],
[3,7,'Com quantos anos Joás começou a reinar?','2 Reis 11:21'],
[3,1,'Quantos leprosos voltaram para agradecer a Jesus?','Lucas 17:15-16'],
[3,9,'Quantas qualidades Paulo lista no fruto do Espírito?','Gálatas 5:22-23']],
grande:[
[1,12,'o número de apóstolos que Jesus escolheu','Lucas 6:13'],
[1,10,'o número de mandamentos','Êxodo 34:28'],
[1,40,'os dias de chuva no dilúvio','Gênesis 7:12'],
[1,2,'os peixinhos do menino','João 6:9'],
[1,7,'as voltas em Jericó no último dia','Josué 6:4'],
[2,30,'as moedas de prata que Judas recebeu','Mateus 26:15'],
[2,11,'as estrelas no sonho de José','Gênesis 37:9'],
[2,10,'os leprosos que Jesus curou de uma vez','Lucas 17:12'],
[2,20,'as peças de prata pagas por José','Gênesis 37:28'],
[2,12,'os cestos que sobraram dos cinco pães','João 6:13'],
[3,70,'os anos do cativeiro que Jeremias anunciou','Jeremias 29:10'],
[3,14,'os anos que Jacó trabalhou por Raquel e Lia','Gênesis 31:41'],
[3,38,'os anos de doença do homem de Betesda','João 5:5'],
[3,15,'os anos a mais que Ezequias recebeu','2 Reis 20:6'],
[3,24,'os anciãos ao redor do trono','Apocalipse 4:4']],
letra:{
A:[['Deus disse que a descendência dele seria como as estrelas (este nome, já mudado por Deus)','Gênesis 17:5; 22:17'],['A mãe de Samuel','1 Samuel 1:20'],['O irmão de Moisés','Êxodo 4:14']],
B:[['O homem que se casou com Rute','Rute 4:13']],
C:[['O primeiro filho de Adão e Eva','Gênesis 4:1']],
D:[['O pastor que virou rei e tocava harpa','1 Samuel 16:23']],
E:[['O profeta que subiu ao céu num redemoinho','2 Reis 2:11'],['A rainha que salvou seu povo','Ester 8:3-8']],
F:[['Ele explicou Isaías ao etíope na carruagem','Atos 8:30-35']],
G:[['O gigante filisteu de Gate','1 Samuel 17:4']],
H:[['O inimigo dos judeus no livro de Ester','Ester 3:10']],
I:[['O filho que Abraão e Sara tiveram na velhice','Gênesis 21:3'],['O profeta que viu serafins no templo','Isaías 6:1-2']],
L:[['O amigo que Jesus chamou para fora do túmulo','João 11:43'],['O sobrinho de Abraão','Gênesis 12:5']],
N:[['O construtor da arca','Gênesis 6:14']],
O:[['O profeta que se casou com Gômer','Oseias 1:2-3']],
P:[['O apóstolo que antes se chamava Saulo','Atos 13:9'],['O discípulo que andou sobre a água','Mateus 14:29']],
R:[['A nora que não largou Noemi','Rute 1:16'],['A mulher que escondeu os espias em Jericó','Josué 2:1-4']],
S:[['O menino que ouviu Deus chamar de noite','1 Samuel 3:10'],['O primeiro rei de Israel','1 Samuel 10:24']],
T:[['O discípulo que quis ver as marcas dos cravos','João 20:24-25']],
U:[['O marido de Bate-Seba que era soldado','2 Samuel 11:3']],
V:[['A rainha que não quis ir ao banquete do rei','Ester 1:12']],
Z:[['O homem baixinho que subiu na árvore','Lucas 19:2-4']]},
palavra:[['LUZ','PAZ','CRUZ','ARCA'],['PEDRA','PASTOR','VIDEIRA','GRACA'],['ALIANCA','REBANHO','PROFETA'],['SANTUARIO','EVANGELHO','TABERNACULO','CORDEIRO']],
// modo Extremo: palavra escondida na mensagem cifrada
cifra:[['ELISEU','O profeta que recebeu a capa de Elias','2 Reis 2:13'],['DEBORA','A juíza que atendia debaixo de uma palmeira','Juízes 4:4-5'],['GIDEAO','O juiz que pôs lã no chão para pedir um sinal','Juízes 6:37'],['NEEMIAS','O copeiro que reconstruiu os muros','Neemias 1:11'],['SILAS','O companheiro de Paulo na prisão de Filipos','Atos 16:25'],['TIMOTEO','O jovem discípulo, filho de Eunice','2 Timóteo 1:5'],['ZACARIAS','O sacerdote que ficou mudo até o filho nascer','Lucas 1:20'],['JONATAS','O filho de Saul que era amigo de Davi','1 Samuel 18:1'],['ESTEVAO','O primeiro mártir da igreja','Atos 7:59']]},

/* ---------- Linha do Tempo Muda ---------- em ordem: [nível, acontecimento, referência, dica de época] */
linha:[
[1,'Deus cria o mundo','Gênesis 1','No começo de tudo'],
[2,'Adão e Eva deixam o jardim','Gênesis 3','No começo de tudo'],
[1,'Noé entra na arca','Gênesis 7','Antes de Abraão'],
[2,'As línguas se confundem em Babel','Gênesis 11','Antes de Abraão'],
[2,'Abraão sai rumo a Canaã','Gênesis 12','No tempo dos patriarcas'],
[3,'Nasce Isaque','Gênesis 21','No tempo dos patriarcas'],
[2,'Jacó sonha com uma escada até o céu','Gênesis 28','No tempo dos patriarcas'],
[1,'José é vendido pelos irmãos','Gênesis 37','No tempo dos patriarcas'],
[3,'José governa o Egito','Gênesis 41','No tempo dos patriarcas'],
[1,'O bebê Moisés é posto num cesto','Êxodo 2','No tempo do Egito'],
[2,'Moisés vê a sarça em chamas','Êxodo 3','No tempo do Egito'],
[1,'O mar se abre para Israel passar','Êxodo 14','Na saída do Egito'],
[2,'Deus dá os Dez Mandamentos','Êxodo 20','No deserto'],
[3,'Doze espias visitam Canaã','Números 13','No deserto'],
[3,'Israel atravessa o Jordão','Josué 3','No tempo de Josué'],
[1,'Os muros de Jericó caem','Josué 6','No tempo de Josué'],
[2,'Gideão vence com 300 homens','Juízes 7','No tempo dos juízes'],
[2,'Sansão derruba as colunas do templo filisteu','Juízes 16','No tempo dos juízes'],
[3,'Saul é proclamado rei','1 Samuel 10','No começo dos reis'],
[1,'Davi vence Golias','1 Samuel 17','No começo dos reis'],
[3,'Davi se torna rei de todo o Israel','2 Samuel 5','No começo dos reis'],
[2,'Salomão constrói o templo','1 Reis 6','No começo dos reis'],
[3,'O reino se divide em dois','1 Reis 12','No tempo dos reis'],
[2,'Cai fogo do céu no Carmelo','1 Reis 18','No tempo dos reis'],
[3,'Naamã é curado no Jordão','2 Reis 5','No tempo dos reis'],
[3,'O reino do norte cai diante da Assíria','2 Reis 17','No tempo dos reis'],
[2,'Jerusalém é destruída pela Babilônia','2 Reis 25','No fim dos reis'],
[1,'Daniel passa a noite com os leões','Daniel 6','Depois do exílio começar'],
[3,'O templo é reconstruído','Esdras 6','Depois do exílio'],
[2,'Ester pede pelo seu povo','Ester 7','Depois do exílio'],
[3,'Neemias termina os muros de Jerusalém','Neemias 6','Depois do exílio'],
[3,'Nasce João Batista','Lucas 1','Quase no nascimento de Jesus'],
[1,'Jesus nasce em Belém','Lucas 2','No começo do Novo Testamento'],
[2,'Jesus é batizado','Mateus 3','No começo do ministério de Jesus'],
[2,'Jesus alimenta cinco mil homens','João 6','Durante o ministério de Jesus'],
[3,'Jesus entra em Jerusalém num jumentinho','Mateus 21','Na última semana antes da cruz'],
[2,'Jesus lava os pés dos discípulos','João 13','Na noite antes da cruz'],
[1,'Jesus ressuscita','Mateus 28','No fim dos Evangelhos'],
[1,'O Espírito Santo desce no Pentecostes','Atos 2','No começo da igreja'],
[2,'Saulo encontra Jesus no caminho de Damasco','Atos 9','No começo da igreja'],
[3,'Um anjo liberta Pedro da prisão','Atos 12','No tempo dos apóstolos'],
[3,'Paulo e Silas cantam na prisão','Atos 16','No tempo dos apóstolos'],
[2,'Paulo naufraga perto de Malta','Atos 27','No tempo dos apóstolos'],
[1,'João tem visões na ilha de Patmos','Apocalipse 1','No último livro da Bíblia']],

/* ---------- A Cena que se Desfaz ----------
   e: [nível, desenho, nome, está no texto?, explicação, referência]; h: cor do céu e do chão */
cena:[
{t:'A noite em que Jesus nasceu',r:'Lucas 2:1-20',h:['#ffb85c','#7a2e12'],e:[
[1,'manjedoura','Manjedoura',1,'Maria deitou o bebê numa manjedoura.','Lucas 2:7'],
[1,'shepherds-crook','Pastores',1,'Eles vieram depressa do campo.','Lucas 2:15-16'],
[1,'angel-outfit','Anjo',1,'Um anjo deu a notícia aos pastores.','Lucas 2:9-10'],
[2,'rolled-cloth','Faixas de pano',1,'O bebê foi enrolado em panos.','Lucas 2:7'],
[2,'sheep','Rebanho',1,'Os pastores guardavam o rebanho naquela noite.','Lucas 2:8'],
[1,'crown','Três reis',0,'Mateus fala de magos, sem dizer quantos. Eles acharam o menino numa casa.','Mateus 2:1, 11'],
[1,'snowflake-1','Neve',0,'O texto não fala de neve.','Lucas 2'],
[2,'donkey','Jumento',0,'Nenhum jumento aparece no relato.','Lucas 2'],
[2,'cow','Boi',0,'O boi vem da tradição dos presépios.','Lucas 2'],
[3,'camel','Camelos',0,'Nem Lucas nem Mateus contam que havia camelos.','Lucas 2; Mateus 2'],
[3,'door','Hospedeiro bravo',0,'O texto diz que não havia lugar, mas não fala de hospedeiro.','Lucas 2:7']]},
{t:'O jardim do Éden',r:'Gênesis 2 e 3',h:['#9fd36a','#14532d'],e:[
[1,'snake','Serpente',1,'A serpente falou com Eva.','Gênesis 3:1'],
[1,'fruit-tree','Árvore no meio do jardim',1,'Era a árvore cujo fruto Deus tinha proibido.','Gênesis 3:3'],
[1,'river','Rio',1,'Um rio saía do Éden e regava o jardim.','Gênesis 2:10'],
[2,'oak-leaf','Folhas de figueira',1,'Adão e Eva fizeram roupas com elas.','Gênesis 3:7'],
[2,'angel-wings','Querubins',1,'Eles guardaram o caminho da árvore da vida.','Gênesis 3:24'],
[3,'flaming-sword','Espada de fogo',1,'Uma espada flamejante girava para todos os lados.','Gênesis 3:24'],
[1,'shiny-apple','Maçã',0,'O texto diz só "fruto", sem contar qual.','Gênesis 3:6'],
[1,'house','Casinha',0,'Não há casa nenhuma no relato.','Gênesis 2 e 3'],
[2,'rainbow','Arco-íris',0,'O arco-íris aparece depois do dilúvio.','Gênesis 9:13'],
[3,'footprint','Adão bem longe dali',0,'Adão estava com Eva quando ela lhe deu o fruto.','Gênesis 3:6']]},
{t:'A viagem de Jonas',r:'Jonas 1 a 4',h:['#7fc7d9','#0b3a53'],e:[
[1,'sail','Navio',1,'Ele pagou a passagem para Társis.','Jonas 1:3'],
[1,'lightning-storm','Tempestade',1,'Deus mandou um forte vento sobre o mar.','Jonas 1:4'],
[2,'dice-six-faces-four','Sortes',1,'Os marinheiros lançaram sortes para achar o culpado.','Jonas 1:7'],
[1,'fish-monster','Grande peixe',1,'Deus preparou um grande peixe.','Jonas 1:17'],
[2,'sprout','Planta que deu sombra',1,'Deus fez uma planta crescer sobre Jonas.','Jonas 4:6'],
[3,'earth-worm','Verme',1,'Um verme atacou a planta, e ela secou.','Jonas 4:7'],
[1,'sperm-whale','Baleia',0,'Em Jonas está escrito "grande peixe", sem dizer a espécie.','Jonas 1:17'],
[1,'paper-boat','Bote salva-vidas',0,'Não houve bote. Jonas foi lançado ao mar.','Jonas 1:15'],
[2,'campfire','Fogueira dentro do peixe',0,'Dentro do peixe, o texto conta que Jonas orou.','Jonas 2:1'],
[3,'anchor','Âncora',0,'Os marinheiros jogaram a carga no mar. Âncora não é citada.','Jonas 1:5']]},
{t:'A visita dos magos',r:'Mateus 2:1-12',h:['#5b6ee1','#1a1446'],e:[
[1,'star','Estrela',1,'Ela foi adiante deles até o lugar do menino.','Mateus 2:9'],
[1,'gold-bar','Ouro',1,'Foi um dos presentes.','Mateus 2:11'],
[2,'incense','Incenso',1,'Foi um dos presentes.','Mateus 2:11'],
[2,'perfume-bottle','Mirra',1,'Foi um dos presentes.','Mateus 2:11'],
[2,'house','Casa',1,'Eles entraram na casa e viram o menino.','Mateus 2:11'],
[3,'night-sleep','Aviso em sonho',1,'Num sonho, foram avisados a não voltar a Herodes.','Mateus 2:12'],
[1,'manjedoura','Manjedoura',0,'A manjedoura está em Lucas. Aqui o menino está numa casa.','Mateus 2:11'],
[1,'camel','Camelos',0,'O texto não conta como eles viajaram.','Mateus 2'],
[2,'crown','Coroas nos visitantes',0,'O texto fala em magos, não em reis.','Mateus 2:1'],
[3,'meeple-group','Exatamente três magos',0,'São três presentes. O número de magos não é dito.','Mateus 2:1, 11']]},
{t:'A arca de Noé',r:'Gênesis 6 a 9',h:['#8fb8de','#2b3a55'],e:[
[1,'dove','Pomba',1,'Noé soltou a pomba para ver se a água tinha baixado.','Gênesis 8:8'],
[1,'rainbow','Arco-íris',1,'O arco é o sinal da aliança de Deus.','Gênesis 9:13'],
[1,'heavy-rain','Chuva forte',1,'Choveu 40 dias e 40 noites.','Gênesis 7:12'],
[2,'raven','Corvo',1,'Noé soltou um corvo.','Gênesis 8:7'],
[2,'olive','Folha de oliveira',1,'A pomba a trouxe no bico.','Gênesis 8:11'],
[3,'door','Porta na lateral',1,'Deus mandou pôr a porta ao lado da arca.','Gênesis 6:16'],
[1,'umbrella','Guarda-chuva',0,'Essa foi fácil, não foi?','Gênesis 7'],
[1,'ship-wheel','Leme',0,'O texto não fala de leme. A arca flutuava.','Gênesis 7:18'],
[2,'sail','Vela',0,'A descrição da arca não tem vela.','Gênesis 6:14-16'],
[3,'talk','Vizinhos zombando',0,'Gênesis não conta que os vizinhos zombaram.','Gênesis 6 e 7']]},
{t:'O batismo de Jesus',r:'Mateus 3',h:['#8ed1c6','#0e4a57'],e:[
[1,'river','Rio Jordão',1,'Jesus foi da Galileia até lá para ser batizado.','Mateus 3:13'],
[1,'dove','Espírito como pomba',1,'O Espírito de Deus desceu como pomba.','Mateus 3:16'],
[2,'sunbeams','Voz do céu',1,'A voz disse que Jesus era o Filho amado.','Mateus 3:17'],
[2,'camel','Roupa de pelos de camelo',1,'Era a roupa de João Batista.','Mateus 3:4'],
[3,'honey-jar','Mel silvestre',1,'João comia gafanhotos e mel silvestre.','Mateus 3:4'],
[1,'fishing-boat','Barco',0,'Nenhum barco aparece nessa cena.','Mateus 3'],
[1,'angel-outfit','Anjos cantando',0,'O texto fala da voz do céu, não de anjos cantando.','Mateus 3:16-17'],
[2,'spiral-shell','Concha com água',0,'A concha vem da arte. O texto não a menciona.','Mateus 3:16'],
[3,'crown','Rei Herodes assistindo',0,'Herodes não está nessa cena.','Mateus 3']]},
{t:'Moisés e a sarça',r:'Êxodo 3 e 4',h:['#ff9a4d','#6b2110'],e:[
[1,'burning-tree','Sarça em chamas',1,'Ela pegava fogo e não se queimava.','Êxodo 3:2'],
[1,'sheep','Rebanho',1,'Moisés cuidava do rebanho do sogro.','Êxodo 3:1'],
[1,'sandal','Sandálias',1,'Deus mandou tirá-las, porque o lugar era santo.','Êxodo 3:5'],
[2,'mountains','Monte Horebe',1,'Moisés tinha chegado ao monte de Deus.','Êxodo 3:1'],
[2,'snake','Vara que vira cobra',1,'Moisés jogou a vara no chão, e ela virou cobra.','Êxodo 4:2-3'],
[1,'stone-tablet','Tábuas da lei',0,'Elas vieram depois, no Sinai.','Êxodo 31:18'],
[1,'lion','Leão',0,'Nenhum leão aparece no relato.','Êxodo 3'],
[2,'egyptian-pyramids','Pirâmides',0,'Moisés estava longe do Egito, perto do Horebe.','Êxodo 3:1'],
[3,'water-bolt','Mar se abrindo',0,'Isso aconteceu depois, na saída do Egito.','Êxodo 14:21']]},
{t:'O Pentecostes',r:'Atos 2',h:['#ffd35c','#8c1c13'],e:[
[1,'fire','Línguas como de fogo',1,'Elas pousaram sobre cada um.','Atos 2:3'],
[1,'windy-stripes','Som de vento forte',1,'O som encheu toda a casa.','Atos 2:2'],
[2,'talk','Muitos idiomas',1,'Cada um ouvia na própria língua.','Atos 2:6'],
[2,'house','Casa',1,'Estavam todos reunidos numa casa.','Atos 2:2'],
[3,'wine-glass','Acusação de embriaguez',1,'Alguns zombaram, dizendo que era vinho.','Atos 2:13'],
[1,'dove','Pomba',0,'A pomba aparece no batismo de Jesus.','Mateus 3:16'],
[2,'earth-crack','Terremoto',0,'Atos 2 não fala de terremoto.','Atos 2'],
[1,'trumpet','Trombetas',0,'Nenhuma trombeta é citada.','Atos 2'],
[3,'bread','Pães se multiplicando',0,'Esse milagre está nos Evangelhos.','João 6:11']]}]
};
