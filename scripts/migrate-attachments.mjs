// 기존 QUV 공지사항의 첨부파일(공시 PDF, 신청서 HWP)을 public/images/notice-*.* 로 한 번에 내려받는 스크립트.
// QUV 게시판은 자바스크립트로 움직여서 헤드리스 브라우저(Playwright)로 글을 하나씩 열어 받는다.
// 사용법: GitHub Actions '기존 공지 첨부파일 가져오기' 실행 (1회용)
import { chromium } from 'playwright';
import { existsSync, mkdirSync } from 'node:fs';

const BASE = 'https://tenspoons.quv.kr';
const name = (title) => {
  let m;
  if ((m = title.match(/(\d{4})년? 공익법인 결산서류/))) return `notice-disclosure-${m[1]}`;
  if ((m = title.match(/(\d{4})년? 기부금품 모집/))) return `notice-donation-${m[1]}`;
  if (/한그릇 관객단/.test(title)) return 'notice-onebowl-2023';
  if (/기부금 영수증 신청서/.test(title)) return 'notice-donation-receipt-form';
  return null;
};

mkdirSync('public/images', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ acceptDownloads: true });
await page.goto(`${BASE}/notice`, { waitUntil: 'networkidle' });
// 가장 최근 글을 열고, '다음글'을 따라 끝까지 간다
await page.getByText('공익법인 결산서류', { exact: false }).first().click();
let ok = 0, fail = 0;
const seen = new Set();
for (let i = 0; i < 40; i++) {
  try { await page.waitForSelector('[class*="read"]', { timeout: 15000 }); } catch { break; }
  await page.waitForTimeout(800);
  const text = await page.locator('[class*="read"]').first().innerText();
  const title = text.split('\n').map((s) => s.trim()).filter((s) => s && s !== '목록' && s !== '수정 삭제')[0] || '';
  if (seen.has(title)) break; // 마지막 글에서 '다음글'이 제자리로 돌아오면 끝
  seen.add(title);
  const base = name(title);
  const items = page.locator('.read-attachments-item');
  const n = await items.count();
  for (let k = 0; k < n && base; k++) {
    try {
      const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 20000 }), items.nth(k).click()]);
      const ext = (dl.suggestedFilename().match(/\.[a-z0-9]+$/i) || ['.pdf'])[0].toLowerCase();
      const out = `public/images/${base}${k ? '-' + (k + 1) : ''}${ext}`;
      if (!existsSync(out)) await dl.saveAs(out);
      console.log('✓', title, '→', out); ok++;
    } catch (e) { console.log('✗', title, e.message); fail++; }
  }
  if (!base) console.log('-', title, '(대상 아님)');
  const next = page.locator('.read-content-next');
  if (!(await next.count())) break;
  try { await next.first().click({ timeout: 5000 }); await page.waitForLoadState('networkidle'); } catch { break; }
}
await browser.close();
console.log(`\n완료: 받음 ${ok}, 실패 ${fail}`);
if (ok === 0) process.exit(1);
