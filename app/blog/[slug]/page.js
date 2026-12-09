import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug, getAdjacentPosts } from "@/lib/posts";
import { slugify } from "@/lib/markdown";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: "article", title: post.title, description: post.description, images: ["/images/intro-landscape.jpg"] },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { prevPost, nextPost } = getAdjacentPosts(slug);

  return (
    <article className="post">
      <header className="post-header">
        <Link className="eyebrow back-link" href="/blog/">← THE JOURNAL / 모든 기록</Link>
        <h1>{post.title}</h1>
        <p className="post-meta">
          {post.dateStr} · {post.readingTime}분 소요
          {post.tags.map((tag) => (
            <Link className="tag" href={`/blog/tags/${slugify(tag)}/`} key={tag}>
              {tag}
            </Link>
          ))}
        </p>
      </header>

      <div className="post-content" dangerouslySetInnerHTML={{ __html: post.html }} />

      <nav className="post-nav" aria-label="이전 글과 다음 글">
        {prevPost ? (
          <Link className="prev" href={prevPost.url}>
            &larr; {prevPost.title}
          </Link>
        ) : (
          <span />
        )}
        {nextPost && (
          <Link className="next" href={nextPost.url}>
            {nextPost.title} &rarr;
          </Link>
        )}
      </nav>
    </article>
  );
}
