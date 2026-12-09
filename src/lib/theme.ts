// 관리자 편집기의 '디자인'과 '메뉴' 설정을 읽어 사이트에 적용한다.
// 칸을 비우거나 잘못 넣어도 기본값으로 돌아가 빌드가 깨지지 않게 한다.
import themeData from '../data/theme.json';
import menuData from '../data/menu.json';

const T = themeData as Record<string, unknown>;
const color = (v: unknown, d: string) => {
  const s = String(v ?? '').trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s) || /^(rgb|hsl)a?\(/i.test(s) ? s : d;
};
const num = (v: unknown, d: number, min: number, max: number) => {
  const n = Number(v);
  return Number.isFinite(n) && v !== '' && v !== null ? Math.min(max, Math.max(min, n)) : d;
};
const str = (v: unknown, d = '') => (v === null || v === undefined ? d : String(v));

export const FONTS: Record<string, { family: string; css?: string }> = {
  pretendard: { family: "'Pretendard Variable', Pretendard", css: 'https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css' },
  'noto-sans': { family: "'Noto Sans KR'", css: 'https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;700&display=swap' },
  'noto-serif': { family: "'Noto Serif KR'", css: 'https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@400;600;700&display=swap' },
  'nanum-myeongjo': { family: "'Nanum Myeongjo'", css: 'https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap' },
  'gowun-batang': { family: "'Gowun Batang'", css: 'https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&display=swap' },
  'gowun-dodum': { family: "'Gowun Dodum'", css: 'https://fonts.googleapis.com/css2?family=Gowun+Dodum&display=swap' },
  'ibm-plex': { family: "'IBM Plex Sans KR'", css: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;700&display=swap' },
  'black-han': { family: "'Black Han Sans'", css: 'https://fonts.googleapis.com/css2?family=Black+Han+Sans&display=swap' },
};
const FALLBACK = "-apple-system, BlinkMacSystemFont, system-ui, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif";
const font = (k: unknown) => FONTS[str(k)] ?? FONTS.pretendard;

const RADIUS: Record<string, [string, string]> = { // [버튼, 사진·상자]
  square: ['0px', '0px'], soft: ['6px', '4px'], round: ['12px', '12px'], pill: ['999px', '0px'],
};

export const theme = {
  accent: color(T.accent, '#0068b7'),
  ink: color(T.ink, '#222222'),
  paper: color(T.paper, '#ffffff'),
  panel: color(T.panel, '#f5f5f5'),
  muted: color(T.muted, '#777777'),
  footerBg: color(T.footerBg, color(T.panel, '#f5f5f5')),
  footerInk: color(T.footerInk, '#555555'),
  body: font(T.bodyFont),
  heading: font(T.headingFont),
  baseSize: num(T.baseSize, 17, 14, 22),
  headingWeight: ['400', '500', '600', '700', '800'].includes(str(T.headingWeight)) ? str(T.headingWeight) : '700',
  radius: RADIUS[str(T.radius)] ?? RADIUS.pill,
  buttonStyle: str(T.buttonStyle) === 'solid' ? 'solid' : 'outline',
  maxWidth: num(T.maxWidth, 1280, 900, 1800),
  logoHeight: num(T.logoHeight, 36, 20, 80),
  stickyHeader: T.stickyHeader !== false,
  ctaLabel: str(T.headerCtaLabel, '후원하기'),
  ctaUrl: str(T.headerCtaUrl, '/support'),
  showLang: T.showLang !== false,
  customCss: str(T.customCss),
};

export const fontLinks = [...new Set([theme.body.css, theme.heading.css].filter(Boolean))] as string[];

export const themeCss = `html:root{
--accent:${theme.accent};--hl:${theme.accent};--c-blue:${theme.accent};
--ink:${theme.ink};--line:${theme.ink};--c-navy:${theme.ink};
--paper:${theme.paper};--soft:${theme.panel};--muted:${theme.muted};
--footer-bg:${theme.footerBg};--footer-ink:${theme.footerInk};
--sans:${theme.body.family}, ${FALLBACK};--heading:${theme.heading.family}, ${FALLBACK};
--base:${theme.baseSize}px;--hw:${theme.headingWeight};
--r-btn:${theme.radius[0]};--r-box:${theme.radius[1]};
--max:${theme.maxWidth}px;--logo-h:${theme.logoHeight}px;
}
${theme.buttonStyle === 'solid' ? 'body .btn{background:var(--accent);color:#fff}body .btn:hover{background:var(--ink);border-color:var(--ink);color:#fff}' : ''}
${theme.stickyHeader ? '' : 'body .site-header{position:relative}'}`;
// 관리자가 직접 쓴 CSS는 맨 마지막에 넣어 다른 규칙보다 우선하게 한다
export const customCss = theme.customCss;

// ---------- 메뉴 ----------
export type Link = { label: string; url: string };
export type MenuItem = Link & { children: Link[] };
const M = menuData as Record<string, unknown>;
const links = (v: unknown): Link[] => (Array.isArray(v) ? v : [])
  .filter((x) => x && typeof x === 'object')
  .map((x: any) => ({ label: str(x.label), url: str(x.url) }))
  .filter((x) => x.label);
export const menu = {
  main: (Array.isArray(M.main) ? M.main : []).filter((x: any) => x && x.label)
    .map((x: any): MenuItem => ({ label: str(x.label), url: str(x.url), children: links(x.children) })),
  footer: links(M.footer),
  agencies: links(M.agencies),
  en: links(M.en),
};
export const isExternal = (u: string) => /^https?:\/\//.test(u);
