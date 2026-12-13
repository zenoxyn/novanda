# Rencana QA — Novanda Ega Arenta Portfolio

| Item | Detail |
|---|---|
| Produk | Portfolio statis satu halaman: Vite 8 + React 19 + TypeScript (strict) + Tailwind CSS v4 (`package.json:14-26`) |
| Versi dokumen | 1.0 — 13 Desember 2026 |
| Target rilis | Build produksi `dist/` (`npm run build`) → static host (Vercel) |
| Baseline terverifikasi | `npm run typecheck` hijau; 61 referensi aset di data (`/assets`, `/certificates`, `/images`) semuanya ada di `public/`; 9 proyek (3 featured + 6 archive); 21 sertifikat `public` |
| Kondisi awal QA | **Belum ada test suite otomatis** — satu-satunya gate saat ini `typecheck` + `build` (`README.md:46`). Rencana ini menutup celah itu bertahap: manual terstruktur dulu, otomatisasi menyusul (§11) |
| Sifat sistem | Tanpa backend, database, auth, atau form submit. Permukaan risiko utama: interaksi client-side, konten/data, aset, link eksternal, tema/bahasa, modal, performa canvas |

---

## 1. Tujuan

1. Memastikan semua section tampil dan berfungsi di semua kombinasi **tema (dark/light) × bahasa (EN/ID) × viewport** utama.
2. Menjamin konten faktual tidak meleset dari sumber kebenaran `PORTFOLIO_CONTENT.md` — terutama klaim proyek dan 21 sertifikat (ID kredensial/tanggal hanya yang tercetak di sertifikat asli, tidak ada yang dikarang: `README.md:74`).
3. Menjaga aksesibilitas minimal WCAG 2.1 AA (skip link, modal focus-trap, keyboard, reduced-motion sudah diimplementasikan di kode).
4. Menetapkan gate rilis yang jelas dan daftar prioritas defect, menggantikan "cek manual seperlunya".

## 2. Scope

### In scope

- Global: pre-paint theme script, Header (sticky, active-section, drawer mobile), skip link, ScrollProgress, BackToTop (tampil setelah 400px), Footer, Toast.
- Section: Hero, About, Experience (Journey), Projects, Certifications, Skills, Contact — urutan mengikuti `src/App.tsx:54-72`.
- Fitur data-driven: visibilitas proyek (`getVisibleProjects`/`splitFeaturedAndArchive`, `src/data/projects.ts:587-608`), filter + search proyek & sertifikat, archive toggle, modal 3 jenis (portrait/project/certification), copy-email clipboard.
-/state_: tema & bahasa persisten di `localStorage` (`portfolio-theme`, `portfolio-language`), fallback nilai invalid.
- Efek ambient: TerrainCanvas flow-field, GrainOverlay, ViewfinderCursor, ripple/spotlight/magnetic, marquee Skills, reveal on scroll.
- Konten & aset: seluruh `src/data/*`, `src/translations`, `public/` (61 aset), `sitemap.xml`/`robots.txt`, meta SEO + Open Graph di `index.html`.
- Performa web (Lighthouse/Web Vitals), kompatibilitas browser, keamanan ringan untuk situs statis.

### Out of scope

- Fungsionalitas aplikasi demo eksternal yang ditautkan (NutriTumbuh, Nihongo Journey, dll. di Vercel) — hanya link-nya yang diverifikasi, bukan aplikasi tujuannya.
- Backend/database (tidak ada), pembayaran, akun pengguna.
- Penetration testing formal (tidak ada server/auth; diganti checklist §6.9).
- Load testing beban pengguna (situs statis di CDN).

## 3. Lingkungan & Matriks Uji

### 3.1 Environment

| Env | Cara | Kapan dipakai |
|---|---|---|
| Dev | `npm run dev` (Vite, :5173) | Uji iteratif saat pengembangan |
| Preview | `npm run build` lalu `npm run preview` | **Env utama QA** — menguji bundle produksi persis seperti rilis |
| Staging/prod | URL Vercel | Smoke test pasca-deploy + verifikasi cache aset |

### 3.2 Browser & OS (prioritas)

| Prioritas | Kombinasi |
|---|---|
| P0 | Chrome (Windows + Android), Edge (Windows), Safari (iOS) |
| P1 | Firefox (Windows), Samsung Internet |
| P2 | Browser lama / WebView — cukup pastikan tidak blank & tetap terbaca |

Catatan khusus: Safari iOS = `100dvh` di modal, clipboard di private mode, `localStorage` terbatas. Firefox = perbedaan rendering canvas & scrollbar chip kategori.

### 3.3 Viewport

| Kelas | Ukuran uji | Yang rawan |
|---|---|---|
| Mobile S | 360×740 | Chip kategori scroll-x, grid 1 kolom, modal `dvh` |
| Mobile M | 390×844 (iPhone 12/13/14) | Drawer, touch target, hero portrait |
| Tablet | 768×1024 | Grid 2 kolom, heading wrap |
| Laptop | 1280×800 | Grid 3 kolom, canvas |
| Desktop | 1440×900 & 1920×1080 | Max-width konten, tilt hero, cursor |

### 3.4 Kondisi & tools

- **Matriks wajib**: 2 tema × 2 bahasa = 4 kombinasi untuk setiap pass regresi penuh.
- Device emulation: `prefers-reduced-motion` ON/OFF; CPU/network throttling (Lighthouse Moto G Power, Slow 4G); zoom browser 200%.
- Tools: DevTools (console/network/performance), Lighthouse, axe DevTools / WAVE, screen reader (NVDA/JAWS + VoiceOver), keyboard-only, link checker (§11 fase 1), screenshot per viewport × tema.

