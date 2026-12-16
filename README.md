<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# SchedBookr

SchedBookr is a booking and business-management app. Supabase provides authentication and PostgreSQL; an Express API with Drizzle handles workspace and booking operations.

## Supabase setup

1. Create a Supabase project and configure Email auth. Enable **Confirm email** under Authentication provider settings to require email verification. Add `http://localhost:3000/login` under Authentication URL Configuration's allowed redirect URLs; add your production `/login` URL after deployment. To enable Google sign-in, configure the Google provider in Supabase Auth as well.
2. Set the Supabase project URL and anon key in `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `VITE_SUPABASE_URL`, and `VITE_SUPABASE_ANON_KEY`.
3. Set `SUPABASE_SERVICE_ROLE_KEY` for the Express server. Keep this key server-side; never expose it through a `VITE_` variable.
4. Set `DATABASE_URL` to the project's PostgreSQL connection string. The application connects to Supabase Postgres using this URL.
5. Create the tables from the Drizzle schema with `bunx drizzle-kit push` after configuring `DATABASE_URL`.

## Run locally

**Prerequisites:** Node.js and Bun

1. Install dependencies with `bun install`.
2. Copy `.env.example` to `.env` and add your Supabase credentials and database connection string. Set `GEMINI_API_KEY` only if using Gemini features.
3. Start the app with `bun run dev`.

Firebase accounts and their existing workspace records are not automatically migrated. New sign-ins use Supabase Auth.
