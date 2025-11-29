# Repository Guidelines

## Project Structure & Module Organization
- `app/`: Next.js App Router entry; `layout.tsx` holds the shell/metadata, `page.tsx` renders the hero tracker UI, `globals.css` defines Tailwind v4 base styles and theme tokens.
- `public/`: Static assets (hero art, logos, screenshots) served at `/`.
- Root configs: `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `tsconfig.json`, `package.json`. Path alias `@/*` maps to repo root; add features under `app/` by route/feature. Non-route folders under `app/` should be prefixed with `_` (e.g., `_components`, `_store`, `_constants`) to avoid routing.

## Domain & State Management
- Purpose: Track Dota 2 event progress by marking heroes as completed or pending.
- State: Use `zustand` with `persist` (localStorage) for hero completion state; prefer a single store file under `app/(store)/useHeroStore.ts` or similar.
- Store shape: keep hero list and completion map together (`{ heroes, completedIds, toggleCompletion }`); add versioning and migrations in `persist` options when schema changes.

## Build, Test, and Development Commands
- `npm run dev`: Start Next dev server on :3000.
- `npm run build`: Production bundle; fix lint/type errors first.
- `npm run start`: Serve production build (after `npm run build`).
- `npm run lint`: ESLint via `eslint-config-next` + TS; run before pushing.

## Coding Style & Naming Conventions
- Language: TypeScript with `"strict": true`; favor explicit props/types and `const`/`readonly`.
- Components/files: PascalCase for React components; `page.tsx`/`layout.tsx` reserved for route entries. Shared UI/utilities under `app/(components|lib)`; camelCase when not components.
- Icons: Use `lucide-react` components for icons; avoid ad-hoc SVGs unless a Lucide glyph is unavailable.
- Styling: Tailwind-first; extend tokens in `globals.css`; keep colors aligned to `--background`/`--foreground`.
- Formatting: Follow ESLint; no Prettier, use 2-space indent, trailing commas where allowed, avoid unused imports/vars.

## Testing Guidelines
- No automated suite yet; for new features, add targeted tests (React Testing Library + Vitest/Jest) under `app/__tests__` or near components.
- Favor behavior-focused names (`marks hero as completed and persists across reload`). For UI changes, include a manual checklist (viewport widths, keyboard navigation) in the PR description until automation is added.

## Commit & Pull Request Guidelines
- Commits: Imperative subjects (`Add hero grid filters`); group related changes; reference issues in body.
- Pull requests: Summary + linked issue; screenshots/GIFs for UI (light/dark). Note breaking changes or new env vars.
- Before PR, run `npm run lint` and `npm run build`; include repro steps and follow-ups.
