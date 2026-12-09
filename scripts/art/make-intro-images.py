"""인트로·링크 미리보기용 도시 풍경 그림을 직접 그린다 (외부 그림 없음).

실행: python scripts/art/make-intro-images.py
결과: public/images/intro-landscape.jpg (1600x900), intro-portrait.jpg (760x970)
"""
import random
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public" / "images"

SKY_TOP = (238, 242, 245)
SKY_BOTTOM = (222, 229, 234)
FAR = (196, 207, 216)
MID = (160, 174, 188)
NEAR = (126, 141, 158)
WINDOW = (236, 240, 244)
TOWER = (214, 112, 92)


def sky(draw, w, h):
    for y in range(h):
        t = y / h
        c = tuple(int(SKY_TOP[i] + (SKY_BOTTOM[i] - SKY_TOP[i]) * t) for i in range(3))
        draw.line([(0, y), (w, y)], fill=c)


def row(draw, rnd, w, h, base, hmin, hmax, color, windows):
    x = -20
    while x < w:
        bw = rnd.randint(60, 130)
        bh = rnd.randint(hmin, hmax)
        top = base - bh
        draw.rectangle([x, top, x + bw, h], fill=color)
        if windows:
            for wy in range(top + 14, min(h, top + bh), 26):
                for wx in range(x + 10, x + bw - 12, 20):
                    if rnd.random() < 0.55:
                        draw.rectangle([wx, wy, wx + 7, wy + 9], fill=WINDOW)
        x += bw + rnd.randint(4, 14)


def tower(draw, cx, top, bottom):
    half = (bottom - top) * 0.17
    draw.polygon([(cx, top), (cx + half, bottom), (cx - half, bottom)], fill=TOWER)
    draw.rectangle([cx - 3, top - 50, cx + 3, top], fill=TOWER)
    lines = (170, 82, 66)
    steps = 10
    for i in range(1, steps):
        y = top + (bottom - top) * i / steps
        hw = half * i / steps
        draw.line([(cx - hw, y), (cx + hw, y)], fill=lines, width=2)


def make(w, h, seed, tower_x, path):
    rnd = random.Random(seed)
    img = Image.new("RGB", (w, h))
    d = ImageDraw.Draw(img)
    sky(d, w, h)
    row(d, rnd, w, h, int(h * 0.42), 0, int(h * 0.1), FAR, False)
    tower(d, int(w * tower_x), int(h * 0.14), int(h * 0.64))
    row(d, rnd, w, h, int(h * 0.62), int(h * 0.1), int(h * 0.36), MID, True)
    row(d, rnd, w, h, int(h * 0.9), int(h * 0.12), int(h * 0.42), NEAR, True)
    img.save(path, quality=88)
    print("saved", path)


if __name__ == "__main__":
    make(1600, 900, 7, 0.53, OUT / "intro-landscape.jpg")
    make(760, 970, 11, 0.5, OUT / "intro-portrait.jpg")
