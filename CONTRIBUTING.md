# How the team works in this repo

One shared repository holds every Zoho Backstage landing page. Everyone writes pages; only the maintainers change what
all pages share.

## Who edits what

| Folder | Who | Why |
|---|---|---|
| `pages/<your-page>/` | Anyone on the team | This is your page. One folder per page |
| `components/`, `PLAYBOOK.md` | Maintainers | The shared building blocks and the rules for using them |
| `examples/` | Maintainers | Reference only. Never copy one to make a page |
| `partials/` (header, footer, head) | Maintainers | Change them once and every page updates |
| `assets/` (css, js, fonts, logos) | Maintainers | Shared by every page |
| `docs/` | Maintainers | Style guide and component gallery |

Turn on **branch protection** for `main` (Settings > Branches): require a pull request and one approval, and, once
`ci/site.yml` is switched on (see README), require the "Build site" check to pass. That makes the table above enforceable.

## Making a page

```bash
git checkout -b my-new-page                                      # work on a branch
python3 scripts/new_page.py my-new-page "My new page title"      # blank page; add --thank-you for the page after the form
python3 scripts/build.py --serve                                 # open http://localhost:8000/my-new-page/
```

1. **Brief and plan first** (see `PLAYBOOK.md` sections 1 to 4): the one goal, the audience, the traffic source, and the
   section order. Write the plan as a list of component ids at the top of your pull request.
2. Paste the components into `pages/my-new-page/index.html` between `<main>` and `</main>` and write the copy for this
   campaign. Keep the three `<!--include:...-->` lines.
3. Put the page's own images in `pages/my-new-page/img/` and refer to them as `img/name.png`.
4. Work through the checklist in `PLAYBOOK.md` section 14 and run `python3 scripts/check.py` until it reports no problems.
5. Commit, push the branch and open a pull request. If the automatic checks are switched on, the "Build site" run attaches
   the built site (Artifacts > site) so the reviewer can open it before approving.
6. After approval, merge. If publishing is switched on (see `ci/site.yml`) the page goes live at `/my-new-page/`.

## Rules that keep every page on-brand and effective

- Keep the header and footer includes. Do not paste header or footer HTML into a page.
- Do not start from `examples/`. They show how Zoho's own pages look; a campaign page is structured by its goal.
- Use the CSS classes and `var(--...)` tokens that already exist. If you need a new component, ask a maintainer to add it to
  `components/` and `assets/css/pages.css` so other pages can use it too.
- Never write `font-weight: bold`. Zoho Puvi has one file per weight: use `var(--f-reg)`, `--f-med`, `--f-semi`, `--f-bold`.
- One primary action per page. One red button per view. Never invent quotes, logos, numbers or prices.
- Compress images before committing. Give every image alt text.

## Changing the header, footer or fonts (maintainers)

The header and footer use Zoho's own markup and CSS, captured from zoho.com/backstage (see `landing_kit_src` in the generator,
or re-capture by hand). Edit the file in `partials/` or `assets/`, run `python3 scripts/build.py` and
`python3 scripts/check.py`, and open a pull request. Because every page includes the partials, one change updates them all.
Compare against the live site whenever Zoho changes the navigation.
