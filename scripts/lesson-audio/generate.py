"""Record a guide lesson's narration with the free Kokoro voice model.

Setup (once per machine, all free, no API key):
  python3 -m venv venv && ./venv/bin/pip install kokoro-onnx soundfile
  npm pack kokoro-q8-shards kokoro-local-runtime   (weights + voices; Hugging Face may be blocked)
  cat package/kokoro-q8.part{0..5}.bin > model_q8.onnx
    sha256 must be fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478
  vocab: kokoro_onnx/config.json "vocab" (inside the kokoro-onnx wheel) saved as vocab.json
  voices: package/voices/<name>.bin from kokoro-local-runtime

Run:
  node scripts/lesson-audio/dump.mjs src/data/guides/<cert>/lessons/<file>.js > lesson.json
  ./venv/bin/python -I scripts/lesson-audio/generate.py lesson.json <model dir> <public out dir> <audio module .js> heart,michael

Each beat becomes <out>/<voice>/<sceneId>-<beatIdx>.mp3. The module records, per voice and beat,
a hash of the caption text, the clip length and the start time of every caption word, so the
player highlights in step with the voice and ignores a clip whose caption text has changed.
"""
import json, re, subprocess, sys, tempfile, os
import numpy as np, soundfile as sf, onnxruntime as ort
from kokoro_onnx.tokenizer import Tokenizer

