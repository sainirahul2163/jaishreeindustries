from PIL import Image, ImageEnhance, ImageFilter
import numpy as np, os

SRC = "/Users/rahul/Downloads/jaishreeind images"
OUT = "/Users/rahul/Documents/jaishree industries/site/public/patterns"
os.makedirs(OUT, exist_ok=True)

# filename -> (pattern id, rotation)
#
# The two slot photos the client sent are byte-identical: one file, saved
# twice. The second name ends "rotate", which is the instruction — the sheet
# shows vertical slots, so it IS end-staggered, and turning it a quarter turn
# gives the side-staggered arrangement. That is not a fudge: the two patterns
# are the same perforation at ninety degrees to each other, which is why the
# library draws them from the same rect with w and h swapped.
MAP = {
    "standard 60\".jpeg": ("round60", 0),
    "straight line.jpeg": ("straightRound", 0),
    "45' optional round.jpeg": ("round45", 0),
    "hexagonal pattern.jpeg": ("hexStag", 0),
    "ornamental.jpeg": ("ornamental", 0),
    "end staggered holes.jpeg": ("endSlot", 0),
    "side staggerd holes rotate.jpeg": ("sideSlot", 90),
    "straight line square: square:straight line rectangular.jpeg": ("straightSquare", 0),
}

SIZE = 480
TARGET = 168.0   # the drawn tiles use #b8bdc2; this sits just under it

def best_crop(im, frac=0.78):
    """Pick the most evenly lit square region of the photo.

    These were shot by hand on a shop floor, so most have a glare band or a
    shadow somewhere. Flat-fielding evens out a gradient but cannot invent
    detail under a blown highlight, so it is better to choose a window that
    never had one. Blur hard to get the lighting alone, then take the window
    whose lighting varies least.
    """
    w, h = im.size
    side = int(min(w, h) * frac)
    light = im.convert("L").filter(ImageFilter.GaussianBlur(min(w, h) / 12))
    lа = np.asarray(light, dtype=np.float32)
    best, box = None, (0, 0)
    for y in np.linspace(0, h - side, 6, dtype=int):
        for x in np.linspace(0, w - side, 6, dtype=int):
            win = lа[y:y + side, x:x + side]
            score = win.std() + abs(win.mean() - 150) * 0.25
            if best is None or score < best:
                best, box = score, (x, y)
    x, y = box
    return im.crop((x, y, x + side, y + side))

def flat_field(im):
    """Even out the lighting.

    Every one of these was shot by hand under shop lighting, so each has a
    bright corner and a dark one. Left alone, a five-column grid of them looks
    like eight different sheets. Dividing by a heavily blurred copy of itself
    removes the lighting gradient and keeps the metal — the standard
    flat-field correction, and much gentler than stretching levels, which
    clipped the texture to white.
    """
    a = np.asarray(im, dtype=np.float32)
    blur = np.asarray(im.filter(ImageFilter.GaussianBlur(SIZE / 11)), dtype=np.float32)
    blur = np.clip(blur, 12, None)
    out = a / blur * blur.mean(axis=(0, 1), keepdims=True)
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))

def grey_world(im):
    a = np.asarray(im, dtype=np.float32)
    m = a.reshape(-1, 3).mean(axis=0)
    a = a * (m.mean() / np.clip(m, 1, None))
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))

for fn, (pid, rot) in MAP.items():
    im = Image.open(os.path.join(SRC, fn)).convert("RGB")
    im = best_crop(im)
    im = im.resize((SIZE, SIZE), Image.LANCZOS)
    if rot:
        im = im.rotate(rot, expand=True)

    im = flat_field(im)
    im = grey_world(im)
    im = ImageEnhance.Color(im).enhance(0.22)

    # Nudge the overall level only — no clipping, so the sheet keeps its grain.
    a = np.asarray(im, dtype=np.float32)
    a = a * (TARGET / max(np.asarray(im.convert("L"), dtype=np.float32).mean(), 1))
    im = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))

    im = ImageEnhance.Contrast(im).enhance(1.02)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=4))

    dest = os.path.join(OUT, f"{pid}.webp")
    im.save(dest, "WEBP", quality=80, method=6)

    # A 144px copy for the sector thumbnails on the home page. They render at
    # 56px, so serving the full swatch there would have cost ~300 KB above the
    # fold to draw six postage stamps.
    tdir = os.path.join(OUT, "thumbs")
    os.makedirs(tdir, exist_ok=True)
    im.resize((144, 144), Image.LANCZOS).save(
        os.path.join(tdir, f"{pid}.webp"), "WEBP", quality=78, method=6
    )
    g = np.asarray(im.convert("L"), dtype=np.float32)
    print(f"{pid:16s} {os.path.getsize(dest)//1024:4d} KB  mean {g.mean():5.1f}  sd {g.std():5.1f}")
