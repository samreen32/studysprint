# Deployment record

- Public app: https://studysprint-murex.vercel.app
- GitHub: https://github.com/samreen32/studysprint
- Supabase project: `studysprint`, Mumbai (`ap-south-1`), Free plan quoted $0/month.
- Vercel project: `studysprint`, Node 24.x, functions in Mumbai (`bom1`).
- Initial production deployment: `dpl_zmvpwtpVcmvRpgq4Vx9SB7DWx7T1` at the first deck slice.
- Earlier complete app deployment: `dpl_2LiCeWyhFMP4w8jbpZj4VZXd9Y2w`, source commit `012f17b`.
- Follow-up production deployment: `dpl_Eh5QRo6v13neAgEym6mZ7r5NG2oz`, source commit `a82a059`, with newest-first deck order.
- All three production deployments reached READY. The public domain remains the same across releases.
- Supabase migrations `initial_schema` and `card_review_revision` are applied and verified.
- `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set for Production and Preview; the latter is a Secret.

## Git integration account step

Vercel rejected connecting the GitHub repository because its GitHub app is not installed for this account.
The app was deployed directly from the reviewed source through the connected Vercel account instead.
The live app works independently of this connection. Automatic redeployment on Git pushes remains
an account-side step: in Vercel, connect GitHub and grant access to `samreen32/studysprint`, then
connect that repository under the existing project's Git settings. No new project is needed.

The GitHub Actions workflow runs tests, lint, build, and typechecking on pushes and pull requests.
It verifies code; it does not deploy to Vercel or require production credentials.

## Verification

See `docs/review.md`, `evidence/`, and the submission checklist. Final live browser smoke results
are recorded in `docs/SUBMISSION.md` after the production checks finish.