SR = 24000
VOICES = {'heart': ('af_heart', 'Heart'), 'michael': ('am_michael', 'Michael')}
SPOKEN = [
    (r'\bVLANs\b', 'vee-lans'), (r'\bVLAN\b', 'vee-lan'),
    (r'\bBPDUs\b', "B P D U's"), (r'\bB P D Us\b', "B P D U's"),
    (r'\bPoE\b', 'P O E'), (r'\bLACP\b', 'L. A. C. P.'),
    (r'\bTCP/IP\b', 'T C P I P'), (r'\bOSI\b', 'O S I'), (r'\bIPv4\b', 'I P version four'), (r'\bIPv6\b', 'I P version six'), (r'\bMAC\b', 'mack'), (r'\bDEC\b', 'Deck'), (r'\bARP\b', 'arp'), (r'\bSYN\b', 'sin'), (r'\bACK\b', 'ack'), (r'\bA to F\b', 'eh to F'), (r'\bIDS\b', 'I D S'), (r'\bIPS\b', 'I P S'), (r'\bQoS\b', 'Q O S'), (r'\bEF\b', 'E F'), (r'\bSQL\b', 'S Q L'), (r'\bSSL\b', 'S S L'), (r'\bTLS\b', 'T L S'), (r'\bOUI\b', 'O U I'), (r'\bFIN\b', 'fin'), (r'\bIPsec\b', 'I P sec'),
    (r'\bIaaS\b', 'eye-as'), (r'\bPaaS\b', 'pass'), (r'\bSaaS\b', 'sass'), (r'\bNaaS\b', 'nass'), (r'\bNAT\b', 'nat'), (r'\bWAN\b', 'wan'),
    # 1.5 (checked with Tokenizer().phonemize in context): 802.x names read "eight hundred two point three", "ax" as
    # "axe" and a bare letter A as "uh"; coax read "kokes", ST "saint", OM "om", DAC switched between "dack" and D-A-C
    (r'\b802\.(\d+)([a-z]{0,2})\b', lambda m: 'eight oh two dot ' + {'3': 'three', '11': 'eleven'}.get(m.group(1), m.group(1)) + ''.join(' ' + ('eh' if c == 'a' else c.upper()) for c in m.group(2))),
    (r'\bthe A and the A C\b', 'the eh and the eh C'), (r'\bax starts with an A\b', 'eh X starts with an eh'),
    (r'\bposition A\b', 'position eh'), (r'\ba for augmented\b', 'eh for augmented'),
    (r'BASE-ER\b', 'BASE E R'), (r'\bAOC\b', 'eh O C'), (r'\bDACs\b', 'dacks'), (r'\bDAC\b', 'dack'), (r'\beSIM\b', 'ee-sim'),
    (r'\bST\b', 'S T'), (r'\bOM(\d)\b', r'O M \1'), (r'\bOS(\d)\b', r'O S \1'), (r'\bOFNP\b', 'O F N P'), (r'\bSANs\b', 'sans'),
    (r"\bGEO's\b", "geo's"), (r'\bLEO\b', 'lee-oh'), (r'\bCompTIA\b', 'comp-tee-uh'), (r'\bcoax\b', 'co-ax'), (r'\btwinaxial\b', 'twin axial'),
    # 1.6 (checked in context): "a LAN around" read L-A-N, WANs W-A-N-s, 2911 as "two thousand…", intf as one syllable,
    # /30s as "thirty z", SPOF "spahf", ECMP "ekmp"
    (r'\bLANs\b', 'lans'), (r'\bLAN\b', 'lan'), (r'\bWANs\b', 'wans'), (r'\b2911\b', 'twenty-nine eleven'),
    (r'\bLocal intf\b', 'local interface'), (r'/30s\b', 'slash thirties'), (r'\bSPOF\b', 'S P O F'), (r'\bECMP\b', 'E C M P'),
    (r'\bA, B, C, and D\b', 'eh, B, C, and D'), (r'\bThe A to B\b', 'The eh to B'), (r'\bBuilding A\b', 'Building eh'),
    (r'\bFas 0/(\d)\b', r'fast ethernet zero slash \1'), (r'\bGig and Fas\b', 'gig and fass'),
    (r'\bIANA\b', 'eye-anna'), (r'\bIMAP\b', 'eye-map'), (r'\bSIP\b', 'sip'), (r'\bGRE\b', 'G R E'), (r'\bIKE\b', 'ike'), (r'\bAH\b', 'eh aitch'), (r'\bESP\b', 'E S P'), (r'\bIGMP\b', 'I G M P'), (r'\bVoIP\b', 'voyp'),
    # 1.7 (checked in context): "class A" / "Host A" read the article "uh", ANDs lost its s, RFC1918 read "nineteen
    # hundred eighteen", OSPF came out as one garbled word
    (r'\b([Cc]lass|Host) A\b', r'\1 eh'), (r'\bA is huge\b', 'eh is huge'), (r'\bA was slash\b', 'eh was slash'), (r'\bA was huge\b', 'eh was huge'), (r'\bA is slash\b', 'eh is slash'),
    (r'\bANDs\b', 'ands'), (r'\bANDed\b', 'anded'), (r'\bRFC1918\b', 'R F C nineteen eighteen'), (r'\bOSPF\b', 'O S P F'),
    (r'(?<=\b[A-Z] )A(?= [A-Z]\b)', 'eh'),
    (r'\b(PC|computer|Staff|Exam|switch|port) A\b', r'\1 eh'),
    (r'\b(to|from|where|reach|reaches|know|knows|for) A\b', r'\1 eh'),
    (r'(^|[.!?:]\s+)A (lives|sends|replies|is on|and B|can|can\'t|gets)\b', r'\1eh \2'),
    # 1.8 (checked in context): hex letter A read as the article "uh"; PoP spelled P-O-P-S; SASE must sound like the
    # "sassy" the narration promises (first mention spelled); EVPN / ICMPv6 garbled; NAT64 read two ways
    (r'\bVM-A\b', 'V M eh'), (r'\bcustomers?, A and B\b', lambda m: m.group(0).replace(' A and', ' eh and')),
    (r'\bcustomer A\b', 'customer eh'), (r'\bA is ten\b', 'eh is ten'), (r'\bthe A lands\b', 'the eh lands'),
    (r'(?<=, )A(?=[,:.])', 'eh'), (r'\bis A:', 'is eh:'), (r'\bA(?= (?:B|six|four)\b)', 'eh'),
    (r'\b(zero|one|two|three|four|five|six|seven|eight|nine|E) A\b', r'\1 eh'),
    (r'\ban A record\b', 'an eh record'), (r'\bquad-A\b', 'quad eh'),
    (r'\bPoPs\b', 'pops'), (r'\bPoP\b', 'pop'), (r'\bSASE, pronounced\b', 'S A S E, pronounced'), (r'\bSASE\b', 'sassy'),
    (r'\bIaC\b', 'I eh C'), (r'\bFWaaS\b', 'F W eh eh S'), (r'\bipconfig\b', 'I P config'),
    (r'\bCASB\b', 'caz-bee'), (r'\bEVPN\b', 'E V P N'), (r'\bICMPv6\b', 'I C M P version six'), (r'\bNAT64\b', 'nat sixty-four'),
    # 2.1 (checked in context): EIGRP read "eye-gup", IGP/EGP/AS/ABR as words, RIP and VIP switched readings,
    # BldgR2/NewBldg spelled B-L-D-G, "R1's" came out "R one z"
    (r'\bEIGRP\b', 'E I G R P'), (r'\bIGP\b', 'I G P'), (r'\bEGP\b', 'E G P'), (r'\bAS\b', 'eh S'), (r'\bABR\b', 'eh B R'),
    (r'\bVIP\b', 'V I P'), (r'\bRIP\b', 'rip'), (r'\bIS-IS\b', 'I S I S'),
    (r'\bBldgR2\b', 'building R two'), (r'\bNewBldg', 'new building'), (r"\bR1's\b", "R one's"),
    (r'\b(also|PCs|desk) use\b', r'\1 yooz'),
    (r'\bA D for short\b', 'eh D for short'),
    (r'\blives\b', 'livs'),
    # 2.2 (checked in context): device names ending in SW were spelled "S double-you"; DEI read "day", TPID "tee-pid",
    # VID "vid", CoS "co-S", ISL "isle"; plural/possessive acronyms dropped their s (PCs, SVIs, MACs, IDs, LabPC's);
    # lower-case vlan in IOS commands read "vlan"; Po1 is taught as "P O one"
    (r"\bBldgSW2('s)?", r"building switch two\1"), (r"\bBldgSW('s)?", r"building switch\1"),
    (r"\bCoreSW('s)?", r"core switch\1"), (r"\bRogueSW\b", 'rogue switch'), (r"\bSW1('s)?", r'switch one\1'), (r"\bSW2('s)?", r'switch two\1'), (r"\bSW3('s)?", r'switch three\1'),
    (r'\bDEI\b', 'D E I'), (r'\bTPID\b', 'T P I D'), (r'\bVID\b', 'V I D'), (r'\bCoS\b', 'C O S'), (r'\bISL\b', 'I S L'),
    (r"\bPCs\b", "P C's"), (r"\bPC's", "P C's"), (r"(?<=[a-z])PC2's", " P C two's"), (r"(?<=[a-z])PC's", " P C's"),
    (r"\bSVI(s|'s)\b", "S V I's"), (r'\bMACs\b', 'macks'), (r'\bIDs\b', "I D's"),
    (r'\bvlans\b', 'vee-lans'), (r'\bvlan\b', 'vee-lan'), (r'\bPo1\b', 'P O one'),
    (r'\b(I|you|we|they|phones|switches|routers|devices|hosts|people|and|to|optics|points|networks|links|even|never|long|X) use\b', r'\1 yooz'),
    # 2.3 (checked in context): BSSID read "bee-ess-sid" and dropped its plural s, ESSID/ESS/IBSS/LWAP/dBi/OWE as words,
    # CSMA/CA "see-smah", "ac and ax" as "A C and axe", ExamAP once as "exam app", LAP1 spelled L-A-P, ACL "ackle",
    # EAP spelled where the narration teaches "eep", PIN spelled; verb "use(s)" read as the noun "yoos"
    (r"\bBSSIDs\b", "B S S I D's"), (r'\bBSSID\b', 'B S S I D'), (r'\bESSID\b', 'E S S I D'), (r'\bIBSS\b', 'I B S S'), (r'\bESS\b', 'E S S'),
    (r'\bCSMA/CA\b', 'C S M eh, C eh'), (r'\bCSMA/CD\b', 'C S M eh, C D'), (r'\bdBi\b', 'D B I'), (r'\beleven ac and ax\b', 'eleven eh C and eh X'),
    (r"\bExamAP5\b", 'exam AP five'), (r"\bExamAP", 'exam AP'), (r'\bLAP(\d)\b', r'lap \1'), (r'\bLWAP\b', 'L W eh P'),
    (r"\bACLs\b", "eh C L's"), (r'\bACL\b', 'eh C L'), (r'\bEAPoL\b', 'eep-oll'), (r'\bEAP\b', 'eep'), (r'\bOWE\b', 'O W E'), (r'\bPIN\b', 'pin'),
    (r'\buses\b', 'yoozes'), (r'\bax is Wi-Fi\b', 'eh X is Wi-Fi'), (r'\bWireless-N\b', 'wireless N'), (r'\b(tablets|all|sharing|messages|methods) use\b', r'\1 yooz'), (r'\b(rule:|person,) use\b', r'\1 yooz'),
    # chapter 2.4 (physical installations)
    (r"\bIDF-2's", "I D F two's"), (r'\bIDF\b', 'I D F'), (r'\bUPS\b', 'U P S'), (r'\bA is for\b', 'eh is for'),
    (r'\b([Ss])eparate (PDUs|circuits)\b', r'\1epret \2'), (r'\b([Ss])uspect (dirt|a)\b', r'\1uspekt \2'), (r'\b(often|exam,) use\b', r'\1 yooz'),
    (r'\bVA\b', 'V eh'), (r'\bIDF2SW\b', 'I D F two switch'), (r'\bASHRAE\b', 'ash-ray'), (r'\b([Dd])emarc\b', r'\1ee-mark'),
    (r'\bA (feed|side|and B)\b', r'eh \1'), (r'\b(switch|equipment|gear|it|devices|they) live\b', r'\1 liv'), (r'\b[Tt]wo A, (zero|port)\b', r'two eh, \1'),
    # chapter 3.1 (processes and procedures)
    (r'\bEOL\b', 'E O L'), (r'\bEOS\b', 'E O S'), (r'\btwelve use it\b', 'twelve yooz it'),
    (r'\bF A zero\b', 'F eh zero'), (r'\bIPAM\b', 'eye-pam'), (r'\bMOU\b', 'M O U'), (r'\bAUP\b', 'eh U P'),
    (r'\bwith lead\b', 'with led'), (r'\bLead stops\b', 'Led stops'), (r'\babout the lead\b', 'about the led'),
    (r"\bYou'd use\b", "You'd yooz"), (r'\bVendors use\b', 'Vendors yooz'), (r'\bFor those, use\b', 'For those, yooz'), (r'\bjack use\?', 'jack yooz?'),
    (r'\bswitch read its\b', 'switch red its'), (r'\bsomebody read the\b', 'somebody reed the'),
    (r'\bWhich record prevents\b', 'Which reckerd prevents'), (r'\bcopies live\b', 'copies liv'), (r'\band close\.', 'and cloze.'),
]
PAUSE_AFTER = re.compile(r'[,;:—–]$')
SENTENCE_END = re.compile(r'[.!?…]["”’)]*$')