## 4. Strategi Pengujian

| Jenis | Cara | Frekuensi |
|---|---|---|
| Smoke test | Checklist §7.1 (±30 menit) di build preview | Setiap build/deploy |
| Fungsional/manual terstruktur | Tabel kasus §6 per area | Setiap rilis; regresi penuh tiap perubahan section/data |
| Uji konten & integritas data | Cross-check `PORTFOLIO_CONTENT.md` ↔ `src/data/*` + cek keberadaan aset & URL | Setiap perubahan konten |
| Aksesibilitas | Keyboard-only journey + axe + screen reader spot-check + kontras 2 tema | Setiap rilis |
| Performa | Lighthouse (mobile & desktop) + rekam baseline ukuran `dist/` | Setiap rilis |
| Visual/responsif | Screenshot 5 viewport × 2 tema, bandingkan antar-build | Setiap perubahan UI/CSS |
| Eksploratori | Charter 60 menit: "coba rusak state-nya" — localStorage korup, klik cepat toggle, filter+search ekstrem, resize saat modal terbuka | Setiap rilis |
| Otomatisasi (roadmap) | §11: link/asset checker → unit test logika data → Playwright smoke/e2e → axe di CI | Bertahap pasca rilis ini |

**Prinsip urutan eksekusi**: build gate → smoke → konten/data (murah, menangkap kesalahan faktual) → fungsional per section → a11y → visual → performa → eksploratori → regresi tema/bahasa.

## 5. Prioritas & Kriteria Rilis

### Prioritas kasus

| Level | Definisi | Contoh |
|---|---|---|
| **P0** | Wajib lulus sebelum rilis; kalau rusak, situs tidak boleh naik | Halaman blank/console error, modal tidak bisa dibuka/ditutup, konten proyek/sertifikat salah tampil, link kontak mati, toggle tema/bahasa macet |
| **P1** | Harus lulus untuk rilis normal; boleh di-waive tertulis | Filter/search salah hasil, fokus modal bocor, kontras satu komponen di satu tema |
| **P2** | Kerjakan bila waktu ada; catat sebagai known issue | Mikro-animasi tersendat di device lemah, perbedaan piksel kecil antar browser |

### Kriteria rilis (Definition of Done QA)

- [ ] `npm run typecheck` dan `npm run build` hijau di mesin bersih (`npm ci`).
- [ ] 100% kasus P0 lulus; tidak ada defect Severity 1–2 terbuka (§8).
- [ ] 0 aset internal 404 (61 referensi) dan 0 link internal patah.
- [ ] Lighthouse (median 3 run, preview build): **Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95** (mobile) — angka ambang disepakati sebelum rilis pertama; dicatat sebagai baseline bila belum tercapai.
- [ ] axe: 0 violation kritis/serius.
- [ ] Smoke test pasca-deploy di URL Vercel lulus (termasuk hard-refresh untuk cek cache aset).

## 6. Matriks Kasus Uji per Area

Konvensi: **Hasil diharapkan** = kondisi lulus. Kolom terakhir = prioritas minimum.

### 6.1 Build, deploy & smoke

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-BLD-01 | `npm ci && npm run build` dari clone bersih | Selesai tanpa error; `dist/` terisi (index, JS/CSS chunks, aset `public/` tersalin) | P0 |
| TC-BLD-02 | Buka `npm run preview`, hard refresh | Halaman termuat penuh tanpa flash tema salah (script pre-paint di `index.html:38-47` bekerja) | P0 |
| TC-BLD-03 | Cek Console & Network saat load + scroll penuh | 0 error JS, 0 request 404 (gambar/font/sertifikat) | P0 |
| TC-BLD-04 | Semua anchor (`#hero/#about/#experience/#projects/#certifications/#skills/#contact`) | Scroll halus ke section tepat; URL hash berubah; header sticky tidak menutupi judul section | P0 |
| TC-BLD-05 | Refresh di tengah halaman (hash terpasang) | Posisi anchor pulih dengan benar, tidak lompat ke atas | P1 |
| TC-BLD-06 | Google Fonts diblokir (offline/throttle berat) | Fallback font sistem terbaca, layout tidak rusak | P1 |
| TC-BLD-07 | Ukuran `dist/` & aset terbesar dicatat | Baseline tercatat; lonjakan >20% antar-build investigasi | P2 |

### 6.2 Navigasi global & layout

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-NAV-01 | Skip link: Tab pertama dari atas | Link "Skip to content" terlihat saat fokus, Enter → fokus pindah ke `#main-content` (`src/App.tsx:40-45`) | P0 |
| TC-NAV-02 | Scroll lambat & cepat melewati semua section | ScrollProgress bar 2px terisi proporsional; tidak ada lompatan/ghosting | P1 |
| TC-NAV-03 | Header: scroll melewati tiap section | Nav item aktif (`aria-current`) berganti sesuai section terlihat; latar header berubah setelah scroll (`headerScrolled`) | P1 |
| TC-NAV-04 | Mobile drawer: buka → klik item nav | Drawer tertutup, scroll ke section, `aria-expanded`/`aria-controls` sinkron; kontrol buka/tutup terlabel benar (`src/components/layout/Header.tsx:240-242`) | P0 |
| TC-NAV-05 | Mobile drawer: buka lalu resize ke desktop | Tidak ada drawer nyangkut / body ter-lock | P1 |
| TC-NAV-06 | BackToTop: scroll <400px lalu >400px | Tombol disembunyikan/muncul sesuai ambang; klik → kembali ke atas, fokus masuk akal | P1 |
| TC-NAV-07 | Footer | Tahun copyright tahun berjalan, link sosial berlabel, semua `target=_blank` punya `rel="noopener noreferrer"` | P1 |
| TC-NAV-08 | Reveal on scroll: reload lalu langsung lompat ke bawah | Elemen `.reveal-el` yang terlewat tetap terlihat (tidak permanen `opacity-0`) | P0 |

