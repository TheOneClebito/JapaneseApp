// Confere se as histórias usam só kanji do KANJI_DEX e palavras do material de aula (mangá fora).
// uso: node tools/check-story.cjs
const fs=require('fs'),path=require('path');global.window={};
const R=path.join(__dirname,'..');
for(const f of ['kanji-list','vocab-decks','verbs','drills-data','grammar-notes','kanji-words','kanji-sentences','reading-texts','writing-sentences','stories']) (0,eval)(fs.readFileSync(path.join(R,f+'.js'),'utf8'));
const W=window, kana=s=>String(s).replace(/\{([^|}]+)\|([^}]+)\}/g,'$2').replace(/\[([^|\]]+)\|([^\]]+)\]/g,'$2');
const {STORIES,VOCAB_DECKS,...rest}=W; delete rest.JP_DICT;
const corpus=kana(JSON.stringify([VOCAB_DECKS.filter(d=>!d.side),rest])).replace(/[\s　]/g,'');
const dex=new Set(W.KANJI_DEX.map(k=>k.c)); let bad=0;
const END=/(です|ですか|ですね|から|すぎる|すぎます|たい|たくない|も|は|が|を|に|の|か|ね|い)$/;
const OK=new Set(['こんにちは','ひです']); // cumprimento; 休みの日です
for(const s of STORIES){
  const lines=[s.title,...s.panels.flatMap(p=>p.b.map(b=>b.jp))], names=s.cast.map(c=>c[0]);
  for(const l of lines){
    for(const m of l.matchAll(/[\u4e00-\u9fff]/g)) if(!dex.has(m[0])){bad++;console.log(s.id,'KANJI fora:',m[0],l);}
    for(let w of kana(l).split(/[\s　、。！？…]+/).filter(Boolean)){
      let t=w; for(const n of names) if(t.startsWith(n)) t=t.slice(n.length).replace(/^さん/,'');
      if(t.length<2 || OK.has(t)) continue;
      // aceita a forma inteira ou o radical, sem terminações/partículas já vistas em aula
      const forms=[t]; let u=t, v;
      while((v=u.replace(END,''))!==u && v.length>1){ u=v; forms.push(u); if(u.startsWith('お')&&u.length>2) forms.push(u.slice(1)); }
      if(!forms.some(f=>corpus.includes(f) && (f===t || f.length>1))){bad++;console.log(s.id,'PALAVRA fora do material:',w);}
    }
  }
  console.log(s.id,s.panels.length,'quadros,',lines.length-1,'falas');
}
console.log(bad?bad+' pendência(s)':'OK'); process.exit(bad?1:0);
