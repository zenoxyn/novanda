import type {
  Certification,
  CertificationDisplayGroup,
} from '../types';

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'aws-certified-ai-practitioner',
    name: {
      en: 'AWS Certified AI Practitioner',
      id: 'AWS Certified AI Practitioner',
    },
    issuer: 'Amazon Web Services (AWS Certified)',
    group: 'completedCertifications',
    displayGroup: 'professionalCertification',
    type: {
      en: 'Exam-based professional certification (Foundational)',
      id: 'Sertifikasi profesional berbasis ujian (Foundational)',
    },
    completionDate: {
      en: 'Issued 10 December 2026',
      id: 'Terbit 10 Desember 2026',
    },
    expirationDate: {
      en: 'Expires 10 December 2029',
      id: 'Kedaluwarsa 10 Desember 2029',
    },
    description: {
      en: 'Earned the AWS Certified AI Practitioner (Foundational level) professional certification, valid through 10 December 2029 as printed on the certificate.',
      id: 'Memperoleh sertifikasi profesional AWS Certified AI Practitioner (level Foundational), berlaku hingga 10 Desember 2029 sebagaimana tercantum pada sertifikat.',
    },
    skills: {
      en: 'AWS Certified AI Practitioner (Foundational); examination domains are not printed on the certificate',
      id: 'AWS Certified AI Practitioner (Foundational); domain ujian tidak tercantum pada sertifikat',
    },
    credentialId: {
      en: 'Validation Code f41999a25757439992873d24f72e859f',
      id: 'Kode Validasi f41999a25757439992873d24f72e859f',
    },
    credentialUrl: 'https://aws.amazon.com/verification',
    previewImage: '/certificates/previews/14-aws-certified-ai-practitioner.webp',
    originalDocument:
      '/certificates/originals/2026-12 - AWS - AWS Certified AI Practitioner - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'use-generative-ai-for-software-development-mdl-504',
    name: {
      en: 'Use Generative AI for Software Development (MDL-504)',
      id: 'Use Generative AI for Software Development (MDL-504)',
    },
    issuer: 'IBM SkillsBuild',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Course completion — IBM SkillsBuild',
      id: 'Penyelesaian kursus — IBM SkillsBuild',
    },
    completionDate: {
      en: '24 June 2025',
      id: '24 Juni 2025',
    },
    description: {
      en: 'Completed the IBM SkillsBuild course "Use Generative AI for Software Development" (MDL-504), focused on using generative AI in software development.',
      id: 'Menyelesaikan kursus IBM SkillsBuild "Use Generative AI for Software Development" (MDL-504) yang berfokus pada penggunaan generative AI dalam pengembangan perangkat lunak.',
    },
    skills: {
      en: 'Generative AI for software development (1 hr learning hours as printed)',
      id: 'Generative AI untuk pengembangan perangkat lunak (1 jam pembelajaran sebagaimana tercantum)',
    },
    credentialId: {
      en: 'MDL-504 (course code; no personal credential ID printed)',
      id: 'MDL-504 (kode kursus; tidak ada ID kredensial personal tercetak)',
    },
    credentialUrl: 'https://skills.yourlearning.ibm.com/certificate/MDL-504',
    previewImage:
      '/certificates/previews/01-use-generative-ai-for-software-development-mdl-504.webp',
    originalDocument:
      '/certificates/originals/2025-06 - IBM SkillsBuild - Use Generative AI for Software Development (MDL-504) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'ibm-granite-models-for-software-development-mdl-567',
    name: {
      en: 'IBM Granite Models for Software Development (MDL-567)',
      id: 'IBM Granite Models for Software Development (MDL-567)',
    },
    issuer: 'IBM SkillsBuild',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Course completion — IBM SkillsBuild',
      id: 'Penyelesaian kursus — IBM SkillsBuild',
    },
    completionDate: {
      en: '24 June 2025',
      id: '24 Juni 2025',
    },
    description: {
      en: 'Completed the IBM SkillsBuild course "IBM Granite Models for Software Development" (MDL-567), exploring IBM Granite models in a software development context.',
      id: 'Menyelesaikan kursus IBM SkillsBuild "IBM Granite Models for Software Development" (MDL-567) yang mengeksplorasi model IBM Granite dalam konteks pengembangan perangkat lunak.',
    },
    skills: {
      en: 'IBM Granite models; software development (1 hr 30 mins learning hours as printed)',
      id: 'Model IBM Granite; pengembangan perangkat lunak (1 jam 30 menit pembelajaran sebagaimana tercantum)',
    },
    credentialId: {
      en: 'MDL-567 (course code; no personal credential ID printed)',
      id: 'MDL-567 (kode kursus; tidak ada ID kredensial personal tercetak)',
    },
    credentialUrl: 'https://skills.yourlearning.ibm.com/certificate/MDL-567',
    previewImage:
      '/certificates/previews/02-ibm-granite-models-for-software-development-mdl-567.webp',
    originalDocument:
      '/certificates/originals/2025-06 - IBM SkillsBuild - IBM Granite Models for Software Development (MDL-567) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'code-generation-and-optimization-using-ibm-granite-mdl-566',
    name: {
      en: 'Code Generation and Optimization Using IBM Granite (MDL-566)',
      id: 'Code Generation and Optimization Using IBM Granite (MDL-566)',
    },
    issuer: 'IBM SkillsBuild',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Course completion — IBM SkillsBuild (with verifiable Credly digital badge)',
      id: 'Penyelesaian kursus — IBM SkillsBuild (dengan badge digital Credly yang dapat diverifikasi)',
    },
    completionDate: {
      en: '26 June 2025',
      id: '26 Juni 2025',
    },
    description: {
      en: 'Completed the IBM SkillsBuild course "Code Generation and Optimization Using IBM Granite" (MDL-566) and earned the corresponding IBM SkillsBuild Credly badge, covering AI-assisted code generation and code optimization with IBM Granite.',
      id: 'Menyelesaikan kursus IBM SkillsBuild "Code Generation and Optimization Using IBM Granite" (MDL-566) dan memperoleh badge Credly IBM SkillsBuild yang bersesuaian, mencakup pembuatan dan optimasi kode berbantuan AI menggunakan IBM Granite.',
    },
    skills: {
      en: 'Code generation; code optimization; IBM Granite (3 hrs 30 mins learning hours as printed)',
      id: 'Pembuatan kode; optimasi kode; IBM Granite (3 jam 30 menit pembelajaran sebagaimana tercantum)',
    },
    credentialId: {
      en: 'MDL-566 (course code); Credly badge ID 5f51fcb9-5c7d-47dc-979f-133ed8fe3631',
      id: 'MDL-566 (kode kursus); ID badge Credly 5f51fcb9-5c7d-47dc-979f-133ed8fe3631',
    },
    credentialUrl:
      'https://www.credly.com/badges/5f51fcb9-5c7d-47dc-979f-133ed8fe3631',
    previewImage:
      '/certificates/previews/03-code-generation-and-optimization-using-ibm-granite-mdl-566.webp',
    originalDocument:
      '/certificates/originals/2025-06 - IBM SkillsBuild - Code Generation and Optimization Using IBM Granite (MDL-566) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'hacktiv8-code-generations-and-optimization-student-developer-initiative',
    name: {
      en: 'Code Generations and Optimization — Student Developer Initiative',
      id: 'Code Generations and Optimization — Student Developer Initiative',
    },
    issuer: 'Hacktiv8 Indonesia, in collaboration with IBM SkillsBuild',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Training achievement with final project — Certificate of Achievement (Hacktiv8)',
      id: 'Pencapaian pelatihan dengan proyek akhir — Certificate of Achievement (Hacktiv8)',
    },
    completionDate: {
      en: 'Issued July 2025 (period 24 & 26 June 2025)',
      id: 'Terbit Juli 2025 (periode 24 & 26 Juni 2025)',
    },
    description: {
      en: 'Received a Certificate of Achievement from Hacktiv8 Indonesia (in collaboration with IBM SkillsBuild) for outstanding performance in completing exploratory, experimental sessions and delivering a final project for the "Code Generations and Optimization" class in the Student Developer Initiative.',
      id: 'Menerima Certificate of Achievement dari Hacktiv8 Indonesia (bekerja sama dengan IBM SkillsBuild) atas kinerja yang sangat baik dalam menyelesaikan sesi eksplorasi dan eksperimen serta menyampaikan proyek akhir untuk kelas "Code Generations and Optimization" pada Student Developer Initiative.',
    },
    skills: {
      en: 'Code generation and optimization; exploratory and experimental sessions; final project delivery (as printed)',
      id: 'Pembuatan dan optimasi kode; sesi eksplorasi dan eksperimen; penyampaian proyek akhir (sebagaimana tercantum)',
    },
    previewImage:
      '/certificates/previews/04-hacktiv8-code-generations-and-optimization-student-developer-initiative.webp',
    originalDocument:
      '/certificates/originals/2025-07 - Hacktiv8 IBM - Code Generation and Optimization (Wave 3) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'classifying-data-using-ibm-granite-mdl-563',
    name: {
      en: 'Classifying Data Using IBM Granite (MDL-563)',
      id: 'Classifying Data Using IBM Granite (MDL-563)',
    },
    issuer: 'IBM SkillsBuild',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Course completion — IBM SkillsBuild',
      id: 'Penyelesaian kursus — IBM SkillsBuild',
    },
    completionDate: {
      en: '8 July 2025',
      id: '8 Juli 2025',
    },
    description: {
      en: 'Completed the IBM SkillsBuild course "Classifying Data Using IBM Granite" (MDL-563), focused on data classification using IBM Granite.',
      id: 'Menyelesaikan kursus IBM SkillsBuild "Classifying Data Using IBM Granite" (MDL-563) yang berfokus pada klasifikasi data menggunakan IBM Granite.',
    },
    skills: {
      en: 'Data classification; IBM Granite (1 hr 30 mins learning hours as printed)',
      id: 'Klasifikasi data; IBM Granite (1 jam 30 menit pembelajaran sebagaimana tercantum)',
    },
    credentialId: {
      en: 'MDL-563 (course code; no personal credential ID printed)',
      id: 'MDL-563 (kode kursus; tidak ada ID kredensial personal tercetak)',
    },
    credentialUrl: 'https://skills.yourlearning.ibm.com/certificate/MDL-563',
    previewImage:
      '/certificates/previews/05-classifying-data-using-ibm-granite-mdl-563.webp',
    originalDocument:
      '/certificates/originals/2025-07 - IBM SkillsBuild - Classifying Data Using IBM Granite (MDL-563) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'summarizing-data-using-ibm-granite-mdl-564',
    name: {
      en: 'Summarizing Data Using IBM Granite (MDL-564)',
      id: 'Summarizing Data Using IBM Granite (MDL-564)',
    },
    issuer: 'IBM SkillsBuild',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Course completion — IBM SkillsBuild',
      id: 'Penyelesaian kursus — IBM SkillsBuild',
    },
    completionDate: {
      en: '8 July 2025',
      id: '8 Juli 2025',
    },
    description: {
      en: 'Completed the IBM SkillsBuild course "Summarizing Data Using IBM Granite" (MDL-564), focused on data summarization using IBM Granite.',
      id: 'Menyelesaikan kursus IBM SkillsBuild "Summarizing Data Using IBM Granite" (MDL-564) yang berfokus pada peringkasan data menggunakan IBM Granite.',
    },
    skills: {
      en: 'Data summarization; IBM Granite (1 hr 30 mins learning hours as printed)',
      id: 'Peringkasan data; IBM Granite (1 jam 30 menit pembelajaran sebagaimana tercantum)',
    },
    credentialId: {
      en: 'MDL-564 (course code; no personal credential ID printed)',
      id: 'MDL-564 (kode kursus; tidak ada ID kredensial personal tercetak)',
    },
    credentialUrl: 'https://skills.yourlearning.ibm.com/certificate/MDL-564',
    previewImage:
      '/certificates/previews/06-summarizing-data-using-ibm-granite-mdl-564.webp',
    originalDocument:
      '/certificates/originals/2025-07 - IBM SkillsBuild - Summarizing Data Using IBM Granite (MDL-564) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'data-classification-and-summarization-using-ibm-granite-mdl-565',
    name: {
      en: 'Data Classification and Summarization Using IBM Granite (MDL-565)',
      id: 'Data Classification and Summarization Using IBM Granite (MDL-565)',
    },
    issuer: 'IBM SkillsBuild',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Course completion — IBM SkillsBuild (with verifiable Credly digital badge)',
      id: 'Penyelesaian kursus — IBM SkillsBuild (dengan badge digital Credly yang dapat diverifikasi)',
    },
    completionDate: {
      en: '10 July 2025',
      id: '10 Juli 2025',
    },
    description: {
      en: 'Completed the IBM SkillsBuild course "Data Classification and Summarization Using IBM Granite" (MDL-565) and earned the corresponding IBM SkillsBuild Credly badge, covering data classification and summarization with IBM Granite.',
      id: 'Menyelesaikan kursus IBM SkillsBuild "Data Classification and Summarization Using IBM Granite" (MDL-565) dan memperoleh badge Credly IBM SkillsBuild yang bersesuaian, mencakup klasifikasi dan peringkasan data menggunakan IBM Granite.',
    },
    skills: {
      en: 'Data classification; data summarization; IBM Granite (3 hrs 30 mins learning hours as printed)',
      id: 'Klasifikasi data; peringkasan data; IBM Granite (3 jam 30 menit pembelajaran sebagaimana tercantum)',
    },
    credentialId: {
      en: 'MDL-565 (course code); Credly badge ID 39d8135c-90fd-4f14-a719-572dbf63f62f',
      id: 'MDL-565 (kode kursus); ID badge Credly 39d8135c-90fd-4f14-a719-572dbf63f62f',
    },
    credentialUrl:
      'https://www.credly.com/badges/39d8135c-90fd-4f14-a719-572dbf63f62f',
    previewImage:
      '/certificates/previews/07-data-classification-and-summarization-using-ibm-granite-mdl-565.webp',
    originalDocument:
      '/certificates/originals/2025-07 - IBM SkillsBuild - Data Classification and Summarization Using IBM Granite (MDL-565) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'hacktiv8-data-classification-and-summarization-student-developer-initiative',
    name: {
      en: 'Data Classification and Summarization — Student Developer Initiative',
      id: 'Data Classification and Summarization — Student Developer Initiative',
    },
    issuer: 'Hacktiv8 Indonesia, in collaboration with IBM SkillsBuild',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Training achievement with final project — Certificate of Achievement (Hacktiv8)',
      id: 'Pencapaian pelatihan dengan proyek akhir — Certificate of Achievement (Hacktiv8)',
    },
    completionDate: {
      en: 'Issued July 2025 (period 8 & 10 July 2025)',
      id: 'Terbit Juli 2025 (periode 8 & 10 Juli 2025)',
    },
    description: {
      en: 'Received a Certificate of Achievement from Hacktiv8 Indonesia (in collaboration with IBM SkillsBuild) for outstanding performance in completing exploratory, experimental sessions and delivering a final project for the "Data Classification and Summarization" class in the Student Developer Initiative.',
      id: 'Menerima Certificate of Achievement dari Hacktiv8 Indonesia (bekerja sama dengan IBM SkillsBuild) atas kinerja yang sangat baik dalam menyelesaikan sesi eksplorasi dan eksperimen serta menyampaikan proyek akhir untuk kelas "Data Classification and Summarization" pada Student Developer Initiative.',
    },
    skills: {
      en: 'Data classification; data summarization; exploratory and experimental sessions; final project delivery (as printed)',
      id: 'Klasifikasi data; peringkasan data; sesi eksplorasi dan eksperimen; penyampaian proyek akhir (sebagaimana tercantum)',
    },
    previewImage:
      '/certificates/previews/08-hacktiv8-data-classification-and-summarization-student-developer-initiative.webp',
    originalDocument:
      '/certificates/originals/2025-07 - Hacktiv8 IBM - Data Classification and Summarization (Wave 4) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'dicoding-memulai-pemrograman-dengan-python',
    name: {
      en: 'Getting Started with Programming in Python',
      id: 'Memulai Pemrograman dengan Python',
    },
    issuer: 'Dicoding Indonesia',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Graduation competency certificate — Dicoding course completion',
      id: 'Sertifikat kompetensi kelulusan — penyelesaian kelas Dicoding',
    },
    completionDate: {
      en: '18 January 2026',
      id: '18 Januari 2026',
    },
    expirationDate: {
      en: 'Valid until 18 January 2029',
      id: 'Berlaku hingga 18 Januari 2029',
    },
    description: {
      en: 'Completed the Dicoding class "Memulai Pemrograman dengan Python", aimed at beginners learning the basics of Python programming following industry standards; at the end of the class students can create programs with Python using IDEs such as Visual Studio Code, Jupyter Notebook, and Google Colaboratory (60 hours total as printed).',
      id: 'Menyelesaikan kelas Dicoding "Memulai Pemrograman dengan Python" yang ditujukan bagi pemula untuk mempelajari dasar pemrograman Python dengan mengacu pada standar industri; di akhir kelas siswa mampu membuat program dengan Python menggunakan berbagai IDE seperti Visual Studio Code, Jupyter Notebook, dan Google Colaboratory (total 60 jam sebagaimana tercantum).',
    },
    skills: {
      en: 'Python basics; interacting with data; expressions; sequential actions; control flow; arrays and their processing; matrices; subprograms; object-oriented programming (optional); Python style guide (PEP 8); unit testing; popular Python libraries (60 hours total as printed)',
      id: 'Dasar Python; berinteraksi dengan data; ekspresi; aksi sekuensial; control flow; array dan pemrosesannya; matriks; subprogram; pemrograman berorientasi objek (opsional); style guide Python (PEP 8); unit testing; library Python populer (total 60 jam sebagaimana tercantum)',
    },
    credentialId: {
      en: 'Certificate ID L4PQ20222ZO1',
      id: 'ID Sertifikat L4PQ20222ZO1',
    },
    credentialUrl: 'https://www.dicoding.com/certificates/L4PQ20222ZO1',
    previewImage:
      '/certificates/previews/15-dicoding-memulai-pemrograman-dengan-python.webp',
    additionalPreviewImages: [
      '/certificates/previews/15-dicoding-memulai-pemrograman-dengan-python-page-2.webp',
    ],
    originalDocument:
      '/certificates/originals/2026-01 - Dicoding - Memulai Pemrograman dengan Python - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'dicoding-belajar-machine-learning-untuk-pemula',
    name: {
      en: 'Learning Machine Learning for Beginners',
      id: 'Belajar Machine Learning untuk Pemula',
    },
    issuer: 'Dicoding Indonesia',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Graduation competency certificate — Dicoding course completion with final project submission',
      id: 'Sertifikat kompetensi kelulusan — penyelesaian kelas Dicoding dengan submission proyek akhir',
    },
    completionDate: {
      en: '27 January 2026',
      id: '27 Januari 2026',
    },
    expirationDate: {
      en: 'Valid until 27 January 2029',
      id: 'Berlaku hingga 27 Januari 2029',
    },
    description: {
      en: 'Completed the Dicoding class "Belajar Machine Learning untuk Pemula", designed for beginners starting a Machine Learning career following current industry competency standards; after completing the class students can develop machine learning projects focusing on classification, regression, and clustering on tabular data (90 hours total as printed).',
      id: 'Menyelesaikan kelas Dicoding "Belajar Machine Learning untuk Pemula" yang dirancang untuk pemula yang ingin memulai karier di bidang Machine Learning dengan mengikuti standar kompetensi industri terkini; setelah menyelesaikan kelas siswa memiliki kemampuan untuk mengembangkan proyek machine learning yang berfokus pada klasifikasi, regresi, dan clustering pada data tabular (total 90 jam sebagaimana tercantum).',
    },
    skills: {
      en: 'Machine learning basics; machine learning workflow; supervised learning — classification (KNN, Decision Tree); supervised learning — regression (linear regression); unsupervised learning — clustering (K-Means); feature engineering techniques; overfitting and underfitting; model optimisation with hyperparameter tuning; final submission project on supervised and unsupervised learning models for tabular data (90 hours total as printed)',
      id: 'Dasar machine learning; alur kerja machine learning; supervised learning — klasifikasi (KNN, Decision Tree); supervised learning — regresi (regresi linear); unsupervised learning — clustering (K-Means); teknik feature engineering; overfitting dan underfitting; optimasi model dengan hyperparameter tuning; submission akhir proyek model supervised dan unsupervised learning pada data tabular (total 90 jam sebagaimana tercantum)',
    },
    credentialId: {
      en: 'Certificate ID JMZVVK753ZN9',
      id: 'ID Sertifikat JMZVVK753ZN9',
    },
    credentialUrl: 'https://www.dicoding.com/certificates/JMZVVK753ZN9',
    previewImage:
      '/certificates/previews/16-dicoding-belajar-machine-learning-untuk-pemula.webp',
    additionalPreviewImages: [
      '/certificates/previews/16-dicoding-belajar-machine-learning-untuk-pemula-page-2.webp',
      '/certificates/previews/16-dicoding-belajar-machine-learning-untuk-pemula-page-3.webp',
    ],
    originalDocument:
      '/certificates/originals/2026-01 - Dicoding - Belajar Machine Learning untuk Pemula - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'dicoding-spec-driven-development-dengan-kiro',
    name: {
      en: 'Spec-Driven Development with Kiro',
      id: 'Spec-Driven Development dengan Kiro',
    },
    issuer: 'Dicoding Indonesia',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Graduation competency certificate — Dicoding course completion',
      id: 'Sertifikat kompetensi kelulusan — penyelesaian kelas Dicoding',
    },
    completionDate: {
      en: '8 July 2026',
      id: '08 Juli 2026',
    },
    expirationDate: {
      en: 'Valid until 8 July 2029',
      id: 'Berlaku hingga 08 Juli 2029',
    },
    description: {
      en: 'Completed the Dicoding class "Spec-Driven Development dengan Kiro", aimed at software engineers moving from conventional coding (or basic prompting) to a standardised, professional AI-assisted workflow; at the end of the class students can apply the Spec-Driven Development cycle (Requirements, Design, to Task Implementation) using Kiro to build a complete, documented application feature (10 hours total as printed).',
      id: 'Menyelesaikan kelas Dicoding "Spec-Driven Development dengan Kiro" yang ditujukan bagi software engineer atau pengembang aplikasi yang ingin beralih dari metode coding konvensional (atau sekadar prompting dasar) ke alur kerja AI-assisted yang terstandar dan profesional; di akhir kelas siswa mampu menerapkan siklus Spec-Driven Development (dari Requirements, Design, hingga Implementasi Task) menggunakan Kiro untuk membangun fitur aplikasi yang lengkap dan terdokumentasi (total 10 jam sebagaimana tercantum).',
    },
    skills: {
      en: 'Introduction to Spec-Driven Development and Kiro; application specification design (including prompt engineering for spec-driven development); application development using Kiro; best practices and maintaining code quality (10 hours total as printed)',
      id: 'Pengenalan Spec-Driven Development dan Kiro; perancangan spesifikasi aplikasi (termasuk prompt engineering untuk spec-driven development); pengembangan aplikasi menggunakan Kiro; praktik terbaik dan menjaga kualitas kode (total 10 jam sebagaimana tercantum)',
    },
    credentialId: {
      en: 'Certificate ID JLX1VONDGZ72',
      id: 'ID Sertifikat JLX1VONDGZ72',
    },
    credentialUrl: 'https://www.dicoding.com/certificates/JLX1VONDGZ72',
    previewImage:
      '/certificates/previews/18-dicoding-spec-driven-development-dengan-kiro.webp',
    additionalPreviewImages: [
      '/certificates/previews/18-dicoding-spec-driven-development-dengan-kiro-page-2.webp',
    ],
    originalDocument:
      '/certificates/originals/2026-07 - Dicoding - Spec-Driven Development dengan Kiro - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'dicoding-belajar-dasar-ai',
    name: {
      en: 'Learning the Basics of AI',
      id: 'Belajar Dasar AI',
    },
    issuer: 'Dicoding Indonesia',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Graduation competency certificate — Dicoding course completion',
      id: 'Sertifikat kompetensi kelulusan — penyelesaian kelas Dicoding',
    },
    completionDate: {
      en: '27 December 2025',
      id: '27 Desember 2025',
    },
    expirationDate: {
      en: 'Valid until 27 December 2028',
      id: 'Berlaku hingga 27 Desember 2028',
    },
    description: {
      en: 'Completed the Dicoding class "Belajar Dasar AI", aimed at beginners starting a career in the world of AI; after following the class students are expected to be able to examine various basic concepts in AI and their applications (10 hours total as printed).',
      id: 'Menyelesaikan kelas Dicoding "Belajar Dasar AI" yang ditujukan untuk pemula yang ingin memulai karier di dunia AI; setelah mengikuti kelas, siswa diharapkan mampu menelaah berbagai konsep dasar dalam AI beserta penerapannya dengan baik (total 10 jam sebagaimana tercantum).',
    },
    skills: {
      en: 'Introduction to Artificial Intelligence; data for AI; introduction to Machine Learning; deep learning for everyone (10 hours total as printed)',
      id: 'Berkenalan dengan Artificial Intelligence (AI); data untuk AI; pengantar Machine Learning; deep learning untuk semua orang (total 10 jam sebagaimana tercantum)',
    },
    credentialId: {
      en: 'Certificate ID RVZKGYL0OXD5',
      id: 'ID Sertifikat RVZKGYL0OXD5',
    },
    credentialUrl: 'https://www.dicoding.com/certificates/RVZKGYL0OXD5',
    previewImage: '/certificates/previews/20-dicoding-belajar-dasar-ai.webp',
    additionalPreviewImages: [
      '/certificates/previews/20-dicoding-belajar-dasar-ai-page-2.webp',
    ],
    originalDocument:
      '/certificates/originals/2025-12 - Dicoding - Belajar Dasar AI - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'dicoding-prompt-engineering-untuk-software-developer',
    name: {
      en: 'Prompt Engineering for Software Developers',
      id: 'Prompt Engineering untuk Software Developer',
    },
    issuer: 'Dicoding Indonesia',
    group: 'completedLearningPrograms',
    displayGroup: 'aiSoftwareTraining',
    type: {
      en: 'Graduation competency certificate — Dicoding course completion',
      id: 'Sertifikat kompetensi kelulusan — penyelesaian kelas Dicoding',
    },
    completionDate: {
      en: '13 January 2026',
      id: '13 Januari 2026',
    },
    expirationDate: {
      en: 'Valid until 13 January 2029',
      id: 'Berlaku hingga 13 Januari 2029',
    },
    description: {
      en: 'Completed the Dicoding class "Prompt Engineering untuk Software Developer", aimed at software developers learning prompt engineering, covering prompt patterns, best practices, and its application in various software development activities (16 hours total as printed).',
      id: 'Menyelesaikan kelas Dicoding "Prompt Engineering untuk Software Developer" yang ditujukan untuk software developer yang ingin mempelajari prompt engineering, mencakup pola-pola prompt, best practices, dan penerapannya dalam berbagai aktivitas software development (total 16 jam sebagaimana tercantum).',
    },
    skills: {
      en: 'Introduction to prompt engineering; various prompt engineering patterns; applying prompt engineering to software development activities; limitations and ethics of using prompt engineering for AI (16 hours total as printed)',
      id: 'Pengenalan prompt engineering; berbagai pola dalam prompt engineering; menerapkan prompt engineering untuk aktivitas software development; limitasi dan etika penggunaan prompt engineering untuk AI (total 16 jam sebagaimana tercantum)',
    },
    credentialId: {
      en: 'Certificate ID 1RXYQ98DQZVM',
      id: 'ID Sertifikat 1RXYQ98DQZVM',
    },
    credentialUrl: 'https://www.dicoding.com/certificates/1RXYQ98DQZVM',
    previewImage:
      '/certificates/previews/21-dicoding-prompt-engineering-untuk-software-developer.webp',
    additionalPreviewImages: [
      '/certificates/previews/21-dicoding-prompt-engineering-untuk-software-developer-page-2.webp',
    ],
    originalDocument:
      '/certificates/originals/2026-01 - Dicoding - Prompt Engineering untuk Software Developer - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'aws-cloud-practitioner-essentials',
    name: {
      en: 'AWS Cloud Practitioner Essentials',
      id: 'AWS Cloud Practitioner Essentials',
    },
    issuer: 'AWS Training & Certification',
    group: 'completedLearningPrograms',
    displayGroup: 'cloudAiLearning',
    type: {
      en: 'Training completion — not a professional certification',
      id: 'Penyelesaian pelatihan — bukan sertifikasi profesional',
    },
    completionDate: {
      en: 'Completed 14 July 2026',
      id: 'Selesai 14 Juli 2026',
    },
    description: {
      en: 'Completed the "AWS Cloud Practitioner Essentials" training course issued by AWS Training & Certification.',
      id: 'Menyelesaikan pelatihan "AWS Cloud Practitioner Essentials" yang diterbitkan oleh AWS Training & Certification.',
    },
    skills: {
      en: 'AWS Cloud Practitioner Essentials training (specific topics are not printed on the certificate)',
      id: 'Pelatihan AWS Cloud Practitioner Essentials (topik spesifik tidak tercantum pada sertifikat)',
    },
    previewImage:
      '/certificates/previews/11-aws-cloud-practitioner-essentials.webp',
    originalDocument:
      '/certificates/originals/2026-07 - AWS - Cloud Practitioner Essentials - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'dicoding-aws-ai-academy-basic-and-beginner',
    name: {
      en: 'AWS AI Academy 2026 — Basic & Beginner Level Completion',
      id: 'AWS AI Academy 2026 — Penyelesaian Level Dasar & Pemula',
    },
    issuer: 'Dicoding Indonesia',
    group: 'completedLearningPrograms',
    displayGroup: 'cloudAiLearning',
    type: {
      en: 'Training completion — not a professional certification',
      id: 'Penyelesaian pelatihan — bukan sertifikasi profesional',
    },
    completionDate: {
      en: '7 August 2026',
      id: '7 Agustus 2026',
    },
    description: {
      en: 'Successfully completed the Basic & Beginner level training in the AWS AI Academy 2026 program, as certified by Dicoding Indonesia.',
      id: 'Berhasil menyelesaikan pelatihan level dasar dan pemula (Basic & Beginner) dari program AWS AI Academy 2026, sebagaimana disertifikasi oleh Dicoding Indonesia.',
    },
    skills: {
      en: 'AWS AI Academy basic and beginner level (specific topics are not printed on the certificate)',
      id: 'AWS AI Academy level dasar dan pemula (topik spesifik tidak tercantum pada sertifikat)',
    },
    credentialId: {
      en: 'Nomor AWS2026/L1-AI-0208',
      id: 'Nomor AWS2026/L1-AI-0208',
    },
    previewImage:
      '/certificates/previews/12-dicoding-aws-ai-academy-basic-and-beginner.webp',
    originalDocument:
      '/certificates/originals/2026-08 - Dicoding AWS - AWS AI Academy Level Dasar dan Pemula - Novanda Ega Arenta.png',
    visibility: 'public',
  },
  {
    id: 'dicoding-belajar-dasar-cloud-dan-gen-ai-di-aws',
    name: {
      en: 'Learning Cloud and Generative AI Basics on AWS',
      id: 'Belajar Dasar Cloud dan Gen AI di AWS',
    },
    issuer: 'Dicoding Indonesia',
    group: 'completedLearningPrograms',
    displayGroup: 'cloudAiLearning',
    type: {
      en: 'Graduation competency certificate — Dicoding course completion',
      id: 'Sertifikat kompetensi kelulusan — penyelesaian kelas Dicoding',
    },
    completionDate: {
      en: '18 July 2026',
      id: '18 Juli 2026',
    },
    expirationDate: {
      en: 'Valid until 18 July 2029',
      id: 'Berlaku hingga 18 Juli 2029',
    },
    description: {
      en: 'Completed the Dicoding class "Belajar Dasar Cloud dan Gen AI di AWS", aimed at beginners starting a career in cloud computing following AWS\'s international competency standards; at the end of the class students can understand AWS Cloud with all its services, global infrastructure, and pricing (13 hours total as printed).',
      id: 'Menyelesaikan kelas Dicoding "Belajar Dasar Cloud dan Gen AI di AWS" yang ditujukan bagi pemula yang ingin memulai karirnya di bidang cloud computing dengan mengacu pada standar kompetensi internasional milik AWS; di akhir kelas, siswa dapat memahami AWS Cloud dengan segala jenis layanan, infrastruktur global, hingga harganya (total 13 jam sebagaimana tercantum).',
    },
    skills: {
      en: 'Introduction to Amazon Web Services; computing in the cloud (Amazon EC2, Elastic Load Balancing, Amazon SNS and Amazon SQS); global infrastructure and reliability (Availability Zones, Amazon CloudFront); networking (virtual private gateway and VPN, AWS Direct Connect, hybrid architecture); storage and databases (Amazon EBS, Amazon S3, Amazon EFS, Amazon DynamoDB); security (shared responsibility model, multi-factor authentication, AWS IAM, AWS Organizations); monitoring and analytics (Amazon CloudWatch, AWS CloudTrail, AWS Trusted Advisor); pricing and support (AWS Free Tier, AWS Budgets, AWS Cost Explorer, AWS Pricing Calculator, AWS Support Plans, AWS Marketplace); migration and innovation (AWS CAF); cloud journey (AWS Well-Architected Framework five pillars); AWS Certified Cloud Practitioner basics; AWS AI support / generative AI basics (13 hours total as printed)',
      id: 'Pengantar ke Amazon Web Services; komputasi di cloud (Amazon EC2, Elastic Load Balancing, perbedaan Amazon SNS dan Amazon SQS); infrastruktur global dan keandalan (Availability Zone, Amazon CloudFront); jaringan (virtual private gateway dan virtual private network, AWS Direct Connect, arsitektur hybrid); penyimpanan dan database (Amazon EBS, Amazon S3, Amazon EFS, Amazon DynamoDB); keamanan (shared responsibility model, multi-factor authentication, AWS IAM, AWS Organizations); pemantauan dan analitik (Amazon CloudWatch, AWS CloudTrail, AWS Trusted Advisor); harga dan dukungan (AWS Free Tier, AWS Budgets, AWS Cost Explorer, AWS Pricing Calculator, AWS Support Plan, AWS Marketplace); migrasi dan inovasi (AWS CAF); perjalanan cloud (lima pilar AWS Well-Architected Framework); dasar-dasar AWS Certified Cloud Practitioner; dukungan AI dari AWS (13 jam total sebagaimana tercantum)',
    },
    credentialId: {
      en: 'Certificate ID 72ZDJG48QZYW',
      id: 'ID Sertifikat 72ZDJG48QZYW',
    },
    credentialUrl: 'https://www.dicoding.com/certificates/72ZDJG48QZYW',
    previewImage:
      '/certificates/previews/17-dicoding-belajar-dasar-cloud-dan-gen-ai-di-aws.webp',
    additionalPreviewImages: [
      '/certificates/previews/17-dicoding-belajar-dasar-cloud-dan-gen-ai-di-aws-page-2.webp',
      '/certificates/previews/17-dicoding-belajar-dasar-cloud-dan-gen-ai-di-aws-page-3.webp',
    ],
    originalDocument:
      '/certificates/originals/2026-07 - Dicoding - Belajar Dasar Cloud dan Gen AI di AWS - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'orbit-future-academy-aws-restart-program',
    name: {
      en: 'AWS re/Start Program',
      id: 'AWS re/Start Program',
    },
    issuer: 'Orbit Future Academy',
    group: 'completedLearningPrograms',
    displayGroup: 'cloudAiLearning',
    type: {
      en: 'Certificate of completion — AWS re/Start program',
      id: 'Sertifikat penyelesaian — program AWS re/Start',
    },
    completionDate: {
      en: 'September 2026',
      id: 'September 2026',
    },
    description: {
      en: 'Received a Certificate of Completion for the AWS re/Start program from Orbit Future Academy, located in Jakarta, Indonesia, dated September 2026 as printed on the certificate.',
      id: 'Menerima Certificate of Completion untuk program AWS re/Start dari Orbit Future Academy, berlokasi di Jakarta, Indonesia, bertanggal September 2026 sebagaimana tercantum pada sertifikat.',
    },
    previewImage:
      '/certificates/previews/19-orbit-future-academy-aws-restart-program.webp',
    originalDocument:
      '/certificates/originals/2026-09 - Orbit Future Academy - AWS re-Start Program - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'red-hat-getting-started-with-linux-fundamentals-rh104',
    name: {
      en: 'Red Hat Training: Getting Started with Linux Fundamentals (RH104 - RHA) - Ver. 9.1',
      id: 'Red Hat Training: Getting Started with Linux Fundamentals (RH104 - RHA) - Ver. 9.1',
    },
    issuer: 'Red Hat',
    group: 'completedLearningPrograms',
    displayGroup: 'linuxFundamentals',
    type: {
      en: 'Course attendance — Certificate of attendance (not a Red Hat professional certification)',
      id: 'Kehadiran kursus — Sertifikat kehadiran (bukan sertifikasi profesional Red Hat)',
    },
    completionDate: {
      en: '30 March 2026',
      id: '30 Maret 2026',
    },
    description: {
      en: 'Attended the Red Hat Training course "Getting Started with Linux Fundamentals" (RH104 - RHA, Ver. 9.1), a 16-credit-hour Linux fundamentals course.',
      id: 'Mengikuti pelatihan Red Hat "Getting Started with Linux Fundamentals" (RH104 - RHA, Ver. 9.1), kursus fundamental Linux berbobot 16 credit hours.',
    },
    skills: {
      en: 'Linux fundamentals (RH104)',
      id: 'Dasar-dasar Linux (RH104)',
    },
    credentialId: {
      en: 'Credly badge ID dde95e99-a063-4c88-9f18-23395ca30fca; course code RH104, Ver. 9.1',
      id: 'ID badge Credly dde95e99-a063-4c88-9f18-23395ca30fca; kode kursus RH104, Ver. 9.1',
    },
    credentialUrl:
      'https://www.credly.com/badges/dde95e99-a063-4c88-9f18-23395ca30fca',
    previewImage:
      '/certificates/previews/10-red-hat-getting-started-with-linux-fundamentals-rh104.webp',
    originalDocument:
      '/certificates/originals/2026-03 - Red Hat - Getting Started with Linux Fundamentals (RH104) - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'unesa-co-asisten-praktikum-pemrograman-dasar',
    name: {
      en: 'Basic Programming Laboratory Co-Teaching Assistant',
      id: 'Co-Asisten Praktikum Mata Kuliah Pemrograman Dasar',
    },
    issuer: 'Universitas Negeri Surabaya (UNESA), Fakultas Teknik',
    group: 'completedLearningPrograms',
    displayGroup: 'academicRecognition',
    type: {
      en: 'Academic service recognition — laboratory co-teaching assistant',
      id: 'Pengakuan layanan akademik — co-asisten praktikum',
    },
    completionDate: {
      en: '23 January 2026',
      id: '23 Januari 2026',
    },
    description: {
      en: 'Recognized by the Faculty of Engineering, Universitas Negeri Surabaya, for serving as a laboratory co-teaching assistant (Co-Asisten Praktikum) for the Basic Programming course in the odd semester of 2025/2026, covering algorithms and flowcharts, C programming structure, branching, loops, case studies, and file operations across 1,050 minutes (17.5 hours) of sessions as recorded on the certificate.',
      id: 'Mendapatkan pengakuan dari Fakultas Teknik, Universitas Negeri Surabaya, atas perannya sebagai Co-Asisten Praktikum Mata Kuliah Pemrograman Dasar pada Semester Gasal 2025/2026, dengan materi algoritma dan flowchart, struktur penulisan C, percabangan, perulangan, studi kasus, dan operasi file selama total 1.050 menit (17,5 jam) sesi sebagaimana tercatat pada sertifikat.',
    },
    skills: {
      en: 'Algorithms and flowcharts; C programming structure; branching; loops; case studies and real applications; file operations',
      id: 'Algoritma dan flowchart; struktur penulisan bahasa pemrograman C; percabangan; perulangan; studi kasus dan aplikasi nyata; operasi file',
    },
    credentialId: {
      en: '[WITHHELD — certificate number not published pending verification of an ambiguous character in the source print]',
      id: '[DITAHAN — nomor sertifikat tidak dipublikasikan menunggu verifikasi karakter ambigu pada cetakan sumber]',
    },
    previewImage:
      '/certificates/previews/09-unesa-co-asisten-praktikum-pemrograman-dasar.webp',
    additionalPreviewImages: [
      '/certificates/previews/09-unesa-co-asisten-praktikum-pemrograman-dasar-page-2.webp',
    ],
    originalDocument:
      '/certificates/originals/2026-01 - UNESA - Co-Asisten Praktikum Pemrograman Dasar - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
  {
    id: 'unesa-co-asisten-praktikum-struktur-data',
    name: {
      en: 'Data Structures Laboratory Co-Teaching Assistant',
      id: 'Co-Asisten Praktikum Mata Kuliah Struktur Data',
    },
    issuer: 'Universitas Negeri Surabaya (UNESA), Fakultas Teknik',
    group: 'completedLearningPrograms',
    displayGroup: 'academicRecognition',
    type: {
      en: 'Academic service recognition — laboratory co-teaching assistant',
      id: 'Pengakuan layanan akademik — co-asisten praktikum',
    },
    completionDate: {
      en: '10 September 2026',
      id: '10 September 2026',
    },
    description: {
      en: 'Recognized by the Faculty of Engineering, Universitas Negeri Surabaya, for serving as a laboratory co-teaching assistant (Co-Asisten Praktikum) for the Data Structures course in the even semester of 2025/2026, covering basic data-structure concepts, Linked List variations, Stack, Queue, recursion, and graphs across 1,050 minutes (17.5 hours) of sessions as recorded on the certificate.',
      id: 'Mendapatkan pengakuan dari Fakultas Teknik, Universitas Negeri Surabaya, atas perannya sebagai Co-Asisten Praktikum Mata Kuliah Struktur Data pada Semester Genap 2025/2026, dengan materi konsep dasar struktur data, variasi Linked List, Stack, Queue, rekursi, dan graph selama total 1.050 menit (17,5 jam) sesi sebagaimana tercatat pada sertifikat.',
    },
    skills: {
      en: 'Data-structure concepts; Linked List variations; Stack; Queue; recursion; graph',
      id: 'Konsep dasar struktur data; variasi Linked List; Stack; Queue; rekursi; graph',
    },
    credentialId: {
      en: 'Certificate Nomor 134924/UN38.5/PM.05.10/2026',
      id: 'Nomor Sertifikat 134924/UN38.5/PM.05.10/2026',
    },
    previewImage:
      '/certificates/previews/13-unesa-co-asisten-praktikum-struktur-data.webp',
    additionalPreviewImages: [
      '/certificates/previews/13-unesa-co-asisten-praktikum-struktur-data-page-2.webp',
    ],
    originalDocument:
      '/certificates/originals/2026-09 - UNESA - Co-Asisten Praktikum Struktur Data - Novanda Ega Arenta.pdf',
    visibility: 'public',
  },
];

export function hasPublicCertifications(): boolean {
  return CERTIFICATIONS.some((c) => c.visibility === 'public');
}

export function getPublicCertificationsByGroup(): Record<
  string,
  Certification[]
> {
  const publicCerts = CERTIFICATIONS.filter((c) => c.visibility === 'public');
  const groups: Record<string, Certification[]> = {};
  publicCerts.forEach((cert) => {
    if (!groups[cert.group]) groups[cert.group] = [];
    groups[cert.group].push(cert);
  });
  return groups;
}

export const CERTIFICATION_DISPLAY_GROUP_ORDER: CertificationDisplayGroup[] = [
  'professionalCertification',
  'aiSoftwareTraining',
  'cloudAiLearning',
  'linuxFundamentals',
  'academicRecognition',
];

export function getPublicCertificationsByDisplayGroup(): Array<{
  group: CertificationDisplayGroup;
  entries: Certification[];
}> {
  const publicCerts = CERTIFICATIONS.filter((c) => c.visibility === 'public');
  return CERTIFICATION_DISPLAY_GROUP_ORDER.map((group) => ({
    group,
    entries: publicCerts.filter((cert) => cert.displayGroup === group),
  })).filter((section) => section.entries.length > 0);
}
