# A/B Test Register — Customer-Acquisition Page

Working doc for what's **currently shipped** on `/` (the Priestley customer-acquisition funnel) versus **what we'd test** once traffic and an experiment framework exist.

Pair this with `landing-page-method.md` — that doc explains *why* each block exists and what a good variant looks like; this doc tracks the concrete decisions we've made and the specific levers left to pull.

Every entry has the same shape:

- **Shipped** — the exact copy/configuration live today, with the file reference.
- **Why** — the reasoning behind the default.
- **Candidates** — alternates worth testing, ordered by expected impact (highest first).
- **Status** — `baseline` (current default), `untested`, `running`, `won`, `lost`.

When an experiment ships, update the row rather than deleting it. Historical context matters.

---

## 1. Hero — hook

**File**: `components/sections/Hero.tsx` · `hooks` record + `hookVariant` prop

| Variant | Copy | Status |
|---------|------|--------|
| `frustration` *(shipped)* | "Feeling frustrated that nothing is moving — even though everyone is busy?" | baseline |
| `results` | "Ready to turn strategy into measurable results?" | untested |

**Why frustration is the default**: Priestley's thesis is tension → self-diagnosis → action. Frustration framing hits harder for a buyer whose transformation is genuinely stuck (our ICP). Results framing is cleaner but easier to skim past.

**How to swap**: change `<Hero hookVariant="results" />` in `app/page.tsx`. One-line edit.

**Candidates (future)**:

- **Specificity sub-test** — generic pain ("nothing is moving") vs. named situation ("post-merger integration isn't landing", "scale-up losing velocity").
- **Emotional register** — frustrated vs. exhausted vs. impatient.
- **Scope** — business ("why your business is stuck") vs. transformation ("why your transformation is stuck") vs. team ("why your leadership team is stuck"). We currently ship *business* per Sixten's 2026-04 call.

---

## 2. Hero — subheadline

**File**: `components/sections/Hero.tsx` · `SUBHEADLINE` constant

**Shipped**: "Answer 12 questions to find out why your business is stuck, and exactly what to do about it."

**Why**: Priestley subheadline formula — *question count + why-broken + what-to-do-next*. 12 questions feels like more signal than 10, less friction than 15.

**Candidates**:

- **Question count** — 10 vs. 12 vs. 15. Friction vs. perceived rigor.
- **Promised outcome framing** — "exactly what to do about it" vs. "the specific next step" vs. "a personalized execution plan".
- **Time claim** — add "(3 minutes)" inline vs. current (no time claim in subheadline; it lived in the deleted bullet row).

---

## 3. Hero — trust-signal bullet row

**File**: `components/sections/Hero.tsx`

**Shipped**: **removed**. Previously: "Takes 3 minutes · Completely free · Immediate recommendations".

**Why removed**: same four promises already render in the CTA block at the bottom of the page. Repeating them in the hero was visual clutter.

**Candidates**:

- **Restore** a minimal version under the CTAs ("Takes 3 minutes · Free") if data shows above-the-fold drop-off is high.
- **Replace** with social proof instead: "Built by operators from Supercell, Wolt, and BCG."

---

## 4. Value prop — structure

**File**: `components/sections/ValueProp.tsx` · `dimensions` array

**Shipped**: 3 dimensions — **Clarity / Ownership / Cadence**, rendered as 3 outlined cards with oversized display numerals.

**Why three**: Priestley's count. Two reads as thin, four as bureaucratic. The three we chose map to the questionnaire scoring dimensions (confirmed with Sixten).

**Candidates**:

- **Order** — Clarity-first (current) vs. Cadence-first. Cadence-first frames Smida as the *operating-rhythm* company; Clarity-first frames us as the *strategy-translation* company.
- **Wording** — "Clarity / Ownership / Cadence" vs. "Focus / Accountability / Rhythm" (softer, more exec-facing) vs. "Priorities / Owners / Pace" (more operator).
- **Card body tone** — question form ("Are the right priorities visible to the whole team?") vs. statement form ("The right priorities are visible to the whole team."). Questions currently shipped — pulls the reader into self-diagnosis, matches the quiz framing.
- **Visual treatment** — outlined cards (current) vs. simple horizontal dividers (previous) vs. numbered icon badges.

---

## 5. Credibility — "Who built this"

**File**: `components/sections/Credibility.tsx`

**Shipped**: Named paragraph — *"Sixten founded Smida after a decade running transformations — first as a top-tier management consultant, then as an operator at Wolt and Supercell. The assessment is the method he uses with clients."*

**Why**: Trust transfer via named human + pedigree + proof-by-association. Top-tier consulting gives consulting-world credibility; Wolt/Supercell gives operator credibility. The pairing is the whole point. (BCG is deliberately not named — Sixten preferred "former top-tier management consultant" to keep the brand-name reference soft across the three audience pages.)

**Candidates**:

- **Surface Sixten's name in a sub-hero line** rather than body paragraph — larger photo, name, pedigree chips.
- **Second founder/operator added** — if Smida signs another senior partner, test 1-person vs. 2-person credibility rows.
- **Name BCG explicitly** — test the soft vs. named version on the customer page (where the BCG brand may anchor stronger than on careers/company).
- **Single-sentence version** — "Built by a consultant who's run ops at Wolt and Supercell." Shorter, easier to skim.

---

## 6. Credibility — proof row (client logos)

**File**: `components/sections/Credibility.tsx` · `clients` array

**Shipped**: 1 real logo — **Supercell** — plus 4 dashed `[LOGO TBD]` placeholders. Linked logos are grayscale with hover-to-colour.

