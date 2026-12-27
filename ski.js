/* ───────── Ski fahren: Mimi fährt den Berg hinunter ─────────
   앞에 문이 두 개씩 — 한쪽 글자는 바르고 한쪽은 거꾸로. 바른 쪽으로 지나가기.
   표 한 장(치즈)과 하루 횟수는 room.js 가 계산. 틀려도 넘어지지 않고 눈만 튐. */
(function () {
  const K = '#3B2A14', GATES = 8;
  const SKI_CHARS = () => [...mirrorChars(), ...'2345679'].filter(c => DETECT[c]);
  const firs = (s, snow) => `<svg viewBox="-40 -122 80 126" width="${80 * s}" height="${126 * s}"><rect x="-5" y="-14" width="10" height="16" fill="#C08A52" stroke="${K}" stroke-width="2.5"/><path d="M0-62L-36-10H36Z" fill="#4E9A5E" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M0-92L-29-42H29Z" fill="#5FAF6F" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M0-118L-21-74H21Z" fill="#6FBF7E" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>${snow ? '<path d="M0-116L-10-97Q-4-92 0-98Q5-92 10-97ZM-28-43L-21-56Q-14-46-9-52Q-12-42-28-43ZM28-43L21-56Q14-46 9-52Q12-42 28-43Z" fill="#fff"/>' : ''}</svg>`;
  const flakeSVG = `<svg viewBox="0 0 40 40" width="100%" height="100%" fill="none" stroke-linecap="round"><g stroke="#fff" stroke-width="9"><path d="M20 5V35M7 12L33 28M33 12L7 28"/></g><g stroke="#4F9BE0" stroke-width="3.6"><path d="M20 5V35M7 12L33 28M33 12L7 28M16 8l4 4 4-4M16 32l4-4 4 4M7 17l5-2-1-5M33 23l-5 2 1 5M33 17l-5-2 1-5M7 23l5 2-1 5"/></g></svg>`;
  const rampSVG = `<svg viewBox="0 0 120 50" width="100%" height="100%"><path d="M12 8H108L118 40Q60 52 2 40Z" fill="#DCEBFA" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M44 19L60 31L76 19" fill="none" stroke="#FF6B57" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const medalSVG = (c, d) => `<svg class="ski-medal" viewBox="0 0 100 120"><path d="M30 4L50 50L70 4H88L62 60H38L12 4Z" fill="#3D8BEB" stroke="${K}" stroke-width="3.4" stroke-linejoin="round"/><circle cx="50" cy="80" r="33" fill="${c}" stroke="${K}" stroke-width="3.6"/><circle cx="50" cy="80" r="24" fill="none" stroke="${d}" stroke-width="3"/><path d="M50 63l5.300 10.800 11.900 1.700-8.600 8.400 2 11.900L50 90.200l-10.600 5.600 2-11.900-8.600-8.400 11.900-1.700z" fill="#fff" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/></svg>`;

  function skiRun() {
    css();
    const tok = NAV, ctx = {};
    app.innerHTML = `<div class="ski-scr">
      <div class="ski-hill"></div>
      <div class="ski-top"><button class="back">${I.back}</button><div class="ski-dots">${'<i></i>'.repeat(GATES)}</div><span class="ski-cnt">${flakeSVG}<b>0</b></span></div>
      <div class="ski-big" hidden></div></div>`;
    const scr = app.querySelector('.ski-scr'), hill = scr.querySelector('.ski-hill'), dots = [...scr.querySelectorAll('.ski-dots i')], cnt = scr.querySelector('.ski-cnt b'), big = scr.querySelector('.ski-big');
    let W = 1, H = 1, u = 1, TW = 1, L = 0;                       // u: 크기 단위, TW: 길 너비, L: 길 왼쪽
    const measure = () => { W = scr.clientWidth; H = scr.clientHeight; u = Math.min(W, H) / 700; TW = Math.min(W, 860 * u); L = (W - TW) / 2; };
    measure();
    const onSize = () => { measure(); ents.forEach(size); };
    addEventListener('resize', onSize); cleanups.push(() => removeEventListener('resize', onSize));

    /* ── 길 위의 것들: y는 u 단위, x는 길 너비 0…1 ── */
    const ents = [], SP = 860, Y0 = 760;
    const put = (type, x, y, w, h, html, more) => { const el = document.createElement('div'); el.className = 'ski-e ski-' + type; el.innerHTML = html; hill.append(el); const e = Object.assign({ type, x, y, w, h, el }, more); ents.push(e); size(e); return e; };
    const widthOf = e => e.wide ? TW : e.w * u;   // 문은 길 너비에 맞춤 (세로 화면)
    function size(e) { e.el.style.width = widthOf(e) + 'px'; e.el.style.height = e.h * u + 'px'; e.el.style.fontSize = 100 * u + 'px'; }
    const chars = SKI_CHARS();
    for (let i = 0; i < GATES; i++) {
      const ch = pickW(chars, x => 'sp:' + x, ctx), right = Math.random() < .5 ? 0 : 1, y = Y0 + i * SP;
      const side = k => `<div class="ski-gate" data-k="${k}"><i class="pl"></i><i class="pr"></i><div class="ski-sign">${glyphSVG(ch, { tf: k === right ? '' : 'mx', h: 150 })}</div></div>`;
      put('gates', .5, y, 860, 250, side(0) + `<div class="ski-mid">${firs(1, 1)}</div>` + side(1), { ch, right, wide: 1 });
      // 문 사이 신나는 구간: 눈꽃 줄 + 가끔 점프대
      const sx = .22 + Math.random() * .3, dir = Math.random() < .5 ? 1 : -1, bx = dir > 0 ? sx : 1 - sx;
      if (i % 2) put('ramp', .3 + Math.random() * .4, y + 330, 150, 62, rampSVG);
      else for (let j = 0; j < 4; j++) put('flake', bx + dir * j * .09, y + 230 + j * 62, 52, 52, flakeSVG);
    }
    const END = Y0 + GATES * SP - 160;
    put('ziel', .5, END, 860, 210, '<i class="pl"></i><i class="pr"></i><div class="ski-ziel-b">ZIEL</div>', { wide: 1 });
    for (let y = 60, k = 0; y < END + 900; y += 120, k++) {
      const s = .8 + Math.random() * .5, off = .02 + Math.random() * .07, lft = k % 2;
      put('tree', lft ? -off : 1 + off, y, 80 * s, 126 * s, `<div style="width:100%;height:100%">${firs(1, Math.random() < .8).replace(/width="80" height="126"/, 'width="100%" height="100%"')}</div>`);
    }
    const mimi = document.createElement('div'); mimi.className = 'ski-mimi';
    const ownSki = S.room && S.room.wear && S.room.wear.fuss;
    mimi.innerHTML = `<svg class="ski-track" viewBox="0 0 60 200" preserveAspectRatio="none"><path d="M18 200V0M42 200V0" stroke="#C6DAEC" stroke-width="5" fill="none"/></svg><div class="ski-body">${ownSki ? '' : `<svg class="ski-boards" viewBox="0 0 120 130"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M14 116Q15 126 25 126H55M106 116Q105 126 95 126H65" stroke="${K}" stroke-width="8.500"/><path d="M14 116Q15 126 25 126H55M106 116Q105 126 95 126H65" stroke="#C08A52" stroke-width="4.500"/></g></svg>`}${mimiSVG()}</div>`;
    hill.append(mimi);
    const body = mimi.querySelector('.ski-body');

    /* ── 조종: 손가락이 있는 쪽으로 미끄러짐 (키보드 ← →) ── */
    let want = .5, x = .5, vx = 0, dist = 0, sp = 0, boost = 0, slow = 0, jump = 0, going = false, over = false, passed = 0, good = 0, flakes = 0, t0 = 0;
    const steer = e => { const r = scr.getBoundingClientRect(); want = Math.max(.08, Math.min(.92, (e.clientX - r.left - L) / TW)); };
    hill.addEventListener('pointerdown', e => { steer(e); try { hill.setPointerCapture(e.pointerId); } catch (_) {} });
    hill.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') steer(e); });
    const key = e => { if (e.key === 'ArrowLeft') want = .27; else if (e.key === 'ArrowRight') want = .73; };
    addEventListener('keydown', key); cleanups.push(() => removeEventListener('keydown', key));
    scr.querySelector('.back').onclick = () => {
      if (!passed) { const R = S.room; R.cheese += SKI_PRICE; if (R.ski) R.ski.n = Math.max(0, R.ski.n - 1); save(); }   // 문을 하나도 안 지났으면 표 돌려주기
      go(mimiRoom, 'berg');
    };

    const poof = (px, py, n, col = '#fff') => { for (let i = 0; i < n; i++) { const p = document.createElement('i'), a = Math.random() * 6.3, d = (50 + Math.random() * 90) * u; p.className = 'ski-poof'; p.style.cssText = `left:${px}px;top:${py}px;width:${(10 + Math.random() * 16) * u}px;aspect-ratio:1;background:${col};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d * .7}px`; hill.append(p); setTimeout(() => p.remove(), 700); } };
    const MY = () => H * .27;                                        // Mimi 발 높이

    function gate(e) {
      const k = x < .5 ? 0 : 1, ok = k === e.right, el = e.el.querySelector(`.ski-gate[data-k="${k}"]`), dig = /\d/.test(e.ch);
      dots[passed].className = ok ? 'ok' : 'no'; passed++;
      rec(dig ? 'ziffern' : 'spiegel', 'sp:' + e.ch, ok);
      if (ok) {
        good++; boost = 1.1; el.classList.add('ok'); SFX.ok();
        poof(L + x * TW, MY(), 8, '#FFE08A');
        if (passed < GATES) say(rnd(['Super!', 'Hui!', 'Juhu!', 'Toll!']));
      } else {
        slow = 1.5; el.classList.add('no'); SFX.no();
        poof(L + x * TW, MY(), 20); body.classList.remove('ski-wob'); void body.offsetWidth; body.classList.add('ski-wob');
        big.hidden = false; big.innerHTML = `${glyphSVG(e.ch, { h: Math.round(210 * u) })}`; big.classList.remove('pop'); void big.offsetWidth; big.classList.add('pop');
        say('Huch! So ist es richtig herum.');
        later(tok, () => { big.hidden = true; }, 1700);
      }
    }
    let last = 0;
    function frame(t) {
      if (!alive(tok)) return;
      const dt = Math.min(.05, last ? (t - last) / 1000 : 0); last = t;
      if (going) {
        const base = 200 + Math.min(passed, 6) * 7;
        boost = Math.max(0, boost - dt); slow = Math.max(0, slow - dt); jump = Math.max(0, jump - dt);
        const goal = over ? 0 : slow ? 90 : boost ? 440 : base;
        sp += (goal - sp) * Math.min(1, dt * (over ? 2.2 : 5));
        dist += sp * dt;
      }
      const px = x; x += (want - x) * Math.min(1, dt * 6.5); vx += (((x - px) / (dt || .016)) - vx) * Math.min(1, dt * 10);
      const my = MY(), mx = L + x * TW;
      for (const e of ents) {
        if (e.gone) continue;
        const y = my + (e.y - dist) * u, h = e.h * u, w = widthOf(e);
        if (y < -40 || y - h > H + 20) { if (e.on !== 0) { e.on = 0; e.el.style.visibility = 'hidden'; } if (y < -40) { e.gone = 1; e.el.remove(); } }
        else { if (e.on !== 1) { e.on = 1; e.el.style.visibility = ''; } e.el.style.transform = `translate(${L + e.x * TW - w / 2}px, ${y - h}px)`; }
        if (e.type === 'gates' && !e.done && e.y <= dist) { e.done = 1; gate(e); }
        else if (e.type === 'flake' && Math.abs(e.y - 20 - dist) < 34 && Math.abs(e.x * TW - x * TW) < 62 * u) { e.gone = 1; e.el.remove(); flakes++; cnt.textContent = flakes; tone(880 + flakes % 4 * 110, .09, 'triangle', 0, .09); poof(mx, my - 40 * u, 4, '#9CCBF5'); }
        else if (e.type === 'ramp' && !e.done && Math.abs(e.y - 20 - dist) < 24 && Math.abs(e.x * TW - x * TW) < 92 * u) { e.done = 1; jump = .9; boost = Math.max(boost, .9); tone(420, .35, 'triangle', 0, .12, 900); say('Hui!'); }
        else if (e.type === 'ziel' && !over && e.y <= dist) { over = true; finish(); }
      }
      const jy = jump ? Math.sin((.9 - jump) / .9 * Math.PI) : 0;
      mimi.style.transform = `translate(${mx}px, ${my}px)`;
      body.style.transform = `translate(-50%, ${-100 - jy * 62}%) rotate(${Math.max(-20, Math.min(20, -vx * 26))}deg) scale(${1 + jy * .14})`;
      mimi.classList.toggle('air', !!jump); mimi.classList.toggle('fast', boost > 0 && !over);
      hill.style.backgroundPosition = `${L}px ${my - dist * u}px`;
      requestAnimationFrame(frame);
    }
    function finish() {
      const m = good === GATES ? 'g' : good >= 6 ? 's' : 'b', R = S.room;
      R.medals = R.medals || {}; R.medals[m] = (R.medals[m] || 0) + 1; save();
      SFX.tada(); confetti(60); say('Im Ziel! Super gefahren!');
      later(tok, () => go(skiEnd, m, good, flakes), 2300);
    }
    requestAnimationFrame(frame);
    say('Welches Zeichen ist richtig herum? Fahr durch das Tor!', 300, 'Drei, zwei, eins, los!');
    // 출발은 목소리를 기다리지 않고 화면의 3-2-1 로 (소리가 꺼져 있어도 시작)
    const step = (txt, ms) => later(tok, () => { big.hidden = false; big.className = 'ski-big num pop'; big.textContent = txt; SFX.tick(); }, ms);
    step('3', 3000); step('2', 3700); step('1', 4400);
    later(tok, () => { step('Los!', 0); going = true; SFX.ok(); later(tok, () => { big.className = 'ski-big'; big.hidden = true; }, 800); }, 5100);
  }

  function skiEnd(m, good, flakes) {
    css();
    const tok = NAV, R = S.room, left = skiLeft(), can = left && R.cheese >= SKI_PRICE;
    const [c, d, name] = { g: ['#FFC531', '#E3A20B', 'Goldmedaille!'], s: ['#D3DCE6', '#9FB0C1', 'Silbermedaille!'], b: ['#DDA26C', '#B0733F', 'Bronzemedaille!'] }[m];
    app.innerHTML = `<div class="scr"><main class="stage res ski-end">
      <div class="ski-pod">${mimiSVG()}${medalSVG(c, d)}</div><h2>${name}</h2>
      <p>${good} von ${GATES} Toren richtig<span class="ski-fl">${flakeSVG}<b>${flakes}</b></span></p>
      <div class="rowbtns">${can ? `<button class="btn b-again">${I.undo} Noch einmal <span class="ski-pr">${SKI_PRICE} Käse</span></button>` : ''}<button class="btn main b-home">${I.check} Fertig</button></div></main></div>`;
    if (m !== 'b') confetti(50);
    later(tok, () => m === 'g' ? say('Eine Goldmedaille! Du bist ein Skiprofi!') : m === 's' ? say('Eine Silbermedaille! Toll gefahren!') : say('Eine Bronzemedaille! Schön gefahren!'), 300);
    const ag = app.querySelector('.b-again');
    if (ag) ag.onclick = () => { if (!skiLeft() || R.cheese < SKI_PRICE) return go(mimiRoom, 'berg'); R.cheese -= SKI_PRICE; R.ski.n++; save(); go(skiRun); };
    app.querySelector('.b-home').onclick = () => go(mimiRoom, 'berg');
  }

  function css() {
    if (document.getElementById('ski-css')) return;
    const st = document.createElement('style'); st.id = 'ski-css';
    st.textContent = `
.ski-scr { position: absolute; inset: 0; overflow: hidden; background: #F6FAFE; user-select: none; -webkit-user-select: none; }
.ski-hill { position: absolute; inset: 0; touch-action: none; background: #F6FAFE url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="360" fill="none" stroke="#DCE9F5" stroke-width="5" stroke-linecap="round"><path d="M40 60q30-14 62 0M260 40q26-12 54 0M150 170q34-15 70 0M330 230q28-12 58 0M30 270q26-12 52 0M210 320q24-10 48 0"/></svg>')}"); }
.ski-e { position: absolute; left: 0; top: 0; will-change: transform; pointer-events: none; }
.ski-tree svg, .ski-flake svg, .ski-ramp svg { display: block; }
.ski-gates { display: flex; align-items: flex-end; }
.ski-gate { position: relative; flex: 1; height: 100%; }
.ski-gate .pl, .ski-gate .pr, .ski-ziel .pl, .ski-ziel .pr { position: absolute; bottom: 0; width: .11em; height: 96%; border-radius: .06em; background: repeating-linear-gradient(#FF6B57 0 .24em, #fff .24em .48em); border: 3px solid ${K}; }
.ski-gate .pl { left: 13%; } .ski-gate .pr { right: 13%; }
.ski-sign { position: absolute; left: 19%; right: 19%; top: 2%; height: 72%; border-radius: .18em; background: #fff; border: 4px solid ${K}; display: grid; place-items: center; }
.ski-sign svg { position: absolute; left: 6%; top: 7%; width: 88%; height: 86% !important; }
.ski-gate.ok .ski-sign { background: #DDF5E4; border-color: #24924E; }
.ski-gate.no .ski-sign { background: #FFE6DE; border-color: #DD5535; }
.ski-mid { width: .5em; height: .8em; flex: none; margin: 0 -.1em; }
.ski-mid svg { width: 100%; height: 100%; }
.ski-ziel .pl { left: 4%; } .ski-ziel .pr { right: 4%; }
.ski-ziel-b { position: absolute; left: 4%; right: 4%; top: 0; height: 46%; background: #FFC531; border: 4px solid ${K}; border-radius: .14em; display: grid; place-items: center; font-weight: 800; font-size: .72em; letter-spacing: .16em; color: ${K}; }
.ski-mimi { position: absolute; left: 0; top: 0; width: 0; height: 0; z-index: 3; pointer-events: none; }
.ski-body { position: absolute; left: 0; top: 0; width: min(17vmin, 150px); transform-origin: 50% 100%; }
.ski-body .mimi { width: 100%; height: auto; position: relative; }
.ski-boards { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.ski-track { position: absolute; left: 0; bottom: 0; width: min(9vmin, 80px); height: 40vh; transform: translateX(-50%); }
.ski-mimi.air .ski-track { opacity: 0; }
.ski-mimi.fast .ski-body::before { content: ''; position: absolute; inset: -30% 6% 60%; background: repeating-linear-gradient(90deg, transparent 0 14px, #BFD9F0 14px 18px); -webkit-mask: linear-gradient(transparent, #000); mask: linear-gradient(transparent, #000); }
.ski-wob .mimi { animation: shake .5s 2; }
.ski-poof { position: absolute; border-radius: 50%; box-shadow: 0 0 0 2px rgba(120,160,200,.35); z-index: 4; pointer-events: none; animation: ski-poof .65s ease-out both; }
@keyframes ski-poof { from { transform: translate(-50%,-50%); } to { transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.3); opacity: 0; } }
.ski-top { position: absolute; left: 0; right: 0; top: 0; z-index: 6; display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: calc(var(--safe-t) + 14px) 22px 0; pointer-events: none; }
.ski-top .back { pointer-events: auto; }
.ski-dots { display: flex; gap: 8px; background: rgba(255,255,255,.9); border: 3px solid #CFE0F0; border-radius: 999px; padding: 9px 14px; }
.ski-dots i { width: 18px; height: 18px; border-radius: 50%; background: #E2ECF6; }
.ski-dots i.ok { background: var(--ok); } .ski-dots i.no { background: var(--no); }
.ski-cnt { display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,.9); border: 3px solid #CFE0F0; border-radius: 999px; padding: 5px 16px 5px 10px; font-weight: 700; font-size: 22px; min-width: 84px; }
.ski-cnt svg { width: 30px; height: 30px; }
.ski-big { position: absolute; left: 50%; top: 56%; transform: translate(-50%, -50%); z-index: 5; pointer-events: none; background: #fff; border: 6px solid var(--ok); border-radius: 34px; padding: 18px 34px; }
.ski-big[hidden] { display: none; }
.ski-big.num { background: none; border: 0; font-size: 22vmin; font-weight: 800; color: #2768BC; -webkit-text-stroke: 3vmin #fff; paint-order: stroke fill; }
.ski-big.pop { animation: ski-pop .35s cubic-bezier(.3,1.6,.5,1); }
@keyframes ski-pop { from { transform: translate(-50%,-50%) scale(.3); opacity: 0; } }
.ski-pod { position: relative; }
.ski-medal { position: absolute; right: -74px; bottom: 0; width: 96px; height: 116px; }
.ski-fl { display: inline-flex; align-items: center; gap: 5px; margin-left: 18px; vertical-align: middle; }
.ski-fl svg { width: 28px; height: 28px; }
.ski-end .rowbtns .btn { padding: 0 20px; white-space: nowrap; }
.ski-pr { font-size: 15px; font-weight: 700; color: #7A5600; background: var(--sun-soft); border-radius: 99px; padding: 3px 10px; }`;
    document.head.append(st);
  }

  Object.assign(window, { skiRun });
})();
