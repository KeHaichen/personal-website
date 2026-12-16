#!/usr/bin/env python3
"""Create the web-ready portrait from the original blue-background photo.

The original file is kept untouched in the project root. This script:
  1. samples the blue backdrop,
  2. builds a soft chroma-key alpha matte,
  3. removes blue spill from edge pixels,
  4. crops to a 4:5 portrait and gently reduces saturation,
  5. writes public/images/portrait.webp (+ a paper-toned QA composite).
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "个人照片.jpg"
OUT_DIR = ROOT / "public" / "images"
PREVIEW_DIR = ROOT / ".preview"


def main() -> None:
    if not SRC.exists():
        raise SystemExit(f"Source photo not found: {SRC}")

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)

    image = Image.open(SRC).convert("RGB")
    rgb = np.asarray(image).astype(np.float32)
    height, width, _ = rgb.shape

    # Sample the backdrop from the outer border (the ID photo has a solid blue field).
    border_width = max(24, width // 50)
    border_pixels = np.concatenate(
        [
            rgb[:border_width, :, :].reshape(-1, 3),
            rgb[-border_width:, :, :].reshape(-1, 3),
            rgb[:, :border_width, :].reshape(-1, 3),
            rgb[:, -border_width:, :].reshape(-1, 3),
        ],
        axis=0,
    )
    backdrop = np.median(border_pixels, axis=0)
    print(f"backdrop RGB: {backdrop.round(1).tolist()}")

    # "Blueness": the backdrop has a strong positive B - max(R, G) score.
    red, green, blue = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    blueness = blue - np.maximum(red, green)
    print(
        "blueness percentiles:",
        {p: round(float(np.percentile(blueness, p)), 1) for p in (1, 5, 15, 50, 85, 95, 99)},
    )

    # Soft matte: 0 in the blue backdrop, 1 on the subject; the transition is 1–2 px.
    low, high = 10.0, 40.0
    alpha = 1.0 - np.clip((blueness - low) / (high - low), 0.0, 1.0)

    # Do not punch holes inside the subject: keep alpha=1 for pixels that are not
    # connected to the outer backdrop. A light edge erode removes the blue fringe.
    alpha_img = Image.fromarray(np.uint8(np.clip(alpha, 0, 1) * 255), mode="L")
    alpha_img = alpha_img.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    alpha = np.asarray(alpha_img).astype(np.float32) / 255.0

    # Decontaminate edge colours using the sampled backdrop.
    a = alpha[..., None]
    foreground = (rgb - (1.0 - a) * backdrop) / np.maximum(a, 0.18)
    foreground = np.clip(foreground, 0, 255)
    foreground = np.where(a > 0.995, rgb, foreground)

    rgba = np.dstack([foreground, alpha * 255.0]).astype(np.uint8)
    cutout = Image.fromarray(rgba, mode="RGBA")

    # 4:5 crop from the top (head and shoulders), then downscale for the web.
    target_ratio = 4 / 5
    crop_width = width
    crop_height = int(round(crop_width / target_ratio))
    if crop_height > height:
        crop_height = height
        crop_width = int(round(crop_height * target_ratio))
    crop = cutout.crop((0, 0, crop_width, crop_height))

    final_height = 1600
    final_width = int(round(final_height * target_ratio))
    crop = crop.resize((final_width, final_height), Image.LANCZOS)

    # Gentle colour grade: keep skin natural, take a little blue/cyan out.
    base = Image.new("RGB", crop.size, (244, 239, 229))
    base.paste(crop, mask=crop.getchannel("A"))
    base = ImageEnhance.Color(base).enhance(0.88)
    base = ImageEnhance.Contrast(base).enhance(1.02)
    graded = np.asarray(base).astype(np.float32)
    # A very small warm shift.
    graded[..., 0] = np.clip(graded[..., 0] * 1.015, 0, 255)
    graded[..., 2] = np.clip(graded[..., 2] * 0.985, 0, 255)
    graded_img = Image.fromarray(graded.astype(np.uint8), mode="RGB")

    # Re-attach the alpha channel (we graded a paper-composited copy).
    result = graded_img.convert("RGBA")
    result.putalpha(crop.getchannel("A"))

    out_path = OUT_DIR / "portrait.webp"
    result.save(out_path, "WEBP", quality=88, method=6, alpha_quality=92)
    print(f"wrote {out_path} ({out_path.stat().st_size:,} bytes)")

    # QA composite on the site's paper colour.
    paper = Image.new("RGB", (final_width + 160, final_height + 160), (244, 239, 229))
    paper.paste(result, (80, 80), result)
    qa_path = PREVIEW_DIR / "portrait-check.png"
    paper.save(qa_path)
    print(f"wrote {qa_path}")


if __name__ == "__main__":
    main()
