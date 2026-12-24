"""
Makes every background colour image on the site from one set palette.

The palette: deep forest green, sage, deep amber and golden amber, as soft glows over a green-black base.
Nothing is taken from the videos. To change a background, change its recipe in LOOKS below and run this again.

  public/images/wash/strip-1..4.webp   beside the videos: strip-1 is also the first screen
  public/images/wash/services.webp     and process, reviews, about: the text sections lower down
  public/images/wash/calm.webp         the contact and policy pages
  public/images/wash/closing.webp      the closing panel ("Got an idea?")
  public/images/sheet.webp             the sage tint on the about sheet (made from scripts/wash-source)
  public/images/dither.png             a faint speckle laid over the colour on phones, doing the job film grain does on computers

Rules the recipes keep to:
- No red, wine, pink, purple or rust. The warm colours are ambers: a glow of gold, never a brown or orange fill.
- Green leads everywhere. The first screen's balance of deep green with an amber glow is the guide.
- No muddy khaki. That is what green and amber make where they overlap, so green always fades out to the
  dark base before a warm glow begins (see `paint`).
- Every image has a brightness limit, so text over it stays readable.

Everything is worked out with decimals and only rounded once at the end, and the files are saved without
lossy compression. That matters: these images are stretched over the whole screen, and the squares that
lossy compression leaves in a small dark image show up clearly at that size. Do not convert them to
ordinary (lossy) WebP or JPEG to save space.

Run from the top of the project:  python3 scripts/wash.py      Needs Pillow and numpy.
"""
import os

import numpy as np
from PIL import Image

SIZE = (256, 144)
BASE = "#0f1814"


# ---------- colour maths ----------

def to_linear(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def to_srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - 0.055)


def luminance(linear):
    return linear @ np.array([0.2126, 0.7152, 0.0722])


M1 = np.array([[0.4122214708, 0.5363325363, 0.0514459929], [0.2119034982, 0.6806995451, 0.1073969566], [0.0883024619, 0.2817188376, 0.6299787005]])
M2 = np.array([[0.2104542553, 0.7936177850, -0.0040720468], [1.9779984951, -2.4285922050, 0.4505937099], [0.0259040371, 0.7827717662, -0.8086757660]])


def to_oklab(linear):
    return np.cbrt(linear @ M1.T) @ M2.T


def from_oklab(lab):
    return (lab @ np.linalg.inv(M2).T) ** 3 @ np.linalg.inv(M1).T


def hex_linear(h):
    return to_linear(np.array([int(h[i : i + 2], 16) for i in (1, 3, 5)]) / 255)


def colour(brightness, strength, hue):
    """A colour of the given hue (degrees) and strength, at an exact brightness (0 to 1, in light)."""
    lo, hi = 0.0, 1.0
    for _ in range(40):
        L = (lo + hi) / 2
        lab = np.array([L, strength * np.cos(np.radians(hue)), strength * np.sin(np.radians(hue))])
        lo, hi = (L, hi) if luminance(np.maximum(from_oklab(lab), 0)) < brightness else (lo, L)
    return lab


# ---------- the palette ----------
# Each is given at the brightness it is used at on a dark page, which is what keeps text readable.

FOREST = colour(0.036, 0.062, 162)   # deep forest green
SAGE = colour(0.056, 0.038, 148)     # sage: lighter and greyer than the forest green
DEEP = colour(0.050, 0.098, 65)      # deep amber: the darker edge of a warm glow. It was a burnt orange (hue 50), which read as rust.
AMBER = colour(0.062, 0.100, 68)     # golden amber, seen as a glow in the dark


def glow(tone, x, y, rx, ry, strength=1.0):
    """A soft round patch of one palette colour. x, y: its centre (0 to 1 across and down). rx, ry: its size."""
    return (tone, x, y, rx, ry, strength)


# What each background is made of. Green glows first, then warm ones.
LOOKS = {
    # First screen and first video: deep green with an amber glow, low on the right behind the clips.
    "strip-1": ([glow(FOREST, 0.30, 0.30, 0.62, 0.62), glow(SAGE, 0.05, 0.95, 0.30, 0.32, 0.5)], [glow(AMBER, 0.90, 0.84, 0.21, 0.29, 0.95), glow(DEEP, 0.70, 1.06, 0.20, 0.20, 0.5)]),
    "strip-2": ([glow(FOREST, 0.72, 0.30, 0.55, 0.60), glow(SAGE, 0.95, 0.05, 0.30, 0.34, 0.6)], [glow(DEEP, 0.08, 0.96, 0.27, 0.33, 0.95)]),
    "strip-3": ([glow(SAGE, 0.24, 0.28, 0.50, 0.55, 0.9), glow(FOREST, 0.55, 0.95, 0.55, 0.40, 0.8)], [glow(AMBER, 0.97, 0.08, 0.23, 0.29, 0.9)]),
    "strip-4": ([glow(FOREST, 0.50, 0.15, 0.80, 0.50), glow(SAGE, 0.50, 1.00, 0.70, 0.45)], []),
    # The text sections.
    "about": ([glow(FOREST, 0.50, 0.50, 0.80, 0.80, 0.8)], []),
    "services": ([glow(FOREST, 0.22, 0.30, 0.70, 0.75), glow(SAGE, 0.95, 0.95, 0.38, 0.42, 0.55)], []),
    # How it works: dark green-black with a golden amber glow low on the right.
    "process": ([glow(FOREST, 0.12, 0.14, 0.50, 0.55, 0.6)], [glow(AMBER, 0.86, 0.82, 0.27, 0.34, 0.95), glow(DEEP, 0.62, 1.08, 0.24, 0.22, 0.5)]),
    "reviews": ([glow(SAGE, 0.50, -0.05, 0.95, 0.52), glow(FOREST, 0.50, 1.05, 0.95, 0.56)], []),
    # The quietest: a faint green.
    "calm": ([glow(FOREST, 0.30, 0.25, 0.80, 0.85, 0.55)], []),
    # The closing panel, the warmest: deep green with a strong golden glow. The gold sits along the top, so the
    # panel is plainly not the green reviews section as it grows up over it. Keep green the larger share:
    # an earlier version was warm all over and read as a flat rusty brown.
    "closing": ([glow(FOREST, 0.24, 0.86, 0.75, 0.70)], [glow(AMBER, 0.70, 0.03, 0.42, 0.36), glow(DEEP, 1.04, 0.42, 0.16, 0.24, 0.5)]),
}
# The brightest any point may be. Grey text needs 0.063 or less for 4.5 to 1.
LIMIT = 0.056


