#!/usr/bin/env python3
"""Detect and cleanly inpaint faint bottom-right sparkle watermarks."""

from collections import deque
import os
from pathlib import Path
import shutil
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_ASSETS = ROOT / "public" / "assets"
BACKUP_ROOT = ROOT / "asset-originals"
WORK_CLEAN = ROOT / "scripts" / ".work" / "clean"
DEBUG_DIR = ROOT / "scripts" / ".work" / "sparkle-debug"

MANUAL_BOXES = {
    "vending/vending-stage-bg.png": [(1186, 598, 1252, 664)],
    "vending/slot-eneavor-raw.png": [(1186, 598, 1252, 664)],
    "vending/slot-dossier-raw.png": [(1186, 598, 1252, 664)],
    "vending/slot-hire-raw.png": [(1186, 598, 1252, 664)],
    "yellow-tag/yt-tag.jpg": [(886, 886, 956, 956)],
    "yellow-tag/yt-vessel.jpg": [(892, 892, 954, 954)],
    "yellow-tag/yt-wallet.jpg": [(892, 892, 954, 954)],
    "yellow-tag/yt-mascot-solo.jpg": [(642, 1252, 700, 1308)],
    "yellow-tag/yt-morph-tag.jpg": [(642, 1252, 700, 1308)],
    "yellow-tag/yt-morph-vessel.jpg": [(632, 1242, 708, 1318)],
    "yellow-tag/yt-morph-wallet.jpg": [(642, 1252, 700, 1308)],
    "xenie/xenie-app-icon.jpg": [(892, 892, 954, 954)],
    "xenie/xenie-hero.jpg": [(2588, 1372, 2694, 1478)],
    "xenie/xenie-icon-bag.jpg": [(888, 890, 958, 960)],
    "xenie/xenie-icon-fit.jpg": [(898, 898, 946, 946)],
    "xenie/xenie-icon-payout.jpg": [(898, 898, 946, 946)],
    "xenie/xenie-phone-mockup.jpg": [(642, 1252, 700, 1306), (690, 1296, 744, 1354)],
}


def backup_once(rel_path: str) -> None:
    src = PUBLIC_ASSETS / rel_path
    dst = BACKUP_ROOT / rel_path
    if not dst.exists():
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)


def source_path(rel_path: str) -> Path:
    bkp = BACKUP_ROOT / rel_path
    return bkp if bkp.exists() else PUBLIC_ASSETS / rel_path


def detect_sparkle(img: Image.Image):
    """Detect a 4-point sparkle in bottom-right using median background subtraction."""
    w, h = img.size
    x0 = int(w * 0.78)
    y0 = int(h * 0.75)
    x1 = int(w * 0.995)
    y1 = int(h * 0.995)

    roi = img.convert("L").crop((x0, y0, x1, y1))
    bg = roi.filter(ImageFilter.MedianFilter(size=41))
    diff = np.abs(np.array(roi, dtype=np.float32) - np.array(bg, dtype=np.float32))
    mask = diff > 12

    rh, rw = mask.shape
    visited = np.zeros_like(mask, dtype=bool)
    candidates = []

    for y in range(rh):
        for x in range(rw):
            if not mask[y, x] or visited[y, x]:
                continue
            q = deque([(y, x)])
            visited[y, x] = True
            area = 0
            minx = maxx = x
            miny = maxy = y
            while q:
                cy, cx = q.popleft()
                area += 1
                if cx < minx:
                    minx = cx
                if cx > maxx:
                    maxx = cx
                if cy < miny:
                    miny = cy
                if cy > maxy:
                    maxy = cy
                for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                    if 0 <= ny < rh and 0 <= nx < rw and mask[ny, nx] and not visited[ny, nx]:
                        visited[ny, nx] = True
                        q.append((ny, nx))
            bw = maxx - minx + 1
            bh = maxy - miny + 1
            aspect = bw / max(bh, 1)
            if 30 <= area <= 5000 and 0.6 <= aspect <= 1.6:
                cx_abs = x0 + (minx + maxx) / 2.0
                cy_abs = y0 + (miny + maxy) / 2.0
                dist_br = ((w - cx_abs) ** 2 + (h - cy_abs) ** 2) ** 0.5
                candidates.append((dist_br, area, (x0 + minx, y0 + miny, x0 + maxx + 1, y0 + maxy + 1)))

    if not candidates:
        return None
    candidates.sort(key=lambda t: t[0])
    return candidates[0][2]


