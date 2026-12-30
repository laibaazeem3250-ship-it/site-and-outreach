export type Project = {
  title: string;
  what: string;
  why: string;
  result: string;
  link: string | null;
  noLinkReason: string | null;
};

// YOUR TURN start projects-data
// Chapter 3.4. Move your project write-ups here from content/site.md, field by field.
export const projects: Project[] = [
  {
    title: "Cafe Amora â€” Responsive CafÃ© Website",
    what: "A multi-page cafÃ© website built with HTML, CSS and JavaScript. It includes Home, About, Menu, Gallery and Contact pages.",
    why: "I built it as a first-semester project to practise front-end development and apply my programming fundamentals to a complete website.",
    result: "I created a responsive website with an image gallery and contact page and published it using GitHub Pages.",
    link: "/go/cafe-amora",
    noLinkReason: null,
  },
  {
    title: "Java Paint App â€” Desktop Drawing Application",
    what: "A desktop drawing application developed using Java Swing and Graphics2D.",
    why: "I wanted to practise Java GUI development, object-oriented programming and event handling by building an interactive application.",
    result: "The application includes freehand drawing, an eraser, line and shape tools, a colour picker, a brush-size slider, canvas clearing and saving drawings as images.",
    link: "/go/java-paint-app",
    noLinkReason: null,
  },
];
// YOUR TURN end projects-data
