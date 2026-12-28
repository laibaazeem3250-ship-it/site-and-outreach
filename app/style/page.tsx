import VarChip from "../../components/VarChip";

export const metadata = { title: "Style" };

const SIZES = ["--size--1", "--size-0", "--size-1", "--size-2", "--size-3"];
const SPACES = ["--space-1", "--space-2", "--space-3", "--space-4", "--space-5", "--space-6", "--space-7"];
const COLOURS = ["--bg", "--ink", "--muted", "--accent"];
const OTHER = ["--measure", "--leading", "--border-width", "--focus-width", "--font-body"];

// YOUR TURN start decisions
// Chapter 2.13. Write your four decisions. Each has a choice, a reason and what you rejected.

const decisions: { title: string; choice: string; reason: string; rejected: string }[] = [
  {
    title: "Type",
    choice: "Inter with regular (400) and bold (700) weights.",
    reason: "I chose one clear, readable typeface to keep the portfolio consistent.",
    rejected: "Using multiple typefaces because they could make the design inconsistent.",
  },
  {
    title: "Space",
    choice: "Seven spacing variables from --space-1 to --space-7.",
    reason: "A consistent spacing scale makes the layout organised and easier to read.",
    rejected: "Choosing random spacing values for individual elements.",
  },
  {
    title: "Colour",
    choice: "Palette A: Green paper.",
    reason: "The dark text and green accent provide clear contrast against the light background.",
    rejected: "Using many bright colours that could distract visitors.",
  },
  {
  title: "A thing only I would have",
  choice: "My project story: I faced navigation issues because some links did not work as expected.",
  reason: "This is a real experience from my Cafe Amora project. It gives visitors specific evidence of how I solve problems.",
  rejected: "Generic claims that do not show my actual work.",
},
];

// YOUR TURN end decisions

export default function StylePage() {
  return (
    <main style={{ fontSize: "var(--size-0)" }}>
     <h1 style={{ fontSize: "var(--size-3)" }}>Style</h1>
      <p style={{ fontSize: "var(--size-0)" }}>Every variable this site is built from, shown as it is used. A red chip says a value is missing.</p>

      <section aria-labelledby="sizes-heading">
        <h2 id="sizes-heading" style={{ fontSize: "var(--size-2)" }}>Sizes</h2>
        {SIZES.map((name) => (
          <div key={name} style={{ fontSize: `var(${name})` }}>
            <VarChip name={name} />
          </div>
        ))}
      </section>

      <section aria-labelledby="space-heading">
        <h2 id="space-heading" style={{ fontSize: "var(--size-2)" }}>Spacing</h2>
        {SPACES.map((name) => (
          <div key={name} className="space-row">
            <VarChip name={name} />
            <div className="space-bar" style={{ width: `var(${name})` }} />
          </div>
        ))}
      </section>

      <section aria-labelledby="colour-heading">
        <h2 id="colour-heading" style={{ fontSize: "var(--size-2)" }}>Colour</h2>
        {COLOURS.map((name) => (
          <div key={name} className="swatch-row">
            <div className="swatch" style={{ background: `var(${name})` }} />
            <VarChip name={name} />
          </div>
        ))}
      </section>

      <section aria-labelledby="other-heading">
        <h2 id="other-heading" style={{ fontSize: "var(--size-2)" }}>Width, line height, borders and typeface</h2>
        {OTHER.map((name) => (
          <p key={name} style={{ fontSize: "var(--size-0)" }}>
            <VarChip name={name} />
          </p>
        ))}
      </section> 

      <section aria-labelledby="decisions-heading">
        <h2 id="decisions-heading" style={{ fontSize: "var(--size-2)" }}>Four decisions</h2>
        {decisions.map((decision) => (
          <article key={decision.title} className="card" data-decision>
            <h3 style={{ fontSize: "var(--size-1)" }}>{decision.title}</h3>
            <p>
              <span className="label" style={{ fontSize: "inherit" }}>Choice</span> {decision.choice}
            </p>
            <p>
              <span className="label" style={{ fontSize: "inherit" }}>Reason</span> {decision.reason}
            </p>
            <p>
              <span className="label" style={{ fontSize: "inherit" }}>Rejected</span> {decision.rejected}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}




