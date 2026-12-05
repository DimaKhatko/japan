"""Builds the subset web fonts in src/assets/fonts/*-Sub.woff2 from the full sources.

Dev-only (not part of the build). Re-run after replacing a source font or changing any
Japanese text in src/:
    pip install fonttools brotli
    python3 scripts/subset-font.py
    bun run build

Kyiv Type Sans (main face) and JetBrains Mono (metadata): Latin, Cyrillic and punctuation
ranges in TEXT_UNICODES. Kyiv Type Sans has CONT and MIDL pinned to their defaults; its
`wght` axis is kept whole on purpose (narrowing it re-rounds advance widths and re-wraps
headings that fit to the pixel).

Noto Sans JP (500 and 700): only the kana and kanji that occur anywhere in src/**/*.ts(x),
so the menu sheet (not in the prerender) is covered too.
"""
import io
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "src/assets/fonts"

TEXT_UNICODES = (
    list(range(0x20, 0x7F))  # Basic Latin
    + list(range(0xA0, 0x100))  # Latin-1 (nbsp, «», ©, °, ·, ×, …)
    + [0x2BC]  # ʼ (Ukrainian apostrophe: Імʼя, звʼяжемося)
    + list(range(0x400, 0x460))  # Cyrillic (incl. Ukrainian Є І Ї)
    + [0x490, 0x491, 0x2116]  # Ґ ґ №
    + [0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E]  # dashes, quotes
    + [0x2022, 0x2026, 0x2032, 0x2039, 0x203A, 0x20AC, 0x2122]  # • … ′ ‹ › € ™
    + [0x2190, 0x2191, 0x2192, 0x2193, 0x2194]  # ← ↑ → ↓ ↔
    + [0x2212, 0x2248, 0x2264, 0x2265]  # − ≈ ≤ ≥
)


def is_japanese(ch):
    code = ord(ch)
    return 0x3040 <= code <= 0x30FF or 0x4E00 <= code <= 0x9FFF


def subset_font(src, out, unicodes, pins=None, features=("*",)):
    font = TTFont(src)
    options = subset.Options()
    options.layout_features = list(features)
    options.name_IDs = ["*"]
    options.notdef_outline = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=unicodes)
    subsetter.subset(font)
    if pins:
        buffer = io.BytesIO()
        font.flavor = None
        font.save(buffer)
        font = TTFont(io.BytesIO(buffer.getvalue()), lazy=False)
        font = instancer.instantiateVariableFont(font, pins)
    font.flavor = "woff2"
    font.save(out)
    print(
        f"{out.relative_to(ROOT)}: {src.stat().st_size / 1024:.0f} KiB -> "
        f"{out.stat().st_size / 1024:.1f} KiB"
    )


subset_font(
    FONTS / "KyivTypeSans-VarGX.woff2",
    FONTS / "KyivTypeSans-Sub.woff2",
    TEXT_UNICODES,
    {"CONT": 0, "MIDL": 0},
)
# No code ligatures (liga/calt): «->» must stay two characters.
subset_font(
    FONTS / "JetBrainsMono-Variable.ttf",
    FONTS / "JetBrainsMono-Sub.woff2",
    TEXT_UNICODES,
    features=("kern", "mark", "mkmk", "ccmp", "locl"),
)

japanese = set()
for path in list((ROOT / "src").rglob("*.tsx")) + list((ROOT / "src").rglob("*.ts")):
    japanese.update(ch for ch in path.read_text(encoding="utf-8") if is_japanese(ch))
if not japanese:
    raise SystemExit("No Japanese text found in src/: nothing to subset.")
print(f"Noto Sans JP: {''.join(sorted(japanese))}")
codes = sorted({ord(ch) for ch in japanese} | {0x20})
for weight in ("500", "700"):
    subset_font(FONTS / f"NotoSansJP-{weight}.woff2", FONTS / f"NotoSansJP-{weight}-Sub.woff2", codes)
