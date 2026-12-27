// 앱이 말하는 모든 독일어 문장을 모음 (tools/make-voices.js 와 tests/voice-test.js 가 씀).
//   node tools/voice-lines.js          → 문장 수
//   node tools/voice-lines.js --list   → 문장 모두
//
// · 고정 문장('…')은 소스에서 저절로 찾음.
// · `${…}`가 들어간 문장은 아래에 같은 틀을 한 번 더 적어야 함 — 앱에서 틀을 바꾸면 여기도 바꾸기.
//   (안 맞으면 tests/voice-test.js 가 알려 줌. 녹음이 없는 문장은 앱이 기기 음성으로 읽음.)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const C = require('../core.js');
const read = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');   // Windows 체크아웃(CRLF)에서도 같게
const html = read('index.html');
const SRC = {
  'index.html': html.slice(html.indexOf('<script>\n'), html.lastIndexOf('</script>')),
  'deutsch2.js': read('deutsch2.js'), 'mathe2.js': read('mathe2.js'), 'room.js': read('room.js'), 'ski.js': read('ski.js'),
};
const ALL = Object.values(SRC).join('\n');
const one = (re, s = ALL) => { const m = re.exec(s); if (!m) throw new Error('voice-lines: nicht gefunden: ' + re); return m[1]; };
const all = (re, s = ALL) => [...s.matchAll(re)];
const strs = s => all(/'((?:[^'\\\n]|\\.)*)'/g, s).map(m => m[1]);

