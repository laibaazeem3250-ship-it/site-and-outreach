import { classify } from "../../../lib/filter";
import { getDb } from "../../../lib/db";
import { clientIp } from "../../../lib/ip";
import { recordDropped, safeWrite } from "../../../lib/safe-write";
import { deviceClass, referrerHost } from "../../../lib/view-parts";
import { dailyVisitorHash } from "../../../lib/visitor";

async function readViewBody(request: Request): Promise<{ path: string; referrer: string } | null> {
  try {
    const parsed = JSON.parse(await request.text());
    if (typeof parsed?.path !== "string") return null;
    const path = parsed.path.split("?")[0].split("#")[0];
    if (!path.startsWith("/") || path.length > 200) return null;
    if (["/p/", "/dashboard", "/login", "/api/"].some((s) => path === s.replace(/\/$/, "") || path.startsWith(s))) return null;
    return { path, referrer: typeof parsed.referrer === "string" ? parsed.referrer : "" };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const body = await readViewBody(request);
    if (!body) return new Response(null, { status: 204 });

    const verdict = await classify(request);
    if (!verdict.person) {
      await recordDropped("view", verdict.reason);
      return new Response(null, { status: 204 });
    }

    const userAgent = request.headers.get("user-agent") ?? "";
    const visitor = dailyVisitorHash(new Date(), clientIp(request), userAgent);
    await safeWrite("view", () =>
      getDb().query(
        "insert into views (path, referrer_host, visitor, device) values ($1, $2, $3, $4)",
        [body.path, referrerHost(body.referrer), visitor, deviceClass(userAgent)],
      ),
    );
  } catch (error) {
    console.error(`[view] failed: ${(error as Error).message}`);
  }
  return new Response(null, { status: 204 });
}