### 6.3 Tema dark/light

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-THM-01 | Toggle tema dark↔light | Seluruh halaman berganti tanpa reload; canvas terrain redraw dengan palet baru (`window.__redrawBgTerrain`) | P0 |
| TC-THM-02 | Ganti tema → reload → buka tab baru | Tema persisten (`portfolio-theme`), tidak ada flash tema lawan sebelum render | P0 |
| TC-THM-03 | State awal: kosongkan localStorage | Default dark (`index.html` `data-theme="dark"` + `getInitialTheme`) | P1 |
| TC-THM-04 | Isi `portfolio-theme` dengan nilai invalid (`"sepia"`, string acak, JSON rusak) | Aplikasi jatuh ke dark, tidak crash | P1 |
| TC-THM-05 | localStorage diblokir penuh (private mode / storage throw) | Halaman tetap berfungsi, toggle tetap mengubah tampilan sesi ini | P1 |
| TC-THM-06 | Meta `theme-color` & favicon setelah toggle | Berubah ke `#F4F1E8`/`#0B0E0C` dan favicon membalik warna (`ThemeContext.tsx:35-48`) | P1 |
| TC-THM-07 | Tombol tema: label & `aria-pressed` | Terlabel jelas di kedua bahasa; state terprogram terbaca screen reader | P1 |
| TC-THM-08 | Kontras teks di **kedua** tema (termasuk teks muted kecil, aksen moss/straw) | ≥4.5:1 teks normal, ≥3:1 teks besar (WCAG AA) — cek dengan axe/DevTools | P0 |

### 6.4 Bahasa EN/ID

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-LNG-01 | Toggle EN↔ID di header (desktop & drawer) | Semua label UI, section, modal, toast, placeholder search berganti; `aria-pressed` pada tombol aktif benar | P0 |
| TC-LNG-02 | Ganti bahasa → reload | Pilihan persisten (`portfolio-language`); `<html lang>` = `en`/`id`; `document.title` & meta description mengikuti (`LangContext.tsx:42-47`) | P0 |
| TC-LNG-03 | Isi `portfolio-language` invalid | Fallback ke `en`, tidak crash | P1 |
| TC-LNG-04 | Audit kebocoran bahasa: telusuri semua section + modal ke-3 jenis dalam ID | Tidak ada sisa teks UI EN (kata teknis seperti nama teknologi/produk memang tetap — dicatat sebagai pengecualian sah) | P1 |
| TC-LNG-05 | Format tanggal & angka per bahasa | EN: "24 June 2025", ID: "24 Juni 2025"; pemisah ribuan/koma desimal sesuai locale (mis. `275,889` vs `275.889`) | P1 |
| TC-LNG-06 | Search diterapkan sebelum ganti bahasa, dan sebaliknya | Perilaku terdefinisi & konsisten: pencarian mencocokkan field **bahasa aktif** (`Projects.tsx:341-356`, `Certifications.tsx:292-307`) — hasil hilang/berubah saat ganti bahasa diterima sebagai perilaku disengaja, bukan bug, selama konsisten | P1 |

### 6.5 Hero, About, Experience

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-HRO-01 | Muat hero di desktop & mobile | Headline, deskripsi, CTA primer/sekunder benar di kedua bahasa; tidak ada tumpang-tindih portrait | P0 |
| TC-HRO-02 | Gerakkan mouse melintasi area hero (desktop non-reduced-motion) | Tilt 3D + glare halus, kembali netral saat mouse keluar; di touch device tidak ada efek aneh | P1 |
| TC-HRO-03 | Klik "school-jump" (UNESA) | Terjadi lompatan/highlight ke panel pendidikan di Experience (`edu-school-jump` event → `__eduHighlightTimer`, `Experience.tsx:69-72`), bekerja walau di-klik berulang | P1 |
| TC-HRO-04 | Pill internship | Dengan `internshipStatus.enabled=false` pill **tidak tampil** (`profile.ts:63-69`, `Hero.tsx:122`); uji balik dengan `enabled=true` di branch dev menampilkan label benar EN/ID | P1 |
| TC-HRO-05 | Klik foto profil | Modal portrait terbuka; foto tampil 4:5 tanpa distorsi | P0 |
| TC-HRO-06 | Simulasi foto hilang (blokir `/images/profile.jpg` di DevTools network) | Fallback monogram "NE" tampil, modal portrait tetap bisa dibuka & ditutup (`Hero.tsx:278`, `onError`) | P1 |
| TC-ABT-01 | Scroll paragraf About | Kata tercerah mengikuti progres scroll (word illumination) tanpa flicker | P2 |
| TC-ABT-02 | Klik tiap interest (ML / Systems & Data / AI-Assisted) | Scroll ke Skills + kategori terkait ter-highlight; klik kedua membatalkan; bekerja kedua bahasa (`lib/focus.ts`) | P1 |
| TC-EXP-01 | Klik baris pengalaman untuk pin/unpin | `aria-pressed` berubah, detail/pin visual konsisten; yang lain tidak ikut terpengaruh kecuali memang dirancang begitu | P1 |
| TC-EXP-02 | Navigasi keyboard: Tab ke baris `role=button`, Enter/Space | Baris ter-toggle via keyboard sama seperti klik (`Experience.tsx:118-126`); outline fokus terlihat | P0 |
| TC-EXP-03 | Panel pendidikan setelah school-jump | Highlight muncul lalu hilang sesuai timer; klik berulang tidak menumpuk timer (`clearTimeout` di `Experience.tsx:64-72`) | P1 |

