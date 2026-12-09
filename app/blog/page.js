import { getAllPosts, getAllTags } from "@/lib/posts";
import PostList from "@/components/PostList";
import TagFilter from "@/components/TagFilter";

export const metadata = { title: "블로그" };

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">01 / THE JOURNAL</p>
        <h1>블로그</h1>
        <div className="page-head-bottom"><p className="hero-desc">만든 것 · 막힌 것 · 푼 방법</p><span>{String(posts.length).padStart(2, "0")} ENTRIES / 블로그</span></div>
      </section>
      <TagFilter tags={tags} activeTagSlug={null} />
      <PostList posts={posts} />
    </>
  );
}
