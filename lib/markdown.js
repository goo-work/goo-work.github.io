import { marked } from "marked";
import hljs from "highlight.js";

marked.setOptions({
  langPrefix: "hljs language-",
  highlight(code, lang) {
    const language = hljs.getLanguage(lang) ? lang : "plaintext";
    return hljs.highlight(code, { language }).value;
  },
});

export function markdownToHtml(markdown) {
  return marked.parse(markdown || "");
}

/** URL에 쓸 수 있는 슬러그로 변환합니다. 한글은 그대로 두고 공백/특수문자만 처리합니다. */
export function slugify(value) {
  return (
    String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[^\w\-가-힣]+/g, "-")
      .replace(/-{2,}/g, "-")
      .replace(/^-+|-+$/g, "") || "post"
  );
}

/** 한글/영문이 섞인 글의 대략적인 소요 시간(분)을 추정합니다. */
export function readingTimeMinutes(text) {
  const chars = String(text || "").replace(/\s+/g, "").length;
  return Math.max(1, Math.round(chars / 500));
}

export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return `${d.getFullYear()}년 ${String(d.getMonth() + 1).padStart(2, "0")}월 ${String(
    d.getDate()
  ).padStart(2, "0")}일`;
}