def paint(greens, warms, size=SIZE):
    """Lays the glows over the base. Values out are sRGB, 0 to 1."""
    w, h = size
    x, y = np.meshgrid((np.arange(w) + 0.5) / w, (np.arange(h) + 0.5) / h)
    base = to_oklab(hex_linear(BASE))

    def layer(glows):
        """How much of the layer shows at each point, and its colour there."""
        if not glows:
            return np.zeros((h, w)), np.zeros((h, w, 3))
        weights = np.stack([s * np.exp(-0.5 * (((x - gx) / rx) ** 2 + ((y - gy) / ry) ** 2)) for _, gx, gy, rx, ry, s in glows])
        cover = 1 - np.prod(1 - weights, axis=0)
        share = weights**2 / (weights**2).sum(axis=0)
        return cover, sum(share[i][..., None] * glows[i][0] for i in range(len(glows)))

    green, green_colour = layer(greens)
    warm, warm_colour = layer(warms)
    # Green steps back wherever a warm glow is, so the two never blend into khaki: between them is the dark base.
    green = green * (1 - warm) ** 2.5
    lab = base + green[..., None] * (green_colour - base)
    # A warm glow dims as it fades but keeps its colour, so its edge is a deep orange, not a grey-brown.
    fade = np.stack([warm, warm**0.7, warm**0.7], axis=-1)
    lab = lab + fade * (warm_colour - lab)
    return to_srgb(np.maximum(from_oklab(lab), 0))


def limit(image, brightest):
    """Pulls the whole image back if any point is brighter than allowed."""
    worst = luminance(to_linear(image)).max()
    return image * (brightest / worst) ** (1 / 2.2) if worst > brightest else image


# ---------- the about sheet ----------

def gaussian(a, sigma):
    """A true Gaussian blur, done with decimals so it leaves no steps."""
    r = int(sigma * 3.5)
    k = np.exp(-0.5 * (np.arange(-r, r + 1) / sigma) ** 2)
    k /= k.sum()
    for axis in (0, 1):
        pad = [(0, 0)] * a.ndim
        pad[axis] = (r, r)
        p = np.pad(a, pad, mode="edge")
        n = a.shape[axis]
        a = sum(wt * np.take(p, np.arange(i, i + n), axis=axis) for i, wt in enumerate(k))
    return a


def sheet(brightest=0.135, richness=1.6, evenness=0.5):
    """The sage sheet Aidan approved: a sketch of sage, green and tan, enlarged, heavily blurred and evened out."""
    w, h = SIZE
    big = (round(w * 1.24), round(h * 1.24))
    src = Image.open("scripts/wash-source/sheet.png").convert("RGB")
    a = np.stack([np.asarray(c.convert("F").resize(big, Image.BICUBIC)) for c in src.split()], axis=-1) / 255
    a = gaussian(a, sigma=w * 44 / 1440)
    x, y = (big[0] - w) // 2, (big[1] - h) // 2
    a = a[y : y + h, x : x + w]
    grey = a @ np.array([0.299, 0.587, 0.114])
    lin = to_linear(np.clip(grey[..., None] + (a - grey[..., None]) * 1.3, 0, 1))
    lum = luminance(lin)[..., None]
    lin = np.maximum(0, lum + (lin - lum) * richness)
    lum = np.maximum(luminance(lin), 1e-6)[..., None]
    return limit(to_srgb(lin * brightest * (lum / lum.max()) ** evenness / lum), brightest)


# ---------- saving ----------

def save(image, path):
    """
    Rounds to whole steps of brightness and saves with no lossy compression.
    Do not mix random speckle into the image itself to hide the steps: stretched over a phone screen each
    dot of it becomes a visible square. The grain and dither.png do that job at the screen's own fineness.
    """
    Image.fromarray(np.rint(np.clip(image, 0, 1) * 255).astype(np.uint8)).save(path, lossless=True, quality=100, method=6)


def dither(path, size=96, seed=7):
    """A see-through speckle: each dot lightens or darkens what is under it by about one step of brightness."""
    rng = np.random.default_rng(seed)
    light = rng.random((size, size)) < 0.5
    alpha = np.where(light, rng.integers(0, 6, (size, size)), rng.integers(0, 22, (size, size)))
    px = np.zeros((size, size, 4), np.uint8)
    px[..., :3] = np.where(light, 255, 0)[..., None]
    px[..., 3] = alpha
    Image.fromarray(px, "RGBA").save(path, optimize=True)


if __name__ == "__main__":
    os.makedirs("public/images/wash", exist_ok=True)
    for name, (greens, warms) in LOOKS.items():
        save(limit(paint(greens, warms), 0.032 if name == "calm" else LIMIT), f"public/images/wash/{name}.webp")
    save(sheet(), "public/images/sheet.webp")
    dither("public/images/dither.png")
