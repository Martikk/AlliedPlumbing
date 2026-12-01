# alliedplumbing.ca — UI/UX critique

Method: dual-agent (A: design review · B: deterministic + browser evidence), isolated until synthesis.
Pages: `/`, `/services/`, `/quote/`, `/contact/`, `/about/`, `/strata/`, `/projects/`, `/projects/west-5th/`, 404 — at 1440, 1024, 768, 375 and 320 px.
Surface mode: **Persuade**. Analysis only; nothing changed, nothing submitted.
No `hallmark` skill exists in this session, so this is impeccable (`critique` + `audit`) alone.

## Framing correction

Both agents independently concluded this is **not** a local residential plumber. The H1 is *"Mechanical contractor for buildings that can't shut down."* Boiler plants, school-district HVAC, strata central-plant replacement. Residential plumbing is service line **02 of 07**. The primary visitor is a strata manager, a school-district facilities manager or a procurement officer. The homeowner with a burst pipe is a real but actively under-served secondary audience, and several findings below turn on that split.

## Design Health Score — 29/40 (Good)

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | Live regions, active nav states, "We reply within one business day" — but stat counters animate through false values and 19,000 px pages give no progress signal |
| 2 | Match system / real world | 4 | Best thing on the site: "a no-heat call at two in the morning", Strata Property Act s.96 used correctly |
| 3 | User control and freedom | 3 | Pause controls, `prefers-reduced-motion`, good 404 — but `/about/#credentials` doesn't scroll to its anchor |
| 4 | Consistency and standards | 2 | Five button treatments compete as primary; two enquiry forms for one intent; nav/footer label drift; services named differently per page |
| 5 | Error prevention | 3 | "For an emergency, call 604-731-1000 rather than filling this in" is excellent; but `*` is visual only and the form is `novalidate` |
| 6 | Recognition over recall | 3 | The `/services/` "Which page you want" router is textbook; the phone number must be re-found after any scroll |
| 7 | Flexibility and efficiency | 2 | Three department emails, project search + filters, a procurement page — yet the highest-frequency action (calling) has zero accelerator |
| 8 | Aesthetic and minimalist design | 2 | Homepage 10,796 px desktop / **18,954 px mobile**; seven CTA styles; the only pinned element is a cookie button |
| 9 | Error recovery | 3 | The 404 is genuinely good; form has an `aria-live="assertive"` region |
| 10 | Help and documentation | 4 | Unusually strong: FAQs, "What to include", the router, the procurement page |
| **Total** | | **29/40** | **Good** |

Both normally-optional heuristics (7, 10) genuinely apply to this surface and are scored.

## Audit Health Score — 13/20 (Acceptable)

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 3 | Fundamentals correct (1 h1/page, no skipped levels, skip link, 13/13 labelled fields, 0 unnamed links or buttons) — but the focus ring measures **1.27–1.72:1** on brand surfaces and 34/38 homepage images carry `alt=""` |
| 2 | Performance | 2 | TTFB 106 ms, load 185 ms, CLS 0.0002, zero third parties — then **4,544.9 KB over 73 requests**, 4,011.7 KB of it images |
| 3 | Responsive design | 3 | Zero horizontal overflow at 320–1024 px, no fixed pixel widths; **49 of 94** interactive elements under 44×44 on mobile |
| 4 | Theming | 2 | A real token layer exists and is bypassed: **161 distinct colour literals**, two grey ramps, four reds, `--focus` defined but ignored, **0** `prefers-color-scheme` rules |
| 5 | Implementation integrity | 3 | 0 console errors, 0 failed requests, valid JSON-LD, honeypot, strong security headers — against a duplicate preload emitted inside `<div id="root">`, a phantom `1600w` srcset candidate and `Screenshot_2025-10-09_at_…PM.png` shipped as production imagery |
| **Total** | | **13/20** | **Acceptable** |

## Design specificity verdict

**Split, and the split is the whole story: the writing is unforgeable, the pictures are interchangeable, the typography doesn't exist.**

The prose is some of the most company-specific B2B copy you will find in the trades. `/strata/` explains that spending from a contingency reserve fund normally needs a ¾ vote, "but where the repair or replacement is recommended in the strata's most current depreciation report, section 96 of the Strata Property Act allows it on a majority vote" — then adds *"Confirm the current wording with your strata manager — we are a contractor, not your lawyer."* `/about/` publishes the Technical Safety BC register entries in the register's own scope wording, states "Both records show no enforcement actions", dates it *"Last checked on November 30, 2026"*, and pre-empts the awkward question of why two company names hold the licences.