### 6.6 Projects

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-PRJ-01 | Muat section Projects | 3 featured tampil (NutriTumbuh, Nihongo Journey, FP-Growth); header archive menunjukkan hitungan **6** | P0 |
| TC-PRJ-02 | Toggle archive buka/tutup berulang & cepat | Panel muncul/hilang, `aria-expanded` sinkron, ikon berputar; tidak ada state nyangkut | P0 |
| TC-PRJ-03 | Filter tiap kategori termasuk kategori sekunder (mis. Full-Stack Web untuk NutriTumbuh) | Hanya proyek cocok yang tampil; tombol aktif terprogram visual benar | P0 |
| TC-PRJ-04 | Search: judul, teknologi (`"Laravel"`), tahun, kata dari deskripsi bahasa aktif | Hasil sesuai substring case-insensitive; query dengan spasi & huruf besar-kecil ekstrem tetap waras | P0 |
| TC-PRJ-05 | Kombinasi filter + search | Irisan keduanya; hasil kosong menampilkan pesan `noFilterMatch`, bukan area kosong | P0 |
| TC-PRJ-06 | Reset: kembali ke `ALL` + kosongkan search | 6 proyek archive kembali penuh | P1 |
| TC-PRJ-07 | Kartu di mobile | Tech chip setelah ke-3 tersembunyi dan diganti badge `+N`; deskripsi 2 baris terpotong rapi | P1 |
| TC-PRJ-08 | Thumbnail tiap proyek | Gambar termuat (lazy), `alt` = judul proyek; tidak ada area kosong rusak | P0 |
| TC-PRJ-09 | Klik "View details" tiap proyek | Modal terbuka dengan context/role/overview/features kontribusi, `stackNote` (asli vs demo) bila ada, limitations; label live-demo untuk Gaming Store menunjukkan **static preview** (`staticDemo`, `projects.ts:580`) | P0 |
| TC-PRJ-10 | Link live demo & repo di kartu/modal | Membuka tab baru `rel="noopener noreferrer"`, URL 200 & konten sesuai proyek; tidak tertukar antarproyek | P0 |
| TC-PRJ-11 | Visibilitas data (uji unit/manual dev): status `Candidate`/`Reviewing`/`Archived`, `visibility≠public` | Tidak tampil di UI publik; `Archived` hanya muncul bila `includeArchived` (logika `getVisibleProjects`, `projects.ts:587-599`) | P1 |
| TC-PRJ-12 | Empty-state kurasi | Cabang ini tidak tercapai dengan data sekarang (ada proyek publik). Verifikasi di branch dev dengan semua status non-publik: tampil `CurationEmptyState` + CTA GitHub, langkah 01–03 bisa diklik (`aria-expanded`) | P1 |

### 6.7 Certifications

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-CRT-01 | Muat section | Kartu featured **AWS Certified AI Practitioner** tampil dengan validation code & masa berlaku s.d. 10 Des 2029; section tampil karena ada sertifikat publik (`hasPublicCertifications`) | P0 |
| TC-CRT-02 | Toggle "tampilkan semua" | Grup tambahan terbuka dengan total **20** (21 − 1 featured); `aria-expanded`/`aria-controls="certifications-additional"` sinkron; label memuat angka yang benar EN/ID | P0 |
| TC-CRT-03 | Urutan & hitungan grup | professionalCertification → aiSoftwareTraining → cloudAiLearning → linuxFundamentals → academicRecognition; badge hitungan tiap grup cocok isi | P1 |
| TC-CRT-04 | Filter grup + search (nama, issuer, skill, credential ID, tanggal — bahasa aktif) | Hasil benar; kombinasi kosong → pesan tidak ada hasil; reset memulihkan | P0 |
| TC-CRT-05 | Kartu featured & kartu biasa: tombol detail | Modal sertifikat terbuka (lihat TC-MOD) | P0 |
| TC-CRT-06 | Link dokumen asli tiap kartu/modal | PDF/PNG terbuka di tab baru; path dengan spasi ter-encode benar (`encodeURI`, `Certifications.tsx:154`) — uji semua 21, bukan sampel | P0 |
| TC-CRT-07 | Link verifikasi kredensial | Hanya muncul bila `credentialUrl` ada (yang memang tercetak di sertifikat); URL Credly/Dicoding/IBM/AWS terbuka & ID di URL = ID tercetak | P0 |
| TC-CRT-08 | Sertifikat multi-halaman (Dicoding: preview halaman 2–3) | Semua preview tampil di modal, urutan benar, gambar tidak terpotong | P1 |
| TC-CRT-09 | Sertifikat UNESA Co-Asisten Pemrograman Dasar | ID tampil sebagai **WITHHELD/DITAHAN**, bukan nomor karangan (`certifications.ts:740-743`) — regresi konten kritis | P0 |
| TC-CRT-10 | Fidelity konten: sampel acak 5 sertifikat lintas grup | Nama, issuer, tanggal, jam & ID di UI = yang tercetak di PDF asli & `PORTFOLIO_CONTENT.md` §6; tidak ada tanggal/ID yang diada-adakan | P0 |
| TC-CRT-11 | Section disembunyikan bila tidak ada sertifikat publik (branch dev) | Section + divider hilang rapi, navigasi tidak menyisakan anchor yatim | P2 |

