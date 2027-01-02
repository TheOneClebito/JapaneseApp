// ============================================================
//  HISTÓRIAS EM QUADRINHOS — só com o que já foi visto em aula
//  Array separado de READINGS de propósito: não alimenta o Dojo nem os cards.
//  panels[].b = balões: who (quem fala; 'cap' = narração), w = largura máxima em %,
//  page:true = página de mangá; painel s:'w' = largo 4:3, s:'h' = meia largura (dois lado a lado).
//  low = balão no pé do quadro, a:'r' = encosta à direita, x/y = posição livre em %,
//  t = lado de quem fala (l, r, c), jp com {kanji|furigana}, pt.
//  Kanji: somente os do KANJI_DEX. Conferir com tools/check-story.cjs.
// ============================================================
window.STORIES = [
  {
    id:'st1', title:'{安|やす}すぎる オウム', pt:'O papagaio barato demais', level:'Básico 4', xp:60,
    sub:'Leo quer um bicho de estimação, mas tem pouco dinheiro.', dir:'stories/st1/', cover:'05.webp',
    cast:[['レオ','Leo'],['ミナ','Mina'],['ピコ','Pico, o papagaio']],
    vocab:[
      { jp:'オウム', pt:'papagaio' }, { jp:'やすうり（安売り）', pt:'liquidação' },
      { jp:'〜すぎます', pt:'… demais' }, { jp:'〜からです', pt:'é porque…' },
      { jp:'はなしたくない', pt:'não quero contar / falar' }, { jp:'つぎの 日', pt:'no dia seguinte' },
    ],
    // só para o toque na palavra (formas conjugadas)
    gloss:{ 'お金':'dinheiro', '百円':'cem ienes', '大好':'adorar (大好き)', 'お茶':'chá', 'うり':'venda (安うり = liquidação)', 'たべたい':'quero comer', 'のみたい':'quero beber', 'たべすぎます':'come demais',
      'はなしたくない':'não quero contar / falar', 'すみません':'desculpa', 'いいえ':'não', 'はい':'sim', 'うるさすぎます':'é barulhento demais', 'しずかすぎます':'é quieto demais',
      'すぎます':'… demais', 'しずかな':'quieto, silencioso (antes de substantivo)', 'さんぽします':'passeia, caminha', 'きました':'veio', 'こんにちは':'oi, boa tarde', 'かわいい':'fofo',
      'きょう':'hoje', 'でも':'mas', 'です':'é / está (educado)', 'ですか':'é…? (pergunta)', 'ですね':'é…, né', 'え':'hein?', 'あ':'ah', 'えーと':'hmm, deixa eu ver', 'さん':'(tratamento educado depois do nome)' },
    panels:[
      { img:'01.webp', alt:'Leo passeia pela cidade e vê uma loja', b:[
        { who:'cap', w:92, jp:'きょうは {休|やす}みの {日|ひ}です。 レオさんは まちを さんぽします。', pt:'Hoje é dia de folga. Leo passeia pela cidade.' },
        { who:'レオ', w:64, t:'l', jp:'あ、 {安|やす}うりです！', pt:'Ah, uma liquidação!' } ] },
      { img:'02.webp', alt:'Leo fala com o dono da loja', b:[
        { who:'レオ', w:70, t:'l', jp:'ペットが ほしいです。 でも、 {お金|おかね}が {少|すく}ないです。', pt:'Eu quero um bicho de estimação. Mas tenho pouco dinheiro.' },
        { who:'おみせの {人|ひと}', w:59, t:'r', jp:'{お金|おかね}が {少|すく}ないですか。 えーと…', pt:'Pouco dinheiro? Hmm…' } ] },
      { img:'03.webp', alt:'O dono mostra um papagaio', b:[
        { who:'おみせの {人|ひと}', w:67, t:'r', jp:'この オウムは {百円|ひゃくえん}です。', pt:'Este papagaio custa 100 ienes.' },
        { who:'レオ', w:62, t:'l', jp:'え？ {百円|ひゃくえん}？ {安|やす}すぎます！', pt:'Hein? 100 ienes? É barato demais!' } ] },
      { img:'04.webp', alt:'Leo desconfia e o dono sua frio', b:[
        { who:'レオ', w:62, t:'l', jp:'どうして {安|やす}いですか。', pt:'Por que é barato?' },
        { who:'おみせの {人|ひと}', w:64, t:'r', jp:'えーと… すこし うるさいからです。', pt:'Hmm… porque ele é um pouco barulhento.' } ] },
      { img:'05.webp', alt:'O papagaio grita, ofendido', b:[
        { who:'ピコ', w:92, t:'c', loud:true, jp:'{私|わたし}は しずかです！ とても しずかです！ いちばん しずかです！！', pt:'Eu sou quieto! Muito quieto! Sou o mais quieto de todos!!' } ] },
      { img:'06.webp', alt:'Pico avalia o apartamento de Leo', b:[
        { who:'cap', w:72, jp:'レオさんの アパートです。', pt:'É o apartamento do Leo.' },
        { who:'ピコ', w:73, t:'r', loud:true, jp:'せまいです！ {暗|くら}いです！ {古|ふる}いです！', pt:'É apertado! É escuro! É velho!' },
        { who:'レオ', w:56, t:'l', jp:'すみません…', pt:'Desculpa…' } ] },
      { img:'07.webp', alt:'Pico come sem parar', b:[
        { who:'ピコ', w:75, t:'r', jp:'ケーキが たべたいです。 {肉|にく}も たべたいです。 {お茶|おちゃ}も のみたいです。', pt:'Quero comer bolo. Quero comer carne também. E quero beber chá.' },
        { who:'レオ', w:58, t:'l', jp:'ピコさん、 たべすぎます！', pt:'Pico, você come demais!' } ] },
      { img:'08.webp', alt:'À noite, Leo conta um segredo', b:[
        { who:'レオ', w:80, t:'l', jp:'{私|わたし}は ミナさんが {好|す}きです。 でも、 ミナさんに はなしたくないです。', pt:'Eu gosto da Mina. Mas não quero contar para ela.' },
        { who:'ピコ', w:63, t:'r', jp:'はい。 {私|わたし}は しずかな オウムです。', pt:'Certo. Eu sou um papagaio quieto.' } ] },
      { img:'09.webp', alt:'Mina chega ao apartamento', b:[
        { who:'cap', w:92, jp:'つぎの {日|ひ}、 ミナさんが きました。', pt:'No dia seguinte, a Mina veio.' },
        { who:'ミナ', w:69, t:'r', jp:'こんにちは！ かわいい オウムですね！', pt:'Oi! Que papagaio fofo!' } ] },
      { img:'10.webp', alt:'Pico entrega o segredo', b:[
        { who:'ピコ', w:92, t:'c', loud:true, jp:'ミナさん！ レオさんは ミナさんが {好|す}きです！！', pt:'Mina! O Leo gosta de você!!' } ] },
      { img:'11.webp', alt:'Leo congela e Mina sorri', b:[
        { who:'ミナ', w:65, t:'r', jp:'{私|わたし}も {好|す}きです。', pt:'Eu também gosto.' },
        { who:'レオ', w:56, t:'l', loud:true, jp:'え？！', pt:'Hein?!' } ] },
      { img:'12.webp', alt:'Mina abraça Pico e Leo desaba', b:[
        { who:'ミナ', w:69, t:'r', jp:'{私|わたし}も オウムが {大好|だいす}きです！', pt:'Eu também adoro papagaios!' },
        { who:'レオ', w:56, t:'l', jp:'オウム… ですか…', pt:'Papagaios… é…' } ] },
      { img:'13.webp', alt:'À noite, Leo e Pico discutem', b:[
        { who:'レオ', w:67, t:'l', jp:'ピコさんは うるさすぎます…', pt:'Você é barulhento demais, Pico…' },
        { who:'ピコ', w:71, t:'r', jp:'いいえ。 レオさんが しずかすぎます！', pt:'Não. Você é que é quieto demais, Leo!' } ] },
    ],
    questions:[
      { q:'オウムは いくらですか。', a:'百円（ひゃくえん）です。' },
      { q:'どうして オウムは やすいですか。', a:'うるさいからです。' },
      { q:'レオさんは だれが 好きですか。', a:'ミナさんが 好きです。' },
      { q:'ミナさんは なにが 大好きですか。', a:'オウムが 大好きです。' },
    ],
  },
  {
    id:'st2', title:"{石|いし}の {門|もん}", pt:"O portão de pedra", level:'Básico 4', xp:90,
    sub:"Aventura: três desconhecidos, uma prova perigosa e uma montanha enorme.", dir:'stories/st2/', cover:'11.webp',
    cast:[["リン", "Rin"], ["シオ", "Shio"], ["トト", "Toto"]],
    vocab:[{ jp:"もん（門）", pt:"portão" }, { jp:"もり（森）", pt:"floresta" }, { jp:"みみが とおい", pt:"ouvir mal" }, { jp:"〜の ほうが", pt:"… é mais (comparação)" }, { jp:"しか 〜ません", pt:"só, apenas" }, { jp:"けします", pt:"apagar" }],
    // só para o toque na palavra (formas conjugadas)
    gloss:{"もって": "segure (de もつ)", "まって": "espere (de まつ)", "いって": "vá (de いく)", "けして": "apague (de けす)", "けします": "vou apagar", "しめます": "fecho, vou fechar", "あるきます": "caminha", "あるきました": "caminharam", "はいりません": "não entra / não cabe", "はいりますか": "vai entrar?", "はいりたい": "quero entrar", "いきましょう": "vamos!", "いきませんか": "não quer ir?", "かえりたい": "quero voltar para casa", "たのしくない": "não é divertido", "たのしい": "divertido", "しずかに": "em silêncio", "どうぞ": "por favor, pode passar", "どこ": "onde", "ここ": "aqui", "あの": "aquele", "どうして": "por quê", "います": "há, está (ser vivo)", "あります": "há, tem (coisa)", "ひとり": "uma pessoa, sozinho", "三人": "três pessoas", "一人": "uma pessoa; sozinho", "じかん": "tempo", "みち": "caminho", "いいえ": "não", "はい": "sim", "もう": "já", "よる": "noite", "あさ": "manhã", "さん": "(tratamento educado depois do nome)", "です": "é / está (educado)", "ですか": "é…? (pergunta)", "ですね": "é…, né", "でも": "mas", "え": "hein?", "あ": "ah", "大好": "adorar (大好き)", "ともだち": "amigo", "つぎ": "próximo"},
    panels:[
      { img:'01.webp', alt:"Multidão ao pé de uma montanha gigantesca", b:[
        { who:"cap", w:92, jp:"{高|たか}い {山|やま}の {下|した}に {人|ひと}が たくさん います。", pt:"Ao pé de uma montanha alta há muita gente." },
        { who:"リン", w:80, t:'l', jp:"{人|ひと}が {多|おお}いですね！ たのしいです！", pt:"Quanta gente! Que divertido!" },
      ] },
      { img:'02.webp', alt:"A velhinha examinadora explica a prova", b:[
        { who:"せんせい", w:80, t:'c', jp:"{山|やま}の {上|うえ}に {石|いし}の {門|もん}が あります。", pt:"No alto da montanha há um portão de pedra." },
        { who:"せんせい", w:80, low:true, t:'c', jp:"あさ {六|ろく}じに {門|もん}を しめます。", pt:"Às 6 da manhã eu fecho o portão." },
      ] },
      { img:'03.webp', alt:"Rin convida Shio, que recusa", b:[
        { who:"リン", w:60, t:'l', jp:"{私|わたし}は リンです。 いっしょに いきませんか。", pt:"Eu sou a Rin. Não quer ir comigo?" },
        { who:"シオ", w:80, low:true, t:'r', jp:"いいえ。 {一人|ひとり}の ほうが はやいです。", pt:"Não. Sozinho é mais rápido." },
      ] },
      { img:'04.webp', alt:"Toto, gigante e medroso", b:[
        { who:"トト", w:88, t:'r', jp:"{私|わたし}は トトです。 {暗|くら}い {森|もり}が きらいです…", pt:"Eu sou o Toto. Não gosto de floresta escura…" },
        { who:"リン", w:60, low:true, t:'l', jp:"{私|わたし}は {森|もり}が {大好|だいす}きです！ いきましょう！", pt:"Eu adoro floresta! Vamos!" },
      ] },
      { img:'05.webp', alt:"Rin e Toto na floresta escura", b:[
        { who:"cap", w:92, jp:"よるの {森|もり}は とても {暗|くら}いです。", pt:"A floresta à noite é muito escura." },
        { who:"トト", w:80, t:'r', jp:"{暗|くら}すぎます！ かえりたいです！", pt:"É escuro demais! Quero voltar!" },
        { who:"リン", w:80, low:true, t:'l', jp:"{私|わたし}の {手|て}を もって ください。", pt:"Segure a minha mão." },
      ] },
      { img:'06.webp', alt:"Shio cai num buraco", b:[
        { who:"cap", w:92, jp:"シオさんは {一人|ひとり}で あるきます。", pt:"Shio caminha sozinho." },
        { who:"シオ", w:92, t:'c', loud:true, jp:"あ！！", pt:"Ah!!" },
      ] },
      { img:'07.webp', alt:"Rin e Toto acham Shio no buraco", b:[
        { who:"リン", w:45, a:'r', t:'l', jp:"シオさん！ どこですか。", pt:"Shio! Onde você está?" },
        { who:"シオ", w:80, low:true, t:'r', jp:"ここです… {足|あし}が いたいです。", pt:"Aqui… Meu pé está doendo." },
      ] },
      { img:'08.webp', alt:"Shio manda os dois irem embora", b:[
        { who:"シオ", w:70, t:'r', jp:"もう いって ください。 じかんが {少|すく}ないです。", pt:"Podem ir. O tempo é pouco." },
        { who:"トト", w:80, low:true, t:'l', jp:"いいえ。 {私|わたし}は {力|ちから}が あります。", pt:"Não. Eu tenho força." },
      ] },
      { img:'09.webp', alt:"Toto carrega Shio nas costas", b:[
        { who:"シオ", w:80, t:'r', jp:"どうしてですか。 {一人|ひとり}の ほうが はやいです。", pt:"Por quê? Sozinho é mais rápido." },
        { who:"リン", w:80, low:true, t:'l', jp:"{三人|さんにん}の ほうが たのしいです！", pt:"Em três é mais divertido!" },
      ] },
      { img:'10.webp', alt:"Um touro colossal bloqueia o caminho", b:[
        { who:"cap", w:92, jp:"みちに {大|おお}きい {牛|うし}が います。", pt:"No caminho há um touro enorme." },
        { who:"リン", w:80, low:true, t:'l', jp:"{大|おお}きすぎます…", pt:"É grande demais…" },
      ] },
      { img:'11.webp', alt:"Shio consulta o livro", b:[
        { who:"シオ", w:80, t:'c', jp:"あの {牛|うし}は {耳|みみ}が とおいです。 でも、 {目|め}は いいです。", pt:"Aquele touro ouve mal. Mas enxerga bem." },
        { who:"シオ", w:80, low:true, t:'c', jp:"{火|ひ}を けして ください。", pt:"Apague o fogo." },
      ] },
      { img:'12.webp', alt:"Toto treme segurando a tocha", b:[
        { who:"トト", w:80, t:'c', jp:"{火|ひ}を…？ {私|わたし}は {暗|くら}い {森|もり}が きらいです…", pt:"O fogo…? Eu não gosto de floresta escura…" },
        { who:"トト", w:92, low:true, t:'c', loud:true, jp:"でも、 けします！", pt:"Mas eu apago!" },
      ] },
      { img:'13.webp', alt:"Três pares de olhos no escuro, ao lado do touro", b:[
        { who:"cap", w:92, jp:"{三人|さんにん}は しずかに あるきました。", pt:"Os três caminharam em silêncio." },
      ] },
      { img:'14.webp', alt:"O portão, ao amanhecer", b:[
        { who:"リン", w:92, t:'l', loud:true, jp:"{門|もん}です！", pt:"O portão!" },
        { who:"せんせい", w:80, t:'r', jp:"{六|ろく}じです。 {門|もん}を しめますよ。", pt:"São 6 horas. Vou fechar o portão, hein." },
        { who:"リン", w:80, low:true, t:'l', jp:"まって ください！", pt:"Espere, por favor!" },
      ] },
      { img:'15.webp', alt:"A examinadora faz a última pergunta", b:[
        { who:"せんせい", w:80, t:'c', jp:"この {門|もん}は {小|ちい}さいです。 {一人|ひとり}しか はいりません。", pt:"Este portão é pequeno. Só cabe uma pessoa." },
        { who:"せんせい", w:80, low:true, t:'c', jp:"だれが はいりますか。", pt:"Quem vai entrar?" },
      ] },
      { img:'16.webp', alt:"Os três se olham", b:[
        { who:"リン", w:80, t:'l', jp:"{一人|ひとり}は たのしくないです。 {三人|さんにん}で はいりたいです。", pt:"Sozinha não tem graça. Quero entrar com os três." },
        { who:"シオ", w:80, low:true, t:'r', jp:"{私|わたし}も… {三人|さんにん}が いいです。", pt:"Eu também… Prefiro os três." },
      ] },
      { img:'17.webp', alt:"A velhinha ri e abre caminho", b:[
        { who:"せんせい", w:80, t:'c', jp:"いい ともだちですね。 はい、 どうぞ！", pt:"Que bons amigos. Pronto, podem passar!" },
      ] },
      { img:'18.webp', alt:"Atrás do portão, uma montanha ainda maior", b:[
        { who:"リン", w:92, t:'l', loud:true, jp:"え？ つぎの {山|やま}ですか？！", pt:"Hein? A próxima montanha?!" },
        { who:"トト", w:80, low:true, t:'r', jp:"{高|たか}すぎます… かえりたいです…", pt:"É alta demais… Quero voltar…" },
      ] },
    ],
    questions:[{ q:"なんじに 門を しめますか。", a:"あさ ６じに しめます。" },
      { q:"トトさんは なにが きらいですか。", a:"くらい もりが きらいです。" },
      { q:"どうして 火を けしましたか。", a:"うしは みみが とおいですが、 目は いいからです。" },
      { q:"三人の ほうが たのしいですか、 一人の ほうが たのしいですか。", a:"三人の ほうが たのしいです。" }],
  },
  {
    id:'st3', title:"{雨|あめ}の ピアノ", pt:"O piano da chuva", level:'Básico 4', xp:90,
    sub:"Drama: numa noite de chuva, Saki ouve uma música que conhece bem demais.", dir:'stories/st3/', cover:'03.webp',
    cast:[["サキ", "Saki"], ["ジュン", "Jun"]],
    vocab:[{ jp:"ピアノを ひきます", pt:"tocar piano" }, { jp:"五年まえ", pt:"há cinco anos" }, { jp:"てがみ", pt:"carta" }, { jp:"〜ても いいですか", pt:"posso…?" }, { jp:"〜ませんでした", pt:"não… (passado)" }, { jp:"けっこんします", pt:"casar" }],
    // só para o toque na palavra (formas conjugadas)
    gloss:{"ふって": "chovendo, caindo (de ふる)", "ひいて": "tocando (de ひく)", "ひいても": "mesmo tocar (〜ても いいですか = posso…?)", "すんで": "morando (de すむ)", "いました": "estava", "いません": "não está", "います": "está", "きませんでした": "não veio", "かきました": "escrevi", "よみませんでした": "não leu", "もらいませんでした": "não recebi", "あけませんでした": "não abri", "まって": "espere (de まつ)", "いきたい": "quero ir", "いきませんか": "não quer ir?", "ならいたい": "quero aprender", "ききたい": "quero ouvir", "ききました": "ouviu", "のみたい": "quero beber", "はたらきすぎます": "trabalho demais", "はいります": "entra", "けっこんしました": "casou", "まえ": "antes, atrás (tempo)", "五年": "cinco anos", "一年": "um ano", "二人": "duas pessoas, os dois", "しずかに": "em silêncio", "もう": "já", "まだ": "ainda", "げんき": "bem, animado", "まいにち": "todo dia", "らいげつ": "mês que vem", "あした": "amanhã", "あさ": "manhã", "よる": "noite", "ふゆ": "inverno", "えき": "estação", "へ": "para", "はい": "sim", "いいえ": "não", "でも": "mas", "どうして": "por quê", "さん": "(tratamento educado depois do nome)", "です": "é / está (educado)", "ですか": "é…? (pergunta)", "ですね": "é…, né", "この": "este, esta", "うた": "canção"},
    panels:[
      { img:'01.webp', alt:"Rua de néon na chuva; Saki diante de um café", b:[
        { who:"cap", w:92, jp:"ふゆの よるです。 {雨|あめ}が ふって います。", pt:"É uma noite de inverno. Está chovendo." },
        { who:"cap", w:92, low:true, jp:"サキさんは きっさてんに はいります。", pt:"Saki entra numa cafeteria." },
      ] },
      { img:'02.webp', alt:"Saki no balcão; ao fundo, um pianista de costas", b:[
        { who:"サキ", w:80, t:'l', jp:"コーヒーを ください。", pt:"Um café, por favor." },
        { who:"cap", w:92, low:true, jp:"{男|おとこ}の {人|ひと}が ピアノを ひいて います。", pt:"Um homem está tocando piano." },
      ] },
      { img:'03.webp', alt:"Close de Saki, que reconhece a música", b:[
        { who:"サキ", w:80, t:'c', jp:"この うたは…", pt:"Essa música…" },
      ] },
      { img:'04.webp', alt:"O pianista se vira", b:[
        { who:"ジュン", w:80, t:'c', jp:"…サキさん？", pt:"…Saki?" },
      ] },
      { img:'05.webp', alt:"Os dois frente a frente", b:[
        { who:"サキ", w:80, t:'l', jp:"ジュンさん… もう {五年|ごねん}ですね。", pt:"Jun… Já faz cinco anos, né." },
        { who:"ジュン", w:80, low:true, t:'r', jp:"げんきですか。", pt:"Você está bem?" },
      ] },
      { img:'06.webp', alt:"Sentados à mesa, com café", b:[
        { who:"サキ", w:80, t:'l', jp:"はい。 でも、 まいにち はたらきすぎます。", pt:"Sim. Mas trabalho demais todo dia." },
        { who:"ジュン", w:80, low:true, t:'r', jp:"{私|わたし}は まだ ピアノを ひいて います。", pt:"Eu ainda toco piano." },
      ] },
      { img:'07.webp', alt:"Cinco anos antes, no apartamento pequeno", b:[
        { who:"cap", w:92, jp:"{五年|ごねん}まえ、 {二人|ふたり}は {小|ちい}さい アパートに すんで いました。", pt:"Cinco anos antes, os dois moravam num apartamento pequeno." },
        { who:"サキ", w:80, low:true, t:'l', jp:"ジュンさんの うたが いちばん {好|す}きです。", pt:"A sua música é a de que eu mais gosto." },
      ] },
      { img:'08.webp', alt:"Jun do passado faz um convite", b:[
        { who:"ジュン", w:80, t:'r', jp:"がいこくで ピアノを ならいたいです。", pt:"Quero estudar piano no exterior." },
        { who:"ジュン", w:80, low:true, t:'r', jp:"いっしょに いきませんか。", pt:"Você não quer ir comigo?" },
      ] },
      { img:'09.webp', alt:"Jun sozinho na plataforma", b:[
        { who:"cap", w:92, jp:"でも、 サキさんは えきに きませんでした。", pt:"Mas a Saki não veio à estação." },
      ] },
      { img:'10.webp', alt:"De volta ao presente, silêncio", b:[
        { who:"ジュン", w:80, t:'c', jp:"どうして きませんでしたか。", pt:"Por que você não veio?" },
      ] },
      { img:'11.webp', alt:"Saki responde, Jun se espanta", b:[
        { who:"サキ", w:80, t:'l', jp:"てがみを かきました。 よみませんでしたか。", pt:"Eu escrevi uma carta. Você não leu?" },
        { who:"ジュン", w:80, low:true, t:'r', jp:"てがみ？ もらいませんでした。", pt:"Carta? Eu não recebi." },
      ] },
      { img:'12.webp', alt:"Jun abre um velho livro de partituras", b:[
        { who:"サキ", w:60, t:'l', jp:"ジュンさんの {古|ふる}い {本|ほん}の {中|なか}です。", pt:"Está dentro do seu livro velho." },
        { who:"ジュン", w:80, low:true, t:'r', jp:"{五年|ごねん}、 この {本|ほん}を あけませんでした…", pt:"Em cinco anos, eu não abri este livro…" },
      ] },
      { img:'13.webp', alt:"A carta amarelada", b:[
        { who:"cap", w:92, low:true, jp:"ジュンさんへ。 {一年|いちねん} まって ください。 {私|わたし}も いきたいです。 サキ", pt:"Para o Jun. Espere um ano, por favor. Eu também quero ir. Saki" },
      ] },
      { img:'14.webp', alt:"Jun com a carta, Saki desvia o olhar", b:[
        { who:"ジュン", w:80, t:'r', jp:"{一年|いちねん}…", pt:"Um ano…" },
        { who:"サキ", w:80, low:true, t:'l', jp:"{一年|いちねん}は {短|みじか}いです。 でも、 {五年|ごねん}は {長|なが}すぎます。", pt:"Um ano é curto. Mas cinco anos é longo demais." },
      ] },
      { img:'15.webp', alt:"Jun nota o anel", b:[
        { who:"ジュン", w:80, t:'r', jp:"けっこんしましたか。", pt:"Você se casou?" },
        { who:"サキ", w:62, t:'l', jp:"いいえ。 らいげつ、 けっこんします。", pt:"Não. Vou me casar no mês que vem." },
      ] },
      { img:'16.webp', alt:"Jun de pé, a mão no piano", b:[
        { who:"ジュン", w:80, t:'r', jp:"この うたを ひいても いいですか。", pt:"Posso tocar esta música?" },
        { who:"サキ", w:80, low:true, t:'l', jp:"はい。 ききたいです。", pt:"Sim. Eu quero ouvir." },
      ] },
      { img:'17.webp', alt:"Saki escuta, com uma lágrima", b:[
        { who:"cap", w:92, jp:"サキさんは しずかに ききました。", pt:"Saki ouviu em silêncio." },
      ] },
      { img:'18.webp', alt:"De manhã, Jun lê o verso da carta", b:[
        { who:"cap", w:92, jp:"あさです。 サキさんは もう いません。", pt:"É de manhã. A Saki já não está." },
        { who:"cap", w:70, low:true, a:'r', jp:"「あしたも コーヒーが のみたいです。」", pt:"“Amanhã também quero tomar café.”" },
      ] },
    ],
    questions:[{ q:"ふたりは どこで あいましたか。", a:"きっさてんで あいました。" },
      { q:"ジュンさんは がいこくで なにを ならいたいですか。", a:"ピアノを ならいたいです。" },
      { q:"てがみは どこですか。", a:"ふるい 本の 中です。" },
      { q:"サキさんは いつ けっこんしますか。", a:"らいげつ けっこんします。" }],
  },
  {
    id:'st4', title:"あかい {石|いし}", pt:"A pedra vermelha · Portão 2", level:'Básico 4', xp:120, page:true,
    sub:"O Portão de Pedra, capítulo 2: cem pessoas, três pedras e uma rival que detesta grupos.", dir:'stories/st4/', cover:'10.webp',
    cast:[["リン", "Rin"], ["シオ", "Shio"], ["トト", "Toto"], ["ナギ", "Nagi"], ["モモ", "Momo"]],
    vocab:[{ jp:"もってきて ください", pt:"traga, por favor" }, { jp:"しか 〜ません", pt:"só, apenas" }, { jp:"いけ", pt:"lago" }, { jp:"さる", pt:"macaco" }, { jp:"あたたかい", pt:"quentinho" }, { jp:"〜たくない", pt:"não quero (fazer)" }],
    gloss:{"ほう": "lado (A の ほうが = A é mais…)", "いい": "bom", "もってきて": "traga (de もってくる)", "もって": "segure (de もつ)", "みて": "olhe (de みる)", "いって": "vá (de いく)", "ねて": "dormindo (de ねる)", "はやく": "rápido!", "いきましょう": "vamos!", "いきませんか": "não quer ir?", "いきません": "não vai", "いきますか": "vai?", "いきます": "vou, vai", "かえりたい": "quero voltar para casa", "のみたい": "quero beber", "たべたい": "quero comer", "およぎたくない": "não quero nadar", "ほしくない": "não quero (a coisa)", "ほしい": "quero (a coisa)", "おいしくない": "não é gostoso", "もらいました": "ganhamos, conseguimos", "もらいます": "vou ficar com", "あげました": "dei, deu", "あげましょう": "vamos dar", "まちました": "esperei, esperou", "てつだいました": "ajudou", "わかります": "entende, sabe", "しりません": "não sei", "あります": "há, tem (coisa)", "ありません": "não há, não tem", "ありますよ": "tem, viu", "います": "há, está (ser vivo)", "たまご": "ovo", "とり": "pássaro", "さる": "macaco", "け": "pelo", "いけ": "lago", "ちち": "meu pai", "きました": "veio", "わかりません": "não sei", "いま": "agora", "うみ": "mar", "グループ": "grupo", "ことば": "palavras, frase", "あかい": "vermelho", "あたたかい": "quentinho", "あつい": "quente", "せまい": "estreito", "かわいい": "fofo", "かわいすぎます": "é fofo demais", "おもしろい": "interessante, divertido", "たのしい": "divertido", "たのしいです": "é divertido", "べんり": "prático, útil", "だめ": "não dá", "おそい": "lento", "もっと": "mais", "どうして": "por quê", "どこ": "onde", "だれ": "quem", "だれの": "de quem", "なん": "o quê", "どうぞ": "por favor, pode", "ありがとう": "obrigado", "これ": "isto", "この": "este", "あの": "aquele", "つぎ": "próximo", "みち": "caminho", "よる": "noite", "ゆうがた": "fim de tarde", "ともだち": "amigo", "いっしょに": "junto", "とても": "muito", "でも": "mas", "じゃ": "bom, então", "いいえ": "não", "はい": "sim", "え": "hein?", "あ": "ah", "さん": "(tratamento educado depois do nome)", "です": "é / está (educado)", "ですか": "é…? (pergunta)", "ですね": "é…, né", "百人": "cem pessoas", "三つ": "três (coisas)", "一つ": "um (coisa)", "三人": "três pessoas", "四人": "quatro pessoas", "一人": "uma pessoa; sozinho", "三年": "três anos", "お茶": "chá"},
    panels:[
      { img:'01.webp', s:'w', alt:"Centenas de aventureiros ao pé da segunda montanha", b:[
        { who:"cap", w:92, jp:"つぎの {山|やま}の {下|した}に {百人|ひゃくにん} います。", pt:"Ao pé da próxima montanha há cem pessoas." },
        { who:"トト", w:80, low:true, t:'r', jp:"{人|ひと}が {多|おお}すぎます…", pt:"Tem gente demais…" },
      ] },
      { img:'02.webp', alt:"Sensei ergue uma pedra vermelha que brilha", b:[
        { who:"せんせい", w:80, t:'c', jp:"これは あかい {石|いし}です。", pt:"Isto é uma pedra vermelha." },
        { who:"せんせい", w:86, t:'c', jp:"この {石|いし}を もってきて ください。", pt:"Tragam esta pedra, por favor." },
        { who:"せんせい", w:86, low:true, t:'c', jp:"でも、 {石|いし}は {三つ|みっつ}しか ありません。", pt:"Mas só existem três pedras." },
      ] },
      { img:'03.webp', s:'h', alt:"Rin chocada", b:[
        { who:"リン", w:96, t:'l', loud:true, jp:"{百人|ひゃくにん}に {三つ|みっつ}？！", pt:"Três para cem pessoas?!" },
      ] },
      { img:'04.webp', s:'h', alt:"Toto pálido", b:[
        { who:"トト", w:96, t:'r', jp:"{少|すく}なすぎます…", pt:"É pouco demais…" },
      ] },
      { img:'05.webp', alt:"Os três sobem a trilha conversando", b:[
        { who:"シオ", w:80, t:'r', jp:"{石|いし}は {山|やま}の {上|うえ}に あります。", pt:"As pedras ficam no alto da montanha." },
        { who:"リン", w:70, t:'l', jp:"どうして わかりますか。", pt:"Como você sabe?" },
        { who:"シオ", w:70, low:true, t:'r', jp:"この {本|ほん}に あります。", pt:"Está neste livro." },
        { who:"トト", w:86, low:true, t:'l', jp:"シオさんの {本|ほん}は べんりですね。", pt:"O seu livro é prático, hein, Shio." },
      ] },
      { img:'06.webp', s:'w', alt:"Ponte de corda sobre o abismo, na tempestade", b:[
        { who:"cap", w:92, jp:"みちは せまいです。 とても {高|たか}いです。", pt:"O caminho é estreito. É muito alto." },
        { who:"トト", w:80, low:true, t:'r', jp:"かえりたいです…", pt:"Quero voltar…" },
      ] },
      { img:'07.webp', alt:"Toto trava no meio da ponte", b:[
        { who:"リン", w:70, t:'l', jp:"トトさん、 はやく！", pt:"Toto, rápido!" },
        { who:"トト", w:74, t:'r', jp:"だめです。 とても {高|たか}いです…", pt:"Não dá. É muito alto…" },
        { who:"リン", w:80, low:true, t:'l', jp:"{私|わたし}の {目|め}を みて ください。", pt:"Olhe nos meus olhos." },
        { who:"トト", w:60, low:true, t:'r', jp:"{目|め}…？ はい…", pt:"Nos olhos…? Tá…" },
      ] },
      { img:'08.webp', s:'h', alt:"Alguém salta por cima deles", b:[
        { who:"ナギ", w:96, t:'c', jp:"おそいですね。", pt:"Que lentos, hein." },
      ] },
      { img:'09.webp', s:'h', alt:"Rin e Toto olham para cima", b:[
        { who:"リン", w:96, t:'l', loud:true, jp:"だれですか？！", pt:"Quem é?!" },
      ] },
      { img:'10.webp', alt:"Nagi e o macaquinho Momo, no fim da ponte", b:[
        { who:"ナギ", w:80, t:'r', jp:"{私|わたし}は ナギです。 これは モモです。", pt:"Eu sou a Nagi. Este é o Momo." },
        { who:"リン", w:70, t:'l', jp:"いっしょに いきませんか。", pt:"Não quer ir com a gente?" },
        { who:"ナギ", w:80, low:true, t:'r', jp:"いいえ。 グループは きらいです。", pt:"Não. Não gosto de grupo." },
        { who:"ナギ", w:80, low:true, t:'r', jp:"{一人|ひとり}の ほうが はやいです。", pt:"Sozinha é mais rápido." },
      ] },
      { img:'11.webp', s:'h', alt:"Rin e Toto encaram Shio, rindo", b:[
        { who:"リン", w:96, t:'l', jp:"だれの ことばですか。", pt:"De quem é essa frase, hein?" },
      ] },
      { img:'12.webp', s:'h', alt:"Shio, sem graça, se esconde no cachecol", b:[
        { who:"シオ", w:96, t:'r', jp:"…しりません。", pt:"…Não sei." },
      ] },
      { img:'13.webp', alt:"Um lago no alto da montanha, com algo vermelho brilhando no fundo", b:[
        { who:"cap", w:92, jp:"ゆうがたです。 {大|おお}きい いけが あります。", pt:"É fim de tarde. Há um lago grande." },
        { who:"シオ", w:70, t:'r', jp:"{石|いし}は {水|みず}の {中|なか}です。", pt:"A pedra está dentro da água." },
        { who:"トト", w:80, low:true, t:'r', jp:"{私|わたし}は およぎたくないです…", pt:"Eu não quero nadar…" },
        { who:"リン", w:70, low:true, t:'l', jp:"{私|わたし}が いきます！", pt:"Eu vou!" },
      ] },
      { img:'14.webp', s:'w', alt:"Rin mergulha até a pedra vermelha", b:[
        { who:"cap", w:92, jp:"{水|みず}の {中|なか}は とても {暗|くら}いです。", pt:"Dentro da água é muito escuro." },
      ] },
      { img:'15.webp', alt:"Toto puxa Rin e a pedra para fora", b:[
        { who:"シオ", w:70, t:'l', jp:"トトさん、 はやく！", pt:"Toto, rápido!" },
        { who:"トト", w:80, t:'r', loud:true, jp:"{力|ちから}は あります！！", pt:"Força eu tenho!!" },
        { who:"リン", w:80, low:true, t:'l', jp:"ありがとう ございます！", pt:"Muito obrigada!" },
      ] },
      { img:'16.webp', s:'h', alt:"As mãos da Rin na pedra", b:[
        { who:"リン", w:96, t:'l', jp:"あたたかいです。", pt:"Está quentinha." },
      ] },
      { img:'17.webp', s:'h', alt:"Shio confere o livro, intrigado", b:[
        { who:"シオ", w:96, t:'r', jp:"{本|ほん}に ありません…", pt:"Não está no livro…" },
      ] },
      { img:'18.webp', alt:"Os três em volta da fogueira", b:[
        { who:"リン", w:70, t:'l', jp:"{石|いし}は {一つ|ひとつ} もらいました！", pt:"Conseguimos uma pedra!" },
        { who:"トト", w:80, t:'r', jp:"お{茶|ちゃ}が のみたいです。 {肉|にく}も たべたいです。", pt:"Quero tomar chá. Também quero comer carne." },
        { who:"シオ", w:86, low:true, t:'l', jp:"{三人|さんにん}の ほうが… あたたかいですね。", pt:"Em três é… mais quentinho, né." },
        { who:"トト", w:60, low:true, t:'r', jp:"シオさん…！", pt:"Shio…!" },
      ] },
      { img:'19.webp', alt:"Shio conta a história do livro", b:[
        { who:"リン", w:94, t:'l', jp:"どうして この {山|やま}に きましたか。", pt:"Por que você veio para esta montanha?" },
        { who:"シオ", w:80, t:'r', jp:"これは ちちの {本|ほん}です。", pt:"Este livro é do meu pai." },
        { who:"シオ", w:80, low:true, t:'r', jp:"ちちも ここに きました。", pt:"Ele também veio aqui." },
        { who:"トト", w:60, low:true, t:'l', jp:"いま どこに いますか。", pt:"E onde ele está agora?" },
        { who:"シオ", w:60, low:true, t:'r', jp:"…わかりません。", pt:"…Não sei." },
      ] },
      { img:'20.webp', s:'w', alt:"Todos dormem; uma mãozinha peluda pega a pedra", b:[
        { who:"cap", w:42, low:true, jp:"よる、 {三人|さんにん}は ねて います。", pt:"À noite, os três estão dormindo." },
      ] },
      { img:'21.webp', s:'h', alt:"Momo foge com a pedra, pedindo silêncio", b:[] },
      { img:'22.webp', s:'h', alt:"Nagi sob a lua, com a pedra", b:[
        { who:"ナギ", w:96, t:'r', jp:"もらいますよ。", pt:"Vou ficar com isto." },
      ] },
      { img:'23.webp', alt:"De manhã, a pedra sumiu", b:[
        { who:"リン", w:80, t:'l', loud:true, jp:"{石|いし}が ありません！", pt:"A pedra não está aqui!" },
        { who:"トト", w:60, t:'r', jp:"え？ どうして？", pt:"Hein? Por quê?" },
        { who:"シオ", w:80, low:true, t:'r', jp:"さるの けが ありますよ。", pt:"Tem pelo de macaco aqui." },
        { who:"リン", w:70, low:true, t:'l', jp:"モモですね！", pt:"Foi o Momo, né!" },
      ] },
      { img:'24.webp', alt:"A sombra de um pássaro colossal cobre os três", b:[
        { who:"トト", w:56, t:'l', loud:true, jp:"あの とりは {大|おお}きすぎます！！", pt:"Aquele pássaro é grande demais!!" },
        { who:"リン", w:70, low:true, t:'l', jp:"どこに いきますか。", pt:"Para onde ele vai?" },
        { who:"シオ", w:80, low:true, t:'r', jp:"…ナギさんの {石|いし}です。", pt:"…Atrás da pedra da Nagi." },
      ] },
    ],
    questions:[{ q:"石は いくつ ありますか。", a:"三つしか ありません。" },
      { q:"ナギさんは どうして 一人ですか。", a:"グループが きらいですから。" },
      { q:"石は どこに ありましたか。", a:"いけの 中に ありました。" },
      { q:"だれが 石を もらいましたか。", a:"モモです。" }],
  },
  {
    id:'st5', title:"ナギと モモ", pt:"Nagi e Momo · Portão 3", level:'Básico 4', xp:120, page:true,
    sub:"O Portão de Pedra, capítulo 3: um pássaro colossal, um penhasco e uma escolha difícil.", dir:'stories/st5/', cover:'17.webp',
    cast:[["リン", "Rin"], ["シオ", "Shio"], ["トト", "Toto"], ["ナギ", "Nagi"], ["モモ", "Momo"]],
    vocab:[{ jp:"とり", pt:"pássaro" }, { jp:"たまご", pt:"ovo" }, { jp:"〜じゃ ありません", pt:"não é" }, { jp:"ほしい", pt:"querer (uma coisa)" }, { jp:"あげます", pt:"dar" }, { jp:"〜より", pt:"mais do que…" }],
    gloss:{"ほう": "lado (A の ほうが = A é mais…)", "いい": "bom", "もってきて": "traga (de もってくる)", "もって": "segure (de もつ)", "みて": "olhe (de みる)", "いって": "vá (de いく)", "ねて": "dormindo (de ねる)", "はやく": "rápido!", "いきましょう": "vamos!", "いきませんか": "não quer ir?", "いきません": "não vai", "いきますか": "vai?", "いきます": "vou, vai", "かえりたい": "quero voltar para casa", "のみたい": "quero beber", "たべたい": "quero comer", "およぎたくない": "não quero nadar", "ほしくない": "não quero (a coisa)", "ほしい": "quero (a coisa)", "おいしくない": "não é gostoso", "もらいました": "ganhamos, conseguimos", "もらいます": "vou ficar com", "あげました": "dei, deu", "あげましょう": "vamos dar", "まちました": "esperei, esperou", "てつだいました": "ajudou", "わかります": "entende, sabe", "しりません": "não sei", "あります": "há, tem (coisa)", "ありません": "não há, não tem", "ありますよ": "tem, viu", "います": "há, está (ser vivo)", "たまご": "ovo", "とり": "pássaro", "さる": "macaco", "け": "pelo", "いけ": "lago", "ちち": "meu pai", "きました": "veio", "わかりません": "não sei", "いま": "agora", "うみ": "mar", "グループ": "grupo", "ことば": "palavras, frase", "あかい": "vermelho", "あたたかい": "quentinho", "あつい": "quente", "せまい": "estreito", "かわいい": "fofo", "かわいすぎます": "é fofo demais", "おもしろい": "interessante, divertido", "たのしい": "divertido", "たのしいです": "é divertido", "べんり": "prático, útil", "だめ": "não dá", "おそい": "lento", "もっと": "mais", "どうして": "por quê", "どこ": "onde", "だれ": "quem", "だれの": "de quem", "なん": "o quê", "どうぞ": "por favor, pode", "ありがとう": "obrigado", "これ": "isto", "この": "este", "あの": "aquele", "つぎ": "próximo", "みち": "caminho", "よる": "noite", "ゆうがた": "fim de tarde", "ともだち": "amigo", "いっしょに": "junto", "とても": "muito", "でも": "mas", "じゃ": "bom, então", "いいえ": "não", "はい": "sim", "え": "hein?", "あ": "ah", "さん": "(tratamento educado depois do nome)", "です": "é / está (educado)", "ですか": "é…? (pergunta)", "ですね": "é…, né", "百人": "cem pessoas", "三つ": "três (coisas)", "一つ": "um (coisa)", "三人": "três pessoas", "四人": "quatro pessoas", "一人": "uma pessoa; sozinho", "三年": "três anos", "お茶": "chá"},
    panels:[
      { img:'01.webp', s:'w', alt:"O pássaro gigante voa em volta do pico", b:[
        { who:"cap", w:92, jp:"{大|おお}きい とりが {山|やま}の {上|うえ}に います。", pt:"Um pássaro enorme está sobre a montanha." },
        { who:"リン", w:60, t:'l', x:3, y:60, jp:"いきましょう！", pt:"Vamos!" },
      ] },
      { img:'02.webp', alt:"Os três correm montanha acima", b:[
        { who:"トト", w:96, t:'r', jp:"どうして とりの ほうに いきますか？！", pt:"Por que vamos para o lado do pássaro?!" },
        { who:"リン", w:80, low:true, t:'l', jp:"ナギさんが いますから！", pt:"Porque a Nagi está lá!" },
        { who:"シオ", w:80, low:true, t:'r', jp:"{石|いし}も ありますから。", pt:"E a pedra também está." },
        { who:"トト", w:60, low:true, t:'r', jp:"かえりたいです…", pt:"Quero voltar…" },
      ] },
      { img:'03.webp', alt:"Nagi pendurada no penhasco, abraçada à pedra", b:[
        { who:"ナギ", w:86, t:'r', jp:"モモ、 {石|いし}を もって ください！", pt:"Momo, segure a pedra!" },
        { who:"リン", w:80, low:true, t:'l', loud:true, jp:"ナギさん！！", pt:"Nagi!!" },
      ] },
      { img:'04.webp', s:'h', alt:"Nagi grita para irem embora", b:[
        { who:"ナギ", w:96, t:'r', jp:"いって ください！", pt:"Vão embora!" },
      ] },
      { img:'05.webp', s:'h', alt:"Rin, decidida", b:[
        { who:"リン", w:96, t:'l', loud:true, jp:"いいえ！", pt:"Não!" },
      ] },
      { img:'06.webp', alt:"Corrente humana: Toto segura Shio, que segura Rin, que segura Nagi", b:[
        { who:"リン", w:60, t:'l', x:2, y:2, jp:"{私|わたし}の {手|て}を もって ください！", pt:"Segure a minha mão!" },
        { who:"ナギ", w:39, t:'l', x:59, y:34, jp:"{石|いし}は モモが もって います。", pt:"A pedra está com o Momo." },
        { who:"リン", w:43, t:'l', x:1, y:42, jp:"{石|いし}は ほしくないです！", pt:"Eu não quero a pedra!" },
        { who:"トト", w:42, low:true, t:'r', loud:true, x:57, y:56, jp:"{力|ちから}は あります！！", pt:"Força eu tenho!!" },
      ] },
      { img:'07.webp', s:'w', alt:"Todos caídos no chão, ofegantes", b:[
        { who:"ナギ", w:80, t:'r', jp:"どうして てつだいましたか。", pt:"Por que vocês me ajudaram?" },
        { who:"リン", w:86, low:true, t:'l', jp:"ともだちが ほしいからです！", pt:"Porque eu quero ter amigos!" },
      ] },
      { img:'08.webp', s:'h', alt:"Nagi vira o rosto, corada", b:[
        { who:"ナギ", w:96, low:true, t:'r', jp:"…おもしろい {人|ひと}ですね。", pt:"…Você é uma figura." },
      ] },
      { img:'09.webp', s:'h', alt:"A pedra começa a rachar no colo do Momo", b:[] },
      { img:'10.webp', alt:"Os quatro em volta da pedra que racha e brilha", b:[
        { who:"トト", w:60, t:'r', jp:"{石|いし}が… あついです！", pt:"A pedra… está quente!" },
        { who:"シオ", w:80, t:'l', jp:"{石|いし}じゃ ありません。", pt:"Não é uma pedra." },
        { who:"リン", w:60, low:true, t:'l', jp:"じゃ、 なんですか。", pt:"Então o que é?" },
        { who:"シオ", w:80, low:true, t:'r', loud:true, jp:"たまごです！！", pt:"É um ovo!!" },
      ] },
      { img:'11.webp', s:'w', alt:"O olho imenso do pássaro surge na névoa", b:[
        { who:"トト", w:60, low:true, t:'r', jp:"あ…", pt:"Ah…" },
      ] },
      { img:'12.webp', alt:"O pássaro pousa diante deles", b:[
        { who:"トト", w:80, t:'l', loud:true, jp:"{私|わたし}は おいしくないです！！", pt:"Eu não sou gostoso!!" },
        { who:"シオ", w:94, low:true, t:'r', jp:"いいえ。 あの とりの たまごです。", pt:"Não. O ovo é daquele pássaro." },
        { who:"リン", w:80, low:true, t:'l', jp:"たまごを あげましょう。", pt:"Vamos dar o ovo para ele." },
      ] },
      { img:'13.webp', alt:"Nagi abraça o ovo, em dúvida", b:[
        { who:"ナギ", w:86, t:'r', jp:"でも、 {石|いし}が ほしいです。 {三年|さんねん} まちました。", pt:"Mas eu quero a pedra. Esperei três anos." },
        { who:"リン", w:50, low:true, t:'l', jp:"{私|わたし}も ほしいです。", pt:"Eu também quero." },
        { who:"リン", w:86, low:true, t:'l', jp:"でも、 とりは もっと まちましたよ。", pt:"Mas o pássaro esperou mais ainda." },
      ] },
      { img:'14.webp', s:'w', alt:"Nagi entrega o ovo ao pássaro", b:[
        { who:"cap", w:92, jp:"ナギさんは とりに たまごを あげました。", pt:"Nagi deu o ovo ao pássaro." },
        { who:"ナギ", w:50, low:true, t:'r', jp:"どうぞ。", pt:"Aqui está." },
      ] },
      { img:'15.webp', s:'h', alt:"O filhote sai do ovo", b:[
        { who:"リン", w:96, t:'l', loud:true, jp:"かわいい！", pt:"Que fofo!" },
      ] },
      { img:'16.webp', s:'h', alt:"Toto chora de emoção", b:[
        { who:"トト", w:96, t:'r', jp:"かわいすぎます…", pt:"É fofo demais…" },
      ] },
      { img:'17.webp', alt:"Todos voam nas costas do pássaro", b:[
        { who:"リン", w:46, t:'l', x:2, y:2, jp:"たのしいです！", pt:"Que divertido!" },
        { who:"トト", w:50, t:'r', loud:true, x:50, y:2, jp:"{高|たか}すぎます！！", pt:"É alto demais!!" },
        { who:"シオ", w:70, low:true, t:'l', jp:"{馬|うま}より はやいですね。", pt:"É mais rápido que um cavalo, né." },
        { who:"ナギ", w:70, low:true, t:'r', jp:"…はい。 たのしいです。", pt:"…Sim. É divertido." },
      ] },
      { img:'18.webp', alt:"A Sensei espera no alto da montanha", b:[
        { who:"せんせい", w:60, t:'r', jp:"{石|いし}は どこですか。", pt:"Onde está a pedra?" },
        { who:"ナギ", w:90, t:'l', jp:"ありません。 とりに あげました。", pt:"Não temos. Demos para o pássaro." },
        { who:"せんせい", w:70, low:true, t:'r', jp:"{三年|さんねん} まちましたね。 いいですか。", pt:"Você esperou três anos, né. Tudo bem?" },
        { who:"ナギ", w:60, low:true, t:'l', jp:"…はい。 いいです。", pt:"…Sim. Tudo bem." },
      ] },
      { img:'19.webp', s:'w', alt:"A Sensei cai na risada", b:[
        { who:"せんせい", w:80, t:'c', jp:"{石|いし}は ありませんよ。", pt:"Não existe pedra nenhuma." },
        { who:"せんせい", w:86, low:true, t:'c', loud:true, jp:"たまごしか ありません！", pt:"Só existem ovos!" },
      ] },
      { img:'20.webp', alt:"A Sensei aprova os quatro", b:[
        { who:"せんせい", w:86, t:'c', jp:"いい {人|ひと}しか つぎに いきません。", pt:"Só gente boa vai para a próxima." },
        { who:"せんせい", w:60, t:'c', jp:"どうぞ、 {四人|よにん}で！", pt:"Podem passar, os quatro!" },
        { who:"トト", w:70, low:true, t:'r', jp:"ありがとう ございます…！", pt:"Muito obrigado…!" },
      ] },
      { img:'21.webp', s:'h', alt:"Nagi vai embora sozinha", b:[
        { who:"ナギ", w:96, t:'r', jp:"じゃ、 {私|わたし}は {一人|ひとり}で…", pt:"Bom, eu vou sozinha…" },
      ] },
      { img:'22.webp', s:'h', alt:"Rin estende a mão", b:[
        { who:"リン", w:96, t:'l', jp:"いっしょに いきませんか。", pt:"Não quer ir com a gente?" },
      ] },
      { img:'23.webp', alt:"Nagi volta; os quatro juntos", b:[
        { who:"シオ", w:80, t:'l', jp:"{一人|ひとり}の ほうが はやいですよ。", pt:"Sozinha é mais rápido, viu." },
        { who:"ナギ", w:80, low:true, t:'r', jp:"でも、 {四人|よにん}の ほうが たのしいです。", pt:"Mas em quatro é mais divertido." },
        { who:"トト", w:60, low:true, t:'l', jp:"ナギさん…！", pt:"Nagi…!" },
      ] },
      { img:'24.webp', s:'w', alt:"O mar imenso e um navio velho", b:[
        { who:"せんせい", w:70, t:'r', jp:"つぎは うみです。", pt:"A próxima é no mar." },
        { who:"トト", w:86, low:true, t:'l', jp:"およぎたくないです…", pt:"Eu não quero nadar…" },
      ] },
    ],
    questions:[{ q:"あかい 石は なんですか。", a:"とりの たまごです。" },
      { q:"ナギさんは なんねん まちましたか。", a:"三年 まちました。" },
      { q:"だれに たまごを あげましたか。", a:"とりに あげました。" },
      { q:"つぎは どこですか。", a:"うみです。" }],
  },
];
