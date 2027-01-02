import json,re
K={'人':'ひと','山':'やま','下':'した','上':'うえ','石':'いし','三つ':'みっつ','一つ':'ひとつ','百人':'ひゃくにん','少':'すく','多':'おお','本':'ほん','足':'あし','私':'わたし','目':'め','一人':'ひとり','三人':'さんにん','四人':'よにん','水':'みず','中':'なか','暗':'くら','力':'ちから','高':'たか','大':'おお','小':'ちい','馬':'うま','手':'て','好':'す','三年':'さんねん','長':'なが','安':'やす','火':'ひ','森':'もり','大好':'だいす','茶':'ちゃ','肉':'にく'}
keys=sorted(K,key=len,reverse=True)
def f(s): return re.sub('|'.join(keys),lambda m:'{%s|%s}'%(m[0],K[m[0]]),s)
def q(s): return json.dumps(s,ensure_ascii=False)
R,S,T,N,Z,C='リン','シオ','トト','ナギ','せんせい','cap'
# balao: (quem, lado, largura, jp, pt, flags)
ch2=[
('w','Centenas de aventureiros ao pé da segunda montanha',[(C,'l',92,'つぎの 山の 下に 百人 います。','Ao pé da próxima montanha há cem pessoas.'),(T,'r',80,'人が 多すぎます…','Tem gente demais…','low')]),
('','Sensei ergue uma pedra vermelha que brilha',[(Z,'c',80,'これは あかい 石です。','Isto é uma pedra vermelha.'),(Z,'c',86,'この 石を もってきて ください。','Tragam esta pedra, por favor.'),(Z,'c',86,'でも、 石は 三つしか ありません。','Mas só existem três pedras.','low')]),
('h','Rin chocada',[(R,'l',96,'百人に 三つ？！','Três para cem pessoas?!','loud')]),
('h','Toto pálido',[(T,'r',96,'少なすぎます…','É pouco demais…')]),
('','Os três sobem a trilha conversando',[(S,'r',80,'石は 山の 上に あります。','As pedras ficam no alto da montanha.'),(R,'l',70,'どうして わかりますか。','Como você sabe?'),(S,'r',70,'この 本に あります。','Está neste livro.','low'),(T,'l',86,'シオさんの 本は べんりですね。','O seu livro é prático, hein, Shio.','low')]),
('w','Ponte de corda sobre o abismo, na tempestade',[(C,'l',92,'みちは せまいです。 とても 高いです。','O caminho é estreito. É muito alto.'),(T,'r',80,'かえりたいです…','Quero voltar…','low')]),
('','Toto trava no meio da ponte',[(R,'l',70,'トトさん、 はやく！','Toto, rápido!'),(T,'r',70,'だめです。 下が こわ','')]),
('h','Alguém salta por cima deles',[(N,'c',96,'おそいですね。','Que lentos, hein.')]),
('h','Rin e Toto olham para cima',[(R,'l',96,'だれですか？！','Quem é?!','loud')]),
('','Nagi e o macaquinho Momo, no fim da ponte',[(N,'r',80,'私は ナギです。 これは モモです。','Eu sou a Nagi. Este é o Momo.'),(R,'l',70,'いっしょに いきませんか。','Não quer ir com a gente?'),(N,'r',80,'いいえ。 グループは きらいです。','Não. Não gosto de grupo.','low'),(N,'r',80,'一人の ほうが はやいです。','Sozinha é mais rápido.','low')]),
('h','Rin e Toto encaram Shio, rindo',[(R,'l',96,'だれの ことばですか。','De quem é essa frase, hein?')]),
('h','Shio, sem graça, se esconde no cachecol',[(S,'r',96,'…しりません。','…Não sei.')]),
('','Um lago no alto da montanha, com algo vermelho brilhando no fundo',[(C,'l',92,'ゆうがたです。 大きい いけが あります。','É fim de tarde. Há um lago grande.'),(S,'r',70,'石は 水の 中です。','A pedra está dentro da água.'),(T,'r',80,'私は およぎたくないです…','Eu não quero nadar…','low'),(R,'l',70,'私が いきます！','Eu vou!','low')]),
('w','Rin mergulha até a pedra vermelha',[(C,'l',92,'水の 中は とても 暗いです。','Dentro da água é muito escuro.')]),
('','Toto puxa Rin e a pedra para fora',[(S,'l',70,'トトさん、 はやく！','Toto, rápido!'),(T,'r',80,'力は あります！！','Força eu tenho!!','loud'),(R,'l',80,'ありがとう ございます！','Muito obrigada!','low')]),
('h','As mãos da Rin na pedra',[(R,'l',96,'あたたかいです。','Está quentinha.')]),
('h','Shio confere o livro, intrigado',[(S,'r',96,'本に ありません…','Não está no livro…')]),
('','Os três em volta da fogueira',[(R,'l',70,'石は 一つ もらいました！','Conseguimos uma pedra!'),(T,'r',80,'お茶が のみたいです。 肉も たべたいです。','Quero tomar chá. Também quero comer carne.'),(S,'l',86,'三人の ほうが… あたたかいですね。','Em três é… mais quentinho, né.','low'),(T,'r',60,'シオさん…！','Shio…!','low')]),
('','Shio conta a história do livro',[(R,'l',94,'どうして この 山に きましたか。','Por que você veio para esta montanha?'),(S,'r',80,'これは ちちの 本です。','Este livro é do meu pai.'),(S,'r',80,'ちちも ここに きました。','Ele também veio aqui.','low'),(T,'l',60,'いま どこに いますか。','E onde ele está agora?','low'),(S,'r',60,'…わかりません。','…Não sei.','low')]),
('w','Todos dormem; uma mãozinha peluda pega a pedra',[(C,'l',42,'よる、 三人は ねて います。','À noite, os três estão dormindo.','low')]),
('h','Momo foge com a pedra, pedindo silêncio',[]),
('h','Nagi sob a lua, com a pedra',[(N,'r',96,'もらいますよ。','Vou ficar com isto.')]),
('','De manhã, a pedra sumiu',[(R,'l',80,'石が ありません！','A pedra não está aqui!','loud'),(T,'r',60,'え？ どうして？','Hein? Por quê?'),(S,'r',80,'さるの けが ありますよ。','Tem pelo de macaco aqui.','low'),(R,'l',70,'モモですね！','Foi o Momo, né!','low')]),
('','A sombra de um pássaro colossal cobre os três',[(T,'l',56,'あの とりは 大きすぎます！！','Aquele pássaro é grande demais!!','loud'),(R,'l',70,'どこに いきますか。','Para onde ele vai?','low'),(S,'r',80,'…ナギさんの 石です。','…Atrás da pedra da Nagi.','low')]),
]
ch2[6]=('','Toto trava no meio da ponte',[(R,'l',70,'トトさん、 はやく！','Toto, rápido!'),(T,'r',74,'だめです… 下は いやです…',''),(R,'l',80,'私の 目を みて ください。','Olhe nos meus olhos.','low'),(T,'r',60,'目…？ はい…','Nos olhos…? Tá…','low')])
ch2[6][2][1]=(T,'r',74,'だめです。 とても 高いです…','Não dá. É muito alto…')
ch3=[
('w','O pássaro gigante voa em volta do pico',[(C,'l',92,'大きい とりが 山の 上に います。','Um pássaro enorme está sobre a montanha.'),(R,'l',60,'いきましょう！','Vamos!','x3 y60')]),
('','Os três correm montanha acima',[(T,'r',96,'どうして とりの ほうに いきますか？！','Por que vamos para o lado do pássaro?!'),(R,'l',80,'ナギさんが いますから！','Porque a Nagi está lá!','low'),(S,'r',80,'石も ありますから。','E a pedra também está.','low'),(T,'r',60,'かえりたいです…','Quero voltar…','low')]),
('','Nagi pendurada no penhasco, abraçada à pedra',[(N,'r',86,'モモ、 石を もって ください！','Momo, segure a pedra!'),(R,'l',80,'ナギさん！！','Nagi!!','loud low')]),
('h','Nagi grita para irem embora',[(N,'r',96,'いって ください！','Vão embora!')]),
('h','Rin, decidida',[(R,'l',96,'いいえ！','Não!','loud')]),
('','Corrente humana: Toto segura Shio, que segura Rin, que segura Nagi',[(R,'l',60,'私の 手を もって ください！','Segure a minha mão!','x2 y2'),(N,'l',39,'石は モモが もって います。','A pedra está com o Momo.','x59 y34'),(R,'l',43,'石は ほしくないです！','Eu não quero a pedra!','x1 y42'),(T,'r',42,'力は あります！！','Força eu tenho!!','loud low x57 y56')]),
('w','Todos caídos no chão, ofegantes',[(N,'r',80,'どうして てつだいましたか。','Por que vocês me ajudaram?'),(R,'l',86,'ともだちが ほしいからです！','Porque eu quero ter amigos!','low')]),
('h','Nagi vira o rosto, corada',[(N,'r',96,'…おもしろい 人ですね。','…Você é uma figura.','low')]),
('h','A pedra começa a rachar no colo do Momo',[]),
('','Os quatro em volta da pedra que racha e brilha',[(T,'r',60,'石が… あついです！','A pedra… está quente!'),(S,'l',80,'石じゃ ありません。','Não é uma pedra.'),(R,'l',60,'じゃ、 なんですか。','Então o que é?','low'),(S,'r',80,'たまごです！！','É um ovo!!','loud low')]),
('w','O olho imenso do pássaro surge na névoa',[(T,'r',60,'あ…','Ah…','low')]),
('','O pássaro pousa diante deles',[(T,'l',80,'私は おいしくないです！！','Eu não sou gostoso!!','loud'),(S,'r',94,'いいえ。 あの とりの たまごです。','Não. O ovo é daquele pássaro.','low'),(R,'l',80,'たまごを あげましょう。','Vamos dar o ovo para ele.','low')]),
('','Nagi abraça o ovo, em dúvida',[(N,'r',86,'でも、 石が ほしいです。 三年 まちました。','Mas eu quero a pedra. Esperei três anos.'),(R,'l',50,'私も ほしいです。','Eu também quero.','low'),(R,'l',86,'でも、 とりは もっと まちましたよ。','Mas o pássaro esperou mais ainda.','low')]),
('w','Nagi entrega o ovo ao pássaro',[(C,'l',92,'ナギさんは とりに たまごを あげました。','Nagi deu o ovo ao pássaro.'),(N,'r',50,'どうぞ。','Aqui está.','low')]),
('h','O filhote sai do ovo',[(R,'l',96,'かわいい！','Que fofo!','loud')]),
('h','Toto chora de emoção',[(T,'r',96,'かわいすぎます…','É fofo demais…')]),
('','Todos voam nas costas do pássaro',[(R,'l',46,'たのしいです！','Que divertido!','x2 y2'),(T,'r',50,'高すぎます！！','É alto demais!!','loud x50 y2'),(S,'l',70,'馬より はやいですね。','É mais rápido que um cavalo, né.','low'),(N,'r',70,'…はい。 たのしいです。','…Sim. É divertido.','low')]),
('','A Sensei espera no alto da montanha',[(Z,'r',60,'石は どこですか。','Onde está a pedra?'),(N,'l',90,'ありません。 とりに あげました。','Não temos. Demos para o pássaro.'),(Z,'r',70,'三年 まちましたね。 いいですか。','Você esperou três anos, né. Tudo bem?','low'),(N,'l',60,'…はい。 いいです。','…Sim. Tudo bem.','low')]),
('w','A Sensei cai na risada',[(Z,'c',80,'石は ありませんよ。','Não existe pedra nenhuma.'),(Z,'c',86,'たまごしか ありません！','Só existem ovos!','loud low')]),
('','A Sensei aprova os quatro',[(Z,'c',86,'いい 人しか つぎに いきません。','Só gente boa vai para a próxima.'),(Z,'c',60,'四人とも どうぞ！',''),(T,'r',70,'ありがとう ございます…！','Muito obrigado…!','low')]),
('h','Nagi vai embora sozinha',[(N,'r',96,'じゃ、 私は 一人で…','Bom, eu vou sozinha…')]),
('h','Rin estende a mão',[(R,'l',96,'いっしょに いきませんか。','Não quer ir com a gente?')]),
('','Nagi volta; os quatro juntos',[(S,'l',80,'一人の ほうが はやいですよ。','Sozinha é mais rápido, viu.'),(N,'r',80,'でも、 四人の ほうが たのしいです。','Mas em quatro é mais divertido.','low'),(T,'l',60,'ナギさん…！','Nagi…!','low')]),
('w','O mar imenso e um navio velho',[(Z,'r',70,'つぎは うみです。','A próxima é no mar.'),(T,'l',86,'およぎたくないです…','Eu não quero nadar…','low')]),
]
ch3[19][2][1]=(Z,'c',60,'どうぞ、 四人で！','Podem passar, os quatro!')
def panels(ch):
    o=[]
    for i,(s,alt,bs) in enumerate(ch,1):
        L=[]
        for b in bs:
            fl=b[5].split() if len(b)>5 else []
            t='' if b[0]==C else f" t:'{b[1]}',"
            L.append(f"        {{ who:{q(b[0])}, w:{b[2]},{' low:true,' if 'low' in fl else ''}{t}{' loud:true,' if 'loud' in fl else ''}{''.join(f' {z[0]}:{z[1:]},' for z in fl if z[0] in 'xy')} jp:{q(f(b[3]))}, pt:{q(b[4])} }},")
        sh=f" s:'{s}'," if s else ''
        o.append(f"      {{ img:'{i:02d}.webp',{sh} alt:{q(alt)}, b:["+("\n"+"\n".join(L)+"\n      ] }," if L else "] },"))
    return "\n".join(o)
