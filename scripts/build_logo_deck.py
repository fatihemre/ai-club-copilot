#!/usr/bin/env python3
"""presentation/index.html'den, her slaytın altında proje/fon logo şeridi olan
ikinci sürümü üretir: presentation/logolu.html

İçerik tek kaynaktan gelir: sunumu düzenledikten sonra bu betiği yeniden çalıştırın.
PDF: scripts/build_logo_deck.py --pdf  (headless Chrome, yerel sunucu gerekmez)
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "presentation" / "index.html"
OUT = ROOT / "presentation" / "logolu.html"
PDF = ROOT / "presentation" / "presentation-logolu.pdf"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

BAND_H = 100  # px, 1080'lik sahnenin altında

CSS = f"""
/* ───────── Logolu sürüm: her slaytın altında proje/fon logoları ───────── */
.slide > .inner{{position:absolute;left:0;right:0;top:0;height:{1080 - BAND_H}px;overflow:hidden}}
.logo-band{{position:absolute;left:0;right:0;bottom:0;height:{BAND_H}px;background:#fff;border-top:1px solid rgba(52,61,69,.12);
  display:flex;align-items:center;justify-content:space-between;padding:0 128px}}
.logo-band .partners{{height:54px}}
.logo-band .diji{{height:66px}}
.counter{{color:var(--silver)}}
"""

BAND = f"""  <div class="logo-band">
    <img class="partners" src="assets/brand/funding-partners.png" alt="Türkiye Ulusal Ajansı · Avrupa Birliği tarafından finanse edilmektedir · İbn Haldun Üniversitesi · İstanbul Gelişim Üniversitesi · STMÜ · SİDER">
    <img class="diji" src="assets/brand/dijikulup.png" alt="DijiKulüp">
  </div>
"""


def build() -> None:
    s = SRC.read_text(encoding="utf-8")

    # kapanış slaytındaki tekil logo şeridi artık her sayfada var → kaldır
    s, n = re.subn(r'\n  <div style="position:absolute;left:128px;right:128px;bottom:40px;[^>]*>\s*<img src="assets/brand/funding-partners\.png"[^>]*>\s*</div>', "", s)
    assert n == 1, "kapanıştaki logo şeridi bulunamadı"

    # ilk ve son slayttaki sağ üst DijiKulüp logosu alt şeritte zaten var → kaldır
    s, n = re.subn(r'\n\s*<img src="assets/brand/dijikulup(?:-white)?\.png"[^>]*>', "", s)
    assert n == 2, f"sağ üst DijiKulüp logoları: {n}"

    s = s.replace("</style>", CSS + "</style>", 1)
    s = s.replace("new BroadcastChannel('ihu-deck')", "new BroadcastChannel('ihu-deck-logolu')")
    s = s.replace("'ihu-presenter'", "'ihu-presenter-logolu'")

    def wrap(m: re.Match) -> str:
        open_tag, body = m.group(1), m.group(2)
        notes = re.search(r"\s*<aside class=\"notes\".*?</aside>", body, re.S)
        content = body[: notes.start()] if notes else body
        rest = body[notes.start():] if notes else ""
        return f'{open_tag}\n<div class="inner">{content}\n</div>\n{BAND}{rest}\n</section>'

    s, n = re.subn(r"(<section class=\"slide[^\"]*\"[^>]*>)(.*?)\n</section>", wrap, s, flags=re.S)
    assert n >= 14, f"beklenenden az slayt: {n}"
    OUT.write_text(s, encoding="utf-8")
    print(f"{OUT.relative_to(ROOT)} · {n} slayt")


def pdf() -> None:
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                    "--allow-file-access-from-files", "--virtual-time-budget=5000",
                    f"--print-to-pdf={PDF}", OUT.as_uri() + "?print"],
                   check=True, stderr=subprocess.DEVNULL)
    print(PDF.relative_to(ROOT))


if __name__ == "__main__":
    build()
    if "--pdf" in sys.argv:
        pdf()
