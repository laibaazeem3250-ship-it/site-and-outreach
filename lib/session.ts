import { randomBytes, timingSafeEqual } from "node:crypto";
import { getDb } from "./db";
import { SESSION_DAYS } from "./constants";

export type Session = { id: string; expires_at: Date };

export function safeEqual(a: Buffer, b: Buffer): boolean {
  return a.length === b.length && timingSafeEqual(a, b);
}

export function checkSecret(given: string): boolean {
  const expected = process.env.OWNER_SECRET;
  if (!expected) return false;
  return safeEqual(Buffer.from(given, "utf8"), Buffer.from(expected, "utf8"));
}

export async function createSession(): Promise<Session> {
  const id = randomBytes(32).toString("base64url");
  const expires_at = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await getDb().query(
    "insert into sessions (id, expires_at) values ($1, $2)",
    [id, expires_at],
  );

  return { id, expires_at };
}

export async function readSession(id: string | undefined): Promise<Session | null> {
  if (!id) return null;

  const result = await getDb().query(
    "select id, expires_at from sessions where id = $1 and expires_at > now()",
    [id],
  );

  return (result.rows[0] as Session | undefined) ?? null;
}

export async function deleteSession(id: string | undefined): Promise<void> {
  if (!id) return;
  await getDb().query("delete from sessions where id = $1", [id]);
}