def fnv1a(text):
    h = 0x811C9DC5
    for b in text.encode('utf-8'):
        h = ((h ^ b) * 0x01000193) & 0xFFFFFFFF
    return format(h, '08x')


def spoken(text):
    for pat, rep in SPOKEN:
        text = re.sub(pat, rep, text)
    return text


class Voice:
    def __init__(self, model_dir):
        self.vocab = json.load(open(os.path.join(model_dir, 'vocab.json')))
        self.tok = Tokenizer()
        self.sess = ort.InferenceSession(os.path.join(model_dir, 'model_q8.onnx'), providers=['CPUExecutionProvider'])
        self.dir = model_dir
        self.cache = {}

    def phonemes(self, text):
        if text not in self.cache:
            self.cache[text] = self.tok.phonemize(text, 'en-us')
        return self.cache[text]

    def say(self, text, name):
        ids = [self.vocab[c] for c in self.phonemes(text) if c in self.vocab][:510]
        style = np.fromfile(os.path.join(self.dir, 'voices', f'{name}.bin'), dtype=np.float32).reshape(-1, 1, 256)[len(ids)]
        wav = self.sess.run(None, {'input_ids': np.array([[0, *ids, 0]], dtype=np.int64), 'style': style, 'speed': np.array([1.0], dtype=np.float32)})[0]
        return wav.reshape(-1)


