import type { Education } from '../types';

export const EDUCATION: Education[] = [
  {
    id: 'unesa',
    index: '01',
    institution: 'Universitas Negeri Surabaya',
    program: { en: 'Informatics Engineering', id: 'Teknik Informatika' },
    period: { en: 'August 2024 – Present', id: 'Agustus 2024 – Sekarang' },
  },
  {
    id: 'sman3-jombang',
    index: '02',
    institution: 'SMA Negeri 3 Jombang',
    program: {
      en: 'Mathematics and Science',
      id: 'Matematika dan Ilmu Pengetahuan Alam (MIPA)',
    },
    period: { en: 'July 2021 – May 2024', id: 'Juli 2021 – Mei 2024' },
  },
];
