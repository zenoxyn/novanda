import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'nutritumbuh',
    title: 'NutriTumbuh',
    year: '2026',
    context: {
      en: 'Team Project (13 Members) — UNESATECHQUEST 11',
      id: 'Proyek Tim (13 Anggota) — UNESATECHQUEST 11',
    },
    role: {
      en: 'System Analyst & Machine Learning Developer',
      id: 'Analis Sistem & Pengembang Machine Learning',
    },
    shortDescription: {
      en: 'Child nutrition monitoring and stunting-prevention platform combining WHO anthropometric tracking, daily intake logging, and two ML models. Originally built in Laravel and rebuilt in React for live Vercel demo.',
      id: 'Platform pemantauan gizi anak dan pencegahan stunting yang menggabungkan pelacakan antropometri WHO, pencatatan asupan harian, dan dua model ML. Sistem asli dibangun dengan Laravel dan dibuat ulang menggunakan React untuk demo Vercel.',
    },
    category: 'AI & Machine Learning',
    secondaryCategories: ['Full-Stack Web'],
    technologies: ['Laravel', 'Python', 'Scikit-learn', 'React', 'TypeScript'],
    originalTechnologies: ['Laravel', 'PHP', 'Python', 'Scikit-learn', 'MySQL'],
    demoTechnologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Express'],
    stackNote: {
      en: 'The original production-oriented architecture was developed as a full-stack Laravel system integrated with Python/Scikit-learn ML models. The public Vercel demo was rebuilt in React (with an in-memory store) specifically for stateless cloud hosting.',
      id: 'Sistem aslinya dikembangkan sebagai aplikasi web full-stack menggunakan Laravel yang terintegrasi dengan model ML Python/Scikit-learn. Versi demo publik di Vercel dibangun ulang secara keseluruhan dengan React (penyimpanan in-memory) agar dapat di-hosting di Vercel.',
    },
    thumbnail: '/assets/aistudio/01-NutriTumbuh_cf34cac2.webp',
    overview: {
      en: 'NutriTumbuh unites toddler anthropometric tracking (WHO Z-Scores BB/U, TB/U, BB/TB for 0–60 months) and daily food intake evaluation across three interconnected workflows: Parents, Posyandu Cadres, and Reference Admin. Built around Permenkes No. 2/2020, AKG 2019, and TKPI 2020 standards, it integrates ML1 (risk classification) and ML2 (hybrid recipe ranking across 93 toddler menus).',
      id: 'NutriTumbuh menyatukan pemantauan antropometri balita (Z-Score WHO BB/U, TB/U, BB/TB usia 0–60 bulan) serta evaluasi asupan harian dalam alur kerja tiga peran: Orang Tua, Kader Posyandu, dan Admin Referensi. Aplikasi mengacu pada standar Permenkes No. 2/2020, AKG 2019, dan TKPI 2020, serta mengintegrasikan model ML1 (klasifikasi risiko) dan ML2 (rekomendasi 93 resep balita hybrid).',
    },
    mainFeatures: {
      en: [
        'Anthropometric Z-Score evaluation using 729 WHO curves (0–60 months)',
        'Daily intake tracking referencing 1,146+ TKPI 2020 food items and AKG 2019',
        'ML1 risk classification and ML2 hybrid-ranked recommendations across 93 standardized recipes with allergen info',
        '3-role workspace for Parents, Posyandu Health Volunteers, and Reference Admin',
      ],
      id: [
        'Evaluasi antropometri Z-Score mengacu pada 729 kurva WHO (usia 0–60 bulan)',
        'Pencatatan asupan makanan harian berbasis 1.146+ bahan pangan TKPI 2020 dan AKG 2019',
        'Klasifikasi risiko ML1 serta rekomendasi 93 resep balita terstandar (takaran, tekstur, alergen) via ML2',
        'Ruang kerja terhubung untuk 3 peran: Orang Tua, Kader Posyandu, dan Admin Referensi',
      ],
    },
    personalContribution: {
      en: 'Initiated the core concept within a 13-person team, authored system requirements analysis (SKPL foundation), curated training datasets manually, built ML1 and ML2 models, handled core development deliverables, and rebuilt the React demo for Vercel.',
      id: 'Menginisiasi konsep sistem dalam tim 13 orang, menyusun analisis kebutuhan & spesifikasi sistem (dasar SKPL), mengumpulkan serta mengolah dataset ML secara manual, mengembangkan model ML1 dan ML2, menangani pengembangan inti, serta membangun ulang versi demo React untuk Vercel.',
    },
    limitations: {
      en: [
        'Serves strictly as a nutrition monitoring aid, not a clinical or medical diagnostic tool.',
        'Vercel demo runs on a React rebuild without persistent database storage; the original system uses Laravel.',
        'Does not publish unverified clinical validation or exaggerated accuracy claims.',
      ],
      id: [
        'Berfungsi sebagai alat bantu pemantauan gizi, bukan alat diagnosis medis atau klinis.',
        'Demo Vercel adalah versi implementasi ulang berbasis React tanpa database permanen; sistem aslinya dibangun dengan Laravel.',
        'Tidak mencantumkan klaim akurasi atau validasi klinis yang belum terverifikasi.',
      ],
    },
    repositoryUrl: 'https://github.com/zenoxyn/NutriTumbuh',
    liveUrl: 'https://nutri-tumbuh.vercel.app/',
    status: 'Featured',
    featured: true,
    visibility: 'public',
  },
  {
    id: 'nihongo-journey',
    title: 'Nihongo Journey',
    year: '2026',
    context: {
      en: 'Personal Project',
      id: 'Proyek Pribadi',
    },
    role: {
      en: 'Solo Developer',
      id: 'Pengembang Tunggal (Solo Developer)',
    },
    shortDescription: {
      en: 'An RPG-inspired self-paced Japanese learning platform guiding learners from kana fundamentals to JLPT N5 readiness with 118 structured lessons, SRS reviews, dictionary, drills, and exam simulations.',
      id: 'Platform belajar bahasa Jepang mandiri bergaya RPG dari pengenalan kana hingga kesiapan JLPT N5 dengan 118 pelajaran terstruktur, review SRS, kamus, latihan, dan simulasi ujian.',
    },
    category: 'Frontend & EdTech',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Local Storage'],
    thumbnail: '/assets/aistudio/02-Nihongo_Journey_a3844ae6.webp',
    overview: {
      en: 'Nihongo Journey ("Chronicles of N5") is a standalone, authentication-free Japanese learning studio. Learners progress through 220 Hiragana and Katakana characters, vocabulary, grammar, Kanji, an N5 dictionary, custom personal vocabulary lists, Spaced Repetition System (SRS) queues, and 3 JLPT N5 exam simulation packages directly in the browser.',
      id: 'Nihongo Journey ("Chronicles of N5") merupakan aplikasi belajar bahasa Jepang mandiri yang dapat langsung dipakai tanpa autentikasi atau backend. Pengguna dapat menempuh jalur belajar 220 karakter Hiragana & Katakana, kosakata, tata bahasa, Kanji, kamus referensi N5, kosakata pribadi, antrean review SRS, serta 3 paket simulasi ujian JLPT N5.',
    },
    mainFeatures: {
      en: [
        '118 structured lessons covering 220 Hiragana/Katakana characters, vocabulary, grammar, and Kanji',
        'Spaced Repetition System (SRS) review queue, N5 dictionary, and personal vocabulary book',
        'Reading/listening practice drills and 3 JLPT N5 exam simulation packages',
        'RPG progression tracking (XP, levels, daily streak) persisted in localStorage',
      ],
      id: [
        'Jalur belajar 118 pelajaran terstruktur mencakup 220 karakter Hiragana/Katakana, kosakata, tata bahasa, dan Kanji',
        'Sistem review Spaced Repetition System (SRS), Kamus & Referensi N5, dan Kosakata Pribadi',
        'Latihan membaca/menyimak serta 3 paket simulasi ujian JLPT N5',
        'Pelacakan progres bergaya RPG (XP, level, streak harian) tersimpan di localStorage',
      ],
    },
    personalContribution: {
      en: 'Designed and engineered the entire application independently, including the 118-lesson curriculum structure, RPG-themed dashboard, SRS review scheduling, exam simulator, and browser persistence.',
      id: 'Merancang dan membangun seluruh aplikasi secara mandiri, mulai dari struktur kurikulum 118 pelajaran, antarmuka bertema RPG, penjadwalan review SRS, simulator ujian, hingga penyimpanan progres lokal.',
    },
    limitations: {
      en: [
        'Frontend-only architecture with no backend server, cloud sync, or user accounts.',
        'All progress and SRS schedules remain stored locally on the user’s browser via localStorage.',
      ],
      id: [
        'Arsitektur frontend-only tanpa server backend, sinkronisasi cloud, atau akun pengguna.',
        'Seluruh progres belajar dan jadwal SRS tersimpan secara lokal di browser melalui localStorage.',
      ],
    },
    repositoryUrl: 'https://github.com/zenoxyn/nihongo-journey',
    liveUrl: 'https://nihongo-journey-pied.vercel.app/',
    status: 'Featured',
    featured: true,
    visibility: 'public',
  },
  {
    id: 'fp-growth-mba',
    title: 'Dunnhumby FP-Growth Market Basket Analytics',
    year: '2026',
    context: {
      en: 'Big Data Course Team Project',
      id: 'Proyek Tim Mata Kuliah Big Data',
    },
    role: {
      en: 'Member 4 — Experimentation & Results Evaluation',
      id: 'Anggota 4 — Eksperimen & Evaluasi Hasil',
    },
    shortDescription: {
      en: 'Distributed market basket analysis across 275,889 Dunnhumby retail baskets using Hadoop HDFS, PySpark, and Spark MLlib FP-Growth across 24 experiment runs, paired with an interactive research showcase.',
      id: 'Analisis keranjang belanja terdistribusi pada 275.889 transaksi Dunnhumby memakai Hadoop HDFS, PySpark, dan Spark MLlib FP-Growth dalam 24 skenario eksperimen, disajikan lewat showcase riset interaktif.',
    },
    category: 'Data & Big Data',
    technologies: [
      'Python',
      'Apache Spark',
      'PySpark',
      'Hadoop HDFS',
      'Spark MLlib',
      'Docker Compose',
    ],
    thumbnail:
      '/assets/aistudio/03-Dunnhumby_FP-Growth_Market_Basket_Analytics_4d883dda.webp',
    overview: {
      en: 'Built for a university Big Data course, this project mines retail co-purchase structure across 275,889 customer baskets (2,500 households, 92,015 unique SKUs) from Dunnhumby The Complete Journey using Hadoop HDFS 3.4.3 and Spark 3.5.6 MLlib FP-Growth across 24 reproducible runs. Findings are showcased in a bilingual interactive web app with Presentation Mode and an Association Network Preview.',
      id: 'Proyek mata kuliah Big Data ini menambang pola pembelian bersama pada 275.889 keranjang belanja (2.500 rumah tangga, 92.015 SKU unik) dari dataset Dunnhumby The Complete Journey menggunakan Hadoop HDFS 3.4.3 dan Spark 3.5.6 MLlib FP-Growth lewat 24 eksekusi eksperimen. Temuan disajikan dalam showcase web dwibahasa lengkap dengan Presentation Mode dan Association Network Preview.',
    },
    mainFeatures: {
      en: [
        'Co-purchase mining across 275,889 baskets and 92,015 mapped SKUs (0 unmatched IDs)',
        '24 reproducible FP-Growth experiment runs (23 completed, 1 OOM benchmark) peaking at 54 rules from 411 itemsets (Max Lift 34.05x)',
        'Interactive Association Network Preview (e.g., Bananas -> Apples Gala 4.75x, Strawberries 4.13x)',
        'Bilingual (EN/ID) research showcase website with dedicated Presentation Mode',
      ],
      id: [
        'Penambangan pola belanja pada 275.889 keranjang dan 92.015 SKU terpetakan (0 ID tak cocok)',
        '24 eksperimen FP-Growth yang dapat direproduksi (23 selesai, 1 OOM benchmark) dengan puncak 54 rules dari 411 itemsets (Max Lift 34,05x)',
        'Pratinjau jaringan asosiasi interaktif (contoh: Bananas -> Apples Gala 4,75x, Strawberries 4,13x)',
        'Website showcase riset dwibahasa (EN/ID) dilengkapi Presentation Mode untuk pemaparan hasil',
      ],
    },
    personalContribution: {
      en: 'Implemented experimentation scripts, ran support/confidence parameter comparisons, evaluated frequent itemsets and association rules, documented analytical findings, and built the interactive research showcase site.',
      id: 'Mengimplementasikan skrip eksperimen, menjalankan variasi parameter support/confidence, mengevaluasi metrik frequent itemsets dan association rules, mendokumentasikan temuan, serta membangun situs showcase riset interaktif.',
    },
    limitations: {
      en: [
        'Course team project; team infrastructure is clearly separated from personal experimentation, evaluation, and showcase deliverables.',
        'The Vercel deployment renders precomputed experiment results statically rather than running a live Spark cluster in the browser.',
      ],
      id: [
        'Merupakan proyek tim mata kuliah; peran tim dipisahkan secara jelas dari kontribusi pribadi di bagian eksperimen, evaluasi, dan showcase.',
        'Demo Vercel menyajikan hasil eksperimen yang sudah dihitung sebelumnya, bukan menjalankan kluster Spark secara langsung di browser.',
      ],
    },
    repositoryUrl:
      'https://github.com/zenoxyn/Dunnhumby-FP-Growth-Market-Basket-Analytics',
    liveUrl: 'https://dunnhumby-fp-growth-market-basket-a.vercel.app/',
    status: 'Featured',
    featured: true,
    visibility: 'public',
  },
  {
    id: 'hdin',
    title: 'HDin',
    year: '2026',
    context: {
      en: 'Personal Project',
      id: 'Proyek Pribadi',
    },
    role: {
      en: 'Solo Developer (AI-Assisted Development)',
      id: 'Pengembang Tunggal (Berbantuan AI)',
    },
    shortDescription: {
      en: 'Browser-based photo restoration and enhancement studio with Studio & Batch modes, 6 restoration presets, interactive comparison sliders, and Auto-Optimize—all running locally without uploading photos.',
      id: 'Studio restorasi dan peningkatan kualitas foto berbasis browser dengan mode Studio & Batch, 6 profil restorasi, slider perbandingan interaktif, dan Auto-Optimasi—diproses lokal tanpa unggah ke server.',
    },
    category: 'Image Processing',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    thumbnail: '/assets/aistudio/04-HDin_44fd1aa1.webp',
    overview: {
      en: 'HDin performs client-side photo restoration directly in the browser (supporting drag-and-drop, Ctrl+V paste, and Batch processing) so images stay private on the user’s device. It applies progressive stepped resampling (1×/2×/4×), 3×3 bilateral-like denoising, and 3×3 Gaussian unsharp masking alongside 6 tailored restoration presets.',
      id: 'HDin memproses restorasi foto sepenuhnya di browser (mendukung drag-and-drop, tempel gambar Ctrl+V, serta mode Batch) sehingga privasi foto terjaga tanpa unggah ke server. Pemrosesan menggunakan progressive stepped resampling (1×/2×/4×), 3×3 bilateral-like denoising, dan 3×3 Gaussian unsharp mask.',
    },
    mainFeatures: {
      en: [
        'Single-image Studio and multi-image Batch enhancement modes with HD export',
        'Progressive 1× / 2× / 4× upscaling, edge-preserving 3×3 denoising, and unsharp masking',
        '6 restoration presets (Natural HD, Portrait, Old Photo, Night/High ISO, Landscape, Ultra 4K Print) and 7 detail sliders',
        'Automatic image condition analysis (brightness, sharpness, noise) with one-click Auto-Optimize and Split/Side-by-Side comparison views',
      ],
      id: [
        'Mode Studio tunggal dan mode Batch multi-foto dengan ekspor hasil HD',
        'Upscaling progresif 1× / 2× / 4×, peredam noise 3×3 penjaga tepi, dan penajaman unsharp mask',
        '6 profil restorasi (Natural HD, Potret & Wajah, Foto Lama, Malam & ISO Tinggi, Lanskap, Cetak Ultra 4K) beserta 7 slider detail',
        'Analisis kondisi foto otomatis (cahaya, ketajaman, noise) dengan Auto-Optimasi serta mode banding Geser/Sejajar',
      ],
    },
    personalContribution: {
      en: 'Built the full studio interface, comparison views, preset calibration, and client-side image enhancement pipeline independently using an AI-assisted development workflow.',
      id: 'Membangun antarmuka studio, mode perbandingan visual, kalibrasi preset, serta pipeline peningkatan kualitas citra di sisi klien secara mandiri dengan alur kerja berbantuan AI.',
    },
    limitations: {
      en: [
        'Processing runs on client-side browser canvas algorithms without server-side GPU super-resolution models.',
        'Developed independently using an AI-assisted software workflow.',
      ],
      id: [
        'Pemrosesan berjalan menggunakan algoritma kanvas browser di sisi klien tanpa model super-resolution GPU di server.',
        'Dikembangkan secara mandiri dengan memanfaatkan alur kerja pengembangan berbantuan AI.',
      ],
    },
    repositoryUrl: 'https://github.com/zenoxyn/HDin',
    liveUrl: 'https://hd-in-three.vercel.app/',
    status: 'Approved',
    featured: false,
    visibility: 'public',
  },
  {
    id: 'bongkarjudol',
    title: 'BongkarJudol',
    year: '2026',
    context: {
      en: 'Digital Literacy Course Team Project',
      id: 'Proyek Tim Mata Kuliah Literasi Digital',
    },
    role: {
      en: 'Full-Stack Team Member',
      id: 'Anggota Tim Pengembangan Full-Stack',
    },
    shortDescription: {
      en: 'A full-stack educational web app uncovering online gambling math and risk via a virtual-coin slot simulator, 100,000-spin Monte Carlo evidence, RTP/loss charts, and pre/post-tests.',
      id: 'Aplikasi web edukasi full-stack yang membongkar matematika dan risiko judi online melalui simulator koin mainan, bukti uji Monte Carlo 100.000 putaran, grafik RTP/rugi, serta pre/post-test.',
    },
    category: 'Full-Stack Web',
    secondaryCategories: ['Frontend & EdTech'],
    technologies: [
      'React',
      'TypeScript',
      'Express',
      'SQLite',
      'Tailwind CSS',
      'Chart.js',
    ],
    originalTechnologies: [
      'Express',
      'SQLite',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Chart.js',
    ],
    demoTechnologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Chart.js',
      'Local Storage',
    ],
    stackNote: {
      en: 'Developed as a full-stack team project using Express and SQLite alongside React, TypeScript, and Chart.js. The Vercel live demo runs an adapted static client-side build backed by localStorage.',
      id: 'Dikembangkan sebagai proyek tim full-stack menggunakan Express dan SQLite bersama React, TypeScript, dan Chart.js. Versi live demo Vercel menjalankan build statis client-side dengan localStorage.',
    },
    thumbnail: '/assets/aistudio/05-BongkarJudol_d65a996e.webp',
    overview: {
      en: 'Developed as a full-stack Digital Literacy course team project (Express + SQLite architecture alongside React 19, TypeScript, Tailwind CSS, and Chart.js), BongkarJudol illustrates how RNG, house edge, and variance erode player balances over time. Users test a 6×5 virtual-coin simulator (zero real money) backed by a 100,000-trial Monte Carlo proof (75.2% observed RTP, 24.8% house edge, 80.3% losing-spin odds).',
      id: 'Dikembangkan sebagai proyek tim full-stack mata kuliah Literasi Digital (arsitektur Express + SQLite bersama React 19, TypeScript, Tailwind CSS, dan Chart.js), BongkarJudol membuktikan bagaimana RNG, house edge, dan variansi menggerus saldo pemain. Pengguna mencoba simulator 6×5 berkoin mainan (tanpa uang asli) yang didukung uji Monte Carlo 100.000 putaran (RTP 75,2%, potongan bandar 24,8%, 80,3% peluang rugi).',
    },
    mainFeatures: {
      en: [
        '6×5 tumble/cluster virtual-coin simulator capped at 100 spins or 15 minutes with zero real-money transactions',
        '100,000-spin Monte Carlo evidence showing 75.2% RTP, 24.8% house edge, and 80.3% losing-spin rate',
        'Session analytics dashboard with Chart.js payout distribution and per-spin balance charts',
        '5 anti-gambling literacy modules plus explained pre-test and post-test quizzes',
      ],
      id: [
        'Simulator 6×5 koin virtual (batas 100 putaran atau 15 menit) tanpa uang asli atau koneksi situs judi',
        'Bukti uji Monte Carlo 100.000 putaran: RTP teramati 75,2%, potongan bandar 24,8%, dan peluang rugi 80,3%',
        'Halaman statistik dengan grafik distribusi pembayaran Chart.js dan riwayat putaran',
        '5 topik materi literasi beserta kuis pre-test dan post-test lengkap dengan pembahasan',
      ],
    },
    personalContribution: {
      en: 'Collaborated within the full-stack team project on the simulation flow, session and quiz state handling, and probability data presentation.',
      id: 'Berkolaborasi dalam proyek tim full-stack untuk merancang alur simulasi, pengelolaan sesi dan kuis, serta penyajian data probabilitas edukatif.',
    },
    limitations: {
      en: [
        'Strictly an educational awareness simulator; no real gambling or monetary mechanisms exist.',
        'Course team project; while engineered with Express + SQLite full-stack origins, the Vercel deployment runs statically via localStorage.',
      ],
      id: [
        'Murni aplikasi simulasi edukasi literasi; tidak ada transaksi uang riil atau mekanik perjudian.',
        'Merupakan proyek tim mata kuliah dengan implementasi full-stack Express + SQLite, sementara demo Vercel berjalan statis menggunakan localStorage.',
      ],
    },
    repositoryUrl: 'https://github.com/zenoxyn/bongkarjudol',
    liveUrl: 'https://bongkarjudol-topaz.vercel.app/',
    status: 'Approved',
    featured: false,
    visibility: 'public',
  },
  {
    id: 'aif-c01-prep-studio',
    title: 'AIF-C01 Prep Studio',
    year: '2026',
    context: {
      en: 'Personal Project',
      id: 'Proyek Pribadi',
    },
    role: {
      en: 'Solo Developer',
      id: 'Pengembang Tunggal (Solo Developer)',
    },
    shortDescription: {
      en: 'An independent self-study workspace for AWS Certified AI Practitioner (AIF-C01) prep featuring 22 lessons across 5 exam domains, an AWS services guide, 520+ practice questions, SRS review, and an exam simulator.',
      id: 'Platform belajar mandiri independen untuk persiapan AWS Certified AI Practitioner (AIF-C01) berisi 22 pelajaran di 5 domain ujian, panduan layanan AWS, 520+ soal latihan, review SRS, dan simulator ujian.',
    },
    category: 'Frontend & EdTech',
    secondaryCategories: ['AI & Machine Learning'],
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    thumbnail: '/assets/aistudio/06-AIF-C01_Prep_Studio_38a97156.webp',
    overview: {
      en: 'AIF-C01 Prep Studio organizes self-paced preparation across all 5 official AIF-C01 domains (AI & ML Fundamentals, Generative AI, FM Applications, Responsible AI, and Security & Governance). Learners can study 22 lessons, compare AWS services, practice 520+ AI-assisted exam-style questions, review missed items via SRS, and take timed 65-question / 90-minute mock exams without API keys.',
      id: 'AIF-C01 Prep Studio menyusun materi belajar mandiri untuk seluruh 5 domain resmi AIF-C01 (AI & ML Fundamentals, Generative AI, FM Applications, Responsible AI, dan Security & Governance). Tersedia 22 pelajaran, panduan perbandingan layanan AWS, 520+ soal latihan berbantuan AI, antrean SRS, serta simulator ujian 65 soal / 90 menit tanpa API key.',
    },
    mainFeatures: {
      en: [
        '22 structured lessons spanning all 5 AIF-C01 domains with weighted domain mastery analytics',
        'Interactive AWS Services Guide comparing Amazon Bedrock, SageMaker, Rekognition, and related services',
        '520+ practice questions, Quick 10-Q drills, SRS review queue, and 65-question / 90-minute Exam Simulator (700/1000 benchmark)',
        'Client-side persistence with light/dark theme toggle and zero API key requirement',
      ],
      id: [
        '22 pelajaran terstruktur pada 5 domain AIF-C01 lengkap dengan analitik penguasaan berbobot per domain',
        'Panduan Layanan AWS interaktif untuk membandingkan Amazon Bedrock, SageMaker, dan layanan terkait',
        '520+ soal latihan, kuis cepat 10 soal, antrean review SRS, dan Simulator Ujian 65 soal / 90 menit (standar 700/1000)',
        'Penyimpanan progres di browser dengan tema gelap/terang tanpa perlu API key',
      ],
    },
    personalContribution: {
      en: 'Designed and developed the self-study platform independently, structuring the domain curriculum, practice engine, and AI-assisted question bank.',
      id: 'Merancang dan membangun platform belajar mandiri secara penuh, termasuk struktur kurikulum domain, mesin latihan, serta bank soal berbantuan AI.',
    },
    limitations: {
      en: [
        'Independent learning project not affiliated with AWS or official AWS exam banks.',
        'Building this study tool does not constitute or imply holding an AWS Certified AI Practitioner credential.',
      ],
      id: [
        'Proyek belajar independen dan bukan produk resmi atau terafiliasi dengan bank soal resmi AWS.',
        'Keberadaan aplikasi belajar ini tidak menyatakan atau menyiratkan kepemilikan sertifikasi resmi AWS.',
      ],
    },
    repositoryUrl: 'https://github.com/zenoxyn/aif-c01-prep-studio',
    liveUrl: 'https://aif-c01-exam-preparation.vercel.app/',
    status: 'Approved',
    featured: false,
    visibility: 'public',
  },
  {
    id: 'adaptive-median-lab',
    title: 'Adaptive Median Lab',
    year: '2025',
    context: {
      en: 'Completed Academic Project',
      id: 'Proyek Akademik Selesai',
    },
    role: {
      en: 'Developer (Academic Project)',
      id: 'Pengembang (Proyek Akademik)',
    },
    shortDescription: {
      en: 'A React-based interactive image filtering lab comparing Standard Median Filter (SMF) and Adaptive Median Filter (AMF) against salt-and-pepper noise in real time with live MSE, PSNR, and runtime metrics.',
      id: 'Laboratorium filter citra interaktif berbasis React untuk membandingkan Standard Median Filter (SMF) dan Adaptive Median Filter (AMF) dalam meredam salt-and-pepper noise secara real-time dengan metrik MSE, PSNR, dan waktu komputasi.',
    },
    category: 'Image Processing',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Python',
      'OpenCV',
    ],
    stackNote: {
      en: 'Interactive web lab implemented in React, TypeScript, Vite, Tailwind CSS, and HTML5 Canvas, adapted from an earlier Python/OpenCV image processing experiment.',
      id: 'Laboratorium web diimplementasikan menggunakan React, TypeScript, Vite, Tailwind CSS, dan HTML5 Canvas sebagai adaptasi dari eksperimen awal berbasis Python/OpenCV.',
    },
    thumbnail: '/assets/aistudio/07-Adaptive_Median_Lab_4d5c9aa2.webp',
    overview: {
      en: 'Adapted from a Python/OpenCV coursework experiment into a React interactive web lab, Adaptive Median Lab lets users evaluate how Standard Median Filter and Adaptive Median Filter behave under 0%–80% salt-and-pepper noise across 4 standard datasets (Lenna, Cameraman, MRI Brain, Fingerprint) or custom local uploads.',
      id: 'Diadaptasi dari eksperimen perkuliahan Python/OpenCV menjadi laboratorium web interaktif berbasis React, aplikasi ini menguji perbandingan kinerja Standard Median Filter dan Adaptive Median Filter terhadap 0%–80% salt-and-pepper noise pada 4 citra standar (Lenna, Cameraman, MRI Brain, Fingerprint) maupun unggahan lokal.',
    },
    mainFeatures: {
      en: [
        'Real-Time Lab, Experiment Results, and Theory & Algorithm exploration tabs',
        '4 built-in standard test images plus local image upload (PNG, JPG, BMP, WebP) in Grayscale & RGB modes',
        'Interactive controls for noise density (0%–80%), SMF kernel size, and AMF S_max window',
        '4-Panel Grid and Split Comparison views displaying live MSE, PSNR (dB), and processing time (ms)',
      ],
      id: [
        'Tab Lab Real-Time, Hasil Eksperimen, serta Teori & Algoritma',
        '4 citra uji standar bawaan serta unggah gambar lokal (PNG, JPG, BMP, WebP) dalam mode Grayscale & RGB',
        'Kontrol interaktif kepadatan noise (0%–80%), ukuran kernel SMF, dan batas jendela S_max AMF',
        'Tampilan Grid 4 Panel dan Split View lengkap dengan metrik MSE, PSNR (dB), dan waktu komputasi (ms)',
      ],
    },
    personalContribution: {
      en: 'Adapted the original Python/OpenCV filtering experiment into a React web laboratory with real-time parameter controls, quantitative image metrics, and visual inspection modes.',
      id: 'Mengadaptasi eksperimen Python/OpenCV awal menjadi laboratorium web berbasis React lengkap dengan kontrol parameter real-time, metrik evaluasi kuantitatif, dan mode inspeksi visual.',
    },
    limitations: {
      en: [
        'Runs purely client-side in the browser; large uploaded photos are bounded to working preview resolution for real-time responsiveness.',
      ],
      id: [
        'Berjalan sepenuhnya di browser; gambar unggahan berukuran besar disesuaikan ke resolusi kerja agar pemrosesan tetap real-time.',
      ],
    },
    repositoryUrl: 'https://github.com/zenoxyn/Adaptive-Median-Lab',
    liveUrl: 'https://adaptive-median-lab-seven.vercel.app/',
    status: 'Approved',
    featured: false,
    visibility: 'public',
  },
  {
    id: 'regresi-polinomial-rdf',
    title: 'Regresi Polinomial Nilai Kalor RDF Indonesia',
    year: '2025',
    context: {
      en: 'Personal Computational Science Research Project',
      id: 'Proyek Riset Mandiri Sains Komputasi',
    },
    role: {
      en: 'Solo Researcher & Developer',
      id: 'Peneliti & Pengembang Tunggal',
    },
    shortDescription: {
      en: 'Independent research modeling Indonesian Refuse-Derived Fuel (RDF) calorific value across 90 samples from 34 provinces using degree-5 polynomial regression (R² = 0.9964) and Golden Section Search in React and Python.',
      id: 'Riset mandiri pemodelan nilai kalor Refuse-Derived Fuel (RDF) pada 90 sampel uji dari 34 provinsi Indonesia memakai regresi polinomial derajat 5 (R² = 0,9964) dan optimasi Golden Section Search dengan React dan Python.',
    },
    category: 'Data & Big Data',
    secondaryCategories: ['AI & Machine Learning'],
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Recharts',
      'Python',
    ],
    stackNote: {
      en: 'Numerical modeling, Gaussian elimination, and Golden Section Search were computed in Python (NumPy/Pandas), while the interactive bilingual showcase is built in React / Next.js with Recharts.',
      id: 'Pemodelan numerik, eliminasi Gauss, dan optimasi Golden Section Search dihitung menggunakan pipeline Python (NumPy/Pandas), sedangkan antarmuka showcase dwibahasa dibangun memakai React / Next.js dan Recharts.',
    },
    thumbnail:
      '/assets/aistudio/08-Regresi_Polinomial_Nilai_Kalor_RDF_Indonesia_00f585e7.webp',
    overview: {
      en: 'Executed independently as a Computational Science final project (2025/2026), this study models the calorific value of organic municipal waste across 90 samples from 34 Indonesian provinces. Degree-5 polynomial regression achieves R² = 0.996356 (RMSE = 66.88 kcal/kg, MAPE = 1.37%), and Golden Section Search identifies the optimal composition (68.337% organic yielding 5,981.81 kcal/kg).',
      id: 'Proyek akhir Sains Komputasi (2025/2026) yang dikerjakan secara mandiri, memodelkan nilai kalor sampah organik dari 90 sampel uji lintas 34 provinsi di Indonesia. Model regresi polinomial derajat 5 mencapai R² = 0,996356 (RMSE = 66,88 kcal/kg, MAPE = 1,37%) dengan titik optimum Golden Section Search pada 68,337% organik (5.981,81 kcal/kg).',
    },
    mainFeatures: {
      en: [
        'Degree 1–5 polynomial regression explorer over 90 curated samples with exact R² = 0.996356, RMSE = 66.88 kcal/kg, and MAPE = 1.37%',
        'Step-by-step Gaussian elimination breakdown (Fraction arithmetic) and residual diagnostics',
        '24-iteration Golden Section Search composition optimization and 34-province energy potential map (55,346.86 Gcal/day)',
        'Bilingual (ID/EN) React showcase, light/dark modes, and downloadable full PDF research report',
      ],
      id: [
        'Eksplorasi kurva regresi polinomial derajat 1–5 atas 90 sampel dengan metrik R² = 0,996356, RMSE = 66,88 kcal/kg, dan MAPE = 1,37%',
        'Visualisasi eliminasi Gauss langkah demi langkah (aritmetika Fraction) serta plot residual',
        'Simulasi optimasi Golden Section Search 24 iterasi dan peta potensi energi 34 provinsi (55.346,86 Gcal/hari)',
        'Antarmuka React dwibahasa (ID/EN), mode terang/gelap, serta tombol unduh laporan riset PDF lengkap',
      ],
    },
    personalContribution: {
      en: 'Completed the full research and software cycle independently: literature curation of 90 samples, Python regression and optimization pipeline, React/Next.js interactive showcase, and formal PDF research report.',
      id: 'Melaksanakan seluruh siklus penelitian dan pengembangan secara mandiri: kurasi literatur 90 sampel uji, implementasi pipeline Python regresi & optimasi, aplikasi web interaktif React/Next.js, serta penyusunan laporan PDF.',
    },
    limitations: {
      en: [
        'All numerical coefficients and regression outputs are precomputed by the Python pipeline and exported to JSON for fast browser visualization.',
      ],
      id: [
        'Seluruh koefisien model dan hasil numerik dihitung di pipeline Python lalu diekspor ke JSON sehingga browser hanya memvisualisasikan hasilnya.',
      ],
    },
    repositoryUrl: 'https://github.com/zenoxyn/regresi-polinomial-kalor-rdf',
    liveUrl: 'https://regresi-polinomial-kalor-rdf.vercel.app/',
    status: 'Approved',
    featured: false,
    visibility: 'public',
  },
  {
    id: 'gaming-store',
    title: 'Gaming Store',
    year: '2025',
    context: {
      en: 'Team Project',
      id: 'Proyek Tim',
    },
    role: {
      en: 'Full-Stack Developer (AI-Assisted Development)',
      id: 'Full-Stack Developer (Berbantuan AI)',
    },
    shortDescription: {
      en: 'A multi-role Laravel & MySQL game-item marketplace (FRYN.COM) with buyer, seller, and admin dashboards, item/top-up browsing, simulated wallet, and order flows. Deployed Vercel link is a static dummy preview.',
      id: 'Marketplace item game multi-role berbasis Laravel & MySQL (FRYN.COM) dengan dashboard buyer, seller, admin, katalog item/top-up, wallet simulasi, dan manajemen pesanan. Tautan Vercel adalah pratinjau statis data dummy.',
    },
    category: 'Full-Stack Web',
    technologies: ['Laravel', 'PHP', 'Tailwind CSS', 'JavaScript', 'MySQL'],
    thumbnail: '/assets/aistudio/09-Gaming_Store_278ebcba.webp',
    overview: {
      en: 'Gaming Store (FRYN.COM) was developed as a collaborative team project using Laravel, PHP, Tailwind CSS, JavaScript, and MySQL. The original application implements buyer, seller, and admin role workflows across popular game categories alongside a simulated wallet (no real payment gateway). The Vercel URL provides a static UI preview populated with dummy data.',
      id: 'Gaming Store (FRYN.COM) dibangun dalam proyek tim menggunakan Laravel, PHP, Tailwind CSS, JavaScript, dan MySQL. Aplikasi aslinya mencakup alur kerja multi-role untuk buyer, seller, dan admin serta fitur wallet simulasi (bukan pembayaran riil). Tautan Vercel yang tersedia merupakan pratinjau antarmuka statis berbasis data dummy.',
    },
    mainFeatures: {
      en: [
        'Storefront with item/top-up search and popular game categories (Mobile Legends, PUBG Mobile, Free Fire, Genshin Impact, Honor of Kings, Valorant)',
        'Dedicated buyer, seller, and admin management dashboards',
        'Product catalog management, order tracking, product reviews, and chat UI',
        'Simulated wallet flow and price negotiation workflow in the original Laravel codebase',
      ],
      id: [
        'Etalase marketplace dengan pencarian item/top-up serta kategori game populer (Mobile Legends, PUBG Mobile, Free Fire, Genshin Impact, Honor of Kings, Valorant)',
        'Dashboard terpisah untuk peran buyer, seller, dan admin',
        'Manajemen katalog produk, pelacakan pesanan, ulasan produk, dan antarmuka chat',
        'Alur wallet simulasi dan negosiasi harga pada sistem Laravel asli',
      ],
    },
    personalContribution: {
      en: 'Contributed as a full-stack developer within the team project using an AI-assisted development workflow across storefront, marketplace logic, and multi-role views.',
      id: 'Berkontribusi sebagai full-stack developer dalam proyek tim dengan alur kerja berbantuan AI untuk membangun etalase marketplace, logika transaksi simulasi, dan tampilan multi-role.',
    },
    limitations: {
      en: [
        'The Vercel deployment is strictly a static dummy-data UI preview with no live backend, MySQL database, or active authentication.',
        'Static demo does not perform real checkout, wallet top-ups, live seller chat, price negotiation, persistent CRUD, image uploads, or admin moderation.',
      ],
      id: [
        'Tautan Vercel merupakan pratinjau antarmuka statis berdata dummy tanpa backend aktif, database MySQL, atau autentikasi.',
        'Versi demo statis tidak mendukung transaksi riil, top-up wallet, chat seller aktif, negosiasi langsung, CRUD permanen, unggah gambar, maupun moderasi admin.',
      ],
    },
    repositoryUrl: 'https://github.com/zenoxyn/Gaming-Store',
    liveUrl: 'https://gaming-store-static-demo.vercel.app/',
    staticDemo: true,
    status: 'Approved',
    featured: false,
    visibility: 'public',
  },
];

export function getVisibleProjects(includeArchived = false): Project[] {
  return PROJECTS.filter((project) => {
    if (project.visibility !== 'public') return false;
    if (project.status === 'Candidate' || project.status === 'Reviewing')
      return false;
    if (project.status === 'Archived' && !includeArchived) return false;
    return (
      project.status === 'Approved' ||
      project.status === 'Featured' ||
      (includeArchived && project.status === 'Archived')
    );
  });
}

export function splitFeaturedAndArchive(publicProjects: Project[]) {
  const featured = publicProjects.filter(
    (p) => p.featured === true || p.status === 'Featured'
  );
  const featuredIds = new Set(featured.map((p) => p.id));
  const archive = publicProjects.filter((p) => !featuredIds.has(p.id));
  return { featured, archive };
}
