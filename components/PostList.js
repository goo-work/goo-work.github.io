import Link from "next/link";

export default function PostList({ posts }) {
  if (!posts || posts.length === 0) {
    return <p className="empty">아직 작성된 글이 없어요.</p>;
  }

  return (
    <ul className="post-list">
      {posts.map((post, index) => (
        <li className="post-item" key={post.slug}>
          <Link className="post-item-link" href={post.url}>
            <span className="post-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className="post-item-body">
            <span className="post-item-title">{post.title}</span>
            <span className="post-item-meta">
              {post.dateStr}
              {post.tags.length > 0 ? ` · ${post.tags.join(", ")}` : ""}
            </span>
            {post.description && <span className="post-item-desc">{post.description}</span>}
            </span>
            <span className="post-read" aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
