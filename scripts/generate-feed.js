/**
 * `next build` 이후 자동 실행되는 후처리 스크립트 (package.json의 "postbuild").
 * out/ 폴더에 feed.xml, sitemap.xml을 생성합니다.
 */
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");
const POSTS_DIR = path.join(ROOT, "content", "posts");
const site = require(path.join(ROOT, "data", "site.json"));

function slugify(value) {
  return (
    String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[^\w\-가-힣]+/g, "-")
      .replace(/-{2,}/g, "-")
      .replace(/^-+|-+$/g, "") || "post"
  );
}

function loadPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const filenames = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  const posts = filenames.map((filename) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, filename), "utf8");
    const { data } = matter(raw);
    const stem = filename.replace(/\.md$/, "");
    const dateMatch = stem.match(/^(\d{4}-\d{2}-\d{2})/);
    const date = data.date
      ? new Date(data.date).toISOString().slice(0, 10)
      : dateMatch
      ? dateMatch[1]
      : new Date().toISOString().slice(0, 10);
    const rawSlug = data.slug || stem.replace(/^\d{4}-\d{2}-\d{2}-/, "");
    return {
      slug: slugify(rawSlug),
      title: data.title || stem,
      date,
      description: data.description || "",
      tags: Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [],
      draft: Boolean(data.draft),
    };
  });
  return posts
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function xmlEscape(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function rfc822(dateStr) {
  return new Date(`${dateStr}T00:00:00Z`).toUTCString().replace("GMT", "+0000");
}

function buildRss(posts) {
  const base = (site.baseUrl || "").replace(/\/$/, "") + (site.basePath || "");
  const items = posts
    .slice(0, 20)
    .map((p) => {
      const link = `${base}/blog/${p.slug}/`;
      return `    <item>
      <title>${xmlEscape(p.title)}</title>
      <link>${xmlEscape(link)}</link>
      <guid>${xmlEscape(link)}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${xmlEscape(p.description)}</description>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${xmlEscape(site.title)}</title>
    <link>${xmlEscape(base + "/")}</link>
    <description>${xmlEscape(site.description)}</description>
    <language>${site.language || "ko"}</language>
${items}
  </channel>
</rss>
`;
}

function buildSitemap(posts) {
  const base = (site.baseUrl || "").replace(/\/$/, "") + (site.basePath || "");
  const tagSlugs = Array.from(new Set(posts.flatMap((p) => p.tags.map((t) => slugify(t)))));
  const urls = [
    "/",
    "/blog/",
    "/portfolio/",
    "/about/",
    ...posts.map((p) => `/blog/${p.slug}/`),
    ...tagSlugs.map((t) => `/blog/tags/${t}/`),
  ];
  const entries = urls.map((u) => `  <url><loc>${xmlEscape(base + u)}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function main() {
  if (!fs.existsSync(OUT_DIR)) {
    console.warn("out/ 폴더가 없어서 feed/sitemap 생성을 건너뜁니다. 먼저 `next build`를 실행하세요.");
    return;
  }
  const posts = loadPosts();
  fs.writeFileSync(path.join(OUT_DIR, "feed.xml"), buildRss(posts), "utf8");
  fs.writeFileSync(path.join(OUT_DIR, "sitemap.xml"), buildSitemap(posts), "utf8");
  fs.writeFileSync(path.join(OUT_DIR, ".nojekyll"), "");
  console.log(`feed.xml / sitemap.xml 생성 완료 (글 ${posts.length}개)`);
}

main();
