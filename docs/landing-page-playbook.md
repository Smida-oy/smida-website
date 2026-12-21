# Smida Landing Page Playbook

This is the method we use to build Smida landing pages — the logic, the structure, the content rules, the visual approach, the A/B approach. Load this file as context when building or editing any Smida-branded landing page (customer funnel, generic company, talent acquisition, future variants).

Companion files:
- `landing-page-method.md` — block-by-block template with copy formulas.
- `ab-tests.md` — baseline + variants for every block on the live customer-acquisition page.
- `../CLAUDE.md` — tech stack, project structure, content style rules.
- `../../smida-context/context/notion/pages/brand-and-website.md` — full brand doc (colors, fonts, tone).

---

## TL;DR

We ship Priestley-style assessment funnels. A Smida landing page is not a sales pitch aimed at closing cold traffic — it's a **qualification funnel** that asks for a low-friction micro-commitment (a 3-minute quiz). The page has five fixed blocks: **Hook → Subheadline → Value Prop → Credibility → CTA**. Copy is signal-dense, em-dashes are rare and load-bearing, **numbers beat logos**, and every block has a copy-constant at the top of its section file so A/B variants are a one-file edit.

---

## 1. Why Priestley

Daniel Priestley's landing-page logic treats the page as the **front door to a qualification funnel**, not a standalone pitch. The buyer is more willing to answer questions about themselves than to book a call with a stranger. The funnel looks like:

```
Landing page  →  Assessment (12 Qs)  →  Dynamic results + next step
```

The landing page's only job is to get the visitor into the assessment. Everything on it is optimized for that single conversion — not for closing a deal, not for long-form education, not for brand awareness.

Why it works: `tension (or aspiration) + self-diagnosis + authority + low-friction action = lead capture`.

The method was selected by Sixten; landing-page logic follows his brief (2026-04 session).

---

## 2. The 5-block structure

Every Smida landing page is built from the same five blocks, in this order. Do not reorder them. The funnel economics depend on the sequence.

| # | Block | Job | File (customer-acq page) |
|---|-------|-----|--------------------------|
| 1 | **Hook** | Name the frustration or the result in one sentence. | `Hero.tsx` |
| 2 | **Subheadline** | Promise a short assessment that explains *why* + *what to do*. | `Hero.tsx` |
| 3 | **Value prop** | "The assessment measures three key things." Three dimensions — not two (thin), not four (bureaucratic). | `ValueProp.tsx` |
| 4 | **Credibility** | Who built this + numbers + logos. Trust transfer to the assessment. | `Credibility.tsx` |
| 5 | **CTA** | Objection-handling block: *action · time · cost · reward*. | `CallToAction.tsx` |

(Historically a `MinimalContact.tsx` block rendered below the CTA as a mailto fallback. It was removed from `/` in 2026-04 — the CTA alone now owns the conversion. The component is still in-repo for any future A/B.)

### Copy formulas

Use these when drafting a new variant. Inputs in brackets.

- **Hook (frustration)**: `Feeling frustrated that [outcome_missing] — even though [action_taken]?`
- **Hook (results)**: `Ready to [desired_result]?`
- **Subheadline**: `Answer [N] questions to find out [why_broken] and [what_to_do_next].`
- **Value-prop heading**: `Three things separate [good outcome] from [bad outcome].`
- **Value-prop dimensions**: three short nouns or noun-phrases (Clarity / Ownership / Cadence).
- **Credibility**: *who* + *numbers* + *recognizable logos*.
- **CTA bullets**: *time* · *cost* · *reward*. All three must render; dropping any one leaves an objection unanswered.

The Hook em-dash is load-bearing — it's the pivot of the Priestley formula. Don't remove it.

---

## 3. Content style rules

The site defaults to decorative prose unless you actively fight it. These rules force signal.

### 3.1 Signal-to-noise
- If a sentence can be deleted without changing meaning, delete it.
- Cut hedges: *actually, really, quite, just, very, basically, in order to, the fact that*.
- One idea per sentence. If you need a comma-clause-comma construction, you probably need two sentences or a shorter one.
- Strong verbs over adjective stacks. *"Forces decisions"* beats *"really helps drive better decision-making"*.

### 3.2 Em-dash discipline
Budget: **at most one em-dash per section**, and only when it's load-bearing.

