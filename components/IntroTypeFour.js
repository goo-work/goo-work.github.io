import Link from "next/link";
import GameLandscape from "@/components/GameLandscape";

function MapPlace({ x, y, href, title, detail, children }) {
  return <Link href={href} className="map-place" aria-label={`${title} — ${detail}`}>
    {children}
    <g transform={`translate(${x} ${y})`} className="map-sign">
      <rect x="-82" width="164" height="58" rx="11" fill="#faf6e5" stroke="#92a382" strokeWidth="2" />
      <circle cx="-64" cy="19" r="4" fill="#66835a" />
      <text x="-52" y="25" textAnchor="start" fill="#294438" fontSize="16" fontWeight="750">{title}</text>
      <text x="-52" y="45" textAnchor="start" fill="#5d6e54" fontSize="12">{detail} ↗</text>
    </g>
  </Link>;
}

function MapPlaces({ latest, postCount, projectCount }) {
  return <>
    <MapPlace x={919} y={292} href="/portfolio/" title="개인 작업실" detail={`프로젝트 ${projectCount}개`}>
      <path className="map-hit-area" d="M810 250h240v236H810z" />
    </MapPlace>
    <MapPlace x={641} y={507} href="/blog/" title="기록실" detail={`글 ${postCount}편`}>
      <g className="map-object">
        <path d="M607 451v53m64-53v53" stroke="#72573d" strokeWidth="9" strokeLinecap="round" />
        <rect x="589" y="394" width="105" height="69" rx="7" fill="#b18d58" stroke="#715638" strokeWidth="5" />
        <path d="m582 398 59-27 61 27" fill="#4d7261" stroke="#365746" strokeWidth="5" strokeLinejoin="round" />
        <path d="m607 411 30-3 2 34-30 3z m39-3 28 5-3 31-28-4z" fill="#f7e8b7" />
        <path d="m614 419 17-1m-16 9 13-1m26-9 12 2m-14 7 12 2" stroke="#a49168" strokeWidth="2" />
      </g>
    </MapPlace>
    <MapPlace x={1135} y={577} href="/about/" title="프로필" detail="소개 · 연락처">
      <g className="map-object">
        <ellipse cx="1135" cy="558" rx="45" ry="10" fill="#25483c" fillOpacity=".22" />
        <path d="M1094 557h83" stroke="#8a6d48" strokeWidth="7" strokeLinecap="round" />
        <path d="M1100 557v-67h70v67" fill="#d9c18c" stroke="#735a40" strokeWidth="4" />
        <path d="M1110 500h50v43h-50z" fill="#eff0d4" stroke="#735a40" strokeWidth="3" />
        <circle cx="1135" cy="515" r="8" fill="#86a18a" />
        <path d="M1121 537c3-13 25-13 28 0" fill="#86a18a" />
        <path d="M1103 484h64" stroke="#735a40" strokeWidth="5" strokeLinecap="round" />
        <path d="M1135 478v-23m-12 10 12-10 12 10" stroke="#735a40" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </MapPlace>
    <MapPlace x={809} y={658} href={latest?.url || "/blog/"} title="우편함" detail={latest ? "최신 글 읽기" : "글 목록 보기"}>
      <g className="map-object">
        <path d="M810 617v48" stroke="#a49068" strokeWidth="9" />
        <path d="M785 625v-25c0-28 50-28 50 0v25Z" fill="#c37851" stroke="#855638" strokeWidth="3" />
        <path d="M797 606h26" stroke="#6f4835" strokeWidth="4" strokeLinecap="round" />
        <path d="M838 608v-29h19v12h-18" stroke="#e8c979" strokeWidth="4" fill="#e8c979" />
      </g>
    </MapPlace>
  </>;
}

export default function IntroTypeFour({ latest = null, postCount = 0, projectCount = 0 }) {
  return <section className="intro4 interactive-world" aria-label="Type4 블로그 지도">
    <GameLandscape><MapPlaces latest={latest} postCount={postCount} projectCount={projectCount} /></GameLandscape>
    <GameLandscape compact><MapPlaces latest={latest} postCount={postCount} projectCount={projectCount} /></GameLandscape>
    <div className="game-hero-content">
      <h1>어디로 이동할까요<span>?</span></h1>
      <p className="game-description">지도 속 장소를 눌러 이동하세요.</p>
    </div>
  </section>;
}
