"""실제 작품 화면 캡처로 포트폴리오 카드 그림을 만든다.

원본(scripts/art/source):
- manse-screen.jpg: 홍연 만세력 웹(saju-date/apps/saju-web 빌드본)을 로컬에서 열어
  390x760 휴대폰 크기로 캡처한 화면. 생년월일은 가짜 값(2000-01-01).
- jumo-studio.jpg: 주모 키우기 Roblox Studio 편집 화면에서 국밥집을 캡처한 화면.

실행: python scripts/art/make-screen-cards.py
결과: public/images/projects/manse.webp, jumo.webp (1600x900)
"""
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "scripts" / "art" / "source"
OUT = ROOT / "public" / "images" / "projects"


def manse():
    W, H = 1600, 900
    img = Image.new("RGB", (W, H), (249, 228, 218))
    d = ImageDraw.Draw(img)
    d.ellipse([800, 60, 1580, 840], fill=(236, 138, 110))
    screen = Image.open(SRC / "manse-screen.jpg").convert("RGB")
    scale = 1.05
    screen = screen.resize((int(screen.width * scale), int(screen.height * scale)), Image.LANCZOS)
    sw, sh = screen.size
    x, y = 990, 40
    bezel = 16
    d.rounded_rectangle([x - bezel + 16, y - bezel + 16, x + sw + bezel + 16, y + sh + bezel + 16], 52, fill=(214, 180, 166))
    d.rounded_rectangle([x - bezel, y - bezel, x + sw + bezel, y + sh + bezel], 52, fill=(28, 26, 26))
    mask = Image.new("L", screen.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, sw, sh], 40, fill=255)
    img.paste(screen, (x, y), mask)
    img.save(OUT / "manse.webp", quality=88)
    print("saved manse.webp")


def jumo():
    im = Image.open(SRC / "jumo-studio.jpg").convert("RGB")
    w = im.width
    h = int(w * 9 / 16)
    im = im.crop((0, 0, w, h)).resize((1600, 900), Image.LANCZOS)
    im.save(OUT / "jumo.webp", quality=85)
    print("saved jumo.webp")


if __name__ == "__main__":
    manse()
    jumo()