Load-bearing = doing structural work a comma or period can't do:
- The Priestley hook pivot: *"Feeling frustrated that X — even though Y?"*
- A direct quote with an attribution beat
- A stat with a punchline

Not load-bearing → replace with period, comma, or colon:
- Parenthetical asides (use commas or two sentences)
- Pairs of em-dashes wrapping a clause (refactor the sentence)
- "Emphasis" (delete the word, or trust the reader)

### 3.3 Voice and tone
- **Confident, direct, operator-not-academic.** Sixten is an operator who's *done* transformation, not a consultant pitching a framework. Copy should sound like him.
- **No marketing-ese**: *leverage, synergize, empower, unlock, journey, solutions, best-in-class*. Ever.
- **Name the thing.** *"Transformation is stuck"* beats *"organizational momentum is suboptimal"*.
- **Second person** (*you, your team*) over third (*companies, leaders, organizations*).

### 3.4 Eyebrow labels
- ALL CAPS, Iosevka Mono (`font-eyebrow`), rendered by `components/ui/EyebrowLabel.tsx`.
- **Under 4 words.** Longer belongs in the h2 or body.
- Describe the section's **function**, not its content. *"What it measures"* (function) beats *"The three dimensions of execution"* (content).

### 3.5 Headers
- **h1 ≤ 12 words.** Ends with `?` (hook) or `.` (statement). Never `!`.
- **h2 ≤ 10 words.** Fact or question. Never rhetorical flourish.
- Letter-spacing and weight are set in components; don't override per-section.

### 3.6 Placeholders
When content needs validation from Sixten (stats, quotes, client names, emails, logos), mark inline in the rendered page: `[STAT TBD]`, `[LOGO TBD]`, `[EMAIL TBD]`, `[NUMBER TBD]`. Surfacing placeholders forces the follow-up. Do **not** hide them in code comments.

---

## 4. Credibility pattern

This is the most-iterated block and the one with the most Sixten-specific lessons.

**Order of operations on the credibility block:**

1. **Who built this** — a named human with pedigree. Current: *"Sixten founded Smida after a decade running transformations — first as a top-tier management consultant, then as an operator at Wolt and Supercell. The assessment is the method he uses with clients."* Trust transfer from the named operator to the assessment. (BCG is deliberately not named in the page copy — the careers page also uses "traditional consulting" rather than naming BCG.)
2. **Logos row (light weight)** — companies the ICP recognizes. Shown grayscale with hover-to-colour. **Only include names your buyer knows.** Listing SMEs the buyer has never heard of gives 0 points of credibility.
3. **Numbers row (heavy weight)** — four big numbers with short labels. This is where trust actually lands with ICP buyers (BCG-trained CEOs, Nordic PE operators). They anchor on outcomes, not names.

**Good number categories for Smida**:
- Transformations delivered (volume)
- Avg. EBITDA point improvement (outcome)
- Industries served (breadth)
- Nordic PE-backed companies served (ecosystem proof — Altor etc.)

Quotes / third-party stats are optional. Outcome numbers from Smida's own engagements beat generic McKinsey-style statistics. If you do include a quote, source it from a recognizable institution (McKinsey, HBR) or a named operator.

---

## 5. Variant strategy

Three variants live in this repo. Two are **focused Priestley funnels** (5-block, quiz-driven); one is a **generic inbound site** that exposes the careers sub-page.

| Variant | Route served | Structure | Future subdomain | Audience |
|---------|--------------|-----------|------------------|----------|
| Customer acquisition (`assess`) | `/` | Priestley 5-block | `assess.smidapartners.com` | Leadership teams whose transformation is stuck |
| Generic company (`company`) | `/company` (+ `/careers` sub-page) | Non-Priestley | `smidapartners.com` (root) | Warm inbound, brand/press, undefined traffic |
| Recruiting funnel (`join`) | `/recruiting` | Priestley 5-block | `join.smidapartners.com` | Operators considering joining Smida |

Both funnels (`assess` and `join`) exit into a `/quiz` or `/apply` placeholder. The generic site's `/careers` sub-page also exits into `/apply` — so the recruiting funnel and the organic careers path share one applicant-quiz doorway.

### Generic company variant
Keeps the pre-Priestley section flow (HeroGeneric → Problem → WhatSmidaDoes → HowItWorks → WhySmida → CallToActionGeneric → Contact). CTA is *"Get in touch"*, not *"Start the quiz"*. Used for warm inbound where the buyer already knows what Smida does.

