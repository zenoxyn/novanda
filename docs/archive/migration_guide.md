# TASK: Migrate Savanna Editorial Portfolio to Vite + React + TypeScript + Tailwind CSS v4

Baca dan pahami seluruh isi file berikut sebelum mulai bekerja:

- `docs/archive/migration_guide.md` (file ini)
- `docs/archive/novanda_ega_arenta_savanna_editorial_portfolio.html`

Kedua file tersebut berada di `docs/archive/` (arsip migrasi yang sudah selesai dikerjakan).

Tugasmu adalah memigrasikan portfolio HTML single-file menjadi aplikasi Vite + React + TypeScript + Tailwind CSS v4 yang modular, maintainable, responsive, performant, dan siap deploy ke Vercel.

**Tujuan utamanya bukan sekadar memindahkan HTML menjadi JSX. Kamu harus mempertahankan kualitas visual, karakter desain, konten, animasi, dan seluruh interaktivitas dari versi original.**

Kerjakan langsung di workspace. Jangan hanya memberikan tutorial, rencana, contoh kode, atau rekomendasi.
---

## 1. PRIORITAS UTAMA

Urutan prioritas pengerjaan:

1. Visual fidelity terhadap desain original.
2. Kualitas layout, typography, hierarchy, spacing, dan responsive behavior.
3. Seluruh fitur dan interaktivitas tetap berfungsi.
4. Kualitas animasi, transisi, dan pengalaman pengguna.
5. Arsitektur React yang modular dan maintainable.
6. Performa, accessibility, dan kesiapan deployment.

Jangan mengorbankan desain demi modularisasi.

Jangan mengubah desain menjadi portfolio template generik, dashboard, SaaS landing page, atau kumpulan card standar.

Hindari:
- Layout generik dengan terlalu banyak rounded cards.
- Gradient berlebihan.
- Glassmorphism yang tidak ada pada desain original.
- Glow effect dan border dekoratif yang tidak diperlukan.
- Typography yang terlalu kecil atau kehilangan karakter editorial.
- Animasi yang hanya ditambahkan sebagai gimmick.
- Mengubah layout original menjadi desain baru tanpa alasan yang jelas.

Hasil akhir harus terasa seperti portfolio editorial premium yang sama, hanya dengan codebase yang lebih baik.

## 2. DESIGN SYSTEM — SAVANNA EDITORIAL

Pertahankan identitas visual original:

- Savanna Obsidian sebagai dark theme.
- Savanna Limestone sebagai light theme.
- Zero-blue color palette.
- CSS variables dan color tokens.
- Inter Tight untuk display typography.
- Inter untuk body typography.
- Instrument Serif italic sebagai editorial accent.
- Original typography scale, letter spacing, line height, spacing, border, surface, dan contrast.
- Original hover states, transitions, layout proportions, dan visual hierarchy.

Jangan membuat design system baru.

Jangan mengganti warna, font, atau visual style dengan interpretasi sendiri.

Jika terdapat perbedaan antara guide dan implementasi HTML, prioritaskan implementasi HTML sebagai sumber visual, sedangkan guide menjadi acuan arsitektur dan migrasi.

Gunakan Tailwind CSS v4 dengan Vite plugin resmi dan `@theme` untuk token yang memang cocok dipetakan ke utility classes.

Custom CSS tetap diperbolehkan dan wajib dipertahankan untuk efek kompleks, pseudo-elements, canvas, cursor, theme transitions, dan detail visual yang sulit direpresentasikan dengan utility classes.

Jangan memaksakan semua CSS menjadi Tailwind.

## 3. MIGRATION RULES

Migrasikan seluruh konten, data, desain, dan interaktivitas dari HTML original.

Jangan:
- Menghapus section karena dianggap tidak penting.
- Mengganti konten dengan placeholder.
- Membuat informasi pengalaman, skill, project, atau sertifikasi baru yang tidak ada di sumber.
- Mengubah copywriting tanpa kebutuhan teknis.
- Menghilangkan animasi hanya karena lebih mudah dibuat ulang.
- Menambahkan dependency besar untuk fitur yang bisa dibuat dengan implementasi ringan.

Pertahankan aset, URL, icon, SVG, metadata, dan external links yang digunakan versi original.

Pastikan gambar profil menggunakan path `/images/profile.png` jika memang sesuai dengan aset original.

Jika ada aset atau fitur yang tidak bisa dimigrasikan dengan sempurna, cari solusi paling dekat dengan versi original dan jelaskan hanya jika benar-benar ada keterbatasan.

## 4. ARSITEKTUR PROYEK

Gunakan struktur modular dari `MIGRATION_GUIDE.md`, dengan penyesuaian jika diperlukan untuk menghindari overengineering.

