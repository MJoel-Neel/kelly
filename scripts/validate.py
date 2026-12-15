#!/usr/bin/env python3
"""Contrôles structurels simples pour le portfolio KELLY (bibliothèque standard)."""
from __future__ import annotations
import json
import re
import shutil
import subprocess
import sys
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
errors: list[str] = []

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.local_refs: list[str] = []
        self.anchors: list[str] = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.append(attrs["id"])
        if tag == "a" and attrs.get("href", "").startswith("#"):
            self.anchors.append(attrs["href"][1:])
        for key in ("src", "href"):
            value = attrs.get(key, "")
            if value and not value.startswith(("#", "http:", "https:", "mailto:", "tel:", "data:")):
                if not value.startswith("/"):
                    self.local_refs.append(value)

def check(condition: bool, message: str):
    status = "OK" if condition else "ÉCHEC"
    print(f"[{status}] {message}")
    if not condition:
        errors.append(message)

html_path = ROOT / "index.html"
check(html_path.is_file(), "index.html présent")
parser = PageParser()
if html_path.exists():
    parser.feed(html_path.read_text(encoding="utf-8"))
    duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
    check(not duplicates, "identifiants HTML uniques" + (f" : {duplicates}" if duplicates else ""))
    missing = sorted({item for item in parser.anchors if item not in parser.ids})
    check(not missing, "ancres internes valides" + (f" : {missing}" if missing else ""))
    missing_files = sorted({item for item in parser.local_refs if not (ROOT / item).is_file()})
    check(not missing_files, "ressources locales présentes" + (f" : {missing_files}" if missing_files else ""))

for filename in ("site.webmanifest",):
    try:
        json.loads((ROOT / filename).read_text(encoding="utf-8"))
        check(True, f"{filename} JSON valide")
    except Exception as exc:
        check(False, f"{filename} JSON valide ({exc})")

for filename in ("sitemap.xml", "favicon.svg", "assets/images/social-preview.svg"):
    try:
        ET.parse(ROOT / filename)
        check(True, f"{filename} XML valide")
    except Exception as exc:
        check(False, f"{filename} XML valide ({exc})")

for filename in ("assets/js/site-data.js", "assets/js/app.js"):
    node = shutil.which("node")
    if node:
        result = subprocess.run([node, "--check", str(ROOT / filename)], capture_output=True, text=True)
        check(result.returncode == 0, f"syntaxe JavaScript : {filename}" + (f" ({result.stderr.strip()})" if result.returncode else ""))
    else:
        check(True, f"syntaxe JavaScript ignorée : Node.js absent ({filename})")

check((ROOT / "docs/GUIDE_UTILISATION.md").is_file(), "documentation utilisateur présente")
check((ROOT / ".gitignore").is_file(), ".gitignore présent")

if errors:
    print(f"\n{len(errors)} contrôle(s) en échec.")
    sys.exit(1)
print("\nTous les contrôles structurels ont réussi.")
