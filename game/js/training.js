'use strict';
// ============================================================
//  TREINOS — Dojo (treinos sem tempo de cada assunto do app de estudo),
//  Biblioteca (ler as histórias e responder) e o Doutor das Charadas.
// ============================================================
// XP fora da batalha (sem mensagens na caixa da batalha)
function gainXPQuiet(inst, amt) {
  const ups = [];
  inst.xp += amt;
  while (inst.xp >= xpToNext(inst.lv)) {
    inst.xp -= xpToNext(inst.lv);
    const before = statsOf(inst).maxhp; inst.lv++;
    inst.hp = Math.max(0, inst.hp) + statsOf(inst).maxhp - before;
    ups.push(inst.lv);
    movesFor(inst.sp).filter(m => m.lv === inst.lv).forEach(m => ups.push(m));
  }
  return ups;
}
function rewardLead(xp) {
  const lead = G.save.party[0]; if (!lead) return '';
  const ups = gainXPQuiet(lead, xp);
  const lv = ups.filter(u => typeof u === 'number'), mv = ups.filter(u => typeof u === 'object');
  if (lv.length) sfx('levelup');
  return `<b class="jp">${esc(lead.sp)}</b> ganhou ${xp} XP${lv.length ? ` · ⭐ subiu pro nível ${lv[lv.length - 1]}!` : ''}${mv.map(m => `<br>✨ aprendeu <b class="jp">${jpHTML(m.label, true)}</b> (${esc(CATS[m.cat].pt)})`).join('')}`;
}
// uma pergunta dentro de um painel, sem tempo, com a resposta revelada no fim
function panelQuestion(box, q, onNext, nextLabel = 'Próxima ▸') {
  askQuestion(box, q, {
    seconds: Infinity,
    onDone: r => {
      sfx(r.ok ? 'confirm' : 'wrong');
      speak(q.speak);
      box.insertAdjacentHTML('beforeend', `<div class="reveal ${r.ok ? 'ok' : 'no'}">${r.ok ? '✅ ' : '❌ '}${r.close ? '<span class="close">Quase! Pequeno erro de digitação.</span> ' : ''}${q.answer}</div>
        <div class="brow"><button class="btn" id="pq-next">${nextLabel}</button></div>`);
      const nb = $('#pq-next', box);
      nb.onclick = () => onNext(r);
      try { nb.focus(); } catch (e) {}
    },
  });
}

// ---------- Quadrinhos: significado ao toque ----------
const storyDone = id => {
  if ((G.save.storyDone || {})[id]) return true;
  try { return !!JSON.parse(localStorage.getItem('jpstudy.v1')).profile.readEver[id]; } catch (e) { return false; } // lida no app de estudo (só consulta)
};
let _tapDict = null;
function tapDict() {
  if (_tapDict) return _tapDict;
  const D = Object.create(null), J = window.JP_DICT || {};
  const add = (k, v) => { k = String(k).replace(/（.+?）/g, '').replace(/^〜/, ''); if (k && v && !(k in D)) D[k] = v; };
  'は が を に へ と も の で から まで や ね よ か'.split(' ').forEach(p => add(p, J[p]));   // partículas primeiro
  (window.STORIES || []).forEach(t => { t.cast.forEach(c => add(c[0], c[1])); t.vocab.forEach(v => add(v.jp, v.pt)); for (const k in t.gloss || {}) add(k, t.gloss[k]); });
  allVocab().forEach(c => add(c.jp, c.mean));
  (window.KANJI_DEX || []).forEach(k => add(k.c, k.mean));
  for (const k in J) add(k, J[k]);
  return (_tapDict = D);
}
function tapWords(raw) { // furigana de kanji já aprendido (rt.kn) só aparece no toque
  const D = tapDict(), span = (w, m, html, r) => `<span class="jw" data-w="${esc(w)}"${r ? ` data-r="${esc(r)}"` : ''} data-m="${esc(m)}">${html}</span>`;
  const plain = s => {
    let o = '';
    for (let i = 0; i < s.length;) {
      let w = ''; for (let L = Math.min(10, s.length - i); L > 0; L--) if (D[s.substr(i, L)]) { w = s.substr(i, L); break; }
      if (w) { o += span(w, D[w], esc(w)); i += w.length; } else o += esc(s[i++]);
    }
    return o;
  };
  return String(raw).split(/(\{[^|}]+\|[^}]+\})/).map(p => {
    const m = p.match(/^\{([^|}]+)\|([^}]+)\}$/); if (!m) return plain(p);
    const mean = D[m[1]] || D[m[2]] || [...m[1]].map(c => D[c]).filter(Boolean).join(' + ');
    const known = [...m[1]].every(ch => !isKanji(ch) || learned().has(ch));
    const html = `<ruby>${esc(m[1])}<rt${known ? ' class="kn"' : ''}>${esc(m[2])}</rt></ruby>`;
    return mean ? span(m[1], mean, html, m[2]) : html;
  }).join('');
}

