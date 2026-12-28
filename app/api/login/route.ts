import { checkSecret, createSession } from "../../../lib/session";
import { sessionCookie } from "../../../lib/session-cookie";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const secret = typeof body?.secret === "string" ? body.secret : "";

    if (!checkSecret(secret)) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const session = await createSession();

    return Response.json(
      { ok: true },
      {
        status: 200,
        headers: {
          "Set-Cookie": sessionCookie(session.id),
        },
      },
    );
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}
