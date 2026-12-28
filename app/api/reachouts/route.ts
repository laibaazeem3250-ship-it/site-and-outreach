import { NextRequest } from "next/server";
import { getDb } from "../../../lib/db";
import { createReachout, validateReachout } from "../../../lib/reachouts";
import { readSession } from "../../../lib/session";

export async function POST(request: NextRequest) {
  try {
    const sessionId = request.cookies.get("session")?.value;
    if (!(await readSession(sessionId))) {
      return Response.json({ error: "You must be logged in." }, { status: 401 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "Send valid JSON." }, { status: 400 });
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Send a valid reach-out." }, { status: 400 });
    }

    const result = await validateReachout(getDb(), body as {
      recipientId?: unknown; channel?: unknown; note?: unknown;
    });
    if (!result.ok) {
      return Response.json({ error: result.error }, { status: 400 });
    }

    const id = await createReachout(getDb(), result.value);
    return Response.json({ id }, { status: 201 });
  } catch (error) {
    console.error("[reachouts]", error);
    return Response.json({ error: "Could not save the reach-out." }, { status: 500 });
  }
}