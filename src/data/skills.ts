import type { MarqueeItem, SkillCategory } from '../types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    number: '01',
    title: {
      en: 'Programming Languages',
      id: 'Bahasa Pemrograman',
    },
    items: [
      { name: { en: 'Python', id: 'Python' } },
      { name: { en: 'TypeScript', id: 'TypeScript' } },
      { name: { en: 'JavaScript', id: 'JavaScript' } },
      { name: { en: 'PHP', id: 'PHP' } },
      { name: { en: 'C++', id: 'C++' } },
      { name: { en: 'HTML & CSS', id: 'HTML & CSS' } },
    ],
  },
  {
    id: 'web-frameworks',
    number: '02',
    title: {
      en: 'Frontend & Web Frameworks',
      id: 'Frontend & Framework Web',
    },
    items: [
      { name: { en: 'React', id: 'React' } },
      { name: { en: 'Next.js', id: 'Next.js' } },
      { name: { en: 'Laravel', id: 'Laravel' } },
      { name: { en: 'Tailwind CSS', id: 'Tailwind CSS' } },
      { name: { en: 'Vite', id: 'Vite' } },
    ],
  },
  {
    id: 'backend-databases',
    number: '03',
    title: {
      en: 'Backend & Databases',
      id: 'Backend & Basis Data',
    },
    items: [
      { name: { en: 'Express', id: 'Express' } },
      { name: { en: 'MySQL', id: 'MySQL' } },
      { name: { en: 'SQLite', id: 'SQLite' } },
      { name: { en: 'SQL Fundamentals', id: 'Dasar SQL' } },
    ],
  },
  {
    id: 'ml-data',
    number: '04',
    title: {
      en: 'ML, Data & Image Processing',
      id: 'ML, Data & Pengolahan Citra',
    },
    items: [
      { name: { en: 'Scikit-learn', id: 'Scikit-learn' } },
      {
        name: {
          en: 'Apache Spark / PySpark',
          id: 'Apache Spark / PySpark',
        },
      },
      { name: { en: 'Hadoop HDFS', id: 'Hadoop HDFS' } },
      {
        name: {
          en: 'OpenCV & Image Filtering',
          id: 'OpenCV & Filter Citra',
        },
      },
      { name: { en: 'NumPy & Pandas', id: 'NumPy & Pandas' } },
      { name: { en: 'Chart.js & Recharts', id: 'Chart.js & Recharts' } },
    ],
  },
  {
    id: 'analysis',
    number: '05',
    title: {
      en: 'Systems & CS Foundations',
      id: 'Analisis Sistem & Fondasi CS',
    },
    items: [
      {
        name: {
          en: 'Systems & Requirements Analysis',
          id: 'Analisis Sistem & Kebutuhan',
        },
      },
      { name: { en: 'Workflow Modeling', id: 'Pemodelan Alur Kerja' } },
      { name: { en: 'Data Structures', id: 'Struktur Data' } },
      {
        name: {
          en: 'Object-Oriented Programming',
          id: 'Pemrograman Berorientasi Objek',
        },
      },
    ],
  },
  {
    id: 'ai-assisted',
    number: '06',
    title: {
      en: 'AI-Assisted Dev, Tools & IoT',
      id: 'Pengembangan Berbantuan AI, Tools & IoT',
    },
    items: [
      {
        name: {
          en: 'AI-Assisted Software Workflows',
          id: 'Alur Kerja Berbantuan AI',
        },
      },
      { name: { en: 'Git / GitHub', id: 'Git / GitHub' } },
      { name: { en: 'Docker Compose', id: 'Docker Compose' } },
      { name: { en: 'Cloud Fundamentals', id: 'Dasar Komputasi Awan' } },
      {
        name: {
          en: 'Arduino & Basic IoT Assembly',
          id: 'Arduino & Perakitan IoT Dasar',
        },
      },
    ],
  },
];

