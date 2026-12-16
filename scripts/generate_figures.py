#!/usr/bin/env python3
"""Generate the site's hand-drawn schematic figures and favicon.

All figures are original vector drawings generated from small geometric
primitives: no stock images, no external assets. The output lives in
`public/images/figures/` and `public/favicon.svg`.
"""

from __future__ import annotations

import math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FIG_DIR = ROOT / "public" / "images" / "figures"

PAPER = "#F4EFE5"
PAPER_SOFT = "#FBF8F2"
INK = "#1D2621"
GREEN = "#1E4A3C"
GREEN_DEEP = "#17372F"
MOSS = "#DDE5D8"
LINE = "#CFC6B4"
MUTED = "#6E756C"
CORAL = "#A9472F"
CORAL_LIGHT = "#D98A6C"
MINT = "#BFD8CB"


def arc(cx: float, cy: float, r: float, a0: float, a1: float) -> str:
    """SVG arc path from a0 to a1 degrees (clockwise in screen coordinates)."""
    x0 = cx + r * math.cos(math.radians(a0))
    y0 = cy + r * math.sin(math.radians(a0))
    x1 = cx + r * math.cos(math.radians(a1))
    y1 = cy + r * math.sin(math.radians(a1))
    large = 1 if abs(a1 - a0) > 180 else 0
    sweep = 1 if a1 > a0 else 0
    return f"M {x0:.1f} {y0:.1f} A {r:.1f} {r:.1f} 0 {large} {sweep} {x1:.1f} {y1:.1f}"


def wave(x0: float, x1: float, y0: float, amp: float, period: float, phase: float = 0.0, step: float = 3.0) -> str:
    pts = []
    x = x0
    while x <= x1:
        y = y0 + amp * math.sin((x - x0) / period + phase)
        pts.append(f"{x:.1f},{y:.1f}")
        x += step
    return "M " + " L ".join(pts)


