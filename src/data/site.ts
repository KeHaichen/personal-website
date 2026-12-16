export type Lang = 'zh' | 'en';

export const SITE = {
  email: '2742017488@qq.com',
  portrait: '/images/portrait.webp',
  cv: {
    zh: '/cv/Haichen-Ke-CV-zh.pdf',
    en: '/cv/Haichen-Ke-CV-en.pdf',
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
    zh: '可海辰的研究笔记：从蛋白质表达、纯化与递送系统，走向异染色质起始的分子机制。',
    en: 'The research notebook of Haichen Ke: from protein expression, purification, and delivery systems toward the molecular mechanisms of heterochromatin initiation.',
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
    footerTagline: '一份公开的研究笔记：问题、方法与未完成的思考。',
    footerContact: '写信给我',
    footerPages: '页面',
    footerElsewhere: '继续阅读',
    updated: '更新于',
    backToTop: '回到顶部',
    colophon:
      '以 Astro 构建 · 字体：Newsreader、Inter、Noto Serif SC、Noto Sans SC、IBM Plex Mono',
  },
  en: {
    skip: 'Skip to content',
    primaryNav: 'Primary',
    language: 'Language',
    switchLanguage: '切换到中文',
    homeAria: 'Haichen Ke · Research Notebook — home',
    footerTagline: 'A public notebook of questions, methods, and unfinished thoughts.',
    footerContact: 'Write to me',
    footerPages: 'Pages',
    footerElsewhere: 'Keep reading',
    updated: 'Updated',
    backToTop: 'Back to top',
    colophon:
      'Built with Astro · Type: Newsreader, Inter, Noto Serif SC, Noto Sans SC, IBM Plex Mono',
  },
} as const;

export function langPath(lang: Lang, path = ''): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  if (lang === 'zh') return clean ? `/${clean}/` : '/';
  return clean ? `/en/${clean}/` : '/en/';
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
