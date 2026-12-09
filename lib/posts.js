import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { markdownToHtml, slugify, readingTimeMinutes, formatDate } from "./markdown";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const CONTENT_DIR = path.join(process.cwd(), "content");

function readPostFile(filename) {
  const fullPath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const stem = filename.replace(/\.md$/, "");
  const dateMatch = stem.match(/^(\d{4}-\d{2}-\d{2})/);
  const date = data.date
    ? new Date(data.date).toISOString().slice(0, 10)
    : dateMatch
    ? dateMatch[1]
    : new Date().toISOString().slice(0, 10);

  const rawSlug = data.slug || stem.replace(/^\d{4}-\d{2}-\d{2}-/, "");
  const slug = slugify(rawSlug);
  const tags = Array.isArray(data.tags) ? data.tags : data.tags ? [data.tags] : [];

  return {
    slug,
    title: data.title || stem,
    date,
    dateStr: formatDate(date),
    tags,
    description: data.description || "",
    draft: Boolean(data.draft),
    html: markdownToHtml(content),
    readingTime: readingTimeMinutes(content),
    url: `/blog/${slug}/`,
  };
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const filenames = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));
  const posts = filenames.map(readPostFile).filter((p) => !p.draft);
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  return posts;
}

export function getPostBySlug(slug) {
  return getAllPosts().find((p) => p.slug === slug) || null;
}

export function getAdjacentPosts(slug) {
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  return {
    // posts는 최신순 정렬이므로, 다음 인덱스가 더 오래된 글, 이전 인덱스가 더 최신 글.
    prevPost: idx >= 0 && idx + 1 < posts.length ? posts[idx + 1] : null,
    nextPost: idx > 0 ? posts[idx - 1] : null,
  };
}

export function getAllTags() {
  const posts = getAllPosts();
  const counts = new Map();
  for (const post of posts) {
    for (const tag of post.tags) {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, slug: slugify(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getPostsByTagSlug(tagSlug) {
  const posts = getAllPosts();
  return posts.filter((p) => p.tags.some((t) => slugify(t) === tagSlug));
}

export function getTagNameBySlug(tagSlug) {
  const tag = getAllTags().find((t) => t.slug === tagSlug);
  return tag ? tag.name : tagSlug;
}

export function getPage(name) {
  const fullPath = path.join(CONTENT_DIR, `${name}.md`);
  if (!fs.existsSync(fullPath)) {
    return { title: name, html: "" };
  }
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return {
    title: data.title || name,
    html: markdownToHtml(content),
  };
}
