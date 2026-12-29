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

- Live database retention run: pending. Record the date and all six removal counts after running `db/prune.sql` on the live database.

### Automated filter test (chapter 4.7)

- Command: `npm.cmd test -- filter`
- Result: 11/11 tests passed.
- Fixture result: 9 people out of 32 requests.
- Verified exclusions: robots, empty user agents, prefetches, HEAD requests and the owner session.
- Manual dashboard visit comparison: pending; the local app currently uses the Neon database, so practice visits were not sent to the live database.

## Chapter 6.10 quiz

- Result: Passed, 3/4 (75%).
- Required score: 3/4 or higher.