def heterochromatin() -> str:
    w, h = 900, 510
    out = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="hc-title hc-desc">',
        '<title id="hc-title">Heterochromatin initiation schematic</title>',
        '<desc id="hc-desc">A string of nucleosomes changes from an open, spaced array into a compacted heterochromatin array marked with H3K9me3. An arrow labelled initiation asks where the transition begins.</desc>',
        "<defs>",
        '<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#F4EFE5" opacity="0.16"/></pattern>',
        '<linearGradient id="condensed" x1="0" x2="1"><stop offset="0" stop-color="#F4EFE5" stop-opacity="0"/><stop offset="0.18" stop-color="#F4EFE5" stop-opacity="0.07"/><stop offset="1" stop-color="#F4EFE5" stop-opacity="0.07"/></linearGradient>',
        '<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>',
        "</defs>",
        f'<rect width="{w}" height="{h}" fill="none"/>',
        f'<rect width="{w}" height="{h}" fill="url(#dots)"/>',
        f'<text x="38" y="44" fill="{PAPER}" opacity="0.62" font-family="IBM Plex Mono, Consolas, monospace" font-size="12" letter-spacing="2.2">FIG. 1 / CHROMATIN</text>',
        f'<text x="862" y="44" fill="{PAPER}" opacity="0.42" font-family="IBM Plex Mono, Consolas, monospace" font-size="11" letter-spacing="1.5" text-anchor="end">SCHEMATIC · NOT TO SCALE</text>',
    ]

    # condensed-region backdrop
    out += [
        '<rect x="420" y="180" width="330" height="176" rx="20" fill="url(#condensed)" stroke="#F4EFE5" stroke-opacity="0.16" stroke-dasharray="4 7"/>',
    ]

    # DNA thread: open on the left, compact on the right.
    out += [
        f'<path d="{wave(48, 345, 272, 9, 36)}" fill="none" stroke="{PAPER}" stroke-width="4.2" stroke-linecap="round" opacity="0.92"/>',
        f'<path d="{wave(48, 345, 272, 9, 36, 0.35)}" fill="none" stroke="{MINT}" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>',
        f'<path d="{wave(420, 855, 272, 4, 19)}" fill="none" stroke="{PAPER}" stroke-width="4.2" stroke-linecap="round" opacity="0.92"/>',
        f'<path d="{wave(420, 855, 272, 4, 19, 0.35)}" fill="none" stroke="{MINT}" stroke-width="1.5" stroke-linecap="round" opacity="0.85"/>',
    ]

    open_x = [112, 174, 236, 298]
    closed_x = [462, 507, 552, 597, 642, 687, 732]
    closed_y = [272, 267, 274, 268, 273, 268, 272]

    def nucleosome(cx: float, cy: float, fill: str, marks: bool = False, delay: float = 0.0) -> list[str]:
        parts = [
            # DNA wrapped around the histone octamer
            f'<path d="{arc(cx, cy, 36, 198, 342)}" fill="none" stroke="{PAPER}" stroke-width="2" opacity="0.62"/>',
            f'<path d="{arc(cx, cy, 36, 18, 162)}" fill="none" stroke="{PAPER}" stroke-width="2" opacity="0.42"/>',
            f'<circle cx="{cx}" cy="{cy}" r="27" fill="{fill}" stroke="{PAPER}" stroke-width="1.6"/>',
            f'<circle cx="{cx}" cy="{cy}" r="15" fill="none" stroke="{GREEN_DEEP}" stroke-width="1.4" opacity="0.35"/>',
        ]
        if marks:
            parts += [
                f'<circle cx="{cx - 8:.1f}" cy="{cy - 22:.1f}" r="3.4" fill="{CORAL_LIGHT}"/>',
                f'<circle cx="{cx + 9:.1f}" cy="{cy - 24:.1f}" r="3.4" fill="{CORAL_LIGHT}"/>',
                f'<circle cx="{cx + 23:.1f}" cy="{cy - 8:.1f}" r="3.4" fill="{CORAL_LIGHT}"/>',
            ]
        return parts

    for i, x in enumerate(open_x):
        out += nucleosome(x, 272 + (i % 2) * 2, PAPER)
    for i, (x, y) in enumerate(zip(closed_x, closed_y)):
        out += nucleosome(x, y, MINT, marks=True)

    # initiation arrow
    out += [
        f'<path d="M 344 272 C 372 272, 388 272, 416 272" fill="none" stroke="{CORAL_LIGHT}" stroke-width="2.4" stroke-linecap="round"/>',
        f'<path d="M 407 263 L 420 272 L 407 281" fill="none" stroke="{CORAL_LIGHT}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
        f'<text x="382" y="202" fill="{CORAL_LIGHT}" font-family="IBM Plex Mono, Consolas, monospace" font-size="16" letter-spacing="2.4" text-anchor="middle">INITIATION?</text>',
        f'<text x="382" y="234" fill="{CORAL_LIGHT}" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="20" text-anchor="middle">起始？</text>',
        f'<text x="382" y="328" fill="{PAPER}" opacity="0.28" font-family="Newsreader, Georgia, serif" font-size="64" font-style="italic" text-anchor="middle">?</text>',
    ]

    # region labels
    out += [
        f'<path d="M 82 365 H 330" stroke="{PAPER}" stroke-opacity="0.32" stroke-width="1"/>',
        f'<text x="82" y="396" fill="{PAPER}" font-family="IBM Plex Mono, Consolas, monospace" font-size="15" letter-spacing="2.2">OPEN CHROMATIN</text>',
        f'<text x="82" y="424" fill="{PAPER}" opacity="0.68" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="18">开放染色质</text>',
        f'<path d="M 446 365 H 766" stroke="{PAPER}" stroke-opacity="0.32" stroke-width="1"/>',
        f'<text x="446" y="396" fill="{PAPER}" font-family="IBM Plex Mono, Consolas, monospace" font-size="15" letter-spacing="2.2">HETEROCHROMATIN</text>',
        f'<text x="446" y="424" fill="{PAPER}" opacity="0.68" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="18">异染色质</text>',
    ]

    # H3K9me3 annotation
    out += [
        f'<path d="M 706 198 L 736 232" stroke="{CORAL_LIGHT}" stroke-width="1.2" opacity="0.8"/>',
        f'<circle cx="736" cy="232" r="2.4" fill="{CORAL_LIGHT}"/>',
        f'<text x="706" y="186" fill="{CORAL_LIGHT}" font-family="IBM Plex Mono, Consolas, monospace" font-size="14" letter-spacing="1.6" text-anchor="end">H3K9me3</text>',
    ]

    out.append("</svg>")
    return "\n".join(out)


