import siteData from "@/data/site.json";
import portfolioData from "@/data/portfolio.json";

export function getSite() {
  return siteData;
}

export function getProjects() {

  return (portfolioData.projects || []).filter((p) => !p.hidden);
}

export function getFeaturedProjects() {
  const projects = getProjects();
  const featured = projects.filter((p) => p.featured);
  return featured.length > 0 ? featured : projects.slice(0, 3);
}
