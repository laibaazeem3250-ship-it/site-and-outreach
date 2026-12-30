export const metadata = { title: "About" };

export default function About() {
  return (
    <main>
      <div className="about-text">
        <h1>About</h1>
        <p>
          I am a BSCS student at the University of Education. During my first
          semester, I built Cafe Amora, a five-page cafe website using HTML,
          CSS and JavaScript.
        </p>
        <p>
          One challenge was keeping navigation consistent across Home, About,
          Menu, Gallery and Contact. I improved the page structure and CSS so
          visitors could move through the website more clearly.
        </p>
        <p>
          Publishing Cafe Amora on GitHub Pages gave me confidence to keep
          building. I later created a Java Swing Paint application with
          drawing, erasing, shape tools and image saving.
        </p>
        <p>
          I enjoy learning by building practical projects and am looking for
          mentorship and internship opportunities to develop my skills.
        </p>
        <p><a href="mailto:laibaazeem3250@gmail.com">Contact me</a></p>
      </div>
    </main>
  );
}