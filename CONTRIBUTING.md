# How the team works in this repo

One shared repository holds every Zoho Backstage landing page. Everyone writes pages; only the maintainers change what
all pages share.

## Who edits what

| Folder | Who | Why |
|---|---|---|
| `pages/<your-page>/` | Anyone on the team | This is your page. One folder per page |
| `templates/` | Maintainers | Starting points. Copy them, never edit them for a single page |
| `partials/` (header, footer, head) | Maintainers | Change them once and every page updates |
| `assets/` (css, js, fonts, logos) | Maintainers | Shared by every page |
| `docs/` | Maintainers | The style guide |

Turn on **branch protection** for `main` (Settings > Branches): require a pull request and one approval, and, once
`ci/site.yml` is switched on (see README), require the "Build site" check to pass. That makes the table above enforceable.

## Making a page

```bash
git checkout -b my-new-page                       # work on a branch
python3 scripts/new_page.py --list                # see the four layouts
python3 scripts/new_page.py feature-page my-new-page "My new page title"
python3 scripts/build.py --serve                  # open http://localhost:8000/my-new-page/
```

1. Edit `pages/my-new-page/index.html`. Only change the text, links and images inside the sections; each section is
   marked with a comment. Add or remove whole sections freely, but keep the three `<!--include:...-->` lines.
2. Put the page's own images in `pages/my-new-page/img/` and refer to them as `img/name.png`.
3. Run `python3 scripts/check.py` until it reports no problems.
4. Commit, push the branch and open a pull request. If the automatic checks are switched on (see README), the "Build site"
   run attaches the built site (Artifacts > site) so the reviewer can open it before approving.
5. After approval, merge. If publishing is switched on (see `ci/site.yml`) the page goes live at `/my-new-page/`.

## Rules that keep every page on-brand

- Keep the header and footer includes. Do not paste header or footer HTML into a page.
- Use the CSS classes and `var(--...)` tokens that already exist. If you need a new component, ask a maintainer to add
  it to `assets/css/pages.css` so other pages can use it too.
- Never write `font-weight: bold`. Zoho Puvi has one file per weight: use `var(--f-reg)`, `--f-med`, `--f-semi`, `--f-bold`.
- One red button per view. Headlines promise one thing; paragraphs stay under three lines.
- Compress images before committing. Give every image alt text.

## Changing the header, footer or fonts (maintainers)

Edit the file in `partials/` or `assets/`, run `python3 scripts/build.py` and `python3 scripts/check.py`, and open a
pull request. Because every page includes the partials, one change updates them all. The header menu is a snapshot of the live
zoho.com/backstage menu: compare it against the live site whenever Zoho changes navigation.
