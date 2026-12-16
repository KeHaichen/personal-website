import type { Lang } from './site';

export type ResearchQuestion = {
  title: string;
  body: string;
};

export type ResearchCopy = {
  title: string;
  alt: string;
  p1: string;
  p2: string;
  questions: ResearchQuestion[];
  meta: string;
  link: string;
};

export const RESEARCH: Record<Lang, ResearchCopy> = {
  zh: {
    title: '异染色质如何起始？',
    alt: 'How does heterochromatin initiate?',
    p1: '异染色质是基因组中被稳定沉默的区域。它不像一个开关，关一下再打开；更像是一种被写进染色质的决定：在正确的位置建立沉默，并在细胞分裂后把这份沉默传下去。',
    p2: '我想知道：起始发生在哪里？这个位置如何被识别？沉默状态又如何被维持和继承？',
    questions: [
      {
        title: '从哪里开始？',
        body: '哪些区域会被选中？是什么让一个位置成为起始点？',
      },
      {
        title: '沉默如何被写下？',
        body: '哪些蛋白先到达？沉默标记如何被建立？',
      },
      {
        title: '决定如何被继承？',
        body: '在 DNA 复制和细胞分裂之后，沉默状态如何被记住？',
      },
    ],
    meta: '2027.9 直博 · 北京协和医学院基础医学研究所 · 未来导师 马润泽老师',
    link: '走进研究',
  },
  en: {
    title: 'How does heterochromatin initiate?',
    alt: '异染色质如何起始？',
    p1: 'Heterochromatin is the stably silenced part of the genome. It is less like a switch that can be flipped on and off, and more like a decision written into chromatin: silencing is established at the right place and then passed on through cell division.',
    p2: 'I want to know: where does initiation happen? How is that site recognized? And how is the silent state maintained and inherited?',
    questions: [
      {
        title: 'Where does it begin?',
        body: 'Which regions are chosen, and what makes a site an initiation site?',
      },
      {
        title: 'How is silencing written?',
        body: 'Which proteins arrive first, and how are silencing marks established?',
      },
      {
        title: 'How is the decision inherited?',
        body: 'How is the silent state remembered through DNA replication and cell division?',
      },
    ],
    meta: 'Starting Sep 2027 · IBMS, CAMS & PUMC · Future advisor: Runze Ma',
    link: 'Explore research',
  },
};
