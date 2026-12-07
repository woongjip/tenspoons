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
