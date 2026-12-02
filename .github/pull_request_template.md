## What this page or change is

<!-- One line: the page name and the single goal it serves (for example: "Demo requests from the India LinkedIn campaign"). -->

## Plan

<!-- The section order, as component ids, for example: hero-form > proof-logos > benefits > steps > faq > form-section -->

## Checklist

- [ ] I wrote the goal and audience first and the first screen serves them (PLAYBOOK.md sections 1 to 3)
- [ ] The page is composed from `components/`, not copied from `examples/`, and the header and footer includes are untouched
- [ ] No placeholder text or `TODO:` is left, and nothing is invented (quotes, logos, numbers, prices)
- [ ] One primary action, the same everywhere; every button and link goes to a real destination
- [ ] The form sends to a real endpoint and a thank-you page exists (or there is no form)
- [ ] Images are compressed (300 KB or less each), have alt text and dimensions
- [ ] I checked it at 375px, 768px and desktop (`python3 scripts/build.py --serve`)
- [ ] `python3 scripts/check.py` reports no problems
- [ ] If I changed `assets/`, `components/` or `partials/`: a maintainer has reviewed it, because it changes every page
