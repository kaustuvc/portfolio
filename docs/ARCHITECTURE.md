# Architecture

## Stack

- Next.js App Router with TypeScript strict mode, built with `output: "export"`.
- Tailwind CSS v4 with shadcn/ui components and CSS variables for theming.
- `next-themes` for light/dark, class strategy, system default.
- `lucide-react` for icons.
- Web3Forms for contact-form delivery; no backend or API route.
- Vitest and React Testing Library for tests.
- npm for dependencies; Node 20.9 or newer.

## Rendering model

Every page is statically pre-rendered at build time. Only the header/drawer,
theme toggle, and contact form are client components. The landing and detail
pages are server components that read typed data modules.

Because the site is exported, there are no dynamic server features, image
optimization, or request-time data. The contact form posts directly from the
browser to Web3Forms.

## Routes

| Route | Source |
| --- | --- |
| `/` | `src/app/page.tsx` |
| `/projects` | `src/app/projects/page.tsx` |
| `/experience` | `src/app/experience/page.tsx` |
| `/skills` | `src/app/skills/page.tsx` |
| `/about` | `src/app/about/page.tsx` |
| `/contact` | `src/app/contact/page.tsx` |
| 404 | `src/app/not-found.tsx` |

The drawer is the only navigation between routes; the header exposes the
hamburger and the theme toggle.

## Directory layout

```
src/
  app/                 routes, layout, global CSS, icon
  components/          header, drawer, theme, footer, project, contact
  components/ui/       shadcn primitives
  data/                profile, projects, experience, skills
  lib/
    validation.ts      pure contact-form rules
    utils.ts           shadcn class helper
```

## Data model

```ts
type Project = {
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  year: number;
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
};
```

`projects.ts` contains only finished, deployed work. `ProjectGrid` renders
`projects.filter((p) => p.featured)` on the landing page and all projects on
`/projects`, where cards use `detailed` mode.

Profile, experience, skills, and certifications are typed constants. There is no
CMS and no runtime content fetching.

## Contact form flow

1. The form starts with optional résumé-intent prefill from
   `/contact?intent=resume`.
2. Name and email are controlled inputs. The message textarea is `readOnly` until
   `isValidEmail(email)` is true.
3. `validateContact` returns field errors. Submit is disabled while errors exist,
   while the honeypot is filled, or while a request is in flight.
4. Valid values are trimmed and passed to `buildPayload`, which produces the
   Web3Forms JSON body and the subject (`Résumé request — {name}` or
   `Portfolio — message from {name}`).
5. The browser posts to `https://api.web3forms.com/submit` with an
   `AbortController` timeout.
6. `{ success: true }` clears the form and shows confirmation. Any other result
   shows a generic retry message with the LinkedIn fallback.
7. A missing `NEXT_PUBLIC_WEB3FORMS_KEY` renders a configuration notice instead
   of the form.

The access key is public by design (Web3Forms restricts it by domain and ties it
to the owner's email). It is still configured through the environment rather
than hardcoded. Form values are never logged or stored by the site.

## Validation rules

- Email: non-empty, at most 254 characters, matches a pragmatic
  `local@domain.tld` pattern, no whitespace.
- Name: trimmed, 1–80 characters; newlines removed before use in the subject.
- Message: trimmed, 1–150 words via `/\s+/`, at most 1200 characters.
- Word counter counts whitespace-separated tokens.

## Theming and layout

- CSS variables define neutral surfaces and one blue accent for both themes.
- Geist Sans and Geist Mono are loaded through `next/font`, mapped to Tailwind
  font tokens.
- The root layout provides a skip link, sticky header, main landmark, and footer.
- The drawer uses the shadcn Sheet (Radix Dialog), which handles focus trapping,
  Escape, and focus return.
- Motion is limited to 150ms transitions and disabled under reduced motion.

## Deployment

- Vercel project built from this repository on the `feat/portfolio-v1` branch or
  `main` after merge.
- Build command `npm run build`; Next exports static files to `out/`.
- Environment: `NEXT_PUBLIC_WEB3FORMS_KEY` (required for the form) and
  `NEXT_PUBLIC_SITE_URL` (canonical URL, set after the first deploy).
- Web3Forms form retention is set to 7 days in the Web3Forms dashboard.
- No custom domain in v1.

## Testing

- `src/data/*.test.ts` validates required fields, unique titles, and `https`
  URLs.
- `src/lib/validation.test.ts` covers email edge cases, word counting, field
  validation, and payload construction.
- `src/components/*.test.tsx` covers card rendering and the full contact-form
  state machine with mocked `fetch`.
- Manual verification covers responsive widths, both themes, keyboard-only use,
  the static-export build, and one real submission.

## Decisions

- **Static Next.js over a Vite SPA:** pre-rendered HTML, shareable routes, and
  better previews with the same free hosting.
- **Web3Forms over a serverless mail route:** no server, no secrets, no rate-limit
  infrastructure. The trade-off is a third-party form dependency and its
  retention policy, which the privacy copy states.
- **Only finished projects:** protects credibility; the data-driven card system
  makes later additions cheap.
- **Read-only gate instead of disabled:** keeps the field focusable and readable
  for assistive technology while still preventing editing until the email is
  valid.
