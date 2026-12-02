# Conversion playbook for Zoho Backstage campaign pages

Read this in the **Plan** step, before choosing sections. The kit gives you the brand (header, footer, fonts, colours) and the
building blocks (`components/`). This playbook tells you what to build with them. The goal is always the same: a visitor
arrives from an ad, an email or an event, and the page makes it easy and obviously worthwhile to take **one** action.

## 1. Start with one goal

- One page, one conversion: book a demo, start free, register, download, contact sales. Never two competing goals.
- Write the goal in one sentence before anything else: *"Visitors from [source] who [situation] should [action]. Success = [number]."*
- Remove everything that does not help that action. The Zoho header and footer stay (they are the brand); add no other
  navigation and no outbound links apart from legal and privacy.

## 2. Match the message

- The headline echoes the ad, email or button that brought them here: same offer, same words, same promise.
- If the campaign says "Ticketing for conferences in India", the H1 says that, not "The all-in-one event platform".
- Keep the offer, price and dates identical everywhere they appear. A mismatch costs trust and conversions.

## 3. The first screen decides most of it

The first screen (desktop **and** a 375px phone) must show: a headline that states an outcome (12 words or fewer), one or
two sentences on who it is for and how, **one primary button**, one proof point or risk reducer, and a visual or the form.

- Button labels: verb + outcome. "Book my walkthrough", "Start free", "Get the guide". Not "Submit", "Learn more", "Click here".
- Lead with the benefit to the visitor, not the product name or a feature list.
- On a phone the button must be visible without scrolling. Keep the hero short; add the sticky call to action.

## 4. Page recipes (section order)

Pick the recipe that matches the goal, then drop or add sections to fit the evidence you actually have. Order matters: proof
before the ask, objections before the final push, the same action repeated.

| Goal | Sections, in order (component ids) |
|---|---|
| Book a demo / talk to sales | `hero-form` > `proof-logos` > `benefits` > `steps` > `testimonial` > `faq` > `form-section` > `sticky-cta` |
| Start a free trial or sign up | `hero-split` > `proof-logos` > `benefits` > `feature-rows` > `stats` > `testimonial` > `faq` > `offer-band` > `sticky-cta` |
| Register for an event or webinar | `hero-center` (with a dated badge) > `benefits` (what you will learn) > `feature-rows` or `steps` (agenda) > `form-section` > `faq` > `sticky-cta` |
| Download a guide or e-book | `hero-form` > `benefits` (what is inside) > `testimonial` > `faq` |
| Compare / win a switcher | `hero-split` > `comparison` > `benefits` > `steps` (how to switch) > `testimonial` > `faq` > `offer-band` |
| Announce an offer or launch | `hero-center` > `stats` > `benefits` > `offer-band` > `sticky-cta` |
| After any form | `thank-you` (a separate page; fire the conversion event here) |

A short campaign page is 5 to 8 sections. Long pages convert when the purchase is complex or expensive; they do not when
you are only padding.

## 5. Copy

- Benefits before features. Say what changes for the visitor, with a number if you have a real one.
- Plain words, short sentences, "you". Paragraphs of three lines or fewer. One idea per section.
- Headlines promise one thing. Subheads explain how. Buttons say what happens next.
- **Never invent**: customer quotes, names, logos, statistics, prices, awards, deadlines or scarcity. Prices come from
  https://www.zoho.com/backstage/pricing.html. If you do not have it, leave a visible `TODO:` and ask.
- Read the page aloud at the end. Anything that sounds like a brochure gets cut.

## 6. Proof

Closest to the button, strongest first: a named customer quote that states a result > specific numbers with what they
measure > recognisable customer logos > ratings and awards (with source). Place proof under the hero and again before the
final call to action. Anything you cannot source does not go on the page.

## 7. Objections and risk

- Answer the five questions that stop people converting: price, effort, risk, fit, time. Put them in the FAQ, in the visitor's words.
- Put a risk reducer next to the button, only if it is true: free plan, no card needed, cancel anytime, published pricing.
- For comparison pages, be fair and specific. State only what you can prove from the other vendor's own pages.

## 8. Forms

- Ask for the fewest fields you will actually use. Name and work email convert best; add phone only if sales will call.
- One column, visible labels (not placeholder-only), correct input types and `autocomplete`, inline error text, a button that
  states the action, and one line on what happens next and how the data is used with a link to the Privacy Policy.
- The form in the kit is a **prototype**: it validates and shows a thank-you but sends nothing. Set the form's `action` to a
  real endpoint (for example Zoho CRM web-to-lead or Zoho Forms) before the page goes live.
- Repeat the same form lower on the page for visitors who scroll. Keep the fields identical.

## 9. Calls to action

- One primary action, repeated: hero, middle, end, and the sticky bar on phones. Same label, same destination.
- One red button per view. The second action is an outline or white button and must be lower value than the first.
- Keep the query string (UTM parameters) on links that leave the page so attribution survives.

## 10. Layout, imagery and speed

- One focal point per screen. Generous space (100px between sections on desktop). Alternate white and tinted backgrounds for rhythm.
- Real product screenshots beat illustrations and stock photos. Show the product doing the job.
- Compress images (300 KB or less each), give them width and height, and add `loading="lazy"` below the first screen.
  No autoplay video. Aim for the first screen to render in under 2.5 seconds on a mid-range phone.

## 11. Phones first

More than half of campaign traffic is on a phone. Design the 375px layout first, then check desktop.

- Tap targets of at least 44px. Single-column forms. No horizontal scrolling.
- Hero text that fits in one screen with the button. Add `sticky-cta` so the action is always in reach.
- Test with `python3 scripts/build.py --serve` and the browser's device mode at 375px and 768px.

## 12. Accessibility and trust

- Text contrast at least 4.5:1. Every image has alt text. Every input has a label. Focus outlines stay visible.
- One `<h1>`; headings in order. Link text says where it goes ("Read the pricing"), not "here".
- The Zoho footer carries the privacy, security and compliance links; keep it.

## 13. Measure

- Fire one conversion event on the thank-you page (or on form success), and name pages by campaign (`event-ticketing-india`).
- The kit contains no analytics. Add your team's standard tag in the page `<head>` once the page is approved.
- Change one thing at a time when you test. Keep the version that wins.

## 14. Before you publish

- [ ] I can state the single goal and the audience in one sentence, and the first screen serves it
- [ ] The headline matches the ad or email that sends traffic
- [ ] Exactly one primary action; the same label and link everywhere; one red button per view
- [ ] Sections follow a recipe in section 4 and every section earns its place
- [ ] No placeholder text, no `TODO:`, no invented quotes, logos, numbers or prices
- [ ] The form asks only for what is needed, sends to a real endpoint, and a thank-you page exists
- [ ] Looks right at 375px, 768px and desktop; the sticky button works on a phone
- [ ] Images are compressed, have alt text and dimensions
- [ ] `python3 scripts/check.py` reports no problems
- [ ] A maintainer reviewed anything that changed `assets/` or `partials/`

## Brand rules that never change

Use the shared header and footer as they are. Fonts, colours, buttons and spacing come from `docs/style-guide.html`: pick the
font with `var(--f-reg|med|semi|bold)` (never `font-weight: bold`), colours with `var(--...)`, and keep to the type scale.
The design system is fixed; the page structure is yours.
