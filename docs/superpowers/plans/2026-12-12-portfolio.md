# Portfolio v1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a static, recruiter-first portfolio with a minimal landing page, drawer navigation, data-driven project cards, dark mode, and a gated contact form that emails the owner.

**Architecture:** Next.js App Router with `output: "export"`, pre-rendered pages. Content lives in typed data modules; one `ProjectCard`/`ProjectGrid` pair serves the landing and projects page. The contact form is a client component posting to Web3Forms; validation is pure and unit-tested.

**Tech Stack:** Next.js, TypeScript, Tailwind CSS v4, shadcn/ui, next-themes, lucide-react, Web3Forms, Vitest + React Testing Library, npm, Vercel.

**Spec:** `docs/superpowers/specs/2026-12-12-portfolio-design.md`

## Global constraints

- Static export only; no API routes or server runtime.
- Only finished, deployed projects appear; initial four: Queue Management System, Persona AI Chatbot, Kanban Board, Review Collector.
- No phone or email anywhere in the UI. Contact only through the form. Phone never enters the repo.
- Form limits: name 1–80 chars, email valid and ≤254, message 1–150 words and ≤1200 chars.
- Message textarea is `readOnly` until email is valid; submit gated; text preserved when email is cleared.
- Web3Forms retention set to 7 days; privacy copy says the site stores nothing and links the policy.
- Light/dark defaults to system; toggle in header, drawer, footer; no flash.
- WCAG AA: labels, focus-visible rings, keyboard-operable drawer, 44px targets, reduced-motion respected.
- `npm run lint`, `typecheck`, `test`, `build` must pass before any completion claim.
- Node ≥20.9; npm; TypeScript strict.
- No placeholder copy, lorem ipsum, dead links, or invented metrics.

## Review focus

1. Messages pasted with 150+ words or irregular whitespace — counter accurate, submit blocked, no silent truncation.
2. Email edge cases (plus tags, subdomains, uppercase, spaces, missing TLD) — correct accept/reject; clearing email relocks and preserves text.
3. Network failure, timeout, or missing access key — no false success; values preserved; recoverable.
4. Honeypot and password-manager autofill — trap not filled by humans; bot submissions never hit the network.
5. Static export with `useSearchParams` — build succeeds with Suspense; `/contact?intent=resume` works on a static host.

---

### Task 0: Persist design and spec

**Files:** create `docs/superpowers/specs/2026-12-12-portfolio-design.md`; fill `docs/SPEC.md`, `docs/ARCHITECTURE.md`.

- [ ] Write the approved design verbatim into the spec file.
- [ ] Write SPEC: audience, goals/non-goals, functional requirements, limits, acceptance criteria.
- [ ] Write ARCHITECTURE: routes, data modules, form flow, static export, deployment, decisions.
- [ ] `git add` those paths and commit `docs: portfolio design and architecture`.

### Task 1: Scaffold and quality gates