def coons_inpaint(img: Image.Image, box, dilate: int = 6, seed: int = 42) -> Image.Image:
    """Fill box using Coons patch interpolation from surrounding border strips."""
    rgb = img.convert("RGB")
    arr = np.array(rgb, dtype=np.float32)
    h, w, _ = arr.shape

    x0 = max(1, box[0] - dilate)
    y0 = max(1, box[1] - dilate)
    x1 = min(w - 2, box[2] + dilate)
    y1 = min(h - 2, box[3] + dilate)

    bw = x1 - x0 + 1
    bh = y1 - y0 + 1
    if bw <= 2 or bh <= 2:
        return img

    # Use average of 2px border strip for smoother gradients
    left_col = arr[y0 : y1 + 1, max(0, x0 - 3) : x0, :].mean(axis=1, keepdims=True)
    right_col = arr[y0 : y1 + 1, x1 + 1 : min(w, x1 + 4), :].mean(axis=1, keepdims=True)
    top_row = arr[max(0, y0 - 3) : y0, x0 : x1 + 1, :].mean(axis=0, keepdims=True)
    bot_row = arr[y1 + 1 : min(h, y1 + 4), x0 : x1 + 1, :].mean(axis=0, keepdims=True)

    u = np.linspace(0.0, 1.0, bw, dtype=np.float32)[None, :, None]
    v = np.linspace(0.0, 1.0, bh, dtype=np.float32)[:, None, None]

    lr = (1.0 - u) * left_col + u * right_col
    tb = (1.0 - v) * top_row + v * bot_row
    patch = 0.5 * (lr + tb)

    # Match subtle border noise
    border_pixels = np.concatenate(
        [
            arr[y0 : y1 + 1, max(0, x0 - 4) : x0, :].reshape(-1, 3),
            arr[y0 : y1 + 1, x1 + 1 : min(w, x1 + 5), :].reshape(-1, 3),
            arr[max(0, y0 - 4) : y0, x0 : x1 + 1, :].reshape(-1, 3),
            arr[y1 + 1 : min(h, y1 + 5), x0 : x1 + 1, :].reshape(-1, 3),
        ],
        axis=0,
    )
    sigma = float(np.std(border_pixels - np.median(border_pixels, axis=0)))
    sigma = min(max(sigma, 0.0), 3.0)
    rng = np.random.default_rng(seed)
    patch = np.clip(patch + rng.normal(0.0, sigma, size=patch.shape), 0, 255)

    out_arr = arr.copy()
    out_arr[y0 : y1 + 1, x0 : x1 + 1, :] = patch

    # Feathered 3px mask composite
    mask = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask)
    draw.rectangle((x0, y0, x1, y1), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(radius=3))
    m_arr = np.array(mask, dtype=np.float32)[:, :, None] / 255.0

    blended = np.clip(arr * (1.0 - m_arr) + out_arr * m_arr, 0, 255).astype(np.uint8)
    result = Image.fromarray(blended)
    if img.mode == "RGBA":
        result = result.convert("RGBA")
        result.putalpha(img.getchannel("A"))
    return result


def save_debug_pair(rel_path: str, before: Image.Image, after: Image.Image, box) -> None:
    DEBUG_DIR.mkdir(parents=True, exist_ok=True)
    w, h = before.size
    pad = 80
    cx0 = max(0, (box[0] if box else int(w * 0.78)) - pad)
    cy0 = max(0, (box[1] if box else int(h * 0.75)) - pad)
    cx1 = min(w, (box[2] if box else w) + pad)
    cy1 = min(h, (box[3] if box else h) + pad)

    b_crop = before.convert("RGB").crop((cx0, cy0, cx1, cy1))
    a_crop = after.convert("RGB").crop((cx0, cy0, cx1, cy1))
    draw = ImageDraw.Draw(b_crop)
    if box:
        draw.rectangle(
            (box[0] - cx0, box[1] - cy0, box[2] - cx0, box[3] - cy0),
            outline=(255, 60, 60),
            width=2,
        )
    pair = Image.new("RGB", (b_crop.width * 2 + 8, b_crop.height), (20, 21, 23))
    pair.paste(b_crop, (0, 0))
    pair.paste(a_crop, (b_crop.width + 8, 0))
    name = rel_path.replace("/", "__").rsplit(".", 1)[0] + ".png"
    pair.save(DEBUG_DIR / name)


