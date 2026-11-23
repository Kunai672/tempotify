# Tempotify impeccable design pass — handoff

**Status: analysis complete, implementation not started.** The original task
(`imp-impeccable-design-pass-on-tempotify-a8`) was stopped before any UI change was made.
The worktree was clean and the branch had no commits. This document and its companion
baseline file are the first content on the branch.

- Branch: `fm/imp-impeccable-design-pass-on-tempotify-a8`
- Based on: `main` @ `df3d46c` ("Merge branch 'ui/impeccable-11-23-26' into main")
- Companion file: `docs/design-pass-detector-baseline.json`

## What the next agent is picking up

A completed, verified analysis with **zero implementation**. Every finding below was
re-checked against the source at `df3d46c` and against a live detector run before this
document was written. No re-investigation is needed — the work is ready to implement.

## Environment facts (verified)

- Next.js static-export app + Firebase Hosting. `PRODUCT.md` and `DESIGN.md` are at the
  repo root; `.impeccable/design.json` is committed.
- Dependencies are **not** committed. Run `npm ci` before `npm run dev`.
- Spotify OAuth cannot complete without credentials. Verify the public surfaces live
  (`/`, `/about`, `/onboarding`, `/template`, `/editor`, `/auth`, `/contact`, `/privacy`,
  `/terms`) and use the skill's golden/screenshot fallback for authenticated screens.
- Theme is daisyUI `forest`. **The live theme differs from `DESIGN.md`'s frontmatter in one
  important place:** the live `--bc` (base-content) is light `#cbc9c9`, while `DESIGN.md`
  lists `#1f2937`. All contrast math below uses the live theme values.

## How this task failed twice — read this first

The task was stopped twice for the same reason, and it is not a design problem:

1. **Do not read PNG screenshots into the conversation.** Reading screenshot images into the
   agent context triggers a provider content-safety rejection (`422`) and/or the
   "At most 8 image(s) may be provided in one prompt" limit. Both kill the session and every
   later turn. This happened twice.
2. **Verify with the detector's JSON output and DOM measurements, not with images.**
   `impeccable detect --json src public` and `chrome-devtools-axi eval` return contrast
   ratios, geometry, and computed styles — enough to verify every finding here. Capturing
   `impeccable shot` to disk for the record is fine; reading those files back into the
   conversation is what breaks it.
3. **Do not treat `DESIGN.md`'s color frontmatter as gospel for contrast.** It is stale
   relative to the live forest theme. Measure the live theme.

If the agent must look at a rendered page, capture it to disk and describe it from
measurements instead of attaching it to the conversation.

## Scope (unchanged from the original brief)

Frontend UI only. No Firebase config or security rules, no OAuth flow, no backend
behavior, no new dependencies. `DESIGN.md` stays the identity — this is refinement of the
incumbent "Mixtape Wall" visual world, not a redesign or rebrand. Do not replace factual
copy. Do not repair artifact drift as a side effect.

## Verification protocol (what "done" means)

1. `impeccable detect --json src public` — the three baseline warnings in
   `docs/design-pass-detector-baseline.json` should be resolved or explicitly justified.
2. `impeccable detect --json http://localhost:3000/<page> --viewport 1440x900` and the
   same at `--viewport 390x844`, for every public surface touched.
3. `chrome-devtools-axi eval` assertions for the specific geometry claims below
   (contrast pairs, overflow widths, card-text visibility).
4. `npm run build` must pass — this is a static export, so a broken build breaks deploy.

Do not read any PNG into the conversation while doing this.

---

# Findings and queued changes

Verified against `main` @ `df3d46c` and a live detector run. Every file/line reference
below was re-checked in the current tree.

Nothing in this list has been implemented. This is the queued work, in priority order.

Severity key: **P0** = unreadable or fails AA on a public surface · **P1** = broken
responsive layout or accessibility defect · **P2** = craft/polish, on-brand quality ·
**P3** = advisory, optional.

## P0 — Landing "How it works" step cards and template cards have invisible text

`src/app/page.tsx:179` and `src/app/page.tsx:217`

```tsx
className="card card-compact bg-base-content text-base-content p-8 text-center ..."
```

