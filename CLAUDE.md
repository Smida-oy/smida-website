# smida-website

Marketing website for Smida — a multi-page company site built from the canonical copy in `2026-04-26 Smida Website.pdf` (canonical copy: Store `03-internal/decks/2026-04-26 Smida Website.pdf`; structure and copy in `<roots.smida>/smida-context/01_facts/website.md`).

## Tech stack
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4 with `@theme` CSS variables
- Motion (Framer Motion) for scroll-triggered animations
- Google Apps Script Web App backend for contact + careers forms (writes to a Google Sheet + uploads CVs to a Drive folder)

## Live pages

| URL | File | Purpose |
|---|---|---|
| `/` | `app/page.tsx` | Main landing — Hero, Problem, Insight, Approach (4 pillars), What we do (3-step Diagnose/Build/Run), Case examples, Why Smida, Outcomes, Built for, CTA, Contact |
| `/services` | `app/services/page.tsx` | The Smida Execution System: full three-phase program with typical outputs, three engagement options (Sprint / Full Run Partner / Light Run Support), four-pillar reminder, CTA |
| `/story` | `app/story/page.tsx` | Origin story (about page) — founder background, Nordic scale-up playbook framing |
| `/team` | `app/team/page.tsx` | Team roster, Sixten long bio, founder's note |
| `/careers` | `app/careers/page.tsx` | Join Smida — why-join, what-you-work-on, role focus areas, who-thrives, how-we-work, inline application form |
| `/privacypolicy` | `app/privacypolicy/page.tsx` | Privacy policy (noindex; `/tietosuojaseloste` 308-redirects here) |

## Disabled (parked, not routed)

`app/_disabled/` contains code that's intentionally not live. Next.js App Router ignores `_`-prefixed folders, so nothing inside ships as a route. See `app/_disabled/README.md` for what's parked and why. Includes the old Priestley assess funnel (`/`), customer quiz (`/quiz`), recruiting funnel (`/recruiting`), and applicant quiz (`/apply`).

## Project structure

```
app/
  page.tsx                 # Main landing
  services/page.tsx        # Services
  story/page.tsx           # Story (about)
  team/page.tsx            # Team
  careers/page.tsx         # Careers (with inline application form)
  privacypolicy/           # Privacy policy (noindex)
  not-found.tsx            # 404
  layout.tsx               # Root layout: fonts, Navbar, Footer
  globals.css              # Tailwind theme (Smida colors + fonts)
  icon.png                 # Smida mark — Next auto-registers as favicon
  api/contact/route.ts     # POST → Apps Script Web App (contact form on /)
  api/careers/route.ts     # POST multipart → Apps Script Web App with base64 CV (careers form, max 3MB)
  _disabled/               # Parked routes — see app/_disabled/README.md

components/
  layout/                  # Navbar, Footer, Section, SectionTransition, HeroSmarks
  sections/                # All landing-page section blocks (HeroGeneric, Problem, Insight,
                           # SmidaApproach, HowItWorks, CaseExamples, WhySmida, Outcomes,
                           # BuiltFor, CallToActionGeneric, Contact). Funnel-only sections
                           # (Hero, ValueProp, Credibility, CallToAction, *Recruiting) are
                           # only referenced by app/_disabled/ pages.
  ui/                      # Button, Card, EyebrowLabel, Logo, ContactForm, CareersForm

lib/animations.ts          # fadeUp, stagger motion presets
public/logos/              # Smida logo PNGs (blue, dark, light, light_grey + marks) + clients/
public/fonts/              # Iosevka Charon font files (TTF)
```

## Brand specs
- **Primary color**: Smida Blue `#0a08a0`
- **Accent**: Green `#22b573`
- **Light grey**: `#efefef`
- **Font**: Iosevka Charon (Regular/Medium/Bold) + Iosevka Charon Mono (subheaders/eyebrows)
- **Full brand guidelines**: see `<roots.smida>/smida-context/01_facts/brand.md` (tokens, logo, tone of voice; guideline PDF in the Store)

