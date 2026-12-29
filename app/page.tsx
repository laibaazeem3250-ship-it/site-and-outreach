
import { projects } from "../projects";

export default function Home() {
  return (
    <main>
      {/* YOUR TURN start home-hero */}
      <h1>
        I&apos;m a BSCS student at the University of Education, and I&apos;ve built and
        published Cafe Amora, a responsive multi-page café website.
      </h1>
      <p>
        I&apos;m looking for mentorship and internship opportunities to grow as a
        developer through practical software projects.
      </p>
     <a href="mailto:laibaazeem3250@gmail.com">laibaazeem3250@gmail.com</a>
      {/* YOUR TURN end home-hero */}
   <h2>Projects</h2>
<ul>
  {projects.map((p) => (
    <li key={p.title}>
      <h3>{p.title}</h3>
      <p>{p.what}</p>
      <p>{p.why}</p>
      <p>{p.result}</p>
      {p.link ? (
        <a href={p.link}>Open {p.title}</a>
      ) : (
        <p>{p.noLinkReason}</p>
      )}
    </li>
  ))}
</ul>
    </main>
  );
} 
