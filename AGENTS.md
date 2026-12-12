# AGENTS.md

## Project state

- Early-stage personal portfolio. The repo has **no stack, code, or commits yet**: `package.json`, `README.md`, and all `docs/`/`development/` files are empty; `src/` and `tests/` are empty directories.
- Do not assume a framework or invent build/lint/test commands. When you introduce tooling, add real scripts to `package.json` and verify them before documenting them here.
- Remote is `github.com/kaustuvc/portfolio` (branch `main`).

## Workflow documents

The project tracks work in markdown, not in an issue tracker:

- `docs/SPEC.md` — product/requirements spec
- `docs/ARCHITECTURE.md` — architecture and key decisions
- `development/PLAN.md` — implementation plan
- `development/TASKS.md` — task checklist
- `development/HANDOVER.md` — session handover template; **gitignored and local-only**. Fill in current state and "Next Immediate Action" before ending substantial work.

Keep these files in sync with the code; they are the intended record of decisions.

## Tooling

- `.opencode/` contains vendored OpenCode skills/commands. Frontend design work is covered by the `impeccable` skill (`.opencode/skills/impeccable/`).
- On Windows, invoke it as `.opencode/skills/impeccable/scripts/impeccable.cmd`; the skill's `Setup` section also expects `PRODUCT.md` / `DESIGN.md` to exist once UI work starts.
- `opencode.jsonc` configures the superpowers plugin. It is gitignored, so don't treat it as shared config or commit it.

## Git quirk

`.gitignore` currently ignores `opencode.jsonc` and `HANDOVER.md`. Leave them untracked unless the user asks otherwise.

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