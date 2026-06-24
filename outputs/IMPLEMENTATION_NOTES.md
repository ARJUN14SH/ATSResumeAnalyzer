# Implementation Notes

The MERN platform has been implemented with:

- React/Vite frontend in `client/`
- Express/Mongo backend in `server/`
- JWT auth with candidate/admin roles
- Resume upload and analysis flow
- OpenAI-backed analysis and matching with deterministic fallback when no API key is set
- Job and company exploration
- Job/company detail pages
- Bookmarks, notes, job statuses, comments, likes, and ratings
- Admin CMS-style create screens
- Responsive light/dark design system
- JSON-LD metadata hooks for jobs and companies

## Verification Run

- `npm.cmd test --workspace server` passed.
- `npm.cmd run build --workspace client` passed after running outside the sandbox because esbuild needed broader config-resolution access.

## Run Locally

1. Copy environment files:

   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

2. Fill in `server/.env`.

3. Seed demo data:

   ```bash
   npm run seed
   ```

4. Start the app:

   ```bash
   npm run dev
   ```

Frontend: `http://localhost:5173`

Backend: `http://localhost:4000`