def save_image(img: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    ext = path.suffix.lower()
    if ext in (".jpg", ".jpeg"):
        img.convert("RGB").save(path, format="JPEG", quality=92, optimize=True)
    else:
        img.save(path, format="PNG", optimize=True)


def process_one(rel_path: str, out_path: Path, backup_inplace: bool = False):
    if backup_inplace:
        backup_once(rel_path)
    src = source_path(rel_path)
    img = Image.open(src)
    # Handle PNG with alpha cleanly for detection
    boxes = MANUAL_BOXES.get(rel_path)
    method = "manual"
    if boxes is None:
        detected = detect_sparkle(img)
        boxes = [detected] if detected else []
        method = "auto"

    if not boxes:
        print(f"[SKIP] {rel_path}: no sparkle detected")
        save_image(img, out_path)
        return

    w, h = img.size
    cleaned = img
    for box in boxes:
        clamped = (max(0, box[0]), max(0, box[1]), min(w - 1, box[2]), min(h - 1, box[3]))
        cleaned = coons_inpaint(cleaned, clamped, dilate=6)
    save_image(cleaned, out_path)
    union_box = (
        min(b[0] for b in boxes),
        min(b[1] for b in boxes),
        max(b[2] for b in boxes),
        max(b[3] for b in boxes),
    )
    save_debug_pair(rel_path, img, cleaned, union_box)
    print(f"[CLEAN:{method}] {rel_path} boxes={boxes} size={w}x{h} -> {out_path.relative_to(ROOT)}")


def main() -> None:
    WORK_CLEAN.mkdir(parents=True, exist_ok=True)
    DEBUG_DIR.mkdir(parents=True, exist_ok=True)

    # 1. Stage background -> vending-stage-clean.png (keep original)
    process_one(
        "vending/vending-stage-bg.png",
        PUBLIC_ASSETS / "vending" / "vending-stage-clean.png",
        backup_inplace=False,
    )

    # 2. Cutout source copies -> scripts/.work/clean/
    cutout_sources = [
        "vending/slot-eneavor-raw.png",
        "vending/slot-dossier-raw.png",
        "vending/slot-hire-raw.png",
        "yellow-tag/yt-tag.jpg",
        "fumbl/ashtray-original.png",
        "xenie/xenie-icon-bag.jpg",
    ]
    for rel in cutout_sources:
        out_name = rel.replace("/", "__")
        process_one(rel, WORK_CLEAN / out_name, backup_inplace=False)

    # 3. In-place clean (after backup) for yellow-tag/*.jpg and xenie/* images
    inplace_targets = []
    for p in sorted((PUBLIC_ASSETS / "yellow-tag").glob("*.jpg")):
        inplace_targets.append(f"yellow-tag/{p.name}")
    for p in sorted((PUBLIC_ASSETS / "xenie").iterdir()):
        if p.suffix.lower() in (".jpg", ".jpeg", ".png"):
            inplace_targets.append(f"xenie/{p.name}")

    for rel in inplace_targets:
        process_one(rel, PUBLIC_ASSETS / rel, backup_inplace=True)

    # 4. Sample wall color from vending-stage-clean.png
    stage = Image.open(PUBLIC_ASSETS / "vending" / "vending-stage-clean.png").convert("RGB")
    arr = np.array(stage, dtype=np.float32)
    h, w, _ = arr.shape
    p1 = arr[40:70, 40:70, :]
    p2 = arr[h - 70 : h - 40, 40:70, :]
    mean_rgb = np.concatenate([p1.reshape(-1, 3), p2.reshape(-1, 3)], axis=0).mean(axis=0)
    r, g, b = [int(round(c)) for c in mean_rgb]
    print(f"[WALL] sampled rgb=({r},{g},{b}) hex=#{r:02X}{g:02X}{b:02X} (target #EBE7DF = 235,231,223)")

    # 5. Check video and eneavor preview
    demo = PUBLIC_ASSETS / "fumbl" / "fumbl-demo.mp4"
    print(f"[VIDEO] {demo.name} present={demo.exists()} — skipping conversion (H.264)")
    en_png = PUBLIC_ASSETS / "eneavor" / "eneavor-preview.png"
    print(f"[ENEAVOR] eneavor-preview.png present={en_png.exists()}")


if __name__ == "__main__":
    main()
