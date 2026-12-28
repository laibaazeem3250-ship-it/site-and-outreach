import { NextRequest } from "next/server";
import { afterResponse } from "../../../lib/after";
import { getDb } from "../../../lib/db";
import { classify } from "../../../lib/filter";
import { recordDropped, safeWrite } from "../../../lib/safe-write";
import { findLink } from "../../../links";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const target = findLink(slug);

  if (!target) {
    return new Response(
      '<!doctype html><html><body><h1>Link not found</h1><a href="/">Go home</a></body></html>',
      { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
    );
  }

  const response = new Response(null, {
    status: 307,
    headers: { Location: target, "Cache-Control": "no-store" },
  });

  let verdict;
  try {
    verdict = await classify({ headers: request.headers, method: request.method });
  } catch (error) {
    const e = error as { code?: string; message?: string };
    console.error(`[safe-write] click classification failed: ${e.code ?? e.message ?? "unknown error"}`);
    return response;
  }

  if (!verdict.person) {
    afterResponse(() => recordDropped("click", verdict.reason));
    return response;
  }

  const token = request.nextUrl.searchParams.get("r");

  afterResponse(() =>
    safeWrite("click", async () => {
      let recipientId: number | null = null;

      if (token) {
        const recipient = await getDb().query(
          "select id from recipients where token = $1 limit 1",
          [token],
        );
        if (recipient.rows[0]) recipientId = Number(recipient.rows[0].id);
      }

      await getDb().query(
        "insert into clicks (slug, recipient_id) values ($1, $2)",
        [slug, recipientId],
      );
    }).then(() => undefined),
  );

  return response;
}

export const HEAD = GET;