import PrivacyStored from "../../components/PrivacyStored";

export const metadata = { title: "Privacy" };

export default function Privacy() {
  return (
    <main>
      <h1>Privacy</h1>
      <PrivacyStored>
        <p>
          This site stores basic analytics so its owner can understand how the
          portfolio is used. The views table stores id, at, path,
          referrer_host, visitor and device. The visitor field contains a
          daily visitor identifier. Raw IP addresses are not stored, and
          visitors are not given analytics cookies.
        </p>
        <p>
          Filtered requests are recorded in the dropped table using id, at,
          surface and reason. This helps distinguish requests such as robots,
          empty user agents, prefetches, HEAD requests and owner traffic from
          genuine visitor activity.
        </p>
        <p>
          The private dashboard uses an HttpOnly session cookie for owner
          login. The sessions table stores id, created_at and expires_at.
          The cookie is used for the owner&apos;s login, not visitor analytics.
          The session cookie expires after 30 days. Session records are deleted after expiry, so the login session
          ends at its recorded expiry time.
        </p>
        <p>
          The proposals table stores id, slug and title. The recipients table
          stores id, proposal_id, name, token and created_at. The
          proposal visits (proposal_visits) table stores id, recipient_id, visit_key, fetched_at,
          opened_at, visible_seconds and sections_seen. A fetched request does
          not automatically count as a human open.
        </p>
        <p>
          The clicks table stores id, at, slug and recipient_id. The
          reach-outs (reachouts) table stores id, sent_at, recipient_id, channel and note.
          These records support tracked links and outreach history.
        </p>
        <p>
          The retention process deletes views, dropped, proposal_visits,
          clicks and reachouts older than 12 months. Expired sessions are
          deleted separately. The current retention script does not delete
          proposals or recipients. Information is used to understand portfolio
          traffic and follow up on outreach; it is not sold.
        </p>
      </PrivacyStored>
    </main>
  );
}

