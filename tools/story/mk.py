style=open('style.txt',encoding='utf-8').read()
P={
1:"Rua de comércio de bairro, dia de sol. LEO caminha à ESQUERDA, mãos no bolso do moletom, e olha animado para uma lojinha de animais à direita, com toldo roxo e bandeirinhas de promoção lisas, sem escrita.",
2:"Dentro da lojinha de animais, aconchegante e cheia de gaiolas e plantas. LEO à ESQUERDA mostra a carteira aberta e quase vazia, sem graça. O LOJISTA à DIREITA, atrás do balcão, com a mão no queixo, pensando.",
3:"Mesma lojinha. O LOJISTA à DIREITA apresenta com os dois braços, orgulhoso demais, o PICO, que está pousado no balcão no CENTRO, de olhos fechados, fingindo ser um anjinho. LEO à ESQUERDA, boquiaberto, olhos arregalados.",
4:"Mesma lojinha. LEO à ESQUERDA, braços cruzados, sobrancelha levantada, desconfiado. O LOJISTA à DIREITA desvia o olhar, suando frio, sorriso amarelo. PICO aparece pequeno no balcão ao fundo, olhando torto para o lojista.",
5:"Close cômico: PICO enorme no CENTRO, bico escancarado gritando, asas abertas, topete em pé, ofendidíssimo, fundo com linhas de ação radiais laranja e amarelas. Só o Pico.",
6:"Apartamento minúsculo e meio escuro: cama, mesinha e cozinha amontoadas, uma lâmpada fraca, móveis velhos. PICO à DIREITA, pousado no encosto de uma cadeira, aponta a asa para tudo como um fiscal exigente. LEO à ESQUERDA, ombros caídos, envergonhado.",
7:"Mesma cozinha do apartamento. PICO à DIREITA, sentado na mesa como um rei, guardanapo no pescoço, barriga estufada, cercado de pratos vazios, um bolo pela metade, um bife e uma xícara de chá. LEO à ESQUERDA, de avental, trazendo mais um prato, exausto.",
8:"Mesmo apartamento à noite, luz azul e um abajur aceso. LEO à ESQUERDA, sentado no chão encostado na cama, corado, fala baixinho, olhando para um porta-retrato com a foto da MINA que ele segura. PICO à DIREITA, na cama, uma asa no peito como quem jura, com um sorrisinho nada confiável.",
9:"Porta do apartamento aberta, manhã clara. MINA à DIREITA, na entrada, encantada, se inclina com as mãos juntas para ver o PICO, pousado no ombro do LEO, à ESQUERDA. LEO nervoso e corado.",
10:"Close: PICO no CENTRO, voando, bico escancarado, gritando feliz, uma asa apontando para o LEO, que está pequeno atrás, à ESQUERDA, em pânico, com a mão esticada tentando impedir. Linhas de ação radiais cor-de-rosa. MINA não aparece.",
11:"Fundo rosa suave com brilhos. MINA à DIREITA, corada, sorriso doce, mãos juntas no peito, olhar baixo. LEO à ESQUERDA, vermelho como tomate, congelado, boca aberta, vapor saindo das orelhas.",
12:"Sala do apartamento. MINA à DIREITA abraça o PICO bem apertado, bochecha com bochecha, feliz; PICO com cara de vitória. LEO à ESQUERDA, de joelhos no chão, derrotado, todo em tons de cinza, com uma nuvenzinha escura em cima.",
13:"Mesmo apartamento à noite, luar na janela. LEO à ESQUERDA, deitado na cama, cobertor até o queixo, olhar cansado para o lado. PICO à DIREITA, na cabeceira de uma cadeira, asas na cintura, dando bronca com ar de sábio.",
}
def comp(n): return f"CENA {n}: {P[n]}"
base="""Composição de CADA cena, em retrato 3:4: os 42% DE CIMA ficam livres e calmos (parede, céu, fundo simples), porque os balões entram ali depois; cabeças e ação ficam TODAS nos 58% de baixo, grandes e legíveis numa tela de celular. Respeite quem está à ESQUERDA e quem está à DIREITA.
Anatomia certa, só os personagens citados em cada cena, um de cada.
Imagem 1 anexada = folha de personagens: copie rosto, cabelo, roupas, cores e proporções.
"""
for a,b in [(1,2),(3,4),(5,10),(6,7),(8,13),(9,11)]:
    t=f"""Gere UMA imagem com a ferramenta de imagens, paisagem 1536x1024: DUAS cenas de quadrinho independentes, lado a lado, cada uma ocupando exatamente METADE da largura (768x1024), separadas por uma faixa branca vertical fina exatamente no centro. Nada atravessa a faixa.
Metade ESQUERDA = {comp(a)}
Metade DIREITA = {comp(b)}
"""+base+style+f"\nSalve como raw_{a:02d}_{b:02d}.png na pasta atual. Só essa imagem: sem variações e sem reprocessar o PNG.\n"
    open(f'p_{a:02d}_{b:02d}.txt','w',encoding='utf-8').write(t)
t="Gere UMA imagem com a ferramenta de imagens, retrato 768x1024 (3:4), uma única cena de quadrinho.\n"+comp(12)+"\n"+base+style+"\nSalve como raw_12.png na pasta atual. Só essa imagem: sem variações e sem reprocessar o PNG.\n"
open('p_12.txt','w',encoding='utf-8').write(t)
