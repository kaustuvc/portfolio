# Implementation Plan — Status

**Goal:** A static, recruiter-first portfolio with a minimal landing page,
drawer navigation, data-driven project cards, light/dark themes, and a gated
contact form that emails the owner through Web3Forms.

- Detailed plan: `docs/superpowers/plans/2026-12-12-portfolio.md`
- Approved design: `docs/superpowers/specs/2026-12-12-portfolio-design.md`
- Requirements: `docs/SPEC.md`
- Architecture: `docs/ARCHITECTURE.md`
- Branch: `feat/portfolio-v1`

## Tasks

| # | Task | Status |
| --- | --- | --- |
| 0 | Persist design, spec, and architecture | Done |
| 1 | Scaffold Next.js, Tailwind/shadcn, Vitest, static export | Done |
| 2 | Project data and card system (TDD) | Done |
| 3 | Shell: header, drawer, theme, footer | Done |
| 4 | Landing page | Done |
| 5 | Detail pages and 404 | Done |
| 6 | Validation library (TDD) | Done |
| 7 | Contact form and page (TDD) | Done |
| 8 | Polish and accessibility | Done |
| 9 | README, env example, docs sync, deployment handoff | Done |

## Verification

Run before shipping:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

Current state: lint, typecheck, tests (50), and static export all pass.
Verified visually at 360px and 1280px in both themes; drawer Escape closes and
returns focus to the hamburger.

## Remaining owner-assisted steps

1. Create the Web3Forms access key and set form retention to 7 days.
2. Put the key in `.env.local` locally and in Vercel environment variables.
3. Deploy to Vercel, set `NEXT_PUBLIC_SITE_URL`, and redeploy.
4. Submit one real message and confirm delivery.
5. Merge `feat/portfolio-v1` into `main` when the deploy is verified.
