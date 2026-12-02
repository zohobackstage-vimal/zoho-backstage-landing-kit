#!/usr/bin/env python3
"""Start a new landing page from one of the templates.

    python3 scripts/new_page.py --list
    python3 scripts/new_page.py feature-page my-new-page "My new page title"

Creates pages/<slug>/index.html (live at /<slug>/). Put page-specific images next to it in pages/<slug>/img/.
"""
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TEMPLATES = sorted(p.stem for p in (ROOT / "templates").glob("*.html"))


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__)
        return 0
    if argv[0] == "--list":
        print("templates: " + ", ".join(TEMPLATES))
        return 0
    if len(argv) < 2:
        print(__doc__)
        return 1
    template, slug = argv[0], argv[1]
    title = " ".join(argv[2:]).strip() or slug.replace("-", " ").capitalize()
    if template not in TEMPLATES:
        print("unknown template '%s'. Choose one of: %s" % (template, ", ".join(TEMPLATES)))
        return 1
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug):
        print("the page name must be lower-case words joined by hyphens, for example event-ticketing-india")
        return 1
    dest = ROOT / "pages" / slug / "index.html"
    if dest.exists():
        print("pages/%s already exists" % slug)
        return 1
    html = (ROOT / "templates" / (template + ".html")).read_text(encoding="utf-8")
    html = re.sub(r"<title>.*?</title>", "<title>%s | Zoho Backstage</title>" % title.replace("&", "&amp;"), html, count=1, flags=re.S)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(html, encoding="utf-8")
    print("created pages/%s/index.html from %s" % (slug, template))
    print("next: edit it (look for the placeholder text), then  python3 scripts/build.py --serve  and open http://localhost:8000/%s/" % slug)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
