import Link from "next/link";
import { getSite, getFeaturedProjects, getProjects } from "@/lib/site";
import { getAllPosts, getAllTags } from "@/lib/posts";
import PostList from "@/components/PostList";
import ProjectCard from "@/components/ProjectCard";
import IntroHero from "@/components/IntroHero";

/*
 * 인트로 문구는 data/site.json 의 "intro" 에 있습니다.
 * 나머지(태그, 글 수, 최신 글, 갱신일)는 실제 콘텐츠에서 자동으로 채워집니다.
 *
 * 문구 대체안
 *   [타입 1] "STILL BUILDING"  / "잘 만드는 것보다, 계속 만드는 것"
 *            "WORK IN PROGRESS" / "고치는 중입니다, 늘 그랬듯이"
 *            "MADE BY HAND"     / "직접 만들고, 직접 적습니다"
 *   [타입 2] ["THINK","THEN MAKE"] / "생각보다 손이 먼저"
 *            ["SLOW","BUT MINE"]   / "느려도 내 속도로"
 *            ["NOTES ON","MAKING"] / "만들면서 남긴 것들"
 */

export default function HomePage() {
  const site = getSite();
  const allPosts = getAllPosts();
  const posts = allPosts.slice(0, 5);
  const featured = getFeaturedProjects();
  const intro = site.intro || {};

  // ---- 인트로에 넣을 실제 사이트 데이터 ----
  const tags = getAllTags();
  const projectCount = getProjects().length;
  const latestPost = allPosts[0];
  const oldestPost = allPosts[allPosts.length - 1];
  const startYear = oldestPost ? oldestPost.date.slice(0, 4) : String(new Date().getFullYear());
  const updated = latestPost ? latestPost.date.replace(/-/g, ".") : "";
  const topTags = tags.slice(0, 3).map((tag) => `#${tag.name}`);
  const latest = latestPost ? { title: latestPost.title, url: latestPost.url } : null;

  return (
    <>
      <IntroHero
        typeOne={{
          title: intro.titleOne,
          subKr: intro.subKr,
          tags: topTags.length > 0 ? topTags : undefined,
          footer: [site.title, `SINCE ${startYear}`],
          latest,
        }}
        typeTwo={{
          titleLines: intro.titleTwo,
          meta: [
            `글 ${allPosts.length}편`,
            `프로젝트 ${projectCount}개`,
            `태그 ${tags.length}개`,
          ],
          kicker: `${site.title} / est. ${startYear}`,
          flashWord: intro.flashWord,
          foot: [site.author, updated ? `UPDATED ${updated}` : `SINCE ${startYear}`],
          latest,
        }}
        typeThree={{
          titleLines: intro.titleThree,
          description: intro.descriptionThree,
          siteTitle: site.title,
          since: startYear,
          postCount: allPosts.length,
          latest,
        }}
        typeFour={{ latest, postCount: allPosts.length, projectCount }}
        typeFive={{
          siteTitle: site.title,
          latest,
          postCount: allPosts.length,
          projectCount,
        }}
      />

      <section className="hero-lead" id="journal">
        <div><p className="eyebrow">01 / FIELD NOTES</p>
        <h2>블로그 현황</h2></div>
        <div className="lead-note">
        
        <div className="journal-stats"><span><b>{allPosts.length}</b> 편의 기록</span><span><b>{projectCount}</b> 개의 프로젝트</span><Link href="/about/">소개 ↗</Link></div></div>
      </section>

      <section className="section">
        <div className="section-head">
          <div><p className="eyebrow">THE JOURNAL</p><h2>최근 글<span className="section-count">{String(allPosts.length).padStart(2, "0")}</span></h2></div>
          <Link className="see-all" href="/blog/">
            전체 보기 &rarr;
          </Link>
        </div>
        <PostList posts={posts} />
      </section>

      {featured.length > 0 && (
        <section className="section">
          <div className="section-head">
              <div><p className="eyebrow">02 / SELECTED WORK</p><h2>프로젝트</h2></div>
            <Link className="see-all" href="/portfolio/">
              전체 보기 &rarr;
            </Link>
          </div>
          <div className="project-grid">
            {featured.map((project, index) => (
              <ProjectCard project={project} index={index} key={project.title} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
