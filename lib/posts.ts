
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

// A date is text when it is quoted in the frontmatter and a Date when it is not.
export type Post = {
  slug: string;
  title: string;
  date: string | Date;
  draft: boolean;
  body: string;
};

function postsDir(): string {
  return process.env.POSTS_DIR ?? path.join(process.cwd(), "content", "posts");
}

// Reads every Markdown file in the posts folder.
export function readAllPosts(): Post[] {
  const dir = postsDir();
  if (!fs.existsSync(/* turbopackIgnore: true */ dir)) return [];
  return fs
    .readdirSync(/* turbopackIgnore: true */ dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(/* turbopackIgnore: true */ dir, file), "utf8")
      );
      return {
        slug: file.replace(/\.md$/, ""),
        title: typeof data.title === "string" ? data.title : file.replace(/\.md$/, ""),
        date: (data.date as string | Date | undefined) ?? "",
        draft: data.draft === true,
        body: content,
      };
    });
}

export function timeOf(date: string | Date): number {
  return new Date(date).getTime();
}

// The list the blog index, article page and generateStaticParams all use.
export function listPosts(): Post[] {
  let posts = readAllPosts();

  // Hide drafts in production.
  posts = posts.filter(
    (post) => !(process.env.NODE_ENV === "production" && post.draft)
  );

  // Sort newest posts first.
  posts.sort(
    (a, b) => timeOf(b.date) - timeOf(a.date)
  );

  return posts;
}

export function getPost(slug: string): Post | undefined {
  return listPosts().find((post) => post.slug === slug);
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

// The first sentence of a post body.
export function firstSentence(body: string): string {
  const text = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#+\s.*$/gm, " ")
    .replace(/[*_`>#\[\]()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const match = text.match(/^(.+?[.!?])(\s|$)/);
  return (match ? match[1] : text).slice(0, 200);
}
