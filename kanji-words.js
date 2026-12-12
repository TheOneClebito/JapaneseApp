// ============================================================
//  PALAVRAS com os 25 kanji aprendidos (modo "Palavras" do quiz).
//  w = forma escrita; furigana {kanji|leitura} SÓ nos kanji ainda
//  não aprendidos (os 25 aparecem "pelados" para você treinar).
//  read = leitura completa da palavra | mean = significado.
//  Objetivo: forçar leituras específicas (ex.: 金 = kane / kin).
// ============================================================
window.KANJI_WORDS = [
  // 日
  { w:'日本', read:'にほん', mean:'Japão' },
  { w:'{毎|まい}日', read:'まいにち', mean:'todo dia' },
  // 月
  { w:'{今|こん}月', read:'こんげつ', mean:'este mês' },
  { w:'月{曜|よう}日', read:'げつようび', mean:'segunda-feira' },
  { w:'月', read:'つき', mean:'lua' },
  // 木
  { w:'木{曜|よう}日', read:'もくようび', mean:'quinta-feira' },
  { w:'木', read:'き', mean:'árvore' },
  // 山
  { w:'火山', read:'かざん', mean:'vulcão' },
  { w:'{富|ふ}{士|じ}山', read:'ふじさん', mean:'Monte Fuji' },
  { w:'山', read:'やま', mean:'montanha' },
  // 川
  { w:'川', read:'かわ', mean:'rio' },
  // 田
  { w:'田中', read:'たなか', mean:'Tanaka (sobrenome)' },
  // 人
  { w:'一人', read:'ひとり', mean:'uma pessoa / sozinho' },
  { w:'二人', read:'ふたり', mean:'duas pessoas' },
  { w:'日本人', read:'にほんじん', mean:'japonês (pessoa)' },
  // 口
  { w:'{入|いり}口', read:'いりぐち', mean:'entrada' },
  { w:'人口', read:'じんこう', mean:'população' },
  { w:'口', read:'くち', mean:'boca' },
  // 車
  { w:'{自|じ}{転|てん}車', read:'じてんしゃ', mean:'bicicleta' },
  { w:'{電|でん}車', read:'でんしゃ', mean:'trem' },
  { w:'車', read:'くるま', mean:'carro' },
  // 門
  { w:'{専|せん}門', read:'せんもん', mean:'especialidade' },
  { w:'門', read:'もん', mean:'portão' },
  // 火
  { w:'火{曜|よう}日', read:'かようび', mean:'terça-feira' },
  { w:'花火', read:'はなび', mean:'fogos de artifício' },
  // 水
  { w:'水{曜|よう}日', read:'すいようび', mean:'quarta-feira' },
  { w:'水', read:'みず', mean:'água' },
  // 金 (kane vs kin)
  { w:'お金', read:'おかね', mean:'dinheiro' },
  { w:'金{曜|よう}日', read:'きんようび', mean:'sexta-feira' },
  // 土
  { w:'土{曜|よう}日', read:'どようび', mean:'sábado' },
  { w:'土', read:'つち', mean:'terra / solo' },
  // 子
  { w:'子{供|ども}', read:'こども', mean:'criança' },
  { w:'女子', read:'じょし', mean:'feminino / garota' },
  // 女
  { w:'女', read:'おんな', mean:'mulher' },
  { w:'{彼|かの}女', read:'かのじょ', mean:'ela / namorada' },
  // 学
  { w:'大学', read:'だいがく', mean:'universidade' },
  { w:'学{校|こう}', read:'がっこう', mean:'escola' },
  { w:'学生', read:'がくせい', mean:'estudante' },
  // 生 (sei / i)
  { w:'先生', read:'せんせい', mean:'professor(a)' },
  { w:'生きる', read:'いきる', mean:'viver' },
  // 先
  { w:'先月', read:'せんげつ', mean:'mês passado' },
  // 私
  { w:'私', read:'わたし', mean:'eu' },
  // 一〜五
  { w:'一{時|じ}', read:'いちじ', mean:'uma hora (1h)' },
  { w:'一つ', read:'ひとつ', mean:'um (coisa)' },
  { w:'三人', read:'さんにん', mean:'três pessoas' },
  { w:'四月', read:'しがつ', mean:'abril' },
  { w:'五月', read:'ごがつ', mean:'maio' },
  { w:'二つ', read:'ふたつ', mean:'dois (coisas)' },
  // 六〜十 (novos)
  { w:'六つ', read:'むっつ', mean:'seis (coisas)' },
  { w:'六{時|じ}', read:'ろくじ', mean:'seis horas (6h)' },
  { w:'七つ', read:'ななつ', mean:'sete (coisas)' },
  { w:'八つ', read:'やっつ', mean:'oito (coisas)' },
  { w:'九つ', read:'ここのつ', mean:'nove (coisas)' },
  { w:'九{時|じ}', read:'くじ', mean:'nove horas (9h)' },
  { w:'十', read:'とお', mean:'dez' },
  { w:'十{時|じ}', read:'じゅうじ', mean:'dez horas (10h)' },
  // 百 千 万 円 年 (novos)
  { w:'百', read:'ひゃく', mean:'cem (100)' },
  { w:'三百', read:'さんびゃく', mean:'trezentos (300)' },
  { w:'千', read:'せん', mean:'mil (1000)' },
  { w:'三千', read:'さんぜん', mean:'três mil (3000)' },
  { w:'一万', read:'いちまん', mean:'dez mil (10.000)' },
  { w:'円', read:'えん', mean:'iene' },
  { w:'百円', read:'ひゃくえん', mean:'100 ienes' },
  { w:'千円', read:'せんえん', mean:'1000 ienes' },
  { w:'一年', read:'いちねん', mean:'um ano' },
  { w:'年', read:'とし', mean:'ano / idade' },
  // 上 下 中 大 小 (novos)
  { w:'上', read:'うえ', mean:'em cima' },
  { w:'上{手|ず}', read:'じょうず', mean:'habilidoso / bom em' },
  { w:'下', read:'した', mean:'embaixo' },
  { w:'{地|ち}下{鉄|てつ}', read:'ちかてつ', mean:'metrô' },
  { w:'下{手|た}', read:'へた', mean:'ruim em (pouco habilidoso)' },
  { w:'中', read:'なか', mean:'dentro / meio' },
  { w:'中{国|ごく}', read:'ちゅうごく', mean:'China' },
  { w:'大きい', read:'おおきい', mean:'grande' },
  { w:'大{変|へん}', read:'たいへん', mean:'difícil / trabalhoso' },
  { w:'小さい', read:'ちいさい', mean:'pequeno' },
  { w:'小学生', read:'しょうがくせい', mean:'aluno do primário' },
  // 本 半 分 力 何 (novos)
  { w:'本', read:'ほん', mean:'livro' },
  { w:'本{屋|や}', read:'ほんや', mean:'livraria' },
  { w:'半分', read:'はんぶん', mean:'metade' },
  { w:'半年', read:'はんとし', mean:'meio ano' },
  { w:'五{時|じ}半', read:'ごじはん', mean:'cinco e meia (5h30)' },
  { w:'分かる', read:'わかる', mean:'entender' },
  { w:'五分', read:'ごふん', mean:'cinco minutos' },
  { w:'力', read:'ちから', mean:'força' },
  { w:'何', read:'なに', mean:'o que' },
  { w:'何{時|じ}', read:'なんじ', mean:'que horas' },
  { w:'何人', read:'なんにん', mean:'quantas pessoas' },
  // 明 休 体 好 男 (semana 6)
  { w:'明るい', read:'あかるい', mean:'claro / alegre' },
  { w:'{説|せつ}明', read:'せつめい', mean:'explicação' },
  { w:'明日', read:'あした', mean:'amanhã' },
  { w:'休み', read:'やすみ', mean:'descanso / folga' },
  { w:'{昼|ひる}休み', read:'ひるやすみ', mean:'intervalo do almoço' },
  { w:'体', read:'からだ', mean:'corpo' },
  { w:'体力', read:'たいりょく', mean:'força física' },
  { w:'体{育|いく}', read:'たいいく', mean:'educação física' },
  { w:'好き', read:'すき', mean:'gostar (de)' },
  { w:'好物', read:'こうぶつ', mean:'comida/coisa favorita' },
  { w:'男', read:'おとこ', mean:'homem' },
  { w:'男の子', read:'おとこのこ', mean:'menino' },
  { w:'長男', read:'ちょうなん', mean:'filho mais velho' },
  { w:'男子学生', read:'だんしがくせい', mean:'estudante (do sexo masculino)' },
  // 林 森 間 畑 岩 (semana 7)
  { w:'林', read:'はやし', mean:'bosque / mata' },
  { w:'森', read:'もり', mean:'floresta' },
  { w:'森林', read:'しんりん', mean:'floresta (mata)' },
  { w:'間', read:'あいだ', mean:'entre / intervalo' },
  { w:'人間', read:'にんげん', mean:'ser humano' },
  { w:'{時|じ}間', read:'じかん', mean:'tempo / hora' },
  { w:'一{週|しゅう}間', read:'いっしゅうかん', mean:'uma semana' },
  { w:'間に{合|あ}う', read:'まにあう', mean:'chegar a tempo' },
  { w:'畑', read:'はたけ', mean:'horta / campo cultivado' },
  { w:'花畑', read:'はなばたけ', mean:'campo de flores' },
  { w:'岩', read:'いわ', mean:'rocha / rochedo' },
  { w:'岩山', read:'いわやま', mean:'montanha rochosa' },
  { w:'十二{時|じ}半', read:'じゅうにじはん', mean:'12h30 (meio-dia e meia)' },
  // 目 (Básico 4)
  { w:'目', read:'め', mean:'olho' },
  // 耳 (Básico 4)
  { w:'耳', read:'みみ', mean:'orelha' },
  // 手 (Básico 4)
  { w:'手', read:'て', mean:'mão' },
  { w:'上手', read:'じょうず', mean:'habilidoso, bom em' },
  { w:'下手', read:'へた', mean:'inábil, ruim em' },
  // 足 (Básico 4)
  { w:'足', read:'あし', mean:'pé, perna' },
  // 雨 (Básico 4)
  { w:'雨', read:'あめ', mean:'chuva' },
  { w:'大雨', read:'おおあめ', mean:'chuva forte' },
  // 竹 (Básico 4)
  { w:'竹', read:'たけ', mean:'bambu' },
  { w:'竹の子', read:'たけのこ', mean:'broto de bambu' },
  { w:'竹田さん', read:'たけださん', mean:'Sr. Takeda' },
  { w:'竹林', read:'ちくりん', mean:'bosque de bambu' },
  // 米 (Básico 4)
  { w:'米', read:'こめ', mean:'arroz' },
  { w:'米{国|こく}', read:'べいこく', mean:'EUA' },
  { w:'中米', read:'ちゅうべい', mean:'América Central' },
  { w:'{南|なん}米', read:'なんべい', mean:'América do Sul' },
  // 貝 (Básico 4)
  { w:'貝', read:'かい', mean:'marisco, concha' },
  { w:'貝がら', read:'かいがら', mean:'concha' },
  // 石 (Básico 4)
  { w:'石', read:'いし', mean:'pedra' },
  { w:'石{油|ゆ}', read:'せきゆ', mean:'petróleo' },
  { w:'{化|か}石', read:'かせき', mean:'fóssil' },
  // 糸 (Básico 4)
  { w:'糸', read:'いと', mean:'fio, linha' },
  { w:'{毛|け}糸', read:'けいと', mean:'fio de lã' },
  // Básico 4 — palavras do exercício (目上, 目次, 雨水…)
  { w:'目上', read:'めうえ', mean:'(pessoa) superior' },
  { w:'目{次|じ}', read:'もくじ', mean:'índice' },
  { w:'目{的|てき}', read:'もくてき', mean:'objetivo' },
  { w:'耳{鼻科|びか}', read:'じびか', mean:'otorrinolaringologia' },
  { w:'{右|みぎ}手', read:'みぎて', mean:'mão direita' },
  { w:'{運転|うんてん}手', read:'うんてんしゅ', mean:'motorista' },
  { w:'手{紙|がみ}', read:'てがみ', mean:'carta' },
  { w:'{不|ふ}足', read:'ふそく', mean:'insuficiente, falta' },
  { w:'足りる', read:'たりる', mean:'ser suficiente, bastar' },
  { w:'足りません', read:'たりません', mean:'não é suficiente, falta' },
  { w:'一足', read:'いっそく', mean:'um par (de calçados)' },
  { w:'四足', read:'よんそく', mean:'quatro pares' },
  { w:'雨水', read:'あまみず', mean:'água da chuva' },
  { w:'小雨', read:'こさめ', mean:'chuva fina, garoa' },
  { w:'雨{天|てん}', read:'うてん', mean:'tempo chuvoso' },
  { w:'雨の日', read:'あめのひ', mean:'dia de chuva' },
  { w:'石川{県|けん}', read:'いしかわけん', mean:'província de Ishikawa' },
  { w:'竹下さん', read:'たけしたさん', mean:'Sr. Takeshita' },
  // 花 (Básico 4)
  { w:'花', read:'はな', mean:'flor' },
  { w:'生け花', read:'いけばな', mean:'arranjo floral (ikebana)' },
  { w:'生花', read:'せいか', mean:'flores naturais' },
  { w:'花{見|み}', read:'はなみ', mean:'ver as cerejeiras (hanami)' },
  { w:'花{屋|や}', read:'はなや', mean:'floricultura' },
  // 茶 (Básico 4)
  { w:'お茶', read:'おちゃ', mean:'chá' },
  { w:'{紅|こう}茶', read:'こうちゃ', mean:'chá preto' },
  { w:'茶{色|いろ}', read:'ちゃいろ', mean:'marrom' },
  { w:'{喫|きっ}茶{店|てん}', read:'きっさてん', mean:'cafeteria' },
  { w:'{緑|りょく}茶', read:'りょくちゃ', mean:'chá verde' },
  // 肉 (Básico 4)
  { w:'肉', read:'にく', mean:'carne' },
  { w:'牛肉', read:'ぎゅうにく', mean:'carne bovina' },
  { w:'鳥肉', read:'とりにく', mean:'carne de ave, frango' },
  { w:'肉体', read:'にくたい', mean:'corpo (físico)' },
  { w:'{豚|ぶた}肉', read:'ぶたにく', mean:'carne de porco' },
  // 文 (Básico 4)
  { w:'文', read:'ぶん', mean:'frase' },
  { w:'文学', read:'ぶんがく', mean:'literatura' },
  { w:'文{部|ぶ}{科|か}学{省|しょう}', read:'もんぶかがくしょう', mean:'Ministério da Educação e Ciência' },
  { w:'{作|さく}文', read:'さくぶん', mean:'redação' },
  { w:'文{化|か}', read:'ぶんか', mean:'cultura' },
  // 字 (Básico 4)
  { w:'字', read:'じ', mean:'letra' },
  { w:'{漢|かん}字', read:'かんじ', mean:'kanji (ideograma chinês)' },
  { w:'ローマ字', read:'ローマじ', mean:'letra romana (romaji)' },
  { w:'文字', read:'もじ', mean:'letra, caractere' },
  { w:'{数|すう}字', read:'すうじ', mean:'número, algarismo' },
  // 物 (Básico 4)
  { w:'物', read:'もの', mean:'coisa' },
  { w:'{食|た}べ物', read:'たべもの', mean:'comida' },
  { w:'{動|どう}物', read:'どうぶつ', mean:'animal' },
  { w:'{荷|に}物', read:'にもつ', mean:'bagagem' },
  { w:'{買|か}い物', read:'かいもの', mean:'compras' },
  { w:'{飲|の}み物', read:'のみもの', mean:'bebida' },
  // 牛 (Básico 4)
  { w:'牛', read:'うし', mean:'boi, vaca' },
  { w:'子牛', read:'こうし', mean:'bezerro' },
  { w:'牛{乳|にゅう}', read:'ぎゅうにゅう', mean:'leite' },
  // 馬 (Básico 4)
  { w:'馬', read:'うま', mean:'cavalo' },
  { w:'馬車', read:'ばしゃ', mean:'carruagem' },
  { w:'馬力', read:'ばりき', mean:'cavalo-vapor, potência' },
  // 鳥 (Básico 4)
  { w:'鳥', read:'とり', mean:'pássaro, ave' },
  { w:'{白|はく}鳥', read:'はくちょう', mean:'cisne' },
  { w:'小鳥', read:'ことり', mean:'passarinho' },
  // 魚 (Básico 4)
  { w:'魚', read:'さかな', mean:'peixe' },
  { w:'魚{屋|や}', read:'さかなや', mean:'peixaria' },
  { w:'生魚', read:'なまざかな', mean:'peixe cru' },
  { w:'金魚', read:'きんぎょ', mean:'peixinho dourado' },
  // 新 (Básico 4)
  { w:'新しい', read:'あたらしい', mean:'novo' },
  { w:'新車', read:'しんしゃ', mean:'carro novo' },
  { w:'新年', read:'しんねん', mean:'ano novo' },
  { w:'新{聞|ぶん}', read:'しんぶん', mean:'jornal' },
  // 古 (Básico 4)
  { w:'古い', read:'ふるい', mean:'velho, antigo' },
  { w:'古本{屋|や}', read:'ふるほんや', mean:'sebo' },
  { w:'古文', read:'こぶん', mean:'literatura clássica' },
  { w:'中古車', read:'ちゅうこしゃ', mean:'carro usado' },
  // 長 (Básico 4)
  { w:'長い', read:'ながい', mean:'longo, comprido' },
  { w:'長さ', read:'ながさ', mean:'comprimento' },
  { w:'{社|しゃ}長', read:'しゃちょう', mean:'presidente (de empresa)' },
  // 短 (Básico 4)
  { w:'短い', read:'みじかい', mean:'curto' },
  { w:'短{時|じ}間', read:'たんじかん', mean:'tempo curto' },
  { w:'短{期|き}', read:'たんき', mean:'período curto' },
  // 高 (Básico 4)
  { w:'高い', read:'たかい', mean:'alto, caro' },
  { w:'高{校|こう}生', read:'こうこうせい', mean:'estudante do ensino médio' },
  { w:'高{速|そく}', read:'こうそく', mean:'alta velocidade' },
  // 安 (Básico 4)
  { w:'安い', read:'やすい', mean:'barato' },
  { w:'安{売|う}り', read:'やすうり', mean:'liquidação' },
  { w:'安{全|ぜん}', read:'あんぜん', mean:'seguro (sem perigo)' },
  { w:'安{心|しん}', read:'あんしん', mean:'tranquilidade (〜する: ficar despreocupado)' },
  { w:'安物', read:'やすもの', mean:'coisa barata, de má qualidade' },
  { w:'安田', read:'やすだ', mean:'Yasuda (sobrenome)' },
  // 低 (Básico 4)
  { w:'低い', read:'ひくい', mean:'baixo (altura)' },
  { w:'低下', read:'ていか', mean:'queda, baixa (〜する: cair, baixar)' },
  { w:'低{温|おん}', read:'ていおん', mean:'temperatura baixa' },
  // 暗 (Básico 4)
  { w:'暗い', read:'くらい', mean:'escuro' },
  { w:'暗{記|き}', read:'あんき', mean:'memorização (〜する: decorar)' },
  // 多 (Básico 4)
  { w:'多い', read:'おおい', mean:'muito, numeroso' },
  { w:'多{数|すう}', read:'たすう', mean:'maioria, grande número' },
  { w:'多少', read:'たしょう', mean:'mais ou menos, um tanto' },
  // 少 (Básico 4)
  { w:'少ない', read:'すくない', mean:'pouco (adjetivo)' },
  { w:'少し', read:'すこし', mean:'um pouco (advérbio)' },
  { w:'少年', read:'しょうねん', mean:'menino, garoto' },
  { w:'少女', read:'しょうじょ', mean:'menina, garota' },
  // 長 (Básico 4)
  { w:'長女', read:'ちょうじょ', mean:'filha mais velha' },
  { w:'学長', read:'がくちょう', mean:'reitor (de universidade)' },
  // 短 (Básico 4)
  { w:'短文', read:'たんぶん', mean:'frase curta' },
  // 古 (Básico 4)
  { w:'古本', read:'ふるほん', mean:'livro usado' },
  // 高 (Básico 4)
  { w:'高山', read:'こうざん', mean:'montanha alta' }
];
