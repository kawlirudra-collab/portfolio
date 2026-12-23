#!/usr/bin/env python3
"""Trim, resize, optimize cutouts, fallback flood-fill remover, and contact sheet."""

import argparse
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
CUTOUT_DIR = ROOT / "public" / "assets" / "vending" / "cutouts"
LIFT_DIR = ROOT / "scripts" / ".work" / "lift"
CLEAN_DIR = ROOT / "scripts" / ".work" / "clean"
CONTACT_PATH = ROOT / "scripts" / ".work" / "cutouts-contact.png"

SLOTS = [
    ("fumbl", "fumbl__ashtray-original.png"),
    ("yellow-tag", "yellow-tag__yt-tag.jpg"),
    ("xenie", "xenie__xenie-icon-bag.jpg"),
    ("eneavor", "vending__slot-eneavor-raw.png"),
    ("dossier", "vending__slot-dossier-raw.png"),
    ("hire", "vending__slot-hire-raw.png"),
]


def flood_fill_remove(src_path: Path, out_path: Path) -> None:
    """Corner-sampled BFS flood-fill with soft alpha feathering."""
    img = Image.open(src_path).convert("RGB")
    arr = np.array(img, dtype=np.float32)
    h, w, _ = arr.shape
    c = 24
    corners = np.concatenate(
        [
            arr[:c, :c].reshape(-1, 3),
            arr[:c, w - c :].reshape(-1, 3),
            arr[h - c :, :c].reshape(-1, 3),
            arr[h - c :, w - c :].reshape(-1, 3),
        ],
        axis=0,
    )
    bg = np.median(corners, axis=0)
    luma = 0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]
    tol = 28.0 if luma < 80 else 9.0
    tol_hi = tol * 1.8

    dist = np.linalg.norm(arr - bg[None, None, :], axis=2)
    bg_mask = np.zeros((h, w), dtype=bool)
    q = deque()

    for x in range(w):
        if dist[0, x] < tol:
            bg_mask[0, x] = True
            q.append((0, x))
        if dist[h - 1, x] < tol:
            bg_mask[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if dist[y, 0] < tol and not bg_mask[y, 0]:
            bg_mask[y, 0] = True
            q.append((y, 0))
        if dist[y, w - 1] < tol and not bg_mask[y, w - 1]:
            bg_mask[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not bg_mask[ny, nx] and dist[ny, nx] < tol:
                bg_mask[ny, nx] = True
                q.append((ny, nx))

    alpha = np.full((h, w), 255.0, dtype=np.float32)
    alpha[bg_mask] = 0.0
    # Soft ramp near background boundary
    soft = (~bg_mask) & (dist < tol_hi)
    alpha[soft] = np.clip((dist[soft] - tol) / max(tol_hi - tol, 1e-3), 0.0, 1.0) * 255.0

    alpha_img = Image.fromarray(alpha.astype(np.uint8), mode="L").filter(ImageFilter.GaussianBlur(radius=1))
    rgba = img.convert("RGBA")
    rgba.putalpha(alpha_img)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    rgba.save(out_path, format="PNG")
    print(f"[FALLBACK] {src_path.name} -> {out_path.name} (luma={luma:.1f}, tol={tol})")


def trim_and_save(in_path: Path, out_path: Path, max_edge: int = 900) -> tuple:
    img = Image.open(in_path).convert("RGBA")
    alpha = np.array(img.getchannel("A"))
    ys, xs = np.where(alpha > 8)
    if len(xs) == 0:
        raise RuntimeError(f"Empty alpha in {in_path}")
    x0, x1 = int(xs.min()), int(xs.max()) + 1
    y0, y1 = int(ys.min()), int(ys.max()) + 1
    crop = img.crop((x0, y0, x1, y1))

    pad_x = int(round(crop.width * 0.02))
    pad_y = int(round(crop.height * 0.02))
    padded = Image.new("RGBA", (crop.width + pad_x * 2, crop.height + pad_y * 2), (0, 0, 0, 0))
    padded.paste(crop, (pad_x, pad_y))

    long_edge = max(padded.width, padded.height)
    if long_edge > max_edge:
        scale = max_edge / float(long_edge)
        new_size = (max(1, int(round(padded.width * scale))), max(1, int(round(padded.height * scale))))
        padded = padded.resize(new_size, Image.Resampling.LANCZOS)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    padded.save(out_path, format="PNG", optimize=True)
    print(f"[CUTOUT] {out_path.name}: {padded.width}x{padded.height} (aspect={padded.width / padded.height:.3f})")
    return padded.size


def build_contact_sheet() -> None:
    cell_w, cell_h = 300, 300
    cols = len(SLOTS)
    sheet = Image.new("RGB", (cols * cell_w, cell_h * 2 + 40), (20, 21, 23))
    draw = ImageDraw.Draw(sheet)

    for i, (slot, _) in enumerate(SLOTS):
        p = CUTOUT_DIR / f"slot-{slot}.png"
        if not p.exists():
            continue
        im = Image.open(p).convert("RGBA")
        im.thumbnail((cell_w - 36, cell_h - 36), Image.Resampling.LANCZOS)
        ox = i * cell_w + (cell_w - im.width) // 2

        # Row 0: dark #1a1a1a
        dark_bg = Image.new("RGBA", (cell_w - 4, cell_h - 4), (26, 26, 26, 255))
        sheet.paste(dark_bg.convert("RGB"), (i * cell_w + 2, 22))
        sheet.paste(im, (ox, 22 + (cell_h - 4 - im.height) // 2), im)

        # Row 1: alabaster #F6F3E6
        light_bg = Image.new("RGBA", (cell_w - 4, cell_h - 4), (246, 243, 230, 255))
        sheet.paste(light_bg.convert("RGB"), (i * cell_w + 2, cell_h + 24))
        sheet.paste(im, (ox, cell_h + 24 + (cell_h - 4 - im.height) // 2), im)

        draw.text((i * cell_w + 10, 5), f"slot-{slot}.png ({im.width}x{im.height})", fill=(246, 243, 230))

    CONTACT_PATH.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(CONTACT_PATH, format="PNG")
    print(f"[CONTACT] saved {CONTACT_PATH.relative_to(ROOT)}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--fallback", action="append", default=[], help="Slot name(s) to process via flood-fill")
    args = parser.parse_args()

    CUTOUT_DIR.mkdir(parents=True, exist_ok=True)

    for slot, clean_name in SLOTS:
        lift_path = LIFT_DIR / f"{slot}.png"
        if slot in args.fallback or not lift_path.exists():
            flood_fill_remove(CLEAN_DIR / clean_name, lift_path)
        trim_and_save(lift_path, CUTOUT_DIR / f"slot-{slot}.png")

    logo_lift = LIFT_DIR / "fumbl-logo.png"
    if logo_lift.exists():
        trim_and_save(logo_lift, ROOT / "public" / "assets" / "fumbl" / "fumbl-logo-cutout.png", max_edge=900)

    build_contact_sheet()


if __name__ == "__main__":
    main()
