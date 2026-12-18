# Avatar Studio

Next.js (App Router) avatar builder + admin dashboard. TypeScript strict, Tailwind, Contentful (GraphQL for reads,
Management REST API for writes), Auth.js, Vitest + RTL, Playwright + axe, Lighthouse CI, GitHub Actions → Vercel.

- Phases and scope: `docs/PHASES.md`. Each phase = GitHub milestone, each task = issue, each issue = one PR.
- Workflow: `.claude/skills/build-phase/SKILL.md` (planner → implementer → tester → verifier → pr-publisher).
- GitHub: `HernaniPereira/avatar-studio`. Use `gh`.

## Commands (once scaffolded)

- `npm run dev` · `npm run lint` · `npm run typecheck` (`next typegen` + `tsc --noEmit`) · `npm test` (Vitest) · `npx playwright test` · `npm run build`

## Conventions

- **Current Next.js only.** Caching and rendering changed a lot between versions (`"use cache"` / Cache Components
  in recent ones). Before writing caching, revalidation, server actions or middleware code, read the docs that ship
  with the installed version (`node_modules/next/dist/docs/` if present) or nextjs.org/docs for that version. Never
  rely on memory or old blog posts.
- **Server components by default.** Add `"use client"` only to the smallest leaf that needs state, effects or
  browser APIs. Never pass secrets or non-serialisable values across the boundary.
- **Secrets server-only.** Anything touching Contentful tokens or Auth.js imports `server-only`. Never use
  `NEXT_PUBLIC_` for tokens. `.env*` files are never committed; keep `.env.example` up to date.
- **Validate at the boundaries with Zod**: CMS responses, form data in server actions, webhook payloads.
- **Tailwind, mobile-first.** Check 360 / 768 / 1280px. Keyboard reachable, visible focus, aria labels.
- `next/image` with `sizes` (and `priority` for the LCP image); `next/font`; fixed dimensions for the avatar
  preview (CLS).
- Comments explain *why*, not *what*. No dead code, no speculative abstractions.
- Assets: CC0 or self-drawn SVG only.

## Git

- Never push to `main`. Branch per issue: `feat/<issue>-<slug>`, `fix/<issue>-<slug>`, `ci/…`, `docs/…`,
  `test/…`, `chore/…`.
- Conventional Commits referencing the issue: `feat(builder): layered preview with PNG export (#9)`.
- PR body closes the issue (`Closes #N`) and targets the issue's milestone.

## The rule

The owner must be able to explain every line in an interview. Agents explain the non-obvious Next.js concepts they
used (server/client boundary, caching, server actions, revalidation) in their report, briefly, so the owner can
rebuild it without help.
