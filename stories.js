// ============================================================
//  HISTÓRIAS EM QUADRINHOS — só com o que já foi visto em aula
//  Array separado de READINGS de propósito: não alimenta o Dojo nem os cards.
//  panels[].b = balões: who (quem fala; 'cap' = narração), w = largura máxima em %,
//  low = balão no pé do quadro, a:'r' = encosta à direita,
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
];
