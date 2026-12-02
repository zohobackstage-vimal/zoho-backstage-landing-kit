# Zoho Backstage landing-page kit

A brand and design kit for Zoho Backstage campaign landing pages. It gives you the real header and footer, Zoho Puvi fonts,
colours, type scale and spacing (identical to zoho.com/backstage), a library of conversion-focused components, and a
playbook of conversion best practice. **It is not a template set.** The structure of every page comes from its campaign goal.

> **Brand assets.** The Zoho Puvi font files and the Zoho / Zoho Backstage names and logos belong to Zoho Corporation.
> They are included only so that pages for Zoho Backstage look right. Do not reuse them for anything else.

## How a page is made: brief, plan, compose

1. **Brief.** One action the visitor should take, who they are, where they come from (ad, email, event), what offer and
   proof you have, whether you need a form.
2. **Plan.** Choose the sections the visitor needs to say yes, in the right order. `PLAYBOOK.md` has a recipe for each
   kind of campaign page (demo request, free trial, event registration, download, comparison, offer).
3. **Compose.** Start from a blank page (header and footer included) and paste in the blocks from `components/`. Write the copy for
   this campaign. Check, then publish.

You need Python 3 (already on most Macs) and Git.

```bash
git clone <this repository>  &&  cd zoho-backstage-landing-kit
python3 scripts/new_page.py event-ticketing-india "Event ticketing for India"   # a blank page: header, footer, empty main
python3 scripts/build.py --serve                                                # http://localhost:8000
```

Open `pages/event-ticketing-india/index.html`, paste the components you planned from `components/<id>.html` into `<main>`,
and replace every placeholder with real copy. Add `--thank-you` to also create the page that follows the form. When you are
happy, run `python3 scripts/check.py`, commit on a branch and open a pull request (see **CONTRIBUTING.md**).

To look around first: `python3 scripts/build.py --serve`, then open http://localhost:8000. The home page links to the live
component gallery (`docs/components.html`), the style guide (`docs/style-guide.html`) and the reference examples.

## Using an AI assistant

Open this folder in Claude Code, Cursor, Codex or Copilot. The assistant reads `AGENTS.md`, briefly introduces the kit, asks
the seven brief questions, proposes a section plan from `PLAYBOOK.md` and `components/`, and only then builds the page. It is
told to use the examples for reference only and never to fill a template with new text. In Claude Code, `/new-page` starts that conversation.

## What is in the kit

| Folder | What | Who edits it |
|---|---|---|
| `PLAYBOOK.md` | Conversion best practice and page recipes | Maintainers |
| `components/` | Copy-paste blocks: heroes, proof, benefits, steps, comparison, forms, FAQ, closing call to action, sticky mobile button, thank-you page | Maintainers |
| `assets/` | Shared CSS, JS, fonts and logos | Maintainers |
| `partials/` | The header, footer and `<head>` (single source for every page) | Maintainers |
| `examples/` | Five of Zoho's own layouts rebuilt, **for reference only** | Maintainers |
| `pages/` | Your pages, one folder each: `pages/<slug>/index.html` | Everyone |
| `docs/` | Style guide and component gallery (built from the same CSS) | Maintainers |
| `scripts/` | `build.py`, `new_page.py`, `check.py` | Maintainers |
| `ci/` | GitHub Actions workflow, off until you switch it on | Maintainers |

`site/` is the built website (generated, not committed).

**Why a tiny build step?** Every page includes the same header and footer from `partials/`. When Zoho changes its menu you
edit one file and every page updates. `scripts/build.py` is about 60 lines of Python with no dependencies.

## The header and footer

They are Zoho's own: the same markup, class names and CSS that zoho.com/backstage uses, so spacing, fonts, colours,
dropdowns, the language list, the phone bottom bar and the footer accordion match the live site. The header sits transparent over
your first section and becomes a white bar after you scroll, as on zoho.com. For a page whose first section is light, put
`data-header="light"` on `<body>`.

Not included, on purpose: the promo banner above the header (a campaign element), the "All Products" mega menu (that button
opens zoho.com's product list) and the chat widget.

## Design rules in brief

- **Fonts.** Zoho Puvi has one file per weight, so choose the weight with a variable and never with `font-weight`:
  `--f-reg` (body), `--f-med`, `--f-semi`, `--f-bold`. Big quotes use `--f-light`.
- **Colours.** `--blue #0c12f4`, `--hub-blue #0d12ea`, `--red #e42527` (buttons), `--navy #0b0c2a`, `--cream #fdf6f1`, `--green #00ff99`.
- **Buttons.** Uppercase 16px SemiBold, 14px 26px, 4px radius (`.zw-btn`): red for the main action, outline or white for the second.
  One red button per view.
- **Spacing.** 100px between sections (72px under 980px, 56px on phones). Cards use 20 to 24px radius.
- **Width.** Header in a 1280px column; body in `.zw-wrap` (1140px).

`docs/style-guide.html` shows every value live.

## Turn on automatic checks (optional, maintainers)

`ci/site.yml` is a GitHub Actions workflow that builds the site and link-checks it on every pull request, and attaches the
built site to the run so a reviewer can open it. It is stored in `ci/` so it is off by default. To switch it on, open the
repository on GitHub, choose **Add file > Create new file**, name it `.github/workflows/site.yml`, paste the contents of
`ci/site.yml` and commit. (Pushing files under `.github/workflows/` from the command line needs a token with the
`workflow` permission, which is why this is done in the browser.) Until then, run `python3 scripts/check.py` locally.

## Things to know

- **Zoho Puvi Light** is used for big quotes. It ships as a TrueType file (about 300 KB) and only downloads on pages with a
  quote. Converting it to `.woff2` would cut that to about 55 KB. The other weights of the family are not included.
- **Placeholder images** (blue boxes labelled with a size) must be replaced with real screenshots.
- **The lead form is a prototype**: it validates and shows a thank-you, and sends nothing. Set the form's `action` to a real
  endpoint before launch.
- **Hosting.** The output in `site/` is plain static files: GitHub Pages, Zoho Catalyst Slate, WorkDrive hosting or any web server.

_Kit built 2026-12-02._
