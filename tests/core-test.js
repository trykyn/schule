// node tests/core-test.js — 따라쓰기·혼자쓰기 판정이 손글씨 흔들림은 받아 주고 거꾸로/거울 글씨는 잡는지
const C = require('../core.js');
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const jit = (p, a) => C.resample(p, 2).map(q => [q[0] + (rnd() - .5) * a, q[1] + (rnd() - .5) * a]);
// 손으로 쓴 것처럼: 기울이고, 늘이고, 옮기고, 흔들기
function hand(strokes, o) {
  const { sx = 1, sy = 1, sk = 0, dx = 0, dy = 0, j = 3 } = o || {};
  return strokes.map(s => (s.length < 2 ? s : jit(s, j)).map(([x, y]) => [x * sx + (70 - y) * sk + dx, (y - 70) * sy + 70 + dy]));
}
let fail = 0; const bad = m => { fail++; console.log('FAIL', m); };
for (const ch of Object.keys(C.GLYPHS)) {
  const g = C.GLYPHS[ch], S = g.s;
  // 1) 획마다 흔들어서 따라 쓰기 → 모두 통과
  for (let rep = 0; rep < 5; rep++) {
    const done = S.map(() => false);
    for (let i = 0; i < S.length; i++) {
      if (done[i]) continue;
      const ink = S[i].length < 2 ? [[S[i][0][0] + 1, S[i][0][1] - 1], [S[i][0][0] + 2, S[i][0][1]]] : jit(S[i], 5);
      const r = C.traceJudge(ink, S, done);
      if (!r.hit || !r.hit.includes(i)) { bad(`trace ${ch} stroke ${i} rep ${rep} → ${JSON.stringify(r)}`); break; }
      r.hit.forEach(k => done[k] = true);
    }
  }
  // 2) 거꾸로(끝→처음) 쓰면 안 됨 (닫힌 동그라미는 반대로 돌린 것)
  S.forEach((s, i) => {
    if (s.length < 2) return;
    const done = S.map(() => false);
    const r = C.traceJudge(jit(s, 3).reverse(), S, done);
    if (r.hit && r.hit.includes(i)) bad(`reverse accepted ${ch} stroke ${i}`);
  });
  // 3) 혼자 쓰기: 손글씨 모양 → ok, 거울 → mirror (대칭 글자 빼고)
  const forms = [{}, { sx: 1.15, sk: .12, dx: 20, j: 4 }, { sx: .9, sy: 1.1, sk: -.1, dx: 30, dy: 3, j: 5 }];
  forms.forEach((f, k) => {
    const r = C.freeJudge(hand(S, f), ch);
    if (r.shape !== 'ok') bad(`free ${ch} form ${k} → ${r.shape} d=${r.d.toFixed(3)} dm=${r.dm.toFixed(3)}`);
  });
  if (!C.isSym(ch)) {
    const mir = S.map(s => s.map(([x, y]) => [g.x1 + g.x0 - x, y]));
    forms.forEach((f, k) => {
      const r = C.freeJudge(hand(mir, f), ch);
      if (r.shape !== 'mirror') bad(`mirror ${ch} form ${k} → ${r.shape} d=${r.d.toFixed(3)} dm=${r.dm.toFixed(3)}`);
    });
  }
}
// 3b) 바른 모양을 반대 방향으로 써도 ok (방향은 혼자 쓰기에서 안 따짐)
for (const ch of ['e', 's', '2', '3', '6', '9', 'S', 'o']) {
  const r = C.freeJudge(hand(C.GLYPHS[ch].s.map(s => s.slice().reverse()), { sk: .08, j: 4 }), ch);
  if (r.shape !== 'ok') bad('reversed-direction ' + ch + ' → ' + r.shape);
}
// 3c) 거울 글씨는 꼭 잡혀야 하는 것들
for (const ch of ['e', 's', 'a', '2', '3', '5', '6', '9', 'S', 'E', 'r', 'R', 'L', '7', '4', '1']) if (C.isSym(ch)) bad('should not be sym ' + ch);
// 4) 다른 글자를 쓰면 ok가 아니어야
const confuse = [['e', 'o'], ['a', 'o'], ['s', 'e'], ['2', '7'], ['3', '5'], ['6', '0'], ['5', '6'], ['9', '6'], ['m', 'n'], ['r', 'n'], ['E', 'L'], ['R', 'S'], ['M', 'N'], ['t', 'l'], ['1', '7'], ['8', '0'], ['h', 'n'],
  ['w', 'v'], ['v', 'w'], ['W', 'V'], ['V', 'W'], ['w', 'u'], ['v', 'u'], ['c', 'o'], ['o', 'c'], ['c', 'e'], ['e', 'c'], ['k', 'h'], ['f', 't'], ['t', 'f'], ['g', 'q'], ['y', 'v'], ['z', 's'], ['Z', 'S'], ['C', 'O'], ['G', 'C'], ['F', 'E'], ['E', 'F'], ['K', 'X'], ['ä', 'a'], ['ö', 'o'], ['ü', 'u'], ['a', 'ä'], ['j', 'i']];