G={"ほう":"lado (A の ほうが = A é mais…)","いい":"bom","もってきて":"traga (de もってくる)","もって":"segure (de もつ)","みて":"olhe (de みる)","いって":"vá (de いく)","ねて":"dormindo (de ねる)","はやく":"rápido!","いきましょう":"vamos!","いきませんか":"não quer ir?","いきません":"não vai","いきますか":"vai?","いきます":"vou, vai","かえりたい":"quero voltar para casa","のみたい":"quero beber","たべたい":"quero comer","およぎたくない":"não quero nadar","ほしくない":"não quero (a coisa)","ほしい":"quero (a coisa)","おいしくない":"não é gostoso","もらいました":"ganhamos, conseguimos","もらいます":"vou ficar com","あげました":"dei, deu","あげましょう":"vamos dar","まちました":"esperei, esperou","てつだいました":"ajudou","わかります":"entende, sabe","しりません":"não sei","あります":"há, tem (coisa)","ありません":"não há, não tem","ありますよ":"tem, viu","います":"há, está (ser vivo)","たまご":"ovo","とり":"pássaro","さる":"macaco","け":"pelo","いけ":"lago","ちち":"meu pai","きました":"veio","わかりません":"não sei","いま":"agora","うみ":"mar","グループ":"grupo","ことば":"palavras, frase","あかい":"vermelho","あたたかい":"quentinho","あつい":"quente","せまい":"estreito","かわいい":"fofo","かわいすぎます":"é fofo demais","おもしろい":"interessante, divertido","たのしい":"divertido","たのしいです":"é divertido","べんり":"prático, útil","だめ":"não dá","おそい":"lento","もっと":"mais","どうして":"por quê","どこ":"onde","だれ":"quem","だれの":"de quem","なん":"o quê","どうぞ":"por favor, pode","ありがとう":"obrigado","これ":"isto","この":"este","あの":"aquele","つぎ":"próximo","みち":"caminho","よる":"noite","ゆうがた":"fim de tarde","ともだち":"amigo","いっしょに":"junto","とても":"muito","でも":"mas","じゃ":"bom, então","いいえ":"não","はい":"sim","え":"hein?","あ":"ah","さん":"(tratamento educado depois do nome)","です":"é / está (educado)","ですか":"é…? (pergunta)","ですね":"é…, né","百人":"cem pessoas","三つ":"três (coisas)","一つ":"um (coisa)","三人":"três pessoas","四人":"quatro pessoas","一人":"uma pessoa; sozinho","三年":"três anos","お茶":"chá"}
def story(id,title,pt,sub,cover,vocab,ch,qs):
    v=", ".join("{ jp:%s, pt:%s }"%(q(a),q(b)) for a,b in vocab)
    qq=",\n      ".join("{ q:%s, a:%s }"%(q(a),q(b)) for a,b in qs)
    gl=", ".join(f"{q(a)}: {q(b)}" for a,b in G.items())
    return f"""  {{
    id:'{id}', title:{q(title)}, pt:{q(pt)}, level:'Básico 4', xp:120, page:true,
    sub:{q(sub)}, dir:'stories/{id}/', cover:'{cover}',
    cast:[["リン", "Rin"], ["シオ", "Shio"], ["トト", "Toto"], ["ナギ", "Nagi"], ["モモ", "Momo"]],
    vocab:[{v}],
    gloss:{{{gl}}},
    panels:[
{panels(ch)}
    ],
    questions:[{qq}],
  }},
"""
a=story('st4','あかい {石|いし}','A pedra vermelha · Portão 2','O Portão de Pedra, capítulo 2: cem pessoas, três pedras e uma rival que detesta grupos.','10.webp',
 [('もってきて ください','traga, por favor'),('しか 〜ません','só, apenas'),('いけ','lago'),('さる','macaco'),('あたたかい','quentinho'),('〜たくない','não quero (fazer)')],ch2,
 [('石は いくつ ありますか。','三つしか ありません。'),('ナギさんは どうして 一人ですか。','グループが きらいですから。'),('石は どこに ありましたか。','いけの 中に ありました。'),('だれが 石を もらいましたか。','モモです。')])
