# savv8.com

The Savv8 website: websites for independent local businesses, built and kept up to date for one monthly fee. This one repository is the whole product: the site and its small backend.

## What's here

```
app/                  The website (React + TypeScript + Vite + Tailwind), deployed on Vercel
  src/                Pages, components and all site copy (src/content/site.ts)
  api/lead.ts         Backend: the enquiry form's Vercel Function, emails each request via Resend
  vercel.json         Sends every page to the app, except /assets and /api
  .env.example        The settings the site and function read
docs/                 Redesign screenshots
DESIGN.md, PRODUCT.md Design system and product context
```

There is no database. Each enquiry is emailed to Savv8, and that email is the record.

## Run it locally

```bash
cd app
npm install
npm run dev
```

The site runs at http://localhost:3000 (or the port Vite prints). Locally there is no `/api`, so the form opens your email app instead of sending.

## Enquiry form setup (Vercel)

In Vercel → the savv8 project → Settings → Environment Variables, add:

| Name | Value |
|---|---|
| `RESEND_API_KEY` | Required. From [resend.com](https://resend.com) → API Keys. |
| `LEAD_TO_EMAIL` | Optional. Where enquiries go. Default `contact@savv8.com`. |
| `LEAD_FROM_EMAIL` | Optional. Default `Savv8 website <website@savv8.com>`. The domain must be verified in Resend. |

Then redeploy. Until `RESEND_API_KEY` is set, the form falls back to opening the visitor's email app, so no enquiry is silently lost.

## Checks before you push

```bash
cd app
npx tsc -p tsconfig.app.json --noEmit
npm run build
```

The old savings app (savv8-orbit backend, savv8-astro mobile app) was retired on 9 December 2026: both repositories are archived on GitHub.
