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
    # Real store photographs (client shoot, Dec 2026), colour graded for a warm, low-key premium look (see grade.py in the photo workspace)
    "singh-gun-house-sector-17-store-cabinets": ("real-gun-cabinets.jpg", None, [480, 800, 1200, 1600], None),
    "singh-gun-house-storefront-sector-17-chandigarh": ("real-storefront.jpg", None, [480, 800, 1200, 1600], None),
    "bolt-action-rifles-gun-rack-chandigarh": ("real-rifles-rack.jpg", None, [480, 800, 1200], None),
    "double-barrel-shotguns-gun-rack-chandigarh": ("real-shotguns-rack.jpg", None, [480, 800, 1200], None),
    "pistol-display-counter-singh-gun-house": ("real-pistol-counter.jpg", None, [480, 800, 1200], None),
    "pcp-air-rifle-air-pistol-chandigarh": ("real-air-guns-table.jpg", None, [480, 800, 1200, 1600], None),
    "ammunition-cartridges-singh-gun-house": ("real-ammunition.jpg", None, [480, 800, 1200], None),
    "venom-x-pcp-air-pistol-case-logo": ("real-venom-case.jpg", None, [480, 800, 1200], None),
    "venom-x-pcp-air-pistol-box": ("real-venom-box.jpg", None, [480, 800, 1200], None),
    "sporting-rifles-bolt-actions-singh-gun-house": ("real-rifles-rack-2.jpg", None, [480, 800, 1200], None),
    "side-by-side-shotguns-rack-chandigarh": ("real-shotguns-rack-2.jpg", None, [480, 800, 1200], None),
    "pistols-revolvers-collection": ("revolver.jpg", None, [480, 800, 1200], None),
    "bolt-action-sporting-rifle": ("rifle.jpg", None, [480, 800, 1200], None),
    "double-barrel-shotgun-12-bore": ("shotgun.jpg", None, [480, 800, 1200], None),
    "break-barrel-air-rifle": ("airrifle.jpg", None, [480, 800, 1200], None),
    "gun-cleaning-kit-accessories": ("kit.jpg", None, [480, 800, 1200], None),
    "antique-flintlock-pistol-collectable": ("antique.jpg", None, [480, 800, 1200], None),
    "venom-x-pcp-air-pistol": ("venom-client.jpg", (0, 1020 / 2576, 1, 2209 / 2576), [480, 800, 1000], "light"),
    "venom-x-pcp-air-pistol-in-case": ("venom-client.jpg", (0, 1050 / 2576, 1, 1942 / 2576), [480, 800, 1100], "light"),
    "venom-x-pcp-air-pistol-detail": ("venom-detail-frame.jpg", (0, 1900 / 3840, 1, 3520 / 3840), [480, 800, 1200], "light"),
    # AI-generated editorial images (Canva, Dec 2026) for journal covers: no people, no brands
    "clay-target-shattering-skeet-range-punjab": ("ai-clay-target-skeet-range.jpg", None, [480, 800, 1200, 1600], None),
    "clay-targets-trap-house-skeet-tower-range": ("ai-clay-range-trap-house.jpg", None, [480, 800, 1200, 1600], None),
    "punjab-arms-licence-area-validity-chandigarh": ("punjab-licence-area-validity.jpg", None, [480, 800, 1200, 1600], None),
    "two-clay-targets-breaking-skeet-mixed-team": ("ai-two-clay-targets-skeet-mixed.jpg", None, [480, 800, 1200, 1600], None),
    "shooting-ranges-chandigarh-mohali-panchkula-map": ("tricity-shooting-ranges.png", None, [480, 800, 1200, 1600], None),
    "deposit-licensed-weapons-punjab-election-2027": ("election-deposit-steps.png", None, [480, 800, 1200, 1600], None),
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