/* Curated Interactive Marquee Stack Items with Custom Vector Logos (Theme-Aware, Zero Blue) */
export const SKILL_LOGOS: Record<string, string> = {
  python: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-3.2 0-3.5 1.4-3.5 3v2h5.5v1H6.5C4.6 9 3.5 10.2 3.5 12.5S4.6 16 6.5 16H8v-2.2c0-1.6 1.2-2.8 2.8-2.8h3.4c1.2 0 2.3-1 2.3-2.3V6c0-1.6-1.3-3-4.5-3Z"/><path d="M12 21c3.2 0 3.5-1.4 3.5-3v-2H10v-1h7.5c1.9 0 3-1.2 3-3.5S19.4 8 17.5 8H16v2.2c0 1.6-1.2 2.8-2.8 2.8H9.8c-1.2 0-2.3 1-2.3 2.3V18c0 1.6 1.3 3 4.5 3Z"/><circle cx="10" cy="5.75" r="0.8" fill="currentColor" stroke="none"/><circle cx="14" cy="18.25" r="0.8" fill="currentColor" stroke="none"/></svg>`,
  typescript: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M7.5 10.5h4.5"/><path d="M9.75 10.5v6"/><path d="M16.8 11.4a1.6 1.6 0 0 0-1.5-.9c-.9 0-1.6.5-1.6 1.3 0 .9.9 1.2 1.8 1.5.9.3 1.5.8 1.5 1.7 0 .9-.7 1.6-1.8 1.6a2.1 2.1 0 0 1-1.8-.8"/></svg>`,
  react: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9" ry="3.8"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)"/></svg>`,
  laravel: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 6.5 9 4l4.5 2.5v5l4.5-2.5 2.5 1.5v5L16 18l-4.5-2.5L7 18l-2.5-1.5v-10Z"/><path d="M4.5 6.5 9 9l4.5-2.5"/><path d="M9 9v5.5"/><path d="M16 12.5V18"/></svg>`,
  tailwind: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 10.5c1-2.5 2.6-3.5 4.8-3 1.5.3 2.4 1.4 3.4 2.3.8.8 1.6 1.5 3.1 1.2 1.1-.2 2-.9 2.7-2.2-1 2.5-2.6 3.5-4.8 3-1.5-.3-2.4-1.4-3.4-2.3-.8-.8-1.6-1.5-3.1-1.2-1.1.2-2 .9-2.7 2.2Z"/><path d="M3.5 16.5c1-2.5 2.6-3.5 4.8-3 1.5.3 2.4 1.4 3.4 2.3.8.8 1.6 1.5 3.1 1.2 1.1-.2 2-.9 2.7-2.2-1 2.5-2.6 3.5-4.8 3-1.5-.3-2.4-1.4-3.4-2.3-.8-.8-1.6-1.5-3.1-1.2-1.1.2-2 .9-2.7 2.2Z"/></svg>`,
  express: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M7.5 10h4.5"/><path d="M7.5 12h3.5"/><path d="M7.5 14h4.5"/><path d="m14 10 3.5 4"/><path d="m17.5 10-3.5 4"/></svg>`,
  sql: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13"/><path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8"/></svg>`,
  scikitlearn: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5h16"/><path d="M4 4.5v15"/><path d="M5.5 16.5c3.5 0 4.5-8 8.5-8s4.5-2.5 5.5-3.5"/><circle cx="8" cy="9" r="1.3" fill="currentColor" stroke="none"/><circle cx="11" cy="7" r="1.3" fill="currentColor" stroke="none"/><circle cx="15.5" cy="15.5" r="1.3" fill="currentColor" stroke="none"/><circle cx="18" cy="13" r="1.3" fill="currentColor" stroke="none"/></svg>`,
  spark: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2.5 4.5 13.5 11.5 13.5 10.5 21.5 19.5 10.5 12.5 10.5 13 2.5"/></svg>`,
  opencv: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="12" cy="12" r="3.5"/><path d="m7.5 16.5 2.2-2.2"/><path d="M16.8 8.2h.01"/></svg>`,
  systems: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="7" height="6" rx="1.5"/><rect x="13.5" y="4" width="7" height="6" rx="1.5"/><rect x="8.5" y="14" width="7" height="6" rx="1.5"/><path d="M7 10v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2"/><path d="M12 12v2"/></svg>`,
  git: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.5" cy="6" r="2.2"/><circle cx="17.5" cy="8.5" r="2.2"/><circle cx="6.5" cy="18" r="2.2"/><path d="M6.5 8.2v7.6"/><path d="M17.5 10.7c0 3.6-2.4 5.1-8.8 6.4"/></svg>`,
  docker: `<svg class="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13.5h15.5c1.5 0 2.5-.6 3-2-.7-.4-1.5-.4-2.2 0 .1-.9-.3-1.8-1-2.3-.7.6-1 1.4-.9 2.3H3v2c0 3.6 3.1 6 7.5 6 4.8 0 8.5-2.6 9.5-6"/><rect x="6" y="10" width="2.8" height="2.4"/><rect x="9.8" y="10" width="2.8" height="2.4"/><rect x="13.6" y="10" width="2.8" height="2.4"/><rect x="9.8" y="6.8" width="2.8" height="2.4"/></svg>`,
};

export const MARQUEE_ITEMS: MarqueeItem[] = [
  { label: 'Python', icon: 'python', categoryId: 'programming' },
  { label: 'TypeScript', icon: 'typescript', categoryId: 'programming' },
  { label: 'React', icon: 'react', categoryId: 'web-frameworks' },
  { label: 'Laravel', icon: 'laravel', categoryId: 'web-frameworks' },
  { label: 'Tailwind CSS', icon: 'tailwind', categoryId: 'web-frameworks' },
  { label: 'Express', icon: 'express', categoryId: 'backend-databases' },
  { label: 'MySQL & SQLite', icon: 'sql', categoryId: 'backend-databases' },
  { label: 'Scikit-learn', icon: 'scikitlearn', categoryId: 'ml-data' },
  { label: 'Apache Spark / MLlib', icon: 'spark', categoryId: 'ml-data' },
  { label: 'OpenCV & Image Lab', icon: 'opencv', categoryId: 'ml-data' },
  { label: 'Systems Analysis', icon: 'systems', categoryId: 'analysis' },
  { label: 'Git / GitHub', icon: 'git', categoryId: 'ai-assisted' },
  { label: 'Docker Compose', icon: 'docker', categoryId: 'ai-assisted' },
];
