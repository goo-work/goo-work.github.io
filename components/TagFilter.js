import Link from "next/link";

export default function TagFilter({ tags, activeTagSlug }) {
  if (!tags || tags.length === 0) return null;

  return (
    <nav className="tag-filter" aria-label="글 태그 필터">
      <Link href="/blog/" aria-current={!activeTagSlug ? "page" : undefined} className={`tag${!activeTagSlug ? " active" : ""}`}>
        전체
      </Link>
      {tags.map((tag) => (
        <Link
          key={tag.slug}
          href={`/blog/tags/${tag.slug}/`}
          className={`tag${activeTagSlug === tag.slug ? " active" : ""}`}
          aria-current={activeTagSlug === tag.slug ? "page" : undefined}
        >
          {tag.name} ({tag.count})
        </Link>
      ))}
    </nav>
  );
}