const DOJO_CATS = ['b3', 'gap', 'vocab', 'kanji', 'word', 'verb', 'adj', 'part', 'count', 'sent', 'order', 'listen', 'read', 'write'];
const DOJO_LEN = { write: 5, order: 6 };
Object.assign(UI, {
  openDojo() {
    Music.play('dojo');
    const best = G.save.dojo || (G.save.dojo = {});
    const cats = DOJO_CATS.filter(catAvailable);
    const b = this.panel('道場 · Dojo', `
      <p class="jp">どうじょうへ ようこそ！ たくさん れんしゅうしましょう。</p>
      <p class="dim">Treinos <b>sem tempo</b>, com a resposta explicada no fim de cada pergunta. Cada acerto dá 円 e XP pro kotodama da frente (★ = seu recorde).</p>
      <button class="btn sec rv-open" id="dj-rev">📘 Revisão — explicações (sem exercícios)</button>
      ${(window.STORIES || []).length ? '<button class="btn sec rv-open" id="dj-st">💬 Histórias em quadrinhos</button>' : ''}
      <div class="lvbar"><span>Responder:</span><button class="lvchip ${G.save.opts.answer !== 'type' ? 'on' : ''}" data-ans="mc">🔘 Escolher</button><button class="lvchip ${G.save.opts.answer === 'type' ? 'on' : ''}" data-ans="type">⌨️ Escrever</button></div>
      ${G.save.opts.answer === 'type' ? '<p class="dim" style="margin:2px 0 4px">Modo escrever: você digita a leitura, a palavra ou a frase inteira (romaji ou kana). Kanji, Palavras, Vocabulário e Frases só sorteiam perguntas de digitar.</p>' : ''}
      <div class="lvbar"><span>Níveis:</span>${LEVELS.map(n => `<button class="lvchip ${lvOk(n) ? 'on' : ''}" data-lv="${n}">${lvOk(n) ? '☑' : '☐'} Básico ${n}</button>`).join('')}</div>
      ${cats.length ? '' : '<p class="dim">Nada pra treinar com esses níveis. Marque outro nível.</p>'}
      <div class="dojo-grid">${cats.map(c => `<button class="dojo-b" data-c="${c}"><span class="dic jp">${CATS[c].ic}</span><span>${esc(CATS[c].pt)}</span><small>${best[c] ? '★ ' + best[c].best + '/' + (DOJO_LEN[c] || 10) : 'novo'}</small></button>`).join('')}
        <button class="dojo-b mix" data-c="mix"><span class="dic">🎲</span><span>Misto (níveis marcados)</span><small>${best.mix ? '★ ' + best.mix.best + '/10' : 'novo'}</small></button></div>`,
      { onClose: () => Music.play(W.map.music) });
    $$('.dojo-b', b).forEach(x => x.onclick = () => { sfx('confirm'); this.runDrill(x.dataset.c); });
    $('#dj-rev', b).onclick = () => { sfx('confirm'); this.openReview(true); };
    const dst = $('#dj-st', b); if (dst) dst.onclick = () => { sfx('confirm'); this.openStories(true); };
    $$('[data-ans]', b).forEach(x => x.onclick = () => { G.save.opts.answer = x.dataset.ans; sfx('select'); saveGame(); this.openDojo(); });
    // marcar/desmarcar níveis: os treinos passam a sortear só conteúdo desses níveis
    $$('.lvchip[data-lv]', b).forEach(x => x.onclick = () => {
      const n = +x.dataset.lv, L = levelsOn().slice(), i = L.indexOf(n);
      if (i >= 0) { if (L.length === 1) { toast('Deixe pelo menos um nível marcado'); return; } L.splice(i, 1); } else L.push(n);
      G.save.opts.levels = L.sort(); sfx('select'); saveGame(); this.openDojo();
    });
  },
  runDrill(cat) {
    const total = DOJO_LEN[cat] || 10, cats = DOJO_CATS.filter(c => c !== 'write' && catAvailable(c));
    const st = { n: 0, ok: 0 };
    const step = () => {
      if (st.n >= total) return this.drillEnd(cat, st.ok, total);
      const c = cat === 'mix' ? pick(cats) : cat;
      const q = qForCat(c);
      const b = this.panel(`道場 · <span class="jp">${cat === 'mix' ? '🎲' : CATS[cat].ic}</span> ${cat === 'mix' ? 'Misto' : esc(CATS[cat].pt)}`, `
        <div class="dojo-prog"><span>${st.n + 1}/${total}</span><span>✅ ${st.ok}</span><div class="dojo-bar"><div style="width:${st.n / total * 100}%"></div></div></div>
        <div class="dojo-q" id="dq"></div>`, { wide: true, onClose: () => Music.play(W.map.music) });
      panelQuestion($('#dq', b), q, r => { st.n++; if (r.ok) st.ok++; step(); }, st.n + 1 >= total ? 'Ver resultado ▸' : 'Próxima ▸');
    };
    step();
  },
  drillEnd(cat, ok, total) {
    const perfect = ok === total;
    const money = ok * 4 + (perfect ? 25 : 0);
    const xp = Math.round((ok * 5 + (perfect ? 15 : 0)) * (1 + (G.save.party[0] ? G.save.party[0].lv : 1) * 0.12));
    G.save.money += money;
    const d = G.save.dojo || (G.save.dojo = {}), rec = d[cat] || (d[cat] = { best: 0, runs: 0 });
    const newBest = ok > rec.best; rec.best = Math.max(rec.best, ok); rec.runs++;
    const xpMsg = rewardLead(xp);
    sfx(perfect ? 'victory' : 'coin'); saveGame(); refreshHUD();
    const b = this.panel('道場 · Resultado', `
      <div class="center dojo-res">
        <div class="big">${perfect ? '🏆' : ok >= total * .7 ? '🎉' : '💪'} ${ok}/${total}</div>
        <p class="jp">${perfect ? 'かんぺき！ すばらしい！' : ok >= total * .7 ? 'よく できました！' : 'がんばりましたね。もう いちど！'}</p>
        <p>💰 +${money}円${perfect ? ' (bônus de perfeito!)' : ''}${newBest ? ' · 🌟 novo recorde!' : ''}</p>
        <p>${xpMsg}</p>
      </div>
      <div class="brow"><button class="btn" id="dr-again">🔁 De novo</button><button class="btn sec" id="dr-back">↩ Outros treinos</button></div>`,
      { onClose: () => Music.play(W.map.music) });
    $('#dr-again', b).onclick = () => { sfx('confirm'); this.runDrill(cat); };
    $('#dr-back', b).onclick = () => { sfx('cancel'); this.openDojo(); };
  },

  // ----- Revisão: só explicações (grammar-notes.js). Filtro próprio, separado dos níveis dos treinos -----
  openReview(fromDojo) {
    const sel = G.save.opts.revLevels || [];   // vazio = tudo
    const chip = (v, l) => `<button class="lvchip ${(v === 0 ? !sel.length : sel.includes(v)) ? 'on' : ''}" data-rv="${v}">${l}</button>`;
    const b = this.panel('📘 Revisão', `
      <div class="lvbar">${chip(0, 'Tudo')}${LEVELS.map(n => chip(n, 'Básico ' + n)).join('')}</div>
      <div class="rv-wrap">${window.grammarListHTML ? grammarListHTML(sel) : ''}</div>
      ${fromDojo ? '<div class="brow"><button class="btn sec" id="rv-back">↩ Voltar ao Dojo</button></div>' : ''}`,
      { wide: true, onClose: fromDojo ? () => Music.play(W.map.music) : null });
    $$('[data-rv]', b).forEach(x => x.onclick = () => {
      const v = +x.dataset.rv; let s = (G.save.opts.revLevels || []).slice();
      if (!v) s = []; else { const i = s.indexOf(v); if (i >= 0) s.splice(i, 1); else s.push(v); }
      G.save.opts.revLevels = s; sfx('select'); saveGame(); this.openReview(fromDojo);
    });
    const bk = $('#rv-back', b); if (bk) bk.onclick = () => { sfx('cancel'); this.openDojo(); };
  },

  // ----- Histórias em quadrinhos (../stories.js, as mesmas do app de estudo) -----
  openStories(fromDojo) {
    const list = window.STORIES || [], opts = { wide: true, onClose: fromDojo ? () => Music.play(W.map.music) : null };
    const b = this.panel('💬 Histórias em quadrinhos', `
      <p class="dim">Só com palavras e kanji que você já viu em aula. Primeira leitura dá 円 e XP!</p>
      <div class="plist">${list.map((t, k) => `<button class="prow lib" data-k="${k}"><img class="lib-cover" src="../${t.dir + t.cover}" alt="">
        <span class="pinfo"><b class="jp">${storyDone(t.id) ? '✅ ' : ''}${jpHTML(t.title)}</b><small class="dim">${esc(t.pt)} · ${esc(t.level)}</small></span></button>`).join('')}</div>
      ${fromDojo ? '<div class="brow"><button class="btn sec" id="st-dojo">↩ Voltar ao Dojo</button></div>' : ''}`, opts);
    $$('.prow.lib', b).forEach(x => x.onclick = () => { sfx('confirm'); this.readComic(list[+x.dataset.k], fromDojo); });
    const bk = $('#st-dojo', b); if (bk) bk.onclick = () => { sfx('cancel'); this.openDojo(); };
  },
  readComic(t, fromDojo) {
    const done = G.save.storyDone || (G.save.storyDone = {});
    const bub = l => { const cap = l.who === 'cap'; return `<div class="cmx-b ${cap ? 'cap' : l.t || 'c'}${l.loud ? ' loud' : ''}${l.low ? ' low' : ''}" style="max-width:${l.w}%${l.a === 'r' ? ';align-self:flex-end' : ''}${l.y != null ? `;position:absolute;left:${l.x}%;top:${l.y}%;margin:0` : ''}" data-jp="${esc(l.jp)}" data-pt="${esc(l.pt)}" data-say="${esc(markupKana(l.jp))}">${l.jp.split(/\s+/).map(w => `<span class="nw">${tapWords(w)}</span>`).join(' ')}<div class="cmx-tr">${esc(l.pt)} <button class="cmx-say" aria-label="Ouvir">🔊</button></div>${cap ? '' : '<i class="tail"></i>'}</div>`; };
    const b = this.panel(`<span class="jp">${jpHTML(t.title)}</span>`, `
      <div class="lvbar"><button class="lvchip" id="cm-back">↩ Histórias</button></div>
      <p class="dim">Tente ler sem ajuda. Toque numa <b>palavra</b> pra ver a leitura e o significado, ou no <b>balão</b> pra ver tudo e ouvir.</p>
      <div class="cmx${t.page ? ' pg' : ''}">${t.panels.map(p => `<div class="cmx-p ${p.s || ''}"><img src="../${t.dir + p.img}" alt="${esc(p.alt)}" decoding="async"><div class="cmx-bs">${p.b.map(bub).join('')}</div></div>`).join('')}</div>
      <h4>Perguntas</h4>
      ${t.questions.map((q, i) => `<div class="opt"><span class="jp">${i + 1}. ${esc(q.q)}</span><button class="lvchip cm-ans">ver resposta</button><small class="jp" style="display:none">${esc(q.a)}</small></div>`).join('')}
      <div class="brow"><button class="btn" id="cm-done">${done[t.id] ? '✅ Já li' : '✅ Já li (prêmio!)'}</button></div>
      <div class="cmx-word"></div>`, { wide: true, onClose: fromDojo ? () => Music.play(W.map.music) : null });
    const word = $('.cmx-word', b);
    $('#cm-back', b).onclick = () => { sfx('cancel'); this.openStories(fromDojo); };
    $$('.cm-ans', b).forEach(x => x.onclick = () => { x.style.display = 'none'; x.nextElementSibling.style.display = ''; });
    $$('.cmx-b', b).forEach(x => x.onclick = e => {
      const w = e.target.closest('.jw');
      $$('.jw.show', b).forEach(o => o.classList.remove('show')); if (w) w.classList.add('show');
      if (e.target.closest('.cmx-say')) { if (!G.save.opts.voice) toast('A voz está desligada nas Opções'); speak(x.dataset.say); return; }
      if (w) { word.classList.remove('ln'); word.innerHTML = `<b class="jp">${esc(w.dataset.w)}</b>${w.dataset.r ? ` <span class="jp">(${esc(w.dataset.r)})</span>` : ''} — ${esc(w.dataset.m)}`; return; }
      word.innerHTML = '';
      const was = x.classList.contains('open'); $$('.cmx-b.open', b).forEach(o => o.classList.remove('open')); if (!was) x.classList.add('open');
      word.classList.toggle('ln', !!t.page && !was);
      if (t.page && !was) { word.innerHTML = jpHTML(x.dataset.jp, true) + `<small>${esc(x.dataset.pt)} <button class="cmx-say" aria-label="Ouvir">🔊</button></small>`; $('.cmx-say', word).onclick = () => { if (!G.save.opts.voice) toast('A voz está desligada nas Opções'); speak(x.dataset.say); }; }
    });
    $('#cm-done', b).onclick = () => {
      const first = !done[t.id]; done[t.id] = true;
      if (first) {
        G.save.money += 80; const xpMsg = rewardLead(t.xp); sfx('coin'); saveGame(); refreshHUD();
        const r = this.panel('💬 História completa!', `<div class="center dojo-res"><div class="big">🎉</div><p class="jp">よく よみました！</p><p>💰 +80円</p><p>${xpMsg}</p></div>
          <div class="brow"><button class="btn" id="cm-list">💬 Histórias</button></div>`, { onClose: fromDojo ? () => Music.play(W.map.music) : null });
        $('#cm-list', r).onclick = () => { sfx('confirm'); this.openStories(fromDojo); };
      } else { sfx('confirm'); this.openStories(fromDojo); }
    };
  },

  // ----- Biblioteca -----
  openLibrary() {
    const list = window.READINGS || [], done = G.save.readDone || (G.save.readDone = {});
    const b = this.panel('としょかん · Biblioteca', `
      <p class="jp">しずかに よんで くださいね。</p>
      <p class="dim">Leia as histórias do app (frase por frase, com botões de romaji e tradução) e responda 3 perguntas no fim. Primeira leitura de cada história dá um prêmio!</p>
      ${(window.STORIES || []).length ? '<button class="btn sec rv-open" id="lb-st">💬 Histórias em quadrinhos</button>' : ''}
      <div class="plist">${list.map((r, k) => `<button class="prow lib" data-k="${k}"><span class="lib-ic">${done[r.id] ? '✅' : '📖'}</span>
        <span class="pinfo"><b class="jp">${esc(r.title)}</b><small class="dim">${esc(r.sub || '')} · ${esc(r.level || '')} · ${r.lines.length} frases</small></span></button>`).join('') || '<p class="dim">Nenhuma história no app ainda.</p>'}</div>`);
    $$('.prow.lib', b).forEach(x => x.onclick = () => { sfx('confirm'); this.readStory(list[+x.dataset.k]); });
    const lst = $('#lb-st', b); if (lst) lst.onclick = () => { sfx('confirm'); this.openStories(); };
  },
  readStory(r) {
    this.close();
    Dialog.show(r.lines.map(l => ({ jp: l.jp, pt: l.pt })), { name: r.title, look: 'noble', onDone: () => this.storyQuiz(r) });
  },
  storyQuiz(r) {
    const lines = shuffle(allLines().filter(L => L.r === r)).slice(0, 3);
    const st = { n: 0, ok: 0 };
    const step = () => {
      if (st.n >= lines.length) {
        const done = G.save.readDone || (G.save.readDone = {}), first = !done[r.id];
        const money = first ? 80 : 15 + st.ok * 5;
        done[r.id] = true; G.save.money += money;
        if (first) G.save.items.kusuri = (G.save.items.kusuri || 0) + 2;
        const xpMsg = rewardLead(first ? 60 : 20 + st.ok * 6);
        sfx('coin'); saveGame(); refreshHUD();
        const b = this.panel('📖 História completa!', `<div class="center dojo-res"><div class="big">${st.ok}/${lines.length}</div>
          <p class="jp">よく よみました！</p><p>💰 +${money}円${first ? ' · 🎁 くすり ×2 (primeira leitura!)' : ''}</p><p>${xpMsg}</p></div>
          <div class="brow"><button class="btn" id="lb-back">📚 Outras histórias</button></div>`);
        $('#lb-back', b).onclick = () => { sfx('confirm'); this.openLibrary(); };
        return;
      }
      const b = this.panel(`📖 <span class="jp">${esc(r.title)}</span> · ${st.n + 1}/${lines.length}`, `<div class="dojo-q" id="lq"></div>`, { wide: true });
      panelQuestion($('#lq', b), Q.readLine(lines[st.n]), res => { st.n++; if (res.ok) st.ok++; step(); });
    };
    step();
  },

  // ----- Doutor das charadas: uma pergunta surpresa por conversa -----
  openRiddle(n) {
    const cats = DOJO_CATS.filter(c => c !== 'write' && catAvailable(c));
    const q = qForCat(pick(cats));
    const b = this.panel(`❓ ${esc(n.name)}`, `<div class="dojo-q" id="rq"></div>`, { wide: true });
    askQuestion($('#rq', b), q, {
      seconds: Infinity,
      onDone: r => {
        speak(q.speak);
        if (r.ok) { G.save.money += 20; sfx('coin'); } else sfx('wrong');
        $('#rq', b).insertAdjacentHTML('beforeend', `<div class="reveal ${r.ok ? 'ok' : 'no'}">${r.ok ? '✅ せいかい！ +20円' : '❌ ざんねん…'} ${q.answer}</div>
          <div class="brow"><button class="btn" id="rq-more">❓ Outra!</button><button class="btn sec" id="rq-bye">Tchau</button></div>`);
        refreshHUD(); saveGame();
        $('#rq-more', b).onclick = () => { sfx('confirm'); this.openRiddle(n); };
        $('#rq-bye', b).onclick = () => { sfx('cancel'); this.close(); };
      },
    });
  },
});
