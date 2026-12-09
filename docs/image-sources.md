# 그림 출처

사이트에 들어가는 그림은 모두 직접 그리거나 직접 만든 작품을 캡처한 것이다. 외부 그림, 외부 글꼴 파일은 쓰지 않는다. 새 그림을 넣기 전에는 법무 확인을 받는다.

| 파일 | 만든 방법 |
|---|---|
| `public/images/intro-landscape.jpg`, `intro-portrait.jpg` | `scripts/art/make-intro-images.py`로 도형만 써서 그린 도시 풍경. 링크 미리보기 대표 그림으로도 쓴다. |
| `public/images/projects/manse.webp` | 홍연 만세력 웹(`saju-date/apps/saju-web` 빌드본)을 로컬에서 열어 휴대폰 크기로 캡처(`scripts/art/source/manse-screen.jpg`, 생년월일은 가짜 값 2000-01-01)한 뒤 `scripts/art/make-screen-cards.py`로 휴대폰 틀에 넣었다. |
| `public/images/projects/jumo.webp` | 주모 키우기 Roblox Studio 편집 화면의 국밥집 캡처(`scripts/art/source/jumo-studio.jpg`)를 `scripts/art/make-screen-cards.py`로 16:9로 잘랐다. 실제 게임 화면이다. |
| `public/images/projects/circuit.webp` | 잔해회로 Unity 프로젝트의 `ArtSource/IntroFacility` 장면을 Blender로 렌더한 그림. 시설 모델은 직접 만들었다. |
| `public/images/projects/timeline.webp`, `ladle.webp` | 직접 만든 웹 게임 연표 한 줄, 딱 한 국자의 화면. |

코드 강조 색은 highlight.js의 atom-one-dark 테마(BSD 3조항 라이선스)를 쓴다. 라이선스 고지는 사이트의 `/licenses/` 페이지에 있고, 바닥글에서 링크한다.
