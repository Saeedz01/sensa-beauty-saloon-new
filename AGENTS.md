<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Sensa hard rules (set by Saeed, 15 Dec 2026)

### 1. No file over 300 lines

- No project source file may exceed **300 lines** — components, pages,
  hooks, utilities, CSS, scripts and docs all count.
- When a file approaches the limit, split it into logical components,
  hooks or utilities. Never compress code artificially to fit.
- Scope: `src/`, `scripts/`, `.cursor/` and root config/doc files.
  Excluded as generated/third-party: `package-lock.json`,
  `node_modules/`, `.next/`, `.agents/` (installed skills), `public/`.
- Enforced by ESLint `max-lines` and `scripts/check-rules.mjs`.
  Both run under `npm run lint`; run `npm run check:rules` alone anytime.

### 2. Centralized class-based typography

- Every text size in the frontend comes from the `.type-*` classes in
  `src/styles/typography.css` — the single source of truth. Change a
  token there and the whole site follows.
- Classes: `type-display`, `type-h1` … `type-h6`, `type-lead`,
  `type-body-lg`, `type-body`, `type-body-sm`, `type-label`,
  `type-button`, `type-button-sm`, `type-nav`, `type-caption`,
  `type-overline`, `type-price`, `type-mono`, `type-code`, plus weight
  modifiers `type-medium`, `type-strong`, `type-bold`.
- Never use Tailwind text-size utilities (`text-sm`, `text-lg`,
  `text-3xl`, `text-[...]`), inline `fontSize`, or `font-size` in any
  other CSS file. Headings already scale fluidly, so no responsive
  text-size utilities either. Colour utilities (`text-zinc-600`) and
  alignment (`text-center`) are fine.
- Need a size that does not exist? Add a token + class in
  `typography.css` first, then use it. Enforced by
  `scripts/check-rules.mjs` under `npm run lint`.

### 3. Page structure: marketing folder, one folder per page

- Every page lives inside `src/app/(marketing)/`. No `page.tsx`
  anywhere else. (Root `src/app/layout.tsx` stays — Next.js requires
  it; it is a layout, not a page.)
- Each page gets its own folder named for the page, containing exactly:
  - `page.tsx` — imports the page's sections and composes them only.
    No section markup in `page.tsx`.
  - `components/` — every section of the page is its own file here
    (e.g. `home-hero.tsx`, `home-services.tsx`).
- Home is `src/app/(marketing)/(home)/` — parentheses make it a route
  group, so the home URL stays `/` instead of becoming `/home`.
  Every other page folder name is its URL segment:
  `src/app/(marketing)/services/page.tsx` serves `/services`, with its
  sections in `src/app/(marketing)/services/components/`.
- Shared chrome for all marketing pages (header/footer) belongs in
  `src/app/(marketing)/layout.tsx`.
- Enforced by `scripts/check-rules.mjs` under `npm run lint`: a page
  outside `(marketing)/`, a page folder without section files in
  `components/`, or a `page.tsx` that does not import from
  `./components/` fails the check.

### Skills

- Installed skills live in `.agents/skills/` (frontend-ui-ux,
  ui-ux-pro-max, banner-design, brand, design, design-system, slides,
  ui-styling). Follow `frontend-ui-ux` for frontend work.
