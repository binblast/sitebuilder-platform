# SiteForge — Website builder platform

A subscription-based platform where users can create sites from templates, edit content, and (optionally) connect their domain. Monthly hosting included.

## Quick start

```bash
npm install
cp .env.example .env   # edit if you need Stripe
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Open **http://localhost:3002** in your browser (the dev server uses port 3002 by default).

**Demo login:** `demo@siteforge.dev` / `demo1234`

### If localhost doesn't load

- **"Too many open files"** – The dev server may still be ready. Try opening http://localhost:3000 (or :3001) in your browser. To raise the limit: `ulimit -n 10240` (then run `npm run dev` again).
- **Connection refused** – Start the server from the project folder: `cd sitebuilder-platform && npm run dev`.
- **Wrong URL** – Use **http** (not https) and the port shown in the terminal (e.g. `http://localhost:3000`).

## Features

- **Auth:** Sign up, log in (credentials). New users get the Free plan.
- **Dashboard:** List sites, create site (pick template + name/slug), view plans.
- **Templates:** Landing, Portfolio, Blog. Each has editable fields; content stored as JSON.
- **Editor:** Form-based edit for all template fields; save updates content.
- **Public sites:** Live at `/sites/[slug]` (e.g. `/sites/my-site`).
- **Plans:** Free (1 site), Pro ($9.90/mo, 5 sites, custom domain), Business ($29.90/mo, 20 sites). Stripe checkout/webhook ready when keys are set.

## Environment

- `DATABASE_URL` — Prisma (default: `file:./dev.db` for SQLite).
- `NEXTAUTH_SECRET`, `NEXTAUTH_URL` — NextAuth.
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PUBLISHABLE_KEY` — Optional; enable checkout and webhooks when set.
- `NEXT_PUBLIC_APP_URL` — App URL (e.g. `http://localhost:3000`).

## Stripe

1. Create products/prices in Stripe for Pro and Business.
2. Set each plan’s `stripePriceId` in the database (or add to seed).
3. Run Stripe CLI: `stripe listen --forward-to localhost:3000/api/stripe/webhook` and set `STRIPE_WEBHOOK_SECRET` to the signing secret.
