#!/usr/bin/env python3
"""Check the built site: every local file a page or stylesheet points to must exist, and no page may still contain a
{{root}} or <!--include:...--> marker. Run after build.py. Exit code 1 on any problem (CI uses this)."""
import re
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"
SKIP = re.compile(r"^(https?:|mailto:|tel:|javascript:|data:|//|#)")


def main():
    if not SITE.exists():
        print("run python3 scripts/build.py first")
        return 1
    problems, checked = [], 0
    for f in sorted(SITE.rglob("*.html")):
        text = f.read_text(encoding="utf-8")
        for marker in ("{{root}}", "<!--include:"):
            if marker in text:
                problems.append("%s still contains %s" % (f.relative_to(SITE), marker))
        for m in re.finditer(r'(?:src|href)="([^"]+)"', text):
            u = m.group(1)
            if SKIP.match(u):
                continue
            path = u.split("#")[0].split("?")[0]
            if not path:
                continue
            checked += 1
            target = (f.parent / path)
            if target.is_dir():
                target = target / "index.html"
            if not target.exists():
                problems.append("%s -> %s is missing" % (f.relative_to(SITE), u))
    for f in sorted(SITE.rglob("*.css")):
        for m in re.finditer(r'url\("?([^")]+)"?\)', f.read_text(encoding="utf-8")):
            u = m.group(1)
            if SKIP.match(u):
                continue
            checked += 1
            if not (f.parent / u.split("?")[0].split("#")[0]).resolve().exists():
                problems.append("%s -> %s is missing" % (f.relative_to(SITE), u))
    print("checked %d references" % checked)
    for p in problems:
        print("PROBLEM:", p)
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
