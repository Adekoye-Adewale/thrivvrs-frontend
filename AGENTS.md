# Project Agent Instructions

## Core Engineering Rules
- **NEVER use `useEffect`** (or `React.useEffect`) anywhere in the codebase:
  - Derive state directly during render or reset component state with a `key` prop instead of syncing state in effects.
  - Use `useSyncExternalStore` for subscribing to external stores or browser APIs.
  - Use React 19 ref callbacks with cleanup functions or standard JSX event handlers for DOM lifecycles and listeners.
  - Trigger side effects (mutations, navigation, notifications) directly inside event handlers.
- **Write reusable code only**:
  - Extract shared UI primitives (typography, buttons/CTAs, cards, section wrappers) into `components/common/` using `class-variance-authority` (`cva`) and `cn` from `@/lib/utils`.
  - Keep section components prop-driven and typed so they can be reused across multiple pages without duplicating markup or styles.
  - Avoid one-off hardcoded styling or duplicated logic; use shared CSS theme tokens defined in `app/globals.css`.
- **Use Tailwind CSS v4 canonical classes**:
  - Never use arbitrary bracket values when a canonical Tailwind v4 utility exists (e.g. write `border-15` instead of `border-[15px]`, `max-w-350` instead of `max-w-[1400px]`, `rounded-md` / `rounded-lg` instead of arbitrary pixel radii where equivalent).
- **Stick to the present codebase pattern**:
  - Organize route files under `app/(group)/<slug>/page.tsx` using the existing route groups: `(marketing)`, `(programs)`, `(resources)`, and `(legal)`.
  - Keep `page.tsx` thin: export `metadata` and render the corresponding page composition component from `components/pages/<page>Components/index.tsx`.
  - Store page copy and navigation items in `constant/` (`constant/pageCopies.ts`, `constant/siteMenu.ts`) rather than hardcoding strings in components.
  - Use typography components (`H1`–`H4`, `P`) from `@/components/common/typography` and shared UI components from `@/components/common/` or `@/components/ui/`.
  - Build all forms with `react-hook-form` + `zod` (`@hookform/resolvers/zod`) and place them in `components/forms/` (with shared schemas in `components/forms/schemas.ts` and barrel exports in `components/forms/index.ts`).
  - Default to React Server Components; add `"use client"` only when interactive state, event handlers, or client-side animations (`framer-motion`) are required.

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