**Files:** `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `vitest.setup.ts`, `.gitignore`, `src/app/{layout,page,globals.css}`, `src/lib/utils.ts`, shadcn `ui/*`.

**Interfaces:** none.

- [ ] Generate a canonical Next.js scaffold in a temp directory: `npx create-next-app@latest <tmp> --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes`; copy configs, `src`, `public`, `.gitignore` into the repo; delete the temp directory.
- [ ] Set scripts exactly: `dev: next dev`, `build: next build`, `lint: eslint .`, `typecheck: tsc --noEmit`, `test: vitest run`, `test:watch: vitest`, `preview: serve out`. Add `serve` as a dev dependency. Set `"engines": { "node": ">=20.9" }`.
- [ ] `next.config.ts`: `output: "export"`, `images.unoptimized: true`.
- [ ] Initialize shadcn (`npx shadcn@latest init -d -b neutral`) and add `button card input textarea label sheet badge sonner separator`.
- [ ] `vitest.config.ts`: jsdom, `@vitejs/plugin-react`, `@` → `./src`, setup file importing `@testing-library/jest-dom/vitest`.
- [ ] Root layout with Geist Sans/Mono and real name/role copy; `.gitignore` adds `.env*.local`, `out/`, `coverage/`.
- [ ] Run `npm run lint && npm run typecheck && npm run build`; commit `chore: scaffold next.js portfolio`.

### Task 2: Project data and card system (TDD)

**Files:** create `src/data/projects.ts`, `src/data/projects.test.ts`, `src/components/project-card.tsx`, `src/components/project-grid.tsx`, `src/components/project-card.test.tsx`.

**Interfaces:**
```ts
export type Project = { title: string; summary: string; highlights: string[];
  stack: string[]; year: number; repoUrl: string; liveUrl?: string; featured?: boolean };
export function ProjectCard(props: { project: Project; detailed?: boolean }): React.ReactElement;
export function ProjectGrid(props: { projects: Project[]; detailed?: boolean; className?: string }): React.ReactElement;
```

- [ ] Failing test: exactly 4 projects; exact titles; unique titles; every field non-empty; `repoUrl` and any `liveUrl` are `https`; exactly 4 featured.
- [ ] Run test, confirm module-not-found failure.
- [ ] Implement data with the four finished projects and verified URLs.
- [ ] Failing card test: title/summary/stack render; Code link has repo href; Live link absent when `liveUrl` absent; both links use `target="_blank"` and `rel` containing `noopener`; detailed renders highlights and compact does not.
- [ ] Implement `ProjectCard`/`ProjectGrid` (`grid gap-4 sm:grid-cols-2`, equal-height cards, no nested links).
- [ ] Run tests to green; commit `feat: data-driven project cards`.

### Task 3: Shell — header, drawer, theme, footer

**Files:** create `src/components/theme-provider.tsx`, `theme-toggle.tsx`, `site-header.tsx`, `nav-drawer.tsx`, `footer.tsx`; modify `src/app/layout.tsx`.

- [ ] ThemeProvider: `next-themes`, class attribute, `defaultTheme="system"`, `enableSystem`, `disableTransitionOnChange`.
- [ ] ThemeToggle: mounted guard, `aria-label` reflecting the next theme, Sun/Moon lucide icons, ghost icon button.
- [ ] NavDrawer: shadcn Sheet from the right; `SheetTitle`; items Projects, Experience, Skills, About, Contact; `usePathname` active state; closes on link click; theme toggle and Request résumé CTA at the bottom.
- [ ] SiteHeader: sticky, 1px border, name links home, desktop theme toggle, hamburger trigger.
- [ ] Footer: © 2026 Kaustuv Chatterjee, GitHub/LinkedIn, Contact, theme toggle.
- [ ] Layout: skip link to `#main`, header/main/footer, `min-h-screen` flex column, fonts.
- [ ] Run gates; manually verify drawer keyboard/Esc, focus return, theme persistence, no 360px overflow; commit `feat: site shell and navigation`.

### Task 4: Landing page

**Files:** create `src/data/profile.ts`, `src/data/profile.test.ts`; replace `src/app/page.tsx`.

- [ ] Failing test: profile has name, role, summary, location, availability, GitHub/LinkedIn `https` URLs; no `email` or `phone` property.
- [ ] Implement profile data with approved copy.
- [ ] Build hero: name, role, one-liner, location/availability, GitHub/LinkedIn icon links, primary Request résumé, secondary Contact.
- [ ] Add “Selected work” heading and `ProjectGrid` with featured projects; anchor `#work`.
- [ ] Add page metadata; run gates; verify 360/768/1440, both themes; commit `feat: landing page`.

### Task 5: Detail pages and 404

**Files:** create `src/data/experience.ts`, `src/data/skills.ts`, `src/data/content.test.ts`; create pages `projects`, `experience`, `skills`, `about`, `not-found`.

- [ ] Failing tests: experience entries have role, org, period, non-empty bullets; education has institution, degree, period, CGPA; skill groups non-empty; exactly 6 certifications with name and issuer; no empty strings.
- [ ] Implement data.
- [ ] `/projects`: heading, intro, `ProjectGrid detailed` over all projects.
- [ ] `/experience`: IEMHacks 3.0 and education.
- [ ] `/skills`: grouped skills and certifications.
- [ ] `/about`: two paragraphs plus links.
- [ ] `not-found`: 404 and home button.
- [ ] Per-page metadata; run gates; verify drawer navigation and active state; commit `feat: detail pages`.

### Task 6: Validation library (TDD)

**Files:** create `src/lib/validation.ts`, `src/lib/validation.test.ts`.

**Interfaces:**
```ts
export const NAME_MAX = 80; export const EMAIL_MAX = 254;
export const MESSAGE_WORD_LIMIT = 150; export const MESSAGE_CHAR_LIMIT = 1200;
export type ContactIntent = "general" | "resume";
export type ContactValues = { name: string; email: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;
export function isValidEmail(value: string): boolean;
export function countWords(value: string): number;
export function validateContact(values: ContactValues): ContactErrors;
export function buildPayload(values: ContactValues, accessKey: string, intent: ContactIntent): {
  access_key: string; subject: string; from_name: string;
  name: string; email: string; message: string;
};
```

- [ ] Failing tests: valid emails (plus tag, subdomain, uppercase) pass; missing `@`, TLD, spaces, empty, 255 chars fail; word count handles empty/whitespace/newlines and 150 vs 151; validation catches empty/long name, bad email, empty message, over-limit words/chars; valid values return `{}`; payload trims values, strips CR/LF from the name for the subject, and uses `Résumé request — {name}` for resume vs `Portfolio — message from {name}` otherwise.
- [ ] Implement minimally; run to green; commit `feat: contact validation`.

### Task 7: Contact form and page (TDD)

**Files:** create `src/components/contact-form.tsx`, `src/components/contact-page-content.tsx`, `src/app/contact/page.tsx`, `src/components/contact-form.test.tsx`.

**Interfaces:**
```ts
export function ContactForm(props: { intent?: ContactIntent; accessKey?: string }): React.ReactElement;
export function ContactPageContent(): React.ReactElement; // useSearchParams → intent
```

- [ ] Failing tests: valid-key form renders; textarea is `readOnly` until valid email; clearing email relocks and keeps text; 151 words shows over-limit and disables submit; 150 works; submit calls `https://api.web3forms.com/submit` with the exact payload and shows success + resets; fetch rejection shows error and preserves values; hidden honeypot filled means no fetch; missing key renders the configuration notice; resume intent prefills and produces the resume subject.
- [ ] Implement the form: controlled fields, word counter, honeypot, 15s `AbortController`, generic errors, no logging of values.
- [ ] Contact page: intro, form inside `Suspense`, privacy line naming Web3Forms and 7-day retention, LinkedIn fallback.
- [ ] Run tests; `npm run build` confirms Suspense/static export; manually test with a real key if available; commit `feat: gated contact form`.

### Task 8: Polish and accessibility

**Files:** `src/app/globals.css`, `src/app/icon.svg`, components/pages as needed.

- [ ] Add favicon monogram, focus-visible rings, reduced-motion media query, external-link `aria-label`s, heading hierarchy, contrast check.
- [ ] Manual checklist: 360/768/1280 widths, both themes, keyboard-only drawer and form, no horizontal scroll, 44px targets.
- [ ] Run gates; commit `a11y: polish and accessibility pass`.

### Task 9: Docs, README, deployment handoff

**Files:** `README.md`, `.env.example`, `.gitignore`, `AGENTS.md`, `development/TASKS.md`, `development/HANDOVER.md`, `development/PLAN.md`.

- [ ] README: overview, stack, setup, env, scripts, structure, deploy.
- [ ] `.env.example` with `NEXT_PUBLIC_WEB3FORMS_KEY=` and `NEXT_PUBLIC_SITE_URL=`; confirm `.env.local` ignored.
- [ ] Update AGENTS.md project state with verified commands and stack.
- [ ] Fill TASKS (checked) and HANDOVER.
- [ ] Run `lint`, `typecheck`, `test`, `build`; `npm run preview`; verify local.
- [ ] Owner-assisted deploy: Vercel project, env value, 7-day retention, one real submission, then set `NEXT_PUBLIC_SITE_URL` and redeploy.
- [ ] Commit `docs: setup, deploy, and handover`.

## Self-review

- Spec coverage: all pages, form rules, theme, drawer, project data, docs, deployment covered.
- Interfaces consistent: `Project`, `ContactValues`, `ContactIntent`, payload names match across tasks.
- Review-focus items mapped to Tasks 6–7 and the Task 7 build step.
- Plan stays a plan: test names/assertions and signatures, not full implementations.