## Key commands
```bash
npm run dev    # Development server on http://localhost:3000
npm run build  # Production build
npm run lint   # ESLint
```

## Environment variables (.env.local)
```
APPS_SCRIPT_URL=     # Google Apps Script Web App URL (https://script.google.com/macros/s/.../exec)
APPS_SCRIPT_SECRET=  # Shared secret matching SHARED_SECRET in the Apps Script
```

If either is unset, both API endpoints log submissions to the server console and return success — useful for local dev.

### How the form backend works
Both `/api/contact` and `/api/careers` POST a JSON payload to `APPS_SCRIPT_URL` with `secret: APPS_SCRIPT_SECRET` and `form: "contact" | "careers"`. The Apps Script writes a row to the corresponding sheet tab; for careers, the CV is sent as base64 (`cvData`, `cvType`, `cvFileName`) and saved to the configured Drive folder. Apps Script always returns HTTP 200 — error state lives in the response body's `error` field.

To update the Apps Script after editing it: in the Apps Script editor, **Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy**. The URL stays the same across versions.

## Content sources
All website copy comes from the smida context repo (`<roots.smida>/smida-context`, resolve `roots.smida` from `~/.claude/machine.yaml`; never hardcode the path):
- `01_facts/website.md` — multi-page copy, variants, SEO (unverified since the 2026-08 smida.co move — re-check before use)
- `01_facts/brand.md` — brand tokens, logo, tone of voice
- `01_facts/offering.md`, `01_facts/pricing.md` — Diagnose/Build/Run, engagement options, rates
- `01_facts/icp.md` — case examples + "built for" triggers
- `00_orientation/index.md` (roster) and `02_entities/people/*.md` — team and bios

## Content style rules

Apply these to every piece of copy on the site. They exist because the site ships too much decorative prose by default — these rules force signal.

### 1. High signal-to-noise
- If a sentence can be deleted without changing meaning, delete it.
- Cut hedges: *actually, really, quite, just, very, basically, in order to, the fact that*.
- One idea per sentence. If you need a comma-clause-comma construction, you probably need two sentences or a shorter one.
- Prefer strong verbs over adjective stacks. ("forces decisions" beats "really helps drive better decision-making").

### 2. Em-dash discipline
Em-dashes are heavily overused by default. Budget: **at most one em-dash per section**, and only when it's load-bearing.

Load-bearing means it's doing structural work a comma or period can't do:
- A direct quote with an attribution beat
- A stat with a punchline
- A pivot that needs a clean break

Not load-bearing → replace with a period, comma, or colon:
- Parenthetical asides (use commas or split into two sentences)
- Pairs of em-dashes wrapping a clause (refactor the sentence instead)
- "Adds emphasis" (no — delete the word that needs emphasis, or trust the reader)

### 3. Voice and tone
- **Confident, direct, operator-not-academic.** Sixten is an operator who's done transformation, not a consultant pitching a framework. Copy should sound like him.
- No marketing-ese: *leverage, synergize, empower, unlock, journey, solutions, best-in-class*. Ever.
- Name the thing. "Transformation is stuck" beats "organizational momentum is suboptimal."
- Second person (*you, your team*) over third (*companies, leaders, organizations*) where it fits.

### 4. Eyebrow labels
- ALL CAPS, Iosevka Mono (`font-eyebrow`), rendered by `components/ui/EyebrowLabel.tsx`.
- **Under 4 words.** Anything longer belongs in the h2 or body.
- Describe the section's function, not its content.

### 5. Headers
- **h1 ≤ 12 words.** Ends with a `?` (hook) or `.` (statement). Never `!`.
- **h2 ≤ 10 words.** States a fact or poses a question.
- Letter-spacing is already set in the components; don't override per-section.

### 6. Placeholders
When copy needs validation from Sixten (stats, client URLs, bios), mark inline: `[STAT TBD — Sixten to validate]`. Don't hide it in a comment — surfacing it in the rendered page forces the follow-up.

## Navigation
`components/layout/Navbar.tsx` is the single source of truth for top nav. To add a new page, add it to the `NAV_LINKS` array there.