Everything visual is template:

- **Typography is 100% OS default.** `document.fonts` is empty; all 357 text elements compute to `ui-sans-serif, system-ui`. The H1 is 72 px system sans. There is no brand typeface and no pairing. (This is also why there are zero webfont requests — a real performance asset, so it is a trade, not purely a fault.)
- **Colour is Tailwind out of the box.** `--ink: #0f172a` (slate-900), `--muted: #4b5563` (gray-600). Only `--brand: #d61e1e` is chosen, and it isn't used consistently.
- **Imagery is AI-generated and recycled.** The hero file is `Gemini_Generated_Image_9on55p9on55p9on5_ga0mso.png`. The crew photo shows four men in polos reading "HVAC", "HVAC", "PLUMB", **"ALWENS"** with caps reading **"PIUMBING"/"HUMBING"** — generative text garbling, full-bleed at 375 px where it is most legible. On `/projects/`, **36 `<img>` elements draw from 8 files**; one appears 7×, the crew photo 6×, and the Capilano Birch and Capilano Alder cards sit side by side with the identical image.
- **Interchangeable parts, named:** system font stack; Tailwind slate/gray/indigo palette; rounded-8px pills; the 01–07 alternating image/text service list; the three-up team row; the logo marquee; the stat-counter band; the "eyebrow kicker + two-line H2 + ghost button right" section header used six times on the homepage.

The direction of the mismatch is the problem. The copy is evidence-grade; the imagery is synthetic. A sceptical reader resolves that contradiction by discounting the copy.

**Deterministic scan.** `detect.mjs` on five prerendered pages: **exit 2, 30 findings, 2 rules.** 27 × `gray-on-color` are **all false positives** — the rule pairs `text-*` and `bg-*` classes on the same source line, and this HTML is prerendered with 43,113 characters on a single line, so proximity is meaningless. An independent contrast walk over 228 visible text elements confirmed **zero** real failures of that kind. 3 × `radial-halo` are real markup: a blurred `#60a5fa` radial blob on the dark CTA card on `/services/` and `/contact/` is textbook generated decoration; the `/about/` variant at 7% opacity is a non-issue.

**Visual overlays: none available.** `scripts/detect.js` does not exist in the installed skill, the browser detector is 360 KB / 8,283 lines (too large to inject through the page console), and serving it from localhost into an HTTPS origin is blocked as mixed content. Its 60 rule ids were extracted and the measurable subset evaluated by hand instead. There is no overlay in your browser.

## Overall impression

This site is the inverse of the usual trade-website failure. The content is better than almost anything in its category — verifiable, specific, written from the buyer's constraints — and the visual and delivery layers keep undercutting it. Two things cost it the most: **nothing is pinned to the screen except a cookie button**, on a site whose own copy tells readers to call rather than fill in a form; and **the credentials block, which is the single most persuasive asset here, sits next to AI-generated photographs with nonsense lettering on them**. The biggest opportunity is not a redesign. It is making the visual layer as verifiable as the prose: real photographs, one red that means "act", and the phone number permanently within thumb reach.

## What's working

1. **The Technical Safety BC licence disclosure (`/about/#credentials`).** It names the licence classes, quotes the register's own scope wording rather than paraphrasing, states the enforcement window ("from 1 January 2022 onwards"), carries a last-checked date, and volunteers that two legal entities hold the licences — *"The two company names are not an error on this page."* It works because it invites verification instead of asking for belief, and no competitor can clone it. For a prequalifying procurement officer it is worth more than the entire homepage.
2. **Buyer-model-specific writing on `/strata/` and `/services/`.** `/strata/` is organised around how a council actually decides — four priced options because *"A single quote forces a council to choose between yes and nothing; four priced options let them choose between answers"* — then volunteers its own limits. `/services/` refuses to let the reader get lost: *"Something failing right now — emergency service, though the short version is to call rather than fill in a form."*
3. **Engineering hygiene most marketing sites never reach.** Zero third-party code: 73 requests across exactly 2 hosts, 0 cookies, 0 beacons, consent kept in `localStorage`. TTFB 106 ms, DOMContentLoaded 169 ms, load 185 ms, 0 long tasks, **CLS 0.0002** with explicit dimensions on all 41 images, 40 of 41 lazy-loaded with the LCP hero correctly eager + preloaded. `prefers-reduced-motion` handled in **7 media blocks**, with manual pause controls on both animated regions. 0 links or buttons without an accessible name, 0 fake div buttons, 13/13 form fields labelled, working skip link, one `h1` and one `<main>` per page, no skipped heading levels, valid `HVACBusiness`/`Plumber` JSON-LD, HSTS preload. Someone cared about the parts users rarely see.

