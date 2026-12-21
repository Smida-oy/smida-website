# Build a New Landing Page Variant

A sequenced runbook for adding a fourth (or fifth) audience variant to the Smida website. Works for Priestley funnels (customer / recruiting-style). For non-funnel pages (brand, sub-pages, press), most of this still applies — skip the quiz and CTA sections.

The goal of this doc is to let someone go top-to-bottom without hopping between `landing-page-method.md`, `landing-page-playbook.md`, and `ab-tests.md`. Those remain the canonical references for *why* the pattern is the way it is; this is the *how*.

Two worked examples in the repo:
- `assess` variant → `/` (customer funnel) → `/quiz`
- `join` variant → `/recruiting` (recruiting funnel) → `/apply`

Copy the pattern from whichever is closer to the new audience.

---

## Phase 0 — Pre-flight

**Confirm with Sixten before writing code.** A variant is a ~4-hour code change; the conceptual design is what takes time. Lock these first:

| Question | Needed before you start |
|----------|------------------------|
| Who is the audience? | 1-sentence ICP + 1-sentence frustration |
| What quiz does the funnel feed? | See `landing-page-quiz-design.md`. Either reuse an existing quiz route or design a new one. |
| What 3 dimensions does that quiz score? | Must match the ValuePropX block. Alliterate if possible. |
| What is the "one highest-leverage move" output? | Enumerate 3–5 concrete possible moves; Smida is one of them, never the default. |
| Variant key + subdomain? | E.g. `assess` → `assess.smidapartners.com`. |

If any of the above is unclear, don't proceed — the landing page will be vague.

---

## Phase 1 — Draft the 5-block copy

Use the per-block formulas from `landing-page-method.md`:

| Block | Formula | Constraint |
|-------|---------|-----------|
| Hook (frustration) | `Feeling frustrated that [outcome_missing] — even though [action_taken]?` | h1 ≤ 12 words, ends with `?` |
| Hook (results) | `Ready to [desired_result]?` | Optional A/B variant |
| Subheadline | `Answer [N] questions to [score_dims] — and find out [the_move].` | One sentence |
| ValueProp | 3 dimensions, named + 1-line diagnostic question each | Not 2, not 4 |
| Credibility | Who built it (bio) + what (logos) + research (stat) | Lift stats from `../smida-context/context/notion/pages/company-overview.md` + `financials.md` |
| CTA | h2 + body + button + 3 bullets (time · cost · reward) | Drop any one and conversions fall |

Apply the content style rules from `CLAUDE.md` §"Content style rules" (em-dash budget, voice, eyebrow ≤4 words).

Mark any stat that needs Sixten's validation inline with `[TBD]`. Do not hide it in a comment.

---

## Phase 2 — Create the section files

**Duplicate, don't branch.** Copy the closest existing section files and rename:

```
cp components/sections/HeroRecruiting.tsx       components/sections/Hero<NewVariant>.tsx
cp components/sections/ValuePropRecruiting.tsx  components/sections/ValueProp<NewVariant>.tsx
cp components/sections/CredibilityRecruiting.tsx components/sections/Credibility<NewVariant>.tsx
cp components/sections/CallToActionRecruiting.tsx components/sections/CallToAction<NewVariant>.tsx
```

Rename the default export in each file, update copy constants at the top, and adjust the CTA button `href` to the variant's quiz route.

