import sys,os
B=sys.argv[1]
S2=[
"Pé de uma montanha GIGANTESCA que some nas nuvens, fim de tarde. Multidão de aventureiros estranhos vista de costas. RIN em destaque à ESQUERDA, vista de lado, olhos brilhando, punhos cerrados de empolgação.",
"Close heroico de baixo para cima: a minúscula SENSEI no CENTRO, de pé sobre uma rocha, aponta com o cachimbo para o alto, sorriso malandro, vento na capa de palha. Atrás, silhueta da montanha com um portão de pedra minúsculo no topo.",
"Trilha no início da subida. RIN à ESQUERDA estende a mão, sorrindo. SHIO à DIREITA já vira as costas, olhar frio por cima do ombro, cachecol ao vento.",
"Mesma trilha, entrada de uma floresta. RIN à ESQUERDA, pequenina, empolgada, aponta para as árvores. TOTO à DIREITA, gigante, encolhido e suando, agarrado ao próprio bastão.",
"Floresta densa à noite, raízes retorcidas, olhinhos brilhando no escuro, só uma tocha acesa. RIN à ESQUERDA, tocha numa das mãos, estende a outra. TOTO à DIREITA, apavorado, segura a mãozinha dela com a mãozona.",
"SHIO sozinho despencando: o chão da floresta se abre sob os pés dele, folhas e terra voando, casaco esvoaçando, olhos arregalados, visto de cima, no CENTRO.",
"Buraco fundo na floresta. RIN à ESQUERDA, lá em cima na borda, com a tocha, olha para baixo preocupada. SHIO à DIREITA, no fundo do buraco, sentado, segura o tornozelo machucado com dor.",
"Dentro do buraco, luz da tocha vindo de cima. TOTO à ESQUERDA, agachado, já desceu, estende os braços enormes com um sorriso gentil. SHIO à DIREITA vira o rosto, orgulhoso, ferido.",
"Trilha noturna com vaga-lumes. TOTO no CENTRO-DIREITA carrega SHIO nas costas; SHIO, corado e sem graça, desvia o olhar. RIN à ESQUERDA caminha à frente, de costas para a trilha, braços abertos, rindo, com a tocha.",
"Plano aberto impressionante: um TOURO COLOSSAL de pelo escuro com musgo e pedras nas costas, chifres enormes, dormindo e bufando, bloqueia o desfiladeiro. Os três aventureiros minúsculos embaixo, à ESQUERDA, com a tocha.",
"Atrás de uma rocha, à luz da tocha: SHIO no CENTRO, grande, com o livro vermelho aberto nas mãos (páginas lisas), dedo erguido, olhar esperto. Ao fundo, desfocado, o olho do touro colossal começando a abrir.",
"Close dramático: TOTO no CENTRO segura a tocha com as duas mãos tremendo, lágrimas nos olhos e dentes cerrados, mas olhar decidido, luz laranja forte no rosto, escuridão em volta.",
"Escuridão azulada quase total: três pares de olhos arregalados (dos três heróis, um alto, um médio, um baixo) passam em fila na ponta dos pés bem ao lado do focinho gigante do touro, que é só uma silhueta. Tenso e engraçado.",
"Topo da montanha ao amanhecer, céu dourado e mar de nuvens. RIN à ESQUERDA corre com a mão estendida, os outros dois atrás. À DIREITA a SENSEI ao lado de um antigo portão de pedra coberto de musgo, empurrando a porta para fechar.",
"Close da SENSEI no CENTRO diante da fresta estreita do portão de pedra, um dedo erguido, olhar afiado e sério, luz dourada atrás dela, sombra no rosto.",
"RIN à ESQUERDA, séria e firme, punho no peito. SHIO à DIREITA, apoiado no ombro do TOTO, dá um sorriso discreto pela primeira vez. TOTO atrás no meio, emocionado, quase chorando. Luz do amanhecer.",
"SENSEI no CENTRO gargalha de cabeça para trás, braços abertos, e atrás dela o portão de pedra se abre por inteiro com luz intensa e pétalas ao vento.",
"Os três, de costas, embaixo, passando pelo portão: RIN à ESQUERDA pulando de alegria, SHIO no meio com a mão na testa, TOTO à DIREITA de joelhos, derrotado. À frente deles, uma SEGUNDA montanha, dez vezes maior, com raios e dragões minúsculos voando em volta.",
]
S3=[
"Rua estreita de cidade grande numa noite de inverno, chuva forte, reflexos de néon no asfalto. SAKI (hoje), de costas para nós, com guarda-chuva preto, parada diante da vitrine quente e âmbar de um café antigo.",
"Interior do café, luz baixa. SAKI (hoje) à ESQUERDA no balcão, cabelo úmido, tira o casaco. Ao fundo, à DIREITA, um homem de costas toca piano vertical, só se vê o coque e o colete.",
"Close do rosto da SAKI (hoje) no CENTRO, xícara parada a meio caminho da boca, olhos se arregalando de leve, a luz âmbar treme no rosto dela.",
"JUN (hoje) no CENTRO, sentado ao piano, vira o rosto por cima do ombro, mãos ainda nas teclas, lábios entreabertos, incrédulo.",
"SAKI (hoje) à ESQUERDA e JUN (hoje) à DIREITA, de pé, frente a frente, a dois metros um do outro, o café vazio entre eles, chuva na janela ao fundo. Sorrisos contidos e tristes.",
"Os dois (hoje) sentados frente a frente numa mesinha junto à janela com chuva. SAKI à ESQUERDA segura a xícara com as duas mãos, a mão esquerda escondida. JUN à DIREITA apoia o queixo na mão e olha para ela.",
"LEMBRANÇA, tons quentes e levemente desbotados: apartamento minúsculo e bagunçado, sol de fim de tarde. JUN do PASSADO à DIREITA toca um teclado velho no chão; SAKI do PASSADO à ESQUERDA, sentada encostada no ombro dele, olhos fechados, feliz.",
"LEMBRANÇA, tons quentes: varanda do apartamento ao anoitecer. JUN do PASSADO à DIREITA, passagem lisa na mão, olhar esperançoso. SAKI do PASSADO à ESQUERDA, surpresa, o sorriso sumindo.",
"LEMBRANÇA em azul frio: plataforma de trem vazia, neve caindo. JUN do PASSADO pequeno no CENTRO, mala na mão, sozinho, olha para trás; o trem com as portas abertas ao lado.",
"Presente, café. Close do JUN (hoje) no CENTRO, olhar baixo e ferido, xícara vazia, reflexo das gotas de chuva da janela no rosto.",
"Mesa do café. SAKI (hoje) à ESQUERDA inclina-se para a frente, aflita. JUN (hoje) à DIREITA, sobrancelhas franzidas, choque no rosto.",
"JUN (hoje) à DIREITA, de pé junto ao piano, abre um livro de partituras velho e gasto, e um envelope amarelado escorrega de dentro. SAKI (hoje) à ESQUERDA, sentada, leva a mão à boca.",
"Close das mãos do JUN segurando uma carta amarelada e dobrada, papel com linhas abstratas ilegíveis, uma gota caindo no papel. Fundo desfocado com luz âmbar. Nenhum rosto.",
"JUN (hoje) à DIREITA, sentado, a carta na mão, olhos marejados. SAKI (hoje) à ESQUERDA olha para a janela com chuva, sorriso triste, uma lágrima contida.",
"SAKI (hoje) à ESQUERDA, a mão esquerda sobre a mesa, com um anel de noivado bem visível. JUN (hoje) à DIREITA olha para o anel, imóvel. Luz fria da janela separando os dois.",
"JUN (hoje) à DIREITA, de pé ao lado do piano, uma mão sobre as teclas, olha para ela com ternura. SAKI (hoje) à ESQUERDA, em pé, casaco nos ombros, hesita e sorri de leve.",
"Close da SAKI (hoje) no CENTRO, olhos fechados, uma única lágrima, luz âmbar quente; ao fundo desfocado JUN toca piano de costas.",
"Manhã clara, sol entrando pelo café vazio, a chuva parou. JUN (hoje) no CENTRO, sozinho em pé junto à mesinha, lê o verso da carta amarelada; ao lado, uma xícara vazia com marca de batom. Um sorriso pequeno nasce no rosto dele.",
]
base="""Composição de CADA cena, em retrato 3:4: o cenário continua naturalmente ATÉ O TOPO (céu, parede, copas, janela), sem faixa lisa e sem emenda, mas os 40% DE CIMA ficam calmos e com pouco detalhe, porque balões entram ali depois; rostos e ação ficam nos 60% de baixo, grandes e legíveis no celular. Respeite quem está à ESQUERDA e quem está à DIREITA.
Varie ângulo e distância de câmera entre as cenas. Anatomia certa, só os personagens citados, um de cada.
Imagem 1 anexada = folha de personagens: copie rosto, cabelo, roupas, cores e proporções.
"""
for d,P in (('story2',S2),('story3',S3)):
    st=open(f'{B}/{d}/style.txt',encoding='utf-8').read()
    for a in range(1,19,2):
        open(f'{B}/{d}/p_{a:02d}_{a+1:02d}.txt','w',encoding='utf-8').write(f"""Gere UMA imagem com a ferramenta de imagens, paisagem 1536x1024: DUAS cenas de quadrinho independentes, lado a lado, cada uma ocupando exatamente METADE da largura (768x1024), separadas por uma faixa branca vertical fina exatamente no centro. Nada atravessa a faixa.
Metade ESQUERDA = CENA A: {P[a-1]}
Metade DIREITA = CENA B: {P[a]}
{base}{st}
Salve como raw_{a:02d}_{a+1:02d}.png na pasta atual. Só essa imagem: sem variações e sem reprocessar o PNG.
""")
