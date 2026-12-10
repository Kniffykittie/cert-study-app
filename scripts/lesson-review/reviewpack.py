"""Build a reviewer pack for one lesson video.
Usage: python3 scripts/lesson-review/reviewpack.py <capture dir (run.sh: /tmp/lesson-qa/<tag>/cap)> <transcript.txt> <stats.txt> <out dir>
Writes desk-<NN>-<scene>.png / phone-<NN>-<scene>.png contact sheets (frames in time order, each tile labelled with the
beat and time), frames.txt (what was being said at each frame) and copies the transcript and stats in."""
import json, os, re, shutil, sys
from PIL import Image, ImageDraw, ImageFont

cap, transcript, stats, out = sys.argv[1:5]
os.makedirs(out, exist_ok=True)
man = json.load(open(os.path.join(cap, 'manifest.json')))
frames_dir = os.path.join(cap, 'frames')
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
except Exception:
    font = ImageFont.load_default()

order = []
for e in man:
    if e['scene'] not in order:
        order.append(e['scene'])

def sheet(files, cols, scale, path):
    ims = [Image.open(os.path.join(frames_dir, f)) for f, _ in files]
    w, h = int(ims[0].width * scale), int(ims[0].height * scale)
    rows = (len(ims) + cols - 1) // cols
    lab = 28
    S = Image.new('RGB', (cols * w + (cols + 1) * 8, rows * (h + lab) + (rows + 1) * 8), (40, 40, 40))
    d = ImageDraw.Draw(S)
    for i, (im, (_, label)) in enumerate(zip(ims, files)):
        r, c = divmod(i, cols)
        x, y = 8 + c * (w + 8), 8 + r * (h + lab + 8)
        d.text((x + 4, y + 3), label, fill=(255, 230, 120), font=font)
        S.paste(im.resize((w, h)), (x, y + lab))
    S.save(path)

lines = []
for n, sc in enumerate(order):
    desk = [(e['frame'], f"{sc} b{e['beat']} +{e['secondsIntoBeat']:.1f}s @ {e['videoTime']:.0f}s") for e in man if e['scene'] == sc]
    for e in man:
        if e['scene'] == sc:
            lines.append(f"{e['frame']}  [{sc} b{e['beat']} +{e['secondsIntoBeat']:.1f}s, video {e['videoTime']:.0f}s]  {e['narration']}")
    for k in range(0, len(desk), 9):
        sheet(desk[k:k + 9], 3, 0.5, os.path.join(out, f"desk-{n:02d}-{sc}{'' if k == 0 else f'-{k // 9 + 1}'}.png"))
    ph = sorted(f for f in os.listdir(frames_dir) if f.startswith(f'phone-{sc}-b'))
    ph = [f for f in ph if re.match(rf'phone-{re.escape(sc)}-b\d+-[\d.]+\.png$', f)]
    if ph:
        ph.sort(key=lambda f: (int(re.search(r'-b(\d+)-', f).group(1)), float(re.search(r'-([\d.]+)\.png$', f).group(1))))
        sheet([(f, f.replace('phone-', '').replace('.png', 's')) for f in ph], 6, 0.5, os.path.join(out, f'phone-{n:02d}-{sc}.png'))
open(os.path.join(out, 'frames.txt'), 'w').write('\n'.join(lines) + '\n')
for src, name in ((transcript, 'transcript.txt'), (stats, 'stats.txt')):
    dst = os.path.join(out, name)
    if os.path.abspath(src) != os.path.abspath(dst):  # pack.sh writes them straight into the pack
        shutil.copy(src, dst)
print(out, len(order), 'scenes', len(man), 'desktop frames')
