# 개인 블로그 (Next.js)

Next.js App Router + 정적 export(`output: "export"`)로 만든 개인 블로그입니다. 개발 기록, 포트폴리오, 일상 글을 한 곳에 모아둡니다.

## 구조

```
content/
  posts/            # 블로그 글 (마크다운, 파일명: YYYY-MM-DD-제목.md)
  about.md          # 소개 페이지 내용
data/
  site.json         # 사이트 제목, 설명, 메뉴, 소셜 링크 등 설정
  portfolio.json    # 포트폴리오 프로젝트 목록
app/                # 페이지 (App Router)
components/         # 공용 UI 컴포넌트
lib/                # 마크다운/포스트 로딩 로직
scripts/generate-feed.js  # 빌드 후 feed.xml / sitemap.xml 생성
public/             # 정적 파일 (이미지 등)
out/                # 빌드 결과물 (git에는 커밋하지 않음, 배포용)
```

## 준비

Node.js 20.9 이상이 필요합니다 (Next.js 16 기준). 의존성 설치:

```bash
npm install
```

## 로컬에서 미리보기

```bash
npm run dev
```

브라우저에서 http://localhost:3000 접속.

## 빌드

```bash
npm run build
```

`out/` 폴더에 배포 가능한 정적 HTML이 생성되고, 빌드 후 자동으로 `feed.xml`, `sitemap.xml`도 함께 생성됩니다 (`postbuild` 스크립트).

## 새 글 쓰기

`content/posts/` 폴더에 아래 형식으로 마크다운 파일을 추가하세요.

```markdown
---
title: "글 제목"
date: 2026-09-15
tags: ["태그1", "태그2"]
description: "목록과 SNS 공유에 쓰일 한 줄 설명"
---

여기부터 본문을 마크다운으로 씁니다. 코드 블록, 표, 인용문 다 됩니다.
```

파일명은 `YYYY-MM-DD-제목-슬러그.md` 형식을 권장합니다 (정렬이 편해짐). URL은 날짜를 뺀 슬러그 부분으로 만들어집니다. 임시로 글을 숨기고 싶다면 frontmatter에 `draft: true`를 추가하세요.

## 포트폴리오 항목 추가

`data/portfolio.json`을 열어 형식에 맞춰 프로젝트를 추가하세요. `"featured": true`인 항목은 홈 화면에도 노출됩니다.

## 사이트 설정 바꾸기

`data/site.json`에서 블로그 제목/설명/메뉴/소셜 링크를 바꿀 수 있습니다. 배포 후에는 반드시 `baseUrl` 값을 실제 도메인으로 바꿔주세요 (RSS, sitemap, OG 태그에 쓰입니다).

## GitHub Pages로 배포하기

1. 이 폴더를 새 GitHub 저장소에 올립니다 (`git init`, `git add .`, `git commit`, `git remote add origin ...`, `git push`).
2. 저장소의 **Settings → Pages**에서 Source를 **GitHub Actions**로 설정합니다.
3. `main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 자동으로 `npm ci` → `npm run build`를 실행하고 `out/` 폴더를 배포합니다.
4. 저장소 이름이 `username.github.io`가 아니라 일반 저장소라면(`username.github.io/저장소이름` 형태로 배포됨), **두 곳을 모두** 저장소 이름으로 바꿔주세요.
   - `next.config.js`의 `basePath`, `assetPrefix`
   - `data/site.json`의 `basePath`
5. `data/site.json`의 `baseUrl`도 실제 배포 주소로 바꿔주세요.

커스텀 도메인을 쓰고 싶다면 저장소 Pages 설정에서 도메인을 등록하면 됩니다.

## 기타

- 코드 블록 문법 강조: highlight.js (`atom-one-dark` 테마, 항상 다크 배경)
- 다크 모드: OS/브라우저 설정(`prefers-color-scheme`)에 따라 자동 전환
- RSS 피드: `/feed.xml`
- 사이트맵: `/sitemap.xml`
- 태그별 글 목록: `/blog/tags/<태그이름>/`

## 버전 / 보안 관련

- Next.js 16.3.4 + React 19.3.0 기준으로 작성되었습니다 (2025년 12월 RSC 관련 보안 패치 및 이후 npm audit 이슈까지 반영).
- `npm audit`을 실행했을 때 새로운 취약점이 뜬다면, 대부분 `next`/`react`를 최신 버전으로 한 번 더 올리면 해결됩니다: `npm install next@latest react@latest react-dom@latest`
- 이 사이트는 `output: "export"`로 완전히 정적인 HTML만 만들어 GitHub Pages에 올리는 구조라, Next.js 서버 자체가 배포 환경에 떠 있지 않습니다. 즉 Middleware/Image Optimizer/Server Actions처럼 "서버가 떠 있어야 문제가 되는" 종류의 보안 이슈는 이 블로그에는 해당하지 않습니다.

## 참고

이 프로젝트는 클라우드 작업환경에서 작성되었는데, 그 환경은 npm 레지스트리 접근이 막혀 있어 `npm install`을 실행해서 직접 빌드 검증을 하지 못했습니다. 코드는 꼼꼼히 검토했지만, 실제 `npm install && npm run build`는 인터넷이 열려 있는 사용자님 컴퓨터에서 처음 실행됩니다. 혹시 에러가 나면 에러 메시지를 알려주세요, 바로 고쳐드릴게요.
