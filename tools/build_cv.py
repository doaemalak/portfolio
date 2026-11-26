"""Exporte le CV ou la lettre de motivation en PDF avec Chrome (ou Edge) sans interface.

Usage :
    python tools/build_cv.py [sortie.pdf]            cv/cv.html -> CV_Doae_Malak_Moumen.pdf
    python tools/build_cv.py lettre [sortie.pdf]     lettre/lettre.html -> lettre_motivation_Doae_Malak_Moumen.pdf
Les PDF sont écrits par défaut dans portfolio-html/assets/.
"""

from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
ASSETS = RACINE / "portfolio-html" / "assets"
DOCUMENTS = {
    "cv": (RACINE / "cv" / "cv.html", ASSETS / "CV_Doae_Malak_Moumen.pdf"),
    "lettre": (RACINE / "lettre" / "lettre.html", ASSETS / "lettre_motivation_Doae_Malak_Moumen.pdf"),
}
ARGS = sys.argv[1:]
DOC = ARGS.pop(0) if ARGS and ARGS[0] in DOCUMENTS else "cv"
SOURCE, SORTIE = DOCUMENTS[DOC]
if ARGS:
    SORTIE = Path(ARGS[0])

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
