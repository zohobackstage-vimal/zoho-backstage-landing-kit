#!/usr/bin/env python3
"""Start a new landing page.

    python3 scripts/new_page.py my-page "My page title"                 a blank page: header, footer, an empty <main>
    python3 scripts/new_page.py my-page "My page title" --thank-you     also creates my-page-thank-you (the page after the form)
    python3 scripts/new_page.py my-page "Title" --from feature-page     only to study how an example is built (reference, not a starting point)
    python3 scripts/new_page.py --list                                  lists the components and the examples

Creates pages/<slug>/index.html (live at /<slug>/). Compose the page from components/<id>.html following PLAYBOOK.md, and put
page-specific images in pages/<slug>/img/.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMPONENTS = sorted(p.stem for p in (ROOT / "components").glob("*.html"))
EXAMPLES = sorted(p.stem for p in (ROOT / "examples").glob("*.html"))

BLANK = """<!doctype html>
<html lang="en">
<head>
<!--include:head-->
<title>%(title)s | Zoho Backstage</title>
<meta name="description" content="TODO: about 150 characters that repeat the promise of the ad or email that sends traffic here">
</head>
<body>
<!--include:header-->

<main id="main">
<!-- GOAL:  TODO one sentence: visitors from [source] who [situation] should [action]. Success = [number].
     PLAN:  TODO the section order as component ids (see PLAYBOOK.md section 4), then paste each components/<id>.html below
            and write the copy for this campaign. Delete this comment when the page is done. -->
%(body)s
</main>

<!--include:footer-->
<script src="{{root}}assets/js/header.js"></script>
<script src="{{root}}assets/js/page.js"></script>
</body>
</html>
"""


def write(slug, title, body, example=None):
    dest = ROOT / "pages" / slug / "index.html"
    if dest.exists():
        print("pages/%s already exists" % slug)
        return False
    if example:
        html = (ROOT / "examples" / (example + ".html")).read_text(encoding="utf-8")
        html = re.sub(r"<!-- REFERENCE EXAMPLE.*?-->", "<!-- TODO: this page started as the %s example. Replace its structure and content with a plan from PLAYBOOK.md. -->" % example, html, count=1, flags=re.S)
        html = re.sub(r"<title>.*?</title>", "<title>%s | Zoho Backstage</title>" % title.replace("&", "&amp;"), html, count=1, flags=re.S)
    else:
        html = BLANK % dict(title=title.replace("&", "&amp;"), body=body)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(html, encoding="utf-8")
    print("created pages/%s/index.html" % slug)
    return True


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__)
        return 0
    if argv[0] == "--list":
        print("components (components/<id>.html): " + ", ".join(COMPONENTS))
        print("examples (reference only): " + ", ".join(EXAMPLES))
        return 0
    flags = [a for a in argv if a.startswith("--")]
    args = [a for a in argv if not a.startswith("--")]
    example = None
    if "--from" in flags:
        i = argv.index("--from")
        example = argv[i + 1] if i + 1 < len(argv) else ""
        args = [a for a in args if a != example]
        if example not in EXAMPLES:
            print("unknown example '%s'. Choose one of: %s" % (example, ", ".join(EXAMPLES)))
            return 1
    if not args:
        print(__doc__)
        return 1
    slug = args[0]
    title = " ".join(args[1:]).strip() or slug.replace("-", " ").capitalize()
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug):
        print("the page name must be lower-case words joined by hyphens, for example event-ticketing-india")
        return 1
    if not write(slug, title, "", example):
        return 1
    if "--thank-you" in flags:
        body = (ROOT / "components" / "thank-you.html").read_text(encoding="utf-8")
        write(slug + "-thank-you", "Thank you", body)
    print("next: compose the page from components/ (PLAYBOOK.md section 4), then  python3 scripts/build.py --serve  and open http://localhost:8000/%s/" % slug)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