## Findings, highest impact first

### 1. [P0] Nothing is pinned to the viewport except the cookie button

`getComputedStyle` across the whole document returns exactly **one** fixed/sticky element on every page: `button.analytics-pill.fixed.bottom-3.left-3` ("Analytics preferences"). The header is `position: relative`. The homepage is 10,796 px desktop and **18,954 px mobile**.

The header bar carrying *"24/7 Emergency Line: 604-731-1000"* scrolls away permanently after ~160 px. This company sells to people whose building is failing — `/services/` addresses "a no-heat call at two in the morning" and `/quote/` says *"For an emergency, call 604-731-1000 rather than filling this in"* — but there is no way to act on that instruction from anywhere except the top of the page. A strata manager reading the Haro Street case study is 14,000 px from a phone link. The one element that does follow them adjusts cookie settings, and it overlaps body text ("driven by experience", and the footer "About" link).

**Fix:** header `position: sticky; top: 0` with a condensed scrolled state (logo + "Call 604-731-1000" + "Price a project"). On mobile, a bottom-anchored two-button bar — red `tel:` "Call 24/7" and outline "Price a project" — respecting `env(safe-area-inset-bottom)`. Move the analytics pill into the footer. → `/impeccable adapt`

### 2. [P0] "24/7 Emergency Line:" is `display: none` on mobile, in a 28 px target

In the red utility bar the label span computes to `display: none` at 375 px; only the bare number renders, in a pill measuring **138 × 28 px** — below the 44 px minimum — and only **4 px** from the logo link. The 24/7 promise is suppressed on the exact device an emergency caller is holding, and the number becomes an unlabelled string with no reason to tap it. Desktop visitors, who are mostly browsing rather than panicking, get the full promise.

**Fix:** keep the label at every breakpoint ("24/7 · 604-731-1000" if space is tight), raise the pill to ≥44 px, and fill it with brand red rather than `rgba(0,0,0,0.12)`. → `/impeccable adapt`

### 3. [P1] Generative-AI imagery with visible garbled text, reused up to seven times

Hero: `Gemini_Generated_Image_9on55p9on55p9on5_ga0mso.png`. Video poster: `Allied_Plumbing_Video_Script_Generation_qz6an9.jpg`. The crew photo's shirts read "HVAC / HVAC / PLUMB / **ALWENS**", caps read **"PIUMBING"**. It appears on the homepage, `/services/`, and as the `/quote/` and `/contact/` hero. On `/projects/`, 36 images come from 8 files — one used 7×, this photo 6× — and two adjacent Capilano University cards carry the same image. Production assets also include `Screenshot_2025-10-09_at_11.24.44_PM_vxwyr2.png` **used as a team headshot**.

The site's entire persuasive strategy is verifiability: public register entries, named school districts, BTU/h ratings, named manufacturers. Synthetic photography with nonsense lettering is the one element telling a reader the evidence might be manufactured too — and the people prequalifying contractors are trained to spot it.

**Fix:** the raw material already exists. The article thumbnails and the Glenayre/Collingwood cards are real job-site photos, including an Allied-branded chiller, and they are far more convincing than anything generated. Three phone photos per project (before / during / commissioned plant) retires every AI asset. Until then keep the honest caption already used on `/projects/west-5th/` — *"Illustrative image from the Allied mechanical services media library; project-specific photography to follow"* — and never repeat one image across two projects. → `/impeccable polish`

### 4. [P1] 4.5 MB page, 4.0 MB of it images — 367 KB for three 72 px avatars

Total **4,544.9 KB over 73 requests**, 4,011.7 KB images, against a server shell that answers in 106 ms. Three specifics:

- **Testimonial avatars**: three `<img>` in a **72 × 72** CSS box (144 device px at DPR 2) served as `w_1200` originals — 1200×800 = 134.3 KB, 960×1280 = 122.6 KB, 960×1280 = 109.8 KB. **366.7 KB, 8.1% of page weight, for three thumbnails**, and these are the only images on the page with no `sizes` and no `srcset`. Adding `sizes="72px"` + a `w_144`/`w_216` step saves ~**345 KB**.
- **Project thumbnails**: four `w_960` files (59.6 / 79.2 / 93.1 / 50.7 KB) into a **230 × 129** box — 2.09× linear. A `w_480` srcset step saves ~**200 KB**.
- **The hero is half the resolution of its own slot**: decoded pixels **1024 × 1024** into a 1024 × 725 box at DPR 2, i.e. **0.50×** — 2× upscaled on any HiDPI screen, on the largest element above the fold. Its `srcset` advertises a `w_1600` candidate that does not exist: `c_limit,w_1600` and `c_limit,w_1024` return byte-identical 51,318 B, because Cloudinary caps at the source width.

Cloudinary `f_auto,q_auto` is in place and WebP is being served, so this is purely a sizing problem. ~545 KB comes off with srcset work alone; the hero needs re-exporting at ≥2560 px. → `/impeccable optimize`

### 5. [P1] Animated stat counters display false credentials on load

The six-stat band animates from zero and renders, mid-animation, **"8+ years in Metro Vancouver buildings"**, **"73+ mechanical projects delivered"**, **"44+ buildings on scheduled maintenance"**, **"3 BC school districts"** and **"1 current Technical Safety BC licences"** — while the static caption beneath each is correct. A text extraction on `/about/` caught **"1+ years in Metro Vancouver buildings"** and **"14+ mechanical projects delivered"**. Final values are 26+ / 250+ / 150+ / 21 / 10 / 3.

So during the animation the page contradicts itself inside one card: *"3 — BC school districts — No. 36, 39, 40, 41, 42, 43, 45, 48, 63 and 74"* lists ten districts under the number three. A fast skimmer sees the wrong number; a crawler or AI summariser may capture it. This is the credentials block, where precision is the entire point.

**Fix:** render final values in the markup, animate only on `IntersectionObserver` entry (never on load), skip under `prefers-reduced-motion`, and hold the caption until the count settles. Simplest safe option: drop the count-up. These numbers are impressive standing still. → `/impeccable animate`

### 6. [P1] Five button colours, none reserved for the primary action — and a bypassed token layer

Filled buttons use `#b91c1c` (hero "Price a project"), `#d61e1e` (form "Send enquiry"), `#315cb4` ("See our clients"), `#3866c3` ("Explore all projects", `/contact/` "Price a project"), `#171717` ("View all articles", `/contact/` **"Call 604-731-1000"**, 404 "Go home") and white (header "Price a project ↗"). The focus ring adds a third red, `#ef4444`.

Underneath: **161 distinct colour literals** in CSS, 16 computed text colours and 30 background colours on the homepage, **two complete grey ramps mixed** (`neutral` 23/38/64/82/115 and `slate` 15,23,42 → 71,85,105) plus a stray `gray` value, and four reds in play. 29 custom properties exist — `--brand`, `--ink`, `--body`, `--muted`, `--surface`, `--focus: #1d4ed8`, `--fs-*`, `--dur-*`, `--ease-*` — and the focus rule hard-codes red instead of consuming `--focus`.

The visitor cannot learn "red means act". Worst on `/contact/`, where the three cards read EMERGENCY / ESTIMATES / EMAIL and the **emergency call button is black** while the estimates button is a saturated indigo that isn't even a brand colour — it arrived with the template.

**Fix:** one red (`#d61e1e`) for exactly two things, "Call 604-731-1000" and "Send enquiry"; dark neutral for secondary; ghost for tertiary; delete indigo. Pick one grey ramp. Route every brand red through `--brand`. On `/contact/`, red for the 24/7 card, outline for estimates. → `/impeccable colorize`

### 7. [P1] Focus ring fails 3:1 on brand surfaces — WCAG 2.2 §1.4.11

