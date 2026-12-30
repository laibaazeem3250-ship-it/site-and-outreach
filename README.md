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

   npm.cmd install

2. Install Playwright Chromium:

   npx.cmd playwright install chromium

3. Copy `.env.example` to `.env.local` and configure the required environment variables.

4. Start the development server:

   npm.cmd run dev

Open http://localhost:3000.

## Checks

- `npm.cmd test` — run automated tests.
- `npm.cmd run lint` — check code quality.
- `npm.cmd run doctor` — check the project environment.
- `npm.cmd run design-check` — measure page design.
- `npm.cmd run build` — create a production build.

The design check requires the development server to be running in another terminal. Tests use an embedded PostgreSQL-compatible database.

## Privacy

The site separates genuine visitor activity from filtered requests and uses a private owner session for dashboard access. See the Privacy page for data collection and retention details.

Never commit `.env.local` or other secrets.
