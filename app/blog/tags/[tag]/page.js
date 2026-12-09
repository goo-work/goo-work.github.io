import { getAllTags, getPostsByTagSlug, getTagNameBySlug } from "@/lib/posts";
import PostList from "@/components/PostList";
import TagFilter from "@/components/TagFilter";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag: tag.slug }));
}

export async function generateMetadata({ params }) {
  const { tag: rawTag } = await params;
  const tag = decodeURIComponent(rawTag);
  const name = getTagNameBySlug(tag);
  return { title: `#${name}` };
}

export default async function TagPage({ params }) {
  const { tag: rawTag } = await params;
  const tag = decodeURIComponent(rawTag);
  const tags = getAllTags();
  if (!tags.some((item) => item.slug === tag)) notFound();
  const posts = getPostsByTagSlug(tag);
  const tagName = getTagNameBySlug(tag);

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">THE JOURNAL / FILTERED NOTES</p>
        <h1>On <em>{tagName}.</em></h1>
        <p className="hero-desc">
          태그: <strong>{tagName}</strong>
        </p>
      </section>
      <TagFilter tags={tags} activeTagSlug={tag} />
      <PostList posts={posts} />
    </>
  );
}
