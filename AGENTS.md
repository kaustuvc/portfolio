# AGENTS.md

## Project state

- Recruiter-first portfolio built with Next.js 16 (App Router), TypeScript
  strict mode, and static export (`output: "export"`). Tailwind CSS v4 and
  shadcn/ui (`radix-nova` preset), `next-themes`, `lucide-react`, and Web3Forms
  for the contact form. Tests use Vitest and React Testing Library.
- App code lives in `src/`; tests are colocated as `*.test.ts(x)`. There is no
  separate `tests/` directory.
- Verified commands: `npm run dev`, `npm run build`, `npm run lint`,
  `npm run typecheck`, `npm run test`, `npm run test:watch`, `npm run preview`.
  Run the first four before claiming work is complete.
- Contact delivery needs `NEXT_PUBLIC_WEB3FORMS_KEY` (see `.env.example`);
  without it `/contact` renders a configuration notice. Never commit
  `.env.local`.
- Remote is `github.com/kaustuvc/portfolio` (branch `main`); v1 development
  happens on `feat/portfolio-v1`.

## Workflow documents

The project tracks work in markdown, not in an issue tracker:

- `docs/SPEC.md` — product/requirements spec
- `docs/ARCHITECTURE.md` — architecture and key decisions
- `docs/superpowers/specs/2026-12-12-portfolio-design.md` — approved design
- `docs/superpowers/plans/2026-12-12-portfolio.md` — detailed implementation plan
- `development/PLAN.md` — implementation plan summary and status
- `development/TASKS.md` — task checklist
- `development/HANDOVER.md` — session handover template; **gitignored and local-only**. Fill in current state and "Next Immediate Action" before ending substantial work.

Keep these files in sync with the code; they are the intended record of decisions.

## Tooling

- `.opencode/` contains vendored OpenCode skills/commands. Frontend design work is covered by the `impeccable` skill (`.opencode/skills/impeccable/`).
- On Windows, invoke it as `.opencode/skills/impeccable/scripts/impeccable.cmd`. The v1 UI was built from the approved design spec instead of `PRODUCT.md` / `DESIGN.md`; keep `docs/superpowers/specs/` as the design source of truth unless those files are introduced.
- `opencode.jsonc` configures the superpowers plugin. It is gitignored, so don't treat it as shared config or commit it.

## Git quirk

`.gitignore` ignores `opencode.jsonc`, `HANDOVER.md`, and `.superpowers/` (the
local execution ledger). Leave them untracked unless the user asks otherwise.

## Environment

Windows (`win32`) with bash available. Use paths relative to the repo root in commands and scripts.

# Engineering Rules

## General
- Follow the existing project architecture.
- Prefer simple, maintainable solutions.
- Avoid unnecessary dependencies.
- Never introduce placeholder implementations.
- Never silently ignore errors.

## Code Quality
- Use strict typing where supported.
- Separate business logic from infrastructure.
- Validate external inputs.
- Handle expected failure scenarios.
- Avoid duplicated business logic.
- Keep functions focused.

## Security
- Never hardcode secrets.
- Never expose sensitive information in errors.
- Validate and sanitize external inputs.
- Follow secure authentication practices.
- Use parameterized database queries.

## Testing
- Add tests for new business logic.
- Test important failure scenarios.
- Do not modify tests simply to make them pass.
- Run relevant tests after implementation.
- Report tests that could not be executed.

## Implementation
- Inspect existing code before modifying it.
- Avoid unrelated refactoring.
- Preserve existing functionality.
- Do not claim completion without verification.
- Explain important implementation decisions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
