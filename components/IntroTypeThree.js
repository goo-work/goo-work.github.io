import Link from "next/link";

// Type 03 — an observatory for small thoughts. CSS owns the entrance timeline.
export default function IntroTypeThree({
  titleLines = ["Code.", "Projects & notes."],
  description = "개발 기록과 개인 프로젝트",
  since = "2026",
  postCount = 0,
  latest = null,
}) {
  return (
    <section className="intro3" aria-label="생각의 관측소">
      <div className="t3-grid" aria-hidden="true" />
      <div className="t3-orbit" aria-hidden="true">
        <div className="t3-orbit-inner" />
        <div className="t3-axis" />
        <span className="t3-planet" />
        <span className="t3-coordinate">THOUGHT NO. {String(postCount).padStart(3, "0")}</span>
      </div>
      <div className="t3-content">
        <p className="t3-eyebrow"><span /> PERSONAL BLOG</p>
        <h1 className="t3-title">
          {titleLines.map((line, index) => (
            <span key={`${line}-${index}`}><b style={{ animationDelay: `${0.65 + index * 0.22}s` }}>{line}</b></span>
          ))}
        </h1>
        <p className="t3-description">{description}</p>
        <Link className="t3-link" href={latest?.url || "/blog/"}>
          <span className="t3-link-icon" aria-hidden="true">↗</span>
          <span><small>{latest ? "LATEST ENTRY / 최신 글" : "BLOG / 글 목록"}</small><strong>{latest?.title || "글 목록 보기"}</strong></span>
        </Link>
      </div>
      <div className="t3-bottom">
        <span>CODE / PROJECTS / NOTES</span>
        <span className="t3-edition">SINCE {since}</span>
        <a href="#journal">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
      </div>
    </section>
  );
}