### 6.8 Skills & Contact

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-SKL-01 | Marquee berjalan (desktop & mobile) | Loop mulus tanpa lompatan visual; duplikat track `aria-hidden` tidak terbaca screen reader | P1 |
| TC-SKL-02 | Reduced-motion ON | Marquee berhenti/diam; tidak ada animasi halus lain yang berjalan | P0 |
| TC-SKL-03 | Pin/unpin pill skill | `aria-pressed` sinkron, hanya satu pin aktif (sesuai desain); pin bertahan saat scroll jauh & kembali | P1 |
| TC-SKL-04 | Datang dari klik interest di About | `highlightSkillCategory` men-scroll & menyorot kategori tepat; timer tidak menumpuk | P1 |
| TC-SKL-05 | Grid bento 6 sel di 360/768/1280px | Sel tidak overflow; logo/ikon tampil, teks tidak tertutup | P1 |
| TC-CNT-01 | Klik "Copy Email" (izin clipboard normal) | Email `novanda.arenta@gmail.com` masuk clipboard; ikon beralih ke centang, teks feedback + toast muncul, kembali setelah 2400ms (`Contact.tsx:67-92`) | P0 |
| TC-CNT-02 | Clipboard ditolak (izin ditolak / `writeText` throw) | ⚠️ Perilaku saat ini: catch tetap menampilkan toast "ter-salin" (`Contact.tsx:89-91`) — **flag sebagai temuan untuk diputuskan**: perilaku ideal = pesan gagal yang jujur. Dokumentasikan hasil aktual vs ekspektasi, jangan loloskan diam-diam | P1 |
| TC-CNT-03 | Fallback clipboard non-secure context | Path `execCommand` bekerja atau gagal dengan anggun; halaman tidak error | P1 |
| TC-CNT-04 | Baris kanal: email (mailto), GitHub, LinkedIn, Instagram | Label EN/ID benar; eksternal tab baru + `rel` benar; mailto membuka aplikasi mail; handle tampil = tujuan URL | P0 |
| TC-CNT-05 | Instagram dimatikan (`enabled=false`, dev) | Baris Instagram hilang, grid tidak menyisakan celah aneh | P2 |

### 6.9 Modal (global — dipakai portrait, proyek, sertifikat)

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-MOD-01 | Buka modal dari kartu (klik) | Panel tampil, `role=dialog` `aria-modal=true`, judul dilabeli (`aria-labelledby`), body halaman terkunci scroll (`overflow:hidden`) | P0 |
| TC-MOD-02 | Tutup via: tombol ×, backdrop di luar panel, tombol Escape | Modal tertutup; scroll body pulih; **fokus kembali ke elemen pemicu** (`Modal.tsx:24-28`) | P0 |
| TC-MOD-03 | Klik di dalam panel (bukan backdrop) | Modal **tidak** tertutup | P1 |
| TC-MOD-04 | Fokus trap: Tab & Shift+Tab berulang | Fokus berputar di dalam modal; tidak pernah bocor ke halaman belakang (`Modal.tsx:43-57`) | P0 |
| TC-MOD-05 | Buka modal → ganti ke item lain → tutup | Konten selalu milik item terakhir; tidak ada sisa konten/gambar item sebelumnya | P1 |
| TC-MOD-06 | Konten panjang (proyek FP-Growth / sertifikat deskripsi panjang) di mobile 360px | Panel scroll di dalam (`max-h-[90dvh]`), tombol tutup selalu terjangkau | P0 |
| TC-MOD-07 | Gambar gagal dimuat di modal portrait & sertifikat | Fallback tampil (`imgError`), modal tetap usable | P1 |
| TC-MOD-08 | Buka modal lalu resize / putar orientasi | Layout menyesuaikan, backdrop tetap menutup layar, scroll-lock tidak macet | P1 |
| TC-MOD-09 | Screen reader: buka modal proyek & sertifikat | Judul, grup/issuer, dan isi terbaca logis; tombol × terlabel "Close/Tutup" | P1 |

### 6.10 Efek ambient & performa interaksi

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-EFX-01 | Terrain canvas di desktop & mobile | Flow-field bergerak halus, tidak menutupi keterbacaan teks (kontras tetap), `aria-hidden`, pointer-events tidak menghalangi klik | P0 |
| TC-EFX-02 | Reduced-motion ON | Canvas diam (atau statis), cursor kustom nonaktif, ripple/marquee/reveal minim — tidak ada animasi yang dipaksa | P0 |
| TC-EFX-03 | Resize window saat canvas berjalan | Canvas menyesuaikan ukuran, DPR ≤2, tidak stretch/berkedip fatal; layar tidak blank | P1 |
| TC-EFX-04 | Pindah tab lalu kembali; scroll panjang 5 menit | Animasi resume normal; FPS tidak degradasi progresif; tidak ada memory leak kasat mata (cek Task Manager/Performance tab) | P1 |
| TC-EFX-05 | ViewfinderCursor: mouse-only vs touch | Kustom hanya di fine-pointer non-reduced-motion; di touch/tablet kursor native tidak hilang | P0 |
| TC-EFX-06 | Hover kartu/tombol (spotlight, magnetic, sheen) | Efek halus, tidak ada layout shift; di touch tidak ada state hover nyangkut | P1 |
| TC-EFX-07 | CPU throttling 4× + Low-end: scroll penuh | Scroll tetap terbaca; canvas frame-drop tidak memblokir input; INP terasa <200ms untuk klik utama | P1 |

