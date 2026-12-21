/* Mathe 2 ─ Zahlen bis 20 (Blitzblick · Nachbarzahlen · Vergleichen) · Rechnen bis 10 (Zahlenhaus · Plus/Minus) · Formen (Muster · Geobrett)
   index.html의 전역(act, ask, rec, pickW, say …)을 씀. index.html 다음에 읽힘. */
(() => {
  /* ───────── 순수 도우미 (node 테스트에서도 씀) ───────── */
  // Geobrett: 핀(정수 좌표)으로 만든 다각형이 무슨 모양인지
  function geoSimplify(pts) {
    let p = pts.map(q => [q[0], q[1]]);
    // 같은 핀 연속 제거 (처음=끝 포함)
    p = p.filter((q, i) => { const r = p[(i + p.length - 1) % p.length]; return p.length < 2 || q[0] !== r[0] || q[1] !== r[1]; });
    // 한 직선 위의 가운데 핀 제거 (변 가운데 핀을 눌러도 됨)
    let changed = true;
    while (changed && p.length >= 3) {
      changed = false;
      for (let i = 0; i < p.length; i++) {
        const a = p[(i + p.length - 1) % p.length], b = p[i], c = p[(i + 1) % p.length];
        if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) === 0) { p.splice(i, 1); changed = true; break; }
      }
    }
    return p;
  }
  function geoArea2(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s); }
  function geoClassify(pts) {
    const p = geoSimplify(pts);
    if (p.length < 3 || geoArea2(p) === 0) return null;
    if (p.length === 3) return 'dreieck';
    if (p.length === 4) {
      const e = p.map((a, i) => { const b = p[(i + 1) % 4]; return [b[0] - a[0], b[1] - a[1]]; });
      const right = e.every((v, i) => { const w = e[(i + 1) % 4]; return v[0] * w[0] + v[1] * w[1] === 0; });
      if (!right) return 'viereck';
      const l0 = e[0][0] ** 2 + e[0][1] ** 2, l1 = e[1][0] ** 2 + e[1][1] ** 2;
      return l0 === l1 ? 'quadrat' : 'rechteck';
    }
    return 'vieleck';
  }
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const inB = p => p.every(([x, y]) => x >= 0 && x <= 4 && y >= 0 && y <= 4);
  // 보여 줄 모양 만들기 (5×5 판)
  function geoShape(t) {
    for (let k = 0; k < 200; k++) {
      let p;
      if (t === 'quadrat') {
        if (Math.random() < .25) { const a = ri(1, 2), b = ri(1, 2), o = [ri(0, 4), ri(0, 4)]; p = [o, [o[0] + a, o[1] + b], [o[0] + a - b, o[1] + b + a], [o[0] - b, o[1] + a]]; }
        else { const s = ri(1, 3), x = ri(0, 4 - s), y = ri(0, 4 - s); p = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]]; }
      } else if (t === 'rechteck') {
        const w = ri(1, 4), h = ri(1, 4); if (w === h) continue;
        const x = ri(0, 4 - w), y = ri(0, 4 - h); p = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
      } else {
        p = [[ri(0, 4), ri(0, 4)], [ri(0, 4), ri(0, 4)], [ri(0, 4), ri(0, 4)]];
        if (geoArea2(p) < 3) continue;
      }
      if (inB(p) && geoClassify(p) === t) return p;
    }
    return t === 'dreieck' ? [[0, 4], [4, 4], [2, 0]] : t === 'quadrat' ? [[1, 1], [3, 1], [3, 3], [1, 3]] : [[0, 1], [4, 1], [4, 3], [0, 3]];
  }
  // 무늬: 단위(unit)를 되풀이
  const MUSTER = { AB: [0, 1], AAB: [0, 0, 1], ABB: [0, 1, 1], ABC: [0, 1, 2], AABB: [0, 0, 1, 1] };
  function musterGen(type, shown) {
    const unit = MUSTER[type], L = unit.length;
    shown = shown || ri(Math.max(5, 2 * L), Math.min(9, 3 * L));
    const seq = Array.from({ length: shown }, (_, i) => unit[i % L]);
    return { unit, seq, ans: unit[shown % L], k: Math.max(...unit) + 1 };
  }
  // 수 보기: 정답 + 함정 순서대로, 범위 안, 겹치지 않게
  function numOpts(ans, cands, k = 4, lo = 0, hi = 20) {
    const o = [ans];
    for (const x of cands) if (o.length < k && x >= lo && x <= hi && !o.includes(x)) o.push(x);
    for (let d = 1; o.length < k && d < 30; d++) for (const x of [ans + d, ans - d]) if (o.length < k && x >= lo && x <= hi && !o.includes(x)) o.push(x);
    return o.sort((a, b) => a - b);
  }
  const PURE = { geoSimplify, geoClassify, geoShape, musterGen, numOpts, MUSTER };
  if (typeof module !== 'undefined' && module.exports) { module.exports = PURE; return; }
  window.MATHE2 = PURE;

  /* ───────── 그림 ───────── */
  const K = '#3B2A14', RED = '#FF6B57', BLUE = '#4C93EE';
  // 열 칸(2×5). cells: {c:색} 채움 · {x:1} 지움(빼기) · {d:1} 빈 점선 · null 빈칸. 10개 넘으면 두 판
  function zfSVG(cells, h = 120) {
    const F = cells.length > 10 ? 2 : 1, cs = 40, pad = 7, fw = 5 * cs + pad * 2, fh = 2 * cs + pad * 2, gap = 18;
    const W = F * fw + (F - 1) * gap, out = [];
    for (let f = 0; f < F; f++) {
      const ox = f * (fw + gap);
      out.push(`<rect x="${ox + 1.5}" y="1.5" width="${fw - 3}" height="${fh - 3}" rx="8" fill="#fff" stroke="${K}" stroke-width="3"/>`);
      for (let i = 1; i < 5; i++) out.push(`<line x1="${ox + pad + i * cs}" y1="${pad}" x2="${ox + pad + i * cs}" y2="${fh - pad}" stroke="#D9CBB4" stroke-width="${i === 5 ? 3 : 1.6}"/>`);
      out.push(`<line x1="${ox + pad}" y1="${pad + cs}" x2="${ox + fw - pad}" y2="${pad + cs}" stroke="#D9CBB4" stroke-width="1.6"/>`);
      for (let j = 0; j < 10; j++) {
        const c = cells[f * 10 + j]; if (!c) continue;
        const x = ox + pad + (j % 5) * cs + cs / 2, y = pad + Math.floor(j / 5) * cs + cs / 2, r = cs * .36;
        if (c.c) out.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${c.c}" stroke="${K}" stroke-width="2.4"/>`);
        else if (c.x) out.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="#FBE3DC" stroke="${K}" stroke-width="2.2" opacity=".75"/><path d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}" stroke="#C4553C" stroke-width="3.4" stroke-linecap="round"/>`);
        else if (c.d) out.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${K}" stroke-width="2.2" stroke-dasharray="4 4" opacity=".7"/>`);
      }
    }
    return `<svg class="m2-zf" viewBox="0 0 ${W} ${fh}" style="height:${h}px">${out.join('')}</svg>`;
  }
  // 수 보기용: 위 줄 빨강 5, 아래 줄 파랑 5 (다섯 묶음이 잘 보이게)
  const zfCount = n => Array.from({ length: n > 10 ? 20 : 10 }, (_, i) => i < n ? { c: i % 10 < 5 ? RED : BLUE } : null);
  const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[26, 26], [50, 50], [74, 74]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]], 6: [[30, 24], [70, 24], [30, 50], [70, 50], [30, 76], [70, 76]] };
  const dieSVG = (n, h = 150) => `<svg class="m2-die" viewBox="-4 -4 108 108" style="height:${h}px"><rect x="0" y="0" width="100" height="100" rx="20" fill="#fff" stroke="${K}" stroke-width="4"/>${PIPS[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9.5" fill="${K}"/>`).join('')}</svg>`;
  // 흩어진 점 (겹치지 않게)
  function scatterSVG(n, h = 150, col = RED) {
    const pts = [];
    for (let k = 0; pts.length < n && k < 2000; k++) { const p = [16 + Math.random() * 168, 16 + Math.random() * 108]; if (pts.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 34)) pts.push(p); }
    return `<svg class="m2-sc" viewBox="0 0 200 140" style="height:${h}px">${pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="${col}" stroke="${K}" stroke-width="2.6"/>`).join('')}</svg>`;
  }
  // 치즈 조각 더미 (한 줄에 5개)
  const wedge = (x, y) => `<g transform="translate(${x} ${y})"><path d="M2 30L36 10L36 30Z" fill="#FFC531" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><path d="M36 10L42 14L42 34L36 30Z M2 30L36 30L42 34L8 34Z" fill="#E3A20B" stroke="${K}" stroke-width="2.4" stroke-linejoin="round"/><circle cx="26" cy="23" r="3" fill="#E3A20B"/><circle cx="16" cy="27" r="2" fill="#E3A20B"/></g>`;
  function cheeseSVG(n, h) {
    const rows = Math.ceil(n / 5), W = 5 * 46 + 6, H = rows * 42 + 4;
    return `<svg class="m2-ch" viewBox="0 0 ${W} ${H}" style="height:${h || rows * 46}px">${Array.from({ length: n }, (_, i) => wedge(4 + (i % 5) * 46, 2 + Math.floor(i / 5) * 42)).join('')}</svg>`;
  }
  const COVER = `<div class="m2-cover"><svg viewBox="0 0 200 120"><path d="M46 104C22 104 12 88 16 74C6 64 14 44 32 46C32 26 56 18 70 30C78 12 110 10 120 30C134 18 162 24 162 46C182 44 192 66 182 80C190 96 176 106 160 104Z" fill="#fff" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><text x="100" y="86" text-anchor="middle" font-size="58" font-weight="700" fill="${K}" font-family="Fredoka, sans-serif">?</text></svg></div>`;
  const nopt = x => ({ html: `<span class="num">${x}</span>`, ok: false, v: x });
  const numOptsHTML = (ans, cands, lo, hi, k = 4) => numOpts(ans, cands, k, lo, hi).map(x => ({ ...nopt(x), ok: x === ans }));

  /* ───────── CSS ───────── */
  if (!document.getElementById('m2-css')) {
    const st = document.createElement('style'); st.id = 'm2-css';
    st.textContent = `
.mi-row { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; padding: 14px 18px; background: var(--paper); border: 3px solid var(--line); border-radius: 24px; box-shadow: 0 6px 0 var(--shade); }
.mi-it { position: relative; width: 92px; height: 92px; border-radius: 18px; background: #fff; border: 3px solid var(--line); font-size: 56px; line-height: 1; display: grid; place-items: center; padding: 0; }
button.mi-it { cursor: pointer; touch-action: manipulation; }
.mi-it.off span { opacity: .4; }
.mi-it.off::after { content: ''; position: absolute; left: 6px; right: 6px; top: calc(50% - 4px); height: 8px; border-radius: 4px; background: #E0483A; transform: rotate(-38deg); }
.mi-eq { font-family: Fredoka, sans-serif; font-size: 50px; font-weight: 600; }
.m2-col { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.m2-flash { position: relative; padding: 18px 26px; background: var(--paper); border: 3px solid var(--line); border-radius: 26px; box-shadow: 0 6px 0 var(--shade); min-width: 240px; min-height: 170px; display: grid; place-items: center; }
.m2-flash svg { max-width: min(78vw, 560px); }
.m2-cover { position: absolute; top: -3px; right: -3px; bottom: -3px; left: -3px; border-radius: 26px; background: var(--c-soft); border: 3px solid var(--c); display: grid; place-items: center; transform: scale(.6); opacity: 0; pointer-events: none; transition: transform .35s cubic-bezier(.2,1.5,.4,1), opacity .2s; }
.m2-cover svg { width: 160px; height: auto; }
.m2-flash.covered .m2-cover { transform: none; opacity: 1; }
.m2-peek { min-width: 220px; }
.m2-peek[hidden] { display: none; }
.stage.m2-wait .opts { opacity: .3; pointer-events: none; }
.m2-houses { display: flex; gap: 18px; align-items: flex-end; }
.m2-house { width: min(170px, 22vw); }
.m2-house svg { width: 100%; height: auto; display: block; }
.m2-vg { display: flex; align-items: center; gap: 26px; }
.m2-side { min-width: 200px; min-height: 160px; padding: 14px 20px; background: var(--paper); border: 3px solid var(--line); border-radius: 26px; box-shadow: 0 6px 0 var(--shade); display: grid; place-items: center; }
.m2-side .m2-big { font-size: 110px; font-weight: 600; line-height: 1; color: var(--ink); }
.m2-slot { width: 110px; height: 110px; border-radius: 24px; border: 4px dashed var(--c); display: grid; place-items: center; font-size: 84px; font-weight: 700; color: var(--c-d); background: var(--c-soft); line-height: 1; }
.m2-slot.full { border-style: solid; animation: pop .45s cubic-bezier(.2,1.6,.4,1) both; }
.opt .num.m2-sym { font-size: 92px; }
.opt .m2-w { font-size: 20px; font-weight: 600; color: var(--mute); }
.m2-eq { font-size: 78px; font-weight: 600; line-height: 1; display: flex; align-items: center; gap: 18px; color: var(--ink); }
.m2-eq .m2-box { min-width: 96px; height: 96px; border-radius: 22px; border: 4px dashed var(--c); background: var(--c-soft); color: var(--c-d); display: inline-grid; place-items: center; padding: 0 10px; }
.m2-eq .m2-box.full { border-style: solid; animation: pop .45s cubic-bezier(.2,1.6,.4,1) both; }
.m2-eq.sm { font-size: 44px; color: var(--mute); gap: 10px; animation: pop .45s cubic-bezier(.2,1.6,.4,1) both; }
.m2-zh-wrap { display: flex; align-items: center; justify-content: center; gap: 36px; width: 100%; }
.m2-zh { width: min(330px, 70vw); display: flex; flex-direction: column; align-items: stretch; }
.m2-zh .m2-roof svg { width: 100%; height: auto; display: block; margin-bottom: -3px; }
.m2-fl { display: grid; grid-template-columns: 1fr 1fr; border: 3px solid ${K}; border-top: none; background: #fff; }
.m2-fl:first-of-type { border-top: 3px solid ${K}; }
.m2-cell { height: min(76px, 9vh); font-size: 50px; font-weight: 600; display: grid; place-items: center; color: var(--ink); background: transparent; border: none; }
.m2-cell + .m2-cell { border-left: 3px solid ${K}; }
.m2-cell.gap { color: var(--c-d); background: var(--c-soft); }
.m2-cell.gap::before { content: '?'; opacity: .5; }
.m2-cell.gap.sel { box-shadow: inset 0 0 0 5px var(--sun); background: var(--sun-soft); }
.m2-cell.gap.sel::before { opacity: 1; }
.m2-cell.gap.done::before { content: none; }
.m2-cell.done { background: var(--ok-soft); color: var(--ok-d); animation: pop .4s cubic-bezier(.2,1.6,.4,1) both; }
.m2-cell.bad { animation: shake .4s; background: var(--no-soft); }
.m2-pad { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; width: min(420px, 90vw); }
.m2-pad .opt { min-height: 84px; }
.m2-pad .opt .num { font-size: 50px; }
.stage.think .m2-pad { opacity: .45; pointer-events: none; }
.m2-row { display: flex; align-items: center; gap: min(10px, 1.2vw); padding: 14px 18px; background: var(--paper); border: 3px solid var(--line); border-radius: 26px; box-shadow: 0 6px 0 var(--shade); max-width: 96%; }
.m2-row .m2-it { width: min(82px, 8vw); }
.m2-row .m2-it svg { width: 100%; height: auto; display: block; }
.m2-row .m2-q { width: min(82px, 8vw); aspect-ratio: 1; border-radius: 18px; border: 4px dashed var(--c); background: var(--c-soft); display: grid; place-items: center; font-size: 46px; font-weight: 700; color: var(--c-d); }
.m2-row .m2-q.full { border-style: solid; background: #fff; animation: pop .45s cubic-bezier(.2,1.6,.4,1) both; }
.m2-row .m2-q svg { width: 100%; height: auto; }
.m2-geo { display: flex; align-items: center; justify-content: center; gap: 30px; width: 100%; flex: 1; min-height: 0; }
.m2-board { height: min(560px, 62vh); aspect-ratio: 1; max-width: 88vw; }
.m2-board svg { width: 100%; height: 100%; display: block; touch-action: manipulation; }
.m2-board .m2-hit { fill: transparent; cursor: pointer; }
.m2-board .m2-pin.on { fill: ${RED}; }
.m2-board .m2-first { fill: none; stroke: ${RED}; stroke-width: 1.2; animation: m2pulse 1s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
@keyframes m2pulse { 50% { transform: scale(1.35); opacity: .5; } }
.m2-board.bad .m2-band { stroke: #C4553C; animation: shake .4s; }
.m2-board.good .m2-band { fill: rgba(52,184,102,.25); stroke: var(--ok-d); }
.m2-gside { display: flex; flex-direction: column; gap: 14px; width: 230px; }
.m2-gside .m2-goal { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 14px; background: var(--c-soft); border-radius: 22px; font-size: 26px; font-weight: 700; color: var(--c-d); }
.m2-gside .m2-goal svg { width: 90px; height: 90px; }
.m2-small-board { width: min(300px, 40vh); aspect-ratio: 1; }
.m2-small-board svg { width: 100%; height: 100%; display: block; }
@media (orientation: portrait) {
  .m2-geo { flex-direction: column; gap: 18px; }
  .m2-board { height: auto; width: min(600px, 86vw); }
  .m2-gside { flex-direction: row; width: auto; flex-wrap: wrap; justify-content: center; }
  .m2-gside .m2-goal { flex-direction: row; gap: 12px; }
  .m2-gside .m2-goal svg { width: 56px; height: 56px; }
  .m2-zh-wrap { flex-direction: column; gap: 22px; }
  .m2-vg { gap: 16px; }
  .m2-side { min-width: 170px; }
}
.opts.c6 { grid-template-columns: repeat(6, 1fr); width: min(820px, 100%); gap: 12px; }
.opts.c6 .opt { min-height: 84px; }
.opts.c6 .opt .num { font-size: 52px; }
.opt.m2-also { box-shadow: inset 0 0 0 4px var(--ok-d); }
.m2-blank { display: inline-block; width: 110px; border-bottom: 5px solid var(--ink); height: 70px; }
.m2-kr { display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; }
.m2-kr .m2-k { flex: 0 0 auto; width: 104px; height: 104px; min-height: 0; padding: 0; border-radius: 50%; }
.m2-fertig { min-width: 240px; font-size: 26px; }
.m2-kr .m2-k .num { font-size: 52px; }
.m2-kr .m2-k.on { box-shadow: inset 0 0 0 6px var(--c); background: var(--c-soft); }
.m2-kr .m2-k.m2-x { opacity: .35; text-decoration: line-through; }
.stage.think .m2-kr, .stage.think .m2-fertig { pointer-events: none; }
@media (max-height: 760px) { .m2-side .m2-big { font-size: 90px; } .m2-eq { font-size: 64px; } .m2-cell { height: 62px; font-size: 42px; } }
`;
    document.head.append(st);
  }

  /* ───────── 아이콘 ───────── */
  const A = ACC;
  Object.assign(ICONS, {
    minus: `<svg viewBox="0 0 40 40" fill="none" stroke-linecap="round"><circle cx="8" cy="20" r="4.5" fill="#26231F"/><circle cx="20" cy="20" r="4.5" fill="#26231F"/><circle cx="32" cy="20" r="4.5" stroke="#26231F" stroke-width="2"/><path d="M26 27l12-14" stroke="${A}" stroke-width="3"/></svg>`,
    mengen: `<svg viewBox="0 0 40 40" fill="none" stroke-linejoin="round"><rect x="4" y="11" width="32" height="18" rx="2.5" stroke="#26231F" stroke-width="2.3"/><path d="M4 20h32" stroke="#26231F" stroke-width="1.4"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${7.6 + i * 6.2}" cy="15.5" r="2.2" fill="#26231F"/>`).join('')}${[0, 1].map(i => `<circle cx="${7.6 + i * 6.2}" cy="24.5" r="2.2" fill="${A}"/>`).join('')}<path d="M27 3l-3 5h4l-3 5" stroke="${A}" stroke-width="2" stroke-linecap="round"/></svg>`,
    nachbar: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M2 34V22l5-5 5 5v12z M14 34V20l6-6 6 6v14z M28 34V22l5-5 5 5v12z" stroke="#26231F"/><path d="M18 27h4" stroke="${A}" stroke-width="2.6"/><path d="M5.5 26h3M31.5 26h3" stroke="#26231F" stroke-dasharray="1 2"/></svg>`,
    vergleich: `<svg viewBox="0 0 40 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="20" r="3" fill="#26231F"/><path d="M24 11l-10 9 10 9" stroke="${A}" stroke-width="3"/><circle cx="31" cy="13" r="3" fill="#26231F"/><circle cx="31" cy="27" r="3" fill="#26231F"/><circle cx="36" cy="20" r="3" fill="#26231F"/></svg>`,
    zahlenhaus: `<svg viewBox="0 0 40 40" fill="none" stroke="#26231F" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"><path d="M6 15L20 4l14 11z"/><path d="M8 15v21h24V15M8 22h24M8 29h24M20 15v21"/><path d="M18 9.5h4" stroke="${A}" stroke-width="2.6"/></svg>`,
    passend: `<svg viewBox="0 0 40 40" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="16" height="18" rx="3" stroke="${A}" stroke-width="2.4" stroke-dasharray="3 2.6"/><path d="M29 13l-6 7 6 7" stroke="#26231F" stroke-width="2.8"/><path d="M33 14h4v12" stroke="#26231F" stroke-width="2.4"/></svg>`,
    plusminus: `<svg viewBox="0 0 40 40" fill="none" stroke-linecap="round" stroke-width="3"><path d="M12 6v16M4 14h16" stroke="#26231F"/><path d="M22 28h14" stroke="${A}"/><circle cx="9" cy="32" r="2.4" fill="#26231F" stroke="none"/><circle cx="16" cy="32" r="2.4" fill="#26231F" stroke="none"/></svg>`,
    muster: `<svg viewBox="0 0 40 40" fill="none" stroke-width="2.2" stroke-linejoin="round"><circle cx="7" cy="20" r="4.5" stroke="#26231F"/><rect x="13" y="15.5" width="9" height="9" stroke="${A}"/><circle cx="28" cy="20" r="4.5" stroke="#26231F"/><rect x="33" y="15.5" width="6" height="9" stroke="#26231F" stroke-dasharray="2 2"/></svg>`,
    geobrett: `<svg viewBox="0 0 40 40" fill="none">${[0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].map(j => `<circle cx="${7 + i * 8.7}" cy="${7 + j * 8.7}" r="1.8" fill="#26231F"/>`)).join('')}<path d="M7 33L24.4 7 33.1 33Z" stroke="${A}" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  });

  /* ───────── 부모 화면 이름 ───────── */
  Object.assign(ITEM_KO_X, {
    meng: v => `수 순간 보기 ${v}`,
    nb: v => v === 'vor' ? '앞의 수 (바로 앞)' : '뒤의 수 (바로 뒤)',
    vg: v => v === 'zahl' ? '수 크기 비교 (<, >, =)' : '양 비교 (<, >, =)',
    zh: v => `수의 집 ${v}`,
    pz: v => ({ 'L<': '□ < 수 (더 작은 수 찾기)', 'R<': '수 < □ (더 큰 수 찾기)', 'L>': '□ > 수 (더 큰 수 찾기)', 'R>': '수 > □ (더 작은 수 찾기)', kreis: '맞는 수 모두 동그라미' }[v] || v),
    mi: v => ({ streich: '빼기: 지우고 남은 것 세기', bild: '빼기: 그림에 맞는 식' }[v] || v),
    pm: v => ({ plus: '덧셈 (10까지)', minus: '뺄셈 (10까지)', luecke: '빈칸 덧셈 (3+_=7)' }[v] || v),
    must: v => `무늬 이어 가기 ${v}`,
    geo: v => `점판 ${SHAPES[v] ? SHAPES[v].de : v}`,
  });

  /* ───────── Zahlen ─ Blitzblick ───────── */
  // 작은 수가 더 자주 (10까지는 두 번씩)
  const MENG_POOL = [...Array.from({ length: 10 }, (_, i) => i + 1), ...Array.from({ length: 10 }, (_, i) => i + 1), ...Array.from({ length: 10 }, (_, i) => i + 11)];
  act('mengen', 'zahlen', 'Blitzblick', '수 순간 보기 (열 칸·주사위)', 6, async (st, ctx) => {
    const n = pickW(MENG_POOL, x => 'meng:' + x, ctx);
    let picHTML;
    if (n <= 6) { const r = rnd(n <= 5 ? ['die', 'zf', 'sc'] : ['die', 'zf']); picHTML = r === 'die' ? dieSVG(n) : r === 'sc' ? scatterSVG(n) : zfSVG(zfCount(n), 130); }
    else picHTML = zfSVG(zfCount(n), n > 10 ? 110 : 130);
    const showMs = n > 10 ? 2300 : 1800;
    let covered = false, peeked = false;
    const opts = numOptsHTML(n, shuffle([n + 1, n - 1, n > 5 ? n - 5 : n + 5, n + 2, n - 2]), 1, 20);
    const p = ask(st, ctx, {
      top: `<div class="m2-col"><div class="m2-flash">${picHTML}${COVER}</div><button class="btn m2-peek" hidden>${I.play} Noch einmal sehen</button></div>`,
      opts, cols: 4,
      speak: () => say(covered ? 'Wie viele Punkte waren es?' : 'Schau genau hin!'),
      onRight: () => { flash.classList.remove('covered'); peek.hidden = true; say(`${n}!`); }, wait: 1900,
    });
    const flash = st.querySelector('.m2-flash'), peek = st.querySelector('.m2-peek');
    st.classList.add('m2-wait');
    const cover = () => { flash.classList.add('covered'); st.classList.remove('m2-wait'); peek.hidden = false; if (!covered) { covered = true; say('Wie viele Punkte waren es?'); } };
    later(ctx.tok, cover, showMs);
    peek.onclick = () => { if (!flash.classList.contains('covered')) return; peeked = true; SFX.tap(); flash.classList.remove('covered'); st.classList.add('m2-wait'); later(ctx.tok, cover, 1500); };
    const first = (await p) && !peeked;
    st.classList.remove('m2-wait');
    rec('zahlen', 'meng:' + n, first); return first;
  });

  /* ───────── Zahlen ─ Nachbarzahlen ───────── */
  const houseSVG = (txt, kind) => {
    const body = kind === 'ask' ? 'var(--c-soft)' : kind === 'empty' ? '#FBF6EE' : '#fff';
    const dash = kind === 'empty' ? 'stroke-dasharray="7 6"' : '';
    const col = kind === 'ask' ? 'var(--c-d)' : '#2E2418';
    return `<svg viewBox="0 0 120 140"><path d="M8 58L60 8l52 50z" fill="${kind === 'mid' ? '#FFC531' : '#fff'}" stroke="${K}" stroke-width="4" stroke-linejoin="round" ${dash}/><rect x="16" y="58" width="88" height="76" rx="4" fill="${body}" stroke="${K}" stroke-width="4" ${dash}/><text class="t" x="60" y="117" text-anchor="middle" font-size="54" font-weight="600" fill="${col}" font-family="Fredoka, sans-serif">${txt}</text></svg>`;
  };
  act('nachbar', 'zahlen', 'Nachbarzahlen', '바로 앞의 수·뒤의 수 (20까지)', 6, async (st, ctx) => {
    const kind = pickW(['vor', 'nach'], k => 'nb:' + k, ctx);
    const n = kind === 'vor' ? ri(2, 20) : ri(1, 19), ans = kind === 'vor' ? n - 1 : n + 1, trap = kind === 'vor' ? n + 1 : n - 1;
    const L = kind === 'vor' ? ['?', 'ask'] : ['', 'empty'], R = kind === 'nach' ? ['?', 'ask'] : ['', 'empty'];
    const opts = numOptsHTML(ans, [trap, kind === 'vor' ? ans - 1 : ans + 1], 0, 20, 3);
    const first = await ask(st, ctx, {
      top: `<div class="m2-houses"><div class="m2-house">${houseSVG(...L)}</div><div class="m2-house">${houseSVG(n, 'mid')}</div><div class="m2-house">${houseSVG(...R)}</div></div>`,
      opts, cols: 3,
      speak: () => say(kind === 'vor' ? `Welche Zahl kommt vor ${n}?` : `Welche Zahl kommt nach ${n}?`),
      onRight: () => { const t = st.querySelectorAll('.m2-house')[kind === 'vor' ? 0 : 2].querySelector('.t'); t.textContent = ans; say(kind === 'vor' ? `Vor ${n} kommt ${ans}.` : `Nach ${n} kommt ${ans}.`); },
      onWrong: x => x.v === trap ? say(kind === 'vor' ? `Nach ${n} kommt ${trap}.` : `Vor ${n} kommt ${trap}.`, 250, kind === 'vor' ? `Welche Zahl kommt vor ${n}?` : `Welche Zahl kommt nach ${n}?`)
        : say(kind === 'vor' ? `Welche Zahl kommt direkt vor ${n}?` : `Welche Zahl kommt direkt nach ${n}?`),
      wait: 1900,
    });
    rec('zahlen', 'nb:' + kind, first); return first;
  });

  /* ───────── Zahlen ─ Vergleichen < > = ───────── */
  const REL = [['<', 'kleiner als', 'kleiner'], ['=', 'gleich', 'gleich'], ['>', 'größer als', 'größer']];
  act('vergleich', 'zahlen', 'Größer, kleiner, gleich', '< > = 비교하기', 6, async (st, ctx) => {
    const mode = pickW(['zahl', 'menge'], k => 'vg:' + k, ctx);
    const hi = mode === 'zahl' ? 20 : 10;
    let a = ri(1, hi), b;
    if (Math.random() < .2) b = a;
    else { do { b = Math.random() < .5 ? a + rnd([-2, -1, 1, 2]) : ri(1, hi); } while (b === a || b < 1 || b > hi); }
    const rel = a < b ? '<' : a > b ? '>' : '=';
    const side = v => mode === 'zahl' ? `<span class="m2-big">${v}</span>` : cheeseSVG(v, Math.ceil(v / 5) * 46);
    const opts = REL.map(([s, , w]) => ({ html: `<span class="num m2-sym">${esc(s)}</span><span class="m2-w">${w}</span>`, ok: s === rel, s }));
    const wordOf = s => REL.find(r => r[0] === s)[1];
    const first = await ask(st, ctx, {
      top: `<div class="m2-col"><div class="m2-vg"><div class="m2-side">${side(a)}</div><div class="m2-slot">?</div><div class="m2-side">${side(b)}</div></div></div>`,
      opts, cols: 3,
      speak: () => say(mode === 'zahl' ? 'Vergleiche die Zahlen. Welches Zeichen passt?' : 'Wo liegt mehr Käse? Welches Zeichen passt?'),
      onRight: x => { const sl = st.querySelector('.m2-slot'); sl.textContent = x.s; sl.classList.add('full'); say(rel === '=' ? `${a} ist gleich ${b}.` : `${a} ist ${wordOf(rel)} ${b}.`); },
      onWrong: () => say(mode === 'zahl' ? (a === b ? 'Die beiden Zahlen sind gleich. Welches Zeichen passt?' : 'Die offene Seite zeigt immer zur größeren Zahl.') : a === b ? 'Zähl den Käse auf beiden Seiten. Ist es gleich viel?' : 'Zähl den Käse auf beiden Seiten. Die offene Seite zeigt dorthin, wo mehr ist.'),
      wait: 2300,
    });
    rec('zahlen', 'vg:' + mode, first); return first;
  });

  /* ───────── Rechnen ─ Zahlenhaus ───────── */
  act('zahlenhaus', 'rechnen', 'Zahlenhaus', '수의 집 (가르기)', 3, (st, ctx) => new Promise(res => {
    const tok = ctx.tok;
    const R = pickW([3, 4, 5, 6, 7, 8, 9, 10], x => 'zh:' + x, ctx);
    const nf = Math.min(4, R + 1);
    // 0으로 가르기(R+0, 0+R)를 자주 넣음 — 학교 시험지에서 4 = 4 + 0에 1을 씀 (2026-12-04)
    const inner = shuffle(Array.from({ length: R + 1 }, (_, i) => i).filter(i => R >= 5 ? i > 0 && i < R : true));
    const zero = R >= 5 && Math.random() < .65 ? [rnd([0, R])] : [];
    const as = [...zero, ...inner].slice(0, nf).sort((x, y) => x - y);
    // 0이 있는 층은 대부분 0 칸을 비워 둠 (R | ? → 0)
    const floors = as.map(a => {
      const v = [a, R - a], z = v.indexOf(0);
      return { v, gap: z >= 0 && Math.random() < .75 ? z : Math.random() < .5 ? 0 : 1 };
    });
    st.innerHTML = `<div class="m2-zh-wrap"><div class="m2-zh"><div class="m2-roof"><svg viewBox="0 0 200 84"><path d="M4 82L100 4l96 78z" fill="#FFC531" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><text x="100" y="72" text-anchor="middle" font-size="44" font-weight="700" fill="${K}" font-family="Fredoka, sans-serif">${R}</text></svg></div>
      ${floors.map((f, i) => `<div class="m2-fl">${[0, 1].map(s => s === f.gap ? `<button class="m2-cell gap" data-f="${i}"></button>` : `<div class="m2-cell">${f.v[s]}</div>`).join('')}</div>`).join('')}</div>
      <div class="m2-col"><div class="hint">Was fehlt?</div><div class="m2-pad">${Array.from({ length: R + 1 }, (_, i) => `<button class="opt" data-v="${i}"><span class="num">${i}</span></button>`).join('')}</div></div></div>`;
    const cells = [...st.querySelectorAll('.m2-cell.gap')];
    let cur = 0, first = true, lock = false;
    const q = i => { const f = floors[i]; return f.gap === 0 ? `Welche Zahl und ${f.v[1]} sind zusammen ${R}?` : `${f.v[0]} und welche Zahl sind zusammen ${R}?`; };
    const select = i => { cur = i; cells.forEach((c, j) => c.classList.toggle('sel', j === i)); };
    const speak = () => cur === 0 && !cells[0].classList.contains('done') ? say(`Das ist das Zahlenhaus mit der ${R} auf dem Dach.`, 250, q(cur)) : say(q(cur));
    ctx.spk(speak);
    cells.forEach((c, i) => c.onclick = () => { if (lock || c.classList.contains('done')) return; SFX.tap(); select(i); say(q(i)); });
    select(0); speak();
    st.querySelectorAll('.m2-pad .opt').forEach(b => b.onclick = () => {
      if (lock) return;
      const v = +b.dataset.v, f = floors[cur], c = cells[cur];
      if (v === f.v[f.gap]) {
        c.textContent = v; c.classList.add('done'); c.classList.remove('sel'); SFX.ok();
        const nx = cells.findIndex(x => !x.classList.contains('done'));
        if (nx < 0) { lock = true; say(praise(), 200, 'Das Zahlenhaus ist fertig.'); rec('rechnen', 'zh:' + R, first); later(tok, () => res(first), 2400); return; }
        say(`${f.v[0]} und ${f.v[1]} sind zusammen ${R}.`);
        later(tok, () => { select(nx); }, 400);
      } else {
        first = false; lock = true; SFX.no(); b.classList.add('wrong'); c.classList.remove('bad'); void c.offsetWidth; c.classList.add('bad'); st.classList.add('think');
        const [x, y] = f.gap === 0 ? [v, f.v[1]] : [f.v[0], v];
        say(`${x} und ${y} sind zusammen ${x + y}.`, 250, x + y > R ? 'Das ist zu viel.' : 'Das ist zu wenig.');
        later(tok, () => { b.classList.remove('wrong'); c.classList.remove('bad'); st.classList.remove('think'); lock = false; }, 2400);
      }
    });
  }));

  /* ───────── Zahlen bis 10 ─ Passende Zahlen (□ < 5) ─────────
     학교 시험지(2026-12-04): □ < 5에 6을 씀(빈칸이 왼쪽일 때 거꾸로 읽음), 0~10 밖의 수(20, 0000009)를 씀.
     → 왼쪽부터 소리 내어 읽게 하고, 0~10만 고를 수 있게. */
  const RELW = { '<': 'kleiner als', '>': 'größer als' };
  const PZ = {   // 빈칸 위치(L/R) + 기호
    'L<': { rel: '<', left: true, n: () => ri(1, 10) },
    'R<': { rel: '<', left: false, n: () => ri(0, 9) },
    'L>': { rel: '>', left: true, n: () => ri(0, 9) },
    'R>': { rel: '>', left: false, n: () => ri(1, 10) },
  };
  const holds = (a, rel, b) => rel === '<' ? a < b : a > b;
  const range10 = Array.from({ length: 11 }, (_, i) => i);

  function pzKreise(st, ctx) {
    return new Promise(res => {
      const tok = ctx.tok, rel = rnd(['<', '>']), n = rel === '<' ? ri(2, 7) : ri(3, 8);
      const fit = x => holds(n, rel, x);
      const nums = shuffle([...shuffle(range10.filter(fit)).slice(0, 3), ...shuffle(range10.filter(x => !fit(x))).slice(0, 3)]);
      st.innerHTML = `<div class="m2-col"><div class="m2-eq">${n} ${esc(rel)} <span class="m2-blank"></span></div>
        <div class="hint">Kreise alle Zahlen ein, die passen.</div>
        <div class="m2-kr">${nums.map(x => `<button class="opt m2-k" data-v="${x}"><span class="num">${x}</span></button>`).join('')}</div>
        <button class="btn m2-fertig">Fertig</button></div>`;
      const btns = [...st.querySelectorAll('.m2-k')];
      let first = true, lock = false;
      const bigger = rel === '<';   // n < □ 이면 n보다 큰 수
      const speak = () => say(bigger ? `Welche Zahlen sind größer als ${n}?` : `Welche Zahlen sind kleiner als ${n}?`, 300, 'Tippe alle an. Dann drück auf Fertig.');
      ctx.spk(speak); speak();
      btns.forEach(b => b.onclick = () => { if (lock || b.classList.contains('right')) return; SFX.tap(); b.classList.toggle('on'); });
      st.querySelector('.m2-fertig').onclick = () => {
        if (lock) return;
        const bad = btns.filter(b => b.classList.contains('on') && !fit(+b.dataset.v));
        const miss = btns.filter(b => !b.classList.contains('on') && fit(+b.dataset.v));
        if (!bad.length && !miss.length) {
          lock = true; SFX.ok(); btns.forEach(b => { if (fit(+b.dataset.v)) b.classList.add('right'); else b.classList.add('m2-x'); });
          say(praise(), 200, bigger ? `Alle diese Zahlen sind größer als ${n}.` : `Alle diese Zahlen sind kleiner als ${n}.`);
          rec('zehn', 'pz:kreis', first); later(tok, () => res(first), 2600); return;
        }
        first = false; lock = true; SFX.no(); st.classList.add('think');
        if (bad.length) { const x = +bad[0].dataset.v; bad.forEach(b => b.classList.add('wrong')); say(`${n} ist nicht ${RELW[rel]} ${x}.`, 200, `Die ${x} passt nicht.`); }
        else say('Es passen noch mehr Zahlen. Schau noch mal.');
        later(tok, () => { bad.forEach(b => b.classList.remove('wrong', 'on')); st.classList.remove('think'); lock = false; }, 2000);
      };
    });
  }

  act('passend', 'zehn', 'Passende Zahlen', '맞는 수 찾기 (□ < 5, 0~10)', 6, async (st, ctx) => {
    const mode = pickW(['L<', 'L<', 'R<', 'L>', 'R>', 'kreis'], k => 'pz:' + k, ctx);
    if (mode === 'kreis') return pzKreise(st, ctx);
    const P = PZ[mode], n = P.n(), rel = P.rel;
    const ok = x => P.left ? holds(x, rel, n) : holds(n, rel, x);
    const box = `<span class="m2-box">?</span>`;
    const read = P.left ? `Kästchen ist ${RELW[rel]} ${n}.` : `${n} ist ${RELW[rel]} Kästchen.`;
    const opts = range10.map(x => ({ ...nopt(x), ok: ok(x) }));
    const first = await ask(st, ctx, {
      top: `<div class="m2-col"><div class="m2-eq">${P.left ? `${box} ${esc(rel)} ${n}` : `${n} ${esc(rel)} ${box}`}</div><div class="hint">Zahlen von 0 bis 10 · lies von links nach rechts</div></div>`,
      opts, cols: 6,
      speak: () => say('Lies mit:', 150, read, 300, 'Welche Zahl passt?'),
      onRight: x => {
        const bx = st.querySelector('.m2-box'); bx.textContent = x.v; bx.classList.add('full');
        opts.forEach(o => { if (o.ok && o !== x) o.el.classList.add('m2-also'); });
        const [a, b] = P.left ? [x.v, n] : [n, x.v];
        say(`${a} ist ${RELW[rel]} ${b}.`, 300, 'Es passen auch noch andere Zahlen.');
      },
      onWrong: x => {
        const [a, b] = P.left ? [x.v, n] : [n, x.v];
        say(`${a} ist nicht ${RELW[rel]} ${b}.`, 250, rel === '<' ? 'Die Spitze zeigt zur kleineren Zahl.' : 'Die offene Seite zeigt zur größeren Zahl.');
      },
      wait: 2600,
    });
    rec('zehn', 'pz:' + mode, first); return first;
  });

  /* ───────── Rechnen ─ Plus und Minus bis 10 ───────── */
  act('plusminus', 'rechnen', 'Plus und Minus', '10까지 더하기·빼기', 6, async (st, ctx) => {
    const op = pickW(['plus', 'minus', 'plus', 'minus', 'luecke'], k => 'pm:' + k, ctx);
    let a, b, ans, eq, cells, sp, other;
    if (op === 'plus') {
      a = ri(1, 8); b = ri(1, 10 - a); ans = a + b; other = Math.abs(a - b);
      cells = Array.from({ length: 10 }, (_, i) => i < a ? { c: RED } : i < a + b ? { c: BLUE } : null);
      eq = `${a} + ${b} = <span class="m2-box">?</span>`; sp = `Wie viel ist ${a} plus ${b}?`;
    } else if (op === 'minus') {
      a = ri(3, 10); b = ri(1, a - 1); ans = a - b; other = Math.min(10, a + b);
      cells = Array.from({ length: 10 }, (_, i) => i < a - b ? { c: RED } : i < a ? { x: 1 } : null);
      eq = `${a} − ${b} = <span class="m2-box">?</span>`; sp = `Wie viel ist ${a} minus ${b}?`;
    } else {
      const c = ri(4, 10); a = ri(1, c - 1); b = c; ans = c - a; other = c;
      cells = Array.from({ length: 10 }, (_, i) => i < a ? { c: RED } : i < c ? { d: 1 } : null);
      eq = `${a} + <span class="m2-box">?</span> = ${c}`; sp = `${a} plus wie viel ist ${c}?`;
    }
    const opts = numOptsHTML(ans, shuffle([ans + 1, ans - 1, other]), 0, 10);
    const tausch = op === 'plus' && a !== b && Math.random() < .3;
    const first = await ask(st, ctx, {
      top: `<div class="m2-col"><div class="m2-flash">${zfSVG(cells, 120)}</div><div class="m2-eq">${eq}</div></div>`,
      opts, cols: 4, speak: () => say(sp),
      onRight: () => {
        const bx = st.querySelector('.m2-box'); bx.textContent = ans; bx.classList.add('full');
        if (tausch) { st.querySelector('.m2-col').insertAdjacentHTML('beforeend', `<div class="m2-eq sm">Tauschaufgabe: ${b} + ${a} = ${ans}</div>`); say(praise(), 200, `${a} plus ${b} ist ${ans}.`, 250, `Und ${b} plus ${a} ist auch ${ans}!`); }
        else say(op === 'plus' ? `${a} plus ${b} ist ${ans}.` : op === 'minus' ? `${a} minus ${b} ist ${ans}.` : `${a} plus ${ans} ist ${b}.`);
      },
      onWrong: () => say(op === 'minus' ? 'Die durchgestrichenen Punkte sind weg. Wie viele bleiben übrig?' : op === 'luecke' ? 'Zähl die leeren Kreise.' : 'Zähl alle Punkte zusammen.'),
      wait: tausch ? 5200 : 2000,
    });
    rec('rechnen', 'pm:' + op, first); return first;
  });

  /* ───────── Minus (작은 수, 학교에서 막 시작): 직접 지우고 남은 것 세기 · 그림에 맞는 식 고르기 ───────── */
  const MI_PICS = ['🍎', '🎈', '🐟', '🧁', '🍓', '🐥', '🍪', '⭐'];
  const miPair = () => { const a = ri(2, 6), r = Math.random(); return [a, r < .12 ? 0 : r < .22 ? a : ri(1, a - 1)]; };
  const miRow = (a, e, off, btn) => `<div class="mi-row">${Array.from({ length: a }, (_, i) => `<${btn ? 'button' : 'div'} class="mi-it${off.has(i) ? ' off' : ''}" data-i="${i}"><span>${e}</span></${btn ? 'button' : 'div'}>`).join('')}</div>`;
  act('minus', 'minus', 'Wegnehmen', '빼기: 지우고 남은 것 세기 (6까지)', 6, async (st, ctx) => {
    const mode = pickW(['streich', 'streich', 'bild'], k => 'mi:' + k, ctx);
    const [a, b] = miPair(), ans = a - b, e = rnd(MI_PICS);
    const tip = () => say(ans === 0 ? 'Alle sind durchgestrichen. Dann bleibt keins übrig.' : b === 0 ? 'Du nimmst nichts weg. Dann bleiben alle da.' : 'Zähl nur die, die nicht durchgestrichen sind.');
    let first = true;
    if (mode === 'bild') {
      // 그림(지운 것 포함)을 보고 맞는 빼기 식 고르기
      const off = new Set(Array.from({ length: b }, (_, i) => a - 1 - i));
      const eqs = [[a, b, '−']], key = x => x.join(' ');
      for (const c of shuffle([[a, ans, '−'], [ans, b, '−'], [a, b, '+'], [a, Math.min(a, b + 1), '−'], [a, Math.max(0, b - 1), '−']]))
        if (eqs.length < 3 && !eqs.some(x => key(x) === key(c))) eqs.push(c);
      const opts = shuffle(eqs).map(([x, y, o]) => ({ html: `<span class="mi-eq">${x} ${o} ${y}</span>`, ok: x === a && y === b && o === '−' }));
      first = await ask(st, ctx, { top: `<div class="m2-col">${miRow(a, e, off)}</div>`, opts, cols: 3,
        speak: () => say('Welche Aufgabe passt zum Bild?'),
        onRight: () => say(`${a} minus ${b} ist ${ans}.`),
        onWrong: () => say(b ? 'Wie viele sind es zuerst? Wie viele sind durchgestrichen?' : 'Wie viele sind es zuerst? Hier ist keins durchgestrichen.'), wait: 2200 });
    } else {
      // 1) 직접 b개 지우기 → 2) 남은 것 세기
      const off = new Set();
      if (b > 0) {
        st.innerHTML = `<div class="m2-col"><div class="m2-eq">${a} − ${b} = <span class="m2-box">?</span></div>${miRow(a, e, off, true)}</div>`;
        await new Promise(res => {
          const sp = () => say(`Wie viel ist ${a} minus ${b}?`, 300, `Streiche ${b} durch.`);
          ctx.spk(sp); sp();
          let lock = false;
          st.querySelectorAll('.mi-it').forEach(it => it.addEventListener('click', () => {
            if (lock) return;
            const i = +it.dataset.i;
            if (off.has(i)) { off.delete(i); it.classList.remove('off'); SFX.tap(); return; }
            off.add(i); it.classList.add('off'); SFX.tap();
            if (off.size === b) { lock = true; later(ctx.tok, res, 700); }
          }));
        });
        if (!alive(ctx.tok)) return null;
      }
      const opts = numOptsHTML(ans, shuffle([a, b, ans + 1, ans - 1]), 0, 6);
      first = await ask(st, ctx, { top: `<div class="m2-col"><div class="m2-eq">${a} − ${b} = <span class="m2-box">?</span></div>${miRow(a, e, off)}</div>`, opts, cols: 4,
        speak: () => b ? say('Wie viele bleiben übrig?') : say(`Wie viel ist ${a} minus ${b}?`),
        onRight: () => { const bx = st.querySelector('.m2-box'); bx.textContent = ans; bx.classList.add('full'); say(`${a} minus ${b} ist ${ans}.`); },
        onWrong: tip, wait: 2000 });
    }
    rec('minus', 'mi:' + mode, first); return first;
  });

  /* ───────── Formen ─ Muster fortsetzen ───────── */
  const FIX = { kreis: { r: 34 }, quadrat: { s: 58 }, rechteck: { w: 82, hh: 40 }, dreieck: { v: [[50, 14], [88, 80], [12, 80]] } };
  const MCOL = ['#FF6B57', '#4C93EE', '#FFC531', '#3FC174', '#B07CE8'];
  const elSVG = e => shapeSVG(e.t, Object.assign({ fill: e.fill, rot: 0 }, FIX[e.t]));
  act('muster', 'formen', 'Muster', '무늬 이어 가기', 6, async (st, ctx) => {
    const type = pickW(Object.keys(MUSTER), t => 'must:' + t, ctx);
    const g = musterGen(type);
    const mode = rnd(['form', 'farbe', 'beide']);
    const ts = shuffle(SHAPE_KEYS), cs = shuffle(MCOL), t0 = rnd(SHAPE_KEYS), c0 = rnd(MCOL);
    // 원소 g.k개 + 보기용 낯선 것 1개
    const els = Array.from({ length: g.k + 1 }, (_, i) => mode === 'form' ? { t: ts[i], fill: c0 } : mode === 'farbe' ? { t: t0, fill: cs[i] } : { t: ts[i], fill: cs[i] });
    // 보기: 정답 + 다른 단위 원소 + 낯선 것, 최대 3개
    const pick = [g.ans, ...shuffle(Array.from({ length: g.k }, (_, i) => i).filter(i => i !== g.ans)).slice(0, 1), g.k];
    const opts = shuffle(pick).map(i => ({ html: elSVG(els[i]), ok: i === g.ans }));
    const first = await ask(st, ctx, {
      top: `<div class="m2-row">${g.seq.map(i => `<div class="m2-it">${elSVG(els[i])}</div>`).join('')}<div class="m2-q">?</div></div>`,
      opts, cols: 3,
      speak: () => say('Wie geht das Muster weiter?'),
      onRight: () => { const q = st.querySelector('.m2-q'); q.innerHTML = elSVG(els[g.ans]); q.classList.add('full'); say(praise()); },
      onWrong: () => say('Schau, was sich immer wiederholt.'),
      wait: 1700,
    });
    rec('formen', 'must:' + type, first); return first;
  });

  /* ───────── Formen ─ Geobrett ───────── */
  const GP = i => 12 + i * 19;   // 핀 위치 (0–4 → 12…88)
  function boardSVG(band, o = {}) {
    const pins = [], hits = [];
    for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) {
      pins.push(`<circle class="m2-pin" data-p="${x},${y}" cx="${GP(x)}" cy="${GP(y)}" r="2.6" fill="#5A3E1E"/><circle cx="${GP(x) - .8}" cy="${GP(y) - .8}" r=".9" fill="#fff" opacity=".6"/>`);
      if (o.hit) hits.push(`<circle class="m2-hit" data-x="${x}" data-y="${y}" cx="${GP(x)}" cy="${GP(y)}" r="8.5"/>`);
    }
    const bp = band && band.length ? band.map(([x, y]) => `${GP(x)},${GP(y)}`).join(' ') : '';
    return `<svg viewBox="0 0 100 100"><rect x="1.5" y="1.5" width="97" height="97" rx="7" fill="#E9C38B" stroke="${K}" stroke-width="2"/>
      <path d="M6 22c20-2 40 3 88-1M6 52c30 3 50-3 88 1M6 80c22-2 50 3 88-1" stroke="#D3A86A" stroke-width=".9" fill="none"/>
      <g class="m2-bandg">${bp ? `<${o.open ? 'polyline' : 'polygon'} class="m2-band" points="${bp}" fill="${o.open ? 'none' : 'rgba(255,107,87,.18)'}" stroke="${RED}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>` : ''}</g>
      ${pins.join('')}<g class="m2-extra"></g>${hits.join('')}</svg>`;
  }
  const GEO_T = ['quadrat', 'rechteck', 'dreieck'];
  const INDEF = { quadrat: 'ein Quadrat', rechteck: 'ein Rechteck', dreieck: 'ein Dreieck', kreis: 'einen Kreis' };
  act('geobrett', 'formen', 'Geobrett', '점판에 도형 만들기', 4, async (st, ctx) => {
    const t = pickW(GEO_T, x => 'geo:' + x, ctx);
    let first;
    if (Math.random() < .35) {
      // B) 이름 맞히기
      const opts = ['dreieck', 'quadrat', 'rechteck', 'kreis'].map(x => ({ html: `<span class="nm">${SHAPES[x].de}</span>`, ok: x === t, w: SHAPES[x].de }));
      first = await ask(st, ctx, {
        top: `<div class="m2-small-board">${boardSVG(geoShape(t))}</div>`, opts, cols: 4,
        speak: os => sayOpts('Welche Form ist das?', os.map(x => [x.w, x.el])),
        onRight: () => say(t === 'quadrat' ? 'Ein Quadrat! Alle Seiten sind gleich lang.' : t === 'rechteck' ? 'Ein Rechteck! Zwei lange und zwei kurze Seiten.' : 'Ein Dreieck! Drei Ecken.'), wait: 2100,
      });
    } else {
      // A) 고무줄 걸기: 핀을 차례로 누르고, 마지막에 첫 핀을 다시 누르기
      first = await new Promise(res => {
        const tok = ctx.tok;
        st.innerHTML = `<div class="m2-geo"><div class="m2-board">${boardSVG(null, { hit: true })}</div><div class="m2-gside">
          <div class="m2-goal">${shapeSVG(t, Object.assign({ fill: '#fff', rot: 0 }, FIX[t]))}<span>${SHAPES[t].de}</span></div>
          <button class="btn b-un">${I.undo} Zurück</button><button class="btn b-new">Neu</button></div></div>`;
        const board = st.querySelector('.m2-board'), svg = board.querySelector('svg'), bandG = svg.querySelector('.m2-bandg'), extra = svg.querySelector('.m2-extra');
        let pts = [], closed = false, f = true, lock = false;
        const draw = () => {
          const bp = pts.map(([x, y]) => `${GP(x)},${GP(y)}`).join(' ');
          bandG.innerHTML = pts.length > 1 || closed ? `<${closed ? 'polygon' : 'polyline'} class="m2-band" points="${bp}" fill="${closed ? 'rgba(255,107,87,.18)' : 'none'}" stroke="${RED}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>` : '';
          svg.querySelectorAll('.m2-pin').forEach(c => { const [x, y] = c.dataset.p.split(',').map(Number); c.classList.toggle('on', pts.some(p => p[0] === x && p[1] === y)); });
          extra.innerHTML = pts.length >= 3 && !closed ? `<circle class="m2-first" cx="${GP(pts[0][0])}" cy="${GP(pts[0][1])}" r="5"/>` : '';
        };
        const sp = () => say(`Spanne ${INDEF[t]}.`, 200, 'Tippe die Nägel nacheinander an. Tippe zum Schluss wieder auf den ersten Nagel.');
        ctx.spk(sp); sp();
        const reset = () => { pts = []; closed = false; board.classList.remove('bad', 'good'); draw(); };
        st.querySelector('.b-un').onclick = () => { if (lock) return; if (closed) closed = false; else pts.pop(); board.classList.remove('bad'); draw(); };
        st.querySelector('.b-new').onclick = () => { if (!lock) reset(); };
        const judge = () => {
          const k = geoClassify(pts);
          if (k === t) { lock = true; board.classList.add('good'); SFX.ok(); say(praise(), 200, `Das ist ${SHAPES[t].ein}.`); later(tok, () => res(f), 2200); return; }
          f = false; lock = true; board.classList.add('bad'); SFX.no();
          let msg;
          if (k === 'quadrat' && t === 'rechteck') msg = 'Das ist ein Quadrat. Alle Seiten sind gleich lang. Ein Rechteck hat zwei lange und zwei kurze Seiten.';
          else if (k === 'rechteck' && t === 'quadrat') msg = 'Das ist ein Rechteck. Beim Quadrat sind alle vier Seiten gleich lang.';
          else if (k === 'dreieck') msg = 'Das ist ein Dreieck. Es hat nur drei Ecken.';
          else if (k === 'quadrat' || k === 'rechteck') msg = [`Das ist ${SHAPES[k].ein}.`, 200, 'Ein Dreieck hat nur drei Ecken.'];
          else if (k === 'viereck') msg = 'Die Ecken sind schief. Versuch es noch einmal.';
          else msg = 'Das passt noch nicht. Versuch es noch einmal.';
          say(...[].concat(msg));
          later(tok, () => { reset(); lock = false; }, 2600);
        };
        svg.addEventListener('click', e => {
          const h = e.target.closest('.m2-hit'); if (!h || lock || closed) return;
          const p = [+h.dataset.x, +h.dataset.y];
          if (pts.length >= 3 && p[0] === pts[0][0] && p[1] === pts[0][1]) { closed = true; SFX.tap(); draw(); judge(); return; }
          if (pts.some(q => q[0] === p[0] && q[1] === p[1])) return;
          pts.push(p); SFX.tick(); draw();
        });
      });
    }
    rec('formen', 'geo:' + t, first); return first;
  });
})();
