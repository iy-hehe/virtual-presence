---
name: update-project-docs
description: Use when project setup changes or is added — new or removed dependencies, npm scripts, environment variables, config files, folder structure, shared modules such as the Axios client or providers, or deployment/tooling details — and AGENTS.md and README.md must be updated to match the code that actually exists. Also use when the user asks to sync, refresh, or audit project documentation after setup work.
---

# Update Project Docs

Keep `README.md` (human onboarding) and `AGENTS.md` (agent rules) accurate after any change to project setup. Docs are evidence-based: every line must be verifiable in the repository at the time of writing.

## When to Apply

Apply after work that changes how the project is installed, configured, run, or structured:

- Dependencies added, removed, or upgraded (`package.json`, `package-lock.json`).
- Scripts added or changed (`dev`, `build`, `lint`, `typecheck`, `test`, `format`).
- Environment variables, `.env.example`, or validated env modules (`src/lib/env.ts`).
- Config or tooling files (`next.config.ts`, `eslint.config.mjs`, `tsconfig.json`, `components.json`, `opencode.json`).
- New top-level or feature folders, or moved modules.
- New shared infrastructure (Axios instance, query client/providers, error normalization).
- Deployment, port, Node version, or CI changes.
- A module moves from "not implemented" to implemented (or the reverse).

Skip when nothing about setup changed: copy tweaks, styling, bug fixes, refactors inside a feature, or any visual design decision (that belongs to `DESIGN.md`, which is out of scope unless the change alters design tokens).

## Document Ownership

| Content | Where | Notes |
| --- | --- | --- |
| Quick start, install/run commands | `README.md` | Commands must exist in `package.json` |
| Stack summary with major versions | `README.md` | Human-facing overview only |
| Env vars and local configuration | `README.md` | Names only, never real values |
| Directory overview | `README.md` | Meaningful folders only |
| Current status (shipped vs pending) | `README.md` | Must stay honest |
| Engineering rules, conventions, architecture | `AGENTS.md` | Rules, not tutorials |
| Required stack and allowed tooling | `AGENTS.md` §2 | Only what is installed |
| Canonical folder structure | `AGENTS.md` §12 | Must match the repository |
| Verification commands per task | `AGENTS.md` §17 | Update when scripts change |
| Visual identity, tokens, components | `DESIGN.md` | Do not duplicate into README/AGENTS |

Never copy full rule text between the two files. `README.md` links to `AGENTS.md` and `DESIGN.md`; `AGENTS.md` may link to `DESIGN.md`.

## Step 1 — Detect Drift

Inspect before writing. Run the checks that match the change:

```bash
git status --short
git diff -- package.json package-lock.json next.config.ts tsconfig.json eslint.config.mjs components.json
cat package.json
```

```bash
# Environment variables actually read by the code
grep -rn "process\.env\." src
ls -1 .env* 2>/dev/null

# Structure and shared infrastructure
find src -maxdepth 2 -type d | sort
grep -rn "axios" src
```

Also compare the docs against reality:

```bash
# Scripts referenced in README but missing in package.json
grep -n "npm run" README.md AGENTS.md
# Folders referenced in docs but absent on disk
grep -n "src/" README.md AGENTS.md
```

Record what is verified vs. what remains unimplemented. Do not guess versions, scripts, or paths.

## Step 2 — Rules for Writing

- Facts only, sourced from the diff and the filesystem. If a claim cannot be verified, omit it or mark it as pending.
- Preserve each document's language: `README.md` in Bahasa Indonesia, `AGENTS.md` in English.
- Preserve existing section order and numbering. Add a subsection under the correct numbered section; do not renumber or restructure unless the user asks.
- Edit in place. Replace stale statements instead of appending contradictions.
- Keep diffs minimal and reviewable. No drive-by rewrites, no formatting churn.
- Never write secrets, tokens, private URLs, or credential values — only variable names.
- Keep "not implemented yet" statements accurate; a merged pull request is not the same as a verified feature.
- Follow `AGENTS.md`: no fabricated capabilities, no invented thresholds, no documented endpoints that the backend does not expose.
- When a documented dependency stops being used, remove it from the stack list rather than keeping it "for later".

## Step 3 — Update README.md

Check each section against the repository:

- **Stack** — every listed item is actually a dependency; major versions match `package.json`; remove anything unused; keep the parenthetical status notes accurate (for example: a shared Axios instance that does not exist yet must still be marked as not created).
- **Menjalankan** — every command exists in `package.json` scripts; add install steps or env setup only if genuinely required; if an `.env.example` exists, document the required variable names.
- **Struktur** — the tree matches real directories and only shows folders worth knowing; annotate new modules in one line each.
- **Status** — lists what is shipped and what is not, updated after real completion.
- Keep the links to `AGENTS.md` and `DESIGN.md` working.

## Step 4 — Update AGENTS.md

Target the numbered sections that the change actually touches:

- §2 Technology Stack — installed dependencies only; add a short rule for new tooling (for example a mandated HTTP client) instead of a changelog entry.
- §8 API Integration — update paths and organization once the shared Axios client, env validation, or error normalizer exists.
- §9–§11 (Zod, components, TypeScript) — extend only when a new convention is now enforced in code.
- §12 Folder Structure — mirror the real tree, including feature slices that exist.
- §17 Development Workflow — verification steps must reference real scripts (`npm run lint`, type checks, build).
- §18 Non-Negotiable Rules — add only durable, project-wide rules; never per-task details.

Keep additions terse and imperative, matching the surrounding tone. Do not paste file contents or code samples that will rot.

## Step 5 — Verify

```bash
# Docs claims still resolvable
grep -n "npm run" README.md AGENTS.md
grep -rn "process\.env\." src
cat package.json

# Lint and types still pass after doc edits (docs do not affect build)
npm run lint
npx tsc --noEmit
```

Confirm:

- Every documented command, path, and env var exists.
- No stale or contradictory statements remain in either file.
- Markdown links resolve; headings keep their numbering.
- `git diff` contains only intended doc changes.
- No secrets or biometric data appear in the diff.

## Report

State which documents changed, which sections were updated, the evidence used for each claim (files inspected), any setup detail intentionally left undocumented, and whether lint/type checks passed. Never report verification as passed unless it was run.
