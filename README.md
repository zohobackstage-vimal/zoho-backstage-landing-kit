# Zoho Backstage landing-page kit

Build landing pages that look exactly like zoho.com/backstage: same header, footer, Zoho Puvi fonts, type scale, colours,
buttons and alignment. Five ready-made layouts, one shared header and footer, no framework.

> **Brand assets.** The Zoho Puvi font files and the Zoho / Zoho Backstage names and logos belong to Zoho Corporation.
> They are included only so that pages for Zoho Backstage look right. Do not reuse them for anything else.

## Make a page in five minutes

You need Python 3 (already on most Macs) and Git.

```bash
git clone <this repository>  &&  cd zoho-backstage-landing-kit
python3 scripts/new_page.py --list                                   # the five layouts
python3 scripts/new_page.py feature-page event-ticketing-india "Event ticketing for India"
python3 scripts/build.py --serve                                     # http://localhost:8000/event-ticketing-india/
```

Then open `pages/event-ticketing-india/index.html` and replace the placeholder text, links and images. Each section is
marked with a comment. When you are happy, run `python3 scripts/check.py`, commit on a branch and open a pull request. See
**CONTRIBUTING.md** for the full team workflow.

To just look around first: run `python3 scripts/build.py --serve` and open http://localhost:8000. The home page lists
every layout, and `docs/style-guide.html` shows every colour, type style and spacing rule.

## Using an AI assistant

Open this folder in Claude Code, Cursor, Codex or Copilot. The assistant reads `AGENTS.md`, introduces the kit in a few
sentences, asks five short questions (what the page is for, who it is for, whether it needs a lead form, what content you
have, what to call it), recommends one of the five layouts, and builds the first version for you. In Claude Code you can
also type `/new-page` to start that conversation.

## The five layouts

Zoho Backstage pages are not all built the same. Each template reproduces one live layout, measured from the real pages:

| Template | Based on | Use it for | Sections |
|---|---|---|---|
| `feature-page` | [event-website-builder](https://www.zoho.com/backstage/event-website-builder.html) | One capability, explained in depth | Two-column hero, logo strip, sticky cards with dot indicator, quote, CTA card, related cards, FAQ |
| `service-page` | [jumpstart](https://www.zoho.com/backstage/jumpstart.html) | A service where you want a form fill or a call | Hero with lead form, colour tile mosaic, why, dark extras, journey timeline, plans, stories, FAQ |
| `features-hub` | [features](https://www.zoho.com/backstage/features.html) | Catalogues and solution overviews | Blue hero with pills, sticky category sidebar, numbered sections alternating white and cream, integrations, CTA, FAQ |
| `pricing-page` | [pricing](https://www.zoho.com/backstage/pricing.html) | Plans, prices and add-ons | Dark hero, plan-type and billing toggles, four joined plan cards, add-ons table, demo band, logos, FAQ |
| `simple-landing` | the Comparison Hub | Campaign and comparison pages | Hero, three cards, text and image, FAQ, closing CTA |

## How the repo is organised

```
assets/            shared by every page: css/, js/, fonts/, img/ (logos)       maintainers
partials/          head.html, header.html, footer.html: the single source      maintainers
templates/         the four starting points                                    maintainers
pages/             YOUR pages, one folder each: pages/<slug>/index.html        everyone
docs/              style-guide.html                                            maintainers
scripts/           build.py, new_page.py, check.py                             maintainers
ci/                GitHub Actions workflow (build + link check), off until you switch it on   maintainers
site/              the built website (generated, not committed)
```

**Why a tiny build step?** Every page includes the same header and footer from `partials/`. When Zoho changes its menu you
edit one file and every page updates, instead of fixing a copy in each page. `scripts/build.py` is about 60 lines of
Python with no dependencies.

## Design rules in brief

- **Two columns of width.** The header (logo, menu) sits in a 1280px column. Body content on feature pages and the hub
  sits in a 1140px column; the services page is about 1040px. Use the `.zw-wrap` container for the body.
- **Fonts.** Zoho Puvi has one file per weight, so choose the weight with a variable and never with `font-weight`:
  `--f-reg` (body), `--f-med` (buttons, small emphasis), `--f-semi` (headings on feature pages, FAQ), `--f-bold` (hub headings).
- **Type scale (feature page).** H1 56px, H2 48px, H3 32px, body 18px / 1.8, card title 24px, FAQ question 20px. On the hub:
  H1 40px, H2 28px, card title 21px, body 16px. On the services page section titles are 56px Medium.
- **Colours.** `--blue #0c12f4`, `--hub-blue #0d12ea`, `--red #e42527` (buttons), `--navy #0b0c2a`, `--navy-deep #010131`,
  `--navy-blue #020167`, `--cream #fdf6f1`, `--peach #fff6f0`, `--green #00ff99` (feature-page eyebrow), `--orange #ffad34` (services eyebrow).
- **Buttons.** On these pages buttons are uppercase 16px SemiBold, 14px 26px, 4px radius (`.zw-btn`): red for the main action,
  outline or white for the second. One red button per view.
- **Section rhythm.** 100px of vertical padding (72px under 980px, 56px on phones). Cards use 20 to 24px radius.

See `docs/style-guide.html` for live examples and every value.

## Turn on automatic checks (optional, maintainers)

`ci/site.yml` is a GitHub Actions workflow that builds the site and link-checks it on every pull request, and attaches the
built site to the run so a reviewer can open it. It is stored in `ci/` so it is off by default. To switch it on, open the
repository on GitHub, choose **Add file > Create new file**, name it `.github/workflows/site.yml`, paste the contents of
`ci/site.yml` and commit. (Pushing files under `.github/workflows/` from the command line needs a token with the
`workflow` permission, which is why this is done in the browser.) Until then, run `python3 scripts/check.py` locally.

## Things to know

- **The header menu is a snapshot** of the live zoho.com/backstage menu (read 2026-11-27); the footer matches the live
  footer (read 2026-12-02), without the language switcher and ISO badges. Compare with the live site when Zoho changes them.
- **Zoho Puvi Light** is used for the big quotes, as on zoho.com (`var(--f-light)`). It ships as a TrueType file
  (`assets/fonts/Zoho_Puvi_Light.ttf`, about 300 KB) and only downloads on pages that contain a quote. Converting it to
  `.woff2` would cut that to about 55 KB; if you do, change the `src` in `assets/css/fonts.css`. The other weights of the family
  (Thin to Extra Black, and the italics) are not included. Add a file and an `@font-face` if a page needs one.
- **Placeholder images** (blue boxes labelled with a size) are marked in the templates. Replace them with real screenshots.
- **Request demo / sign-up** buttons point at the real Zoho Backstage pages. The hero form in `service-page` is a working
  prototype: it validates, shows a thank-you message and sends nothing. To collect real leads, set the form's `action`
  to your endpoint (for example Zoho CRM web-to-lead or Zoho Forms).
- **Hosting.** The output in `site/` is plain static files: GitHub Pages, Zoho Catalyst Slate, WorkDrive hosting or any web
  server. `ci/site.yml` can publish to GitHub Pages automatically once it is switched on (below).

_Kit built 2026-12-02._
