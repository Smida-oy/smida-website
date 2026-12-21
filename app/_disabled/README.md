# Disabled routes

Anything inside this folder is **excluded from Next.js App Router routing** because the directory name starts with `_`. The files compile if imported but no URL maps to them.

## What's here and why

| Path | Original route | Reason for parking |
|---|---|---|
| `assess/page.tsx` | `/` | The Priestley customer-acquisition funnel that used to live at the site root. The new live site (per `2026-04-26 Smida Website.pdf`) is the multi-page company site — no funnel/quiz on the customer side. |
| `quiz/page.tsx` | `/quiz` | Customer-side assessment quiz that the assess funnel routed to. |
| `recruiting/page.tsx` | `/recruiting` | Priestley recruiting funnel for the `join` subdomain variant. The new careers page uses an inline form, no funnel. |
| `apply/page.tsx` | `/apply` | Applicant fit-assessment quiz that the recruiting funnel and the old `/careers` CTA routed to. |

## How to bring something back

1. Move the folder back up: `git mv app/_disabled/<name> app/<name>`
2. If it's a funnel that needs subdomain routing, restore the variant logic in `proxy.ts` (or a new `middleware.ts`) and re-add the variant branch in `components/layout/Navbar.tsx`.
3. Add a link from somewhere in the live nav.

The old per-variant proxy lived in `proxy.ts` — see git history if you need the routing rules back.
