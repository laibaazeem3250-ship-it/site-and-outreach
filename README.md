# Laiba Azeem — Portfolio and Outreach

A personal portfolio built with Next.js to showcase my software projects, share technical writing, and understand website traffic.

**Live site:** https://site-and-outreach-seven.vercel.app
**GitHub:** https://github.com/laibaazeem3250-ship-it/site-and-outreach

## Features

- Home, About, Projects, Blog, Writing and Contact pages.
- Cafe Amora and Java Paint App project showcases.
- Technical articles documenting project work.
- Visitor analytics with bot and prefetch filtering.
- Private proposal pages with fetch and human-open tracking.
- Tracked project links and click recording.
- Private analytics dashboard.
- Privacy information and data-retention details.

## Technology

Next.js, React, TypeScript, CSS, PostgreSQL, Vitest and Playwright.

## Run locally

Requirements: Node.js 22 or newer and npm.

1. Install dependencies:

   npm install

2. Install Playwright Chromium:

   npx playwright install chromium

3. Copy `.env.example` to `.env.local` and configure the required environment variables.

4. Start the development server:

   npm run dev

Open http://localhost:3000.

On Windows PowerShell, use npm.cmd and npx.cmd instead if needed.

## Checks

- `npm test` — run automated tests.
- `npm run lint` — check code quality.
- `npm run doctor` — check the project environment.
- `npm run design-check` — measure page design.
- `npm run build` — create a production build.

The design check requires the development server to be running in another terminal. Tests use an embedded PostgreSQL-compatible database.

## Live verification

- Privacy page: https://site-and-outreach-seven.vercel.app/privacy
- Demo proposal: https://site-and-outreach-seven.vercel.app/p/demo

## Privacy

The site separates genuine visitor activity from filtered requests and uses a private owner session for dashboard access. See the Privacy page for data collection and retention details.

Never commit `.env.local` or other secrets.

## Owner login and dashboard

1. Configure OWNER_SECRET in .env.local.
2. Open /login and enter the owner secret.
3. Successful login creates an owner session and redirects to /dashboard.

The session uses an HttpOnly cookie. Never publish or commit .env.local or secret values.

## Data model

The PostgreSQL schema is defined in db/schema.sql.

- views: eligible page views, paths, referrer hosts, visitor identifiers and device information.
- dropped: filtered requests and their reasons.
- sessions: private owner sessions and expiry times.
- proposals: proposal slugs and titles.
- recipients: proposal recipients and access tokens.
- proposal_visits: proposal fetches, human opens, visible time and sections seen.
- clicks: tracked-link click records.
- reachouts: outreach channels and optional notes.

Foreign keys connect proposals, recipients and proposal visits, and define how related records are handled when parent records are deleted.

## Standard npm commands

The project also supports these standard commands:

- npm install
- npx playwright install chromium
- npm run dev
- npm test
- npm run lint
- npm run doctor
- npm run design-check
- npm run migrate
- npm run build

On Windows PowerShell, use npm.cmd and npx.cmd if required.
