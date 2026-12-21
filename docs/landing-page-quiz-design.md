# Quiz Design Pattern

How to design the assessment that a Smida Priestley funnel feeds into. The landing page's only job is to get a visitor into the quiz — so the quiz has to deliver something specific, tangible, and tightly aligned with the page's promise. This doc defines that shape.

Two live quizzes (both currently placeholder routes — real scoring TBD):

| Route | Funnel | Scoring dimensions | Output |
|-------|--------|--------------------|--------|
| `/quiz` | Customer (`/`) | Clarity / Ownership / Cadence | Score + first move |
| `/apply` | Recruiting (`/recruiting`) + Careers sub-page | Pay / Purpose / Progression | Score + first move (+ apply flow if fit) |

When building a third quiz, follow this doc — don't freestyle.

---

## The shape of a Smida funnel quiz

Every quiz has the same structural commitments. Deviations break the funnel promise.

| Commitment | Value | Why |
|------------|-------|-----|
| **Length** | 12 questions | "Answer 12 questions..." is in the subheadline. More feels long; fewer feels thin. |
| **Dimensions** | 3 | Not 2 (thin), not 4 (bureaucratic). Must match the ValueProp block exactly. |
| **Time** | 3 minutes | Stated in the CTA bullets. Design the questions to fit this. |
| **Cost** | Free | No signup, no email-gate. Stated in the CTA bullets. |
| **Output** | Per-dimension score + one highest-leverage move | Not a list of recommendations. One named move. |
| **Smida's role in the output** | One possible answer among 3+ | Never the default. Trust is earned by not always pointing to ourselves. |

---

## Alignment with the funnel

The quiz and the landing page must say the same thing. Three alignment checkpoints:

1. **ValueProp dimensions == quiz scoring dimensions.** Exact match. Pay / Purpose / Progression on the page → Pay / Purpose / Progression in the score. If the quiz scores something else, the whole funnel is a bait-and-switch.
2. **Subheadline question count == actual quiz length.** 12 questions means 12.
3. **CTA deliverable description == what the candidate actually receives.** "Score + first move" on the page must be what the quiz delivers.

If the page promises something the quiz doesn't deliver, the page is lying. Fix the quiz, not the page.

---

## Designing the 3 dimensions

**Pick dimensions the audience already intuits are important.** If the first reaction is "why those three?", they're wrong.

**Naming rules:**
- Alliterate if possible (Clarity/Ownership/Cadence... acceptable. Pay/Purpose/Progression... cleaner. Focus/Accountability/Rhythm... also works).
- One word each. Two if unavoidable.
- Each dimension is framed as a self-diagnostic question on the landing page (e.g., "Are you paid what your seniority says you should be?"), not as a statement.
- Don't bleed dimensions across audiences. "Clarity" is customer vocabulary; "Pay" is operator vocabulary. Keep them separated by funnel.

**Questions per dimension:** 4 questions × 3 dimensions = 12 questions total.

**Question style:**
- Self-diagnostic (not knowledge questions)
- Answerable in ~15 seconds each
- Likert-ish (strongly disagree → strongly agree) or multiple choice, not free-text
- Avoid double-barreled questions ("Is your pay and growth fair?" → split)

---

## The "one highest-leverage move" output

This is the most important design decision in the quiz. The output is **one named move**, not a list.

**Pattern:**
1. The quiz identifies the weakest dimension (or the dimension with highest leverage given the score pattern).
2. It names one concrete move against that dimension.
3. That move is drawn from a predefined set of 3–5 possible moves for that dimension.
4. Smida is one of the possible moves. Never all of them. Often not the recommendation at all.

**Example — recruiting quiz moves (sketch):**

| Weakest dimension | Possible moves |
|-------------------|----------------|
| Pay | "Negotiate up in your current role", "Benchmark against 3 peer companies before your next review", "Talk to a team like Smida" |
| Purpose | "Rewrite your role's charter with your manager", "Take on a transformation project", "Switch tracks — talk to a team like Smida" |
| Progression | "Ask for a stretch assignment", "Leave for a role with more operator exposure", "Join a team like Smida" |

**Example — customer quiz moves (sketch, matches the Priestley pattern):**

| Weakest dimension | Possible moves |
|-------------------|----------------|
| Clarity | "Run a priorities reset workshop", "Cut your initiative list by half", "Bring in Smida for a 4-week constraint diagnostic" |
| Ownership | "Draft an RACI for the top 5 initiatives", "Reassign one initiative this week", "Bring in Smida to install the operating model" |
| Cadence | "Start a weekly business review", "Kill the standing meetings that don't end in decisions", "Bring in Smida to install the rhythm" |

**Copy principle:** on the landing page, the CTA body enumerates 3–5 moves in the same sentence as the deliverable, so the reader sees what they might get back. Example from `CallToActionRecruiting.tsx`:

> "Plus the single highest-leverage move to make next — whether that's negotiating up, switching tracks, or joining a team like Smida."

Name the Smida option matter-of-factly ("joining a team like Smida") — not defensively, not as the obvious right answer.

---

## Scoring output UX

The results page (not yet built — `/quiz` and `/apply` are placeholders) should render:

1. **Per-dimension score.** Red/yellow/green or 0–5 scale. Something the candidate can eyeball.
2. **One-paragraph interpretation.** What the pattern means.
3. **The single highest-leverage move, named.** Not a list.
4. **If the move involves Smida**, an explicit next step button (apply / book). If not, just the advice + a soft link back to Smida's core site.

**Don't gate the score behind an email capture.** Sixten's whole point of the quiz is to *not* be cold inbound — the score is the value delivered. Capturing email pre-score turns it back into lead-gen.

---

## When to create a new quiz vs. reuse an existing one

| Situation | What to do |
|-----------|-----------|
| New variant targets the same audience as an existing funnel (e.g., a partner-referral page for customers) | Reuse `/quiz`. Same scoring, same output. |
| New variant targets a new slice of operators (e.g., senior advisors specifically) | Probably reuse `/apply` with a tweaked CTA, unless the scoring dimensions actually differ. |
| New variant targets a genuinely new audience (e.g., investors or board members evaluating a portco) | New quiz route + new scoring framework. |

**Rule of thumb:** if the 3 dimensions on the new page's ValueProp are the same as an existing quiz's dimensions, reuse. Different dimensions → new quiz.

---

## Designing a new quiz — checklist

1. [ ] Audience named (1-sentence ICP + 1-sentence frustration)
2. [ ] 3 scoring dimensions locked, alliteration attempted, each dimension framed as a self-diagnostic question
3. [ ] 3–5 possible moves per dimension enumerated, with Smida as exactly one option per dimension
4. [ ] 12 questions drafted (4 per dimension), each self-diagnostic and answerable in ~15s
5. [ ] Sixten validates the dimensions and the move set
6. [ ] Route chosen (`/<quiz-name>`) and added to `proxy.ts` allowlist for the relevant variants
7. [ ] Placeholder page shipped (mirror `app/apply/page.tsx`)
8. [ ] Landing page variant built via `landing-page-new-variant.md`, with ValueProp + CTA copy that match the quiz exactly

When real quiz wiring lands (scoring engine, results UX), this checklist extends with backend concerns — not yet in scope.

---

## Reference

- `docs/landing-page-new-variant.md` — the runbook that calls into this doc in Phase 0 and Phase 5
- `docs/landing-page-method.md` — why the quiz is what the funnel exists to sell
- `docs/landing-page-playbook.md` §5 — variant map + which quiz each funnel exits to
- `../smida-context/context/notion/pages/operating-model.md` §"Recruiting Strategy" — why the `/apply` quiz exists at all
