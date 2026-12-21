/* Davin übt — 글자 모양 데이터와 판정 (index.html과 tests/ 에서 함께 씀)
   좌표: 한 글자 칸의 높이 100. 독일 1학년 줄공책(Lineatur):
   10 = 윗줄(대문자·숫자·l 꼭대기), 40 = 가운데 윗줄(소문자 높이), 70 = 바닥줄, 100 = 아랫줄 */
(function (G) {
  const LINES = { top: 10, mid: 40, base: 70, bot: 100 };

  function arc(cx, cy, rx, ry, a0, a1, n) {
    n = n || Math.max(8, Math.ceil(Math.abs(a1 - a0) / 10));
    const o = [];
    for (let i = 0; i <= n; i++) {
      const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180;
      o.push([+(cx + rx * Math.cos(a)).toFixed(2), +(cy + ry * Math.sin(a)).toFixed(2)]);
    }
    return o;
  }
  const same = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < .8;
  // 여러 조각을 한 획으로 이음 (끝점이 같으면 한 번만)
  function cat(...ps) {
    const o = [];
    for (const p of ps) for (const q of p) if (!o.length || !same(o[o.length - 1], q)) o.push(q);
    return o;
  }

  /* 글자 모양 — 획 순서·방향은 독일 초등 인쇄체(Druckschrift) 기준.
     k: x = 소문자(40–70), a = 올라가는 소문자(l, t), c = 대문자, d = 숫자 */
  const GLYPHS = {
    a: { k: 'x', s: [arc(17, 55, 12, 15, -20, -380), [[29, 40], [29, 70]]] },
    e: { k: 'x', s: [cat([[5, 55], [29, 55]], arc(17, 55, 12, 15, 0, -315))] },
    i: { k: 'x', s: [[[10, 40], [10, 70]], [[10, 27]]] },
    m: { k: 'x', s: [[[8, 40], [8, 70]], cat(arc(19, 51, 11, 10, 180, 360), [[30, 70]]), cat(arc(41, 51, 11, 10, 180, 360), [[52, 70]])] },
    o: { k: 'x', s: [arc(17, 55, 12, 15, -90, -450)] },
    t: { k: 'a', s: [cat([[12, 22], [12, 62]], arc(19, 62, 7, 8, 180, 90)), [[4, 40], [22, 40]]] },
    l: { k: 'a', s: [[[10, 10], [10, 70]]] },
    r: { k: 'x', s: [[[8, 40], [8, 70]], arc(20, 53, 12, 12, 180, 300)] },
    s: { k: 'x', s: [cat(arc(17, 47.5, 10, 7.5, -25, -270), arc(17, 62.5, 11, 7.5, -90, 155))] },
    n: { k: 'x', s: [[[8, 40], [8, 70]], cat(arc(20, 51, 12, 10, 180, 360), [[32, 70]])] },
    u: { k: 'x', s: [cat([[8, 40], [8, 59]], arc(19, 59, 11, 11, 180, 0)), [[30, 40], [30, 70]]] },
    h: { k: 'a', s: [[[8, 10], [8, 70]], cat(arc(20, 51, 12, 10, 180, 360), [[32, 70]])] },
    // b·p: 막대 먼저 (위→아래), 그다음 배를 오른쪽으로 / d·q: a처럼 동그라미 먼저, 그다음 막대
    b: { k: 'a', s: [[[8, 10], [8, 70]], arc(20, 55, 12, 15, -150, 150)] },
    d: { k: 'a', s: [arc(17, 55, 12, 15, -20, -380), [[29, 10], [29, 70]]] },
    p: { k: 'x', s: [[[8, 40], [8, 97]], arc(20, 55, 12, 15, -150, 150)] },
    q: { k: 'x', s: [arc(17, 55, 12, 15, -20, -380), [[29, 40], [29, 97]]] },
    // 나머지 소문자 (2026-12 W까지 진도: 배운 글자 목록에 넣으면 바로 쓰기 연습에 나옴)
    c: { k: 'x', s: [arc(18, 55, 12, 15, -40, -320)] },
    f: { k: 'a', s: [cat(arc(20, 19, 7, 8, -20, -180), [[13, 70]]), [[5, 40], [23, 40]]] },
    g: { k: 'x', s: [arc(17, 55, 12, 15, -20, -380), cat([[29, 40], [29, 87]], arc(19, 87, 10, 10, 0, 150))] },
    j: { k: 'x', s: [cat([[16, 40], [16, 87]], arc(8, 87, 8, 10, 0, 160)), [[16, 27]]] },
    k: { k: 'a', s: [[[8, 10], [8, 70]], [[30, 40], [9, 56], [32, 70]]] },
    v: { k: 'x', s: [[[4, 40], [18, 70], [32, 40]]] },
    w: { k: 'x', s: [[[3, 40], [13, 70], [23, 40], [33, 70], [43, 40]]] },
    x: { k: 'x', s: [[[5, 40], [31, 70]], [[31, 40], [5, 70]]] },
    y: { k: 'x', s: [[[4, 40], [18, 70]], [[32, 40], [11, 97]]] },
    z: { k: 'x', s: [[[6, 40], [30, 40], [6, 70], [32, 70]]] },
    ä: { k: 'x', s: [arc(17, 55, 12, 15, -20, -380), [[29, 40], [29, 70]], [[11, 28]], [[23, 28]]] },
    ö: { k: 'x', s: [arc(17, 55, 12, 15, -90, -450), [[11, 28]], [[23, 28]]] },
    ü: { k: 'x', s: [cat([[8, 40], [8, 59]], arc(19, 59, 11, 11, 180, 0)), [[30, 40], [30, 70]], [[13, 28]], [[25, 28]]] },
    ß: { k: 'a', s: [cat([[8, 70], [8, 24]], arc(19, 24, 11, 13, 180, 440), arc(19, 54, 13, 16, -90, 90), [[12, 70]])] },

    A: { k: 'c', s: [[[25, 10], [5, 70]], [[25, 10], [45, 70]], [[12, 50], [38, 50]]] },
    E: { k: 'c', s: [[[8, 10], [8, 70]], [[8, 10], [36, 10]], [[8, 40], [32, 40]], [[8, 70], [36, 70]]] },
    I: { k: 'c', s: [[[10, 10], [10, 70]]] },
    L: { k: 'c', s: [[[8, 10], [8, 70]], [[8, 70], [36, 70]]] },
    M: { k: 'c', s: [[[8, 10], [8, 70]], [[8, 10], [28, 52], [48, 10]], [[48, 10], [48, 70]]] },
    O: { k: 'c', s: [arc(28, 40, 22, 30, -90, -450)] },
    R: { k: 'c', s: [[[8, 10], [8, 70]], cat([[8, 10], [22, 10]], arc(22, 25, 14, 15, -90, 90), [[8, 40]]), [[20, 40], [38, 70]]] },
    S: { k: 'c', s: [cat(arc(23, 25, 15, 15, -25, -270), arc(23, 55, 16, 15, -90, 155))] },
    T: { k: 'c', s: [[[24, 10], [24, 70]], [[4, 10], [44, 10]]] },
    N: { k: 'c', s: [[[8, 10], [8, 70]], [[8, 10], [40, 70]], [[40, 70], [40, 10]]] },
    U: { k: 'c', s: [cat([[8, 10], [8, 52]], arc(24, 52, 16, 18, 180, 0), [[40, 10]])] },
    H: { k: 'c', s: [[[8, 10], [8, 70]], [[40, 10], [40, 70]], [[8, 40], [40, 40]]] },
    B: { k: 'c', s: [[[8, 10], [8, 70]], cat([[8, 10], [20, 10]], arc(20, 24, 13, 14, -90, 90), [[8, 38]], [[22, 38]], arc(22, 54, 15, 16, -90, 90), [[8, 70]])] },
    D: { k: 'c', s: [[[8, 10], [8, 70]], cat([[8, 10], [16, 10]], arc(16, 40, 24, 30, -90, 90), [[8, 70]])] },
    P: { k: 'c', s: [[[8, 10], [8, 70]], cat([[8, 10], [22, 10]], arc(22, 25, 14, 15, -90, 90), [[8, 40]])] },
    C: { k: 'c', s: [arc(30, 40, 22, 30, -40, -320)] },
    F: { k: 'c', s: [[[8, 10], [8, 70]], [[8, 10], [36, 10]], [[8, 40], [30, 40]]] },
    G: { k: 'c', s: [cat(arc(30, 40, 22, 30, -40, -360), [[36, 40]])] },
    J: { k: 'c', s: [cat([[30, 10], [30, 52]], arc(18, 52, 12, 17, 0, 180))] },
    K: { k: 'c', s: [[[8, 10], [8, 70]], [[38, 10], [9, 42], [40, 70]]] },
    Q: { k: 'c', s: [arc(28, 40, 22, 30, -90, -450), [[32, 56], [48, 74]]] },
    V: { k: 'c', s: [[[4, 10], [24, 70], [44, 10]]] },
    W: { k: 'c', s: [[[2, 10], [14, 70], [27, 10], [40, 70], [52, 10]]] },
    X: { k: 'c', s: [[[6, 10], [42, 70]], [[42, 10], [6, 70]]] },
    Y: { k: 'c', s: [[[5, 10], [24, 40]], [[43, 10], [24, 40], [24, 70]]] },
    Z: { k: 'c', s: [[[6, 10], [42, 10], [6, 70], [44, 70]]] },

    0: { k: 'd', s: [arc(18, 40, 14, 30, -90, -450)] },
    1: { k: 'd', s: [[[7, 27], [24, 10], [24, 70]]] },
    2: { k: 'd', s: [cat(arc(19, 24, 13, 14, 195, 375), [[5, 70], [35, 70]])] },
    3: { k: 'd', s: [cat(arc(18, 24, 13, 14, 200, 450), arc(18, 54, 14, 16, -90, 155))] },
    4: { k: 'd', s: [[[24, 10], [5, 50], [36, 50]], [[28, 28], [28, 70]]] },
    5: { k: 'd', s: [cat([[10, 10], [9, 36]], arc(19, 52, 14, 17, -125, 155)), [[10, 10], [33, 10]]] },
    6: { k: 'd', s: [cat(arc(31, 56, 25, 44, -100, -180), arc(19, 56, 13, 14, 180, -180))] },
    7: { k: 'd', s: [[[6, 10], [34, 10], [13, 70]], [[14, 40], [33, 40]]] },   // 독일식: 가운데 가로 짝대기
    8: { k: 'd', s: [cat(arc(18, 25, 11, 15, -30, -270), arc(18, 55, 13, 15, -90, 270), arc(18, 25, 11, 15, 90, -30))] },
    9: { k: 'd', s: [cat(arc(18, 24, 12, 14, 0, -360), [[30, 70]])] },
  };
  for (const ch in GLYPHS) {
    const g = GLYPHS[ch], all = g.s.flat();
    g.x0 = Math.min(...all.map(p => p[0])); g.x1 = Math.max(...all.map(p => p[0]));
    g.y0 = Math.min(...all.map(p => p[1])); g.y1 = Math.max(...all.map(p => p[1]));
    g.w = g.x1 - g.x0;
  }

  /* ───── 선 계산 ───── */
  function plen(p) { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; }
  function resample(p, step) {
    if (p.length < 2) return p.map(q => q.slice());
    const out = [p[0].slice()]; let acc = 0;
    for (let i = 1; i < p.length; i++) {
      let ax = p[i - 1][0], ay = p[i - 1][1]; const bx = p[i][0], by = p[i][1];
      let d = Math.hypot(bx - ax, by - ay);
      while (d > 0 && acc + d >= step) { const t = (step - acc) / d; ax += (bx - ax) * t; ay += (by - ay) * t; out.push([ax, ay]); d = Math.hypot(bx - ax, by - ay); acc = 0; }
      acc += d;
    }
    const L = p[p.length - 1], o = out[out.length - 1];
    if (Math.hypot(L[0] - o[0], L[1] - o[1]) > step * .3) out.push(L.slice());
    return out;
  }
  // 길이를 따라 똑같은 간격으로 N개의 점
  function resampleN(p, N) {
    const L = plen(p);
    if (L < 1e-6) return Array.from({ length: N }, () => p[0].slice());
    const step = L / (N - 1), out = [p[0].slice()];
    let i = 1, ax = p[0][0], ay = p[0][1], left = step;
    while (out.length < N - 1 && i < p.length) {
      const bx = p[i][0], by = p[i][1], d = Math.hypot(bx - ax, by - ay);
      if (d >= left) { const t = left / d; ax += (bx - ax) * t; ay += (by - ay) * t; out.push([ax, ay]); left = step; }
      else { left -= d; ax = bx; ay = by; i++; }
    }
    while (out.length < N) out.push(p[p.length - 1].slice());
    return out;
  }
  function partial(p, len) {
    const out = [p[0]]; let left = len;
    for (let i = 1; i < p.length; i++) {
      const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      if (left >= d) { out.push(p[i]); left -= d; }
      else { const t = left / d; out.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]); break; }
    }
    return out;
  }
  // 두 선을 처음→끝 순서대로 맞춰 본 평균 거리 (DTW). 방향이 반대면 크게 나옴
  function dtw(A, B) {
    const n = A.length, m = B.length, D = new Float64Array(n * m);
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const d = Math.hypot(A[i][0] - B[j][0], A[i][1] - B[j][1]);
      let best;
      if (!i && !j) best = 0;
      else best = Math.min(i ? D[(i - 1) * m + j] : Infinity, j ? D[i * m + j - 1] : Infinity, i && j ? D[(i - 1) * m + j - 1] : Infinity);
      D[i * m + j] = d + best;
    }
    return D[n * m - 1] / Math.max(n, m);
  }
  const isDot = s => s.length === 1;

  /* ───── 따라 쓰기 판정 ─────
     한 번에 여러 획을 이어 써도 되고(예: m을 한 번에), 순서가 조금 달라도 됨. 방향은 지켜야 함.
     돌려줌: { hit: [획 번호…] } 또는 { hit: null, why: 'reverse' | 'shape' } */
  function traceJudge(ink, strokes, done, tol) {
    tol = tol || 7.5;
    if (!ink.length) return { hit: null, why: 'shape' };
    const L = plen(ink);
    // 점 (i의 점)
    if (L < 9) {
      const c = ink.reduce((s, p) => [s[0] + p[0] / ink.length, s[1] + p[1] / ink.length], [0, 0]);
      for (let i = 0; i < strokes.length; i++) if (!done[i] && isDot(strokes[i]) && Math.hypot(c[0] - strokes[i][0][0], c[1] - strokes[i][0][1]) < tol * 1.6) return { hit: [i] };
      return { hit: null, why: 'shape' };
    }
    const A = resampleN(ink, 36);
    const P0 = A[0], P1 = A[A.length - 1], far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) > tol * 2.4;
    // 처음과 끝이 획의 처음·끝 근처여야 함 (반대면 r 쪽)
    const tryT = t => {
      const B = resampleN(t, 36), b0 = B[0], b1 = B[B.length - 1];
      return { f: far(P0, b0) || far(P1, b1) ? 99 : dtw(A, B), r: far(P0, b1) || far(P1, b0) ? 99 : dtw(A, B.slice().reverse()) };
    };
    const first = done.indexOf(false);
    let end = first;
    while (end + 1 < strokes.length && !done[end + 1] && !isDot(strokes[end + 1])) end++;
    let rev = false;
    if (!isDot(strokes[first])) {
      for (let k = end; k >= first; k--) {
        const t = cat(...strokes.slice(first, k + 1)), s = tryT(t);
        // 여러 획을 이은 것은 조금 더 너그럽게 (획 사이를 되짚어 가는 부분)
        const lim = tol * (k > first ? 1.25 : 1);
        if (s.f < lim && s.f <= s.r) return { hit: Array.from({ length: k - first + 1 }, (_, j) => first + j) };
        if (s.r < lim && s.r < s.f) rev = true;
      }
    }
    for (let i = 0; i < strokes.length; i++) {
      if (done[i] || i === first || isDot(strokes[i])) continue;
      const s = tryT(strokes[i]);
      if (s.f < tol && s.f <= s.r) return { hit: [i] };
      if (s.r < tol && s.r < s.f) rev = true;
    }
    return { hit: null, why: rev ? 'reverse' : 'shape' };
  }

  /* ───── 혼자 쓰기 판정 ─────
     크기·위치를 맞춘 뒤 글자 모양과 '거울에 비친 모양' 중 어느 쪽에 더 가까운지 */
  function normPts(strokes, flip) {
    let pts = [];
    for (const s of strokes) pts = pts.concat(s.length < 2 ? [s[0]] : resample(s, 1.5));
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, sc = Math.max(x1 - x0, y1 - y0, 1);
    return pts.map(p => [(flip ? -1 : 1) * (p[0] - cx) / sc, (p[1] - cy) / sc]);
  }
  // 평균 거리 + 가장 먼 10% 거리 (e의 가로줄처럼 빠진 부분이 있으면 커짐)
  function chamfer(A, B) {
    const f = (X, Y) => X.map(p => { let m = 1e9; for (const q of Y) { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < m) m = d; } return m; }).sort((a, b) => a - b);
    const a = f(A, B), b = f(B, A);
    const mean = v => v.reduce((s, x) => s + x, 0) / v.length, p90 = v => v[Math.floor(v.length * .9)];
    return (mean(a) + mean(b)) / 2 + .5 * Math.max(p90(a), p90(b));
  }
  const symCache = {}, normCache = {};
  // 손글씨는 기울거나 홀쭉/뚱뚱하니까, 조금씩 기울이고 늘인 모양 9개 중 가장 가까운 것으로 봄
  const VARS = [];
  for (const sk of [-.16, 0, .16]) for (const sx of [.8, 1, 1.25]) VARS.push([sk, sx]);
  const tmpl = (ch, flip) => normCache[ch + !!flip] || (normCache[ch + !!flip] = VARS.map(([sk, sx]) =>
    normPts(GLYPHS[ch].s.map(st => st.map(([x, y]) => [x * sx + (70 - y) * sk, y])), flip)));
  const fitD = (I, ch, flip) => Math.min(...tmpl(ch, flip).map(T => chamfer(I, T)));
  // 좌우 거울이 같은 모양인 글자 (거울 글씨를 볼 필요 없음)
  const SYM = new Set('oO08ilIAMHTUVWXYmnuvwxöü'.split(''));
  const isSym = ch => SYM.has(ch);
  // 한 획 글자(e, s, 2, 3, 6, 9…)는 쓴 순서까지 맞춰 봄: 거울 e는 모양만으로는 e와 아주 비슷하지만 길이 반대로 돎
  function seqNorm(p, flip) {
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const sc = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1);
    return resampleN(p.map(q => [(flip ? -1 : 1) * (q[0] - cx) / sc, (q[1] - cy) / sc]), 40);
  }
  function seqD(ink, t, flip) {
    const A = seqNorm(ink), B = seqNorm(t, flip);
    return Math.min(dtw(A, B), dtw(A, B.slice().reverse()));
  }
  const MIRP = { b: 'd', d: 'b', p: 'q', q: 'p' };
  const group = ch => GLYPHS[ch].k === 'c' ? 'c' : GLYPHS[ch].k === 'd' ? 'd' : 'x';
  const FREE_OK = .16;
  // 돌려줌: shape = ok | mirror | bad | empty, like = 비슷해 보이는 다른 글자
  function freeJudge(ink, ch) {
    const real = ink.filter(s => s.length);
    if (!real.length || real.reduce((s, x) => s + plen(x), 0) < 12) return { shape: 'empty' };
    const I = normPts(real), d = fitD(I, ch, false);
    const dm = isSym(ch) ? 9 : fitD(I, ch, true);
    let like = null, dl = 9, dlx = 9;
    for (const o in GLYPHS) {
      if (o === ch || group(o) !== group(ch)) continue;
      const x = fitD(I, o, false);
      if (x < dl) { dl = x; like = o; }
      if (o !== MIRP[ch] && x < dlx) dlx = x;
    }
    let mirrorish = dm < d, sq = null;
    const g = GLYPHS[ch];
    if (!isSym(ch) && g.s.length === 1 && real.length === 1) {
      sq = [seqD(real[0], g.s[0], false), seqD(real[0], g.s[0], true)];
      mirrorish = sq[1] < sq[0];
    }
    let shape = 'bad';
    if (!mirrorish && d < FREE_OK && d <= dl * 1.05) shape = 'ok';
    else if (mirrorish && dm < FREE_OK * 1.15 && dm <= dlx * 1.05) shape = 'mirror';
    return { shape, d, dm, dl, sq, like: dl < FREE_OK ? like : null, place: placement(real, ch) };
  }
  // 줄 맞춤: 바닥줄에 앉았는지, 높이가 맞는지 (글자 칸 단위)
  function placement(ink, ch) {
    const g = GLYPHS[ch], ys = ink.flat().map(p => p[1]);
    const top = Math.min(...ys), bot = Math.max(...ys);
    const out = { base: 'ok', size: 'ok', top, bot };
    if (bot > g.y1 + 9) out.base = 'low'; else if (bot < g.y1 - 9) out.base = 'high';
    const want = g.y1 - g.y0, got = bot - top;
    if (g.k === 'x' && ch !== 'i' && top < LINES.mid - 11) out.size = 'big';
    else if (got > want * 1.35 + 4) out.size = 'big';
    else if (got < want * .65 - 3) out.size = 'small';
    return out;
  }

  /* ───── 바를 정(正) 대신 독일식 Strichliste: 4개 세로 + 5번째는 비스듬히 ───── */
  function tallyKind(stroke) {
    if (stroke.length < 2) return null;
    const a = stroke[0], b = stroke[stroke.length - 1];
    const dx = Math.abs(b[0] - a[0]), dy = Math.abs(b[1] - a[1]);
    if (Math.hypot(dx, dy) < 14) return null;
    return dx < dy * .45 ? 'v' : 'd';
  }

  /* ───── 낱말 (그림은 이모지) ───── */
  // 첫소리: 첫 글자 → 낱말. 첫소리가 분명한 낱말만 (Ei/Eu/Au/Sch/St/Sp 같은 것은 뺌)
  const ANLAUT = {
    m: [['Maus', '🐭'], ['Mond', '🌙'], ['Möhre', '🥕'], ['Milch', '🥛'], ['Mais', '🌽'], ['Muschel', '🐚'], ['Marienkäfer', '🐞']],
    a: [['Apfel', '🍎'], ['Affe', '🐒'], ['Ameise', '🐜'], ['Ananas', '🍍'], ['Anker', '⚓'], ['Ampel', '🚦']],
    i: [['Igel', '🦔'], ['Insel', '🏝️'], ['Ingwer', '🫚']],
    o: [['Ohr', '👂'], ['Oma', '👵'], ['Orange', '🍊'], ['Oktopus', '🐙'], ['Olive', '🫒'], ['Ochse', '🐂']],
    t: [['Tiger', '🐯'], ['Tomate', '🍅'], ['Tasse', '☕'], ['Taxi', '🚕'], ['Teller', '🍽️'], ['Trommel', '🥁'], ['Traktor', '🚜'], ['Tulpe', '🌷']],
    l: [['Löwe', '🦁'], ['Lama', '🦙'], ['Leiter', '🪜'], ['Löffel', '🥄'], ['Lutscher', '🍭'], ['Leopard', '🐆']],
    r: [['Rose', '🌹'], ['Rakete', '🚀'], ['Regenbogen', '🌈'], ['Ring', '💍'], ['Roller', '🛴'], ['Radio', '📻'], ['Raupe', '🐛']],
    s: [['Sonne', '☀️'], ['Sofa', '🛋️'], ['Socke', '🧦'], ['Säge', '🪚'], ['Seife', '🧼'], ['Salat', '🥗'], ['Saft', '🧃']],
    e: [['Esel', '🫏'], ['Ente', '🦆'], ['Elefant', '🐘'], ['Erdbeere', '🍓'], ['Echse', '🦎']],
    n: [['Nase', '👃'], ['Nuss', '🥜'], ['Nest', '🪺'], ['Nudeln', '🍝']],
    u: [['Uhr', '⌚'], ['Ufo', '🛸'], ['Uhu', '🦉']],
    h: [['Haus', '🏠'], ['Hund', '🐕'], ['Hut', '🎩'], ['Hase', '🐰'], ['Herz', '❤️']],
    b: [['Banane', '🍌'], ['Biene', '🐝'], ['Baum', '🌳'], ['Bus', '🚌'], ['Ball', '⚽']],
    d: [['Dino', '🦕'], ['Drache', '🐉'], ['Dose', '🥫']],
    f: [['Fisch', '🐟'], ['Frosch', '🐸'], ['Fuchs', '🦊'], ['Feuer', '🔥']],
    g: [['Gabel', '🍴'], ['Geige', '🎻'], ['Giraffe', '🦒'], ['Gurke', '🥒']],
    k: [['Kuh', '🐄'], ['Katze', '🐱'], ['Käse', '🧀'], ['Krone', '👑'], ['Kerze', '🕯️']],
    p: [['Pilz', '🍄'], ['Pinguin', '🐧'], ['Pizza', '🍕'], ['Panda', '🐼']],
    w: [['Wal', '🐳'], ['Wolke', '☁️'], ['Wurm', '🪱'], ['Würfel', '🎲']],
    z: [['Zebra', '🦓'], ['Zitrone', '🍋'], ['Zahn', '🦷']],
    j: [['Jacke', '🧥'], ['Jojo', '🪀']],
  };
  // 운율 낱말: 한 줄 = 서로 운이 맞는 낱말들
  const REIME = [
    [['Maus', '🐭'], ['Haus', '🏠']],
    [['Hose', '👖'], ['Rose', '🌹'], ['Dose', '🥫']],
    [['Hund', '🐕'], ['Mund', '👄']],
    [['Kuh', '🐄'], ['Schuh', '👟']],
    [['Bein', '🦵'], ['Schwein', '🐷'], ['Stein', '🪨']],
    [['Hase', '🐰'], ['Nase', '👃'], ['Vase', '🏺']],
    [['Tee', '🍵'], ['Schnee', '❄️'], ['Fee', '🧚']],
    [['Ei', '🥚'], ['Hai', '🦈']],
    [['Brot', '🍞'], ['Boot', '⛵']],
    [['Zahn', '🦷'], ['Hahn', '🐓']],
    [['Nuss', '🥜'], ['Bus', '🚌']],
    [['Ohr', '👂'], ['Tor', '🥅']],
    [['Nudel', '🍝'], ['Pudel', '🐩']],
    [['Socke', '🧦'], ['Glocke', '🔔']],
    [['Pinsel', '🖌️'], ['Insel', '🏝️']],
    [['Mais', '🌽'], ['Eis', '🍦']],
    [['Krone', '👑'], ['Zitrone', '🍋'], ['Bohne', '🫘']],
    [['Katze', '🐱'], ['Tatze', '🐾']],
    [['Igel', '🦔'], ['Spiegel', '🪞']],
    [['Ziege', '🐐'], ['Fliege', '🪰']],
    [['Wal', '🐳'], ['Schal', '🧣']],
    [['Wurm', '🪱'], ['Turm', '🗼']],
    [['Hand', '✋'], ['Strand', '🏖️']],
    [['Sonne', '☀️'], ['Tonne', '🛢️']],
  ];
  // 읽기 낱말: 배운 글자만으로 된 것만 나옴
  const LESEN = [
    ['Oma', '👵'], ['Lama', '🦙'], ['Tomate', '🍅'], ['Rose', '🌹'], ['Tor', '🥅'], ['Salat', '🥗'],
    ['Esel', '🫏'], ['Eis', '🍦'], ['Meer', '🌊'], ['Reis', '🍚'], ['Mais', '🌽'], ['Ameise', '🐜'],
    ['Eimer', '🪣'], ['Leiter', '🪜'], ['Ratte', '🐀'], ['Tasse', '☕'], ['Teller', '🍽️'], ['Roller', '🛴'],
    ['Seil', '🪢'], ['Rakete', '🚀'], ['Mama', '👩'], ['Ast', '🌿'], ['Tee', '🍵'],
    ['Nase', '👃'], ['Hose', '👖'], ['Hund', '🐕'], ['Sonne', '☀️'], ['Maus', '🐭'], ['Haus', '🏠'],
    ['Nest', '🪺'], ['Ente', '🦆'], ['Insel', '🏝️'], ['Uhr', '⌚'], ['Hut', '🎩'], ['Hase', '🐰'], ['Mond', '🌙'],
    ['Wal', '🐳'], ['Wolle', '🧶'], ['Wasser', '💧'], ['Wolke', '☁️'], ['Wurm', '🪱'], ['Wurst', '🌭'], ['Wecker', '⏰'],
    ['Auto', '🚗'], ['Eule', '🦉'], ['Turm', '🗼'], ['Mauer', '🧱'], ['Torte', '🎂'], ['Kamel', '🐫'], ['Ananas', '🍍'], ['Ampel', '🚦'],
    ['Dose', '🥫'], ['Rad', '🛞'], ['Wald', '🌲'], ['Erde', '🌍'], ['Radio', '📻'],
  ];
  // 음절 낱말 (Fibel처럼 '-'로 나눔). 손뼉 치기·음절 색깔 읽기·받아쓰기
  const SILBEN = [
    ['Ball', '⚽'], ['Bus', '🚌'], ['Maus', '🐭'], ['Haus', '🏠'], ['Eis', '🍦'], ['Hut', '🎩'], ['Mond', '🌙'], ['Hund', '🐕'], ['Uhr', '⌚'], ['Tor', '🥅'], ['Ast', '🌿'], ['Nest', '🪺'], ['Wal', '🐳'], ['Wurm', '🪱'], ['Wurst', '🌭'], ['Turm', '🗼'],
    ['Ma-ma', '👩'], ['O-ma', '👵'], ['Ro-se', '🌹'], ['Lö-we', '🦁'], ['Na-se', '👃'], ['Ho-se', '👖'], ['Ha-se', '🐰'], ['E-sel', '🫏'], ['La-ma', '🦙'], ['Son-ne', '☀️'], ['En-te', '🦆'],
    ['Tas-se', '☕'], ['Rat-te', '🐀'], ['Ei-mer', '🪣'], ['Lei-ter', '🪜'], ['Rol-ler', '🛴'], ['Tel-ler', '🍽️'], ['In-sel', '🏝️'], ['Was-ser', '💧'], ['Wol-le', '🧶'], ['Wol-ke', '☁️'], ['We-cker', '⏰'], ['Au-to', '🚗'], ['Eu-le', '🦉'], ['Mau-er', '🧱'], ['Tor-te', '🎂'], ['Ka-mel', '🐫'], ['Am-pel', '🚦'], ['Do-se', '🥫'], ['Er-de', '🌍'], ['Ra-di-o', '📻'], ['Wald', '🌲'], ['Rad', '🛞'], ['Ba-na-ne', '🍌'], ['Sa-lat', '🥗'], ['Ap-fel', '🍎'], ['Bir-ne', '🍐'], ['Dra-che', '🐉'], ['Ti-ger', '🐯'], ['Pin-sel', '🖌️'],
    ['To-ma-te', '🍅'], ['Ra-ke-te', '🚀'], ['A-mei-se', '🐜'], ['Gi-raf-fe', '🦒'], ['Ze-bra', '🦓'], ['Zi-tro-ne', '🍋'], ['Ba-na-ne', '🍌'], ['Te-le-fon', '☎️'],
    ['E-le-fant', '🐘'], ['Me-lo-ne', '🍉'], ['Schne-cke', '🐌'], ['Pa-pa-gei', '🦜'], ['Kro-ko-dil', '🐊'], ['A-na-nas', '🍍'], ['Hub-schrau-ber', '🚁'],
  ].filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i);
  // Lautkugeln: 낱말을 소리(Laut)로 나눔 — 한 칸 = 한 소리 (sch, au, ei, eu, ss, nn, ll 은 한 소리).
  // * = 잘 안 들려서 빠뜨리기 쉬운 소리 (모음 뒤 r, -el 의 e). 학교: Torte 5, Ampel 5 를 4로 셈 (2026-12-17)
  const LAUTE = [
    ['T o r* t e', '🎂'], ['A m p e* l', '🚦'], ['K a m e l', '🐫'], ['W o l k e', '☁️'], ['S a l a t', '🥗'], ['R a k e t e', '🚀'],
    ['A n a n a s', '🍍'], ['T o m a t e', '🍅'], ['R o s e', '🌹'], ['E s e* l', '🫏'], ['I g e* l', '🦔'], ['I n s e* l', '🏝️'],
    ['G a b e* l', '🍴'], ['K e r* z e', '🕯️'], ['G u r* k e', '🥒'], ['W u r* s t', '🌭'], ['W u r* m', '🪱'], ['T u r* m', '🗼'],
    ['B i r* n e', '🍐'], ['M au s', '🐭'], ['Au t o', '🚗'], ['Eu l e', '🦉'], ['Ei s', '🍦'], ['M o n d', '🌙'], ['H u n d', '🐕'],
    ['N e s t', '🪺'], ['E n t e', '🦆'], ['S o nn e', '☀️'], ['T a ss e', '☕'], ['F i sch', '🐟'], ['L a m a', '🦙'], ['O m a', '👵'],
    ['S o f a', '🛋️'], ['H u t', '🎩'], ['N a s e', '👃'], ['L ö w e', '🦁'], ['U f o', '🛸'], ['W a l', '🐳'], ['M e l o n e', '🍉'],
    ['T u l p e', '🌷'], ['B a n a n e', '🍌'], ['Z e b r a', '🦓'], ['B u s', '🚌'], ['M au e r', '🧱'], ['D o s e', '🥫'], ['W a l d', '🌲'], ['R a d', '🛞'], ['E r* d e', '🌍'],
  ];
  // 낱말 끝: -e / -er / -el (학교: Wolke → Wolker, Kamel 끝에 글자 하나 더)
  const ENDUNG = {
    e: [['Wolke', '☁️'], ['Rakete', '🚀'], ['Tomate', '🍅'], ['Rose', '🌹'], ['Nase', '👃'], ['Sonne', '☀️'], ['Ente', '🦆'], ['Torte', '🎂'],
      ['Tasse', '☕'], ['Eule', '🦉'], ['Birne', '🍐'], ['Gurke', '🥒'], ['Kerze', '🕯️'], ['Löwe', '🦁'], ['Banane', '🍌'], ['Melone', '🍉'], ['Raupe', '🐛'], ['Dose', '🥫'], ['Erde', '🌍']],
    er: [['Tiger', '🐯'], ['Eimer', '🪣'], ['Leiter', '🪜'], ['Teller', '🍽️'], ['Roller', '🛴'], ['Wasser', '💧'], ['Wecker', '⏰'], ['Mauer', '🧱'],
      ['Anker', '⚓'], ['Hammer', '🔨'], ['Feuer', '🔥'], ['Messer', '🔪']],
    el: [['Ampel', '🚦'], ['Kamel', '🐫'], ['Esel', '🫏'], ['Igel', '🦔'], ['Insel', '🏝️'], ['Apfel', '🍎'], ['Löffel', '🥄'], ['Gabel', '🍴'],
      ['Würfel', '🎲'], ['Nudel', '🍝'], ['Pinsel', '🖌️'], ['Vogel', '🐦'], ['Muschel', '🐚'], ['Spiegel', '🪞'], ['Schlüssel', '🔑']],
  };
  const lautOf = raw => raw.split(' ').map(x => ({ l: x.replace('*', ''), leise: x.endsWith('*') }));
  const sylOf = w => w.split('-');
  const wordOf = w => w.replace(/-/g, '');
  const lettersOf = w => [...w.toLowerCase().replace(/[^a-zäöüß]/g, '')];

  const API = { LINES, GLYPHS, group, MIRP, SILBEN, LAUTE, ENDUNG, lautOf, sylOf, wordOf, ANLAUT, REIME, LESEN, arc, cat, plen, resample, resampleN, partial, dtw, traceJudge, freeJudge, placement, normPts, chamfer, isSym, tallyKind, lettersOf, FREE_OK };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else G.CORE = API;
})(typeof window !== 'undefined' ? window : globalThis);
