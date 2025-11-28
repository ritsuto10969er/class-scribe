# Git Branching Strategy — GitHub Flow (Lite)

This document defines how branches, commits, and pull requests should be managed
for the **Class Scribe** project.

The goal is to:

- Keep the workflow **simple** enough for solo development.
- Make it easy for **multiple AIs** (Claude, ChatGPT, Gemini, Copilot, etc.) to follow the same rules.
- Keep `main` always deployable or close to deployable.

---

## 1. Branch model overview

We use a **lightweight GitHub Flow style**:

- One long-lived branch:

  - `main`

- Short-lived topic branches:

  - `feature/<short-desc>`
  - `fix/<short-desc>`
  - `refactor/<short-desc>`
  - `chore/<short-desc>`

All actual work is done on topic branches, not on `main`.

---

## 2. Main branch

### 2.1 `main`

- Represents the latest "good" state of the project.
- Should always be:

  - able to build
  - able to run the basic Phase 0 flow end-to-end

- **Never commit directly** to `main` during normal development.
- All changes are merged into `main` via pull requests from topic branches.

---

## 3. Topic branches

### 3.1 Naming rules

Use short, descriptive English slugs:

- Features:

  - `feature/add-transcription-page`
  - `feature/support-drag-and-drop-upload`

- Bug fixes:

  - `fix/api-timeout-on-large-files`

- Refactoring:

  - `refactor/split-transcribe-service`

- Chores (config, deps, tooling):

  - `chore/update-fastapi-version`
  - `chore/add-prettier-config`

### 3.2 Rules

1. Always create topic branches **from `main`**:

```bash
   git checkout main
   git pull origin main
   git checkout -b feature/add-transcription-page
```

2. Keep branches **small and focused**: one task per branch.

3. Delete local and remote branches after they are merged into `main`.

---

## 4. Standard workflow

1. **Start a task**

   - Choose a clear, single task (e.g. "add basic transcription page UI").
   - Create a topic branch from `main`.

2. **Develop on the topic branch**

   - Commit as often as needed (following the commit message rules below).

3. **Sync with `main` if needed**

   - If `main` has moved forward significantly:

```bash
     git checkout main
     git pull origin main
     git checkout feature/add-transcription-page
     git rebase main
```

4. **Open a pull request into `main`**

   - PR title should summarize the change in one English sentence.

5. **Review & merge**

   - For solo development, treat the PR description as your own review memo.
   - Squash or normal merge — up to future Git convention decisions.

---

## 5. Commit message convention (lightweight)

We use a **light version of Conventional Commits**.

### 5.1 Allowed prefixes

- `feat:` new user-visible feature
- `fix:` bug fix
- `refactor:` internal change without behavior change
- `chore:` tooling / config / deps / misc
- `docs:` documentation only
- `test:` tests only

### 5.2 Examples

- `feat: add basic transcription page UI`
- `fix: handle error when backend is down`
- `refactor: extract api client into separate module`
- `chore: update fastapi and uvicorn versions`
- `docs: describe Phase 0 architecture in PLAN.md`

---

## 6. Pull request guidelines

1. **Target branch:** always `main`.
2. **Title:** short English summary.
3. **Description:** include:

   - What changed
   - Why it was needed
   - Notes on breaking changes or TODOs

---

## 7. Using AI with this workflow

When using AIs (Claude, ChatGPT, Gemini, Copilot, etc.):

1. Tell the AI explicitly to follow this file:

   > The Git branching strategy is defined in `docs/dev-rules/git-branching.md`. Read it and follow it strictly.

2. You may ask the AI to:

   - Propose **branch names**.
   - Propose **git command sequences**.
   - Propose **commit messages**.
   - Propose **PR titles and descriptions**.

3. The AI **must not** run git commands by itself.

4. If the AI detects that you are working on `main` directly, it should warn you.

---

## 8. Future extensions

This workflow may be extended later to support release branches, hotfix branches, or stricter commit conventions.
