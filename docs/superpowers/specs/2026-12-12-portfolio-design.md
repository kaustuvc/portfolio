# Portfolio Design — Kaustuv Chatterjee

- **Status:** Approved
- **Date:** 2026-12-12
- **Owner:** Kaustuv Chatterjee

## Intent

A fast, minimal portfolio for recruiters evaluating Kaustuv for software and
full-stack roles. The landing page is the decision surface; deeper sections are
optional. Contact happens only through a form. The résumé is not downloadable;
it is sent manually after a request. Phone and email are never published.

## Goals

- A recruiter understands who, what, and where in under ten seconds on a phone.
- Projects are visible within one scroll; contact is reachable in two taps.
- Solid at 360px and 1440px, with no horizontal scroll and tap targets of at
  least 44px.
- Static, fast, accessible (WCAG AA), with light and dark themes.
- Maintainable: content lives in typed data modules; no CMS.

## Non-goals

- No blog, CMS, analytics, heavy animation, or custom domain in v1.
- No public phone or email; no downloadable résumé.
- No unfinished projects or "coming soon" entries.
- No per-project detail pages in v1.

## Anti-goals

- A long landing page or animation that gates content.
- Stock photos or heavy client JavaScript.
- Storing form data on the site.
- Exposing personal contact details.

## Audience and success

- Primary: recruiters and hiring managers, often on a phone, giving the page
  seconds.
- Success: they open GitHub or LinkedIn, request the résumé, or send a message.
- Secondary: engineers who open the drawer for more detail.

## Information architecture

| Route | Purpose |
| --- | --- |
| `/` | Header, hero, selected project cards, footer |
| `/projects` | All finished projects, detailed cards |
| `/experience` | Hackathon work and education |
| `/skills` | Grouped skills and certifications |
| `/about` | Two short paragraphs |
| `/contact` | Gated contact form |
| `404` | Not found, link home |

A hamburger opens a right-side drawer on all screen sizes. It links to every
route above and contains the theme toggle and a "Request résumé" action.

## Content

### Profile

- Name: Kaustuv Chatterjee
- Role: Software Developer
- Location: Kolkata, India
- Availability: Open to software roles
- Summary: "Final-year B.Tech CSE student at IEM Kolkata. I build responsive
  full-stack web applications with React, Node, and Java."
- Links: GitHub (`https://github.com/kaustuvc`), LinkedIn
  (`https://www.linkedin.com/in/kaustuvchatterjee`)

### Featured projects (finished and deployed only)

1. **Queue Management System** — React, Vite, CSS. A queue manager with a full
   CRUD flow: issue tickets, move them through waiting, serving, and completed,
   then clear the queue. Live at
   `https://queue-management-system-alpha.vercel.app`. Repo:
   `https://github.com/kaustuvc/queue-management-system`.
2. **Persona AI Chatbot** — Python, Streamlit, GROQ. A persona-driven chatbot
   steered by a system prompt, handling multi-turn conversation. Live at
   `https://persona-ai-chatbot-kaustuvc.streamlit.app/`. Repo:
   `https://github.com/kaustuvc/persona-ai-chatbot`.
3. **Kanban Board** — HTML, CSS, JavaScript. A Trello-style board with
   drag-and-drop tasks, dynamic boards, dark/light themes, and localStorage
   persistence. Live at `https://kaustuvc.github.io/Kanban-Board/`. Repo:
   `https://github.com/kaustuvc/Kanban-Board`.
4. **Review Collector** — HTML, CSS, JavaScript. A client-side review collector
   that captures a name, star rating, and review, then renders it instantly.
   Live at `https://kaustuvc.github.io/review-collector/`. Repo:
   `https://github.com/kaustuvc/review-collector`.

### Experience

- IEMHacks 3.0 — Hackathon Participant, March 2025, remote, four-person team.
  Built a vanilla JavaScript emergency medical response dashboard with real-time
  UI states and hospital-list flows. The résumé's "20%" claim is omitted.

### Education

- B.Tech in Computer Science and Engineering, Institute of Engineering and
  Management, Kolkata, August 2023 – May 2027, CGPA 8.58.
- Coursework: OOP, Data Structures and Algorithms, DBMS, Operating Systems.
- School results are omitted.

### Skills

- Languages: Java, JavaScript, TypeScript, Python, SQL
- Frontend: React, HTML, CSS, Tailwind CSS
- Backend: Node.js, Express.js
- Tools: Git, VS Code, Vite, Streamlit