def ferritin() -> str:
    w, h = 900, 560
    cx, cy = 292, 306
    out = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="ft-title ft-desc">',
        '<title id="ft-title">Ferritin cage and siRNA assembly schematic</title>',
        '<desc id="ft-desc">A ring of 24 ferritin subunits forms a hollow cage containing three short siRNA duplexes, with labels for the His-tag, the 24-mer cage, siRNA cargo, and acid-induced assembly.</desc>',
        "<defs>",
        '<pattern id="dots2" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#1E4A3C" opacity="0.13"/></pattern>',
        "</defs>",
        f'<rect width="{w}" height="{h}" fill="url(#dots2)"/>',
        f'<text x="38" y="44" fill="{GREEN}" font-family="IBM Plex Mono, Consolas, monospace" font-size="11" letter-spacing="2.2">FIG. 1 / FERRITIN CAGE</text>',
        f'<text x="862" y="44" fill="{MUTED}" font-family="IBM Plex Mono, Consolas, monospace" font-size="10" letter-spacing="1.5" text-anchor="end">SCHEMATIC · NOT TO SCALE</text>',
    ]

    # quiet four-step flow at the bottom
    steps = [(142, 'PLASMID'), (294, 'EXPRESSION'), (472, 'PURIFICATION'), (650, 'ACID ASSEMBLY')]
    out += [
        f'<path d="M 142 520 H 650" stroke="{GREEN}" stroke-opacity="0.25" stroke-width="1" stroke-dasharray="3 7"/>',
    ]
    for x, label in steps:
        out += [
            f'<circle cx="{x}" cy="520" r="3" fill="{PAPER}" stroke="{GREEN}" stroke-width="1.4"/>',
            f'<text x="{x}" y="546" fill="{MUTED}" font-family="IBM Plex Mono, Consolas, monospace" font-size="10" letter-spacing="1.4" text-anchor="middle">{label}</text>',
        ]

    # outer rings
    out += [
        f'<circle cx="{cx}" cy="{cy}" r="172" fill="none" stroke="{GREEN}" stroke-opacity="0.22" stroke-width="1.2" stroke-dasharray="3 7"/>',
        f'<circle cx="{cx}" cy="{cy}" r="112" fill="{PAPER_SOFT}" fill-opacity="0.96" stroke="{GREEN}" stroke-opacity="0.3" stroke-width="1.4" stroke-dasharray="4 6"/>',
    ]

    # 24 subunits
    for i in range(24):
        angle = math.radians(-90 + i * 15)
        x = cx + 150 * math.cos(angle)
        y = cy + 150 * math.sin(angle)
        out += [
            f'<circle cx="{x:.1f}" cy="{y:.1f}" r="21" fill="{MOSS}" stroke="{GREEN}" stroke-width="1.8"/>',
            f'<circle cx="{x:.1f}" cy="{y:.1f}" r="10" fill="{PAPER_SOFT}" stroke="{GREEN}" stroke-opacity="0.35" stroke-width="1"/>',
            f'<circle cx="{x:.1f}" cy="{y:.1f}" r="2.6" fill="{GREEN}" opacity="0.55"/>',
        ]
    # His-tag markers on four subunits
    for i in (1, 2, 3, 4):
        angle = math.radians(-90 + i * 15)
        x = cx + 150 * math.cos(angle)
        y = cy + 150 * math.sin(angle)
        out += [
            f'<rect x="{x - 9:.1f}" y="{y - 28:.1f}" width="18" height="8" rx="4" fill="{CORAL}" transform="rotate({-90 + i * 15 + 90} {x:.1f} {y:.1f})"/>',
        ]

    # siRNA duplexes inside the cavity
    for idx, yy in enumerate((272, 306, 340)):
        out += [
            f'<path d="{wave(244, 340, yy, 4, 15, idx * 0.6)}" fill="none" stroke="{CORAL}" stroke-width="2.4" stroke-linecap="round"/>',
            f'<path d="{wave(244, 340, yy + 9, 4, 15, idx * 0.6 + 0.5)}" fill="none" stroke="{INK}" stroke-width="1.4" stroke-linecap="round" opacity="0.72"/>',
        ]
        for tx in range(252, 336, 12):
            out.append(
                f'<path d="M {tx} {yy + 2} l 0 6" stroke="{CORAL}" stroke-width="1" opacity="0.55"/>'
            )

    # labels and leaders
    out += [
        # His-tag label
        f'<path d="M 222 160 C 196 140, 168 140, 144 154" fill="none" stroke="{CORAL}" stroke-width="1.2"/>',
        f'<circle cx="144" cy="154" r="2.4" fill="{CORAL}"/>',
        f'<text x="132" y="146" fill="{CORAL}" font-family="IBM Plex Mono, Consolas, monospace" font-size="11" letter-spacing="1.4" text-anchor="end">HIS-TAG</text>',
        # cage label
        f'<path d="M 452 250 C 498 232, 526 220, 552 214" fill="none" stroke="{GREEN}" stroke-width="1.2" opacity="0.7"/>',
        f'<circle cx="452" cy="250" r="2.4" fill="{GREEN}"/>',
        f'<text x="562" y="204" fill="{GREEN}" font-family="IBM Plex Mono, Consolas, monospace" font-size="15" letter-spacing="1.8">24 × HFn(+) SUBUNITS</text>',
        f'<text x="562" y="228" fill="{MUTED}" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="16">24mer 铁蛋白笼</text>',
        # siRNA label
        f'<path d="M 356 326 C 470 356, 520 364, 552 366" fill="none" stroke="{CORAL}" stroke-width="1.2" opacity="0.75"/>',
        f'<circle cx="356" cy="326" r="2.4" fill="{CORAL}"/>',
        f'<text x="562" y="368" fill="{CORAL}" font-family="IBM Plex Mono, Consolas, monospace" font-size="15" letter-spacing="1.8">siRNA CARGO</text>',
        f'<text x="562" y="392" fill="{MUTED}" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="16">包载的 siRNA</text>',
        # assembly label
        f'<path d="M 478 440 C 510 426, 532 416, 552 410" fill="none" stroke="{GREEN}" stroke-width="1.2" opacity="0.7"/>',
        f'<circle cx="478" cy="440" r="2.4" fill="{GREEN}"/>',
        f'<text x="562" y="414" fill="{GREEN}" font-family="IBM Plex Mono, Consolas, monospace" font-size="15" letter-spacing="1.8">ACID ASSEMBLY</text>',
        f'<text x="562" y="438" fill="{MUTED}" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="16">酸组装 · HFn(+)/siRNA</text>',
    ]

    out.append("</svg>")
    return "\n".join(out)


