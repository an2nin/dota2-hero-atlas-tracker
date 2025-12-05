# Dota 2 Hero Atlas Tracker

Track your Dota 2 hero atlas progress. Mark heroes as completed, filter by status or rewards, and keep everything persisted locally so you can pick up where you left off.

## Features
- Hero grid with completion toggles and progress stats
- Filters for completed/pending heroes, search by name/id, and reward-based filtering
- Local persistence via zustand + localStorage (no account needed)
- Lightweight UI built with Next.js App Router, Tailwind CSS v4, and `lucide-react` icons

## Tech Stack
- Next.js 16 (App Router) with TypeScript
- Tailwind CSS v4
- Zustand with `persist` for client-side state
- Deployed-friendly static assets in `public/`

## Getting Started
Prerequisites: Node 18+ and npm.

Install dependencies:
```bash
npm install
```

Run the development server:
```bash
npm run dev
```

Open http://localhost:3000 to view the app.

## Scripts
- `npm run dev` — start the dev server
- `npm run lint` — run ESLint checks
- `npm run build` — create a production build
- `npm run start` — serve the production build

## Project Structure
- `app/` — App Router entrypoint (`layout.tsx` shell, `page.tsx` UI)
- `app/_components/` — UI components for the hero tracker
- `app/_constants/` — hero data and material metadata
- `app/_store/` — zustand stores (hero completion and UI filters)
- `public/` — static assets served at `/`

## State & Data
- Hero list, rewards, and images live in `app/_constants`.
- Completion state and UI filters persist in localStorage with migrations via `zustand/persist`.

## Contributing
Contributions are welcome! Please see `CONTRIBUTING.md` for setup, coding style, and pull request guidance.

## License
Released under the MIT License. See `LICENSE` for details.
