import PrivacyStored from "../../components/PrivacyStored";

export const metadata = { title: "Privacy" };

export default function Privacy() {
  return (
    <main>
      <h1>Privacy</h1>
      <PrivacyStored>
        <p>
          This site stores basic analytics so its owner can understand how the
          portfolio is used. Page views may include the page path, referrer
          host, device category, and a daily visitor identifier. The daily
          identifier is designed to count visitors without keeping a name.
        </p>
        <p>
          The private dashboard uses an HttpOnly session cookie for owner
          login. Session records contain an identifier, creation time and
          expiry time. Sessions are deleted after expiry. Proposal links store
          proposal and recipient records, and proposal visits can record
          fetched time, opened time, visible seconds and sections seen. Tracked
          clicks record the link slug, time and optional recipient. Reach-outs
          record the recipient, channel, note and send time.
        </p>
        <p>
          The database tables are views, dropped, sessions, proposals,
          recipients, proposal_visits, clicks and reachouts. Filtered requests
          such as bots and prefetches may be counted in dropped, but are not
          treated as genuine visits. The site does not store a visitor&apos;s name
          as part of the daily visitor identifier.
        </p>
        <p>
          The retention process deletes views, dropped, proposal_visits,
          clicks and reachouts older than 12 months. Expired sessions are
          deleted separately. The current retention script does not delete
          proposals or recipients. Information is used to understand
          portfolio traffic and follow up on outreach; it is not sold.
        </p>
      </PrivacyStored>
    </main>
  );
}
