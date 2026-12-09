import { getProjects } from "@/lib/site";
import ProjectCard from "@/components/ProjectCard";

export const metadata = { title: "포트폴리오" };

export default function PortfolioPage() {
  const projects = getProjects();

  return (
    <>
      <section className="page-head">
        <p className="eyebrow">02 / THE WORKSHOP</p>
        <h1>프로젝트</h1>
        <div className="page-head-bottom"><p className="hero-desc">개인 프로젝트 목록</p><span>{String(projects.length).padStart(2, "0")} PROJECTS / 포트폴리오</span></div>
      </section>
      <div className="project-grid">
        {projects.length > 0 ? (
          projects.map((project, index) => <ProjectCard project={project} index={index} key={project.title} />)
        ) : (
          <p className="empty">등록된 프로젝트가 없습니다.</p>
        )}
      </div>
    </>
  );
}
