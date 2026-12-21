/* Davin übt — Deutsch 2: Silben klatschen · Silben lesen · Hören und legen (Diktat) · Zeile schreiben · b/d/p/q
   index.html 다음에 읽힘 (그 안의 act, ask, rec, say … 를 그대로 씀) */
(function () {
  /* ───── 모양 ───── */
  document.head.insertAdjacentHTML('beforeend', `<style id="d2-css">
  .d2-syl { display: inline-block; position: relative; padding: 0 3px 16px; }
  .d2-syl::after { content: ''; position: absolute; left: 10%; right: 10%; bottom: 2px; height: 16px; border: 4px solid currentColor; border-top: 0; border-radius: 0 0 50% 50% / 0 0 100% 100%; opacity: .8; }
  .d2-s0 { color: #2F6FD6; } .d2-s1 { color: #E0483A; }
  .word.d2-sw { padding-bottom: 6px; }
  .d2-small { font-family: Andika, sans-serif; font-size: 52px; line-height: 1.1; margin-top: 6px; }
  .d2-clap { display: grid; grid-template-columns: 1fr auto; gap: 26px 40px; align-items: center; justify-items: center; width: min(920px, 100%); }
  .d2-left { display: flex; flex-direction: column; align-items: center; gap: 18px; }
  .d2-bows { display: flex; gap: 14px; min-height: 92px; align-items: flex-end; justify-content: center; flex-wrap: wrap; max-width: 560px; }
  .d2-bow { width: 96px; height: 88px; position: relative; display: flex; align-items: flex-start; justify-content: center; font-family: Andika, sans-serif; font-size: 44px; animation: pop .35s cubic-bezier(.2,1.6,.4,1) both; }
  .d2-bow::after { content: ''; position: absolute; left: 6px; right: 6px; bottom: 6px; height: 30px; border: 6px solid var(--c); border-top: 0; border-radius: 0 0 50% 50% / 0 0 100% 100%; }
  .d2-bow.d2-s0::after { border-color: #2F6FD6; } .d2-bow.d2-s1::after { border-color: #E0483A; }
  .d2-bows.ph::before { content: 'Klatsch!'; color: var(--mute); font-size: 22px; font-weight: 600; align-self: center; }
  .d2-drum { width: 230px; height: 230px; border-radius: 50% !important; display: grid; place-items: center; background: var(--c-soft) !important; border-color: var(--c) !important; box-shadow: 0 9px 0 var(--c-d) !important; }
  .d2-drum:active { transform: translateY(6px); box-shadow: 0 3px 0 var(--c-d) !important; }
  .d2-drum svg { width: 150px; height: 150px; }
  .d2-drum.hit svg { animation: d2clap .18s; }
  @keyframes d2clap { 50% { transform: scale(.86); } }
  .d2-right { display: flex; flex-direction: column; align-items: center; gap: 22px; }
  .d2-right .rowbtns .btn { min-width: 150px; }
  .d2-arcs { display: flex; gap: 3px; }
  .d2-arcs i { width: 18px; height: 9px; border: 3px solid var(--c); border-top: 0; border-radius: 0 0 50% 50% / 0 0 100% 100%; }
  .d2-dik { display: flex; flex-direction: column; align-items: center; gap: 26px; width: 100%; }
  .d2-head { display: flex; align-items: center; gap: 26px; }
  .d2-hear { width: 96px; height: 96px; border-radius: 50% !important; display: grid; place-items: center; color: var(--c-d); }
  .d2-hear svg { width: 52px; height: 52px; }
  .d2-slots { display: flex; gap: 10px; }
  .d2-slot { width: 84px; height: 104px; border-radius: 18px; border: 3px dashed var(--shade); background: var(--paper); display: grid; place-items: center; font-family: Andika, sans-serif; font-size: 70px; line-height: 1; }
  .d2-slot.cur { border-color: var(--c); border-style: solid; background: var(--c-soft); }
  .d2-slot.f { border-style: solid; border-color: var(--line); animation: pop .3s cubic-bezier(.2,1.6,.4,1) both; }
  .d2-slots.done .d2-slot { border-color: var(--ok); background: var(--ok-soft); }
  .d2-tiles { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; max-width: 900px; }
  .d2-tile { min-width: 92px; min-height: 104px !important; font-size: 66px; font-family: Andika, sans-serif; padding: 0 12px !important; }
  .d2-tile.used { visibility: hidden; }
  .d2-tile.pulse { animation: pulse .7s infinite; border-color: var(--sun); }
  .d2-zw .wbox::before { display: none; }
  .d2-zw .wbox { place-items: center; }
  .d2-bd .gl { color: var(--ink); }
  .d2-lk { display: flex; flex-direction: column; align-items: center; gap: 24px; width: 100%; }
  .d2-kbox { display: flex; gap: min(12px, 1.4vw); padding: 20px min(24px, 2.4vw) 10px; max-width: 100%; border: 3px solid #4A433C; border-radius: 22px; background: var(--paper); }
  .d2-kug { -webkit-appearance: none; appearance: none; background: none; border: 0; padding: 0; width: min(80px, 9.6vw); display: flex; flex-direction: column; align-items: center; gap: 6px; cursor: pointer; touch-action: manipulation; }
  .d2-kug i { width: min(70px, 8.4vw); height: min(70px, 8.4vw); border-radius: 50%; border: 3px solid #6E6259; background: #fff; transition: background .12s, border-color .12s; }
  .d2-kug.on i { background: #4A433C; border-color: #26231F; }
  .d2-kbox.ok .d2-kug.on i { background: var(--ok); border-color: var(--ok); }
  .d2-kug.leise i { box-shadow: 0 0 0 6px var(--sun); }
  .d2-kug b { height: 52px; font-family: Andika, sans-serif; font-size: 44px; line-height: 52px; font-weight: 400; color: var(--ink); }
  .d2-kug.shown b { animation: pop .3s cubic-bezier(.2,1.6,.4,1) both; }
  .d2-kug.leise b { color: #C2410C; }
  .d2-stem { display: flex; align-items: flex-end; justify-content: center; }
  .d2-gap { display: inline-block; min-width: 1.6em; margin-left: 4px; border-bottom: 5px solid var(--c); text-align: left; }
  .d2-gap.f { border-color: var(--ok); color: var(--ok); animation: pop .3s cubic-bezier(.2,1.6,.4,1) both; }
  .d2-end { font-family: Andika, sans-serif; font-size: 64px; line-height: 1; }
  </style>`);

  // 음절로 끊어 말하기: 'Ba, na, ne' 를 한 번에 (녹음은 tools/voice-lines.js 의 SYL)
  const sylSpeech = syl => [syl.join(', ')];
  const sylHTML = raw => C.sylOf(raw).map((s, i) => `<span class="d2-syl d2-s${i % 2}">${esc(s)}</span>`).join('');
  const SYL = {}; C.SILBEN.forEach(([w]) => SYL[C.wordOf(w)] = w);   // 낱말 → 음절로 나눈 것
  const arcsHTML = k => `<span class="d2-arcs">${'<i></i>'.repeat(k)}</span>`;

  // 박수 소리 (짧은 잡음)
  function clapSnd() {
    const c = ac(); if (!c) return;
    const len = Math.floor(c.sampleRate * .11), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 5);
    const s = c.createBufferSource(); s.buffer = b;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .8;
    const g = c.createGain(); g.gain.value = .9;
    s.connect(f).connect(g).connect(c.destination); s.start();
  }
  const HANDS = `<svg viewBox="0 0 100 100" fill="none" stroke="#3B2A14" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M30 86L22 56c-2-7 6-10 9-4l5 10V24c0-7 9-7 9 0v26V18c0-7 9-7 9 0v32V22c0-7 9-7 9 0v34" fill="#FFE1C4" transform="rotate(-16 50 60)"/>
    <path d="M70 86l8-30c2-7-6-10-9-4l-5 10V24c0-7-9-7-9 0v26" fill="#FFD3AE" transform="rotate(16 50 60)"/>
    <path d="M14 30l-8-6M12 44H3M24 18l-4-9M86 30l8-6M88 44h9M76 18l4-9" stroke="#E3A20B"/></svg>`;

  /* ───── 그림 아이콘 ───── */
  const K = '#26231F';
  Object.assign(ICONS, {
    silben: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.4" stroke-linecap="round"><path d="M4 25q5.5 9 11 0M15.5 25q5.5 9 11 0" stroke="${K}"/><path d="M27 25q4.5 9 9 0" stroke="${ACC}"/><path d="M10 9v7M20 7v9M31 9v7" stroke="${K}" stroke-dasharray="2.5 3.5"/></svg>`,
    silbenlesen: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.4" stroke-linecap="round"><path d="M5 14h11M23 14h12" stroke="${K}"/><path d="M5 20q5.5 8 11 0" stroke="${K}"/><path d="M23 20q6 8 12 0" stroke="${ACC}"/><path d="M8 32h24" stroke="#C9D3E3" stroke-width="1.6"/></svg>`,
    diktat: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 15q-3 5 0 10M4.5 12q-4.5 8 0 16" stroke="${K}"/><rect x="15" y="10" width="20" height="21" rx="3.5" stroke="${K}"/>${glyphIcon('a', 21.5, 7.5, .3, '', ACC)}</svg>`,
    zeile: `<svg viewBox="0 0 40 40" fill="none"><path d="M2 22h36M2 31h36" stroke="#C9D3E3" stroke-width="1.5"/>${glyphIcon('e', 4, 13, .3)}${glyphIcon('e', 15, 13, .3)}${glyphIcon('e', 26, 13, .3, '', ACC)}</svg>`,
    lautkugeln: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.2"><rect x="2.5" y="12" width="35" height="16" rx="4" stroke="${K}"/><circle cx="10" cy="20" r="4" fill="${K}" stroke="${K}"/><circle cx="20" cy="20" r="4" fill="${K}" stroke="${K}"/><circle cx="30" cy="20" r="4" fill="${ACC}" stroke="${ACC}"/></svg>`,
    endung: `<svg viewBox="0 0 40 40" fill="none"><path d="M3 31h14" stroke="${K}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="2.5 3.5"/><path d="M21 31h16" stroke="${ACC}" stroke-width="2.6" stroke-linecap="round"/>${glyphIcon('e', 22, 9, .32, '', ACC)}</svg>`,
    bdpq: `<svg viewBox="0 0 40 40"><path d="M20 4v32" stroke="#B9AF9E" stroke-width="1.6" stroke-dasharray="2.5 3"/>${glyphIcon('b', 5, 6, .42)}${glyphIcon('d', 23, 6, .42, '', ACC)}</svg>`,
  });
  Object.assign(ITEM_KO_X, {
    sil: v => `음절 세기 ${v}`, sl: v => `음절 읽기 ${v}`, dik: v => `받아쓰기 ${v}`,
    zeile: v => `한 줄 쓰기 ${v}`, lk: v => `소리 세기 ${v}`, end: v => `낱말 끝 ${v}`, bdpq: v => `b·d·p·q 구별 ${v}`,
  });

  /* ───── 거울 탐정: b d p q B D P ─────
     b를 거울에 비추면 d (진짜 글자라서 더 헷갈림 — 바로 그걸 연습). p·q는 아래로 내려가니 좌우 거울만 */
  Object.assign(DETECT, { b: ['mx'], d: ['mx'], p: ['mx'], q: ['mx'], B: ['mx'], D: ['mx'], P: ['mx', 'my', 'r'] });
  // 아래로 내려가는 글자(p, q)도 잘리지 않게
  const glyph0 = glyphSVG;
  glyphSVG = function (ch, o = {}) {
    const g = C.GLYPHS[ch];
    if (!g || g.y1 <= 80) return glyph0(ch, o);
    const pad = 7, vh = g.y1 + 7 - 3, h = (o.h || 90) * vh / 74;
    return `<svg class="gl" viewBox="${g.x0 - pad} 3 ${g.w + pad * 2} ${vh}" style="height:${h}px"><path d="${pathD(tfPts(ch, o.tf))}" fill="none" stroke="currentColor" stroke-width="${o.sw || 6.5}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  };

  /* b·d·p·q 탐정 (주제: spiegel) */
  const BDPQ = ['b', 'd', 'p', 'q'];
  act('bdpq', 'spiegel', 'b d p q', 'b·d·p·q 구별하기', 8, async (st, ctx) => {
    const ch = pickW(BDPQ.some(l => S.learned.includes(l)) ? BDPQ.filter(l => S.learned.includes(l)) : BDPQ, x => 'bdpq:' + x, ctx);   // 배운 글자만 묻기 (보기는 넷 다)
    const kinds = ['pick', 'pick', 'find'];
    if (C.ANLAUT[ch]) kinds.push('anlaut', 'anlaut');
    const kind = rnd(kinds);
    let first;
    if (kind === 'pick') {
      const opts = shuffle(BDPQ).map(x => ({ html: glyphSVG(x, { h: 100 }), ok: x === ch }));
      first = await ask(st, ctx, { top: `<div class="biglet">${ch.toUpperCase()}</div>`, opts, cols: 4,
        speak: () => say(`Wo ist das kleine ${ch.toUpperCase()}?`), onRight: () => say(praise()),
        onWrong: () => say('Schau genau hin: Ist der Bauch rechts oder links? Geht der Strich nach oben oder nach unten?', 300, `Wo ist das kleine ${ch.toUpperCase()}?`) });
    } else if (kind === 'anlaut') {
      const [w, e] = rnd(C.ANLAUT[ch]);
      const opts = shuffle(BDPQ.filter(x => x !== 'q' || ch === 'q')).map(x => ({ html: glyphSVG(x, { h: 100 }), ok: x === ch }));
      first = await ask(st, ctx, { top: `<div class="bigpic">${e}</div>`, opts, cols: opts.length,
        speak: () => say(w, 350, `Womit fängt ${w} an?`), onRight: () => say(w, 250, `${w} fängt mit ${ch.toUpperCase()} an.`), wait: 2800 });
    } else {
      first = await new Promise(res => {
        const k = 2 + Math.floor(Math.random() * 2);
        const items = shuffle([...Array(k).fill(ch), ...Array.from({ length: 8 - k }, () => rnd(BDPQ.filter(x => x !== ch)))]);
        st.innerHTML = `<div class="hint">Tippe alle <b class="lt" style="font-size:34px;color:var(--c-d)">${ch}</b> an.</div><div class="grid8 d2-bd">${items.map((x, i) => `<button class="opt" data-i="${i}">${glyphSVG(x, { h: 80 })}</button>`).join('')}</div>`;
        const sp = () => say(`Tippe alle kleinen ${ch.toUpperCase()} an.`); ctx.spk(sp); sp();
        let got = 0, f = true, lock = false;
        st.querySelectorAll('.grid8 .opt').forEach(b => b.addEventListener('click', () => {
          if (lock || b.classList.contains('found')) return;
          const x = items[+b.dataset.i];
          if (x === ch) { b.classList.add('found'); SFX.tap(); if (++got === k) { lock = true; SFX.ok(); later(ctx.tok, () => res(f), 1200); } }
          else { f = false; lock = true; b.classList.add('wrong'); SFX.no(); say(`Das ist ein kleines ${x.toUpperCase()}.`); st.classList.add('think'); later(ctx.tok, () => { b.classList.remove('wrong'); st.classList.remove('think'); lock = false; }, 1600); }
        }));
      });
    }
    rec('spiegel', 'bdpq:' + ch, first); return first;
  });

  /* ───── Silben klatschen ─────
     낱말을 듣고 음절마다 손뼉(북) 한 번 → Fertig. 또는 몇 음절인지 고르기 */
  act('silben', 'silben', 'Silben klatschen', '음절마다 손뼉 치기', 6, (st, ctx) => new Promise(res => {
    const tok = ctx.tok;
    const [raw, e] = pickW(C.SILBEN, x => 'sil:' + C.wordOf(x[0]), ctx);
    const w = C.wordOf(raw), syl = C.sylOf(raw), n = syl.length, key = 'sil:' + w;
    const showSyl = () => syl.map((s, i) => `<span class="d2-bow d2-s${i % 2}" style="animation-delay:${i * .12}s">${esc(s)}</span>`).join('');
    const done = first => { rec('silben', key, first); res(first); };

    if (Math.random() < .4) {
      // 몇 음절?
      const opts = [1, 2, 3, 4].map(k => ({ html: `<span class="num">${k}</span>${arcsHTML(k)}`, ok: k === n }));
      ask(st, ctx, { top: `<div class="bigpic">${e}</div>`, opts, cols: 4,
        speak: () => say(w, 350, 'Wie viele Silben hörst du? Klatsch mit!'),
        onRight: () => { const q = st.querySelector('.q'); q.insertAdjacentHTML('beforeend', `<div class="d2-bows">${showSyl()}</div>`); say(...sylSpeech(syl), 400, n === 1 ? 'Eine Silbe!' : `${n} Silben!`); },
        onWrong: () => say('Sprich langsam mit:', 200, ...sylSpeech(syl)), wait: 2600 }).then(done);
      return;
    }

    st.innerHTML = `<div class="d2-clap">
      <div class="d2-left"><div class="bigpic">${e}</div><div class="d2-bows ph"></div></div>
      <div class="d2-right"><button class="d2-drum chunky" aria-label="klatschen">${HANDS}</button>
        <div class="rowbtns"><button class="btn b-un">${I.undo} Zurück</button><button class="btn main b-ok">${I.check} Fertig</button></div></div></div>`;
    const bows = st.querySelector('.d2-bows'), drum = st.querySelector('.d2-drum');
    let taps = 0, first = true, tries = 0, lock = false;
    const sp = () => say(w, 400, 'Sprich langsam und klatsch bei jeder Silbe.');
    ctx.spk(sp); sp();
    const draw = () => { bows.innerHTML = Array.from({ length: taps }, (_, i) => `<span class="d2-bow d2-s${i % 2}"></span>`).join(''); bows.classList.toggle('ph', !taps); };
    drum.addEventListener('pointerdown', () => {
      if (lock || taps >= 6) return;
      clapSnd(); taps++; draw();
      drum.classList.remove('hit'); void drum.offsetWidth; drum.classList.add('hit');
    });
    st.querySelector('.b-un').onclick = () => { if (!lock && taps) { taps--; draw(); } };
    st.querySelector('.b-ok').onclick = () => {
      if (lock) return;
      if (!taps) { say('Klatsch zuerst bei jeder Silbe!'); return; }
      if (taps === n) {
        lock = true; SFX.ok(); bows.innerHTML = showSyl();
        say(...sylSpeech(syl), 400, w);
        later(tok, () => done(first), 2600);
        return;
      }
      first = false; tries++; SFX.no(); lock = true;
      if (tries >= 3) {
        bows.innerHTML = showSyl(); bows.classList.remove('ph');
        say(`${w} hat ${n === 1 ? 'eine Silbe' : n + ' Silben'}:`, 200, ...sylSpeech(syl));
        later(tok, () => done(false), 3600);
        return;
      }
      say(taps < n ? 'Du hast zu wenig geklatscht.' : 'Du hast zu oft geklatscht.', 300, 'Hör genau hin:', 200, ...sylSpeech(syl), 400, 'Klatsch noch einmal!');
      later(tok, () => { taps = 0; draw(); lock = false; }, 1600);
    };
  }));

  /* ───── Silben lesen: Fibel처럼 음절마다 파랑·빨강, 아래에 반원 ───── */
  act('silbenlesen', 'silben', 'Silben lesen', '음절 색깔 따라 읽고 그림 고르기', 6, async (st, ctx) => {
    const multi = C.SILBEN.filter(x => C.sylOf(x[0]).length > 1);
    let pool = multi.filter(x => readable(C.wordOf(x[0])));
    if (pool.length < 3) pool = multi;
    const it = pickW(pool, x => 'sl:' + C.wordOf(x[0]), ctx), w = C.wordOf(it[0]), syl = C.sylOf(it[0]);
    // 첫 글자나 끝이 같은 낱말을 먼저 (첫 글자만 보고 고르지 않게)
    const others = shuffle(C.SILBEN.filter(x => x[1] !== it[1] && x[0] !== it[0]));
    const near = others.filter(x => x[0][0] === it[0][0] || C.wordOf(x[0]).slice(-2) === w.slice(-2));
    const ds = [...near, ...others.filter(x => !near.includes(x))].slice(0, 2);
    const opts = shuffle([it, ...ds]).map(x => ({ html: pic(x[1]), ok: x === it }));
    const first = await ask(st, ctx, { top: `<div class="word d2-sw">${sylHTML(it[0])}</div>`, opts, cols: 3,
      speak: () => say('Lies Silbe für Silbe. Welches Bild passt?'),
      onRight: () => say(...sylSpeech(syl), 400, w), wait: 2400 });
    rec('silben', 'sl:' + w, first); return first;
  });

  /* ───── Hören und legen (Diktat): 듣고 글자 타일로 낱말 만들기 ───── */
  act('diktat', 'silben', 'Hören und legen', '듣고 글자 타일로 낱말 만들기', 5, (st, ctx) => new Promise(res => {
    const tok = ctx.tok, seen = new Set(), all = [];
    for (const [w, e] of [...C.LESEN, ...C.SILBEN.map(([w, e]) => [C.wordOf(w), e])]) {
      if (seen.has(w) || w.length > 6 || !/^[A-Za-zÄÖÜäöüß]+$/.test(w)) continue;
      seen.add(w); all.push([w, e]);
    }
    let pool = all.filter(([w]) => readable(w));
    if (pool.length < 3) pool = all.filter(([w]) => w.length <= 4);
    const [w, e] = pickW(pool, x => 'dik:' + x[0], ctx);
    const L = [...w], low = new Set(C.lettersOf(w));
    let dis = shuffle(S.learned.filter(l => /^[a-zäöü]$/.test(l) && !low.has(l)));
    if (dis.length < 2) dis = shuffle('mnatielros'.split('').filter(l => !low.has(l)));
    const tiles = shuffle([...L, ...dis.slice(0, 2)]);
    st.innerHTML = `<div class="d2-dik">
      <div class="d2-head"><div class="bigpic">${e}</div><button class="d2-hear chunky" aria-label="noch einmal hören">${I.spk}</button></div>
      <div class="d2-slots">${L.map((_, i) => `<span class="d2-slot ${i ? '' : 'cur'}"></span>`).join('')}</div>
      <div class="d2-tiles">${tiles.map((t, i) => `<button class="opt d2-tile" data-i="${i}">${esc(t)}</button>`).join('')}</div></div>`;
    const slots = [...st.querySelectorAll('.d2-slot')], tb = [...st.querySelectorAll('.d2-tile')];
    const slow = () => SYL[w] ? say(w, 400, ...sylSpeech(C.sylOf(SYL[w]))) : say(w);
    const sp = () => say('Hör gut zu:', 200, w, 500, 'Lege das Wort.');
    ctx.spk(slow); sp();
    st.querySelector('.d2-hear').onclick = () => { hush(); slow(); };
    let pos = 0, first = true, missHere = 0, lock = false;
    tb.forEach(b => b.addEventListener('click', () => {
      if (lock || b.classList.contains('used')) return;
      const t = tiles[+b.dataset.i];
      if (t === L[pos]) {
        b.classList.add('used'); tb.forEach(x => x.classList.remove('pulse'));
        slots[pos].textContent = t; slots[pos].classList.remove('cur'); slots[pos].classList.add('f');
        pos++; missHere = 0; SFX.tap();
        if (pos < L.length) { slots[pos].classList.add('cur'); return; }
        lock = true; SFX.ok(); st.querySelector('.d2-slots').classList.add('done');
        say(praise(), 200, w); rec('silben', 'dik:' + w, first);
        later(tok, () => res(first), 1900);
        return;
      }
      first = false; missHere++; SFX.no();
      b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
      setTimeout(() => b.classList.remove('wrong'), 450);
      if (t.toLowerCase() === L[pos].toLowerCase()) say(pos === 0 ? 'Am Anfang schreibt man groß!' : 'Hier schreibt man klein.');
      else if (missHere >= 2) { const c = tb.find(x => !x.classList.contains('used') && tiles[+x.dataset.i] === L[pos]); if (c) c.classList.add('pulse'); slow(); }
      else slow();
    }));
  }));

  /* ───── Lautkugeln: 소리(Laut)마다 동그라미 하나 칠하기 (학교 'Male die Lautkugeln an') ───── */
  const LEISE = { r: 'Hör genau hin: Das R hört man nur leise. Aber es ist da!', e: 'Hör genau hin: Das E vor dem L hört man kaum. Aber es ist da!' };
  const lautWord = raw => C.lautOf(raw).map(x => x.l).join('');
  act('lautkugeln', 'laute', 'Lautkugeln', '소리 수만큼 동그라미 칠하기', 6, (st, ctx) => new Promise(res => {
    const tok = ctx.tok, MAX = 7;
    const [raw, e] = pickW(C.LAUTE, x => 'lk:' + lautWord(x[0]), ctx);
    const ls = C.lautOf(raw), w = lautWord(raw), n = ls.length, key = 'lk:' + w;
    st.innerHTML = `<div class="d2-lk">
      <div class="d2-head"><div class="bigpic">${e}</div><button class="d2-hear chunky" aria-label="noch einmal hören">${I.spk}</button></div>
      <div class="d2-kbox">${Array.from({ length: MAX }, (_, i) => `<button class="d2-kug" data-i="${i}"><i></i><b></b></button>`).join('')}</div>
      <div class="rowbtns"><button class="btn b-un">${I.undo} Zurück</button><button class="btn main b-ok">${I.check} Fertig</button></div></div>`;
    const box = st.querySelector('.d2-kbox'), kugs = [...st.querySelectorAll('.d2-kug')];
    const slow = () => SYL[w] && C.sylOf(SYL[w]).length > 1 ? say(...sylSpeech(C.sylOf(SYL[w]))) : say(w);
    const sp = () => say(w, 400, 'Sprich das Wort ganz langsam. Male für jeden Laut eine Kugel an.');
    ctx.spk(sp); sp();
    st.querySelector('.d2-hear').onclick = () => { hush(); slow(); };
    let k = 0, first = true, tries = 0, lock = false;
    const draw = () => kugs.forEach((b, i) => b.classList.toggle('on', i < k));
    // 빈 동그라미를 누르면 왼쪽부터 하나씩 칠함, 칠한 것을 누르면 거기서부터 지움
    kugs.forEach((b, i) => b.addEventListener('click', () => {
      if (lock) return;
      if (i < k) k = i; else if (k < MAX) k++;
      SFX.tap(); draw();
    }));
    st.querySelector('.b-un').onclick = () => { if (!lock && k) { k--; draw(); } };
    const reveal = () => {
      k = n; draw();
      ls.forEach((x, i) => setTimeout(() => { const b = kugs[i]; b.querySelector('b').textContent = x.l; b.classList.add('shown'); if (x.leise) b.classList.add('leise'); }, i * 220));
    };
    const done = ok => { rec('laute', key, ok); res(ok); };
    st.querySelector('.b-ok').onclick = () => {
      if (lock) return;
      if (!k) { say('Male zuerst die Kugeln an!'); return; }
      hush();
      if (k === n) {
        lock = true; SFX.ok(); reveal(); box.classList.add('ok');
        say(praise(), 300, w);
        later(tok, () => done(first), 2400 + n * 220);
        return;
      }
      first = false; tries++; SFX.no();
      const quiet = ls.find(x => x.leise);
      if (tries >= 2) {
        lock = true; reveal();
        say(`${w} hat ${n} Laute.`, 300, ...(quiet ? [LEISE[quiet.l.toLowerCase()]] : []));
        later(tok, () => done(false), 3800 + n * 220);
        return;
      }
      if (k < n && quiet && n - k === 1) say('Da fehlt noch ein Laut.', 300, LEISE[quiet.l.toLowerCase()], 300, 'Versuch es noch einmal.');
      else say(k < n ? (n - k === 1 ? 'Da fehlt noch ein Laut.' : 'Da fehlen noch Laute.') : 'Das sind zu viele Kugeln.', 300, 'Hör genau hin:', 200, w, 300, 'Versuch es noch einmal.');
    };
  }));

  /* ───── Wie hört es auf? 낱말 끝 -e / -er / -el (Wolke ≠ Wolker) ───── */
  act('endung', 'laute', 'Wie hört es auf?', '낱말 끝: -e, -er, -el', 6, async (st, ctx) => {
    const all = Object.entries(C.ENDUNG).flatMap(([end, ws]) => ws.map(([w, e]) => ({ w, e, end })));
    const it = pickW(all, x => 'end:' + x.w, ctx), stem = it.w.slice(0, -it.end.length);
    const opts = shuffle(['e', 'er', 'el']).map(x => ({ html: `<span class="d2-end">${x}</span>`, ok: x === it.end }));
    const first = await ask(st, ctx, {
      top: `<div class="bigpic">${it.e}</div><div class="word d2-stem">${esc(stem)}<span class="d2-gap"></span></div>`, opts, cols: 3,
      speak: () => say(it.w, 400, 'Wie hört das Wort auf?'),
      onRight: () => { const g = st.querySelector('.d2-gap'); g.textContent = it.end; g.classList.add('f'); say(it.w); },
      onWrong: () => say('Hör genau hin:', 200, it.w), wait: 1900 });
    rec('laute', 'end:' + it.w, first); return first;
  });

  /* ───── Zeile schreiben: 같은 글자를 한 줄에 3–4번 (크기·바닥줄·간격이 고른지) ───── */
  function linePad(host, o) {
    const g = C.GLYPHS[o.ch], cell = g.w + 26, left = 14, reps = o.reps;
    const W = left + cell * (reps + 1) + 10;
    const at = i => left + cell * i + (cell - g.w) / 2 - g.x0;           // i번째 칸에 놓을 때 x 이동
    const model = g.s.map(s => s.map(([x, y]) => [x + at(0), y]));
    const cv = document.createElement('canvas'); host.append(cv);
    const cx = cv.getContext('2d');
    let sc = 1, inks = [], ink = null, pid = null, ghost = 0, marks = [], drawQ = 0;
    function fit() {
      const r = host.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      sc = Math.max(1, Math.min((r.width - 16) / W, (r.height - 16) / 100));
      cv.width = W * sc * d; cv.height = 100 * sc * d; cv.style.width = W * sc + 'px'; cv.style.height = 100 * sc + 'px';
      cx.setTransform(sc * d, 0, 0, sc * d, 0, 0); draw();
    }
    const ro = new ResizeObserver(fit); ro.observe(host); requestAnimationFrame(fit);
    const path = p => { cx.beginPath(); if (p.length === 1) { cx.arc(p[0][0], p[0][1], .01, 0, 7); return; } cx.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) cx.lineTo(p[i][0], p[i][1]); };
    function draw() {
      cx.clearRect(0, 0, W, 100);
      cx.fillStyle = '#FFF6D6'; cx.fillRect(0, 40, W, 30);
      cx.lineWidth = .45; cx.strokeStyle = '#A9BCD8';
      for (const y of [10, 40, 100 - .3]) { cx.beginPath(); cx.moveTo(0, y); cx.lineTo(W, y); cx.stroke(); }
      cx.lineWidth = .8; cx.strokeStyle = '#7F98C0'; cx.beginPath(); cx.moveTo(0, 70); cx.lineTo(W, 70); cx.stroke();
      cx.lineCap = 'round'; cx.lineJoin = 'round';
      for (const m of marks) {
        cx.fillStyle = m.ok ? 'rgba(52,184,102,.16)' : 'rgba(255,122,89,.2)';
        cx.beginPath(); cx.roundRect ? cx.roundRect(m.x0 - 4, 6, m.x1 - m.x0 + 8, 92, 5) : cx.rect(m.x0 - 4, 6, m.x1 - m.x0 + 8, 92); cx.fill();
        const mx = (m.x0 + m.x1) / 2;
        cx.beginPath(); cx.arc(mx, 4.6, 3.6, 0, 7); cx.fillStyle = m.ok ? '#34B866' : '#FF7A59'; cx.fill();
        cx.lineWidth = 1.1; cx.strokeStyle = '#fff'; cx.beginPath();
        if (m.ok) { cx.moveTo(mx - 1.8, 4.7); cx.lineTo(mx - .4, 6); cx.lineTo(mx + 1.9, 3.4); } else { cx.moveTo(mx - 1.5, 3.1); cx.lineTo(mx + 1.5, 6.1); cx.moveTo(mx + 1.5, 3.1); cx.lineTo(mx - 1.5, 6.1); }
        cx.stroke();
      }
      model.forEach(s => { path(s); cx.lineWidth = 5.4 + (s.length === 1 ? 2 : 0); cx.strokeStyle = '#6E6259'; cx.stroke(); });
      if (ghost > 0) {
        cx.globalAlpha = ghost;
        for (let i = 1; i <= reps; i++) g.s.forEach(s => { path(s.map(([x, y]) => [x + at(i), y])); cx.lineWidth = 5.4; cx.strokeStyle = '#B8AE9C'; cx.stroke(); });
        cx.globalAlpha = 1;
      }
      const iw = 4 * (S.pen ? .7 : 1);
      for (const s of inks) { path(s); cx.lineWidth = iw; cx.strokeStyle = '#26231F'; cx.stroke(); }
      if (ink && ink.length) { path(ink); cx.lineWidth = iw; cx.strokeStyle = '#26231F'; cx.stroke(); }
    }
    const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * 100]; };
    cv.addEventListener('pointerdown', e => {
      if (pid !== null || o.locked || !penOK(e)) return; e.preventDefault();
      pid = e.pointerId; try { cv.setPointerCapture(pid); } catch (er) {}
      ink = [pt(e)]; if (marks.length) marks = []; draw();
    });
    cv.addEventListener('pointermove', e => {
      if (e.pointerId !== pid || !ink) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of (evs.length ? evs : [e])) ink.push(pt(ev));
      if (!drawQ) drawQ = requestAnimationFrame(() => { drawQ = 0; draw(); });
    });
    cv.addEventListener('pointerup', e => {
      if (e.pointerId !== pid) return; pid = null;
      const u = ink; ink = null;
      if (u && u[0][0] > at(0) + g.x1 + 4) { inks.push(u); o.onInk && o.onInk(inks.length); }   // 보기 글자 위에 쓴 것은 무시
      draw();
    });
    cv.addEventListener('pointercancel', e => { if (e.pointerId === pid) { pid = null; ink = null; draw(); } });
    // 쓴 획을 글자별로 묶기 (가로로 겹치거나 아주 가까우면 한 글자)
    function letters() {
      const m = Math.max(3, g.w * .12);
      const bx = inks.map((s, i) => { const xs = s.map(p => p[0]); return { i, x0: Math.min(...xs), x1: Math.max(...xs) }; }).sort((a, b) => a.x0 - b.x0);
      const out = [];
      for (const b of bx) {
        const c = out[out.length - 1];
        if (c && b.x0 <= c.x1 + m) { c.x1 = Math.max(c.x1, b.x1); c.ids.push(b.i); }
        else out.push({ x0: b.x0, x1: b.x1, ids: [b.i] });
      }
      out.forEach(c => c.strokes = c.ids.sort((a, b) => a - b).map(i => inks[i]));
      return out;
    }
    const api = {
      W, letters,
      mark(ms) { marks = ms; draw(); },
      removeLetters(ls) { const del = new Set(ls.flatMap(l => l.strokes)); inks = inks.filter(s => !del.has(s)); marks = []; draw(); },
      get n() { return inks.length; },
      clear() { inks = []; marks = []; draw(); },
      undo() { inks.pop(); ink = null; marks = []; draw(); return inks.length; },
      ghost(a) { ghost = a; draw(); },
      lock(v) { o.locked = v; },
      destroy() { ro.disconnect(); cancelAnimationFrame(drawQ); cv.remove(); },
    };
    cleanups.push(api.destroy);
    return api;
  }

  act('zeile', 'schreiben', 'Eine Zeile schreiben', '같은 글자 한 줄 고르게 쓰기', 2, async (st, ctx) => {
    const tok = ctx.tok;
    const ch = pickW(writeChars(), x => 'zeile:' + x, ctx), g = C.GLYPHS[ch];
    const reps = g.w > 38 ? 3 : 4, zahl = reps === 3 ? 'drei' : 'vier';
    st.innerHTML = `<div class="write d2-zw"><div class="wbox"></div><div class="side">
      <button class="btn b-show">${I.play} Zeigen</button>
      <button class="btn b-undo">${I.undo} Zurück</button>
      <button class="btn b-clear">${I.erase} Löschen</button>
      <button class="btn main b-done" hidden>${I.check} Fertig</button>
      <div class="fb"></div></div></div>`;
    const box = st.querySelector('.wbox'), fb = st.querySelector('.fb');
    const bShow = st.querySelector('.b-show'), bClear = st.querySelector('.b-clear'), bDone = st.querySelector('.b-done'), bUndo = st.querySelector('.b-undo');
    const setFb = (cls, html) => { fb.className = 'fb ' + (cls || ''); fb.innerHTML = html || ''; };
    const pad = linePad(box, { ch, reps, onInk: () => { bDone.hidden = false; } });
    const sp = () => say(`Schreib ${spoken(ch)} ${zahl}mal auf die Linie.`, 200, 'Alle gleich groß und mit gleich viel Abstand.');
    ctx.spk(sp); sp();
    bShow.onclick = () => { pad.ghost(.55); bShow.disabled = true; ctx.hinted = true; setTimeout(() => { pad.ghost(0); bShow.disabled = false; }, 1700); };
    bClear.onclick = () => { pad.clear(); bDone.hidden = true; setFb(); };
    bUndo.onclick = () => { SFX.tap(); if (!pad.undo()) bDone.hidden = true; setFb(); };   // 마지막 한 획만 지우기
    let first = true, tries = 0, result = false;
    for (;;) {
      await new Promise(r => { bDone.onclick = r; });
      if (!alive(tok)) return null;
      const ls = pad.letters();
      if (ls.length < reps) {
        const wide = ls.some(l => l.x1 - l.x0 > g.w * 1.7 + 10);
        if (wide) say('Lass ein bisschen Platz zwischen den Buchstaben.');
        else say(`Schreib ${zahl} ${ch === ch.toLowerCase() ? 'kleine' : 'große'} ${ch.toUpperCase()}.`, 200, reps - ls.length === 1 ? 'Es fehlt noch eins.' : `Es fehlen noch ${reps - ls.length}.`);
        continue;
      }
      if (ls.length > reps) { say(dasSind(ls.length), 200, `Es sollen nur ${zahl} sein. Tippe auf Löschen und schreib die Zeile noch einmal.`); continue; }
      tries++;
      const js = ls.map(l => C.freeJudge(l.strokes, ch));
      const okAll = js.every(j => j.shape === 'ok');
      pad.mark(ls.map((l, i) => ({ x0: l.x0, x1: l.x1, ok: js[i].shape === 'ok' })));
      if (okAll) {
        // 고르게 썼나: 바닥줄, 크기, 같은 높이, 같은 간격
        const tips = [];
        if (js.some(j => j.place.base !== 'ok')) tips.push('Setz alle Buchstaben genau auf die dicke Linie.');
        const hs = js.map(j => j.place.bot - j.place.top);
        if (js.some(j => j.place.size !== 'ok') || Math.max(...hs) > Math.min(...hs) * 1.3 + 2) tips.push('Schreib alle gleich groß.');
        const gaps = ls.slice(1).map((l, i) => l.x0 - ls[i].x1);
        if (gaps.length && (Math.min(...gaps) < 3 || Math.max(...gaps) > Math.min(...gaps) * 2.2 + 8)) tips.push('Lass zwischen den Buchstaben immer gleich viel Platz.');
        const neat = !tips.length;
        SFX.tada(); pad.lock(true); bShow.disabled = bClear.disabled = bUndo.disabled = bDone.disabled = true;
        const pr = praise();
        setFb('ok', `<div class="st">${starRow(neat ? 2 : 1, 2)}</div><b>${pr}</b><span>${neat ? 'Eine schöne, gleichmäßige Zeile!' : tips.join(' ')}</span>`);
        say(pr, 200, neat ? 'Eine schöne, gleichmäßige Zeile!' : tips[0]);
        if (neat && first && !ctx.hinted) { bonusStar(); confetti(30); }
        result = first && !ctx.hinted;
        await sleep(2800); break;
      }
      first = false;
      const mir = js.some(j => j.shape === 'mirror');
      if (mir) rec('schreiben', 'sp:' + ch, false);
      SFX.no();
      const badLs = ls.filter((l, i) => js[i].shape !== 'ok');
      setFb('no', `<b>${mir ? 'Spiegelverkehrt!' : 'Noch einmal!'}</b><span>${badLs.length === 1 ? 'Ein Buchstabe ist rot.' : badLs.length + ' Buchstaben sind rot.'}</span><div class="cmp"><div>${glyphSVG(ch, { h: 70 })}<br>so</div></div>`);
      await say(mir ? 'Ups, da ist einer spiegelverkehrt. Schau, so geht es.' : 'Die roten schreibst du noch einmal. Schau genau hin.');
      if (!alive(tok)) return null;
      if (tries >= 3) { pad.ghost(.6); await sleep(1800); result = false; break; }
      pad.removeLetters(badLs); pad.ghost(.5); await sleep(1500); pad.ghost(0);
      if (!alive(tok)) return null;
      bDone.hidden = !pad.n; setFb();
      say('Versuch es noch einmal.');
    }
    rec('schreiben', 'zeile:' + ch, result);
    return result;
  });
})();
