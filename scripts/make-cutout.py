"""
Apni photo se Founder section ka cutout (transparent webp) banata hai.

    pip install rembg onnxruntime pillow numpy opencv-python-headless
    python scripts/make-cutout.py apni-photo.jpg            # -> public/founder-cutout.webp
    python scripts/make-cutout.py apni-photo.jpg --bust 0.67  # neeche se is hisse par kaat do (0-1)

Tips: seedhi, roshan photo (kandhe + haath dikhein) behtar nikalti hai. Pehli baar rembg model (~170MB) download karta hai.
`--bust` portrait ko screen ke neeche wale kinare par saaf kaatne ke liye hai (laptop/desk jaisi cheezein bahar).
Phir `src/config.js → FOUNDER.cutout` mein '/founder-cutout.webp' rehne do. Width/height `Founder.jsx` mein
`width={810} height={833}` hain — nayi image ka ratio alag ho to `--ph/--pw` (founder.css) aur ye attribute badlo.
"""
import sys, argparse
import numpy as np, cv2
from PIL import Image, ImageEnhance
from rembg import remove, new_session

ap = argparse.ArgumentParser()
ap.add_argument('src'); ap.add_argument('--out', default='public/founder-cutout.webp')
ap.add_argument('--bust', type=float, default=1.0)
a = ap.parse_args()

src = Image.open(a.src).convert('RGB')
cut = remove(src, session=new_session('isnet-general-use'))
rgb = np.array(src); al = np.array(cut)[:, :, 3].astype(np.float32) / 255

m = (al > .5).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
big = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])
al[~(cv2.dilate((lab == big).astype(np.uint8), np.ones((15, 15), np.uint8)) > 0)] = 0

a8 = cv2.erode((al * 255).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)))
a8 = cv2.GaussianBlur(a8, (0, 0), 1.1)
inner = cv2.erode((a8 > 235).astype(np.uint8), np.ones((7, 7), np.uint8))
fill = ((inner == 0) & (a8 > 0)).astype(np.uint8) * 255
rgb2 = cv2.cvtColor(cv2.inpaint(cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR), fill, 5, cv2.INPAINT_TELEA), cv2.COLOR_BGR2RGB)
img = ImageEnhance.Color(ImageEnhance.Contrast(Image.fromarray(rgb2)).enhance(1.07)).enhance(1.04)
out = Image.merge('RGBA', (*img.split(), Image.fromarray(a8)))

H = out.size[1]
out = out.crop((0, 0, out.size[0], int(H * a.bust)))
al8 = np.array(out)[:, :, 3]
ys, xs = np.where(al8 > 10)
out = out.crop((max(0, xs.min() - 8), max(0, ys.min() - 12), min(out.size[0], xs.max() + 8), out.size[1]))
out.save(a.out, 'WEBP', quality=90, method=6)
print('saved', a.out, out.size, 'aspect', round(out.size[0] / out.size[1], 3))
