# Guide for AI assistants (Claude Code, Codex, Cursor, Copilot and others)

This repository builds Zoho Backstage landing pages. The people who open it are usually marketers or designers, not
developers. Your job is to take them from "I need a page" to a finished, previewed page without making them read the docs.

## When the user starts

On their first message about a page (or when they type /new-page in Claude Code), do this before touching any file:

1. Say, in at most three sentences, what this kit is: Zoho Backstage landing pages with the real header and footer, four
   layouts to start from, and a few commands to build and check. Say you will ask a few short questions to pick the right layout.
2. Ask these questions in ONE message, numbered, with the options shown. Tell them short answers are fine, and skip any
   question their message already answers.
   1. What is the page for?
      a) explain one feature or use case in depth
      b) sell a service and collect leads with a form
      c) show many features at once (a catalogue or overview)
      d) a short campaign or comparison page
      e) plans, prices and add-ons
   2. Who is it for, and what should they do at the end? (sign up free, book a walkthrough, fill in the form, contact sales)
   3. Does the page need a form to capture leads? (The `service-page` form is a working prototype: it shows a thank-you
      message and sends nothing. If they have a real endpoint, set the form's `action` to it. If not, say it is a prototype.)
   4. What do you already have? (screenshots, a customer quote, customer logos, FAQs, plan or pricing details, a feature list.
      Anything missing stays clearly marked as a placeholder.)
   5. What should the page be called? Suggest a URL name (lower-case words joined by hyphens) and a title from their answers.

## Choosing the layout

| The answers say | Use |
|---|---|
| One feature or use case explained in depth, with a sign-up or demo goal | `feature-page` |
| A service, a programme, or any page where a form fill or a call is the goal | `service-page` |
| Many features or categories on one reference page (about 6 or more) | `features-hub` |
| Plans, prices and add-ons, with a sign-up or demo goal | `pricing-page` |
| A short campaign, comparison or alternative page, one idea per screen | `simple-landing` |

Say your pick in one sentence with the reason. If two layouts fit, name both and recommend one. Only ask for a go-ahead if the
answers were ambiguous; otherwise carry on.

## Then do the work

1. Create the page: `python3 scripts/new_page.py <layout> <slug> "<title>"`
2. Edit only `pages/<slug>/index.html`. Replace the placeholder text with real copy based on their answers. Keep the three
   `<!--include:head-->`, `<!--include:header-->` and `<!--include:footer-->` lines and never paste header or footer HTML into a page.
3. Never invent facts: customer quotes, customer names, logos, statistics, prices or claims. Prices in particular must be copied from https://www.zoho.com/backstage/pricing.html. Use what they gave you, otherwise
   leave a visible `TODO:` marker and tell them. Leave Zoho's own published claims in the templates as they are.
4. Put the page's own images in `pages/<slug>/img/` and refer to them as `img/name.png`. Give every image alt text.
5. Build and check: `python3 scripts/build.py` then `python3 scripts/check.py`. Fix anything it reports.
6. Tell them how to preview: `python3 scripts/build.py --serve`, then open http://localhost:8000/<slug>/
7. Finish with three or four lines: what is on the page, what is still a placeholder, and the next step (a branch and a
   pull request, see CONTRIBUTING.md).

## Rules

- Only `pages/<slug>/` is yours to edit. `assets/`, `partials/`, `templates/` and `docs/` affect every page: if the user asks
  to change the header, footer, fonts or colours, explain that it changes every page and needs a maintainer, and first
  offer a page-only way using the classes that already exist (see `docs/style-guide.html`).
- Use existing classes and `var(--...)` tokens. Never write `font-weight: bold`: Zoho Puvi has one file per weight, use
  `var(--f-reg)`, `--f-med`, `--f-semi` or `--f-bold`.
- One red button per view. Headlines promise one thing. Paragraphs stay under three lines.
- Keep the page's own CSS to a minimum; if a new component is needed, say so and suggest it for `assets/css/pages.css`.

## Where things are

- `templates/` the five layouts (copy, never edit for one page) · `pages/` your pages · `partials/` shared header, footer, head
- `assets/` css, js, fonts, logos · `docs/style-guide.html` every colour, type style and spacing rule
- `scripts/build.py`, `scripts/new_page.py`, `scripts/check.py` · `CONTRIBUTING.md` the team workflow
