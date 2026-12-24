"""
Makes every background colour image on the site.

Each video has a tiny colour sketch in scripts/wash-source/<slug>.png (96x54). From it this makes:

  public/work/<slug>-blur.webp   the soft blur shown beside the videos, under a slate veil
  public/work/<slug>-deep.webp   the darker, muted glow shown behind the text sections lower down
  public/images/sheet.webp       the lighter sage tint on the about sheet
  public/images/calm.webp        the quiet background of the contact and policy pages
  public/images/dither.png       a faint speckle laid over the colour on phones, doing the job film grain does on computers

Everything is worked out with decimals and only rounded once at the end, and the files are saved without
lossy compression. That matters: these images are stretched over the whole screen, and the squares that
lossy compression leaves in a small dark image show up clearly at that size. Do not convert them to
ordinary (lossy) WebP or JPEG to save space.

"deep", "sheet" and "calm" are set to a fixed brightness, so text over them stays readable whatever the
video looks like.

Run from the top of the project:  python3 scripts/wash.py      Needs Pillow and numpy.
"""
import numpy as np
from PIL import Image

VIDEOS = ["beauty", "fba-charlotte", "interview", "babyliss"]
SIZE = (256, 144)
SLATE = "#141b1f"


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


# ---------- making the soft blur ----------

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
        a = sum(w * np.take(p, np.arange(i, i + n), axis=axis) for i, w in enumerate(k))
    return a


def soft(slug):
    """The sketch, enlarged, heavily blurred and slightly saturated. Values are sRGB, 0 to 1."""
    w, h = SIZE
    big = (round(w * 1.24), round(h * 1.24))
    src = Image.open(f"scripts/wash-source/{slug}.png").convert("RGB")
    a = np.stack([np.asarray(c.convert("F").resize(big, Image.BICUBIC)) for c in src.split()], axis=-1) / 255
    a = gaussian(a, sigma=w * 44 / 1440)
    x, y = (big[0] - w) // 2, (big[1] - h) // 2
    a = a[y : y + h, x : x + w]
    grey = a @ np.array([0.299, 0.587, 0.114])
    return np.clip(grey[..., None] + (a - grey[..., None]) * 1.3, 0, 1)


# ---------- the fixed-brightness versions ----------

def even(image, brightest, richness, evenness):
    """A fill: boosts the colour and sets the brightest point to `brightest` (0 to 1, in light). Used for the about sheet."""
    lin = to_linear(image)
    y = luminance(lin)[..., None]
    lin = np.maximum(0, y + (lin - y) * richness)
    y = np.maximum(luminance(lin), 1e-6)[..., None]
    return limit(to_srgb(lin * brightest * (y / y.max()) ** evenness / y), brightest)


def glow(image, brightest, strength=1.0):
    """
    A glow on slate: the video's colour, muted and pulled towards one warm family, brightest where the video
    is brightest and falling away to plain slate. `strength` below 1 makes it quieter.
    """
    lab = to_oklab(to_linear(image))
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    chroma, hue = np.hypot(a, b), np.degrees(np.arctan2(b, a))

    # One family. Hues are drawn part of the way towards a warm amber-brown, and the cooler a colour is,
    # the more of it is taken out. Strong reds and olive greens end up as soft browns and bronzes.
    away = (hue - WARM + 180) % 360 - 180
    hue = np.radians(WARM + away * np.where(away > 0, PULL_GREEN, PULL_RED))
    chroma = chroma * (COOL + (1 - COOL) * (0.5 + 0.5 * np.cos(np.radians(away))) ** 1.5)
    chroma = CHROMA * np.tanh(chroma / CHROMA_KNEE)

    # Where the glow is: the brighter parts of the video, smoothly.
    t = (L - L.min()) / (L.max() - L.min())
    t = (t * t * (3 - 2 * t)) ** SHAPE * strength

    slate = to_oklab(hex_linear(SLATE))
    top = np.cbrt(brightest)  # near enough for a muted colour; the exact limit is enforced below
    out = np.empty_like(lab)
    out[..., 0] = slate[0] + (top - slate[0]) * t
    out[..., 1] = slate[1] * (1 - t) + chroma * np.cos(hue) * t ** 0.7
    out[..., 2] = slate[2] * (1 - t) + chroma * np.sin(hue) * t ** 0.7
    return limit(to_srgb(np.maximum(from_oklab(out), 0)), brightest)


WARM, PULL_RED, PULL_GREEN, COOL = 60, 0.5, 0.3, 0.35
CHROMA, CHROMA_KNEE, SHAPE = 0.085, 0.09, 0.6


def limit(image, brightest):
    """Pulls the whole image back if any point is brighter than allowed."""
    worst = luminance(to_linear(image)).max()
    return image * (brightest / worst) ** (1 / 2.2) if worst > brightest else image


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
    blurs = {slug: soft(slug) for slug in VIDEOS}
    for slug, image in blurs.items():
        save(image, f"public/work/{slug}-blur.webp")
        save(glow(image, brightest=0.05), f"public/work/{slug}-deep.webp")
    save(even(blurs["babyliss"], brightest=0.135, richness=1.6, evenness=0.5), "public/images/sheet.webp")
    save(glow(blurs["beauty"], brightest=0.03, strength=0.6), "public/images/calm.webp")
    dither("public/images/dither.png")
