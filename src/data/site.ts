export type Lang = 'zh' | 'en';

// Astro's `base` (configured in astro.config.mjs) is `/personal-website` for
// the GitHub Pages project site. Keep every root-relative URL behind withBase()
// so the same build also works if the site is later moved to a user site.
const BASE_WITHOUT_TRAILING_SLASH = String(import.meta.env.BASE_URL || '/').replace(/\/$/, '');

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${BASE_WITHOUT_TRAILING_SLASH}${path}`;
}

export const SITE = {
  email: '2742017488@qq.com',
  portrait: withBase('/images/portrait.webp'),
  heroArt: {
    light: withBase('/images/hero-nucleosome-light.webp'),
    dark: withBase('/images/hero-nucleosome-dark.webp'),
  },
  cv: {
    zh: withBase('/cv/Haichen-Ke-CV-zh.pdf'),
    en: withBase('/cv/Haichen-Ke-CV-en.pdf'),
  },
  updated: '2026.12',
  title: {
    zh: '可海辰 · 研究笔记',
    en: 'Haichen Ke · Research Notebook',
  },
  name: {
    zh: '可海辰',
    en: 'Haichen Ke',
  },
  description: {
    zh: '可海辰的研究笔记：以异染色质如何起始为问题，记录从蛋白质表达、纯化与递送，到染色质生物学的训练与思考。',
    en: 'The research notebook of Haichen Ke: a record of training and thinking on how heterochromatin initiates, from protein expression, purification, and delivery to chromatin biology.',
  },
} as const;

export const NAV = [
  { key: 'home', path: '', label: { zh: '首页', en: 'Home' } },
  { key: 'research', path: 'research', label: { zh: '研究', en: 'Research' } },
  { key: 'notebook', path: 'notebook', label: { zh: '研究笔记', en: 'Notebook' } },
  { key: 'cv', path: 'cv', label: { zh: '简历', en: 'CV' } },
] as const;

export const TAGS = [
  { key: 'research', label: { zh: '科研', en: 'Research' } },
  { key: 'learning', label: { zh: '学习', en: 'Learning' } },
  { key: 'reading', label: { zh: '阅读', en: 'Reading' } },
] as const;

export const UI = {
  zh: {
    skip: '跳到正文',
    primaryNav: '主导航',
    language: '语言',
    switchLanguage: 'Switch to English',
    homeAria: '可海辰 · 研究笔记 — 返回首页',
    copyEmail: '复制邮箱',
    copied: '已复制',
    copyFailed: '复制失败，请手动复制',
    backToTop: '回到顶部',
    updated: '更新于',
  },
  en: {
    skip: 'Skip to content',
    primaryNav: 'Primary',
    language: 'Language',
    switchLanguage: '切换到中文',
    homeAria: 'Haichen Ke · Research Notebook — home',
    copyEmail: 'Copy email',
    copied: 'Copied',
    copyFailed: 'Copy failed — please copy manually',
    backToTop: 'Back to top',
    updated: 'Updated',
  },
} as const;

export function langPath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (lang === 'zh') return withBase(clean ? `/${clean}/` : '/');
  return withBase(clean ? `/en/${clean}/` : '/en/');
}

export function altPath(lang: Lang, path = ''): string {
  return langPath(lang === 'zh' ? 'en' : 'zh', path);
}

export function projectPath(lang: Lang, slug: string): string {
  return langPath(lang, `research/${slug}`);
}

export function notePath(lang: Lang, slug: string): string {
  return langPath(lang, `notebook/${slug}`);
}

export function tagLabel(key: string, lang: Lang): string {
  const match = TAGS.find((tag) => tag.key === key);
  return match ? match.label[lang] : key;
}

export function formatDate(date: string, lang: Lang): string {
  if (lang === 'zh') return date.replaceAll('-', '.');
  const [year, month, day] = date.split('-').map(Number);
  const months = [
    'JAN',
    'FEB',
    'MAR',
    'APR',
    'MAY',
    'JUN',
    'JUL',
    'AUG',
    'SEP',
    'OCT',
    'NOV',
    'DEC',
  ];
  return `${String(day).padStart(2, '0')} ${months[month - 1]} ${year}`;
}

export function parseContentId(id: string): { slug: string; lang: Lang } {
  const match = id.match(/^(.*)\.(zh|en)$/);
  if (!match) throw new Error(`Unexpected content id: ${id}`);
  return { slug: match[1], lang: match[2] as Lang };
}
