import { getDb } from "../../../lib/db";
import { classify } from "../../../lib/filter";
import { isOpened } from "../../../lib/open-rule";

const MERGE_HEARTBEAT_SQL = `update proposal_visits
   set visible_seconds = greatest(visible_seconds, $2),
       sections_seen = array(select distinct unnest(sections_seen || $3::text[]))
 where visit_key = $1 and opened_at is not null`;

async function readEvent(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const parsed = JSON.parse(await request.text());
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body = await readEvent(request);
    if (!body || typeof body.visit_key !== "string" ||
        body.visit_key.length === 0 || body.visit_key.length > 64) {
      return new Response(null, { status: 204 });
    }

    const visitKey = body.visit_key;
    const verdict = await classify({ headers: request.headers, method: request.method });
    if (!verdict.person) return new Response(null, { status: 204 });

    if (body.kind === "opened") {
      const signals = {
        jsRan: body.jsRan === true,
        visibleSeconds: body.visibleSeconds,
        actions: body.actions,
        owner: false,
      };
      if (
        typeof signals.visibleSeconds === "number" &&
        Number.isFinite(signals.visibleSeconds) &&
        typeof signals.actions === "number" &&
        Number.isFinite(signals.actions) &&
        isOpened(signals)
      ) {
        await getDb().query(
          "update proposal_visits set opened_at = now(), visible_seconds = greatest(visible_seconds, $2) where visit_key = $1 and opened_at is null",
          [visitKey, signals.visibleSeconds],
        );
      }
    } else if (body.kind === "heartbeat") {
      const seconds = body.visibleSeconds;
      const sections = body.sections;
      if (
        typeof seconds === "number" &&
        Number.isSafeInteger(seconds) &&
        seconds >= 0 &&
        Array.isArray(sections) &&
        sections.every((section) =>
          typeof section === "string" &&
          section.length > 0 &&
          section.length <= 100
        )
      ) {
        await getDb().query(MERGE_HEARTBEAT_SQL, [visitKey, seconds, sections]);
      }
    }
  } catch (error) {
    console.error(`[proposal-event] ${(error as Error).message}`);
  }
  return new Response(null, { status: 204 });
}