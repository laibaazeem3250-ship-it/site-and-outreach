import { isbot } from "isbot";
import { readSession } from "./session";
import { readCookie } from "./session-cookie";
import { SESSION_COOKIE } from "./constants";

export type Reason = "owner" | "head" | "prefetch" | "empty-agent" | "robot";
export type Verdict = { person: true } | { person: false; reason: Reason };

export async function classify(request: { headers: Headers; method?: string }): Promise<Verdict> {
  const cookie = readCookie(request.headers, SESSION_COOKIE);
  if (cookie && await readSession(cookie)) {
    return { person: false, reason: "owner" };
  }

  if (request.method?.toUpperCase() === "HEAD") {
    return { person: false, reason: "head" };
  }

  const secPurpose = request.headers.get("sec-purpose") ?? "";
  const purpose = request.headers.get("purpose") ?? "";
  const nextPrefetch = request.headers.get("next-router-prefetch");

  if (/prefetch/i.test(secPurpose) || /prefetch/i.test(purpose) || nextPrefetch !== null) {
    return { person: false, reason: "prefetch" };
  }

  const userAgent = request.headers.get("user-agent") ?? "";
  if (!userAgent.trim()) {
    return { person: false, reason: "empty-agent" };
  }

  if (isbot(userAgent)) {
    return { person: false, reason: "robot" };
  }

  return { person: true };
}