The **`/careers` page is reachable under this variant** via a "Careers" link in the navbar. It's the organic path for anyone landing on the generic site who wants to learn about joining, without entering the recruiting funnel. Structure: hero → "Why Smida" prose → Smida-vs-traditional-consulting comparison table → "Who we're looking for" bullets → CTA routing to the apply-quiz at `/apply`. Built inline in `app/careers/page.tsx` (no dedicated section components). Audience: senior operators / consultants with 10+ years' experience. This is a deliberate non-Priestley page — the reader already knows what Smida does and is evaluating fit.

### Recruiting funnel variant (join)
The `join` variant serves the new recruiting funnel at `/recruiting`, a full Priestley 5-block page driven by **pay + purpose + progression**. Audience: operators who may or may not already know Smida, surfaced via paid/outbound traffic. CTA funnels into `/apply` (the same placeholder the careers sub-page uses). Value-prop dimensions are **Pay / Purpose / Progression**; credibility mirrors the customer funnel with pay-benchmark-oriented stats.

### Subdomain routing
All three variants live on the same codebase. At deploy time each Vercel project sets `NEXT_PUBLIC_SITE_VARIANT` to `assess`, `company`, or `join`; `proxy.ts` rewrites `/` to the variant's page, redirects the variant's real path back to `/`, and 404s any other variant's root. The `/careers` sub-page is allowlisted under the `company` variant; `/apply` is allowlisted under `company` and `join` (but blocked under `assess`). `/quiz` remains `assess`-only. See `../CLAUDE.md` §"Subdomain variants" for the full table.

### Adding a new variant
1. Duplicate the section files you need to differ (e.g., `HeroPartner.tsx`) rather than branching inside existing components. Two short files beat one long one with conditionals.
2. Keep copy constants at the top of each file.
3. Wire the route under `app/<variant>/page.tsx`.
4. Extend `VARIANT_ROOT` in `proxy.ts` and add a matching CTA branch in `components/layout/Navbar.tsx`.
5. If it's a conversion funnel, do not diverge from the 5-block order. If it's a non-funnel page (like `/careers`), document the structural choice in this doc.

---

## 6. Technical conventions

