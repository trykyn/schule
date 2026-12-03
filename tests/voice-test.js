// node tests/voice-test.js — 앱이 말하는 문장과 녹음 목록(tools/voice-lines.js, voice/de.json)이 맞는지
//  1) 소스의 `…${…}…` 문장 틀마다 voice-lines.js 에 같은 틀이 있는지 (틀을 바꾸고 목록을 안 고친 것을 잡음)
//  2) voice/de.json 이 지금 목록과 같은지 (make-voices.js 를 다시 안 돌린 것을 잡음)
const fs = require('fs'), path = require('path');
const { lines, SRC } = require('../tools/voice-lines.js');
let fail = 0; const bad = m => { fail++; console.log('FAIL', m); };

const L = lines(), keys = [...L.keys()];

// 말하지 않고 화면에만 쓰는 틀
const DISPLAY_ONLY = [
  'Tippe alle ${U} und ${l} an.',
  'Finde die ${k} falschen!',
];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// `…${…}…` → 정규식 (${…} 자리는 아무 글)
function toRegex(t) {
  let out = '', i = 0;
  while (i < t.length) {
    if (t[i] === '$' && t[i + 1] === '{') {
      let d = 1; i += 2;
      while (i < t.length && d) { if (t[i] === '{') d++; else if (t[i] === '}') d--; i++; }
      out += '(.+?)';
    } else out += esc(t[i++]);
  }
  return new RegExp('^' + out + '$');
}
let checked = 0;
for (const [file, src] of Object.entries(SRC)) {
  for (const m of src.matchAll(/`((?:[^`\\]|\\.)*)`/g)) {
    const t = m[1];
    if (!t.includes('${') || /[<>=;#\nㄱ-힝]/.test(t.replace(/\$\{[^}]*\}/g, ''))) continue;
    if (!/^(?:[A-ZÄÖÜ]|\$\{)/.test(t) || !/[.!?:]$/.test(t) || DISPLAY_ONLY.includes(t)) continue;
    checked++;
    const re = toRegex(t);
    if (!keys.some(k => re.test(k))) bad(`${file}: keine Aufnahme für die Vorlage \`${t}\` — in tools/voice-lines.js nachtragen`);
  }
}
if (checked < 40) bad(`nur ${checked} Vorlagen gefunden — stimmt die Suche noch?`);

const idx = path.join(__dirname, '..', 'voice', 'de.json');
if (!fs.existsSync(idx)) bad('voice/de.json fehlt — node tools/make-voices.js');
else {
  const j = JSON.parse(fs.readFileSync(idx, 'utf8')), have = new Set(Object.keys(j.clips));
  const missing = keys.filter(k => !have.has(k)), extra = [...have].filter(k => !L.has(k));
  if (missing.length) bad(`${missing.length} Sätze ohne Aufnahme (z. B. „${missing[0]}“) — node tools/make-voices.js`);
  if (extra.length) bad(`${extra.length} Aufnahmen, die niemand mehr braucht (z. B. „${extra[0]}“) — node tools/make-voices.js`);
  const bin = path.join(__dirname, '..', 'voice', j.bin);
  if (!fs.existsSync(bin)) bad(`voice/${j.bin} fehlt`);
  else {
    const size = fs.statSync(bin).size, end = Math.max(...Object.values(j.clips).map(c => c[0] + c[1]));
    if (end !== size) bad(`voice/${j.bin} ist ${size} Bytes, de.json erwartet ${end}`);
  }
}
console.log(fail ? `${fail} Fehler` : `voice ok (${keys.length} Sätze, ${checked} Vorlagen geprüft)`);
process.exit(fail ? 1 : 0);
