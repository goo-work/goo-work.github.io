# 인트로 타입 추가 가이드 (타입 3 작업용)

이 문서를 그대로 ChatGPT에 붙여넣고 "이 규격에 맞춰 타입 3을 만들어줘"라고 요청하세요.
규격을 벗어나면 붙일 때 반드시 깨집니다.

---

## 1. 프로젝트 환경

- **Next.js 16 App Router**, `output: "export"` (완전 정적 배포, 서버 없음)
- **순수 JavaScript** — TypeScript 아님. `.js` 파일에 JSX
- 스타일은 **`app/globals.css` 단일 파일**. CSS Modules / Tailwind / styled-components **없음**
- 경로 별칭 `@/` → 프로젝트 루트
- 폰트 변수: `var(--font-sans)`, `var(--font-mono)` (globals.css `:root`에 정의됨)

## 2. 파일 구조

```
components/
  IntroHero.js       ← 클라이언트 스위처 (타입 전환 버튼). 여기만 "use client"
  IntroTypeOne.js    ← 타입 1
  IntroTypeTwo.js    ← 타입 2
  IntroTypeThree.js  ← 새로 만들 파일
app/
  globals.css        ← 모든 스타일 (타입별 블록으로 구분)
  page.js            ← 사이트 데이터를 읽어 각 타입에 props로 주입
data/site.json       ← 인트로 문구(intro 블록)
public/images/       ← intro-portrait.jpg (760x970), intro-landscape.jpg (1600x900)
```

## 3. 반드시 지켜야 할 제약

1. **타입 컴포넌트에 `"use client"` 금지.** 서버 컴포넌트여야 합니다.
   애니메이션은 **전부 CSS `@keyframes`**로만. `useState`/`useEffect`/타이머 사용 금지.
   (글자별 `animationDelay`처럼 렌더 시점에 계산 가능한 인라인 style은 허용)
2. **루트 엘리먼트는 `<div className="intro3">`**, CSS에서 `position: absolute; inset: 0`.
   화면 크기·여백·헤더 높이 보정은 부모인 `.intro-stage`가 이미 처리합니다.
   **높이·margin·100vw를 타입 안에서 건드리지 마세요.** 가로 스크롤이 생깁니다.
3. **클래스 이름은 전부 `t3-` 프리픽스.** 타입 1(`sc1`, `title-bold`, `tag-box`…)과
   타입 2(`t2-*`)의 이름을 재사용하면 서로 오염됩니다. `@keyframes` 이름도 `t3-` 접두.
4. **외부 리소스 로드 금지** — 구글 폰트, CDN 스크립트, 외부 이미지 전부 불가.
   시스템 폰트 스택과 `public/images/`의 이미지, CSS로 그린 그래픽만 사용.
5. **타임라인**: 총 8~9초, `animation-fill-mode: both`, 1회 재생 후 마지막 화면에서 **정지**.
   무한 루프 금지(스크롤 힌트의 미세한 펄스 정도만 예외).
   장면 레이어는 `z-index`를 올려가며 겹치고, 각 레이어는 시작 전까지 `opacity: 0` 유지
   (fill-mode 때문에 지연 중에도 시작 상태가 보이므로, 별도의 on 애니메이션 필요).
6. **`@media (prefers-reduced-motion: reduce)` 블록 필수** —
   애니메이션 전부 끄고 마지막 카드만 보이게.
7. **`@media (max-width: 700px)` 모바일 대응 필수.** 세로 화면에서 요소가 겹치면 안 됨.
8. **`<h1>`은 문서 전체에서 하나만.** 타입 안의 메인 제목이 그 h1입니다.
   같은 문구를 시각적으로 반복하는 요소(마지막 카드의 제목 등)는 `aria-hidden="true"`.
   사진·장식 선·점·괄호도 전부 `aria-hidden="true"`.
9. 마지막 카드에 **`latest` 링크를 반드시 포함** (아래 props 참고).
   인트로가 사이트 안으로 연결되는 유일한 통로입니다.

## 4. props 계약

`app/page.js`가 사이트의 실제 데이터를 계산해서 넘깁니다. 이름을 바꾸려면 page.js도 같이 고쳐야 합니다.