/* ───── 소스에서 읽어 오는 이름들 ───── */
const SHAPES = all(/^\s+(\w+): \{ de: '([^']+)', nom: '([^']+)', acc: '([^']+)', ein: '([^']+)', pl: '([^']+)', dat: '([^']+)', ecken: (\d)/gm)
  .map(m => ({ id: m[1], de: m[2], nom: m[3], acc: m[4], ein: m[5], pl: m[6], dat: m[7], ecken: +m[8] }));
const COUNT_DAT = all(/\['[^']+', '[^']+', '([^']+)'\]/g, one(/^const ITEMS = (\[\[.*\]\]);$/m)).map(m => m[1]);
const FARBEN = all(/\['([a-zäöüß]+)', '#/g, one(/^const FARBEN = (.*)$/m)).map(m => m[1]);
const PRAISE = strs(one(/^const praise = \(\) => rnd\((\[.*\])\);$/m));
const TOPICS = all(/^\s+\w+: \{ de: '([^']+)', ko: /gm).map(m => m[1]);
const ACTS = all(/\bact\('\w+', '\w+', '([^']+)'/g).map(m => m[1]);
const INDEF = strs(one(/^\s*const INDEF = \{(.*)\};$/m));
const ROOM = all(/\{ id: '(\w+)', cat: '\w+', slot: '\w+', de: '([^']+)'/g, SRC['room.js']).map(m => ({ id: m[1], de: m[2] }));
const FEM = strs(one(/^\s*const FEM = (\[.*\]);$/m)), ADJ = strs(one(/^\s*const ADJ = (\[.*\]);$/m));
const SLOTS = all(/^\s+\w+: \{ cat: '\w+', box: .*?de: '([^']+)'/gm, SRC['room.js']).map(m => m[1]);
const CATS = all(/\['\w+', '([^']+)', '[^']*'\]/g, one(/^\s*const CATS = (.*)$/m)).map(m => m[1]);
for (const [n, a, min] of [['SHAPES', SHAPES, 4], ['COUNT_DAT', COUNT_DAT, 8], ['FARBEN', FARBEN, 4], ['PRAISE', PRAISE, 3], ['TOPICS', TOPICS, 8], ['ACTS', ACTS, 20], ['INDEF', INDEF, 3], ['ROOM', ROOM, 20], ['SLOTS', SLOTS, 6], ['CATS', CATS, 3]])
  if (a.length < min) throw new Error(`voice-lines: ${n} nur ${a.length} gefunden`);

/* ───── index.html 의 작은 도우미와 같은 것 ───── */
const spoken = ch => /\d/.test(ch) ? `die ${ch}` : ch === ch.toLowerCase() ? `das kleine ${ch.toUpperCase()}` : `das große ${ch}`;
const spokenQ = ch => /\d/.test(ch) ? `Welche ${ch}` : ch === ch.toLowerCase() ? `Welches kleine ${ch.toUpperCase()}` : `Welches große ${ch}`;
const likeName = c => /\d/.test(c) ? `eine ${c}` : c === c.toLowerCase() ? `ein kleines ${c.toUpperCase()}` : `ein großes ${c}`;
const und = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} und ${a[a.length - 1]}` : a[0];
const PLU = strs(one(/^\s*const PLU = (\[.*\]);/m));
const ein = x => PLU.includes(x.id) ? x.de : (FEM.includes(x.id) ? 'Eine ' : 'Ein ') + (ADJ.includes(x.id) ? x.de[0].toLowerCase() + x.de.slice(1) : x.de);
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// 차례를 지킨 부분집합 (1…max개)
function subsets(a, max) {
  const out = [];
  (function go(i, cur) { if (cur.length) out.push(cur); if (cur.length === max) return; for (let j = i; j < a.length; j++) go(j + 1, [...cur, a[j]]); })(0, []);
  return out;
}

/* ───── 발음 ─────
   음성 모델의 사전(espeak)이 틀리게 읽는 낱말. 값은 espeak 식 IPA. */
const PRON = {
  Davin: 'dˈɑːvɪn',
  Rakete: 'rakˈeːtə', Giraffe: 'ɡɪrˈafə', Ananas: 'ˈananas', Ameise: 'ˈɑːmaɪzə', Zebra: 'tsˈeːbrɑː', Papagei: 'pɑpɑɡˈaɪ',
  Lama: 'lˈɑːmɑː', Mama: 'mˈamɑː', Hubschrauber: 'hˈuːpʃraʊbɜ', Fuchs: 'fˈʊks', Ochse: 'ˈɔksə', Uhu: 'ˈuːhuː',
  Erdbeere: 'ˈeːɾtbeːrə', Marienkäfer: 'marˈiːənkˌɛːfɜ', Leopard: 'leːoːpˈaɾt', Olive: 'olˈiːvə', Orange: 'orˈaŋʒə',
  Pinguin: 'pˈɪŋɡuiːn', Radio: 'rˈɑːdɪʲoː', Regenbogen: 'rˈeːɡənbˌoːɡən', Blumen: 'blˈuːmən', Sonnenblume: 'zˈɔnənblˌuːmə',
  Strichliste: 'ʃtrˈɪçlˌɪstə', Nagel: 'nˈɑːɡəl', nacheinander: 'nɑːxaɪnˈandɜ', untersten: 'ˈʊntɜstən', wiederholt: 'viːdɜhˈoːlt',
  Ups: 'ˈʊps', Juhu: 'juhˈuː', Geobrett: 'ɡˈeːoːbrˌɛt', Geometrische: 'ɡˌeːoːmˈeːtrɪʃə',
  Käsebett: 'kˈɛːzəbˌɛt', Käsebild: 'kˈɛːzəbˌɪlt', Käsekette: 'kˈɛːzəkˌɛtə', Bücherregal: 'bˈyːçɜreːɡˌɑːl',
  Spielzeugkiste: 'ʃpˈiːltsɔøkkˌɪstə', Spielzeugregal: 'ʃpˈiːltsɔøkreːɡˌɑːl', Laterne: 'latˈɛɾnə', Partyhut: 'pˈɑːɾtiːhˌuːt',
  Punkteteppich: 'pˈʊŋktətˌɛpɪç', Weihnachtsbaum: 'vˈaɪnaxtsbˌaʊm', Weihnachtsstern: 'vˈaɪnaxtsʃtˌɛɾn', Weihnachtsmütze: 'vˈaɪnaxtsmˌʏtsə',
  Schneefenster: 'ʃnˈeːfˌɛnstɜ', Adventskranz: 'atvˈɛntskrˌants', Rentiergeweih: 'rˈɛntiːɾɡəvˌaɪ', Advent: 'atvˈɛnt', Schneemann: 'ʃnˈeːmˌan',
  Skiberg: 'ʃˈiːbˌɛɾk', Skisachen: 'ʃˈiːzˌaxən', Skilift: 'ʃˈiːlˌɪft', Skihütte: 'ʃˈiːhˌʏtə', Skihelm: 'ʃˈiːhˌɛlm', Skibrille: 'ʃˈiːbrˌɪlə', Ski: 'ʃˈiː',
  Iglu: 'ˈiːɡluː', Lagerfeuer: 'lˈɑːɡɜfˌɔøɜ', Heißluftballon: 'hˈaɪslʊftbalˌɔŋ', Spiegelverkehrt: 'ʃpˈiːɡəlfɜkˌeːɾt', spiegelverkehrt: 'ʃpˈiːɡəlfɜkˌeːɾt', Zauberstab: 'tsˈaʊbɜʃtˌɑːp', Weggeräumt: 'vˈɛkɡərˌɔømt',
};
// 음절로 끊어 말하기 ('Ba, na, ne'): 음절마다 또렷하게, 끝의 -e/-er/-el 은 낱말에서처럼 약하게
const SYL = {
  'Ma-ma': 'mˈa mˈɑː', 'O-ma': 'ˈoː mˈɑː', 'Ro-se': 'rˈoː zə', 'Lö-we': 'lˈøː və', 'Na-se': 'nˈɑː zə', 'Ho-se': 'hˈoː zə', 'Ha-se': 'hˈɑː zə',
  'E-sel': 'ˈeː zəl', 'La-ma': 'lˈɑː mˈɑː', 'Son-ne': 'zˈɔn nə', 'En-te': 'ˈɛn tə', 'Tas-se': 'tˈas sə', 'Rat-te': 'rˈat tə',
  'Ei-mer': 'ˈaɪ mɜ', 'Lei-ter': 'lˈaɪ tɜ', 'Rol-ler': 'rˈɔl lɜ', 'Tel-ler': 'tˈɛl lɜ', 'In-sel': 'ˈɪn zəl', 'Ba-na-ne': 'bˈɑ nˈɑː nə',
  'Sa-lat': 'zˈɑ lˈɑːt', 'Ap-fel': 'ˈap fəl', 'Bir-ne': 'bˈɪɾ nə', 'Dra-che': 'drˈɑ xə', 'Ti-ger': 'tˈiː ɡɜ', 'Pin-sel': 'pˈɪn zəl',
  'To-ma-te': 'tˈoː mˈɑː tə', 'Ra-ke-te': 'rˈɑ kˈeː tə', 'A-mei-se': 'ˈɑː mˈaɪ zə', 'Gi-raf-fe': 'ɡˈɪ rˈaf fə', 'Ze-bra': 'tsˈeː brˈɑː',
  'Zi-tro-ne': 'tsˈɪ trˈoː nə', 'Te-le-fon': 'tˈeː lˈeː fˈoːn', 'E-le-fant': 'ˈeː lˈeː fˈant', 'Me-lo-ne': 'mˈeː lˈoː nə', 'Schne-cke': 'ʃnˈɛ kə',
  'Pa-pa-gei': 'pˈɑ pˈɑ ɡˈaɪ', 'Kro-ko-dil': 'krˈoː kˈoː dˈiːl', 'A-na-nas': 'ˈɑ nˈɑ nˈas', 'Hub-schrau-ber': 'hˈuːp ʃrˈaʊ bɜ',
  'Was-ser': 'vˈas sɜ', 'Wol-le': 'vˈɔl lə', 'Wol-ke': 'vˈɔl kə', 'We-cker': 'vˈɛ kɜ',
  'Au-to': 'ˈaʊ toː', 'Eu-le': 'ˈɔø lə', 'Mau-er': 'mˈaʊ ɜ', 'Tor-te': 'tˈɔɾ tə', 'Ka-mel': 'kˈa mˈeːl', 'Am-pel': 'ˈam pəl', 'Do-se': 'dˈoː zə', 'Er-de': 'ˈeːɾ də', 'Ra-di-o': 'rˈɑː diː oː',
};

function lines() {
  const L = new Map();   // 앱이 say()에 넘기는 글 → { say: 읽을 글 } 또는 { ipa: 발음 그대로 }
  const add = (t, o) => { if (!L.has(t)) L.set(t, o || { say: t }); };

  // 1) 고정 문장: 소스의 '…' 가운데 문장처럼 생긴 것 모두
  for (const s of strs(ALL)) if (/^[A-ZÄÖÜ]/.test(s) && /[.!?:]$/.test(s) && !/[<>{}=\\ㄱ-힝]/.test(s) && s.length < 220) add(s);

  // 2) 낱말
  const words = new Set();
  Object.values(C.ANLAUT).flat().forEach(x => words.add(x[0]));
  C.REIME.flat().forEach(x => words.add(x[0]));
  C.LESEN.forEach(x => words.add(x[0]));
  C.SILBEN.forEach(x => words.add(C.wordOf(x[0])));
  C.LAUTE.forEach(x => words.add(C.lautOf(x[0]).map(y => y.l).join('')));
  Object.values(C.ENDUNG).flat().forEach(x => words.add(x[0]));
  words.forEach(w => add(w));
  for (const [l, ws] of Object.entries(C.ANLAUT)) {
    add(`Was fängt mit ${l.toUpperCase()} an?`);
    for (const [w] of ws) { add(`Womit fängt ${w} an?`); add(`${w} fängt mit ${l.toUpperCase()} an.`); }
  }
  C.REIME.flat().forEach(([w]) => add(`Was reimt sich auf ${w}?`));
  for (const [raw] of C.SILBEN) {
    const w = C.wordOf(raw), syl = C.sylOf(raw), n = syl.length;
    add(`${w} hat ${n === 1 ? 'eine Silbe' : n + ' Silben'}:`);
    if (n > 1) {
      if (!SYL[raw]) throw new Error(`voice-lines: SYL fehlt für ${raw}`);
      if (SYL[raw].split(' ').length !== n) throw new Error(`voice-lines: SYL ${raw} hat falsche Silbenzahl`);
      add(syl.join(', '), { ipa: SYL[raw].split(' ').join(', ') + '.' });
    }
  }
  range(2, 4).forEach(n => add(`${n} Silben!`));
  for (const [raw] of C.LAUTE) { const ls = C.lautOf(raw); add(`${ls.map(y => y.l).join('')} hat ${ls.length} Laute.`); }

  // 3) 글자·숫자
  for (const l of 'abcdefghijklmnopqrstuvwxyzäöü') {
    const U = l.toUpperCase();
    add(`Finde alle ${U} in dem Wort:`); add(`Finde das kleine ${U}.`); add(`Finde das große ${U}.`);
  }
  for (const ch of Object.keys(C.GLYPHS)) {
    add(`${spokenQ(ch)} ist richtig herum?`); add(`${spoken(ch)}. Schau zu!`);
    add(`Jetzt alleine: ${spoken(ch)}. Schreib ${/\d/.test(ch) ? 'sie' : 'es'} auf die Linie.`);
    add(`Schreib ${spoken(ch)}.`); add(`Schreib ${spoken(ch)} aus dem Kopf.`); add(`Das sieht aus wie ${likeName(ch)}.`);
    if (!/\d/.test(ch)) {
      const zahl = C.GLYPHS[ch].w > 38 ? 'drei' : 'vier';
      add(`Schreib ${spoken(ch)} ${zahl}mal auf die Linie.`);
      add(`Schreib ${zahl} ${ch === ch.toLowerCase() ? 'kleine' : 'große'} ${ch.toUpperCase()}.`);
    }
  }
  for (const z of ['drei', 'vier']) add(`Es sollen nur ${z} sein. Tippe auf Löschen und schreib die Zeile noch einmal.`);
  range(2, 3).forEach(k => add(`Es fehlen noch ${k}.`));
  for (const U of 'BDPQ') { add(`Wo ist das kleine ${U}?`); add(`Tippe alle kleinen ${U} an.`); add(`Das ist ein kleines ${U}.`); }

  // 4) 도형·줄 긋기
  for (const s of SHAPES) {
    add(s.de); add(`Tippe auf ${s.acc}.`); add(`Das ist ${s.ein}.`); add(`Wie viele Ecken hat ${s.nom}?`);
    if (s.ecken) add(`${s.ecken} Ecken!`);
    add(`Tippe alle ${s.pl} an.`); add(`Wie viele ${s.pl} siehst du?`); add(`Ein ${s.de}!`);
    range(2, 5).forEach(k => add(`${k} ${s.pl}!`));
    FARBEN.forEach(f => add(`${s.pl} ${f}`));
  }
  FARBEN.forEach(f => add(f));
  INDEF.forEach(x => add(`Spanne ${x}.`));
  subsets(SHAPES.map(s => s.dat), 4).forEach(a => add(`Bei den ${und(a)} stimmt es noch nicht.`));
  subsets(COUNT_DAT, 3).forEach(a => add(`Bei den ${und(a)} stimmt es noch nicht.`));
  range(2, 25).forEach(n => add(`Da fehlen noch ${n} Formen.`));
  range(3, 14).forEach(n => { add(`Mach eine Strichliste für die Zahl ${n}.`); add(`${n} Striche.`); });
  add('Da ist noch kein Strich.'); add('Das ist erst ein Strich.');
  range(2, 30).forEach(k => add(`Das sind ${k}.`));

  // 5) 수·셈
  range(0, 20).forEach(n => add(`${n}!`));
  for (const n of range(1, 20)) {
    add(`Welche Zahl kommt vor ${n}?`); add(`Vor ${n} kommt ${n - 1}.`); add(`Welche Zahl kommt direkt vor ${n}?`);
    if (n < 20) { add(`Welche Zahl kommt nach ${n}?`); add(`Nach ${n} kommt ${n + 1}.`); add(`Welche Zahl kommt direkt nach ${n}?`); }
  }
  for (const a of range(1, 20)) for (const b of range(1, 20)) add(a === b ? `${a} ist gleich ${b}.` : `${a} ist ${a < b ? 'kleiner' : 'größer'} als ${b}.`);
  for (const R of range(3, 10)) {
    add(`Das ist das Zahlenhaus mit der ${R} auf dem Dach.`);
    for (const b of range(0, R)) { add(`Welche Zahl und ${b} sind zusammen ${R}?`); add(`${b} und welche Zahl sind zusammen ${R}?`); }
  }
  for (const x of range(0, 10)) for (const y of range(0, 10)) add(`${x} und ${y} sind zusammen ${x + y}.`);
  for (const a of range(1, 9)) for (const b of range(1, 10 - a)) {
    add(`Wie viel ist ${a} plus ${b}?`); add(`${a} plus ${b} ist ${a + b}.`); add(`Und ${b} plus ${a} ist auch ${a + b}!`);
    add(`${a} plus wie viel ist ${a + b}?`);
  }
  for (const a of range(2, 10)) for (const b of range(1, a - 1)) { add(`Wie viel ist ${a} minus ${b}?`); add(`${a} minus ${b} ist ${a - b}.`); }
  // 10까지 맞는 수 찾기 (Passende Zahlen: □ < 5, 4 < ___)
  for (const n of range(0, 10)) for (const w of ['kleiner', 'größer']) {
    add(`Kästchen ist ${w} als ${n}.`); add(`${n} ist ${w} als Kästchen.`);
    add(`Welche Zahlen sind ${w} als ${n}?`); add(`Alle diese Zahlen sind ${w} als ${n}.`);
  }
  for (const a of range(0, 10)) for (const b of range(0, 10)) {
    if (a !== b) add(`${a} ist ${a < b ? 'kleiner' : 'größer'} als ${b}.`);
    if (!(a < b)) add(`${a} ist nicht kleiner als ${b}.`);
    if (!(a > b)) add(`${a} ist nicht größer als ${b}.`);
  }
  range(0, 10).forEach(x => add(`Die ${x} passt nicht.`));
  // Wegnehmen (작은 수 빼기, 0도)
  for (const a of range(1, 6)) for (const b of range(0, a)) { add(`Wie viel ist ${a} minus ${b}?`); add(`${a} minus ${b} ist ${a - b}.`); }
  range(1, 6).forEach(b => add(`Streiche ${b} durch.`));

  // 6) 이름들
  TOPICS.forEach(t => add(t));
  ACTS.forEach(t => add(t, { say: t === 'b d p q' ? 'B, D, P, Q.' : t }));
  PRAISE.forEach(t => add(t));

  // 7) Mimi 방
  ROOM.forEach(x => add(`${ein(x)}!`));
  SLOTS.forEach(s => add(`${s}.`));
  CATS.forEach(c => add(c));
  range(2, 20).forEach(n => { add(`Das kostet ${n} Stück Käse.`); add(`Dir fehlen noch ${n} Stück Käse.`); });
  range(2, 40).forEach(n => add(`Du hast ${n} Stück Käse.`));

  return L;
}

module.exports = { lines, PRON, SYL, SRC };
if (require.main === module) {
  const L = lines();
  if (process.argv.includes('--list')) for (const [t, o] of L) console.log(o.ipa ? `${t}\t[[${o.ipa}]]` : o.say === t ? t : `${t}\t→ ${o.say}`);
  console.log(`${L.size} Sätze`);
}