def cbass() -> str:
    w, h = 900, 560
    out = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-labelledby="cb-title cb-desc">',
        '<title id="cb-title">PNP-SAVED purification and activity workflow</title>',
        '<desc id="cb-desc">A five-step workflow from plasmid design and protein expression through purification, tag cleavage, and activity assays for the CBASS effector PNP-SAVED.</desc>',
        "<defs>",
        '<pattern id="dots3" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#1E4A3C" opacity="0.13"/></pattern>',
        "</defs>",
        f'<rect width="{w}" height="{h}" fill="url(#dots3)"/>',
        f'<text x="38" y="44" fill="{GREEN}" font-family="IBM Plex Mono, Consolas, monospace" font-size="11" letter-spacing="2.2">FIG. 2 / CBASS EFFECTOR</text>',
        f'<text x="862" y="44" fill="{MUTED}" font-family="IBM Plex Mono, Consolas, monospace" font-size="10" letter-spacing="1.5" text-anchor="end">SCHEMATIC · NOT TO SCALE</text>',
        f'<text x="52" y="112" fill="{GREEN}" font-family="Newsreader, Georgia, serif" font-size="46" font-weight="600">PNP-SAVED</text>',
        f'<text x="54" y="144" fill="{MUTED}" font-family="IBM Plex Mono, Consolas, monospace" font-size="11.5" letter-spacing="1.3">CBASS ANTIPHAGE EFFECTOR · FROM CONSTRUCT TO ACTIVITY</text>',
        f'<path d="M 54 166 H 846" stroke="{GREEN}" stroke-opacity="0.25" stroke-width="1"/>',
        f'<text x="848" y="116" fill="{CORAL}" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="16" text-anchor="end">从构建到活性检测</text>',
    ]

    centers = [(104, 300), (280, 300), (456, 300), (632, 300), (808, 300)]
    labels = [
        ("PLASMID", "质粒设计"),
        ("EXPRESSION", "蛋白表达"),
        ("PURIFICATION", "纯化"),
        ("TAG CLEAVAGE", "Tag 酶切"),
        ("ACTIVITY", "活性检测"),
    ]

    # connectors
    for i in range(4):
        x0 = centers[i][0] + 66
        x1 = centers[i + 1][0] - 66
        out += [
            f'<path d="M {x0} 300 H {x1 - 6}" stroke="{GREEN}" stroke-width="1.4" opacity="0.55"/>',
            f'<path d="M {x1 - 12} 294 L {x1} 300 L {x1 - 12} 306" fill="none" stroke="{GREEN}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.75"/>',
        ]

    for i, ((cx, cy), (en, zh)) in enumerate(zip(centers, labels), start=1):
        out += [
            f'<circle cx="{cx}" cy="{cy}" r="58" fill="{PAPER_SOFT}" stroke="{GREEN}" stroke-opacity="0.55" stroke-width="1.5"/>',
            f'<text x="{cx}" y="{cy - 72}" fill="{CORAL}" font-family="IBM Plex Mono, Consolas, monospace" font-size="12" letter-spacing="1.6" text-anchor="middle">{i:02d}</text>',
            f'<text x="{cx}" y="{cy + 92}" fill="{GREEN}" font-family="IBM Plex Mono, Consolas, monospace" font-size="12" letter-spacing="1.5" text-anchor="middle">{en}</text>',
            f'<text x="{cx}" y="{cy + 116}" fill="{MUTED}" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="16" text-anchor="middle">{zh}</text>',
        ]

    # 01 plasmid
    out += [
        f'<circle cx="104" cy="300" r="27" fill="none" stroke="{GREEN}" stroke-width="2"/>',
        f'<path d="M 84 286 C 96 274, 116 278, 118 294 C 120 312, 104 322, 94 316" fill="none" stroke="{GREEN}" stroke-width="1.6" opacity="0.6"/>',
        f'<path d="M 104 273 A 27 27 0 0 1 126 289" fill="none" stroke="{CORAL}" stroke-width="3" stroke-linecap="round"/>',
        f'<path d="M 86 310 A 27 27 0 0 0 108 328" fill="none" stroke="{MOSS}" stroke-width="3" stroke-linecap="round"/>',
        f'<text x="104" y="254" fill="{MUTED}" font-family="IBM Plex Mono, Consolas, monospace" font-size="9" letter-spacing="1" text-anchor="middle">His / SUMO</text>',
    ]

    # 02 expression (bacterial cell)
    out += [
        f'<rect x="252" y="282" width="56" height="36" rx="18" fill="{MOSS}" stroke="{GREEN}" stroke-width="1.8"/>',
        f'<path d="M 264 294 C 272 286, 286 288, 290 296 C 294 304, 284 312, 274 308" fill="none" stroke="{GREEN}" stroke-width="1.4" opacity="0.7"/>',
        f'<circle cx="296" cy="304" r="3" fill="{CORAL}"/>',
        f'<circle cx="276" cy="302" r="2.2" fill="{GREEN}" opacity="0.55"/>',
        f'<circle cx="266" cy="302" r="2.2" fill="{GREEN}" opacity="0.55"/>',
        f'<path d="M 258 276 l 6 -8 M 272 274 l 2 -9 M 286 274 l 4 -8" stroke="{GREEN}" stroke-width="1.2" opacity="0.5"/>',
    ]

    # 03 purification (column)
    out += [
        f'<rect x="444" y="270" width="24" height="58" rx="12" fill="{PAPER}" stroke="{GREEN}" stroke-width="1.8"/>',
        f'<path d="M 450 286 H 462 M 450 294 H 462 M 450 302 H 462" stroke="{GREEN}" stroke-width="1" opacity="0.45"/>',
    ]
    for cx, cy in ((452, 286), (458, 293), (452, 300), (459, 304)):
        out += [f'<circle cx="{cx}" cy="{cy}" r="3.3" fill="{CORAL}" opacity="0.85"/>']
    out += [
        f'<path d="M 456 330 C 456 338, 452 342, 452 348" fill="none" stroke="{GREEN}" stroke-width="1.4" opacity="0.65"/>',
        f'<path d="M 448 346 C 450 354, 456 354, 458 346 Z" fill="{MOSS}" stroke="{GREEN}" stroke-width="1.2"/>',
    ]

    # 04 tag cleavage
    out += [
        f'<circle cx="620" cy="290" r="9" fill="{MOSS}" stroke="{GREEN}" stroke-width="1.6"/>',
        f'<circle cx="638" cy="290" r="9" fill="{MOSS}" stroke="{GREEN}" stroke-width="1.6"/>',
        f'<circle cx="656" cy="290" r="9" fill="{CORAL}" stroke="{CORAL}" stroke-width="1.6"/>',
        f'<path d="M 629 290 H 629" stroke="{GREEN}" stroke-width="1.6"/>',
        f'<path d="M 647 290 H 647" stroke="{GREEN}" stroke-width="1.6"/>',
        f'<path d="M 629 286 L 647 286" stroke="{GREEN}" stroke-width="1.2" opacity="0.6"/>',
        f'<path d="M 629 294 L 647 294" stroke="{GREEN}" stroke-width="1.2" opacity="0.6"/>',
        f'<path d="M 646 272 L 632 258 M 650 272 L 664 258" stroke="{GREEN}" stroke-width="1.4" stroke-linecap="round"/>',
        f'<path d="M 646 272 L 650 276 M 650 272 L 646 276" stroke="{GREEN}" stroke-width="1.1" opacity="0.7"/>',
        f'<text x="638" y="330" fill="{MUTED}" font-family="IBM Plex Mono, Consolas, monospace" font-size="9" letter-spacing="1" text-anchor="middle">tag cut</text>',
    ]

    # 05 activity (curves)
    out += [
        f'<path d="M 780 330 V 274 H 838" fill="none" stroke="{GREEN}" stroke-width="1.4" opacity="0.7"/>',
        f'<path d="M 786 318 C 800 316, 806 302, 818 296 C 826 292, 832 284, 838 280" fill="none" stroke="{CORAL}" stroke-width="2.2" stroke-linecap="round"/>',
        f'<circle cx="802" cy="310" r="2.6" fill="{CORAL}"/>',
        f'<circle cx="818" cy="297" r="2.6" fill="{CORAL}"/>',
        f'<circle cx="833" cy="282" r="2.6" fill="{CORAL}"/>',
        f'<path d="M 788 285 H 806" stroke="{GREEN}" stroke-width="1" opacity="0.4" stroke-dasharray="2 3"/>',
    ]

    out += [
        f'<path d="M 54 500 H 846" stroke="{GREEN}" stroke-opacity="0.25" stroke-width="1"/>',
        f'<text x="54" y="530" fill="{MUTED}" font-family="IBM Plex Mono, Consolas, monospace" font-size="10" letter-spacing="1.4">CBASS · CYCLIC OLIGONUCLEOTIDE-BASED ANTIPHAGE SIGNALING SYSTEM</text>',
        f'<text x="846" y="530" fill="{CORAL}" font-family="Noto Serif SC, Songti SC, SimSun, serif" font-size="15" text-anchor="end">蛋白纯化 · 活性检测</text>',
    ]

    out.append("</svg>")
    return "\n".join(out)