UI primitives to reuse (don't recreate):
- `components/ui/Button.tsx` — variants: `primary`, `outline-light`
- `components/ui/EyebrowLabel.tsx` — pass `theme="dark"` on blue backgrounds
- `components/layout/Section.tsx` — background colors: `white`, `light-grey`, `blue`
- `components/layout/SectionTransition.tsx` — wedge transitions between section backgrounds
- `components/layout/HeroSmarks.tsx` — S-mark background pattern for blue hero
- `lib/animations.ts` — `fadeUp`, `stagger` motion presets

Keep the bg-color alternation: blue (hero) → white (value prop) → light-grey (credibility) → blue (CTA). Each adjacent pair needs a `SectionTransition`.

---

## Phase 3 — Wire the page route

Create `app/<variant-root>/page.tsx`:

```tsx
import type { Metadata } from "next";
import Hero<NewVariant> from "@/components/sections/Hero<NewVariant>";
// ... other imports
import SectionTransition from "@/components/layout/SectionTransition";

export const metadata: Metadata = {
  title: { absolute: "Smida" },  // focused funnel: no "| Smida" suffix
  description: "<one-sentence, what the quiz delivers>",
};

export default function <NewVariant>Page() {
  return (
    <>
      <Hero<NewVariant> hookVariant="frustration" />
      <SectionTransition from="blue" to="white" />
      <ValueProp<NewVariant> />
      <SectionTransition from="white" to="light-grey" />
      <Credibility<NewVariant> />
      <SectionTransition from="light-grey" to="blue" />
      <CallToAction<NewVariant> />
    </>
  );
}
```

If the variant has sub-pages (like `/careers` under `/company`), add those as separate files in the same directory.

---

## Phase 4 — Make the variant routable

### 4a. `proxy.ts`

Add the variant to `VARIANT_ROOT`:

```ts
const VARIANT_ROOT: Record<Variant, string> = {
  assess: "/",
  company: "/company",
  join: "/recruiting",
  <new>: "/<variant-root>",
};
```

Update the `Variant` type and the allowlist rules:
- Add 404 rules for the new route under other variants
- If the new funnel shares `/apply` or `/quiz`, extend that path's allowlist branch
- If the new funnel has its own quiz route (e.g. `/<new-quiz>`), add an allowlist branch

### 4b. `components/layout/Navbar.tsx`

Extend `ctaForVariant`:

```ts
if (v === "<new>") return { label: "Start the quiz", href: "/<quiz-route>" };
```

Extend `ctaForPath` (dev-mode fallback):

```ts
if (pathname.startsWith("/<variant-root>"))
  return { label: "Start the quiz", href: "/<quiz-route>" };
```

If the variant has sub-pages, gate their nav links on variant:

```ts
const show<X>Link = SITE_VARIANT
  ? SITE_VARIANT === "<new>"
  : pathname.startsWith("/<variant-root>") || pathname.startsWith("/<sub-page>");
```

---

## Phase 5 — Create the quiz route (if new)

If the variant needs its own quiz (i.e. the existing `/quiz` and `/apply` quizzes don't fit the audience), design it via `landing-page-quiz-design.md` first, then:

1. Create `app/<quiz-route>/page.tsx` — mirror `app/apply/page.tsx` (placeholder until real quiz wiring lands).
2. Set metadata with `title: { absolute: "Smida" }` to match the funnel.
3. Add `<quiz-route>` to `proxy.ts` allowlist for the variants that should reach it.

If the new variant can reuse `/apply` or `/quiz`, skip this phase — just point the CTAs at the existing route.

---

## Phase 6 — Update the docs + registers

Keep docs in sync. Missing this step is what kills repo navigability.

| File | Update |
|------|--------|
| `CLAUDE.md` | Subdomain variants table + project structure tree |
| `docs/landing-page-playbook.md` §5 | Variant map + any new sub-pages |
| `docs/landing-page-playbook.md` §9 | File map — add new `Hero<X>.tsx` etc. |
| `docs/ab-tests.md` | New section for the variant's levers (start empty with `register TBD` if you haven't run tests yet) |
| `docs/landing-page-method.md` §"Adapting the template" | If funnel vs. non-funnel classification changes |
| `../smida-context/context/notion/pages/operating-model.md` | If the variant represents a new recruiting/sales strategy, extend "Recruiting Strategy" or add a sibling section |
| `../smida-context/context/notion/pages/brand-and-website.md` | "Site architecture (current)" table |

---

## Phase 7 — Verify locally

### 7a. Build + lint

```bash
npm run lint
npm run build
```

Both must be clean.

### 7b. Dev mode (no variant env — all pages reachable)

```bash
npm run dev
```

Confirm each route renders, navbar shows the right CTA per page, section transitions look clean.

### 7c. Three variants in parallel

`next.config.ts` reads `DIST_DIR` from env; set it per variant so builds don't collide:

```bash
DIST_DIR=.next-assess  NEXT_PUBLIC_SITE_VARIANT=assess  npx next build
DIST_DIR=.next-company NEXT_PUBLIC_SITE_VARIANT=company npx next build
DIST_DIR=.next-join    NEXT_PUBLIC_SITE_VARIANT=join    npx next build
# (and your new variant)

DIST_DIR=.next-assess  NEXT_PUBLIC_SITE_VARIANT=assess  npx next start -p 3001 &
DIST_DIR=.next-company NEXT_PUBLIC_SITE_VARIANT=company npx next start -p 3002 &
DIST_DIR=.next-join    NEXT_PUBLIC_SITE_VARIANT=join    npx next start -p 3003 &
```

For each variant, confirm:
- `/` serves the right root page
- Cross-variant paths return 404
- Shared paths (`/privacypolicy`, `/api/*`) still work
- Navbar CTA points at the right quiz route

---

## Phase 8 — Deploy (when ready)

1. **Vercel project**: create a fourth (or fifth) Vercel project pointed at the same repo, with `NEXT_PUBLIC_SITE_VARIANT=<new>` set in env. Don't set `DIST_DIR` — Vercel expects the default `.next`.
2. **Subdomain**: add the subdomain to the project. DNS: CNAME to `cname.vercel-dns.com`.
3. **Smoke test in production** before pointing the subdomain at paid traffic.

Vercel deploys are out of scope for the runbook — see the playbook §5 for the per-project env var rationale.

---

## Common mistakes

- **Branching inside existing section components instead of duplicating.** You'll end up with conditional JSX nobody wants to read. Duplicate.
- **Forgetting the proxy 404 rules for cross-variant paths.** Result: `/careers` shows up on the customer subdomain.
- **Skipping the doc updates.** Future-you (or the next person) won't know the variant exists.
- **Letting the value-prop dimensions drift from the quiz's scoring dimensions.** The whole funnel promise breaks.
- **Overriding the root layout's title template with an absolute title when you want the default.** Check whether you want `"X | Smida"` or just `"Smida"`.

---

## Reference

- `docs/landing-page-method.md` — the *why* behind the 5 blocks
- `docs/landing-page-playbook.md` — canonical variant + credibility + deploy reference
- `docs/ab-tests.md` — levers worth testing once traffic exists
- `docs/landing-page-quiz-design.md` — how to design the quiz the funnel feeds into
- `../smida-context/context/notion/pages/brand-and-website.md` — brand specs and site architecture
