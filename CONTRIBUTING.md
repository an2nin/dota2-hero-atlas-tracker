# Contributing to Dota 2 Hero Atlas Tracker

Thanks for your interest in helping! This guide covers how to set up the project, the coding standards we follow, and what we look for in pull requests.

## Getting Started
1. Fork the repo and create a feature branch.
2. Install dependencies with `npm install`.
3. Run `npm run dev` for local development.

## Coding Guidelines
- Language: TypeScript with `"strict": true`.
- State: keep hero data and completion state together in the zustand store under `app/_store`; add versioning/migrations when changing the shape.
- UI: Next.js App Router; Tailwind CSS v4 for styling; use `lucide-react` for icons.
- Structure: shared utilities/components live under `app/_components`, `app/_constants`, or `app/_store`; non-route folders in `app/` should be prefixed with `_`.
- Formatting: 2-space indent, trailing commas where allowed; avoid unused imports/vars.

## Testing & Quality
- Run `npm run lint` before opening a PR; fix any warnings/errors.
- Run `npm run build` to catch type and bundling issues.
- If you add significant UI or behavior, prefer adding tests (React Testing Library) under `app/__tests__` and include a brief manual checklist in the PR description.

## Pull Requests
- Use imperative commit subjects (e.g., "Add hero grid filters").
- Keep changes focused and include screenshots/GIFs for visual updates.
- Note any breaking changes or new environment variables.
- Reference related issues when possible and describe reproduction steps if fixing a bug.

## Reporting Issues
- Include steps to reproduce, expected vs. actual behavior, and your environment (OS, browser, Node version).
- Attach screenshots for UI glitches when helpful.

## Code of Conduct
By participating, you agree to abide by our `CODE_OF_CONDUCT.md`.
