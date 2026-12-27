
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderMarkdown } from "../../../lib/markdown";
import { firstSentence, formatDate, getPost, listPosts } from "../../../lib/posts";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) return {};

  return {
    title: post.title,
    description: firstSentence(post.body),
  };
}

export function generateStaticParams() {
  return listPosts().map((post) => ({
    slug: post.slug,
  }));
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <main>
      <article>
        <h1>{post.title}</h1>
        <p>{formatDate(post.date)}</p>
        <div dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }} />
      </article>
    </main>
  );
}
