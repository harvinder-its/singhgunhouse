"""
Builds the site's responsive WebP images from high-resolution sources.

Usage: python3 scripts/optimize-images.py <source_dir>
Sources are kept outside the repo (camera originals and Canva downloads are 4-6 MB each).
Output: public/images/<seo-name>-<width>.webp plus lib/image-manifest.json (intrinsic size + widths),
which the <Photo> component reads to write srcset, width and height.
"""
import json, os, sys
from PIL import Image, ImageEnhance, ImageFilter

SRC = sys.argv[1] if len(sys.argv) > 1 else "src-images"
OUT = "public/images"
# seo file name: (source file, crop box as fractions or None, widths, extra grade)
JOBS = {
    "singh-gun-house-gunroom-interior": ("hero.jpg", None, [960, 1440, 1920, 2560], None),
    "singh-gun-house-sector-17-store-cabinets": ("store-frame.jpg", (0, 0, 1850 / 2160, 1850 / 3840), [480, 800, 1200], "store"),
    "pistols-revolvers-collection": ("revolver.jpg", None, [480, 800, 1200], None),
    "bolt-action-sporting-rifle": ("rifle.jpg", None, [480, 800, 1200], None),
    "double-barrel-shotgun-12-bore": ("shotgun.jpg", None, [480, 800, 1200], None),
    "break-barrel-air-rifle": ("airrifle.jpg", None, [480, 800, 1200], None),
    "gun-cleaning-kit-accessories": ("kit.jpg", None, [480, 800, 1200], None),
    "antique-flintlock-pistol-collectable": ("antique.jpg", None, [480, 800, 1200], None),
    "venom-x-pcp-air-pistol": ("venom-client.jpg", (0, 1020 / 2576, 1, 2209 / 2576), [480, 800, 1000], "light"),
    "venom-x-pcp-air-pistol-in-case": ("venom-client.jpg", (0, 1050 / 2576, 1, 1942 / 2576), [480, 800, 1100], "light"),
    "venom-x-pcp-air-pistol-detail": ("venom-detail-frame.jpg", (0, 1900 / 3840, 1, 3520 / 3840), [480, 800, 1200], "light"),
    "venom-x-pcp-air-pistol-case-open": ("venom-case-frame.jpg", (0, 1300 / 3840, 1, 2920 / 3840), [480, 800, 1200], "light"),
}

def grade(im, kind):
    if kind == "store":
        im = ImageEnhance.Contrast(im).enhance(1.06)
        im = ImageEnhance.Color(im).enhance(0.95)
    if kind in ("store", "light"):
        im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=3))
    return im

manifest = {}
for name, (src, box, widths, kind) in JOBS.items():
    im = Image.open(os.path.join(SRC, src)).convert("RGB")
    if box:
        W, H = im.size
        im = im.crop((round(box[0] * W), round(box[1] * H), round(box[2] * W), round(box[3] * H)))
    im = grade(im, kind)
    widths = [w for w in widths if w <= im.size[0]] or [im.size[0]]
    for w in widths:
        h = round(im.size[1] * w / im.size[0])
        im.resize((w, h), Image.LANCZOS).save(f"{OUT}/{name}-{w}.webp", "WEBP", quality=74, method=6)
    top = widths[-1]
    manifest[name] = {"w": top, "h": round(im.size[1] * top / im.size[0]), "widths": widths}
    print(name, im.size, widths)

json.dump(manifest, open("lib/image-manifest.json", "w"), indent=1)
