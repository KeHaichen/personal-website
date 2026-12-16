import type { Lang } from './site';

export type CvCourse = {
  name: string;
  score: number;
};

export type CvHonor = {
  period: string;
  items: string[];
};

export type CvSkillGroup = {
  label: string;
  items: string[];
};

export type CvContent = {
  name: string;
  role: string;
  email: string;
  profile: string;
  researchInterest: string;
  education: {
    institution: string;
    program: string;
    period: string;
    gpa: string;
    rank: string;
    english: string;
    coursework: CvCourse[];
  };
  next: {
    period: string;
    institution: string;
    program: string;
    advisor: string;
    research: string;
    status: string;
  };
  honors: CvHonor[];
  skills: CvSkillGroup[];
  lastUpdated: string;
};

export const CV: Record<Lang, CvContent> = {
  zh: {
    name: '可海辰',
    role: '生物制药（拔尖创新班）本科生',
    email: '2742017488@qq.com',
    profile:
      '本科生，中国药科大学生物制药（拔尖创新班）。以蛋白质表达、纯化与递送系统为训练起点，研究兴趣为异染色质起始的分子机制。',
    researchInterest: '异染色质起始的分子机制',
    education: {
      institution: '中国药科大学',
      program: '生物制药（拔尖创新班）',
      period: '2023.9 — 至今',
      gpa: '3.92 / 5.0',
      rank: '32 / 90',
      english: 'CET-4 471 · CET-6 475',
      coursework: [
        { name: '高等数学（一）', score: 99 },
        { name: '化学原理', score: 92 },
        { name: '物理学（一）', score: 94 },
        { name: '高等数学（二）', score: 97 },
        { name: '物理学（二）', score: 90 },
        { name: '有机化学（A）', score: 90 },
        { name: '有机化学（B）', score: 91 },
        { name: '药物生物合成', score: 91 },
        { name: '化学原理实验', score: 90 },
        { name: '高等生物学综合实验', score: 87 },
        { name: '分子生物学实验', score: 88 },
        { name: '生物制药工艺学实验', score: 89 },
      ],
    },
    next: {
      period: '2027.9 入学',
      institution: '北京协和医学院基础医学研究所',
      program: '直博（直接攻读博士学位）',
      advisor: '马润泽老师',
      research: '异染色质起始的分子机制',
      status: '即将入学',
    },
    honors: [
      {
        period: '2023.9 — 2024.9',
        items: ['优秀学生奖学金 · 三等奖'],
      },
      {
        period: '2024.9 — 2025.9',
        items: ['优秀学生奖学金 · 三等奖', '中国药科大学优秀青年志愿者'],
      },
      {
        period: '2024.9 — 2025.9',
        items: ['孟目的学生发展中心 · 干事'],
      },
    ],
    skills: [
      {
        label: '核心实验技能',
        items: ['亲和层析', 'SDS-PAGE 凝胶电泳', 'ELISA'],
      },
      {
        label: '项目中使用的方法',
        items: [
          '重组质粒设计（His-tag / SUMO-tag）',
          '同源重组与质粒构建',
          '蛋白表达与纯化',
          '凝胶排阻色谱（SEC）',
          '超滤浓缩',
          'Tag 酶切',
          '酸组装',
          '细胞流式细胞术',
        ],
      },
      {
        label: '软件',
        items: ['PyMOL', 'ChemDraw', 'SPSS'],
      },
    ],
    lastUpdated: '2026.12',
  },
  en: {
    name: 'Haichen Ke',
    role: 'Undergraduate, Biopharmaceuticals (Top-notch Innovation Class)',
    email: '2742017488@qq.com',
    profile:
      'Undergraduate in Biopharmaceuticals (Top-notch Innovation Class) at China Pharmaceutical University. Trained in protein expression, purification, and delivery systems; research interest: molecular mechanisms of heterochromatin initiation.',
    researchInterest: 'Molecular mechanisms of heterochromatin initiation',
    education: {
      institution: 'China Pharmaceutical University',
      program: 'Biopharmaceuticals (Top-notch Innovation Class)',
      period: 'Sep 2023 — present',
      gpa: '3.92 / 5.0',
      rank: '32 / 90',
      english: 'CET-4 471 · CET-6 475',
      coursework: [
        { name: 'Calculus I', score: 99 },
        { name: 'Principles of Chemistry', score: 92 },
        { name: 'Physics I', score: 94 },
        { name: 'Calculus II', score: 97 },
        { name: 'Physics II', score: 90 },
        { name: 'Organic Chemistry A', score: 90 },
        { name: 'Organic Chemistry B', score: 91 },
        { name: 'Drug Biosynthesis', score: 91 },
        { name: 'Principles of Chemistry Lab', score: 90 },
        { name: 'Comprehensive Biology Lab', score: 87 },
        { name: 'Molecular Biology Lab', score: 88 },
        { name: 'Biopharmaceutical Technology Lab', score: 89 },
      ],
    },
    next: {
      period: 'Starting Sep 2027',
      institution:
        'Institute of Basic Medical Sciences, Chinese Academy of Medical Sciences & Peking Union Medical College',
      program: 'Direct-entry Ph.D.',
      advisor: 'Runze Ma',
      research: 'Molecular mechanisms of heterochromatin initiation',
      status: 'Incoming',
    },
    honors: [
      {
        period: 'Sep 2023 — Sep 2024',
        items: ['Outstanding Student Scholarship, Third Class'],
      },
      {
        period: 'Sep 2024 — Sep 2025',
        items: [
          'Outstanding Student Scholarship, Third Class',
          'Outstanding Young Volunteer, China Pharmaceutical University',
        ],
      },
      {
        period: 'Sep 2024 — Sep 2025',
        items: ['Officer, Student Development Center, Mudi Meng Honors College'],
      },
    ],
    skills: [
      {
        label: 'Core lab skills',
        items: ['Affinity chromatography', 'SDS-PAGE', 'ELISA'],
      },
      {
        label: 'Methods used in projects',
        items: [
          'Recombinant plasmid design (His-tag / SUMO-tag)',
          'Homologous recombination and plasmid construction',
          'Protein expression and purification',
          'Size-exclusion chromatography (SEC)',
          'Ultrafiltration and concentration',
          'Tag cleavage',
          'Acid-induced assembly',
          'Flow cytometry',
        ],
      },
      {
        label: 'Software',
        items: ['PyMOL', 'ChemDraw', 'SPSS'],
      },
    ],
    lastUpdated: 'Dec 2026',
  },
};
