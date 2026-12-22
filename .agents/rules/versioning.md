# Git Branching, Versioning, PR & Vercel Deployment Rules

## 1. Branch Strategy
- **`main`:** Main production branch. Always contains stable, production-ready code.
- **`develop`:** Primary integration branch for new features and active development.
- **Do not create permanent branches for versions** (e.g., `version/1.2.0` or `v1.2.0`). Use Git Tags (`vMAJOR.MINOR.PATCH`) strictly for mobile releases.

## 2. Branch Naming Conventions (Kebab-case)
All supporting branches are short-lived and use lowercase kebab-case naming:
- `feature/<feature-name>`: New features branching from `develop`.
- `fix/<bug-name>`: Bug fixes branching from `develop`.
- `hotfix/<issue-name>`: Urgent production fixes branching from `main`.
- `release/<version>`: Temporary stabilization branch only if separate QA/release stabilization is required.

## 3. Conventional Commit Messages
- Use Conventional Commits format (`feat:`, `fix:`, `perf:`, `refactor:`, `docs:`, `chore:`).
- **AI Rule for Commit Messages:** When the user asks for a commit message, **strictly output ONLY the commit message inside a single codeblock** without git shell command wrappers or surrounding conversational text.

## 4. Pull Request & Merge Strategies (Always Use GitHub CLI)
- **`feature/*` / `fix/*` ➔ `develop`:** Always use a **GitHub Pull Request** with **Squash and Merge** (`gh pr merge --squash --delete-branch`) to maintain a clean, linear commit history per feature.
- **`develop` ➔ `main`:** Always use a **GitHub Pull Request** with a **Merge Commit (`--no-ff`)** (`gh pr merge --merge`) to clearly mark release points on git history. Never merge directly without a PR.

## 5. Semantic Versioning (SemVer `MAJOR.MINOR.PATCH`)
- **`PATCH` (`1.2.0` → `1.2.1`):** Backward-compatible bug fixes or minor patches.
- **`MINOR` (`1.2.0` → `1.3.0`):** New backward-compatible features.
- **`MAJOR` (`1.3.0` → `2.0.0`):** Breaking changes.
- **Release-Only Version Updates:** Only update project/package versions in `develop` when preparing for a release/publish, then merge into `main` via PR.
- **Monorepo Versioning:** Each package/application maintains an independent version. Update `package.json` (and `app.json` for mobile) of the affected package according to the level of change.

## 6. Release Flow & Tagging Policy

> **IMPORTANT — Release Tag Policy:**
> - **Web Apps (`apps/web` or web-only repos):** **NOT REQUIRED** to create release tags. The web release flow completes upon merging the release PR into `main` and deploying to production.
> - **Mobile Apps (`apps/mobile` / React Native / Expo):** Create Git Tags on `main` following `vMAJOR.MINOR.PATCH` (e.g., `v1.12.0`) to tag binary/store release snapshots.

### A. Normal Release
1. Complete feature development and merge PR into `develop` (`gh pr merge --squash`).
2. Update all three synchronized release files together on `develop`:
   - `package.json` (`"version"`)
   - `CHANGELOG.md` (Keep a Changelog format, user-friendly non-technical language)
   - `data/changelog.ts` (in-app changelog milestones; set `isLatest: true` on the new version and remove it from the previous latest)
3. Complete the **Pre-Release Parity Checklist** below before committing.
4. Create a Release PR from `develop` into `main`:
   ```bash
   gh pr create --base main --head develop --title "chore(release): vX.Y.Z"
   gh pr merge --merge
   ```
5. **Web:** No release tag needed, proceed to production deployment (`vercel --prod`).
   **Mobile:** Create a Git Tag on `main` following `vMAJOR.MINOR.PATCH`.
6. `develop` continues as the development branch for the next version.

```
Web:    feature/* ──(PR squash)──> develop ──(bump version)──(PR merge)──> main (deploy prod, no tag)
Mobile: feature/* ──(PR squash)──> develop ──(bump version)──(PR merge)──> main ──> Tag vX.Y.Z
```

### B. Hotfix Release
1. Create `hotfix/<issue-name>` from `main`.
2. Apply the fix and update all three synchronized release files together:
   - `package.json` (bump PATCH `"version"`)
   - `CHANGELOG.md`
   - `data/changelog.ts` (add the hotfix milestone, set `isLatest: true`, and remove `isLatest` from the previous latest)
3. Complete the **Pre-Release Parity Checklist** below before committing.
4. Merge `hotfix/*` into `main` via PR (Web: no tag; Mobile: create Tag `vX.Y.Z`).
5. Merge or cherry-pick the hotfix commit back into `develop`.

```
Web:    hotfix/* ──(PR)──> main (deploy prod, no tag) ──> develop (sync back)
Mobile: hotfix/* ──(PR)──> main ──> Tag vX.Y.Z ──> develop (sync back)
```

### C. Pre-Release Parity Checklist (Mandatory Before Release Commit)
Before committing any normal or hotfix release bump, verify all items below:
- [ ] `package.json` `"version"` matches the top entry in `CHANGELOG.md` and `CHANGELOG_MILESTONES[0]` in `data/changelog.ts`.
- [ ] Release date (`YYYY-MM-DD`) is identical across `CHANGELOG.md` and `data/changelog.ts`.
- [ ] Exactly **one** milestone in `data/changelog.ts` has `isLatest: true`, and it is the new release at index `0`.
- [ ] All user-facing release notes follow `.agents/rules/changelog.md` (plain, jargon-free English).

## 7. Vercel Deployment Standards
- **Controlled Deployments:** Maintain root `vercel.json` with `"git": { "deploymentEnabled": false }` to prevent rogue builds on development branches.
- **Production Deployment:** Trigger production deployments via Vercel CLI (`vercel --prod`) after merging into `main`.
- **Upload Hygiene (`.vercelignore`):** Maintain a `.vercelignore` file at root excluding native mobile caches (`android/`, `ios/`), `.agents/`, `.turbo/`, and build artifacts to keep deployments fast and lightweight.

## 8. AI Automation & Human Review
- The AI assistant automates the end-to-end workflow (Implementation Plan, `feature/`/`fix/`/`hotfix/` branching, code execution, commit messages [outputting strictly codeblocks when requested], release version bumps, PRs to `develop` and `main`, and Git tagging).
- All plans, diffs, and git actions must be presented clearly for user review and approval before proceeding to next stages.
