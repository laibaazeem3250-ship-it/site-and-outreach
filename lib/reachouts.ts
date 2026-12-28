import type { Db } from "./db";
import { CHANNELS, NOTE_MAX_CHARACTERS } from "./constants";

export type Channel = (typeof CHANNELS)[number];
export type ReachoutInput = { recipientId?: unknown; channel?: unknown; note?: unknown };
export type ReachoutValue = { recipientId: number; channel: Channel; note: string | null };
export type Validation = { ok: true; value: ReachoutValue } | { ok: false; error: string };

export async function validateReachout(db: Db, input: ReachoutInput): Promise<Validation> {
  const recipientId = typeof input.recipientId === "number"
    ? input.recipientId
    : typeof input.recipientId === "string" && input.recipientId.trim() !== ""
      ? Number(input.recipientId)
      : NaN;

  if (!Number.isSafeInteger(recipientId) || recipientId <= 0) {
    return { ok: false, error: "Choose a valid recipient." };
  }
  if (typeof input.channel !== "string" || !CHANNELS.includes(input.channel as Channel)) {
    return { ok: false, error: "Choose a valid channel: linkedin, email, whatsapp or other." };
  }

  let note: string | null = null;
  if (input.note !== undefined && input.note !== null) {
    if (typeof input.note !== "string") return { ok: false, error: "The note must be text." };
    if (input.note.length > NOTE_MAX_CHARACTERS) {
      return { ok: false, error: `The note must be ${NOTE_MAX_CHARACTERS} characters or fewer.` };
    }
    note = input.note;
  }

  const recipient = await db.query("select id from recipients where id = $1 limit 1", [recipientId]);
  if (!recipient.rows[0]) return { ok: false, error: "That recipient does not exist." };

  return { ok: true, value: { recipientId, channel: input.channel as Channel, note } };
}

export async function createReachout(db: Db, value: ReachoutValue): Promise<number> {
  const result = await db.query(
    "insert into reachouts (recipient_id, channel, note) values ($1, $2, $3) returning id",
    [value.recipientId, value.channel, value.note],
  );
  return Number(result.rows[0].id);
}

export async function listRecipients(db: Db): Promise<{ id: number; name: string; token: string }[]> {
  const result = await db.query(
    "select id, name, token from recipients order by created_at desc, id desc",
  );
  return result.rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    token: String(row.token),
  }));
}

export async function listRecentReachouts(db: Db): Promise<{ id: number; name: string; channel: string; sent_at: string | Date }[]> {
  const result = await db.query(
    `select r.id, p.name, r.channel, r.sent_at
     from reachouts r
     join recipients p on p.id = r.recipient_id
     order by r.sent_at desc, r.id desc
     limit 10`,
  );
  return result.rows.map((row) => ({
    id: Number(row.id),
    name: String(row.name),
    channel: String(row.channel),
    sent_at: row.sent_at,
  }));
}
