// Confere se as histórias usam só kanji do KANJI_DEX e palavras do material de aula (mangá fora).
// uso: node tools/check-story.cjs
const fs=require('fs'),path=require('path');global.window={};
const R=path.join(__dirname,'..');
for(const f of ['kanji-list','vocab-decks','verbs','drills-data','grammar-notes','kanji-words','kanji-sentences','reading-texts','writing-sentences','stories']) (0,eval)(fs.readFileSync(path.join(R,f+'.js'),'utf8'));
const W=window, kana=s=>String(s).replace(/\{([^|}]+)\|([^}]+)\}/g,'$2').replace(/\[([^|\]]+)\|([^\]]+)\]/g,'$2');
const {STORIES,VOCAB_DECKS,...rest}=W; delete rest.JP_DICT;
const corpus=kana(JSON.stringify([VOCAB_DECKS.filter(d=>!d.side),rest])).replace(/[\s　]/g,'');
// formas dos verbos já estudados: て/た e o radical do ます (para ます, ません, ました, たい, すぎる…)
const I={う:'い',く:'き',ぐ:'ぎ',す:'し',つ:'ち',ぬ:'に',ぶ:'び',む:'み',る:'り'}, T={う:'って',つ:'って',る:'って',ぬ:'んで',ぶ:'んで',む:'んで',く:'いて',ぐ:'いで',す:'して'};
const VF=new Set(), stem=(v,m,t)=>{ VF.add(m); VF.add(t); VF.add(t+'も'); };
for(const v of W.VERBS_DATA){ const k=v.kana, h=k.slice(0,-1), e=k.slice(-1);
  if(k.endsWith('する')) stem(v,k.slice(0,-2)+'し',k.slice(0,-2)+'して'); else if(k.endsWith('くる')) stem(v,k.slice(0,-2)+'き',k.slice(0,-2)+'きて');
  else if(v.type==='ichidan') stem(v,h,h+'て'); else stem(v,h+I[e],k.endsWith('いく')?h+'って':h+T[e]); }
for(const d of VOCAB_DECKS) if(!d.side) for(const c of d.cards) if(/ます$/.test(c.jp)) VF.add(c.jp.slice(0,-2));
const isVerb=t=>VF.has(t)||(/(ました|ません)/.test(t)&&corpus.includes(t.replace(/(ました|ません).*$/,'ます')))||VF.has(t.replace(/(ます|ません|ました|ませんでした|ましょう|たい|たくない|すぎます)(です|か|ね|よ)*$/,''));
const isAdj=t=>{ const m=t.match(/^(.+)くない(です)?$/); return !!m&&corpus.includes(m[1]+'い'); };
const dex=new Set(W.KANJI_DEX.map(k=>k.c)); let bad=0;
const END=/(じゃ|より|です|ですか|ですね|から|すぎる|すぎます|たい|たくない|しか|まえ|も|は|が|を|に|の|か|ね|よ|で|い)$/;
const OK=new Set(['こんにちは','ひです','めは','ごねん']); // cumprimento; 休みの日です
for(const s of STORIES){
  const lines=[s.title,...s.panels.flatMap(p=>p.b.map(b=>b.jp)),...s.questions.flatMap(q=>[q.q,q.a.replace(/（.+?）/g,'')])], names=s.cast.map(c=>c[0]);
  for(const l of lines){
    for(const m of l.matchAll(/[\u4e00-\u9fff]/g)) if(!dex.has(m[0])){bad++;console.log(s.id,'KANJI fora:',m[0],l);}
    for(let w of kana(l).split(/[\s　、。！？…「」]+/).filter(Boolean)){
      let t=w; for(const n of names) if(t.startsWith(n)) t=t.slice(n.length).replace(/^さん/,'');
      if(/^[\u4e00-\u9fff]/.test(t)) continue; // kanji solto nas perguntas: já conferido acima
      if(t.length<2 || OK.has(t) || isVerb(t) || isAdj(t)) continue;
      // aceita a forma inteira ou o radical, sem terminações/partículas já vistas em aula
      const forms=[t]; let u=t, v;
      while((v=u.replace(END,''))!==u && v.length>1){ u=v; forms.push(u); if(u.startsWith('お')&&u.length>2) forms.push(u.slice(1)); }
      if(!forms.some(f=>OK.has(f) || corpus.includes(f) && (f===t || f.length>1))){bad++;console.log(s.id,'PALAVRA fora do material:',w);}
    }
  }
  console.log(s.id,s.panels.length,'quadros,',s.panels.reduce((n,p)=>n+p.b.length,0),'falas');
}
console.log(bad?bad+' pendência(s)':'OK'); process.exit(bad?1:0);
