#!/usr/bin/env python3
"""
Komprimiert alle Bilder in src/img (außer logovector*).
Ausgabe: public/compressed/ – für die App unter /compressed/... erreichbar.
"""

import os
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    print("Bitte zuerst installieren: pip install Pillow")
    raise SystemExit(1)

ROOT = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "src" / "img"
OUT_DIR = ROOT / "public" / "compressed"  # App nutzt /compressed/...


def should_skip(name: str) -> bool:
    return name.lower().startswith("logovector")
MAX_SIZE = 1920  # längste Seite in px
JPG_QUALITY = 82
PNG_QUALITY = 85  # für PNG mit optimize


def compress_image(path: Path) -> None:
    out_path = OUT_DIR / path.name
    img = Image.open(path)
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")  # PNG ohne Transparenz → JPG spart stark
        ext = ".jpg"
        out_path = out_path.with_suffix(ext)
    else:
        img = img.convert("RGB") if img.mode != "RGB" else img
        ext = path.suffix.lower()

    w, h = img.size
    if max(w, h) > MAX_SIZE:
        ratio = MAX_SIZE / max(w, h)
        new_size = (int(w * ratio), int(h * ratio))
        img = img.resize(new_size, Image.Resampling.LANCZOS)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    if ext in (".jpg", ".jpeg"):
        img.save(out_path, "JPEG", quality=JPG_QUALITY, optimize=True)
    else:
        img.save(out_path, "JPEG", quality=JPG_QUALITY, optimize=True)

    orig_kb = path.stat().st_size / 1024
    new_kb = out_path.stat().st_size / 1024
    print(f"  {path.name}: {orig_kb:.0f} KB → {new_kb:.0f} KB")


def main():
    if not IMG_DIR.exists():
        print(f"Ordner nicht gefunden: {IMG_DIR}")
        return
    to_process = [f for f in IMG_DIR.iterdir() if f.is_file() and not should_skip(f.name)]
    if not to_process:
        print("Keine Bilder zum Komprimieren (logovector wird übersprungen).")
        return
    print(f"Komprimiere {len(to_process)} Bild(er) nach {OUT_DIR} …")
    for path in sorted(to_process):
        try:
            compress_image(path)
        except Exception as e:
            print(f"  Fehler bei {path.name}: {e}")
    print("Fertig.")


if __name__ == "__main__":
    main()