for (const [want, wrote] of confuse) {
  const r = C.freeJudge(hand(C.GLYPHS[wrote].s, { j: 2 }), want);
  if (r.shape === 'ok') bad(`wrote ${wrote} for ${want} → ok (d=${r.d.toFixed(3)})`);
}
// 4b) b·d·p·q: 짝 글자(거울)를 쓰면 'mirror', 뒤집힌 글자는 ok 아님
for (const [want, wrote] of [['b', 'd'], ['d', 'b'], ['p', 'q'], ['q', 'p']]) for (const f of [{ j: 2 }, { sk: .1, sx: 1.1, j: 4 }]) {
  const r = C.freeJudge(hand(C.GLYPHS[wrote].s, f), want);
  if (r.shape !== 'mirror') bad(`b/d/p/q: wrote ${wrote} for ${want} → ${r.shape}`);
}
for (const [want, wrote] of [['b', 'p'], ['d', 'q'], ['p', 'b'], ['q', 'd'], ['b', 'h'], ['P', 'R'], ['R', 'P'], ['D', 'O'], ['O', 'D'], ['B', 'P'], ['P', 'B'], ['B', 'D'], ['B', 'E']]) {
  const r = C.freeJudge(hand(C.GLYPHS[wrote].s, { j: 2 }), want);
  if (r.shape === 'ok') bad(`wrote ${wrote} for ${want} → ok (d=${r.d.toFixed(3)})`);
}
for (const ch of 'bdpqBDP') if (C.isSym(ch)) bad('should not be sym ' + ch);
// 4c) 음절 낱말
C.SILBEN.forEach(([w]) => { const n = C.sylOf(w).length; if (n < 1 || n > 4 || /--|^-|-$/.test(w)) bad('silben ' + w); });
if (C.SILBEN.length < 40) bad('SILBEN too short ' + C.SILBEN.length);
// 5) 줄 맞춤
const pl = C.freeJudge(hand(C.GLYPHS.e.s, { dy: 14, j: 1 }), 'e').place;
if (pl.base !== 'low') bad('placement low ' + JSON.stringify(pl));
const pq = C.freeJudge(hand(C.GLYPHS.p.s, { j: 1 }), 'p').place;
if (pq.base !== 'ok' || pq.size !== 'ok') bad('placement p ' + JSON.stringify(pq));
const pb = C.freeJudge(hand(C.GLYPHS.e.s, { sy: 2, j: 1 }), 'e').place;
if (pb.size !== 'big') bad('placement big ' + JSON.stringify(pb));
// 6) Strichliste
if (C.tallyKind([[10, 10], [12, 50]]) !== 'v' || C.tallyKind([[0, 50], [50, 10]]) !== 'd' || C.tallyKind([[0, 30], [60, 32]]) !== 'd' || C.tallyKind([[0, 0], [3, 4]]) !== null) bad('tallyKind');
// 7) 운율·첫소리 자료
const seen = new Set();
C.REIME.flat().forEach(([w]) => { if (seen.has(w)) bad('dup rhyme ' + w); seen.add(w); });
console.log(fail ? `${fail} failures` : 'all ok');
process.exit(fail ? 1 : 0);
