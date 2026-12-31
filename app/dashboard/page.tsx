import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  BarsPanel,
  ClicksPanel,
  FilteredTile,
  FunnelPanel,
  ProposalsPanel,
  TablePanel,
  TrafficPanel,
} from "../../components/Panels";
import LogoutButton from "../../components/LogoutButton";
import ReachoutForm from "../../components/ReachoutForm";
import { getDb } from "../../lib/db";
import { defaultRange } from "../../lib/range";
import { listRecentReachouts, listRecipients } from "../../lib/reachouts";
import { readSession } from "../../lib/session";
import { siteUrl } from "../../lib/site-url";
import { links } from "../../links";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard", robots: { index: false, follow: false } };

export default async function Dashboard() {
  const cookieStore = await cookies();
  const session = await readSession(cookieStore.get("session")?.value);
  if (!session) redirect("/login");

  const range = defaultRange();
  const db = getDb();
  const [recipients, recent] = await Promise.all([
    listRecipients(db).catch(() => []),
    listRecentReachouts(db).catch(() => []),
  ]);

  return (
    <main className="wide">
      <h1>Dashboard</h1>
      <LogoutButton />
      <section>
        <h2>Traffic filters</h2>
        <FilteredTile range={range} />
      </section>


      <section>
        <h2>Outreach</h2>
        {recent.length === 0 ? <p>No reach-outs logged yet.</p> : (
          <table>
            <thead><tr><th>Recipient</th><th>Channel</th><th>Sent</th></tr></thead>
            <tbody>
              {recent.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.channel}</td>
                  <td>{item.sent_at instanceof Date ? item.sent_at.toLocaleString() : item.sent_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section>
        <h2>Log a reach-out</h2>
        <ReachoutForm
          recipients={recipients}
          linkSlugs={Object.keys(links)}
          baseUrl={siteUrl()}
        />
      </section>

      <section>
        <h2>Traffic</h2>
        <TrafficPanel range={range} />
        <TablePanel id="views-per-day" route="views-per-day" question="How many views were recorded each day?" columns={[{ key: "day", label: "Day" }, { key: "views", label: "Views" }]} range={range} />
        <TablePanel id="visitors-per-day" route="visitors-per-day" question="How many visitors were counted each day?" columns={[{ key: "day", label: "Day" }, { key: "visitors", label: "Visitors" }]} range={range} />
        <BarsPanel id="top-pages" route="top-pages" question="Which pages were viewed most?" labelKey="path" range={range} />
        <BarsPanel id="referrers" route="referrers" question="Where did visitors come from?" labelKey="referrer" range={range} />
        <TablePanel id="blog-reads" route="blog-reads" question="Which blog posts were read?" columns={[{ key: "path", label: "Post" }, { key: "views", label: "Reads" }]} range={range} />
      </section>

      <section>
        <h2>Proposals and outreach results</h2>
        <ProposalsPanel range={range} />
        <ClicksPanel range={range} />
        <FunnelPanel range={range} />
      </section>

      <p>Range: {range.from} to {range.to}. Days are measured in UTC. Visitors counted across days are visitor-days, not unique people.</p>
    </main>
  );
}
