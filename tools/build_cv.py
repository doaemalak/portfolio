"""Exporte cv/cv.html en PDF avec Chrome (ou Edge) sans interface.

Usage : python tools/build_cv.py [sortie.pdf]
Par défaut : portfolio-html/assets/CV_Doae_Malak_Moumen.pdf
"""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
SOURCE = RACINE / "cv" / "cv.html"
SORTIE = Path(sys.argv[1]) if len(sys.argv) > 1 else RACINE / "portfolio-html" / "assets" / "CV_Doae_Malak_Moumen.pdf"

NAVIGATEURS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    "google-chrome", "chromium", "msedge",
]


def navigateur() -> str:
    for n in NAVIGATEURS:
        if Path(n).exists() or shutil.which(n):
            return n
    sys.exit("Aucun navigateur Chromium trouvé.")


def main() -> None:
    SORTIE.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([navigateur(), "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                    f"--print-to-pdf={SORTIE}", SOURCE.as_uri()], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=90)
    print(f"CV exporté : {SORTIE}")


if __name__ == "__main__":
    main()
