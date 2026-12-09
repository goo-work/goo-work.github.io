// 타입 2 — 세로 패널이 떨어지고, 잉크 필드가 펼쳐지며 타이포가 솟아오르고,
// 액센트 색이 아래에서 위로 덮은 뒤, 브래킷 타이틀 카드로 끝납니다.
// 타임라인은 app/globals.css 의 "INTRO TYPE 02" 블록에 있습니다.

const LETTER_START = 7.3;
const LETTER_STEP = 0.04;

import Link from "next/link";

export default function IntroTypeTwo({
  titleLines = ["WRITTEN", "IN PUBLIC"],
  meta = ["개발 기록", "만든 것들", "어떤 날의 생각"],
  kicker = "Personal log / est. 2026",
  flashWord = "계속 만드는 중",
  foot = ["LOG", "EST. 2026"],
  latest = null,
  portraitSrc = "/images/intro-portrait.jpg",
  landscapeSrc = "/images/intro-landscape.jpg",
}) {
  const flatTitle = titleLines.join(" ");

  return (
    <div className="intro2">
      <p className="t2-kicker">{kicker}</p>

      {/* A. 세로 패널 3개 */}
      <div className="t2-cols" aria-hidden="true">
        <div className="t2-col a">
          <i>01</i>
        </div>
        <div className="t2-col b">
          <i>02</i>
        </div>
        <div className="t2-col c" style={{ backgroundImage: `url(${portraitSrc})` }}>
          <i>03</i>
        </div>
      </div>

      {/* B. 잉크 필드 + 라이즈 타이포 */}
      <div className="t2-ink">
        <h1 className="t2-title">
          {titleLines.map((line) => (
            <span className="t2-line" key={line}>
              <b>{line}</b>
            </span>
          ))}
        </h1>
        <div className="t2-rule" aria-hidden="true" />
        <div className="t2-meta">
          {meta.map((label, i) => (
            <div key={label}>
              <em aria-hidden="true">{String(i + 1).padStart(2, "0")}</em>
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* C. 액센트 플래시 */}
      <div className="t2-flash" aria-hidden="true">
        <div className="t2-flash-photo" style={{ backgroundImage: `url(${landscapeSrc})` }} />
        <p className="t2-flash-word">{flashWord}</p>
      </div>

      {/* D. 브래킷 타이틀 카드 */}
      <div className="t2-final">
        <div className="t2-frame">
          <span className="t2-dot" aria-hidden="true" />
          <span className="t2-br tl" aria-hidden="true" />
          <span className="t2-br tr" aria-hidden="true" />
          <span className="t2-br bl" aria-hidden="true" />
          <span className="t2-br br" aria-hidden="true" />
          <p className="t2-final-title" aria-hidden="true">
            {Array.from(flatTitle).map((char, i) => (
              <b
                key={`${char}-${i}`}
                style={{ animationDelay: `${(LETTER_START + i * LETTER_STEP).toFixed(3)}s` }}
              >
                {char === " " ? " " : char}
              </b>
            ))}
          </p>
        </div>
        {latest && (
          <Link className="intro-latest" href={latest.url}>
            <span className="arrow" aria-hidden="true">
              최신 글
            </span>
            {latest.title}
          </Link>
        )}
        <div className="t2-foot">
          <span>{foot[0]}</span>
          <i className="r" aria-hidden="true" />
          <span>{foot[1]}</span>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span>SCROLL</span>
        <i className="bar" />
      </div>
    </div>
  );
}