def favicon() -> str:
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="13" fill="#1E4A3C"/>
  <rect x="5" y="5" width="54" height="54" rx="9" fill="none" stroke="#F4EFE5" stroke-opacity="0.4"/>
  <text x="32" y="42" fill="#F4EFE5" font-family="Georgia, 'Times New Roman', serif" font-size="29" font-weight="600" text-anchor="middle" letter-spacing="-1">HK</text>
  <circle cx="17" cy="49" r="2.2" fill="#D98A6C"/>
  <path d="M 19 49 C 23 46, 26 52, 30 49" fill="none" stroke="#D98A6C" stroke-width="1.3"/>
  <circle cx="32" cy="49" r="2.2" fill="#D98A6C"/>
</svg>
"""


def paper_grain() -> str:
    return """<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
  <filter id="n">
    <feTurbulence type="fractalNoise" baseFrequency="0.86" numOctaves="2" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer><feFuncA type="linear" slope="0.18"/></feComponentTransfer>
  </filter>
  <rect width="220" height="220" filter="url(#n)" opacity="0.42"/>
</svg>
"""


def main() -> None:
    FIG_DIR.mkdir(parents=True, exist_ok=True)
    (ROOT / "public").mkdir(exist_ok=True)
    (FIG_DIR / "heterochromatin.svg").write_text(heterochromatin(), encoding="utf-8")
    (FIG_DIR / "ferritin.svg").write_text(ferritin(), encoding="utf-8")
    (FIG_DIR / "cbass.svg").write_text(cbass(), encoding="utf-8")
    (ROOT / "public" / "favicon.svg").write_text(favicon(), encoding="utf-8")
    (ROOT / "public" / "images" / "paper-grain.svg").write_text(paper_grain(), encoding="utf-8")
    print("wrote figures: heterochromatin.svg, ferritin.svg, cbass.svg, favicon.svg, paper-grain.svg")


if __name__ == "__main__":
    main()