### 6.11 Aksesibilitas (WCAG 2.1 AA)

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-A11Y-01 | Journey keyboard penuh: skip-link → nav → hero CTA → buka modal proyek → tutup → filter → contact | Semua terjangkau & teroperasikan hanya keyboard; urutan fokus logis; fokus **selalu terlihat** | P0 |
| TC-A11Y-02 | axe DevTools di 4 kombinasi tema×bahasa | 0 pelanggaran kritis/serius; pelanggaran moderat dicatat & diprioritaskan | P0 |
| TC-A11Y-03 | Screen reader (NVDA+Chrome, VoiceOver+Safari): landmark, heading, drawer, toggle, modal, toast | Struktur benar; `aria-pressed/expanded/current` terbaca benar; toast & feedback copy ter-announce `aria-live=polite` | P1 |
| TC-A11Y-04 | Zoom 200% & 400% (reflow 320px efektif) | Tidak ada scroll horizontal; tidak ada konten terpotong tak terjangkau | P1 |
| TC-A11Y-05 | Touch target semua tombol ikon & chip | ≥38px teramati di kode (banyak 38–46px); yang <44px dicatat sebagai catatan AA/AAA — target minimum AA 24px terpenuhi, pelanggaran target tidak boleh menghalangi pemakaian | P1 |
| TC-A11Y-06 | Hierarki heading & landmark | Satu `<h1>`, urutan heading per section tidak melompati level secara membingungkan; `<main>`, `<nav>`, `<footer>` semantik | P1 |
| TC-A11Y-07 | `prefers-reduced-motion` (OS + DevTools emulation) | Semua animasi non-esensial mati; konten tetap lengkap (`index.css:793` + guard JS) | P0 |

### 6.12 Responsif & visual

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-RSP-01 | 360 / 390 / 768 / 1024 / 1280 / 1440 / 1920 (kedua tema) | Grid Projects 1→2→3 kolom, Skills 1→2→3, Certifications featured 1→2; tidak overflow horizontal (cek `document.scrollWidth`) | P0 |
| TC-RSP-02 | Mobile: chip kategori Projects & Certifications | Bisa di-scroll horizontal, chip aktif terlihat; search input full-width terjangkau jempol | P1 |
| TC-RSP-03 | Orientasi landscape HP (844×390) | Hero & modal tidak terpotong; header tidak menutupi konten | P1 |
| TC-RSP-04 | Screenshot regresi visual hero + tiap section (2 tema × 3 viewport) | Dibandingkan build sebelumnya; perbedaan hanya yang disengaja | P1 |
| TC-RSP-05 | Teks panjang ID (lebih panjang dari EN) di tombol/chip sempit | Tidak overflow/terpotong; `line-clamp` mobile berperilaku | P1 |

### 6.13 Konten & integritas data

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-DAT-01 | Script cek aset: ekstrak semua path dari `src/data/*`, pastikan ada di `public/` | **0 missing** (baseline saat ini: 61 referensi, 0 hilang) — jalankan tiap perubahan data | P0 |
| TC-DAT-02 | Paritas terjemahan EN/ID | `tsc` ketat typecheck mencakup bentuk `Translations`; spot-check manual: tidak ada string kosong/hanya-di-satu-bahasa pada label utama | P1 |
| TC-DAT-03 | Angka klaim berisiko (tinggi-publik, mudah salah ketik) | Cocok sumber: 275.889 basket Dunnhumby, 118 pelajaran Nihongo, 520+ soal AIF, 100.000 Monte Carlo BongkarJudol, R²=0,9964 RDF, 729 kurva WHO NutriTumbuh — EN & ID konsisten | P0 |
| TC-DAT-04 | Tanggal sertifikat di masa depan / format ganjil | Tidak ada tanggal yang mustahil; PDF vs UI cocok (sampel TC-CRT-10) | P1 |
| TC-DAT-05 | Semua URL eksternal di data (32 URL unik: GitHub, Vercel demo, Credly, Dicoding, IBM, AWS) | Dicek 200 (manual bila situs blokir bot); redirect mengikuti ke tujuan benar; tidak ada URL file lokal nyasar sebagai link eksternal | P0 |
| TC-DAT-06 | `index.html` meta: title, description, OG, theme-color, favicon | Sesuai konten; OG title/desc sama dengan meta; script pre-paint tidak merusak CSP/hosting | P1 |
| TC-DAT-07 | `public/sitemap.xml` & `robots.txt` | URL terdaftar = domain produksi; tidak ada path staging/dev yang terindeks | P1 |
| TC-DAT-08 | Foto profil | `/images/profile.jpg` ada, rasio 4:5 (1195×1593); alt teks per bahasa benar | P1 |

### 6.14 Performa & SEO

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-PRF-01 | Lighthouse mobile (Slow 4G, Moto G) ×3 run, preview build | Performance ≥85 (target, §5); LCP di hero (font/gambar) tercatat; tidak ada request blocking tak perlu | P0 |
| TC-PRF-02 | Lighthouse desktop | Performance ≥90 target; CLS <0.1; INP p75 <200ms pada interaksi utama | P1 |
| TC-PRF-03 | Throttle jaringan lambat: muat halaman | Konten terbaca progresif; gambar di bawah lipatan lazy (`loading="lazy"` proyek/sertifikat); hero tidak blank lama | P1 |
| TC-PRF-04 | Canvas: profile selama scroll 60 detik | Tidak ada long-task beruntun yang memblokir; baterai/CPU wajar di laptop kelas menengah | P1 |
| TC-PRF-05 | Catatan ukuran: JS/CSS chunk `dist/`, total `public/` (PDF sertifikat) | Baseline tercatat per rilis; aset unduhan tidak membengkak diam-diam | P2 |
| TC-SEO-01 | View-source & share-preview (OG debugger) | Title/description/OG lengkap; `<html lang>` berubah sesuai bahasa aktif | P1 |
| TC-SEO-02 | Favicon di tab dark & light | Ikon terbaca di kedua tema | P2 |

