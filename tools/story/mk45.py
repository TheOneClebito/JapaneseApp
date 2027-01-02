import sys
B=sys.argv[1]
A={1:"W|Pé de uma SEGUNDA montanha, dez vezes maior, com raios no topo; centenas de aventureiros estranhos vistos de trás. TOTO à DIREITA, encolhido, suando.",
2:"F|SENSEI no CENTRO sobre uma rocha ergue com as duas mãos a PEDRA VERMELHA brilhando, sorriso malandro, rosto iluminado de vermelho.",
3:"H|Close da RIN de boca aberta, chocada, mãos na cabeça.",4:"H|Close do TOTO pálido, mordendo os dedos.",
5:"F|Trilha de montanha íngreme. SHIO à DIREITA caminha lendo o livro vermelho aberto; RIN à ESQUERDA espia curiosa; TOTO atrás, à ESQUERDA, mais alto que os dois, admirado.",
6:"W|Ponte de corda estreita sobre um abismo sem fundo, tempestade e vento; os três minúsculos no começo da ponte, TOTO por último à DIREITA.",
7:"F|Tempestade escura, chuva forte, raios e vento, céu roxo-azulado. No meio da ponte de corda. TOTO à DIREITA, paralisado, abraçado à corda, olhos fechados. RIN à ESQUERDA, virada para ele, aponta com dois dedos para os próprios olhos, calma e firme.",
8:"H|Contraluz: silhueta ágil da NAGI saltando por cima da ponte, MOMO agarrado no ombro, céu de raios.",9:"H|RIN e TOTO olham para cima, espantados, vistos de cima.",
10:"F|A tempestade está acabando: nuvens escuras se abrindo, chuva fina, primeiros raios de sol, tudo molhado. Fim da ponte. NAGI à DIREITA, agachada no alto do poste da ponte, sorriso de canto, MOMO no ombro dela. RIN à ESQUERDA, embaixo, sorri e estende a mão.",
11:"H|RIN e TOTO, lado a lado, olham de canto com sorrisinho debochado para alguém fora do quadro.",12:"H|SHIO sem graça, corado, puxa o cachecol até o nariz e desvia o olhar.",
13:"F|Lago grande e calmo no alto da montanha ao pôr do sol, um brilho vermelho no fundo da água. RIN à ESQUERDA já tira as botas, animada. SHIO à DIREITA aponta para a água; TOTO à DIREITA atrás, abraçado a si mesmo.",
14:"W|Debaixo d'água, escuro azul profundo: RIN mergulha, bochechas cheias de ar, estende as mãos para a PEDRA VERMELHA brilhando entre algas.",
15:"F|Beira do lago, água explodindo. TOTO à DIREITA puxa uma corda com força total e cara heroica; RIN sai voando da água à ESQUERDA, abraçada à PEDRA VERMELHA, rindo; SHIO à ESQUERDA atrás, respingado.",
16:"H|Beira do MESMO lago calmo, céu laranja de pôr do sol refletido na água. Close das mãos molhadas da RIN na PEDRA VERMELHA, que solta um vapor quentinho.",17:"H|Beira do MESMO lago calmo ao pôr do sol, luz laranja. SHIO folheia o livro vermelho (páginas lisas), sobrancelha erguida, intrigado.",
18:"F|Noite estrelada, acampamento: os três sentados em volta da fogueira com canecas e espetinhos de carne. RIN à ESQUERDA feliz com a PEDRA VERMELHA no colo, SHIO no CENTRO-ESQUERDA, sorriso tímido; TOTO à DIREITA, emocionado, olhos brilhando.",
19:"F|Mesma fogueira, clima íntimo. SHIO à DIREITA em primeiro plano olha com saudade para a capa do livro vermelho nas mãos, luz do fogo no rosto. RIN à ESQUERDA e TOTO atrás dela à ESQUERDA escutam em silêncio.",
20:"W|Madrugada, brasas: os três dormem amontoados, TOTO roncando; em primeiro plano uma mãozinha peluda alcança a PEDRA VERMELHA.",
21:"H|Floresta de montanha à noite, luar azul. MOMO corre abraçado à PEDRA VERMELHA quase do tamanho dele, dedo nos lábios pedindo silêncio, travesso.",22:"H|Floresta de montanha à noite, sem nenhuma casa ou construção: NAGI no galho alto de uma árvore, sob a lua cheia, segura a PEDRA VERMELHA debaixo do braço, olha por cima do ombro, sorriso de canto.",
23:"F|Manhã. RIN à ESQUERDA, desesperada, revira a mochila, panela voando. SHIO à DIREITA, sério, mostra um tufo de pelo marrom-claro entre os dedos. TOTO à DIREITA atrás, recém-acordado, confuso.",
24:"F|Sombra gigantesca: o PÁSSARO colossal passa voando por cima da montanha, asas ocupando o céu inteiro. Embaixo RIN à ESQUERDA aponta, TOTO no CENTRO grita, SHIO à DIREITA olha para cima, grave."}
C={1:"W|Manhã nublada com névoa, pico rochoso cinza. O PÁSSARO colossal voa em círculos em volta do pico rochoso entre nuvens; embaixo, à ESQUERDA, RIN minúscula corre na frente dos outros dois.",
2:"F|Manhã nublada com névoa, pico rochoso cinza. Subida íngreme. RIN à ESQUERDA corre na frente, decidida. SHIO à DIREITA corre com o casaco ao vento; TOTO à DIREITA atrás corre chorando.",
3:"F|Manhã nublada com névoa, pico rochoso cinza. Penhasco vertiginoso visto de cima. NAGI à DIREITA pendurada por uma só mão num galho seco, a PEDRA VERMELHA abraçada no outro braço, MOMO desesperado na beirada. RIN à ESQUERDA surge correndo na borda.",
4:"H|Manhã nublada com névoa, pico rochoso cinza. Close da NAGI pendurada, suor e medo, gritando orgulhosa.",5:"H|Manhã nublada com névoa, pico rochoso cinza. Close da RIN na borda, olhar feroz e decidido, cabelo ao vento.",
6:"F|Manhã nublada com névoa, pico rochoso cinza. Corrente humana no penhasco: TOTO em cima à DIREITA, enorme, segura o SHIO pelo casaco, que segura a RIN (à ESQUERDA) pelos pés, que agarra o pulso da NAGI embaixo à DIREITA. Ação e tensão.",
7:"W|Manhã nublada com névoa, pico rochoso cinza. Os quatro e o MOMO jogados no chão de pedra, ofegantes, vistos de cima. RIN à ESQUERDA sorri; NAGI à DIREITA sentada, confusa.",
8:"H|Manhã nublada com névoa, pico rochoso cinza. NAGI de perfil, corada, braços cruzados, desvia o olhar.",9:"H|Manhã nublada com névoa, pico rochoso cinza. MOMO com a PEDRA VERMELHA no colo; ela tem rachaduras que soltam luz dourada; ele arregala os olhos.",
10:"F|Mesmo pico rochoso, névoa se abrindo com luz dourada. Os quatro rostos em roda, bem perto, em volta da PEDRA VERMELHA rachando com luz dourada. TOTO e SHIO à DIREITA, RIN à ESQUERDA, NAGI ao fundo no centro. SHIO espantado.",
11:"W|Mesmo pico rochoso, névoa se abrindo com luz dourada. O olho dourado IMENSO do PÁSSARO surge no meio da névoa; silhueta pequena do TOTO à DIREITA, congelado.",
12:"F|Mesmo pico rochoso, névoa se abrindo com luz dourada. O PÁSSARO colossal pousado, cabeça enorme inclinada para eles, calmo. TOTO à ESQUERDA cobre a cabeça, apavorado; RIN à ESQUERDA na frente, tranquila; SHIO à DIREITA observa.",
13:"F|Mesmo pico rochoso, névoa se abrindo com luz dourada. NAGI à DIREITA abraça com força a pedra-ovo rachada, olhos marejados, MOMO na perna dela. RIN à ESQUERDA, mão no ombro dela, gentil.",
14:"W|Mesmo pico rochoso, névoa se abrindo com luz dourada. NAGI à DIREITA, pequena, estende a pedra-ovo ao PÁSSARO, que encosta o bico com delicadeza. Luz dourada, emocionante.",
15:"H|Mesmo pico rochoso, névoa se abrindo com luz dourada. Filhote redondo e fofo, azul com penugem dourada, com um pedaço de casca vermelha na cabeça.",16:"H|Mesmo pico rochoso, névoa se abrindo com luz dourada. TOTO chora rios de emoção, mãos no rosto.",
17:"F|Tarde, céu azul com nuvens douradas. Os quatro e MOMO voam nas costas do PÁSSARO acima das nuvens. RIN à ESQUERDA de braços abertos, SHIO à ESQUERDA atrás, segurando o livro; TOTO à DIREITA agarrado às penas, aterrorizado; NAGI à DIREITA sorri de verdade pela primeira vez.",
18:"F|Pôr do sol laranja e rosa no cume da montanha. Cume ao pôr do sol. SENSEI à DIREITA sobre uma pedra, olhar sério. NAGI à ESQUERDA de pé diante dela, cabeça erguida, mãos vazias; os outros três atrás, tensos.",
19:"W|Pôr do sol laranja e rosa no cume da montanha. SENSEI no CENTRO gargalha de cabeça para trás, batendo no joelho; RIN e TOTO de queixo caído nas laterais.",
20:"F|Pôr do sol laranja e rosa no cume da montanha. SENSEI no CENTRO abre os braços diante de um arco de pedra iluminado, sorriso caloroso; TOTO à DIREITA ajoelhado chora de alívio.",
21:"H|Pôr do sol laranja e rosa no cume da montanha. NAGI de costas indo embora, MOMO no ombro olhando para trás, triste.",22:"H|Pôr do sol laranja e rosa no cume da montanha. RIN de frente, sorriso largo, mão estendida para quem vê.",
23:"F|Pôr do sol laranja e rosa no cume da montanha. NAGI à DIREITA, corada, segura a mão da RIN (ao centro); SHIO à ESQUERDA com sorriso de canto; TOTO à ESQUERDA atrás, chorando de alegria. MOMO na cabeça dele. Entardecer.",
24:"W|Pôr do sol laranja e rosa no cume da montanha. Do alto de uma falésia: mar imenso e agitado e um navio velho remendado. SENSEI à DIREITA aponta com o cachimbo; TOTO à ESQUERDA desaba de joelhos."}
base="""Composição de CADA cena: o cenário segue naturalmente até as bordas, sem faixa lisa e sem emenda. Deixe calmos e com pouco detalhe %s: balões entram ali depois, e nenhum rosto, mão ou objeto importante pode ficar nessas áreas. Respeite quem está à ESQUERDA e à DIREITA. Varie ângulo e distância. Anatomia certa, só os personagens citados, um de cada.
Imagens anexadas = folhas de personagens (1: elenco; 2: NAGI, MOMO, PÁSSARO, PEDRA): copie rosto, cabelo, roupas, cores e proporções.
"""
area={'F':'os 30% de cima e os 15% de baixo','W':'os 25% de cima e os 20% de baixo','H':'os 25% de cima'}
base=base.replace('Respeite quem','As duas cenas têm a MESMA luz e o mesmo clima só quando a descrição diz. Respeite quem')
st=open(f'{B}/story4/style.txt',encoding='utf-8').read(); n=0
for d,P in (('story4',A),('story5',C)):
    for k in 'FWH':
        g=[i for i in sorted(P) if P[i][0]==k]; assert len(g)%2==0
        for a,b in zip(g[::2],g[1::2]):
            f=("paisagem 1536x1024: DUAS cenas de quadrinho independentes, lado a lado, cada uma com exatamente METADE da largura (768x1024), separadas por uma faixa branca vertical fina no centro. Nada atravessa a faixa.\nMetade ESQUERDA","Metade DIREITA") if k!='W' else ("retrato 1024x1536: DUAS cenas de quadrinho independentes, uma em cima da outra, cada uma com exatamente METADE da altura (1024x768), separadas por uma faixa branca horizontal fina no centro. Nada atravessa a faixa.\nMetade DE CIMA","Metade DE BAIXO")
            open(f'{B}/{d}/p_{a:02d}_{b:02d}.txt','w',encoding='utf-8').write(f"Gere UMA imagem com a ferramenta de imagens, {f[0]} = CENA A: {P[a][2:]}\n{f[1]} = CENA B: {P[b][2:]}\n{base%area[k]}{st}\nSalve como raw_{a:02d}_{b:02d}.png na pasta atual. Só essa imagem: sem variações e sem reprocessar o PNG.\n"); n+=1
print(n,'prompts')
