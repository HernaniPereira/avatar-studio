---
name: build-phase
description: >-
  End-to-end delivery of an Avatar Studio phase (GitHub milestone) or a single issue: Opus planner designs
  it, Sonnet implementer writes it, Sonnet tester writes/runs tests and checks the browser, Opus verifier
  reviews (looping back until PASS), then, only when asked, pr-publisher opens the PR. Use it whenever the
  owner says "start phase N", "build issue #N", "implement the gallery", "next task", or names a milestone or
  issue in this repo.
---

# Build a phase or issue (plan → write → test → verify → PR)

Work the steps in order, **one issue at a time, one PR per issue**. Repo: `HernaniPereira/avatar-studio`.
Read `CLAUDE.md` and `docs/PHASES.md` first.

## Model split (mandatory)

| Step | Agent (`.claude/agents/`) | Model | Edits |
|---|---|---|---|
| Plan | `phase-planner` | opus | none |
| Write | `implementer` | sonnet | `src/`, config |
| Test | `tester` | sonnet | test files only |
| Verify | `verifier` | opus | none |
| PR | `pr-publisher` | sonnet | git/gh (only in publish mode) |

The main agent orchestrates and does not write feature code itself, except tiny fixes after review. Brief
each subagent fully (issue text, spec, files, constraints: do not commit, leave unrelated changes alone).
Give the verifier the diff and the reports, not your conclusion.

## Step 0 - Pick the work

- Phase: `gh issue list --repo HernaniPereira/avatar-studio --milestone "<Phase N · …>" --state open`.
- Issue: `gh issue view <n> --repo HernaniPereira/avatar-studio`.
- Phases run in order (1 → 4, 5 optional). Don't start a phase before the previous one's exit criteria hold.
- Create the branch from up-to-date `main`: `git switch main && git pull && git switch -c <type>/<n>-<slug>`.

## Step 1 - Plan (phase-planner, Opus)

Spawn `phase-planner` with the issue (or milestone) and ask for options, one Recommended, a file-by-file spec,
a test plan, concepts to explain, and owner actions. For a whole milestone ask for the execution order too.

## Step 2 - Options and owner actions

Show the owner the options briefly with the Recommended one and why the others lose, then proceed with the
Recommended one unless it is blocked. Ask (do not guess) about anything only the owner can provide: accounts
and secrets (Vercel token, Contentful space/tokens, GitHub OAuth app), visual/copy choices. If you proceed on
an assumption, name it in the final report.

## Step 3 - Write (implementer, Sonnet)

Spawn `implementer` with the spec verbatim. It runs lint, typecheck, tests and build, and reports.

## Step 4 - Test (tester, Sonnet)

Spawn `tester` with the issue, the spec's test plan and the implementer's report. It adds/updates tests,
runs unit + E2E (+ axe) as relevant, checks 360/768/1280px and keyboard, and reports. Bugs it finds go back to
`implementer` (Step 3) before verification.

## Step 5 - Verify (verifier, Opus); loop until PASS

Spawn `verifier` with the issue, the spec, `git diff main...` scope, and both reports. If NOT SATISFIED, send
the defects to `implementer` (and `tester` if tests are affected), then re-verify. Repeat until PASS. Never
hand over work with open blocker/major defects.

## Step 6 - Report to the owner

What changed (file by file), options considered, verification results, evidence, **concepts to understand**
(the owner must be able to explain every line), assumptions, open questions, and what was not tested.

## Step 7 - PR (only when the owner asks)

Spawn `pr-publisher` in **prepare** mode, show the draft, and switch to **publish** only after the owner
says so. The PR must target `main`, close the issue, and carry the issue's milestone and phase label. After
the PR merges, tick the item in `docs/PHASES.md` in the next PR or let the closed issue be the record.

## Parallel work

Independent issues in the same phase (the planner says which) can run in parallel, each in its own git
worktree (`isolation: "worktree"`), each with its own branch and PR.
