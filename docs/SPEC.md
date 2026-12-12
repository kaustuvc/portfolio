# Portfolio Specification

## Product

A personal portfolio for Kaustuv Chatterjee, a final-year B.Tech Computer Science
student at IEM Kolkata targeting software and full-stack roles.

The site is recruiter-first: a minimal landing page carries the decision, a
drawer offers optional detail, and a form is the only contact path. Phone and
email are never published. The résumé exists but is sent manually after a
request.

## Audience

- Primary: recruiters and hiring managers, usually on a phone.
- Secondary: engineers who open the drawer for more detail.

## Success

A visitor can identify the person, role, location, and best work in ten seconds,
then reach GitHub, LinkedIn, a résumé request, or a message without friction.

## Functional requirements

1. Landing page shows name, role, one-line summary, location, availability,
   GitHub/LinkedIn links, contact action, résumé request action, and four project
   cards.
2. A hamburger opens a drawer on all screen sizes with links to Projects,
   Experience, Skills, About, and Contact, plus the theme toggle and résumé
   request.
3. `/projects` shows all finished projects as detailed cards.
4. `/experience` shows the IEMHacks 3.0 work and education.
5. `/skills` shows grouped skills and six certifications.
6. `/about` shows a short bio and links.
7. `/contact` provides the contact form and privacy notice.
8. A 404 page links home.
9. Light/dark themes follow the system preference by default, persist, and can
   be toggled from the header, drawer, and footer.
10. Project cards are data-driven; adding a project requires only a data entry.

## Contact form requirements

- Name required, 1–80 characters.
- Email required, valid, at most 254 characters.
- Message required, 1–150 words, at most 1200 characters.
- Message is read-only until the email is valid; clearing the email relocks it
  without erasing text.
- Live word counter; over-limit disables submission; no silent truncation.
- Submit disabled until valid and while sending.
- Submission is delivered to the owner's email through Web3Forms.
- Hidden honeypot blocks simple bots.
- Success confirmation and reset; generic failure with LinkedIn fallback and
  preserved values.
- Missing access key shows a configuration notice, not a broken submit.
- `/contact?intent=resume` prefills a résumé request and uses a distinct subject.
- Privacy line: nothing is stored on the site; Web3Forms retains submissions for
  up to seven days.

## Content requirements

- Only finished, deployed projects appear: Queue Management System, Persona AI
  Chatbot, Kanban Board, Review Collector.
- No invented metrics or credentials.
- No phone or email in the UI or repository.
- Links use verified `https` URLs.

## Non-functional requirements

- Static export; no server runtime or API routes.
- Responsive at 360px through 1440px with no horizontal scroll.
- WCAG AA: labels, focus visibility, keyboard-operable drawer, 44px tap targets,
  reduced-motion support.
- Fast first paint; no heavy client libraries beyond the interactive shell and
  form.
- Dark and light themes with no flash of the wrong theme.
- No analytics, cookies, or storage beyond the theme preference.

## Acceptance criteria

- `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build` pass.
- Unit tests cover validation, gating, payload shape, success/failure, missing
  key, honeypot, and résumé intent.
- Manual checks pass at 360/768/1280 widths, both themes, keyboard-only.
- One real form submission reaches the owner's inbox after the key is configured.
- The deployed site loads on a phone.

## Out of scope for v1

Blog, CMS, analytics, per-project case-study pages, downloadable résumé, custom
domain, contact phone/email, and unfinished projects.
