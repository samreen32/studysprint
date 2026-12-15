# Account and deployment setup

## What the user provides

1. An empty **public** GitHub repo named `studysprint`: no README, license, or gitignore.
   Send the repository URL. GitHub CLI is already signed in on this computer.
2. A free Supabase project named `studysprint` in a nearby available region.
   Send its project URL or dashboard link; keep the database password private.
3. A Vercel Hobby account, preferably connected to the same GitHub account.
   Connect the Vercel integration or sign in to its dashboard for import.
4. One genuine disagreement with a scope recommendation and the reason, for reflection answer 1.

The Supabase and Vercel integrations are connected for this build. Connection alone does not necessarily
expose every deploy or key-management capability; use the provider dashboard for any unsupported step.

## Supabase schema

Open the intended project's **SQL Editor**, create a query, paste the complete contents of
each SQL file in `supabase/migrations/` in filename order, and run each once in the empty project.
The second migration adds review revisions; the app requires both. Both are already applied to
the connected StudySprint project.
Do not run it against an unrelated project with existing tables of the same names.

Verify the result with this read-only query:

```sql
select tablename, rowsecurity
from pg_tables
where schemaname = 'public' and tablename in ('decks', 'cards');
```

Both `rowsecurity` values must be true. There are intentionally no policies granting browser access.
The application server uses its secret key for the shared public app.

## Local environment

In the project's ignored `.env.local`, fill in these two values:

```dotenv
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_SECRET_KEY=YOUR_SERVER_SECRET_KEY
```

Find the project URL and secret key in the Supabase project's API-key settings.
Use the server secret key, not a publishable key. A legacy `service_role` key is also supported.
Do not paste a real secret into chat, source files, documentation, screenshots, or Git commands.
Do not prefix the secret variable with `NEXT_PUBLIC_`.

Confirm protection without displaying values:

```sh
git check-ignore .env.local
git status --short
```

The first command must print `.env.local`; the second must not list it.
Restart the dev server after changing local environment values.

## Run and verify

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Create a deck, add cards, reveal/rate each card, finish the session,
and reload the deck to check persistence. Then run:

```sh
npm test
npm run typecheck
npm run lint
npm run build
```

## GitHub and Vercel

After the user supplies the empty repository URL, add it as `origin` and push `main`.
Import that repository from Vercel's **Add New → Project**, using the Next.js preset.
Before deploying, add both server environment variables with the same values as `.env.local`.
Enable them for the environments you use, including Production and Preview.

Use Vercel's normal defaults (`npm run build` and automatic Next.js output).
After deployment, open the public production domain and perform the same persistence check.
Changing an environment value requires a new deployment. Pushing to `main` should trigger redeployment.

Do not call the assignment complete until a working public URL has been verified.
If account connections are unavailable, the local build and documentation can still be completed;
the final deployment remains an explicit outstanding step.

## Screenshot and submission safety

Capture the actual terminal after `npm test` and after `git log --oneline`.
Keep key settings, environment-file contents, and account credentials out of all screenshots.
Record the two public URLs and evidence in the submission document.

Official references: [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys),
[Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs).
