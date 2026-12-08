#!/usr/bin/env python3
"""Pinta el paisaje del Imperio Español (bahía al atardecer con galeón y fortaleza).
Uso: python3 tools/gen_paisaje.py   →  assets/espanol-costa.webp (1440x720, como las demás arenas)
Los combatientes tapan los lados y pisan el cuarto inferior: lo que hay que ver va en el centro."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H, K = 1440, 720, 2                 # se pinta al doble y se reduce (bordes suaves)
rng = np.random.default_rng(1519)
OUT = Path(__file__).resolve().parent.parent / 'assets' / 'espanol-costa.webp'
yy, xx = np.mgrid[0:H * K, 0:W * K].astype(np.float32) / K


def noise(sx, sy, octaves=5):
    """Ruido fractal en [0,1]; sx, sy = tamaño de la mancha mayor en píxeles."""
    total, amp, norm = 0, 1.0, 0
    for o in range(octaves):
        w, h = max(2, int(W / sx * 2 ** o) + 2), max(2, int(H / sy * 2 ** o) + 2)
        small = Image.fromarray((rng.random((h, w)) * 255).astype(np.uint8))
        total = total + amp * np.asarray(small.resize((W * K, H * K), Image.BICUBIC), np.float32) / 255
        norm += amp
        amp *= 0.55
    return total / norm


def grad(stops):
    """Degradado vertical a partir de [(y, (r,g,b)), …]."""
    ys = [s[0] for s in stops]
    return np.dstack([np.interp(yy, ys, [s[1][c] for s in stops]) for c in range(3)]).astype(np.float32)


def mix(img, color, alpha):
    a = np.clip(alpha, 0, 1)[..., None]
    return img * (1 - a) + np.asarray(color, np.float32) * a


def mask(points=None, ellipses=(), lines=(), blur=0.0, dx=0):
    m = Image.new('L', (W * K, H * K), 0)
    d = ImageDraw.Draw(m)
    if points:
        d.polygon([((x + dx) * K, y * K) for x, y in points], fill=255)
    for x, y, rx, ry in ellipses:
        x += dx
        d.ellipse([(x - rx) * K, (y - ry) * K, (x + rx) * K, (y + ry) * K], fill=255)
    for pts, width in lines:
        d.line([((x + dx) * K, y * K) for x, y in pts], fill=255, width=max(1, int(width * K)), joint='curve')
    if blur:
        m = m.filter(ImageFilter.GaussianBlur(blur * K))
    return np.asarray(m, np.float32) / 255


def ridge(points, rough, size):
    """Silueta de monte: puntos de control + irregularidad; devuelve la máscara."""
    xs = np.arange(-10, W + 11, 4)
    base = np.interp(xs, [p[0] for p in points], [p[1] for p in points])
    wob = noise(size, size, 4)[int(base.mean() * K) % (H * K), np.clip(xs * K, 0, W * K - 1)]
    line = base + (wob - wob.mean()) * rough
    return mask([(-10, H), *zip(xs, line), (W + 10, H)])


# ---- cielo ----
img = grad([(0, (92, 132, 178)), (150, (152, 170, 196)), (270, (236, 190, 156)), (350, (255, 214, 150))])
sun = np.hypot(xx - 880, yy - 300)
img = mix(img, (255, 238, 190), np.exp(-(sun / 190) ** 2) * 0.9)
cloud = noise(420, 130, 6)
band = np.exp(-((yy - 120) / 110) ** 2)
c = np.clip((cloud - 0.50) * 4.2, 0, 1) * band
img = mix(img, (176, 138, 158), c * 0.85)                                             # sombra de la nube
img = mix(img, (255, 208, 170), np.clip((np.roll(cloud, -14 * K, 0) - 0.55) * 5, 0, 1) * c)  # panza iluminada

# ---- sierras lejanas ----
for pts, color, rough, alpha in [
    ([(0, 250), (170, 205), (330, 285), (520, 335), (760, 345), (960, 330), (1130, 270), (1290, 235), (1440, 268)], (138, 136, 170), 40, 0.92),
    ([(0, 290), (140, 262), (300, 322), (470, 352), (900, 360), (1080, 318), (1220, 292), (1440, 315)], (106, 118, 140), 34, 0.96),
]:
    m = ridge(pts, rough, 120)
    shade = mix(np.zeros_like(img) + color, (214, 176, 164), np.clip((yy - 280) / 90, 0, 1) * 0.7)
    shade = shade * (0.93 + noise(60, 30)[..., None] * 0.14)
    img = img * (1 - (m * alpha)[..., None]) + shade * (m * alpha)[..., None]

# ---- mar ----
sea = (yy >= 352).astype(np.float32)
water = grad([(352, (232, 190, 150)), (372, (120, 156, 168)), (430, (52, 112, 134)), (500, (40, 96, 112))])
ripple = noise(90, 7, 4)
water = mix(water, (24, 74, 98), np.clip((0.47 - ripple) * 5, 0, 1) * 0.6)
glint = np.exp(-((xx - 880) / (28 + (yy - 352) * 0.9)) ** 2)
water = mix(water, (255, 226, 164), np.clip((ripple - 0.50) * 7, 0, 1) * glint)
img = img * (1 - sea[..., None]) + water * sea[..., None]

# ---- promontorio con fortaleza ----
head = mask([(740, 420), (765, 372), (810, 338), (855, 322), (930, 316), (990, 330), (1080, 318), (1440, 300), (1440, 440), (790, 440)], blur=0.6)
rock = mix(grad([(300, (116, 120, 80)), (360, (132, 108, 80)), (440, (86, 70, 62))]), (60, 76, 52), np.clip((noise(40, 40) - 0.52) * 5, 0, 1))
img = img * (1 - head[..., None]) + rock * head[..., None]


def block(x0, y0, x1, y1, merlon=7):
    pts = [(x0, y1), (x0, y0)]
    x = x0
    while x < x1:
        pts += [(x, y0 - merlon), (min(x + merlon, x1), y0 - merlon), (min(x + merlon, x1), y0), (min(x + 2 * merlon, x1), y0)]
        x += 2 * merlon
    return mask(pts + [(x1, y1)])


for x0, y0, x1, y1, color in [(832, 290, 930, 326, (196, 164, 124)), (848, 262, 880, 300, (214, 182, 138)), (918, 276, 946, 326, (172, 140, 108))]:
    wall = block(x0, y0, x1, y1)
    stone = np.zeros_like(img) + color
    stone = mix(stone, (120, 96, 82), np.clip((xx - (x0 + x1) / 2) / (x1 - x0) * 1.6, 0, 0.8))
    stone = stone * (0.9 + noise(14, 8, 3)[..., None] * 0.2)
    img = img * (1 - wall[..., None]) + stone * wall[..., None]
for x, y in [(858, 276), (870, 276), (846, 306), (880, 306), (902, 306), (932, 292)]:
    img = mix(img, (62, 46, 44), mask(ellipses=[(x, y, 2.6, 5)]))
img = mix(img, (70, 52, 40), mask(lines=[([(864, 255), (864, 226)], 1.8)]))
img = mix(img, (170, 40, 38), mask([(865, 227), (892, 231), (884, 236), (893, 243), (865, 240)]))

# ---- galeón ----
img = mix(img, (20, 52, 70), mask(ellipses=[(660, 421, 118, 9)], blur=4, dx=-70) * 0.65)            # reflejo
hull = mask([(556, 380), (590, 385), (600, 394), (690, 396), (712, 374), (752, 368), (746, 394), (728, 416), (606, 420), (578, 406)], dx=-70)
wood = mix(np.zeros_like(img) + (96, 60, 38), (48, 30, 26), np.clip((yy - 396) / 18, 0, 1))
img = img * (1 - hull[..., None]) + wood * hull[..., None]
img = mix(img, (212, 164, 92), mask(lines=[([(580, 398), (692, 402), (748, 378)], 2.4)], dx=-70))
img = mix(img, (58, 36, 28), mask(lines=[([(612, 396), (612, 262)], 3.2), ([(666, 398), (666, 232)], 3.8), ([(716, 376), (716, 282)], 2.8), ([(560, 382), (516, 352)], 2.6)], dx=-70))
for x, top, bottom, half in [(612, 280, 322, 30), (612, 330, 372, 36), (666, 246, 292, 32), (666, 300, 366, 46), (716, 296, 348, 26)]:
    sail = mask([(x - half * 0.82, top), (x + half * 0.82, top), (x + half + 6, (top + bottom) / 2), (x + half, bottom),
                 (x, bottom - 7), (x - half, bottom), (x - half + 7, (top + bottom) / 2)], blur=0.4, dx=-70)
    cloth = mix(np.zeros_like(img) + (246, 230, 196), (176, 146, 132), np.clip((x - 70 - xx) / half * 0.8 + 0.15, 0, 0.9))
    img = img * (1 - sail[..., None]) + cloth * sail[..., None]
img = mix(img, (168, 36, 34), mask(lines=[([(666, 312), (666, 354)], 8), ([(646, 328), (686, 328)], 8)], dx=-70))   # cruz roja de las velas
for x, y in [(612, 262), (666, 232), (716, 282)]:
    img = mix(img, (172, 40, 38), mask([(x, y), (x + 30, y + 5), (x, y + 11)], dx=-70))
img = mix(img, (236, 232, 214), mask(lines=[([(548, 421), (590, 419)], 2), ([(724, 418), (782, 424)], 2), ([(618, 424), (706, 423)], 1.4)], blur=0.8, dx=-70) * 0.8)

# ---- orilla y explanada de combate ----
shore_pts = [(0, 440), (180, 458), (400, 470), (620, 462), (860, 474), (1100, 450), (1280, 436), (1440, 428)]
shore = ridge(shore_pts, 14, 90)
foam = np.clip(ridge([(x, y - 7) for x, y in shore_pts], 14, 90) - shore, 0, 1)
img = mix(img, (244, 232, 206), foam * np.clip(noise(30, 8) * 2.2 - 0.5, 0, 1))
ground = grad([(420, (232, 196, 140)), (500, (206, 164, 108)), (620, (178, 134, 86)), (720, (130, 96, 64))])
ground = ground * (0.88 + noise(300, 70)[..., None] * 0.24)
ground = mix(ground, (236, 206, 150), np.clip((noise(110, 26) - 0.56) * 4, 0, 1) * 0.6)
ground = mix(ground, (112, 82, 56), np.clip((noise(9, 5, 3) - 0.66) * 5, 0, 1) * 0.55)   # guijarros
ground = mix(ground, (116, 122, 62), np.clip((noise(190, 60) - 0.57) * 5, 0, 1) * np.clip((yy - 590) / 80, 0, 1))
img = img * (1 - shore[..., None]) + ground * shore[..., None]


def tuft(x, y, size, color, n):
    blades = []
    for _ in range(n):
        dx, lean = rng.uniform(-size, size), rng.uniform(-0.6, 0.6)
        h = rng.uniform(0.5, 1.2) * size
        blades.append(([(x + dx, y), (x + dx + lean * h * 0.4, y - h * 0.6), (x + dx + lean * h, y - h)], 2))
    return mix(img, color, mask(lines=blades))


for x, y, s in [(40, 716, 46), (130, 724, 36), (230, 706, 20), (1210, 712, 28), (1330, 722, 48), (1420, 700, 40), (560, 724, 18), (900, 722, 14)]:
    img = tuft(x, y, s, (92, 96, 46), 40)
    img = tuft(x, y + 4, s * 0.8, (190, 156, 76), 22)
for x, y, rx, ry in [(150, 690, 38, 15), (196, 702, 20, 9), (1265, 668, 30, 13), (420, 640, 9, 4), (1010, 662, 12, 5)]:
    img = mix(img, (80, 58, 44), mask(ellipses=[(x + 6, y + ry * 0.7, rx * 1.15, ry * 0.5)], blur=3) * 0.7)
    img = mix(img, (150, 130, 112), mask(ellipses=[(x, y, rx, ry)], blur=0.5))
    img = mix(img, (214, 192, 160), mask(ellipses=[(x - rx * 0.2, y - ry * 0.35, rx * 0.6, ry * 0.45)], blur=3))


# ---- palmeras en los lados ----
def palm(x, y, tx, ty, spread):
    global img
    t = np.linspace(0, 1, 24)
    px = x + (tx - x) * t ** 1.7
    py = y + (ty - y) * t
    for i in range(23):
        width = 20 - 11 * t[i]
        img = mix(img, (104, 74, 48) if i % 2 else (84, 58, 40), mask(lines=[([(px[i], py[i]), (px[i + 1], py[i + 1])], width)]))
    for ang, color in [(-170, (46, 82, 50)), (-5, (54, 88, 50)), (-125, (60, 100, 54)), (-52, (74, 112, 56)), (160, (52, 90, 50)), (25, (60, 96, 52)), (-92, (92, 126, 60))]:
        a = np.radians(ang)
        s = np.linspace(0, 1, 20)
        fx = tx + np.cos(a) * spread * s
        fy = ty + np.sin(a) * spread * s * 0.7 + spread * 0.55 * s ** 2
        leaves = []
        for i in range(1, 20):
            length = spread * 0.26 * np.sin(np.pi * s[i] * 0.92) + 4
            dx, dy = fx[i] - fx[i - 1], fy[i] - fy[i - 1]
            n = np.hypot(dx, dy) or 1
            for side in (-1, 1):
                leaves.append(([(fx[i], fy[i]), (fx[i] + (dx / n * 0.7 - side * dy / n * 0.7) * length,
                                                  fy[i] + (dy / n * 0.7 + side * dx / n * 0.7) * length + length * 0.35)], 3.4))
        img = mix(img, color, mask(lines=leaves + [(list(zip(fx, fy)), 4)]))
    img = mix(img, (122, 82, 40), mask(ellipses=[(tx - 8, ty + 8, 9, 10), (tx + 8, ty + 10, 9, 10)]))


palm(70, 540, 150, 190, 150)
palm(40, 520, 40, 280, 100)
palm(1385, 520, 1310, 215, 135)

# ---- grano de pincel y luz cálida ----
img = img * (0.955 + noise(7, 4, 3)[..., None] * 0.09)
img = mix(img, (255, 196, 120), np.full(yy.shape, 0.05))
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).resize((W, H), Image.LANCZOS).save(OUT, quality=84, method=6)
print(OUT, OUT.stat().st_size)
