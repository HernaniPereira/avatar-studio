# Avatar Studio: delivery phases

A public **avatar builder** plus an **admin dashboard** that adds and deletes images and categories, built with
Next.js (App Router), TypeScript, Tailwind and Contentful.

Each phase is a GitHub **milestone**; each checklist item is an **issue** in that milestone, delivered as **one
small PR** (Conventional Commits) through the agent workflow in `.claude/skills/build-phase/SKILL.md`.

Assets: free CC0 art (for example Open Peeps) or hand-drawn SVG parts only. No third-party brand assets, names or
code.

| Phase | Milestone | Goal | Estimate |
|---|---|---|---|
| 1 | Phase 1 · Get it live | Scaffold, CI, deploy pipeline, live URL | ~3h |
| 2 | Phase 2 · Content & public pages | Contentful + GraphQL data layer, gallery, builder | ~4h |
| 3 | Phase 3 · Admin CRUD | Auth-protected admin, server actions over REST, webhook revalidation | ~4h |
| 4 | Phase 4 · Quality | Core Web Vitals, Lighthouse CI, tests, a11y, docs | ~4h |
| 5 | Phase 5 · Azure deploy (optional) | Second deploy to Azure App Service | ~2-3h |

---

## Phase 1 · Get it live

**Exit criteria:** a placeholder landing page is live on Vercel, deployed by GitHub Actions, and `main` only
accepts PRs that pass CI.

- [ ] (#1) **Scaffold** with `create-next-app`: TypeScript (strict), Tailwind, ESLint, App Router, `src/` folder.
- [ ] (#2) **Protect `main`**: PR-only, required CI checks, Conventional Commits (commitlint).
- [ ] (#3) **CI** `.github/workflows/ci.yml` on every PR: `npm ci`, lint, `tsc --noEmit`, tests, `next build`.
- [ ] (#4) **Deploy** `.github/workflows/deploy.yml` to Vercel with the Vercel CLI (`vercel pull` / `build --prebuilt`
      / `deploy`) and a `VERCEL_TOKEN` secret; turn on **Dependabot**.
- [ ] (#5) **Placeholder landing page** deployed; live URL in the README.

## Phase 2 · Content & public pages

**Exit criteria:** `/gallery` and `/builder` render real Contentful content on the live site; the builder can
export a PNG.

- [ ] (#6) **Contentful setup**: content types `Category` (name, slug, order) and `AvatarPart` (name, image, category);
      seed ~5 categories with a few parts each.
- [ ] (#7) **Data layer** `src/lib/cms.ts`: read through Contentful's **GraphQL** API, validate every response with
      **Zod**, tokens server-only (`server-only` package).
- [ ] (#8) **`/gallery`**: server component, statically built and revalidated on demand; `next/image` with proper
      `sizes`.
- [ ] (#9) **`/builder`**: a server component fetches parts; a minimal `"use client"` component handles selection, the
      layered preview and **Download PNG**.
- [ ] (#10) **Polish**: `loading.tsx` (streaming), `error.tsx`, `not-found.tsx`, metadata API (SEO + OG images),
      `next/font`.

## Phase 3 · Admin CRUD

**Exit criteria:** the owner can log in, create/delete categories and upload/delete parts, and the public gallery
updates within seconds through the webhook.

- [ ] (#11) **`/admin`**: server-rendered table of categories and parts; **Auth.js** (GitHub login, owner only) plus
      middleware blocking everyone else.
- [ ] (#12) **Server actions** for create/delete category and upload/delete image through the Contentful Management
      **REST** API; `useActionState` / `useFormStatus` pending states, `useOptimistic` deletes, Zod form validation,
      friendly errors.
- [ ] (#13) **On-demand revalidation**: `/api/revalidate` route handler for the Contentful webhook (shared secret),
      revalidating only the affected pages.
- [ ] (#14) **Demo GIF** of the admin in the README (visitors can't log in).

## Phase 4 · Quality

**Exit criteria:** Lighthouse CI gates PRs (performance >= 90, CLS < 0.1, LCP < 2.5s), unit + E2E + axe tests run
in CI, and the README documents architecture, decisions and measured before/after numbers.

- [ ] (#15) **Core Web Vitals**: LCP (preload main image, `next/image priority`), CLS (fixed preview size, `next/font`),
      INP (`dynamic()` for heavy builder parts, small main-thread work).
- [ ] (#16) **Lighthouse CI** in GitHub Actions with budgets; **Vercel Speed Insights**; before/after numbers in README.
- [ ] (#17) **Unit tests**: Vitest + React Testing Library for builder logic and components.
- [ ] (#18) **E2E**: one Playwright test (open builder, pick parts, download) with an **axe** accessibility check.
- [ ] (#19) **Responsive & a11y**: 360 / 768 / 1280px, keyboard-only builder, aria labels, visible focus.
- [ ] (#20) **Docs**: README (live URL, GIF, Mermaid architecture diagram, how to run, Lighthouse badge, "How I built
      this") and `docs/adr/` with 3-4 ADRs (App Router, Contentful, GraphQL read / REST write, server actions vs
      API routes).

## Phase 5 · Azure deploy (optional, only after Phase 4)

- [ ] (#21) `output: 'standalone'` and deploy to **Azure App Service** (free Linux tier) from a GitHub Actions workflow.
