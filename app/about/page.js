import { getPage } from "@/lib/posts";

export const metadata = { title: "소개" };

export default function AboutPage() {
  const page = getPage("about");

  return (
    <article className="post about-page">
      <header className="page-head">
        <p className="eyebrow">03 / BEHIND THE NOTES</p>
        <h1>소개</h1>
        <p className="hero-desc">프로필과 연락처</p>
      </header>
      
      <div className="post-content" dangerouslySetInnerHTML={{ __html: page.html }} />
    </article>
  );
}
