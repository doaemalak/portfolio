"""Exporte le corpus de Mizan au format compact lu par la démo en ligne.

Usage :
    python tools/build_mizan_corpus.py [chemin/vers/moroccan_legal_final]

Écrit portfolio-html/demo/mizan/corpus.json : une liste d'articles
[code, langue, numéro, texte, url_bo]. Le texte est seulement débarrassé des
espaces et retours à la ligne superflus laissés par l'extraction PDF ;
la normalisation pour BM25 est faite dans le navigateur, comme dans le projet.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

RACINE = Path(__file__).resolve().parents[1]
PROJET = Path(sys.argv[1]) if len(sys.argv) > 1 else RACINE.parent / "moroccan_legal_final"
SORTIE = RACINE / "portfolio-html" / "demo" / "mizan" / "corpus.json"

CODES = {"Code Pénal": "CP", "Code de Procédure Pénale": "CPP", "Code de la Route": "CR"}
ESPACES = re.compile(r"\s+")


def main() -> None:
    articles = []
    for fichier in sorted((PROJET / "data" / "chunks").glob("*.json")):
        for a in json.loads(fichier.read_text(encoding="utf-8")):
            texte = ESPACES.sub(" ", a["text"]).strip()
            if len(texte) < 20:
                continue
            bo = (a.get("texte_fondateur") or {}).get("url", "")
            articles.append([CODES.get(a["law_name"], a["law_name"]), a["language"],
                             str(a["article_number"]), texte, bo])
    SORTIE.parent.mkdir(parents=True, exist_ok=True)
    SORTIE.write_text(json.dumps(articles, ensure_ascii=False, separators=(",", ":")),
                      encoding="utf-8")
    print(f"{len(articles)} articles -> {SORTIE} ({SORTIE.stat().st_size // 1024} Kio)")


if __name__ == "__main__":
    main()