Pisahkan:
- Types dan interfaces.
- Static data.
- Translation data.
- Theme, language, dan toast context.
- Reusable hooks.
- Layout components.
- Section components.
- UI components.
- Visual effects.

Gunakan TypeScript strict.

Seluruh data portfolio harus memiliki tipe yang sesuai dan berada di `src/data/`.

Pertahankan interface yang relevan, termasuk:

`Visibility = 'public' | 'hidden'`

`ProjectStatus = 'Candidate' | 'Reviewing' | 'Approved' | 'Featured' | 'Archived'`

Jangan menggunakan `any` hanya untuk mempercepat pengerjaan.

Hindari membuat komponen terlalu kecil jika tidak memberikan manfaat nyata.

Jangan membuat abstraksi, hook, provider, atau utility tambahan hanya demi terlihat modular.

Komponen harus tetap mudah dipahami, dirawat, dan dikembangkan.

## 5. FITUR WAJIB DIPERTAHANKAN

Migrasikan semua fitur dari HTML original:

- Bilingual English / Indonesian.
- Dark / Light theme toggle.
- Anti-flash theme initialization.
- Kinetic Savanna Flow Field canvas.
- Architectural Viewfinder Cursor.
- 3D portrait tilt, glare, dan modal lightbox.
- Portrait monogram fallback jika gambar gagal dimuat.
- About word illumination.
- About focus index.
- Skills interactive marquee.
- Skills 6-cell bento matrix.
- Spotlight effects.
- Project curation, visibility rules, filter, search, dan detail modal.
- Experience scroll-drawn rail dan pin focus.
- Education split panel dan school jump.
- Conditional Certifications.
- Copy Email.
- Toast notifications.
- Scroll progress.
- Reveal animations.
- Magnetic CTA jika tersedia di original.
- Click ripple.
- Responsive navigation dan mobile drawer.
- Back to Top.
- Focus trap, Escape handling, dan modal accessibility.

Pastikan interaksi antar-section tetap berjalan.

About focus index dan Skills marquee harus dapat mengarahkan pengguna ke Skills Bento Matrix yang sesuai, mengaktifkan highlight selama 2.6 detik, dan menampilkan toast.

Hero school jump harus scroll ke Education card yang sesuai dan menampilkan highlight.

Theme toggle harus memperbarui canvas tanpa menyebabkan animasi restart yang tidak diperlukan.

Jangan hanya membuat tampilan fitur. Seluruh fitur harus benar-benar berfungsi.

## 6. PERFORMANCE & ANIMATION

Targetkan rendering dan animasi yang smooth, dengan target 60fps pada perangkat yang mendukungnya.

Jangan melakukan React re-render pada setiap frame animasi.

Untuk animasi high-frequency gunakan `useRef`, `useEffect`, dan `requestAnimationFrame` jika memang diperlukan.

Berlaku untuk:
- Canvas animation.
- Custom cursor.
- 3D portrait tilt.
- Glare effect.
- Spotlight pointer tracking.
- Scroll progress.
- About word illumination.
- Experience rail fill.
- Marquee animation.
- Hero parallax.

Gunakan direct DOM updates melalui refs atau CSS variables untuk animasi yang tidak memerlukan perubahan React state.

Jangan menggunakan `useState` untuk data posisi pointer atau nilai animasi yang terus berubah.

Namun gunakan React state secara normal untuk interaksi UI yang memang membutuhkan re-render, seperti modal, theme, language, menu, dan filter.

Semua animation loops dan listeners harus memiliki cleanup yang benar.

Pastikan:
- Tidak ada RAF loop ganda.
- Tidak ada duplicate event listener.
- Tidak ada memory leak.
- Resize canvas menggunakan devicePixelRatio secara tepat.
- Canvas tidak mengonsumsi resource berlebihan.
- Animasi berat dapat dikurangi atau dihentikan ketika tab tidak aktif atau efek tidak terlihat.
- `prefers-reduced-motion` dihormati.
- Tidak ada forced layout atau layout thrashing pada setiap frame.

Gunakan satu mekanisme scroll update yang efisien dan terkoordinasi untuk efek scroll-driven. Hindari membuat banyak listener scroll independen yang melakukan pekerjaan sama.

Jangan mengorbankan responsiveness hanya demi animasi.

## 7. RESPONSIVE & ACCESSIBILITY

Pastikan desain tetap memiliki karakter editorial yang kuat pada:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Jangan sekadar mengecilkan layout desktop untuk mobile.

Pertahankan hierarchy typography dan komposisi dengan penyesuaian layout yang sesuai.

Pastikan:
- Mobile drawer berfungsi.
- Tidak ada horizontal overflow.
- CTA tetap nyaman digunakan.
- Modal dapat digunakan dengan keyboard.
- Focus trap dan Escape berfungsi.
- Button dan interactive elements memiliki accessible labels.
- Theme dan language toggle memiliki status yang jelas.
- Kontras teks tetap memadai.
- Reduced-motion mode tetap memiliki pengalaman visual yang baik.

