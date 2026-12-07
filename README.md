# 사단법인 텐스푼 홈페이지 (tenspoons.kr)

Astro 정적 사이트 + Cloudflare Pages(무료) + Pages CMS. 운영비는 도메인 갱신비뿐입니다. 춘천공연예술제(woongjip/ccaf)와 같은 구조입니다.

- 직원 편집: https://tenspoons.kr/admin (Pages CMS). 공지·공시, 활동(축제·공연·워크숍·전시·영상), 소개·후원 페이지, 연락처를 고칠 수 있습니다.
- 저장하면 GitHub에 기록되고 Cloudflare Pages가 1~2분 안에 자동으로 다시 배포합니다.
- 사진·첨부파일은 모두 `public/images/` 한 폴더에 둡니다.

## 기존 QUV 사이트에서 옮기기 (1회용)
- `기존 사이트 이미지 가져오기` Action: QUV CDN 사진을 `public/images/`로 내려받습니다.
- `기존 공지 첨부파일 가져오기` Action: 공시 PDF와 신청서 HWP를 내려받습니다.
- 옛 주소는 `public/_redirects`에서 새 주소로 연결합니다.

## 개발
```
npm ci
npm run dev     # http://localhost:4321
npm run check   # 편집기 설정 점검
npm run build
```

## 관리자 편집 (tenspoons.kr/admin)

| 메뉴 | 바꿀 수 있는 것 |
|---|---|
| 🎨 디자인 | 포인트·글자·바탕·면·푸터 색, 본문/제목 글꼴, 글자 크기, 제목 굵기, 모서리, 버튼 모양, 내용 폭, 로고 높이, 상단 고정, 오른쪽 위 버튼, EN 링크, 추가 CSS |
| 🧭 메뉴 | 맨 위 메뉴와 하위 메뉴(끌어서 순서 변경), 푸터 링크, 영문 메뉴 |
| 🏠 홈 화면 | 블록을 더하고 지우고 끌어서 순서 변경. 블록마다 바탕색·숨기기 |
| 🧱 새 페이지 만들기 | 블록으로 새 페이지 → `tenspoons.kr/<파일 이름>`. 메뉴에 주소를 넣어 연결 |
| 📄 소개·후원·영문 | 본문 아래 블록 덧붙이기 |

블록 종류: 큰 사진+문구, 구역 제목, 글, 사진+글, 활동 목록(자동), 카드, 바로가기 띠, 최근 공지(자동), 사진 모음, 유튜브, 버튼 줄, HTML, 빈 공간.
블록을 새로 만들 때는 `src/components/Blocks.astro`와 `.pages.yml`을 함께 고친다. 저장 전 `npm run check`.
