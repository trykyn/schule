# Piper 로 여러 문장을 한 번에 WAV 로 만듦 (모델을 한 번만 읽음). tools/make-voices.js 가 부름.
#   uvx --from piper-tts python tools/piper_batch.py job.json
# job.json: { model, out, pron: {낱말: ipa}, items: [{ id, length, say } | { id, length, ipa }] }   (length > 1 = 천천히)
#   --words: 만들지 않고, 문장에 나오는 낱말마다 모델이 읽는 발음(IPA)만 찍음
import json, re, sys, wave, warnings

warnings.filterwarnings("ignore")
import numpy as np
from piper import PiperVoice, SynthesisConfig

job = json.load(open(sys.argv[1], encoding="utf-8"))
voice = PiperVoice.load(job["model"])
SR = voice.config.sample_rate
STRESS = "ˈˌ"
known = set(voice.config.phoneme_id_map)


def phon(text):
    return ["".join(s) for s in voice.phonemize(text) if s]


def bare(s):
    return "".join(c for c in s if c not in STRESS)


# 낱말 → (모델이 읽는 발음에서 강세를 뺀 것, 바른 발음)
pron = {w: (bare(phon(w)[0]), ipa) for w, ipa in job.get("pron", {}).items()}


def fix(s, text, hits):
    """문장 발음 s 안에서 틀리게 읽는 낱말을 바른 발음으로 바꿈"""
    for w, (bad, good) in pron.items():
        if w not in text:
            continue
        start = 0
        while True:
            idx = [i for i, c in enumerate(s) if c not in STRESS]
            flat = "".join(s[i] for i in idx)
            k = flat.find(bad, start)
            if k < 0:
                break
            end = k + len(bad)
            edge = (k == 0 or not flat[k - 1].isalpha()) and (end == len(flat) or not flat[end].isalpha())
            if not edge:
                start = k + 1
                continue
            a, b = idx[k], idx[end - 1] + 1
            while a > 0 and s[a - 1] in STRESS:
                a -= 1
            s = s[:a] + good + s[b:]
            hits.add(w)
            start = k + len(bare(good))
    return s


def sentences(item):
    if "ipa" in item:
        return [item["ipa"]]
    text, hits = item["say"], set()
    out = [fix(s, text, hits) for s in phon(text)]
    for w in pron:
        if w not in hits and re.search(rf"(?<![A-Za-zÄÖÜäöüß]){w}(?![A-Za-zÄÖÜäöüß])", text):
            print(f"Aussprache nicht ersetzt: {w} in {text!r} {out}", file=sys.stderr)
    return out


if "--words" in sys.argv:
    seen = {}
    for it in job["items"]:
        if "say" not in it:
            continue
        for w in re.findall(r"[A-Za-zÄÖÜäöüß’]+|\d+", it["say"]):
            if w not in seen:
                seen[w] = fix(phon(w)[0], w, set())
    for w in sorted(seen, key=str.lower):
        print(f"{w}\t{seen[w]}")
    sys.exit(0)


def tidy(a):
    """앞뒤 조용한 부분을 자르고, 크기를 -2 dB 로 맞추고, 끝에 짧은 여유"""
    peak = float(np.max(np.abs(a))) if len(a) else 0.0
    if peak < 1e-6:
        return np.zeros(int(SR * 0.1), dtype=np.float32)
    a = a / peak
    loud = np.nonzero(np.abs(a) > 0.012)[0]
    a = a[max(0, loud[0] - int(SR * 0.01)) : min(len(a), loud[-1] + int(SR * 0.06))]
    a = a * 10 ** (-2 / 20)
    n = int(SR * 0.005)
    a[:n] *= np.linspace(0, 1, n)
    m = int(SR * 0.03)
    a[-m:] *= np.linspace(1, 0, m)
    return np.concatenate([a, np.zeros(int(SR * 0.06), dtype=np.float32)]).astype(np.float32)


gap = np.zeros(int(SR * 0.16), dtype=np.float32)
bad = 0
for n, it in enumerate(job["items"]):
    cfg = SynthesisConfig(length_scale=it.get("length", 1.0))
    parts = []
    for s in sentences(it):
        ph = list(s)
        miss = [c for c in ph if c not in known]
        if miss:
            bad += 1
            print(f"unbekannte Laute {miss} in {it.get('say') or it.get('ipa')!r}", file=sys.stderr)
        a = voice.phoneme_ids_to_audio(voice.phonemes_to_ids(ph), cfg)
        if parts:
            parts.append(gap)
        parts.append(np.asarray(a, dtype=np.float32).reshape(-1))
    a = tidy(np.concatenate(parts))
    with wave.open(f"{job['out']}/{it['id']}.wav", "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(SR)
        f.writeframes((np.clip(a, -1, 1) * 32767).astype("<i2").tobytes())
    if n % 100 == 99:
        print(f"{n + 1}/{len(job['items'])}", flush=True)
sys.exit(1 if bad else 0)
