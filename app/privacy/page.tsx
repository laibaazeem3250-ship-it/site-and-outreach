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
          The private dashboard uses a session cookie for owner login. The
          cookie is HttpOnly and is used only to protect dashboard access.
          Sessions expire after 30 days. Proposal links also record fetched
          visits, whether a person opens a proposal, visible time, sections
          seen, and clicks on tracked project links. Reach-outs record the
          selected recipient, channel, note, and send time.
        </p>
        <p>
          The database tables used by the site include views, dropped,
          proposals, recipients, proposal visits, clicks, reach-outs, and
          sessions. Filtered requests such as bots and prefetches may be
          counted as dropped events, but are not treated as genuine visits.
        </p>
        <p>
          Analytics and proposal event records are retained for up to 12
          months, then removed according to the site's retention process.
          Session records expire after their login period. Information is
          used to understand portfolio traffic and follow up on outreach; it
          is not sold.
        </p>
      </PrivacyStored>
    </main>
  );
}