### Certifications

1. Classical Cryptosystems and Core Concepts — University of Colorado
2. Cyber Security Fundamentals — University of London
3. Information Theory — The Chinese University of Hong Kong
4. Advanced System Security Topics — University of Colorado
5. Enhancing Soft Skills and Personality — IIT Kanpur
6. Python for Data Science — IIT Madras

## Project presentation

`src/data/projects.ts` exports a typed `Project[]`. `ProjectCard` renders one
project in `compact` (landing) or `detailed` (projects page) mode. `ProjectGrid`
owns the responsive two-column/one-column layout.

Adding a project later means appending one object to the array. No component or
page changes are needed. A data test validates required fields and URLs so a bad
entry fails the build instead of shipping a dead link.

## Visual design

- Neutral zinc palette with one restrained blue accent; hairline borders; no
  card shadows.
- Geist Sans for text, Geist Mono for stack chips.
- Maximum content width around 1040px. Hero name 64px desktop, 40px mobile.
- Sticky slim header with a hairline border. Drawer slides from the right.
- Project cards: two columns at 768px and above, one below. Cards are not
  clickable; Code and Live are explicit links.
- Transitions are limited to 150ms color, opacity, and border changes and honour
  `prefers-reduced-motion`.
- Light/dark defaults to the system preference, persists, and is available in the
  header, drawer, and footer.
- Footer: © 2026 Kaustuv Chatterjee, GitHub/LinkedIn/Contact links, theme toggle.
- No photo in v1.

## Contact form

- Name: required, 1–80 characters.
- Email: required, valid, at most 254 characters.
- Message: required, 1–150 words, at most 1200 characters.
- The message textarea is `readOnly` until the email is valid. Clearing the email
  relocks it without losing typed text. `readOnly` keeps the field focusable and
  readable, unlike `disabled`.
- A live word counter appears under the message. Going over 150 words shows an
  error and disables submit. Pasted text is never silently truncated.
- Submit is disabled until the form is valid and remains disabled while sending.
- Submission posts JSON to `https://api.web3forms.com/submit` with the access key
  from `NEXT_PUBLIC_WEB3FORMS_KEY`, a subject, and the trimmed name, email, and
  message.
- A hidden honeypot field blocks simple bots.
- Success shows an inline confirmation and resets the form. Failure shows a
  generic retry message with a LinkedIn fallback and preserves the values.
- If the access key is missing, the form shows a clear configuration notice and
  does not attempt submission.
- `/contact?intent=resume` prefills a résumé request. Résumé submissions use the
  subject `Résumé request — {name}`; all others use
  `Portfolio — message from {name}`.
- Privacy copy: "Nothing is stored on this site. Messages are delivered through
  Web3Forms, which keeps submissions for up to 7 days — see their privacy
  policy." The form's retention is set to 7 days in Web3Forms.

## Technical architecture

- Next.js App Router, TypeScript strict mode, `output: "export"` static build.
- Tailwind CSS v4, shadcn/ui, next-themes, lucide-react.
- Web3Forms handles email delivery; there is no backend or API route.
- Vitest and React Testing Library cover validation, form behaviour, and project
  data integrity.
- Deploy to Vercel at a free `*.vercel.app` URL. A custom domain can be added
  later.
- Content lives in `src/data/`; validation in `src/lib/validation.ts`.
- No analytics, cookies, or storage beyond the theme preference in localStorage.

## Security and privacy

- No phone or email in the repository or UI.
- `.env*.local` is gitignored. The Web3Forms access key is public by design and
  safe to ship, but it is still configured through the environment.
- Form values are never logged.
- The site stores nothing; Web3Forms retains submissions for a maximum of seven
  days and processes them under its own privacy policy.
- External links use `rel="noopener noreferrer"`.

## Verification

- `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build` pass.
- Unit tests cover email validity, word counting, gating, payload shape,
  success/failure, missing key, honeypot, and résumé intent.
- Manual checks at 360/768/1280 widths in both themes, keyboard-only navigation,
  drawer focus handling, and one real form submission after the key is set.
- Deployed URL tested on a phone.

## Decisions

- Chosen: Next.js static export with Web3Forms. Rejected: Next.js serverless
  route with Resend (more infrastructure) and a Vite SPA (weaker previews and
  routing).
- The site copies no submission data; Web3Forms retention is acknowledged in the
  privacy line.
- Only finished, deployed projects are shown.
