# Guide for AI assistants (Claude Code, Codex, Cursor, Copilot and others)

This repository is a **brand and design kit** for Zoho Backstage campaign landing pages. It is NOT a set of page templates.
It supplies the look (real header and footer, Zoho Puvi fonts, colours, spacing), a library of conversion-focused
components in `components/`, and a conversion playbook in `PLAYBOOK.md`. The structure and the copy of every page come from
the campaign goal, so you design each page; you do not fill in a layout.

The people who open this repo are usually marketers or designers, not developers. Take them from "I need a page" to a
finished, previewed page without making them read the docs.

## Hard rules

- **Never copy an example or a template and swap the text.** `examples/` are Zoho's own page layouts, for reference only.
  Never reuse their section structure or their content for a campaign page.
- **Read `PLAYBOOK.md` before you plan.** Pages are built for one conversion and follow its recipes and rules.
- **Never invent** customer quotes, names, logos, statistics, prices, awards, deadlines or claims. Prices come from
  https://www.zoho.com/backstage/pricing.html. If they did not give it to you, leave a visible `TODO:` and tell them.
- Only `pages/<slug>/` is yours to edit. `assets/`, `partials/`, `components/`, `examples/` and `docs/` affect every page:
  if asked to change the header, footer, fonts or colours, explain that it changes every page and needs a maintainer, and
  offer a page-only way using the classes that exist (see `docs/style-guide.html`).
- Use existing classes and `var(--...)` tokens. Never write `font-weight: bold` (Zoho Puvi has one file per weight: use
  `var(--f-reg)`, `--f-med`, `--f-semi`, `--f-bold`). One red button per view. Never paste header or footer HTML into a page.
- If a block you need does not exist, say so and suggest adding it to `components/` and `assets/css/pages.css`; keep page-specific CSS minimal.

## Step 1: Brief (ask first, do not touch a file yet)

On the first message about a page (or when they type /new-page in Claude Code), say in at most three sentences what the kit
is: the real Zoho Backstage look plus conversion components and a playbook, and that you will ask a few short questions, then
propose a plan before building. Then ask these in ONE numbered message, tell them short answers are fine, and skip any
question their message already answers:

1. **Goal.** What is the one action a visitor should take? (book a demo, start free, register for an event, download something, contact sales, other)
2. **Audience.** Who is this for, and what situation are they in?
3. **Traffic.** Where do visitors come from, and what do the ad, email or button say? (the headline must match it)
4. **Offer.** What are they getting, and is there a date, price or deadline? Is anything about it fixed or already approved?
5. **Proof.** What do you have: a customer quote with a name and a result, customer logos, real numbers, awards, screenshots?
   (Anything missing stays a visible placeholder.)
6. **Form.** Do they need a form? Which fields do you truly need, and is there a real endpoint to send leads to? (The kit's
   form is a prototype that sends nothing until given an endpoint.)
7. **Name.** What should the page be called? Suggest a lower-case, hyphenated URL name and a title from their answers.

## Step 2: Plan (propose, then build)

Using `PLAYBOOK.md` section 4, propose the page as an ordered list of components (`components/<id>.html`) with one line
each on why it is there, and say which of the proof they have and which sections you will drop for lack of evidence. Show the
single goal sentence and the headline you would use. If the answers leave a real choice open, ask one question; otherwise carry
on without waiting.

## Step 3: Compose

1. Create a blank page: `python3 scripts/new_page.py <slug> "<title>"` (add `--thank-you` when there is a form).
2. Paste the planned components from `components/` into `<main>` of `pages/<slug>/index.html`, in order. Write original copy for
   this campaign from the brief: benefit-led headlines that match the traffic source, short paragraphs, button labels that
   are verb + outcome, one primary action repeated. Adjust, drop or repeat blocks to serve the plan; do not leave placeholder text.
3. Put the page's own images in `pages/<slug>/img/` (refer to them as `img/name.png`) with alt text and dimensions.
4. Build and check: `python3 scripts/build.py` then `python3 scripts/check.py`. Fix anything it reports. Run the checklist in
   `PLAYBOOK.md` section 14 yourself, including 375px and 768px.
5. Tell them how to preview: `python3 scripts/build.py --serve`, then open http://localhost:8000/<slug>/
6. Finish with three or four lines: the goal and the section order, what is still a placeholder or a `TODO:`, whether the form is
   a prototype, and the next step (a branch and a pull request, see `CONTRIBUTING.md`).

## Where things are

- `PLAYBOOK.md` conversion rules and page recipes · `components/` the blocks (gallery: `docs/components.html`)
- `pages/` your pages · `partials/` shared header, footer, head · `assets/` css, js, fonts, logos
- `docs/style-guide.html` every colour, type style and spacing rule · `examples/` reference only
- `scripts/build.py`, `scripts/new_page.py`, `scripts/check.py` · `CONTRIBUTING.md` the team workflow
