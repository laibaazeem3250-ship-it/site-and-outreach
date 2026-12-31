import { projects } from "../projects";

export default function Home() {
  return (
    <main>
      {/* YOUR TURN start home-hero */}
      <h1>BSCS Student and Aspiring Software Developer</h1>
      <p>
        I study at the University of Education. I built and published Café Amora,
        a responsive five-page café website, and a Java Paint desktop application.
      </p>
      <p>
        I&apos;m looking for mentorship and internship opportunities to grow
        through practical software projects.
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