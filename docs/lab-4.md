# Lab 4: tracked links and one dashboard

Notes for chapters 6.3 to 6.9.

## Learning reflection

- I can now distinguish a reach-out from a proposal visit or tracked-link click. The dashboard connects outreach records with later activity instead of treating every request as a person reading a proposal.
- A percentage must always show its numerator and denominator. When fewer than five reach-outs have been sent, the dashboard displays counts and "too few to tell" rather than a percentage.

## Verified automated tests

- Reach-outs: `npm.cmd test -- reachouts` — 8/8 passed.
- Chart: `npm.cmd test -- chart` — 4/4 passed.
- Tracked redirects: `npm.cmd test -- go` — 10/10 passed.
- Statistics and protected routes: `npm.cmd test -- stats` — 33/33 passed.

## Filter test evidence

- Test visits and actual dashboard results: pending. Add the filled 6.9 table after running the filter tests.

## Retention

- Live database retention run: completed on 2026-12-29 on Neon production. Removed: views=0, dropped=0, proposal_visits=0, clicks=0, reachouts=0, sessions=0.

### Automated filter test (chapter 4.7)

- Command: `npm.cmd test -- filter`
- Result: 11/11 tests passed.
- Fixture result: 9 people out of 32 requests.
- Verified exclusions: robots, empty user agents, prefetches, HEAD requests and the owner session.
- Manual dashboard visit comparison: pending; the local app currently uses the Neon database, so practice visits were not sent to the live database.

## Chapter 6.10 quiz

- Result: Passed, 3/4 (75%).
- Required score: 3/4 or higher.

## Practice check (doctor)

- Command: `npm.cmd run doctor`
- Result: passed all 11 checks.
- Phase 1: 6/6 passed (Node, npm, Git, repository, packages and build).
- Phase 2: 5/5 passed (database variables, secret protection and database connection).


## Final verification (2026-12-29)

- Proposal tests: `npm.cmd test -- proposal` — 32/32 passed across 3 test files.
- Tracked-link tests: `npm.cmd test -- go` — 10/10 passed.
- Production build: `npm.cmd run build` — successful; 19/19 static pages generated.


## Live page check (2026-12-29)

- Production URL: https://site-and-outreach-seven.vercel.app
- HTTP status: / 200, /about 200, /blog 200, /privacy 200, /style 200, /login 200.

