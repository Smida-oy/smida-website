# Landing Page Method — Priestley Assessment Funnel

This document describes the logic behind the Smida landing page so we can (a) replicate the same structure for new variants (talent acquisition, generic company, future product pages) and (b) identify which sections are worth A/B testing.

The customer-acquisition landing page at `/` is the canonical implementation. Read that page's code alongside this doc (`app/page.tsx` + the five section components in `components/sections/`).

---

## The core idea

Daniel Priestley's landing-page logic treats the page as the front door to a **qualification funnel**, not a standalone sales pitch. The page's job is not to close cold traffic — it's to sell a low-friction micro-commitment: *take this 3-minute assessment*.

Flow:

```
Landing page  →  Questionnaire (12 Qs)  →  Dynamic results + next step
```

The landing page exists to get people into the questionnaire. Everything on the page is optimized for that single conversion.

**Why it works**: tension (or aspiration) + self-diagnosis + authority + low-friction action = lead capture. People buy to resolve tension, and they're more willing to answer questions about themselves than to book a call with a stranger.

---

## The 5-block formula

Every Priestley landing page — ours included — is built from the same five blocks, in this order:

| # | Block | Purpose | Implemented in |
|---|-------|---------|----------------|
| 1 | **Hook** | Name the frustration the visitor feels, or the result they want. One sentence. | `Hero.tsx` |
| 2 | **Subheadline** | Promise a short assessment that explains *why* they're stuck and *what to do* about it. | `Hero.tsx` |
| 3 | **Value prop** | "The assessment measures and improves three key things" — name the dimensions. | `ValueProp.tsx` |
| 4 | **Credibility** | Who built this, their background, supporting research/evidence. Trust transfer from the author to the assessment. | `Credibility.tsx` |
| 5 | **CTA** | Objection-handling block, not just a button: *start the quiz · 3 mins · free · immediate recommendations*. | `CallToAction.tsx` |

(Historically a small `MinimalContact.tsx` fallback rendered below the CTA. Removed from `/` in 2026-04 so the CTA owns the conversion alone; component kept in-repo for a future A/B.)

---

## Block-by-block template

Use this template when drafting copy for a new variant. Each block has a formula, required inputs, and links to the implementation.

### 1. Hook

**Two flavors — pick one as default, run the other as A/B variant:**

- **Frustration hook**: `Feeling frustrated that [outcome_missing] — even though [action_taken]?`
  - Example: *"Feeling frustrated that nothing is moving — even though everyone is busy?"*
- **Results hook**: `Are you ready to [desired_result]?`
  - Example: *"Ready to turn strategy into measurable results?"*

**Inputs you need**: the one frustration your ICP feels most acutely, and the one result they most want.

**Implementation**: `Hero.tsx` accepts a `hookVariant: "frustration" | "results"` prop. Swap it in `app/page.tsx` to A/B the hook without touching any other code.

### 2. Subheadline

**Formula**: `Answer [N] questions to find out [why_the_thing_is_broken] — and [what_to_do_next].`

- Example: *"Answer 12 questions to find out why your business is stuck, and exactly what to do about it."*

**Inputs you need**: the question count (we use 12), the diagnostic framing, the promised outcome of taking the quiz.

### 3. Value prop

**Formula**: `The assessment measures and improves three things: [dim1], [dim2], [dim3].`

- Smida customer-acquisition: **Clarity**, **Ownership**, **Cadence**.

**Inputs you need**: three dimensions that (a) the quiz actually measures and (b) the visitor already intuits are important.

Keep it to three. Two feels thin, four feels bureaucratic.

### 4. Credibility

Answers three questions, in order:

1. **Who built this?** — named human, with bio.
2. **What have they done?** — proof: named client work, companies, roles.
3. **What research supports it?** — a statistic, study, or named source.

**Implementation note (Smida)**: the "what" is rendered as a clickable logo row (`<a>` per client → external site, `target="_blank"`). Using a named-text placeholder until real logos land keeps the link wiring testable. The research stat is currently `[STAT TBD — Sixten to validate]` — replace before shipping to paid traffic.