### 6.15 Keamanan & privasi (statis)

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-SEC-01 | Semua link `target=_blank` di halaman & modal | `rel="noopener noreferrer"` konsisten (cegah tabnabbing) | P0 |
| TC-SEC-02 | Audit isi repo & bundle `dist/` | Tidak ada secret/API key/.env yang ikut ter-build; hanya 2 key localStorage (tema, bahasa), tanpa data pribadi sesi | P0 |
| TC-SEC-03 | `dangerouslySetInnerHTML` untuk ikon kontak (`Contact.tsx:183`) | Isi hanya string SVG statis dari kode sendiri — bukan dari input pengguna/data eksternal; bila sumber ikon kelak berubah, wajib review ulang | P1 |
| TC-SEC-04 | `npm audit` | 0 vulnerability critical/high pada dependency produksi; yang moderate dicatat | P1 |
| TC-SEC-05 | Data pribadi yang tampil (email, sosmed) | Semua memang publik & disengaja di `profile.ts`; tidak ada nomor sertifikat yang ditahan (TC-CRT-09) ikut bocor lewat modal/preview | P1 |

### 6.16 Kompatibilitas

| ID | Skenario | Hasil diharapkan | Pri |
|---|---|---|---|
| TC-CMP-01 | Chrome, Edge, Firefox, Safari desktop | Layout, modal, canvas, filter berfungsi; perbedaan minor dicatat, bukan dibiarkan | P0 |
| TC-CMP-02 | Safari iOS nyata / BrowserStack: modal `dvh`, clipboard, scroll | Modal pas layar; copy-email jalan atau fallback anggun; tidak ada zoom tak sengaja dari input search (font ≥16px efektif / `maximum-scale` tidak dipakai) | P0 |
| TC-CMP-03 | Android Chrome low-end | Scroll marquee + canvas tidak patah; Lighthouse mobile tetap ≥ ambang §5 | P1 |
| TC-CMP-04 | JavaScript nonaktif | ⚠️ Diharapkan halaman nyaris kosong (SPA React) — dokumentasikan sebagai keterbatasan yang disadari, bukan defect baru; pastikan tidak ada error menyesatkan selain itu | P2 |

## 7. Alur Eksekusi per Siklus Rilis

1. **Entry**: branch bersih, `npm ci`, `typecheck`+`build` hijau, data konten beku (tidak berubah selama pass kecuali dicatat).
2. **Smoke (§7.1)** di preview → lanjut hanya bila lulus.
3. **Integritas data** (TC-DAT-01/05, TC-CRT-06/10) — murah dan menangkap kesalahan faktual paling berisiko.
4. **Fungsional per section** (§6.5–6.9) dalam 4 kombinasi tema×bahasa; sekali di mobile, sekali di desktop minimum.
5. **Aksesibilitas** (keyboard journey, axe, reduced-motion, zoom).
6. **Visual/responsif** screenshot 5 viewport.
7. **Performa** Lighthouse ×3.
8. **Eksploratori 60 menit**: acak localStorage, klik toggle secepat mungkin, resize agresif, filter+search kombinasi ekstrem, buka-tutup modal beruntun, offline di tengah jalan.
9. **Exit**: kriteria §5 terpenuhi → smoke pasca-deploy → arsipkan hasil (template §9) per versi.

### 7.1 Checklist Smoke (±30 menit, P0 saja)

- [ ] Build preview termuat, console bersih, tanpa 404 aset
- [ ] Toggle tema & bahasa berfungsi + persisten setelah reload
- [ ] Navigasi anchor (7 section) + drawer mobile
- [ ] Modal proyek, sertifikat, portrait terbuka & tertutup (Esc, ×, backdrop), fokus pulih
- [ ] Projects: archive toggle, 1 filter, 1 search; Certifications: toggle, 1 filter, 1 search
- [ ] Copy email + toast; 4 kanal kontak membuka benar
- [ ] Kedua tema: teks terbaca (kontras sekilas), tidak ada area blank
- [ ] Mobile sekali: drawer, modal, chip scroll

**Estimasi siklus penuh**: smoke 0,5 jam · data/konten 2 jam · fungsional 4 jam · a11y 1,5 jam · visual+performa 1,5 jam · eksploratori 1 jam ≈ **±1 hari kerja**. Regresi berubah-sebagian boleh memangkas per area terdampak.

## 8. Klasifikasi Defect

| Severity | Definisi | Contoh di situs ini | Target perbaiki |
|---|---|---|---|
| Sev-1 Blockier | Halaman tak terpakai / data salah menyesatkan | Blank page; modal tidak bisa ditutup; ID sertifikat karangan tampil; 404 pada PDF sertifikat featured | Sebelum rilis, tanpa kecuali |
| Sev-2 Major | Fitur utama rusak di kondisi umum | Filter/search salah hasil; fokus modal bocor; link kontak/demo mati; kontras AA gagal di satu tema | Sebelum rilis (waiver tertulis saja) |
| Sev-3 Minor | Rusak di kondisi tepi / dampak kecil | Fallback clipboard salah pesan; highlight timer nyangkut di klik sangat cepat; chip terpotong di satu viewport | Rilis berikutnya |
| Sev-4 Kosmetik | Tidak mengganggu fungsi | Perbedaan 1–2px antar-browser, animasi sedikit tersendat | Kapan sempat |

