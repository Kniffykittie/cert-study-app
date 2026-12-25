# Contact sheets from a preview folder: one per scene and layout, 9 frames each. python3 -I sheet.py <outdir>
import os, re, sys
from PIL import Image, ImageDraw
out = sys.argv[1]
groups = {}
for f in os.listdir(out):
    m = re.match(r'(.+)-b(\d+)-t([\d.]+)-(desk|phone)\.png$', f)
    if m: groups.setdefault((m[1], m[4]), []).append((int(m[2]), float(m[3]), f))
for f in os.listdir(out):
    if f.startswith('sheet-'): os.remove(os.path.join(out, f))
for (scene, kind), items in groups.items():
    items.sort()
    cols, w, h = (3, 640, 360) if kind == 'desk' else (6, 324, 405)
    per = cols * 3 if kind == 'desk' else cols * 2
    for p in range(0, len(items), per):
        part = items[p:p + per]
        rows = -(-len(part) // cols)
        sh = Image.new('RGB', (cols * (w + 8), rows * (h + 26)), (45, 45, 45))
        d = ImageDraw.Draw(sh)
        for i, (b, t, f) in enumerate(part):
            x, y = (i % cols) * (w + 8), (i // cols) * (h + 26)
            d.text((x + 4, y + 5), f'{scene} b{b} +{t}s', fill=(255, 220, 110))
            sh.paste(Image.open(os.path.join(out, f)).convert('RGB').resize((w, h)), (x, y + 22))
        sh.save(os.path.join(out, f'sheet-{scene}-{kind}-{p // per + 1}.png'))
print(sum(1 for f in os.listdir(out) if f.startswith('sheet-')), 'contact sheets')
