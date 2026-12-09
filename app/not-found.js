import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head not-found">
      <p className="eyebrow">404 / OUT OF ORBIT</p>
      <h1>404</h1>
      <p className="hero-desc">페이지를 찾을 수 없습니다.</p>
      <p>
        <Link href="/">홈으로 돌아가기</Link>
      </p>
    </section>
  );
}