The background token and the text token are the **same** token. In the live forest theme
base-content is `#cbc9c9`, so the heading, the body copy, and the card background are all
`#cbc9c9` — a measured contrast of **1.0:1**. The step cards ("Connect Spotify", "Pick a
Template", "Export & Share") and the template cards render as light-gray blocks with no
readable content. The `01`/`02`/`03` numerals use `text-primary` (`#1eb854`) on that same
`#cbc9c9`, measured **1.6:1**.

This is the single highest-impact defect in the app: the landing page's two main content
blocks are unreadable.

**Fix.** Move to the treatment the rest of the app already uses — `bg-neutral` with
`text-neutral-content`, muted paragraphs at `text-neutral-content/70`. `DESIGN.md` documents
cards as neutral dark `#19362D`; the template picker, the onboarding cards, and the editor
card all already use `bg-neutral text-neutral-content`. Matching them keeps the pass
refinement rather than introducing a new light-card pattern that appears nowhere else.
The `text-primary` numerals keep their accent role and land at roughly **4.95:1** on
`#19362D`, which passes AA.

## P0 — Landing final CTA panel fails contrast and buries its own button

`src/app/page.tsx:296`

```tsx
className="bg-primary rounded-2xl p-10 md:p-16 text-base-content"
```

A full-bleed `#1eb854` panel with `#cbc9c9` body text measures **1.5–1.6:1** (the
`opacity-90` paragraph is worse). The detector flags this on `h2.text-3xl.font-bold` and
`p.text-lg.mb-8`.

Two separate defects are in one element:

1. The text fails AA on the panel.
2. The panel's primary button is itself `btn-primary` — a green button on a green panel
   with no edge separation, so the main conversion action has no affordance.

A full-screen green panel also breaks `DESIGN.md`'s One Voice Rule: forest green is for
primary CTAs and borders, at **under 10% of screen area**.

**Fix.** Make the panel `bg-neutral text-neutral-content` and keep the `btn-primary` inside
it. That restores contrast (light text on `#19362D` ≈ 10.9:1), gives the green button a
dark field to sit on, and pulls the accent back under its documented area budget. This is a
correction *toward* the documented identity, not a redesign.

## P1 — Landing page has no `<h1>`

`src/app/page.tsx` — zero `<h1>` elements. The hero headline is a `div` with
`text-4xl lg:text-6xl` (`src/app/page.tsx:108`).

`/about`, `/onboarding`, and `/template` all have proper `h1`s ("About Tempotify", "Get
Started with Tempotify", "Tempotify Templates"). Only the landing page is missing one.

**Fix.** Make the hero headline an `<h1>`. Cheap, and it fixes the document outline and
screen-reader navigation on the most important page.

## P1 — Mobile overflow: onboarding CTA button is 444px wide in a 390px viewport

Measured live: the onboarding button "Connect your Spotify Account to get started!" spans
`-27..417`, i.e. **444px wide** in a 390px viewport. `scrollWidth` is **417** on
`/onboarding` and **394** on `/`. A daisyUI `btn-lg` with `white-space: nowrap` and long
copy cannot wrap, so the page scrolls horizontally.

Two distinct causes:

- **Onboarding (worst):** the long single-line CTA label. Fix with `max-w-full
  whitespace-normal h-auto py-3` so the label wraps on narrow screens.
- **Navbar (minor, 4px):** the `.menu` is 242px wide starting at x=152, ending at 394.
  Fix by allowing the menu to shrink and scroll internally (`overflow-x-auto`) rather than
  pushing the page wide.

## P1 — Landing hero uses a `mt-[35%]` layout hack

`src/app/page.tsx:108`

```tsx
<div className="text-center mt-[35%] mb-16 md:my-0 md:text-left grow w-full">
```

Measured at 390px: hero text top is 247px while the section starts at 82px — **165px of
dead space** above the headline on mobile. The percentage margin resolves against
container height, so it is also unstable across content changes.

**Fix.** Replace with responsive spacing (`mt-8 md:my-0`).

## P1 — Template artboards are cropped to an arbitrary slice instead of shown whole

This is the template picker (`src/components/template/TemplateListView.tsx`) and the
landing template gallery (`src/app/page.tsx:217`).

The artboards are **9:16** (540×960). In the picker, the figure is `aspect-square`
(250×250) while the image renders 250×445, absolutely positioned at top-left inside an
`overflow-hidden` box — so only the **top 56%** of each template is visible. In the landing
gallery, `object-cover` in a 286×192 landscape band shows a middle slice.

The user cannot judge the template design they are choosing, which is the entire purpose
of this screen.

**Fix.** Show the whole artboard:

- Picker figure → `aspect-[9/16]` with the image at `w-full h-full object-cover` (at the
  exact 9:16 artboard ratio, `object-cover` is an exact fit, no crop). Consider
  `grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5` so mobile shows two columns
  rather than one very tall column.
- Landing gallery → `object-contain` with a `bg-base-100` backdrop so the full artboard is
  visible, using `object-top` so the headline/wordmark is in frame where a crop is
  unavoidable. Measured geometry for a 4-column grid at `md`: ~162px wide artboard → 288px
  tall (exactly `h-72`), so a 4-column layout at `md` and up fits cleanly.

## P1 — Template selection is not keyboard accessible

The picker cards select via click on a non-interactive element. There is no `button`
element, no `aria-pressed`, and no focus ring.

**Fix.** Make the card control a real `<button>` with `aria-pressed` reflecting selection.

## P1 — Wrong alt text on all three onboarding images

`src/app/onboarding/page.tsx:29`, `:64`, `:80`

```tsx
<img src="/images/onboarding/step-1.png" alt="Shoes" />
<img src="/images/onboarding/step-2.png" alt="Shoes" />
<img src="/images/onboarding/step-3.png" alt="Shoes" />
```

Copy-paste error — all three say "Shoes" for what are screenshots of the app's own flow.

**Fix.** Descriptive alts matching each step ("Connect your Spotify account", "Select a
template", "Save your list image"). The file contents could not be visually confirmed
during the analysis because of the screenshot restriction, so confirm them before
finalizing the wording.

## P2 — Footer: accent border on a rounded element (detector warning)

`src/components/main/Footer.tsx:6`

```tsx
<footer className="footer footer-center bg-base-200 text-base-content rounded p-10 border-t-2 border-primary">
```

Detector warning `border-accent-on-rounded`. The craft floor bans "a bar down one side of a
rounded box" in any color. A floating rounded footer bar also reads oddly against a
full-bleed page.

**Fix.** Make the footer full-bleed flat: remove `rounded`, keep `border-t-2
border-primary` as a top accent rule (a full-width box with a top rule is not the
rounded-element antipattern, and it matches the navbar's documented
`border-b-2 border-primary`).

## P2 — Editor preview is a broken image (detector warning)

`src/components/template/TopListView.tsx:211`

```tsx
<img id="preview-display" onLoad={() => setLoading(false)} className={loading ? "hidden" : "block"} />
```

Detector warning `broken-image`: no `src`, no `alt`. The `src` is injected at runtime by
`generatePreview(selectedTemplate.id, "preview-display")`
(`src/components/template/TopListView.tsx:54` and `:272`), so the static source looks
broken to the detector and to assistive tech.

**Fix.** Add an `alt` describing the generated list preview. If the detector still flags the
missing static `src`, an inline ignore comment is the correct resolution — the runtime
injection is legitimate.

## P2 — Two different greens for the primary action

`btn-success` is used for both forward CTAs:

- `src/components/template/TemplateListView.tsx:30` — "Create your list" (the main
  forward action)
- `src/components/template/TopListView.tsx:186` — "Back to templates list" (a secondary
  action)

In the forest theme `--su` is `64.8% 0.150 160` — a bright green, visibly different from
the brand primary `#1eb854`. Two greens on one screen, and the brand color is reserved for
`--p`.

**Fix.** "Create your list" → `btn-primary` (brand green, as `DESIGN.md` specifies for
primary CTAs). "Back to templates list" → `btn-neutral` or `btn-outline` (secondary).

## P2 — Contact page error text is off-palette and fails contrast

`src/app/contact/page.tsx:87`, `:110`, `:130` use `label-text-alt text-red-600`.

`#dc2626` on the dark page background measures roughly **2.76:1**, below the 4.5:1 AA
threshold for small text. `text-red-600` is also not a token in this theme.

**Fix.** Use the theme's `text-error` token, which is bright enough to pass AA on the dark
background and is on-system.

**Open decision for the next agent:** `DESIGN.md`'s Inputs section documents `text-red-600`
for validation messages. The design doc is the identity here, so either update that line in
`DESIGN.md` to match the new token, or keep the current color and fix the contrast by other
means. Do not silently diverge from the design doc — decide and record which way it goes.
(The brief said not to repair artifact drift as a side effect, but this line is a direct
consequence of a change this pass makes, so adjusting it is in scope. Anything unrelated is
not.)

## P2 — Missing alt text on the navbar logo and avatar

`src/components/main/Navbar.tsx:25` (logo) and `:50` (user avatar) have no `alt`
attribute.

**Fix.** `alt="Tempotify logo"` on the logo; a descriptive alt (or `alt=""` if purely
decorative) on the avatar.

## P2 — Repeated identical section entrances, no reduced-motion support

The landing page wraps every section in the same framer-motion fade/`y` entrance, so the
page reads as "everything pops at once". The craft floor calls for one authored moment
rather than the same entrance repeated. framer-motion does not honor
`prefers-reduced-motion` by default, and the `FlipWords` component runs a perpetual timer
regardless.

**Fix.** Keep a single staggered entrance on one content section ("How Tempotify Works")
and let the rest render statically. Add a `useReducedMotion()` guard so `FlipWords` shows
a static word when the user prefers reduced motion.

## P2 — Orphaned words / body copy typography

Several paragraphs end with a single trailing word ("image.", "tracks.", "aesthetic.",
"post.", "content.").

**Fix.** `text-pretty` on body paragraphs (Tailwind 3.4 supports it; this project is on
3.4).

## P2 — Onboarding figure uses off-palette `bg-black`

`src/app/onboarding/page.tsx` — the step figure uses `border-b border-b-primary p-4
bg-black`. `bg-black` is not in the design palette; the documented dark surface is
base-100 `#171212`.

**Fix.** `bg-black` → `bg-base-100`.

**Judgement call left open:** the `border-b-primary` is a one-sided accent border inside a
rounded card. The detector did **not** flag it, and it reads as a divider between the image
and the card body rather than a decorative accent bar. The analysis leaned toward keeping
it. Make that call deliberately rather than by omission.

## P2 — Legal pages' measure is slightly narrow

`/about`, `/privacy`, and `/terms` use `md:w-[30rem]` — 480px ≈ 60–65 characters for 16px
Inter. The craft floor's body-measure target is 65–75ch.

**Fix.** `md:w-[34rem]` (544px ≈ 72ch) across those three pages.

**Keep as-is:** the numbered section headings in the legal pages ("1. Introduction"). The
craft floor bans decorative section numbering, but numbered sections in legal documents aid
reference, so the sequence carries information.

## P3 — Undocumented literal color in the pastel-pink template card

`src/components/template/cards/pastel-pink/PastelPinkCard.tsx:37`

```tsx
style={{ background: "rgba(0, 0, 0, 0.45)" }}
```

Detector advisory `design-system-color`: the black scrim is outside the documented
palette. This scrim renders into the exported JPEG via html-to-image, so it affects the
product's output.

**Fix.** Use the documented base-100 as the scrim base — `rgba(23, 18, 18, 0.45)` — or
`bg-neutral/45` (no literal color at all). Verify the export still looks right after the
change; the export is the product.

---

## Considered and deliberately skipped

- **Typography / display fonts.** `DESIGN.md` prescribes `league_spartan` for display and
  `indie_flower` for headline. Not applied: `indie_flower` is handwriting-only at weight
  400, so `font-bold` would be synthesized, and a font swap cannot be visually verified
  under the no-images constraint. Unverifiable changes were left alone. Revisit only if the
  next agent can look at rendered output.
- **The `/editor` route stub.** `src/app/editor/page.tsx` renders a leftover card with a
  "White flowers" badge and is not linked from the navigation. Its detector output is
  clean. Deleting a route is a scope decision — out of scope for this pass.
- **Onboarding card `shadow-xl`.** `DESIGN.md` says "flat by default" but also documents
  `shadow-xl` as the card-lift vocabulary. The rule is ambiguous; churning it is not worth
  the risk. Left as-is.
- **The onboarding `border-b-primary` divider.** See the open judgement call above.
- **Hero mockup phone.** `border-primary` on a `mockup-phone` is a full border on a
  rounded element — not the banned one-sided accent bar — and the measured image
  dimensions (267×476 inside a 320px frame) fit. No change needed.

---

## Baseline detector output at `df3d46c`

Three source findings, unchanged from the start of the analysis:

```
warning  border-accent-on-rounded  src/components/main/Footer.tsx:6
warning  broken-image              src/components/template/TopListView.tsx:211
advisory design-system-color       src/components/template/cards/pastel-pink/PastelPinkCard.tsx:37
```

Raw JSON: `docs/design-pass-detector-baseline.json`. Re-run `impeccable detect --json src
public` after the fixes — the three should be gone or explicitly justified.
