# Kaustuv Chatterjee — Portfolio

A static, recruiter-first portfolio. The landing page carries the essentials; a
drawer leads to deeper sections; contact goes through a form that gates the
message box until the email is valid and delivers mail through Web3Forms.

## Stack

- Next.js 16 (App Router) with TypeScript and `output: "export"`
- Tailwind CSS v4 and shadcn/ui (`radix-nova` preset)
- `next-themes` for light/dark, `lucide-react` for icons
- Web3Forms for contact delivery; no backend or database
- Vitest and React Testing Library

## Requirements

- Node.js 20.9 or newer (developed on Node 24)
- npm

## Local setup

```bash
npm install
cp .env.example .env.local   # PowerShell: Copy-Item .env.example .env.local
```

Put a Web3Forms access key in `.env.local`. Without it, `/contact` shows a
configuration notice instead of the form.

```bash
npm run dev
```

Open <http://localhost:3000>.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | For the contact form | Public Web3Forms access key tied to the owner's inbox. Restrict it by domain in the Web3Forms dashboard. |
| `NEXT_PUBLIC_SITE_URL` | After the first deploy | Canonical URL for metadata, e.g. `https://your-project.vercel.app`. |

`.env.local` is gitignored. The Web3Forms key is public by design, but it is
still supplied through the environment rather than hardcoded.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build and export the static site to `out/` |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Run the Vitest suite once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run preview` | Serve the exported `out/` directory |

Run `lint`, `typecheck`, `test`, and `build` before shipping.

## Structure

```
src/
  app/                 routes, layout, metadata, global CSS, icon
  components/          header, drawer, footer, project cards, contact form
  components/ui/       shadcn primitives
  data/                profile, projects, experience, skills
  lib/validation.ts    contact-form rules and payload building
```

### Content

- Profile copy: `src/data/profile.ts`
- Projects: `src/data/projects.ts`
- Experience and education: `src/data/experience.ts`
- Skills and certifications: `src/data/skills.ts`

To add a project, append one object to `projects` and run the tests. A data test
checks required fields, unique titles, and `https` URLs; the landing page shows
projects with `featured: true`, and `/projects` shows all of them.

Only finished, deployed projects belong in the list. Do not add unfinished work
or invented metrics.

## Contact form

- Name is required (1–80 characters).
- Email is required, valid, and at most 254 characters.
- The message box stays `readOnly` until the email is valid. Clearing the email
  relocks it without deleting typed text.
- Messages must be 1–150 words and at most 1200 characters. A live counter
  appears under the field; over-limit text is never truncated.
- A hidden honeypot drops simple bots without a network request.
- Submissions post to `https://api.web3forms.com/submit` with a 15-second
  timeout. Success resets the form; failure preserves values and links to
  LinkedIn as a fallback.
- `/contact?intent=resume` prefills a résumé request and uses the subject
  `Résumé request — {name}`.

The site stores nothing. Web3Forms retains submissions for up to seven days
when the form is configured that way; the privacy line links its policy.

## Testing

`src/**/*.test.ts(x)` covers:

- Project and content data integrity and `https` links
- Email validation, word counting, field validation, and payload shape
- Project card rendering and links
- Contact-form gating, limits, success/failure, honeypot, missing key, and
  résumé intent

Manual checks: 360/768/1280 widths, both themes, keyboard-only drawer and form,
one real submission after the key is configured.

## Deploy

The site is a static export and can be hosted anywhere. Vercel is the intended
host for v1.

1. Push the repository to GitHub and import it in Vercel.
2. Add `NEXT_PUBLIC_WEB3FORMS_KEY` under Project Settings → Environment
   Variables for Production (and Preview if you want working previews).
3. Keep the default build command, `npm run build`. Next writes static files to
   `out/`; Vercel detects the export automatically. On another host, upload
   `out/`.
4. In Web3Forms, open the form's settings and set retention to **7 days**
   (Settings → Advanced Options), and restrict the key to your domains.
5. Deploy. Set `NEXT_PUBLIC_SITE_URL` to the resulting
   `https://<project>.vercel.app` URL and redeploy.
6. Submit one real message from the deployed site and confirm it reaches the
   owner's inbox.

No custom domain is required for v1.

## Documentation

- `docs/SPEC.md` — product requirements
- `docs/ARCHITECTURE.md` — architecture and decisions
- `docs/superpowers/specs/2026-12-12-portfolio-design.md` — approved design
- `docs/superpowers/plans/2026-12-12-portfolio.md` — implementation plan
- `development/` — plan, tasks, and local handover notes