def speech_span(wav, thresh=0.012):
    loud = np.where(np.abs(wav) > thresh)[0]
    if not len(loud):
        return 0, len(wav)
    return max(0, loud[0] - int(0.02 * SR)), min(len(wav), loud[-1] + int(0.04 * SR))


def record_beat(v, say, name):
    words = say.split()
    sentences, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if SENTENCE_END.search(w) or i == len(words) - 1:
            sentences.append(cur)
            cur = []
    pieces, starts, t = [np.zeros(int(0.08 * SR), np.float32)], [0.0] * len(words), 0.08
    for si, idx in enumerate(sentences):
        wav = v.say(spoken(' '.join(words[i] for i in idx)), name)
        a, b = speech_span(wav)
        wav = wav[a:b]
        weights = []
        for i in idx:
            core = re.sub(r'[^\w\'’-]', '', words[i]) or words[i]
            weights.append(max(2, len(v.phonemes(spoken(core)))) + (4 if PAUSE_AFTER.search(words[i]) else 0))
        span = len(wav) / SR
        acc = 0
        for k, i in enumerate(idx):
            starts[i] = t + span * acc / sum(weights)
            acc += weights[k]
        pieces.append(wav)
        t += span
        gap = 0.3 if si < len(sentences) - 1 else 0.35
        pieces.append(np.zeros(int(gap * SR), np.float32))
        t += gap
    audio = np.concatenate(pieces)
    speech = audio[np.abs(audio) > 0.012]
    rms = float(np.sqrt(np.mean(speech ** 2))) if len(speech) else 1
    audio = np.clip(audio * min(0.11 / max(rms, 1e-4), 0.97 / max(1e-4, float(np.max(np.abs(audio))))), -1, 1)
    return audio, [round(s, 2) for s in starts], round(len(audio) / SR, 2)


