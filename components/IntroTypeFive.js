import Link from "next/link";

// Type 5 — 노선도. 블로그의 각 섹션을 "역"으로 두고, 큰 타이틀은 지금 서 있는 역.
// 순수 CSS 애니메이션(선 그리기 → 역 표시)만 사용합니다. 스타일은 app/transit.css.

const LINE = { r: "#d8453f", y: "#dc9a1e" };

// 본선(R): 현재 위치에서 출발해 기록역 → 작업역 → 소개역
const ROUTE_R = "M330 700 V560 L470 420 H980 L1080 320 H1320";
// 지선(Y): 기록역에서 갈라져 신착역
const ROUTE_Y = "M800 420 V600 H1010";

function Station({ station, index }) {
  const { x, y, name, sub, href, line, interchange, dir } = station;
  const color = LINE[line];
  const plateY = dir === "up" ? -96 : 40;
  const tickY1 = dir === "up" ? -22 : 22;
  const tickY2 = dir === "up" ? -44 : 44;

  return (
    <Link href={href} className="t5-station" aria-label={`${name} — ${sub}`}>
      <g transform={`translate(${x} ${y})`}>
        <g className="t5-stn" style={{ animationDelay: `${(1.55 + index * 0.13).toFixed(2)}s` }}>
          {/* 클릭 영역 */}
          <rect
            className="t5-hit"
            x={-92}
            y={dir === "up" ? -102 : -24}
            width={184}
            height={128}
            fill="transparent"
          />
          <path d={`M0 ${tickY1}V${tickY2}`} stroke="#14181d" strokeWidth="1.6" />
          <g className="t5-plate-g">
            <rect x={-86} y={plateY} width={172} height={54} rx="3" fill="#ffffff" stroke="#14181d" strokeWidth="1.6" />
            <rect x={-86} y={plateY} width={6} height={54} fill={color} />
            <text x={-68} y={plateY + 23} fontSize="17" fontWeight="700" fill="#14181d">
              {name}
            </text>
            <text x={-68} y={plateY + 41} fontSize="11.5" fill="#6b6459">
              {sub}
            </text>
            <text x={72} y={plateY + 34} fontSize="13" fill="#9a9184" textAnchor="middle">
              ↗
            </text>
          </g>
          <circle
            className="t5-dot"
            r={interchange ? 15 : 10.5}
            fill="#ffffff"
            stroke={color}
            strokeWidth={interchange ? 7 : 6}
          />
        </g>
      </g>
    </Link>
  );
}

export default function IntroTypeFive({
  siteTitle = "만드는 중",
  hint = "노선도에서 갈 곳을 고르세요",
  latest = null,
  postCount = 0,
  projectCount = 0,
}) {
  const stations = [
    {
      id: "blog", x: 800, y: 420, line: "r", dir: "up", interchange: true,
      href: "/blog/", name: "기록역", sub: `글 ${postCount}편 · 환승`,
    },
    {
      id: "work", x: 1150, y: 320, line: "r", dir: "up",
      href: "/portfolio/", name: "작업역", sub: `프로젝트 ${projectCount}개`,
    },
    {
      id: "about", x: 1320, y: 320, line: "r", dir: "down",
      href: "/about/", name: "소개역", sub: "프로필 · 연락처",
    },
    {
      id: "latest", x: 1010, y: 600, line: "y", dir: "down",
      href: latest?.url || "/blog/", name: "신착역",
      sub: latest ? "최신 글 도착" : "글 목록",
    },
  ];

  return (
    <section className="intro5" aria-label="Type5 블로그 노선도">
      {/* ---- 지금 서 있는 역 ---- */}
      <div className="t5-now">
        <h1>{siteTitle}</h1>
        <p className="t5-now-hint">{hint}</p>
      </div>

      {/* ---- 노선도 (데스크톱) ---- */}
      <svg className="t5-map" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid meet" role="group" aria-label="블로그 노선도">
        <path className="t5-route t5-route-y" d={ROUTE_Y} stroke={LINE.y} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path className="t5-route t5-route-r" d={ROUTE_R} stroke={LINE.r} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* 현재 위치 */}
        <g className="t5-here" transform="translate(330 700)">
          <circle className="t5-here-ring" r="26" fill="none" stroke={LINE.r} strokeWidth="2" />
          <circle r="13" fill={LINE.r} />
          <circle r="5" fill="#fff" />
          <text x="0" y="56" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#6b6459">
            현재 위치
          </text>
        </g>

        {stations.map((station, i) => (
          <Station station={station} index={i} key={station.id} />
        ))}
      </svg>

      {/* ---- 노선도 (모바일: 실제로 탈 수 있는 목록) ---- */}
      <ul className="t5-list">
        <li className="t5-list-here">
          <span className="t5-list-dot" aria-hidden="true" />
          현재 위치
        </li>
        {stations.map((station) => (
          <li key={station.id} style={{ "--line": LINE[station.line] }}>
            <Link href={station.href}>
              <span className="t5-list-dot" aria-hidden="true" />
              <b>{station.name}</b>
              <span>{station.sub}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
