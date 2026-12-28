import { NextRequest } from "next/server";
import { getDb, type Db } from "../../../../lib/db";
import { parseRange, type Range } from "../../../../lib/range";
import { readSession } from "../../../../lib/session";
import { readCookie } from "../../../../lib/session-cookie";
import { SESSION_COOKIE } from "../../../../lib/constants";
import * as stats from "../../../../lib/stats";

type Panel = (db: Db, range: Range) => Promise<unknown>;

// YOUR TURN start stats-routes
const PANELS: Record<string, Panel> = {
  "views-per-day": stats.viewsPerDay,
  "visitors-per-day": stats.visitorsPerDay,
  "top-pages": stats.topPages,
  referrers: stats.referrers,
  proposals: stats.proposalStatus,
  "blog-reads": stats.blogReads,
  clicks: stats.clicks,
  funnel: stats.funnel,
  "filtered-share": stats.filteredShare,
};
// YOUR TURN end stats-routes

export async function GET(request: NextRequest, { params }: { params: Promise<{ panel: string }> }) {
  const { panel } = await params;

  // YOUR TURN start stats-guard
  const sessionId = readCookie(request.headers, SESSION_COOKIE);
  const session = await readSession(sessionId);
  if (!session) return Response.json({ error: "Log in first." }, { status: 401 });
  // YOUR TURN end stats-guard

  const run = Object.prototype.hasOwnProperty.call(PANELS, panel) ? PANELS[panel] : undefined;
  if (!run) return Response.json({ error: "No such panel." }, { status: 404 });
  const result = await run(getDb(), parseRange(new URL(request.url).searchParams));
  return Response.json(result, { headers: { "cache-control": "no-store" } });
}



