# Avatar Studio

A public **avatar builder** and an **admin dashboard** for managing avatar parts and categories, built with
Next.js (App Router), TypeScript, Tailwind CSS and Contentful.

**Live:** https://avatar-studio-nine-ivory.vercel.app

## Roadmap

See [docs/PHASES.md](docs/PHASES.md) and the repository's
[milestones](https://github.com/HernaniPereira/avatar-studio/milestones).

| Phase | Focus |
|---|---|
| 1 | Get it live: scaffold, CI, Vercel deploy from GitHub Actions |
| 2 | Contentful (GraphQL) data layer, gallery and builder pages |
| 3 | Auth-protected admin with server actions over the Contentful REST API |
| 4 | Core Web Vitals, Lighthouse CI, tests, accessibility, docs |
| 5 | Optional second deploy to Azure App Service |

## How I build this

AI-assisted, with specs, review and verification by me: each issue goes through a plan → implement → test →
verify loop (see [`.claude/`](.claude/)), and lands as one small, reviewed PR.