```js
IntroTypeThree({
  titleLines = ["...", "..."],   // 큰 제목 (줄 단위 배열)
  subKr = "한국어 한 줄",          // 분위기용 한국어 문장
  meta = ["글 3편", "프로젝트 3개", "태그 5개"],  // 실제 개수 (자동 주입)
  kicker = "내 블로그 / est. 2026",              // 사이트 제목 + 시작 연도
  flashWord = "계속 만드는 중",
  foot = ["ㄱ", "UPDATED 2026.09.11"],           // 작성자 + 최신 글 날짜
  latest = { title: "블로그를 시작하며", url: "/blog/welcome/" },  // 최신 글
  portraitSrc = "/images/intro-portrait.jpg",
  landscapeSrc = "/images/intro-landscape.jpg",
})
```

`latest` 링크는 이렇게 (다른 타입과 동일하게 `.intro-latest` 클래스 재사용 가능):

```jsx
import Link from "next/link";

{latest && (
  <Link className="intro-latest" href={latest.url}>
    <span className="arrow" aria-hidden="true">최신 글</span>
    {latest.title}
  </Link>
)}
```

`.intro-latest`는 공용 스타일이지만 위치는 타입별로 지정합니다:
```css
.t3-final .intro-latest { top: 63%; color: #...; animation: t3Fade .7s ease 8s both; }
```

## 5. 이미 사용한 디자인 언어 — 타입 3은 이걸 피할 것

**타입 1**
- 팔레트: 세이지 그린 `#698668` / 연두 `#a2c285` / 페이퍼 `#e8e8e8`
- 모션: 가로 와이프(`clip-path: inset(0 100% 0 0)`), 사진이 가운데→오른쪽 이동,
  얇고 자간 넓은 제목 → 굵고 좁은 제목으로 좌→우 교체, 가로 밴드가 위아래로 열림
- 마지막: 얇은 **사각 테두리** 안에 자간 넓은 제목, 하단 가로선 + 좌우 라벨

**타입 2**
- 팔레트: 잉크 `#16181d` / 번트 오렌지 `#c8502c` / 웜 페이퍼 `#f2efe9`
- 모션: 세로 패널 3개 낙하, 가운데에서 사방 확장, 타이포가 아래에서 솟아오름(마스크),
  아래→위 와이프, `mix-blend-mode: multiply` 듀오톤
- 마지막: **코너 브래킷 4개** + 위쪽 액센트 점

**타입 3 요청 시 명시할 것**: 위 두 팔레트·모션과 겹치지 않을 것.
아직 안 쓴 방향 예시 — 그리드가 분할되며 조립되는 구성, 원/호 기반 도형,
대각선 슬라이스 전환, 타이포 스케일 대비(초대형 숫자 + 미세 텍스트),
모노크롬 + 단색 액센트 하나, 세로쓰기 한국어, 마스크 스크롤 등.

## 6. 붙이는 방법

1. `components/IntroTypeThree.js` 추가
2. `app/globals.css` **맨 끝에** `/* ===== INTRO TYPE 03 ===== */` 블록 append
   (기존 선택자 수정 금지, 순수 추가만)
3. `components/IntroHero.js`에서 두 줄 주석 해제:
   ```js
   import IntroTypeThree from "@/components/IntroTypeThree";
   { id: 3, label: "TYPE 3", Component: IntroTypeThree, props: typeThree },
   ```
4. `app/page.js`의 `<IntroHero>`에 `typeThree={{ ... }}` 추가
   (타입 2의 `typeTwo={{...}}` 블록을 그대로 복사해서 문구만 교체)

## 7. 검수 체크리스트

- [ ] `npm run dev`에서 8~9초 재생 후 마지막 화면에서 멈춤
- [ ] 가로 스크롤바가 생기지 않음 (특히 1440px 이상)
- [ ] 390px 폭에서 요소가 겹치거나 잘리지 않음
- [ ] 헤더 아래 화면을 정확히 채우고, 마지막 카드의 하단 라인이 스크롤 없이 보임
- [ ] 타입 1 ↔ 2 ↔ 3 전환 시 서로 스타일이 새지 않음
- [ ] `prefers-reduced-motion`에서 마지막 카드가 정적으로 보임
- [ ] 최신 글 링크가 실제로 동작함
- [ ] `npm run build`가 통과함 (정적 export)
