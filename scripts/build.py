#!/usr/bin/env python3
"""Build the site: put the shared header, footer and <head> into every page and fix the asset paths.

    python3 scripts/build.py            # writes ./site
    python3 scripts/build.py --serve    # builds, then serves ./site at http://localhost:8000

Sources:   pages/      your landing pages        -> site/<slug>/index.html
           templates/  starting points           -> site/templates/
           docs/       style guide               -> site/docs/
Shared:    partials/head.html, header.html, footer.html (single source of truth), assets/ (css, js, fonts, images)

In a source page write  <!--include:head-->  <!--include:header-->  <!--include:footer-->  and use {{root}} in front of
shared files, for example  {{root}}assets/css/base.css.  No dependencies: Python 3 only.
"""
import functools
import http.server
import shutil
import socketserver
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site"
SOURCES = {"pages": "", "templates": "templates", "docs": "docs"}   # source folder -> folder inside site/
INCLUDES = ("head", "header", "footer")


def partial(name):
    return (ROOT / "partials" / (name + ".html")).read_text(encoding="utf-8")


def build_page(src, dest):
    html = src.read_text(encoding="utf-8")
    for name in INCLUDES:
        html = html.replace("<!--include:%s-->" % name, partial(name))
    depth = len(dest.relative_to(OUT).parts) - 1
    html = html.replace("{{root}}", "../" * depth)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(html, encoding="utf-8")


def build():
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(ROOT / "assets", OUT / "assets")
    count = 0
    for folder, prefix in SOURCES.items():
        base = ROOT / folder
        if not base.exists():
            continue
        for f in sorted(base.rglob("*")):
            if f.is_dir() or f.name.startswith(".") or f.name == "README.md":
                continue
            dest = OUT / prefix / f.relative_to(base)
            if f.suffix == ".html":
                build_page(f, dest)
                count += 1
            else:
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy(f, dest)
    print("built %d pages into %s" % (count, OUT.relative_to(ROOT)))


if __name__ == "__main__":
    build()
    if "--serve" in sys.argv:
        handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(OUT))
        with socketserver.TCPServer(("", 8000), handler) as httpd:
            print("serving http://localhost:8000  (Ctrl+C to stop)")
            try:
                httpd.serve_forever()
            except KeyboardInterrupt:
                pass
