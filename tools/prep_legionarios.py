#!/usr/bin/env python3
"""Recorta el fondo oscuro de los vídeos de Gemini de los legionarios y genera los fotogramas WebP con alfa.
Uso: python3 tools/prep_legionarios.py <video_azul.mp4> <video_rojo.mp4>
Salida: assets/legionarios/{azul,rojo}/NN.webp + assets/legionarios/info.json
Azul = jugador (mira a la derecha), rojo = rival (mira a la izquierda)."""
import sys, os, subprocess, json, tempfile, glob
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', 'assets', 'legionarios')
F0, F1, STEP = 72, 130, 2          # fotogramas del vídeo: pose lista -> lanzamiento y acompañamiento
H_OUT = 300                          # altura final en píxeles
def key(img):
    a = np.asarray(img.convert('RGB')).astype(np.float32); d = a.max(axis=2)
    m0 = d > 40
    lab, n = ndi.label(ndi.binary_dilation(m0, iterations=6))   # une la lanza fina y el cuerpo
    if n == 0: return np.zeros(d.shape, np.float32)
    big = 1 + int(np.argmax(ndi.sum(m0, lab, range(1, n + 1))))
    m = m0 & (lab == big)
    m = ndi.binary_fill_holes(ndi.binary_closing(m, iterations=2))
    m[:, :] = m & ~(np.arange(d.shape[0])[:, None] > FLOOR)       # recorta el brillo del suelo bajo los pies
    soft = ndi.gaussian_filter(m.astype(np.float32), 0.9)
    return np.clip(soft * 1.2, 0, 1) * 255
FLOOR = 706
res = {}
for name, vid in zip(('azul', 'rojo'), sys.argv[1:3]):
    tmp = tempfile.mkdtemp(prefix='leg_')
    subprocess.run(['ffmpeg', '-v', 'error', '-i', vid, '-vf', f"select='between(n,{F0},{F1})*not(mod(n-{F0},{STEP}))'", '-vsync', '0', os.path.join(tmp, '%03d.png')], check=True)
    rgbas = []
    for f in sorted(glob.glob(os.path.join(tmp, '*.png'))):
        im = Image.open(f).convert('RGB'); al = key(im)
        rgbas.append(np.dstack([np.asarray(im), al.astype(np.uint8)]))
    # caja común para que no baile el personaje
    ys, xs = zip(*[np.where(r[..., 3] > 40) for r in rgbas])
    box = (min(x.min() for x in xs), min(y.min() for y in ys), max(x.max() for x in xs) + 1, max(y.max() for y in ys) + 1)
    d = os.path.join(OUT, name); os.makedirs(d, exist_ok=True)
    for old in glob.glob(os.path.join(d, '*.webp')): os.remove(old)
    sc = H_OUT / (box[3] - box[1])
    for i, r in enumerate(rgbas):
        im = Image.fromarray(r, 'RGBA').crop(box); im = im.resize((round(im.width * sc), H_OUT), Image.LANCZOS)
        im.save(os.path.join(d, f'{i:02d}.webp'), quality=82, method=6)
    res[name] = {'n': len(rgbas), 'w': im.width, 'h': H_OUT, 'box': [int(v) for v in box]}
    print(name, res[name])
json.dump(res, open(os.path.join(OUT, 'info.json'), 'w'))
