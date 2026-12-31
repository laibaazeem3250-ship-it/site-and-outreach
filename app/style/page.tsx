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
<section aria-labelledby="hierarchy-heading">
        <h2 id="hierarchy-heading" style={{ fontSize: "var(--size-2)" }}>Visual hierarchy and three questions</h2>
        <p>My visual hierarchy helps visitors understand who I am, what I have built and how to contact me. Each page has one main heading, followed by supporting information in a clear reading order.</p>
        <h3>Home page: five prominent elements</h3>
        <ol>
          <li>Page heading: identifies me as a BSCS student and aspiring software developer.</li>
          <li>Introduction: summarises my Cafe Amora and Java Paint projects.</li>
          <li>Opportunity statement: explains that I am looking for mentorship and internships.</li>
          <li>Email link: gives visitors a direct way to contact me.</li>
          <li>Projects heading and project entries: lead visitors to evidence of my practical work.</li>
        </ol>
        <h3>About page: five prominent elements</h3>
        <ol>
          <li>Page heading: clearly identifies the About page.</li>
          <li>Student introduction: gives visitors my educational context.</li>
          <li>Cafe Amora story: explains my first website project and its technologies.</li>
          <li>Navigation challenge: describes a real problem I worked to improve.</li>
          <li>Contact link: provides a next step for interested visitors.</li>
        </ol>
        <h3>Newest article: five prominent elements</h3>
        <ol>
          <li>Article title: tells readers the subject immediately.</li>
          <li>Opening paragraph: introduces the navigation problem and project context.</li>
          <li>Section headings: divide the article into understandable topics.</li>
          <li>Project examples: explain the five pages and the use of HTML, CSS and JavaScript.</li>
          <li>Published project screenshots and project link: provide visual and practical evidence.</li>
        </ol>
        <h3>Three questions</h3>
        <ol>
          <li>Who am I? A BSCS student at the University of Education.</li>
          <li>What have I built? Cafe Amora and a Java Paint desktop application.</li>
          <li>What can visitors do next? Explore my projects, read my writing or contact me.</li>
        </ol>
        <p>I use one clear h1 per page, larger headings for the main subject, smaller headings for supporting sections, and consistent spacing to guide the reader.</p>
      </section>
    </main>
  );
}