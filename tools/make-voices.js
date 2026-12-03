// 앱이 말하는 문장을 Piper(오프라인 신경망 음성)로 미리 만들어 voice/ 에 넣음.
// 앱은 이 녹음을 먼저 쓰고, 없는 문장만 기기의 음성(speechSynthesis)으로 읽음.
//
//   node tools/make-voices.js        말이 바뀌었을 때 (바뀐 문장만 새로 만듦)
//   node tools/make-voices.js --all  모두 새로
//
// 필요한 것: uvx (https://docs.astral.sh/uv/), ffmpeg. 음성 모델(약 110 MB)은 처음 한 번 .cache/piper 에 받음.
// 목소리: Thorsten (de_DE-thorsten-high, CC0). Piper(GPL-3.0)는 도구로만 쓰고 앱에 넣지 않음.
//
// 결과: voice/de.json  { bin, clips: { 문장: [시작, 길이] } }
//       voice/de-<해시>.bin  MP3 조각을 이어 붙인 것
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const { execFile, spawnSync } = require('child_process');
const { lines, PRON } = require('./voice-lines.js');

const root = path.join(__dirname, '..');
const cache = path.join(root, '.cache'), clipDir = path.join(cache, 'voice'), wavDir = path.join(cache, 'wav');
const outDir = path.join(root, 'voice');
const MODEL = 'de/de_DE/thorsten/high/de_DE-thorsten-high';
const HF = 'https://huggingface.co/rhasspy/piper-voices/resolve/main';
// length > 1 = 천천히. 아이가 듣는 말이라 조금 느리게, 음절 끊어 말하기는 더 느리게,
// 낱말 하나만 말할 때(Maus, Kuh …)는 모델이 너무 빨리 말하므로 가장 느리게
const SET = { length: 1.1, slow: 1.35, word: 1.5, q: 7, v: 1 };
const sha = s => crypto.createHash('sha1').update(s).digest('hex');
const isWord = (w, t) => new RegExp(`(?<![A-Za-zÄÖÜäöüß])${w}(?![A-Za-zÄÖÜäöüß])`).test(t);

async function model() {
  const dir = path.join(cache, 'piper'), name = MODEL.split('/').pop();
  fs.mkdirSync(dir, { recursive: true });
  for (const ext of ['.onnx', '.onnx.json']) {
    const dst = path.join(dir, name + ext);
    if (fs.existsSync(dst)) continue;
    console.log(`lade ${name}${ext}`);
    const res = await fetch(`${HF}/${MODEL}${ext}`);
    if (!res.ok) throw new Error(`${MODEL}${ext}: HTTP ${res.status}`);
    fs.writeFileSync(dst, Buffer.from(await res.arrayBuffer()));
  }
  return path.join(dir, name + '.onnx');
}
const mp3 = (wav, out) => new Promise((res, rej) => execFile('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', wav,
  '-ac', '1', '-c:a', 'libmp3lame', '-q:a', String(SET.q),
  // 꼬리표·시간 정보 없이 (파일마다 수백 바이트 절약, 다시 만들어도 같은 바이트)
  '-map_metadata', '-1', '-id3v2_version', '0', '-write_xing', '0', '-fflags', '+bitexact', '-flags:a', '+bitexact', out],
  e => e ? rej(e) : res()));

(async () => {
  const L = [...lines()].map(([t, o]) => {
    // 읽을 글: 끝에 문장 부호가 없으면 마침표를 붙임 (모델이 말을 끝맺듯 읽음)
    const it = o.ipa ? { ipa: o.ipa, length: SET.slow }
      : { say: /[.!?:]$/.test(o.say) ? o.say : o.say + '.', length: /\s/.test(o.say) ? SET.length : SET.word };
    const pron = it.say ? Object.fromEntries(Object.entries(PRON).filter(([w]) => isWord(w, it.say))) : {};
    return { t, it, id: sha(JSON.stringify([it, pron, SET.q, SET.v])).slice(0, 16) };
  });
  fs.mkdirSync(clipDir, { recursive: true }); fs.mkdirSync(wavDir, { recursive: true });
  if (process.argv.includes('--all')) for (const f of fs.readdirSync(clipDir)) fs.unlinkSync(path.join(clipDir, f));
  const clip = x => path.join(clipDir, x.id + '.mp3');
  const todo = L.filter(x => !fs.existsSync(clip(x)));
  console.log(`${L.length} Sätze, ${todo.length} neu`);

  if (todo.length) {
    const job = path.join(cache, 'job.json');
    fs.writeFileSync(job, JSON.stringify({ model: await model(), out: wavDir, pron: PRON, items: todo.map(x => ({ id: x.id, ...x.it })) }));
    const r = spawnSync('uvx', ['--from', 'piper-tts', 'python', '-W', 'ignore', path.join(__dirname, 'piper_batch.py'), job], { stdio: 'inherit' });
    if (r.status) { console.error('Piper meldet Fehler (siehe oben).'); process.exit(1); }
    let i = 0;
    await Promise.all(Array.from({ length: 6 }, async () => {
      while (i < todo.length) { const x = todo[i++], wav = path.join(wavDir, x.id + '.wav'); await mp3(wav, clip(x)); fs.unlinkSync(wav); }
    }));
  }

  // 한 파일로 묶기
  const clips = {}, bufs = [];
  let off = 0;
  for (const x of L) { const b = fs.readFileSync(clip(x)); clips[x.t] = [off, b.length]; bufs.push(b); off += b.length; }
  const bin = Buffer.concat(bufs), name = `de-${sha(bin).slice(0, 8)}.bin`;
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(outDir)) if (/^de-\w+\.bin$/.test(f) && f !== name) fs.unlinkSync(path.join(outDir, f));
  fs.writeFileSync(path.join(outDir, name), bin);
  fs.writeFileSync(path.join(outDir, 'de.json'), JSON.stringify({ v: 1, voice: MODEL.split('/').pop(), bin: name, clips }));
  // 더 안 쓰는 조각 지우기
  const keep = new Set(L.map(x => x.id + '.mp3'));
  for (const f of fs.readdirSync(clipDir)) if (!keep.has(f)) fs.unlinkSync(path.join(clipDir, f));
  console.log(`voice/${name}: ${L.length} Sätze, ${(bin.length / 1048576).toFixed(1)} MB`);
})().catch(e => { console.error(e); process.exit(1); });
