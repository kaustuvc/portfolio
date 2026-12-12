# Tasks — Portfolio v1

Detailed steps live in `docs/superpowers/plans/2026-12-12-portfolio.md`.

## Implementation

- [x] Write the approved design to `docs/superpowers/specs/`
- [x] Fill `docs/SPEC.md` and `docs/ARCHITECTURE.md`
- [x] Scaffold Next.js App Router, TypeScript, Tailwind v4, shadcn/ui
- [x] Configure static export (`output: "export"`)
- [x] Configure Vitest + React Testing Library
- [x] Add typed `Project` data for the four finished projects
- [x] Build `ProjectCard` (compact/detailed) and `ProjectGrid` with tests
- [x] Add theme provider and accessible theme toggle
- [x] Build sticky header and right-side drawer navigation
- [x] Build footer with copyright, links, and theme toggle
- [x] Add skip link and main landmark
- [x] Build the landing page hero and selected work section
- [x] Add profile data with no public email or phone
- [x] Build `/projects`, `/experience`, `/skills`, `/about`, and 404
- [x] Add experience, education, skills, and certification data with tests
- [x] Implement email validation, word counting, and contact validation
- [x] Implement Web3Forms payload builder with general and résumé subjects
- [x] Build the gated contact form with honeypot and timeout
- [x] Add `/contact?intent=resume` prefill
- [x] Add the privacy notice naming Web3Forms and 7-day retention
- [x] Add favicon, focus styles, reduced-motion handling, and link labels
- [x] Verify 360px and 1280px layouts and both themes
- [x] Verify drawer Escape and focus return
- [x] Write README, `.env.example`, and update AGENTS/project docs

## Verification

- [x] `npm run lint`
- [x] `npm run typecheck`
- [x] `npm run test` (50 tests)
- [x] `npm run build` (static export includes all routes)
- [ ] One real submission reaches the owner's inbox (needs the access key)

## Owner-assisted deployment

- [ ] Create the Web3Forms access key for the owner's inbox
- [ ] Set Web3Forms form retention to 7 days
- [ ] Restrict the Web3Forms key to the deployed domains
- [ ] Add `NEXT_PUBLIC_WEB3FORMS_KEY` in Vercel
- [ ] Deploy the repository to Vercel
- [ ] Set `NEXT_PUBLIC_SITE_URL` and redeploy
- [ ] Test the deployed site on a phone
- [ ] Merge `feat/portfolio-v1` into `main`
