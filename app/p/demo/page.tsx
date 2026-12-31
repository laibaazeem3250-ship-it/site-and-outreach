import type { Metadata } from "next";
import ProposalView from "../../../components/ProposalView";
import { readProposal } from "../../../lib/proposals";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function DemoProposal() {
  const proposal = readProposal("demo");

  if (!proposal) {
    return <main><h1>Demo</h1><p data-recording-note>This is a demo. Nothing is recorded.</p></main>;
  }

  return (
    <ProposalView proposal={proposal} rewrite={(html) => html} showRecordingNote={false}>
      <p data-recording-note>
        This is a demonstration proposal. No visits, opens, or clicks are recorded.
      </p>
    </ProposalView>
  );
}

