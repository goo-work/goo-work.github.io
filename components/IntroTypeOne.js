// 타입 1 — 세이지 그린 / 가로 와이프 / 페이퍼 타이틀 카드.
// 타임라인은 app/globals.css 의 "FULL-SCREEN INTRO" 블록에 있습니다.

const LETTER_START = 6.95; // 마지막 카드에서 글자가 하나씩 나타나기 시작하는 시점(초)
const LETTER_STEP = 0.045; // 글자 사이 간격(초)

import Link from "next/link";

export default function IntroTypeOne({
  title = "IN THE MAKING",
  subKr = "완성되지 않아도 남겨둡니다",
  tags = ["#개발", "#기록", "#딴생각"],
  footer = ["MAKE", "RECORD"],
  latest = null,
  portraitSrc = "/images/intro-portrait.jpg",
  landscapeSrc = "/images/intro-landscape.jpg",
}) {
  return (
    <div className="intro">
      {/* 1. 세이지 그린 — 사진이 가운데에서 오른쪽으로, 얇은 제목이 굵은 제목으로 */}
      <div className="sc1">
        <div className="sc1-photo" aria-hidden="true">
          <div className="ph" style={{ backgroundImage: `url(${portraitSrc})` }} />
        </div>
        <p className="title-thin" aria-hidden="true">
          {title}
        </p>
        <div className="tag-box" aria-hidden="true" />
        <h1 className="title-bold">{title}</h1>
        <p className="tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </p>
        {subKr && <p className="title-kr">{subKr}</p>}
      </div>

      {/* 2. 연두색 밴드가 가로로 열리면서 풍경 사진이 드러남 */}
      <div className="sc2" aria-hidden="true">
        <div className="sc2-photo" style={{ backgroundImage: `url(${landscapeSrc})` }} />
      </div>

      {/* 3. 마지막 타이틀 카드 */}
      <div className="sc3">
        <div className="sc3-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="sc3-box" aria-hidden="true" />
        <p className="sc3-title" aria-hidden="true">
          {Array.from(title).map((char, i) => (
            <b
              key={`${char}-${i}`}
              style={{ animationDelay: `${(LETTER_START + i * LETTER_STEP).toFixed(3)}s` }}
            >
              {char === " " ? "\u00a0" : char}
            </b>
          ))}
        </p>
        {latest && (
          <Link className="intro-latest" href={latest.url}>
            <span className="arrow" aria-hidden="true">
              최신 글
            </span>
            {latest.title}
          </Link>
        )}
        <div className="sc3-foot">
          <span>{footer[0]}</span>
          <i className="rule" aria-hidden="true" />
          <span>{footer[1]}</span>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span>SCROLL</span>
        <i className="bar" />
      </div>
    </div>
  );
}