`a:focus-visible, button:focus-visible { outline: rgb(239,68,68) solid 2px }`. Measured ring against surface: header red bar **1.27:1** (affects the logo link, the Technical Safety BC trust link and the emergency phone link — confirmed by real Tab presses), "Send enquiry" **1.37:1**, "Price a project" **1.72:1**, "See our clients ↗" **1.68:1**. The same ring passes on neutral-900 (4.76:1) and white (3.76:1), so this is the brand-surface exception rather than a broken system.

**Fix:** white or two-tone ring on brand surfaces — `outline: 2px solid #fff; box-shadow: 0 0 0 4px rgb(185,28,28)` — and have the rule consume `--focus`. → `/impeccable harden`

### 8. [P2] No social proof, no price signal, no hours — and the one response-time question is answered with nothing

No reviews, ratings, testimonials or quoted clients anywhere. No price range, call-out fee, hourly rate or "free estimate". No business hours; the closest is *"Contact our team before visiting the office to confirm availability."* And `/contact/`'s FAQ answers *"How fast can you respond?"* with *"Call for urgent assistance. Response timing depends on your location, the issue and technician availability."*

The two questions every visitor has — will someone actually come, and what will it cost — are the two the site declines to answer, directly beneath a hero reading "We're here to help — 24/7". A company with 10 school districts and 150 maintained buildings is sitting on more credible references than any competitor and publishes none.

**Fix:** replace the response-time answer with a commitment ("A person answers 604-731-1000 at any hour. For no-heat, leaks and gas, a technician is typically on site within X hours in Metro Vancouver, longer in the Sea to Sky corridor."). Publish office hours in the footer. Put a cost anchor on the residential line even as a range. Two sentences each from three school-district facilities managers and two strata managers, with names and buildings, would carry extraordinary weight next to the licence block. → `/impeccable clarify`

### 9. [P2] 34 of 38 homepage images carry `alt=""` — WCAG 1.1.1 (A)

The only non-empty alts on `/` are four equipment logos (Rinnai, Daikin, Viessmann, IBC). The hero, every team headshot, every testimonial avatar and the whole project gallery are marked decorative. Same pattern on `/services/` (16/20 empty), `/about/` (4/4), `/contact/` (1/1). The gallery is demonstrably content, not decoration — its own controls are labelled "Show Ridgeview Elementary Sc…", "Show 1755 Haro Street" — so a screen-reader user activates a named item and receives an image with no text alternative.

**Fix:** descriptive alt naming the building and the work on every project image. `alt=""` stays correct for team headshots (the name is in the adjacent `h3`) and for the hero. → `/impeccable harden`

### 10. [P2] 49 of 94 mobile interactive elements are under 44 × 44

At 375 px, 49 under 44×44 and 24 under 24×24 (excluding links inline in prose): hero carousel dots **36×44 with 4 px gaps** to each other and to "Pause"; "View details ↗" ×7 at **128×38**; "See school projects" / "Strata services" / "Commercial services" at **36 px** tall; "See the service lines", "What a tender package needs", "How that is planned", "Read the project scopes" at **20 px** tall; the emergency phone pill at **138×28**; five form checkboxes at **16×16** and a radio at **20×20**; footer nav links at **20 px** tall. Footer links have 24/16 px gaps so WCAG 2.5.8's spacing exception likely saves them; the dots and the checkboxes it does not. Credit where due: the mobile menu trigger is correct at 74×44 with `aria-expanded` and `aria-controls`.

**Fix:** dots to 44×44 with 8 px gaps, pad the inline CTA links to 44 px, enlarge the form controls. → `/impeccable adapt`

### 11. [P2] Dark scheme not handled at all

**0** `@media (prefers-color-scheme)` rules, no `<meta name="color-scheme">`, no `color-scheme` declaration. With the OS set to dark the page renders fully light and UA-default form controls sit against it. `<meta name="theme-color" content="#d61e1e">` is the only scheme-adjacent declaration.

**Fix:** at minimum declare `color-scheme: light` so UA controls stay consistent; ideally map the existing `--surface` / `--ink` / `--body` tokens to a dark set. → `/impeccable harden`

### 12. [P2] The homepage asks for nothing in particular

Cognitive-load checklist: **5 of 8 items fail** — single focus, visual hierarchy, one-thing-at-a-time, ≤4 options per decision, and working memory. Passes: chunking, grouping, progressive disclosure (genuinely well done).

