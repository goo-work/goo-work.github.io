import Link from "next/link";

export default function ProjectCard({ project, index = 0 }) {
  const hasImage = project.image && !project.image.includes("project-placeholder");
  return (
    <article className="project-card">
      <div className={`project-art art-${index % 3}${hasImage ? " has-image" : ""}`} aria-hidden="true">
        {hasImage ? <img src={project.image} alt="" loading="lazy" /> : <div className="project-geometry"><i /><i /><i /></div>}
        <span>EXPERIMENT / {String(index + 1).padStart(2, "0")}</span>
        <b>{project.tags?.[0] || "IDEA"}</b>
      </div>
      <div className="project-card-body">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      {project.tags?.length > 0 && (
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="project-links">
        {project.postSlug && <Link href={`/blog/${project.postSlug}/`}>만든 이야기</Link>}
        {project.demoUrl && (
          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
            데모
          </a>
        )}
        {project.repoUrl && (
          <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
            코드
          </a>
        )}
      </div>
      </div>
    </article>
  );
}