### 5. CTA

The CTA is an **objection-handling block**, not just a button. It must cover four things:

- **What to do**: *Start the quiz*
- **Time cost**: *Takes 3 minutes*
- **Money cost**: *Completely free*
- **Reward**: *Get immediate recommendations*

Render all four every time. Dropping any one of them leaves an objection unanswered and conversions drop.

---

## Adapting the template — funnel vs. non-funnel pages

Two of the three variants are Priestley funnels (customer-acquisition at `/`, recruiting at `/recruiting`); the third (`/company`) is a non-Priestley generic inbound site with `/careers` as a sub-page. See `landing-page-playbook.md` §5 for the full variant map.

- `/` (customer) — Priestley 5-block. Quiz exits to `/quiz`.
- `/recruiting` (recruiting) — Priestley 5-block. Value-prop dimensions: **Pay / Purpose / Progression**. Quiz exits to `/apply`.
- `/company` — pre-Priestley inbound page (HeroGeneric → Problem → WhatSmidaDoes → HowItWorks → WhySmida → CTA → Contact). CTA is *"Get in touch"* rather than quiz start.
- `/careers` — sub-page under the `company` variant (self-contained: hero → prose → comparison table → "Who we're looking for" → CTA). CTA routes to `/apply` (same doorway the recruiting funnel uses).

New **conversion funnels** should still follow the 5-block order — the funnel economics depend on it. Non-funnel pages (brand, careers-as-sub-page, press) can diverge, but document the structural choice in the playbook when they do.

---

## A/B test candidates

Every block has testable levers. Build tests against the customer-acquisition page first, then roll the winning variants into talent acquisition.

| Block | Lever | Variants worth trying |
|-------|-------|-----------------------|
| Hook | Framing | Frustration vs. results |
| Hook | Specificity | Generic ICP pain vs. named situation (e.g., "post-merger" vs. "scale-up") |
| Subheadline | Question count | 12 vs. 15 vs. 10 |
| Subheadline | Time promised | "3 minutes" vs. "under 5 minutes" vs. no time claim |
| Value prop | Order | Clarity-first vs. Cadence-first |
| Value prop | Wording | "Clarity / Ownership / Cadence" vs. "Focus / Accountability / Rhythm" |
| Credibility | Form | Client logo row vs. named individuals vs. research stat as hero |
| Credibility | Social proof | 3 logos vs. 6 logos |
| CTA | Button copy | "Start the quiz" vs. "Start my assessment" vs. "Diagnose my situation" |
| CTA | Bullets | "3 minutes" vs. "under 5 minutes"; "free" vs. "no signup required" |
| CTA | Placement | Single CTA at bottom vs. sticky CTA on scroll |

**Running tests**: we don't have an A/B framework wired up yet. For now, swap the variant via the `hookVariant` prop (or the equivalent constant at the top of each section file) and compare via analytics on `/quiz` starts. When traffic volume justifies it, wire in a feature-flag/experiment service.

---

## Implementation notes

Each section file is structured so that copy lives at the **top** of the file as exported constants or arrays. This is deliberate — it makes swaps and A/B variants a one-file edit, not a JSX archaeology expedition.

- `Hero.tsx`: `hooks` record (keyed by variant) + `SUBHEADLINE` constant + `hookVariant` prop on the component.
- `ValueProp.tsx`: `dimensions` array — reorder or swap entries in place.
- `Credibility.tsx`: `clients` array (name + href) — drop in new entries when we sign new proof points.
- `CallToAction.tsx`: `bullets` array.

When adding a new variant, prefer duplicating the section file (e.g., `HeroTalent.tsx`) over adding branching logic inside the existing component. Two short files are easier to reason about than one long one with conditionals.

---

## Reference

- Priestley's video / scorecard framework (source): see `context/notion/notes/smida-notes-input.md` in the `smida-context` repo for the full transcript.
- The method was selected by Sixten — landing-page logic follows his brief (2026-04 session).