Setiap defect wajib: **ID kasus uji terkait, langkah reproduksi, hasil aktual vs diharapkan, browser/viewport/tema/bahasa, screenshot atau rekaman, severity usul**.

## 9. Template Laporan Hasil QA (per rilis)

```text
Versi/build        : <commit> / tanggal build
Tester & tanggal   : <nama> / <tanggal>
Environment        : preview|Vercel URL · browser · viewport · tema · bahasa
Build gate         : typecheck [pass/fail] · build [pass/fail]
Hasil per area     : BLD/NAV/THM/LNG/HRO/PRJ/CRT/SKL/CNT/MOD/EFX/A11Y/RSP/DAT/PRF/SEC/CMP
                     → pass | fail | blocked (+nomor kasus)
Lighthouse         : mobile Perf/A11y/BP/SEO · desktop Perf/A11y/BP/SEO (median 3 run)
Defect             : <ID · severity · judul · status>
Keputusan rilis    : GO | GO dengan waiver | NO-GO (alasan)
Known issues       : <daftar untuk catatan rilis>
```

## 10. Risiko & Asumsi yang Wajib Diuji Khusus

| Risiko | Sumber | Mitigasi di rencana ini |
|---|---|---|
| State global waktu (`window.__redrawBgTerrain`, `__eduHighlightTimer`, `__nudgeMarquee`) — timing antar-komponen rapuh | `AGENTS.md:71`, `types/globals.d.ts` | TC-THM-01, TC-HRO-03, TC-EXP-03, eksploratori klik/resize cepat |
| Path PDF sertifikat berisi spasi/kurung → 404 halus di sebagian host | `certifications.ts` originals | TC-CRT-06 (uji semua 21), TC-BLD-03 |
| Konten sertifikat = klaim faktual publik; salah ID/tanggal = kerusakan kredibilitas | `README.md:74` | TC-CRT-09/10, TC-DAT-03/04 |
| Belum ada verifikasi browser-level di environment pengembangan | `AGENTS.md:65-70` | Seluruh matriks §6 dijalankan di browser nyata, bukan hanya `tsc`/`build` |
| Umpan balik clipboard palsu-positif saat gagal | `Contact.tsx:89-91` | TC-CNT-02 — keputusan produk eksplisit, bukan lolos diam |
| Search hanya mencocokkan bahasa aktif | `Projects.tsx:341`, `Certifications.tsx:294` | TC-LNG-06 didefinisikan sebagai perilaku disengaja; bila produk menolak, kasus ini berubah jadi defect Sev-2 |
| Canvas + efek berat di device lemah/baterai | TerrainCanvas, micro-effects | TC-EFX-04/07, TC-PRF-04, throttling |
| Cache aset Vercel menyajikan file lama pasca-deploy | Static hosting | TC-BLD-02 hard-refresh + smoke pasca-deploy (§7 langkah 9) |

## 11. Roadmap Otomatisasi (setelah rilis ini)

| Fase | Pekerjaan | Nilai |
|---|---|---|
| 1 — Integritas | Script cek aset + link (internal wajib, eksternal laporan) dijalankan lokal/CI; Lighthouse CI dengan ambang §5 | Menangkap kelas defect TC-DAT/TC-CRT-06 secara permanen, biaya terendah |
| 2 — Unit test data/logika | Vitest untuk `getVisibleProjects`, `splitFeaturedAndArchive`, grouping sertifikat, logika filter/search (ekstrak bila perlu) | Mengunci TC-PRJ-03/11 & TC-CRT-03 dari regresi senyap saat data berubah |
| 3 — E2E smoke | Playwright: muat halaman, toggle tema/bahasa + persistensi, buka 3 jenis modal + Esc/focus-trap, filter+search proyek & sertifikat, copy-email (mock clipboard), screenshot 360/1280 × 2 tema | Mengotomasi checklist §7.1; dijalankan tiap PR |
| 4 — A11y di CI | axe via Playwright pada 4 kombinasi tema×bahasa, fail pada critical/serious | Menjaga TC-A11Y-02 terus-menerus |

Jangan mulai dari fase 3: tanpa fase 1–2, e2e hanya akan mengunci perilaku UI yang mungkin sudah salah di level data.

## 12. Traceability Singkat

| Fitur / sumber kode | Risiko utama | Kasus |
|---|---|---|
| `contexts/ThemeContext.tsx` + script `index.html` | FOUC, state invalid, canvas tidak redraw | TC-THM-01…08 |
| `contexts/LangContext.tsx` + `translations/` | Teks nyasar satu bahasa, title/meta tak sinkron | TC-LNG-01…06 |
| `components/ui/Modal.tsx` + `ModalContext.tsx` | Fokus bocor, scroll-lock macet, konten basi | TC-MOD-01…09 |
| `data/projects.ts` | Visibilitas/filter/search/modal salah klaim | TC-PRJ-01…12 |
| `data/certifications.ts` | Faktualitas 21 sertifikat, link PDF/URL | TC-CRT-01…11 |
| `components/sections/Contact.tsx` | Clipboard gagal tapi dilaporkan sukses | TC-CNT-01…05 |
| `lib/useScrollEngine.ts` + `useMicroEffects.ts` | Anchor/header/back-to-top/efek hover | TC-NAV-02/03/06, TC-EFX-06 |
| `effects/TerrainCanvas.tsx`, `ViewfinderCursor.tsx` | Performa, reduced-motion, touch | TC-EFX-01…07 |
| `index.html`, `public/sitemap.xml`/`robots.txt` | SEO/OG/domain salah | TC-DAT-06/07, TC-SEO-01/02 |
