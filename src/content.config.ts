import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/* 관리자 편집기(Pages CMS)에서 칸을 비워도 빌드가 실패하지 않도록 모든 칸을 너그럽게 읽는다. */
const str = (d = '') => z.any().transform((v): string => (v === null || v === undefined ? d : String(v)));
const opt = z.any().transform((v): string | undefined => (v === null || v === undefined || v === '' ? undefined : String(v)));
const num = (d: number) => z.any().transform((v): number => { const n = Number(v); return v === null || v === undefined || v === '' || !Number.isFinite(n) ? d : n; });
const bool = z.any().transform((v): boolean => v === true || v === 'true');
const date = z.any().transform((v): Date => { const d = new Date(v); return v == null || isNaN(d.getTime()) ? new Date(0) : d; });
const list = <T extends z.ZodTypeAny>(item: T) =>
  z.any().transform((v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : [v])).pipe(z.array(z.any())).transform((arr) =>
    arr.filter((x) => x !== null && x !== undefined && x !== '').map((x) => item.parse(x)) as z.output<T>[]);

export const CATEGORIES = ['festival', 'production', 'workshop', 'exhibition', 'film', 'market', 'video'] as const;
export type Category = (typeof CATEGORIES)[number];

const activities = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/activities' }),
  schema: z.object({
    category: z.any().transform((v): Category => (CATEGORIES.includes(v) ? v : 'workshop')),
    year: str(),            // 표시용 (예: 2019-2021, 2002-현재)
    sort: num(0),           // 정렬용 연도 (큰 숫자가 위)
    title: str('(제목 없음)'),
    kind: opt,              // 연극, 무용, 장애인창작공연예술워크숍 등
    credit: opt,            // 연출·안무·참여 예술가
    venue: opt,
    award: opt,
    links: list(z.object({ label: str(), url: str() })),
    images: list(str()),
    featured: bool,         // 홈 화면 주요 프로젝트에 노출
    order: num(100),
    homeTitle: opt,         // 홈 화면에 쓸 짧은 제목
    summary: opt,           // 홈 화면 소개 문구 (2~3줄)        // 홈 화면 순서 (작은 숫자가 위)
  }),
});

const notices = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notices' }),
  schema: z.object({
    title: str('(제목 없음)'),
    date: date,
    pinned: bool,
    category: z.any().transform((v): string => (v ? String(v) : '공지')),
    attachments: list(z.object({ label: str(), file: str() })),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: str(),
    eyebrow: opt,
    lead: opt,
    history: list(z.object({ year: str(), text: str() })),
    blocks: z.any().optional(),   // 페이지 아래에 덧붙이는 블록
  }),
});

// 관리자가 직접 만드는 새 페이지 (블록으로 구성)
const custom = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/custom' }),
  schema: z.object({
    title: str('(제목 없음)'),
    description: opt,
    draft: bool,
    showTitle: z.any().transform((v): boolean => v !== false && v !== 'false'),
    eyebrow: opt,
    lead: opt,
    blocks: z.any().optional(),
  }),
});

export const collections = { activities, notices, pages, custom };
