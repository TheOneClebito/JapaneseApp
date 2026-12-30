// ============================================================
//  HISTÓRIAS EM QUADRINHOS — só com o que já foi visto em aula
//  Array separado de READINGS de propósito: não alimenta o Dojo nem os cards.
//  panels[].b = balões: who (quem fala; 'cap' = narração), w = largura máxima em %,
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
];
