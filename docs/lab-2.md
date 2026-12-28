# Lab 2: count visitors honestly

Notes for chapters 4.4 to 4.11.

## Neon setup
- Project: my-neon-project
- Region: AWS Asia Pacific 1 (Singapore)
- Branches: production and dev
- Both branches have the required database schema.
- Migrations completed successfully and reported the schema was up to date when repeated.

## Database and fixture checks
- Database-down result: Exact observed output was not retained; verify before claiming a specific response.
- Fixture result: `people: 9 of 32`.
- Normal visitor requests are stored as views.
- Robot traffic is filtered and not stored as a normal view.
- Dev database contains 158 seeded views.
- Production database was kept free of seed data.

## Deployment
- Vercel production environment configured with DATABASE_URL, OWNER_SECRET, VISITOR_SECRET and NEXT_PUBLIC_SITE_URL.
- Preview environment configured with dev DATABASE_URL, OWNER_SECRET and VISITOR_SECRET.
- Production migration completed successfully.
- Visitor tracking was fixed in components/ViewBeacon.tsx.
- Commit: b23e100 — Enable visitor view tracking.
- Full test suite: 19 files passed, 174 tests passed.

## Live verification
- Production dashboard recorded 8 views on 2026-12-28.
- 1 visitor-day recorded.
- Pages viewed: /, /blog and /about.
- Traffic filter dropped 10 of 18 requests (56%).
- Production dashboard is receiving visitor data.

## Reflection
The visitor tracker must send a view when a page becomes visible. A database schema alone is not enough: the client must actually send the event. I verified the fix with the full test suite and live production traffic.

## Remaining verification
- Record the exact database-down test output if required by the mentor.
- Reach-outs, proposal visits and tracked clicks have not yet been demonstrated with real data.
