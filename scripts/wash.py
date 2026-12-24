"""
Makes the background colour images for the site from each video's soft blur (public/work/<slug>-blur.webp).

  <slug>-deep.webp   the rich, dark version used behind the text sections lower down the page
  sheet.webp         the lighter tint on the about sheet (public/images)

Each one is set to a fixed brightness, so text over it stays readable whatever the video looks like:
"deep" keeps grey text at 4.5 to 1 or better, "sheet" does the same for the off-white text.

Run from the top of the project after changing a video's blur image:  python3 scripts/wash.py
Needs Pillow (pip install pillow).
"""
from PIL import Image

VIDEOS = ["beauty", "fba-charlotte", "interview", "babyliss"]
SHEET_FROM = "babyliss"


def to_linear(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def to_srgb(c):
    c = min(1.0, max(0.0, c))
    return round(255 * (c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055))


def luminance(r, g, b):
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def tone(source, brightest, richness, evenness):
    """Boosts the colour, then sets the brightest point of the image to `brightest` (0 to 1, in light, not sRGB)."""
    image = Image.open(source).convert("RGB")
    pixels = []
    for r, g, b in image.get_flattened_data():
        r, g, b = to_linear(r), to_linear(g), to_linear(b)
        y = luminance(r, g, b)
        r, g, b = (max(0.0, y + (c - y) * richness) for c in (r, g, b))
        pixels.append((r, g, b, max(luminance(r, g, b), 1e-6)))
    top = max(p[3] for p in pixels)
    out = []
    for r, g, b, y in pixels:
        # `evenness` below 1 lifts the darker parts towards the brightest, so the colour is spread more evenly.
        scale = brightest * (y / top) ** evenness / y
        out.append(tuple(to_srgb(c * scale) for c in (r, g, b)))
    # A channel that clips can push a pixel over the limit, so check and pull the whole image back if needed.
    worst = max(luminance(*(to_linear(c) for c in p)) for p in out)
    if worst > brightest:
        k = (brightest / worst) ** (1 / 2.2)
        out = [tuple(round(c * k) for c in p) for p in out]
    result = Image.new("RGB", image.size)
    result.putdata(out)
    return result


if __name__ == "__main__":
    for slug in VIDEOS:
        tone(f"public/work/{slug}-blur.webp", brightest=0.052, richness=1.5, evenness=0.45).save(f"public/work/{slug}-deep.webp", quality=88, method=6)
    tone(f"public/work/{SHEET_FROM}-blur.webp", brightest=0.135, richness=1.6, evenness=0.5).save("public/images/sheet.webp", quality=88, method=6)