The hero offers "Price a project" + "Call 604-731-1000" + 4 dots + Pause; then 4 process cards each with its own link, 6 stats, 3 audience cards, a 3-tab widget with a video, 7 service cards, 4 project cards, 3 team cards, 3 client cards, a logo marquee, a banner CTA, a full enquiry form, 3 articles and 12 footer links. On first load the hero cross-fades, six counters animate, the marquee scrolls and a consent banner sits over the content. Decision points above four options: desktop nav 8, mobile menu 8, services grid 7, `/quote/` Service select 8, Property type 7, footer 12, `/contact/` 7 simultaneous routes.

**Fix:** pick one job for the homepage and demote the rest to their own pages. → `/impeccable distill`

### 13. [P3] Smaller defects

- **`/about/#credentials` doesn't scroll.** The `id` exists but after navigation `window.scrollY === 0` — the SPA router ignores the fragment, so the link promising proof drops the visitor at the top of a very long page. Honour the hash on route change; add an in-page jump list.
- **Measure runs long.** `/strata/` body paragraphs at 768 px / 16 px ≈ **96 characters per line**, and one homepage block at 14 px ≈ **110 cpl**, in pages that are almost entirely unbroken prose. `max-width: 68ch` on those blocks; 17–18 px on the long reads.
- **A "Pause" control for a carousel that did not advance.** Observed for 14 s and again for 6.5 s with no change to dot widths or `hero.currentSrc` (the separate "Pause logo animation" button does work). Note: the design pass saw the hero cross-fading on first load, so either auto-advance is intermittent or it is broken — worth confirming before removing the control.
- **12 px uppercase tracked eyebrows** ×6 (WHO WE WORK FOR, OUR SERVICES, …) plus a 12 px "Analytics preferences" — the least legible combination available. 13–14 px, or drop the uppercase.
- **Duplicate hero preload**, the second emitted **inside `<div id="root">`** with React camelCase attributes. Browsers dedupe, but it means the preload is emitted from two places in the build.
- **Team-card scrim is marginal in one spot:** 1.4% of pixels under "Nick Fedele" fall below 3:1. Start the gradient at `rgba(0,0,0,0.25)` instead of `transparent`. (The two CTA sections a naive contrast pass flagged are *not* defects — 4.67:1 and 8.6:1 worst case.)
- **Decorative `radial-halo`** on the `/services/` and `/contact/` dark CTA card: a blurred `#60a5fa` blob at 30% opacity, pure template decoration on an otherwise restrained, photography-led site.
- **Copy and label drift:** homepage H2 missing a space in the DOM (`"…cooling upgrade?Send the drawings…"`); nav "Strata" vs footer "Strata & rental"; "Procurement" vs "Tenders & RFPs"; "Air Conditioning & HVAC" (home) vs "HVAC (RTU, MUA, AHU, Heat Pumps, VRF)" (`/services/`); two enquiry forms for one intent (8 fields inline, 11+ on `/quote/`); all three articles dated 31 October 2026, which reads as a blog that launched and stopped.
- **Each project card wraps three links to the same URL** (image, title, "View project scope") — ≈105 tab stops on `/projects/`.
- **Required fields are marked with a visual `*` only**; `required` is false and the form is `novalidate`, so screen readers get no required state and validation is entirely JS-dependent.
- **No CSP header**, though HSTS preload, `nosniff`, `referrer-policy` and a tight `permissions-policy` are all in place.

## Where the two assessments disagreed

- **Hero weight.** The design pass read the hero as an unoptimised 1600×1067 PNG. Measurement wins: Cloudinary `f_auto` serves WebP at 51,318 B. The real defect is the opposite of heaviness — it is **under-resolution** (0.50× its slot) plus a phantom `1600w` descriptor.
- **Does the hero auto-advance?** The design pass saw a cross-fade on first load; the measurement pass watched 14 s and 6.5 s with no advance. Unresolved — check the build.
- **Contrast.** The detector reported 27 grey-on-colour failures. Two independent passes found **zero** real text-contrast failures. The only genuine non-text contrast failure is the focus ring (finding 7).

## Persona red flags

**Jordan — homeowner, failing tankless water heater.** Breaks at the subhead: *"Boiler plants, heat pump conversions, cooling and plumbing for schools, strata and commercial buildings."* Jordan is none of those three. The only residential signal is service card 02, ~4,000 px down. The primary CTA everywhere reads **"Price a project"** — Jordan doesn't have a project, Jordan has a leak — and tapping it lands on an 11-field form requiring "Site address" and a "Describe the work" field hinted *"Equipment and location, access and shutdown restrictions, and the schedule you are working to."* Jordan has no idea what a shutdown restriction is, and there is no price signal or review to fall back on.