Custom cursor hanya aktif pada fine pointer dan tidak aktif pada perangkat touch atau reduced-motion mode.

## 8. PROJECT VISIBILITY RULE

Semua project kandidat yang memang terdapat pada HTML original harus dipertahankan dalam data.

Jangan mengarang project baru hanya untuk memenuhi jumlah enam.

Project dengan `visibility: 'hidden'` harus tetap tersimpan dalam data tetapi tidak ditampilkan kepada pengguna.

Jangan menggunakan CSS `visibility: hidden` untuk menyembunyikan project dari UI. Project hidden tidak boleh dirender ke dalam public project listing.

Selama seluruh project masih hidden, tampilkan Curation Empty State dengan tiga tahapan:

- Scope & Context.
- Verification.
- Publication.

Pertahankan desain dan interaktivitas original.

Jika minimal satu project berubah menjadi `visibility: 'public'`, Featured / Archive grid, filter kategori, search, dan detail modal harus otomatis berfungsi sesuai data yang tersedia.

Jangan membuat public project dummy.

## 9. EXECUTION PHASES

Kerjakan secara berurutan sesuai `MIGRATION_GUIDE.md`.

### Phase 1 — Setup

- Inisialisasi Vite React TypeScript.
- Install Tailwind CSS v4 dan Vite plugin.
- Setup `index.html`.
- Pindahkan metadata, favicon, font, dan anti-flash theme initialization.
- Setup global CSS dan theme tokens.

### Phase 2 — Data & Architecture

- Setup types.
- Migrasikan seluruh static data.
- Setup contexts.
- Setup hooks dan utilities.
- Setup folder architecture.

### Phase 3 — Visual Migration

Migrasikan seluruh section dan layout.

Mulai dari struktur visual, typography, spacing, responsive behavior, lalu detail effects.

Pastikan hasil visual sudah mendekati original sebelum menambahkan kompleksitas animasi tambahan.

### Phase 4 — Effects & Interactions

Migrasikan seluruh animation systems dan interactive features.

Pastikan lifecycle React, cleanup, reduced-motion behavior, dan performa tetap baik.

### Phase 5 — Integration

Hubungkan semua interaksi lintas section.

Pastikan theme, language, navigation, modal, project visibility, focus highlight, scroll behavior, dan toast bekerja secara konsisten.

### Phase 6 — Verification

Jalankan:

`npm run build`

`npm run preview`

Perbaiki error TypeScript, bundler, import, asset path, dan konfigurasi.

Lakukan pengecekan browser jika environment menyediakan browser testing.

Jangan menyatakan semua fitur lolos verifikasi jika hanya menjalankan build.

## 10. WORKING RULES

- Kerjakan langsung di workspace.
- Jangan berhenti setelah membuat plan atau audit.
- Jangan meminta persetujuan untuk setiap fase.
- Jangan mengirimkan tutorial atau contoh implementasi sebagai pengganti pengerjaan.
- Jangan melakukan refactor besar yang tidak diperlukan.
- Jangan menambahkan dependency tanpa kebutuhan yang jelas.
- Jangan menghapus fitur demi mempermudah pengerjaan.
- Jangan mengubah source HTML original.
- Jangan membuat file dokumentasi baru kecuali memang diperlukan.
- Jangan mengklaim fitur sudah selesai jika belum diimplementasikan.
- Jika ada masalah, perbaiki langsung selama masih dalam scope task.

Gunakan workflow sederhana dan efisien. Fokus pada hasil, bukan proses yang berlebihan.

## 11. FINAL QUALITY CHECK

Sebelum menyelesaikan pekerjaan, pastikan:

- Desain tidak berubah menjadi template portfolio generik.
- Seluruh section dan konten original sudah dimigrasikan.
- Dark dan light theme tetap memiliki karakter visual masing-masing.
- Bilingual berfungsi secara konsisten.
- Seluruh interaction dan animation systems berfungsi.
- Project visibility rule benar.
- Tidak ada placeholder yang menggantikan konten original.
- Tidak ada React warning atau error yang diketahui.
- Tidak ada TypeScript error.
- Responsive layout berfungsi.
- Reduced-motion behavior berfungsi.
- Build berhasil.

Setelah selesai, berikan laporan singkat:

1. Fitur dan section yang berhasil dimigrasikan.
2. File atau struktur utama yang dibuat.
3. Hasil `npm run build`.
4. Fitur yang belum dapat diverifikasi atau masih memiliki keterbatasan.

**Mulai dari membaca kedua file sumber, kemudian implementasikan migrasi sampai selesai.**