import type { Profile } from '../types';

export const PROFILE: Profile = {
  name: 'Novanda Ega Arenta',
  shortName: 'Novanda',
  fallbackInitials: 'NE',
  educationCaption: {
    en: 'Informatics Engineering — Universitas Negeri Surabaya',
    id: 'Teknik Informatika — Universitas Negeri Surabaya',
  },
  positioning: {
    en: 'Computer Science Student',
    id: 'Mahasiswa Teknik Informatika',
  },
  headlineParts: {
    en: {
      before: 'Exploring Technology. Building ',
      emphasis: 'Solutions.',
      after: ' Growing Through Every Project.',
    },
    id: {
      before: 'Mengeksplorasi Teknologi. Membangun ',
      emphasis: 'Solusi.',
      after: ' Bertumbuh Melalui Setiap Proyek.',
    },
  },
  heroDescription: {
    en: 'An Informatics Engineering student interested in Machine Learning, Systems Analysis, and AI-Assisted Software Development. I enjoy exploring how technology can solve practical problems and continuously improve my skills through projects and experimentation.',
    id: 'Mahasiswa Teknik Informatika yang tertarik pada Machine Learning, Analisis Sistem, dan Pengembangan Perangkat Lunak Berbantuan AI. Saya senang mengeksplorasi bagaimana teknologi dapat menyelesaikan masalah nyata serta terus mengasah kemampuan melalui proyek dan eksperimen.',
  },
  aboutParagraphs: {
    en: [
      'I am an Informatics Engineering student at Universitas Negeri Surabaya (UNESA) with a strong curiosity for how software and data-driven systems solve practical problems.',
      'Through coursework, collaborative academic projects, and campus activities—including serving as a laboratory teaching assistant—I am continuously strengthening my fundamentals in programming, data structures, and structured problem solving.',
      'Currently, my main areas of exploration are Machine Learning, Systems & Data Analysis, and AI-Assisted Software Development. I prefer learning through hands-on implementation: breaking requirements down clearly, experimenting with tools, validating outputs, and refining solutions step by step.',
    ],
    id: [
      'Saya adalah mahasiswa Teknik Informatika di Universitas Negeri Surabaya (UNESA) yang memiliki ketertarikan besar pada bagaimana perangkat lunak dan sistem berbasis data dapat membantu menyelesaikan permasalahan nyata.',
      'Melalui perkuliahan, proyek akademik kolaboratif, serta aktivitas kampus—termasuk berperan sebagai asisten praktikum—saya terus memperkuat fondasi saya di bidang pemrograman, struktur data, dan pemecahan masalah secara terstruktur.',
      'Saat ini, fokus eksplorasi utama saya mencakup Machine Learning, Analisis Sistem & Data, serta Pengembangan Perangkat Lunak Berbantuan AI. Saya lebih menyukai proses belajar melalui praktik langsung: menguraikan kebutuhan secara jelas, bereksperimen dengan teknologi, memvalidasi hasil, dan menyempurnakan solusi langkah demi langkah.',
    ],
  },
  interests: [
    { en: 'Machine Learning', id: 'Machine Learning', skillCategoryId: 'ml-data' },
    {
      en: 'Systems & Data Analysis',
      id: 'Analisis Sistem & Data',
      skillCategoryId: 'analysis',
    },
    {
      en: 'AI-Assisted Software Development',
      id: 'Pengembangan Perangkat Lunak Berbantuan AI',
      skillCategoryId: 'ai-assisted',
    },
  ],
  photo: {
    src: '/images/profile.jpg',
    alt: {
      en: 'Portrait photo of Novanda Ega Arenta',
      id: 'Foto profil Novanda Ega Arenta',
    },
  },
  internshipStatus: {
    enabled: false,
    label: {
      en: 'Open to Internship Opportunities',
      id: 'Terbuka untuk Kesempatan Magang',
    },
  },
  contact: {
    email: 'novanda.arenta@gmail.com',
    github: 'https://github.com/zenoxyn',
    githubHandle: 'github.com/zenoxyn',
    linkedin: 'https://www.linkedin.com/in/novanda-ega-arenta/',
    linkedinHandle: 'in/novanda-ega-arenta',
    instagram: {
      url: 'https://www.instagram.com/novanda_arenta/',
      handle: '@novanda_arenta',
      enabled: true,
    },
  },
};