**Riley — stress tester.** Clicks the trust link, lands at the top of `/about/` with the hash ignored. Finds the licence block, is impressed. Reloads and watches the credentials count up from "1+ years in Metro Vancouver buildings". Inspects the hero filename. Zooms the crew photo: "ALWENS". Opens `/projects/`, finds two Capilano cards with the identical image, counts 36 images from 8 files. Searches for reviews: none. Riley's conclusion is exactly backwards from the truth — the licence data is real and publicly checkable, but the synthetic imagery and the animated counters teach Riley to discount it.

**Casey — one-handed, slow connection, standing in a flooding mechanical room.** At scroll 0 the number is one tap away, but the pill is 28 px tall and unlabelled on mobile. After any scroll — or after arriving from Google on a project page — it costs two taps plus an unbounded scroll back up, on an 18,954 px page with nothing sticky and no scroll-to-top. The mobile hero stacks an H1, a six-line paragraph and two buttons, pushing "Call 604-731-1000" near the fold with the dots and Pause crowding it. The only element that stays on screen is "Analytics preferences".

## Quick fixes

Each of these is hours, not days, and none needs a design decision:

1. Render final stat values in markup; animate on `IntersectionObserver` or drop the count-up (finding 5).
2. Un-hide "24/7 Emergency Line:" at mobile; raise the pill to ≥44 px (finding 2).
3. White or two-tone focus ring on brand surfaces; make the rule consume `--focus` (finding 7).
4. `sizes="72px"` + srcset on the three avatars, and a `w_480` step on project thumbs — ~545 KB (finding 4).
5. Delete the phantom `1600w` srcset descriptor (finding 4).
6. Descriptive alt text on the project-gallery images (finding 9).
7. Move the analytics pill into the footer (finding 1).
8. Scroll to the hash on route change, so `#credentials` works (finding 13).
9. `max-width: 68ch` on the two long-measure blocks; eyebrows to 13–14 px (finding 13).
10. Declare `color-scheme: light` (finding 11).
11. Fix the missing space in the homepage H2; align nav/footer labels and service names across pages (finding 13).
12. Publish office hours; rewrite the response-time FAQ answer with a committed number (finding 8).
13. Confirm whether hero auto-advance is intended; remove the Pause control if not (finding 13).
14. Emit the hero preload once, from `<head>` only (finding 13).

## Larger rework

1. **Sticky header + mobile bottom call bar** — the single highest-impact change on the site (finding 1).
2. **Retire every AI image**; three real photos per project, and delete "project-specific photography to follow" because it is no longer true (finding 3).
3. **Collapse the palette**: one grey ramp, one red that means "act", indigo deleted, everything routed through the existing tokens (finding 6).
4. **Give the brand a typographic voice.** Currently zero webfonts — which is a genuine performance asset, so this is a deliberate trade: one variable display face for headings, system stack retained for body, would cost ~25–40 KB.
5. **One enquiry form, not two**, with a short residential path that doesn't ask for drawings (finding 13, Jordan).
6. **A social-proof programme**: named references from school districts and strata councils, placed next to the licence block (finding 8).
7. **Cut the homepage** from 18,954 px mobile to one job with clear exits (finding 12).
8. **A touch-target pass** across the 49 undersized elements (finding 10).

## Questions to consider

1. The Technical Safety BC licence block is the most persuasive thing you own and the only asset a competitor physically cannot copy. Why is it behind a 12 px utility-bar link whose anchor doesn't even scroll, while the homepage opens on `Gemini_Generated_Image_9on55p9on55p9on5_ga0mso.png`?
2. You employ 21 Red Seal tradespeople across 150 buildings and 35 documented projects, and not one appears in a real photograph. What changes if every project page carries three phone photos from the actual mechanical room?
3. Your own copy says "the short version is to call rather than fill in a form". Across 19,000 px of mobile homepage, the only thing pinned to the screen is a cookie-settings button, and "24/7 Emergency Line" is `display: none` on phones. Which of those two messages do you want a strata council member to receive at eleven at night?
