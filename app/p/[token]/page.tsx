import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import ProposalTracker from "../../../components/ProposalTracker";
import ProposalView from "../../../components/ProposalView";
import { afterResponse } from "../../../lib/after";
import { getDb } from "../../../lib/db";
import { classify } from "../../../lib/filter";
import { readProposal } from "../../../lib/proposals";
import { recordDropped, safeWrite } from "../../../lib/safe-write";
import { newToken } from "../../../lib/tokens";

type Recipient = { id: number; name: string; token: string; proposal_slug: string };

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

async function lookupRecipient(token: string): Promise<Recipient | null> {
  const result = await getDb().query(
    `select r.id, r.name, r.token, p.slug as proposal_slug
       from recipients r
       join proposals p on p.id = r.proposal_id
      where r.token = $1
      limit 1`,
    [token],
  );
  return (result.rows[0] as Recipient | undefined) ?? null;
}

function rewriteTrackedLinks(html: string, token: string): string {
  return html.replace(
    /href=(["'])\/go\/([a-z0-9-]+)\1/gi,
    (_match, quote: string, slug: string) =>
      `href=${quote}/go/${slug}?r=${encodeURIComponent(token)}${quote}`,
  );
}

export default async function ProposalPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const recipient = await lookupRecipient(token);
  if (!recipient) notFound();

  const proposal = readProposal(recipient.proposal_slug);
  if (!proposal) notFound();

  let visitKey: string | null = null;
  const requestHeaders = await headers();
  const verdict = await classify({ headers: requestHeaders, method: "GET" });

  if (!verdict.person) {
    if (verdict.reason === "owner" || verdict.reason === "prefetch" ||
        verdict.reason === "head" || verdict.reason === "empty-agent") {
      afterResponse(() => recordDropped("proposal", verdict.reason));
    } else if (verdict.reason === "robot") {
      visitKey = newToken();
      const key = visitKey;
      afterResponse(() =>
        safeWrite("proposal", async () => {
          await getDb().query(
            "insert into proposal_visits (recipient_id, visit_key) values ($1, $2)",
            [recipient.id, key],
          );
        }).then(() => undefined),
      );
    }
  } else {
    visitKey = newToken();
    const key = visitKey;
    afterResponse(() =>
      safeWrite("proposal", async () => {
        await getDb().query(
          "insert into proposal_visits (recipient_id, visit_key) values ($1, $2)",
          [recipient.id, key],
        );
        }).then(() => undefined),
    );
  }

  return (
    <ProposalView proposal={proposal} rewrite={(html) => rewriteTrackedLinks(html, token)}>
      <ProposalTracker visitKey={visitKey} />
    </ProposalView>
  );
}