**Why five slots**: per Sixten (2026-04), logos should lean toward names the ICP recognizes (Altor-portfolio companies, Nordic PE-backed operators) rather than SMEs the buyer won't know. Placeholders surface the missing-proof gap in the rendered page instead of hiding it in a comment. Supercell alone establishes the brand-name anchor while the remaining four are sourced.

**Candidates**:

- **Logo count** — 3 vs. 5 (current slot count) vs. 6. More logos = more breadth signal but more visual noise and harder to anchor on Supercell.
- **Form** — logos (current) vs. logos + named individuals (*"Alongside leaders like [name, role at Supercell]"*) vs. research stat as hero.
- **Ordering** — Supercell first (current) vs. alphabetical vs. reverse-chronological by engagement date.
- **Once real logos land** — retest with the full 5-logo row vs. trimming to the 3 strongest.

---

## 7. Credibility — stats grid

**File**: `components/sections/Credibility.tsx` · `stats` array

**Shipped**: 4 outcome numbers — `30+ Transformations delivered` · `4pp Avg. EBITDA improvement [TBD]` · `12+ Industries served [TBD]` · `15+ Leading Nordic PE portfolio companies worked with [TBD]`. Only the first is Sixten-confirmed.

**Why outcome numbers over a third-party stat**: the previous placeholder was a McKinsey-style `"70% of transformations fail"` research quote; it was replaced during the 2026-04 copy audit because the ICP (BCG-trained CEOs, Nordic PE operators) anchors on concrete outcome numbers, not generic research. Logos the buyer doesn't know score zero; outcome numbers score.

**Candidates**:

- **Replace `[TBD]` stats with real numbers** — highest-leverage pending action.
- **Add a named research anchor back** — test outcome-only (current) vs. outcome + one McKinsey/HBR stat.
- **Stat count** — 4 (current) vs. 3 (denser, less visual noise).
- **Stat ordering** — volume-first (`30+`, current) vs. outcome-first (`4pp EBITDA`), puts the strongest ICP-anchor number first.

---

## 8. Call to action — button copy

**File**: `components/sections/CallToAction.tsx`

**Shipped**: "Start the quiz"

**Why**: Priestley prescribes action-language that matches the bullets (time, cost, reward). *Quiz* is friction-light, explicit about the micro-commitment, and aligned with our `/quiz` route.

**Candidates**:

- "Start my assessment" — first-person, higher perceived personalization.
- "Diagnose my situation" — leans into Sixten's "Constraint Diagnostic" vocabulary; more clinical, stronger for BCG-type buyers.
- "Take the 3-minute quiz" — time-in-button; reduces objection but clutters the button.

---

## 9. Call to action — bullets

**File**: `components/sections/CallToAction.tsx` · `bullets` array

**Shipped**: "Takes 3 minutes" · "Completely free" · "Get immediate recommendations"

**Why**: Four-part Priestley CTA — the action is the button, these three cover *time · cost · reward*. All three must render; dropping any one leaves an objection unanswered.

**Candidates**:

- "Takes 3 minutes" vs. "Under 5 minutes" vs. no explicit time claim.
- "Completely free" vs. "No signup required" vs. "No email required".
- "Get immediate recommendations" vs. "Get a personalized execution plan" vs. "See exactly where to start".

---

## 10. Minimal contact fallback

**File**: `components/sections/MinimalContact.tsx` (in-repo but **not rendered** on `/`)

**Shipped**: **Removed** from the customer-acquisition page in 2026-04. Previously rendered below the CTA as a one-line "Prefer to talk directly?" mailto link.

**Why removed**: the CTA block already covers the four Priestley promises (action · time · cost · reward); a second doorway leaks conversions from the quiz without adding trust signal. Component is kept in-repo so any restore test is a one-line `import` + JSX edit.

**Candidates**:

- **Restore as-is** — one-line mailto below the CTA. A/B against current (no fallback).
- **Promote to a 2-field form** — name + email. Medium friction, captures bounces.
- **Swap email for a calendar link** (Cal.com / Calendly). Higher intent signal, higher friction.

---

## How to run a test

We don't have an A/B framework wired up yet. Near-term options, in order of effort:

1. **Manual coin-flip** — swap the constant at the top of the section file, redeploy, compare `/quiz` starts in analytics over a time window. Cheap, noisy, only works for orthogonal sequential tests.
2. **Vercel Edge Config + middleware** — split traffic 50/50 on a cookie, read the cookie in the section component to pick the variant. Requires middleware and an analytics dimension.
3. **Dedicated tool** — PostHog, Statsig, or GrowthBook if we commit to running several tests in parallel. Overhead only worth it once we have >1k quiz-page visits/week.

Until then: treat each lever above as a candidate, rank by expected lift, and ship a winner via the manual route.

---

## Recruiting funnel — register TBD

The recruiting funnel at `/recruiting` (served by the `join` variant) shipped in 2026-04 with draft copy mirroring the customer funnel's 5-block structure. Value-prop dimensions: **Pay / Purpose / Progression**. All copy is draft — Sixten to review and validate the pay-benchmark stats before any A/B work. Full register to be populated once shipped copy settles. See `landing-page-playbook.md` §5 for the variant map.

---

## Reference

- `landing-page-method.md` — Priestley block logic, formulas, and notes on funnel vs. non-funnel pages.
- `landing-page-playbook.md` — variant strategy, credibility pattern, subdomain deploy model.
- `components/sections/*.tsx` — copy constants live at the top of each section file so A/B swaps are a one-file edit.