def main():
    lesson_path, model_dir, out_dir, module_path, voice_ids = sys.argv[1:6]
    lesson = json.load(open(lesson_path))
    v = Voice(model_dir)
    data = {}
    # Reuse a beat's recording when its text hasn't changed (same hash in the existing module) and its mp3 is in out_dir,
    # so adding scenes only records the new lines.
    old = {}
    if os.path.exists(module_path):
        try:
            src = open(module_path).read()
            old = json.loads(src[src.index('{'):src.rindex('}') + 1]).get('beats', {})
        except Exception:
            old = {}
    for vid in voice_ids.split(','):
        name, _ = VOICES[vid]
        os.makedirs(os.path.join(out_dir, vid), exist_ok=True)
        beats = {}
        # Every finished line is also written to progress.jsonl beside the mp3s, so a run that is stopped halfway carries on
        # where it was. The key holds the SPOKEN text too: a line whose pronunciation rule changed is recorded again.
        prog_path = os.path.join(out_dir, vid, 'progress.jsonl')
        done = {}
        if os.path.exists(prog_path):
            for ln in open(prog_path):
                try:
                    d = json.loads(ln)
                    done[d['key'], d['s']] = d['beat']
                except Exception:
                    pass
        for scene in lesson['scenes']:
            for bi, beat in enumerate(scene['beats']):
                if not beat.get('say'):
                    continue
                key = f"{scene['id']}-{bi}"
                prev = old.get(vid, {}).get(key)
                if prev and prev.get('h') == fnv1a(beat['say']) and os.path.exists(os.path.join(out_dir, vid, key + '.mp3')):
                    beats[key] = prev
                    print(vid, key, 'reused', flush=True)
                    continue
                sp = fnv1a(beat['say'] + '|' + spoken(beat['say']))
                if (key, sp) in done and os.path.exists(os.path.join(out_dir, vid, key + '.mp3')):
                    beats[key] = done[key, sp]
                    print(vid, key, 'resumed', flush=True)
                    continue
                audio, starts, dur = record_beat(v, beat['say'], name)
                with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
                    sf.write(tmp.name, audio, SR)
                    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', tmp.name, '-ac', '1', '-b:a', '40k', os.path.join(out_dir, vid, key + '.mp3')], check=True)
                beats[key] = {'h': fnv1a(beat['say']), 'd': dur, 'w': starts}
                with open(prog_path, 'a') as pf:
                    pf.write(json.dumps({'key': key, 's': sp, 'beat': beats[key]}) + '\n')
                print(vid, key, dur, flush=True)
        data[vid] = beats
    base = '/' + os.path.relpath(out_dir, 'public').replace(os.sep, '/')
    voices = [{'id': vid, 'label': VOICES[vid][1]} for vid in voice_ids.split(',')]
    body = json.dumps({'base': base, 'voices': voices, 'beats': data}, separators=(',', ':'), ensure_ascii=False)
    with open(module_path, 'w') as f:
        f.write('// Generated by scripts/lesson-audio/generate.py: recorded narration timings. Re-run it after changing any `say` text.\n')
        f.write(f'const AUDIO = {body}\nexport default AUDIO\n')


if __name__ == '__main__':
    main()