- **Copy at the top.** Every section file declares its copy constants at the top (e.g., `hooks`, `SUBHEADLINE`, `dimensions`, `clients`, `stats`, `bullets`). A/B variants = edit one file, not hunt through JSX.
- **Section wrapper.** Most sections use `<Section bg="...">` from `components/layout/Section.tsx` for consistent padding and max-width. The CTA and Hero are full-bleed and skip it.
- **Motion presets.** `fadeUp` and `stagger` from `lib/animations.ts`. Don't write ad-hoc scroll animations per section.
- **Eyebrow labels.** Use `<EyebrowLabel>`; never hand-roll `<p class="uppercase tracking-wider ...">`.
- **Placeholders visible.** `[TBD]`, `[LOGO TBD]`, `[STAT TBD]`, `[EMAIL TBD]` render in the page output — never comment-only. If a stat is a placeholder, the page says so.
- **Brand colors.** `smida-blue` (#0a08a0) for primary; `accent-green` (#22b573) for secondary CTAs; `light-grey` for softening section backgrounds. Defined in `app/globals.css` under `@theme`.
- **Fonts.** Iosevka Charon (body), Iosevka Charon Mono (eyebrows). Loaded in `app/layout.tsx`; served from `/public/fonts/`.
- **Favicon.** Smida-blue rounded tile with white mark, generated as `app/icon.png` (192×192), `app/apple-icon.png` (180×180), `app/favicon.ico` (16/32/48).

---

## 7. A/B approach

No experimentation framework is wired yet. Three-tier roadmap:

1. **Manual coin-flip** — edit the copy constant, redeploy, watch `/quiz` starts in analytics over a time window. Cheap, noisy, one-at-a-time.
2. **Vercel middleware + cookie** — 50/50 traffic split, variant read from cookie. Good for first real tests.
3. **PostHog / Statsig / GrowthBook** — only when we have multiple tests running in parallel and >1k visits/week.

Every block has documented levers in `ab-tests.md` (Shipped · Why · Candidates · Status). Update the register when tests ship.

---

## 8. Brand guardrails

- Smida Blue `#0a08a0` is the primary color. Use it for buttons, display numbers, heading accents.
- Accent Green `#22b573` is reserved for secondary CTAs.
- Iosevka Charon body, Iosevka Charon Mono eyebrows. No other fonts.
- Minimalist aesthetic: generous whitespace, letter-spacing tight on large type, body copy left-aligned.
- No marketing-agency tropes: no gradient meshes, no stock photography, no hero video loops, no glassmorphism.
- Favicon is a branded blue tile (not a thin monogram) — readable at 16×16.

See `../../smida-context/context/notion/pages/brand-and-website.md` for the full brand doc.

---

## 9. File map (customer-acquisition page)

Authoritative reference for what lives where on `/`:

| File | Contains |
|------|----------|
| `app/page.tsx` | Block composition: Hero → ValueProp → Credibility → CallToAction (with SectionTransitions between bg-color changes) |
| `app/layout.tsx` | Fonts, metadata, shared Navbar + Footer |
| `app/not-found.tsx` | 404 page (served on cross-variant paths blocked by `proxy.ts`) |
| `app/globals.css` | Tailwind theme (colors, fonts, spacing) |
| `app/icon.png`, `apple-icon.png`, `favicon.ico` | Branded favicon set |
| `components/sections/Hero.tsx` | Hook + Subheadline + CTAs; `hookVariant` prop for A/B. Uses `HeroSmarks` for the textured S-mark background grid. |
| `components/sections/ValueProp.tsx` | `dimensions` array (Clarity, Ownership, Cadence). Cards have `whileHover` lift + shadow matching the company-page HowItWorks cards. |
| `components/sections/Credibility.tsx` | `clients` array, `stats` array, Sixten bio |
| `components/sections/CallToAction.tsx` | CTA button + `bullets` array (time · cost · reward) |
| `components/layout/SectionTransition.tsx` | 100px gradient band between mismatched-bg sections |
| `components/layout/HeroSmarks.tsx` | Positioned S-mark textures — `variant="default"` (5×4 grid, 13 marks) or `"compact"` (5×2 grid, 5 marks, used on the short careers hero) |
| `components/sections/MinimalContact.tsx` | **Not rendered on `/`** (removed in 2026-04). Kept in-repo for a future A/B. |
| `app/quiz/page.tsx` | Customer-assessment placeholder — *"assessment launching soon"* |
| `app/apply/page.tsx` | Applicant-quiz placeholder — shared exit for the careers sub-page and the recruiting funnel |
| `app/company/page.tsx` | Generic company variant (HeroGeneric → Problem → WhatSmidaDoes → HowItWorks → WhySmida → CallToActionGeneric → Contact) |
| `app/careers/page.tsx` | Careers sub-page under the `company` variant — self-contained, non-Priestley (see §5). CTA routes to `/apply`. |
| `app/recruiting/page.tsx` | Recruiting funnel variant (HeroRecruiting → ValuePropRecruiting → CredibilityRecruiting → CallToActionRecruiting) |
| `components/sections/HeroRecruiting.tsx` | Pay/purpose hook + SUBHEADLINE + `hookVariant` prop |
| `components/sections/ValuePropRecruiting.tsx` | `dimensions` array — Pay / Purpose / Progression |
| `components/sections/CredibilityRecruiting.tsx` | Sixten bio (both-sides framing), `clients`, pay-benchmark-oriented `stats` |
| `components/sections/CallToActionRecruiting.tsx` | CTA + `bullets` array (time · cost · pay+purpose reward) |
| `proxy.ts` | Per-variant subdomain routing — reads `NEXT_PUBLIC_SITE_VARIANT` |

---

## 10. How to use this doc

- **For an AI assistant (Claude, Cursor, etc.) editing the site**: load this file as context before making structural or content changes. It tells you why each block exists, what copy formulas apply, what the placeholder conventions are, and what the voice should sound like.
- **For a new human contributor**: read top-to-bottom as onboarding. Then read `landing-page-method.md` for the deeper per-block template and `ab-tests.md` for what we've chosen to ship.
- **For Sixten / decision-makers**: sections 2 (block structure), 4 (credibility pattern), and 5 (variant strategy) explain the high-level choices. Everything else is execution-level detail.

When this doc drifts from the implementation, **update it**. It is the canonical reference — if reality differs, the doc is wrong, not reality.