b=story('st5','ナギと モモ','Nagi e Momo · Portão 3','O Portão de Pedra, capítulo 3: um pássaro colossal, um penhasco e uma escolha difícil.','17.webp',
 [('とり','pássaro'),('たまご','ovo'),('〜じゃ ありません','não é'),('ほしい','querer (uma coisa)'),('あげます','dar'),('〜より','mais do que…')],ch3,
 [('あかい 石は なんですか。','とりの たまごです。'),('ナギさんは なんねん まちましたか。','三年 まちました。'),('だれに たまごを あげましたか。','とりに あげました。'),('つぎは どこですか。','うみです。')])
import sys
p='stories.js'; s=open(p,encoding='utf-8',newline='').read()
if "id:'st4'" in s: s=s[:s.index("  {\n    id:'st4'")]+'];\n'
i=s.rindex('];'); s=s[:i]+a+b+s[i:]
s=s.replace("//  low = balão no pé","//  page:true = página de mangá; painel s:'w' = largo 4:3, s:'h' = meia largura (dois lado a lado).\n//  low = balão no pé") if 'page:true = ' not in s else s
open(p,'w',encoding='utf-8',newline='').write(s)
print(len(ch2),len(ch3),sum(len(x[2]) for x in ch2),sum(len(x[2]) for x in ch3), [ [c[0] for c in ch].count(k) for ch in (ch2,ch3) for k in ('','w','h')])
