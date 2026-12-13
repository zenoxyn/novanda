# Laporan QA Pass 1 — Portfolio Novanda Ega Arenta

| Item | Detail |
|---|---|
| Tanggal | 13 Desember 2026 |
| Commit yang diuji | `9369e53 feat(seo): add robots.txt and sitemap.xml` |
| Acuan | `docs/QA_PLAN.md` v1.0 · strategi di `docs/QA_EXECUTION_PLAN.md` |
| Eksekutor | Supervisor (agen utama) + 4 subagent paralel: WS-A Data/Konten, WS-B Aksesibilitas, WS-C Fungsional, WS-D Build/Performa/Keamanan |
| Mode | **Static-assisted** (telusur kode + script + build nyata). Environment tidak punya verifikasi browser-level (`AGENTS.md:65-70`) → kasus runtime bertanda `NOT RUN-BROWSER` |
| Gate build | `npm run build` (`tsc -b && vite build`) **sukses**, Vite v8.4.2, 47 modul, 1,11 dtk, tanpa error/warning |

## 1. Keputusan Rilis

### 🔴 NO-GO untuk rilis berikutnya — sampai 3 defect Sev-2 di §5 diperbaiki dan smoke test browser dijalankan

Alasan: (1) ada **3 defect Sev-2 terkonfirmasi dari kode** — persistensi tema rusak, input search tanpa nama aksesibel, BackToTop tak terlihat tapi bisa difokus; (2) seluruh kasus P0 yang bersifat runtime (keyboard journey, screen reader, Lighthouse, screenshot) **belum dijalankan** karena tidak ada browser di environment ini, jadi belum ada yang bisa diklaim lulus runtime. Perbaikan Sev-2 ketiganya kecil (satu baris sampai beberapa baris) — daftar urutannya di §8. Situs produksi `novandaega.cv` saat ini **live dan menjawab 200** (probe WS-A), jadi keputusan ini untuk *rilis berikutnya*, bukan keadaan darurat outage.

## 2. Ringkasan Eksekutif

- **Sev-1: 0. Sev-2: 3. Sev-3: 10 kelompok. Sev-4: 9 kelompok.** (register lengkap §5)
- Fondasi kuat: build hijau, `typecheck` ketat lulus sebagai bagian build, 62/62 aset yang direferensikan data ada, 0 URL eksternal 4xx/5xx (28×200, sisanya anti-bot 202/999), hitungan data persis klaim (proyek 3+6, sertifikat 1+20 dengan grup 1/13/4/1/2), paritas terjemahan EN/ID identik 108 kunci, kontras inti **lulus WCAG AA di kedua tema** (dark cream/obsidian 16,87:1 — di-spot-check ulang supervisor, cocok persis).
- 13/13 link eksternal `_blank` berpasangan `rel="noopener noreferrer"`, 0 secret di `src/`/`index.html`/bundle, tidak ada file `.env`.
- Pass ini read-only terverifikasi: `git status` hanya menunjukkan 2 dokumen QA baru; satu-satunya efek tulis adalah artefak `dist/`.

## 3. Metode & Tingkat Bukti

| Label | Arti |
|---|---|
| **PASS-STATIC** | Terbukti dari kode/script output — **bukan** lulus runtime browser |
| **FAIL (statik)** | Kode secara pasti menghasilkan perilaku salah (mis. tidak ada `setItem` sama sekali) |
| **RISK** | Pola kode berisiko; butuh browser untuk membuktikan/menyalakan |
| **NOT RUN-BROWSER** | Tidak dijalankan sama sekali pada pass ini; terdaftar sebagai backlog §7 |

Fase 2 (supervisor) memverifikasi ulang: hitungan aset/URL (62 & 35 inklusif `profile.ts`, 0 missing), absennya lockfile (3 jenis dicek), satu-satunya `setItem` di `src/` (grep penuh), pembacaan langsung `BackToTop.tsx`, `focus.ts`, `TerrainCanvas.tsx:370-424`, `Contact.tsx:67-92`, potongan `Modal.tsx`/`Projects.tsx`/`Certifications.tsx`/`ThemeContext.tsx`, copy intent filter (`translations/index.ts:57-58,155-156`), dan recompute 3 rasio kontras. Temuan subagent yang tidak di-recompute ditandai apa adanya di kolom bukti §5.

## 4. Matriks Hasil per Area

| Area (TC) | Hasil statik | Catatan kunci |
|---|---|---|
| BLD Build/smoke | PASS-STATIC (build) / RISK (`npm ci`) | Build hijau; `npm ci` mustahil tanpa lockfile (QA-08). Console/network runtime NOT RUN |
| NAV Navigasi | PASS-STATIC s.d. RISK | Skip link, drawer, reveal, anchor benar secara kode; BackToTop FAIL (QA-03) |
| THM Tema | **FAIL (persistensi)** | Toggle & redraw bekerja di kode; tema **tidak tersimpan** antar-reload (QA-01) |
| LNG Bahasa | PASS-STATIC | Persistensi bahasa benar (`LangContext.tsx:36`); paritas kunci 108=108; search hanya bahasa aktif & konsisten (diterima sadar) |
| HRO Hero | PASS-STATIC | Tilt dijaga fine-pointer+non-reduced; fallback foto NE; pill internship tak tampil visual (`enabled=false`) |
| ABT/SKL About & Skills | PASS-STATIC s.d. RISK | Highlight & pin tunggal bekerja logis; klik-kedua-tak-membatalkan = ambiguitas spec (QA-17) |
| EXP Experience | PASS-STATIC s.d. RISK | Keyboard Enter/Space ada; timer school-jump bisa menimpa klik manual (QA-15) |
| PRJ Projects | PASS-STATIC s.d. FAIL-spesifikasi | Hitungan 3+6 persis; scope filter hanya archive → QA-05 |
| CRT Certifications | PASS-STATIC s.d. RISK | 21 = 1+20 persis, `encodeURI` terpasang untuk 21 PDF berspasi; fidelity PDF-vs-UI belum dibuka (NOT RUN); QA-05 |
| CNT Contact | FAIL parsial | Clipboard gagal tetap dilaporkan sukses (QA-04) |
| MOD Modal | PASS-STATIC inti s.d. RISK | Trap/Esc/restore/scroll-lock benar secara kode; tepi trap (QA-12), `onError` gambar hanya portrait (QA-06), label dialog portrait (QA-13) |
| EFX Efek | PASS-STATIC s.d. RISK | Guard reduced-motion dominan benar; canvas blank pasca-resize saat reduced (QA-07) |
| A11Y | **2 FAIL Sev-2** + PASS-STATIC lain | Kontras inti AA lulus; search tanpa nama (QA-02), BackToTop (QA-03); keyboard/SR/axe/zoom NOT RUN |
| RSP Responsif | NOT RUN-BROWSER | Hanya pola kelas terinspeksi; screenshot & overflow nyata belum |
| DAT Data/konten | PASS-STATIC | 0 aset hilang; angka berisiko EN=ID; WITHHELD utuh; OG tidak lengkap (QA-09) |
| PRF Performa | RISK / NOT RUN | Bundle & pola lazy terukur (§6); Lighthouse tidak dijalankan — tanpa skor karangan |
| SEC Keamanan | PASS-STATIC s.d. RISK | `rel` 13/13, 0 secret; `npm audit` mustahil tanpa lockfile (QA-08) |
| CMP Kompatibilitas | NOT RUN-BROWSER | Tidak ada browser nyata di environment |

## 5. Register Defect (konsolidasi supervisor)

★ = diverifikasi ulang langsung oleh supervisor. Severity final adalah keputusan supervisor bila usulan subagent berbeda.

### Sev-2 Major — blokir rilis

| ID | Defect | TC | Bukti |
|---|---|---|---|
| QA-01 ★ | **Tema tidak pernah persisten.** `portfolio-theme` hanya dibaca (`ThemeContext.tsx:24`, `index.html:41`); `toggleTheme` (`ThemeContext.tsx:61-63`) & effect-nya (`:57-59`) tidak memanggil `setItem`. Satu-satunya `setItem` di `src/` adalah bahasa (`LangContext.tsx:36`). Reload selalu kembali ke dark. | TC-THM-02 **FAIL** | Grep penuh `setItem\|getItem` di `src/` (supervisor); temuan WS-D F-01 |
| QA-02 ★ | **Input search Projects & Certifications tanpa nama aksesibel** — hanya `placeholder`, tanpa `<label>`/`aria-label` (`Projects.tsx:467-471`, `Certifications.tsx:452-456`). Pelanggaran WCAG 4.1.2/3.3.2; axe "label" diperkirakan serius. | TC-A11Y-02/03 diprediksi FAIL | Pembacaan langsung kedua input (supervisor); WS-B F-1 |
| QA-03 ★ | **BackToTop tak terlihat tetap bisa difokus.** Sembunyi hanya `opacity-0 pointer-events-none` (`BackToTop.tsx:26-30`) tanpa `inert`/`tabIndex={-1}`/`visibility` → Tab mendarat di tombol tak terlihat dan outline fokus ikut tak terlihat. WS-C mengusul Sev-3, WS-B Sev-2; supervisor memutuskan **Sev-2** (mematahkan TC-A11Y-01 "fokus selalu terlihat" di awal journey keyboard). | TC-A11Y-01, TC-NAV-06 **FAIL** | Pembacaan langsung `BackToTop.tsx` (supervisor); WS-B F-2 = WS-C C-04 |

### Sev-3 Minor

| ID | Defect | TC | Bukti |
|---|---|---|---|
| QA-04 ★ | **Clipboard gagal tetap dilaporkan sukses.** Catch memanggil `show(copiedFeedback)` (`Contact.tsx:89-91`); fallback `execCommand('copy')` mengabaikan nilai balik `false` (`Contact.tsx:82`) lalu masuk jalur sukses. Varian catch juga setengah jadi: toast sukses tanpa ikon centang berubah. | TC-CNT-02/03 FAIL | Pembacaan langsung (supervisor); WS-C C-02 = WS-B F-9 |
| QA-05 ★ | **Filter/search hanya menyaring archive; `noFilterMatch` tampil di bawah featured yang tetap terlihat.** Featured dirender tanpa syarat (`Projects.tsx:393-400`, `Certifications.tsx:375`); yang disaring hanya archive (`Projects.tsx:358`, `Certifications.tsx:309-314`). Search "NutriTumbuh"/"Laravel" menimbulkan pesan tidak-ada-hasil padahal kartu featured-nya terlihat di atasnya. **Adjudikasi supervisor:** intent disengaja — copy membingkai filter khusus archive (`translations/index.ts:57-58,155-156`) dan kontrolnya hidup di dalam panel archive — maka **Sev-3** (bukan Sev-2 WS-C), dengan dua jalan: (a) ikut menyaring featured, atau (b) perjelas copy + amendemen TC-PRJ-03/04/05 & TC-CRT-04 menjadi scope-archive. Placeholder "Search projects or technologies..." (`translations/index.ts:62`) ikut menyesatkan pada opsi (b). | TC-PRJ-03/04/05, TC-CRT-04 (literal) | Pembacaan langsung (supervisor); WS-C C-01 |
| QA-06 | Fallback gambar gagal hanya untuk portrait. `onError`/`imgError` hanya di portrait (`Modal.tsx:158-181`); gambar sertifikat modal (`:204-208`), thumbnail proyek modal (`:309-313`), thumbnail kartu (`Projects.tsx:66-71`, `Certifications.tsx:115-120`) tanpa handler → ikon rusak/alt mentah bila aset gagal (tetap bisa ditutup; dampak kecil). | TC-MOD-07 parsial FAIL | WS-C C-03 |
| QA-07 ★ | Canvas Terrain kosong setelah resize pada reduced-motion. `onResize` hanya memanggil `resizeCanvas()` (`TerrainCanvas.tsx:388`) yang mengosongkan backing store; loop berhenti saat reduced (`:377-379`), redraw statis hanya via `__redrawBgTerrain` (`:382-386`, dipanggil saat ganti tema). Rotate/resize → latar kosong sampai tema diganti. WS-B: Sev-4; supervisor: **Sev-3** (keadaan rusak persisten, khusus kohort reduced-motion). | TC-EFX-03 | Pembacaan langsung `:370-424` (supervisor); WS-C C-05 |
| QA-08 ★ | **Tidak ada lockfile sama sekali** (package/yarn/pnpm — supervisor `Test-Path` ketiganya False). `npm ci` dari clone bersih & `npm audit` mustahil; range caret membuat build tidak reprodusibel persis; status TC-BLD-01/TC-SEC-04 karenanya RISK/NOT-RUN, bukan PASS. | TC-BLD-01, TC-SEC-04 | WS-D F-02 + verifikasi supervisor |
| QA-09 | Metadata sosial tidak lengkap: tidak ada `og:url`, `og:image`, `twitter:card`, canonical (`index.html:13-19` hanya type/title/description) → kartu share polos. Domain sitemap `novandaega.cv` terbukti **live 200 di Vercel** (probe WS-A), jadi lebih tepat disebut inkonsistensi kelengkapan, bukan domain salah. | TC-SEO-01 | WS-A F-02 = WS-D F-03/F-04 |
| QA-10 | Risiko performa muat awal: satu chunk JS 429,03 kB (gzip 122,32 kB) tanpa code-splitting (`vite.config.ts:7-9`); foto hero 527,99 KiB tanpa `fetchpriority=high`/preload/`loading="eager"` eksplisit (`Hero.tsx:274-280`). CLS termitigasi wadah aspect-ratio; dampak nyata butuh Lighthouse (NOT RUN). | TC-PRF-01/03/05 risk | WS-D F-05 |
| QA-11 | A11y status visual-saja: tombol filter Proyek/Sertifikat tanpa `aria-pressed` (status aktif hanya warna — bandingkan pin skill yang benar, `Skills.tsx:212`). | TC-A11Y-03 risk | WS-B F-6 |
| QA-12 | Tepi focus-trap modal: handler hanya mencegat Tab saat fokus persis di elemen pertama/terakhir (`Modal.tsx:50-56`); bila fokus di `<body>` (klik area panel non-focusable), Tab berikutnya mengikuti urutan dokumen di belakang modal. Inti trap benar; loop nyata NOT RUN. | TC-MOD-04 risk | WS-B F-4 |
| QA-13 | Dialog portrait dilabeli eyebrow, bukan nama orang, dan tanpa heading (`Modal.tsx:84,108-123`); nama hanya di `alt`. | TC-MOD-09 | WS-B F-8 |
| QA-14 | Klaster fokus keyboard: `<main>` skip-link tanpa `tabIndex={-1}` (`App.tsx:54`), drawer tidak mengembalikan fokus setelah Escape/klik item (`Header.tsx:58-64,278,289`), kartu pendidikan focusable tanpa semantik tombol/`aria-pressed` (`Experience.tsx:187-197` per WS-B). Butuh runtime untuk memastikan mana yang benar-benar patah. | TC-A11Y-01/03, TC-NAV-01/04 risk | WS-B F-3/F-5/F-7, WS-C C-12 |
| QA-15 | Duplikat marquee: tombol duplikat `tabIndex={-1}` + `aria-hidden` pada elemen itu sendiri tanpa `inert` di wrapper (`Skills.tsx:23-32`) — pola yang ditandai axe sebagai `aria-hidden-focus`. | TC-SKL-01 risk | WS-B F-10 |

### Sev-4 Kosmetik / observasi

| ID | Temuan |
|---|---|
| QA-16 | Indikator nav aktif salah di Skills/Contact: `navItems` hanya 4 item (`Header.tsx:24-31`) dan mesin scroll menahan item terakhir (Certifications) di dasar halaman (`useScrollEngine.ts:38-59`, WS-C C-07). |
| QA-17 | Klik interest About kedua tidak membatalkan highlight (selalu menambah + reset timer 2600ms, `focus.ts:17-22`). Supervisor menilai ini **ambiguitas spesifikasi QA Plan saya**, bukan bug produk: perilaku highlight-sesaat auto-expire konsisten; amendemen TC-ABT-02 disarankan. |
| QA-18 | Timer school-jump 2200ms bisa menghapus highlight dari klik manual yang terjadi di jendela sama (`Experience.tsx:64-67` tidak dibersihkan klik manual; mulai sebelum smooth-scroll selesai) — risiko timing, perlu browser (WS-C C-09). |
| QA-19 | Guard reduced-motion/pointer dinilai sekali saat mount (Hero tilt `Hero.tsx:51`, ViewfinderCursor `:39`) — toggle OS di tengah sesi tanpa reload tidak berpengaruh; komponen lain sudah dinamis. Inkonsistensi lokal (WS-C C-08). |
| QA-20 | Modal: tombol × tidak sticky pada konten panjang/mobile (`Modal.tsx:100-148`, WS-C C-10); state drawer tidak direset saat resize melewati breakpoint → drawer "bangkit lagi" di mobile (WS-C C-11); pill internship tak tampil visual tapi tetap di DOM saat `disabled` (`Hero.tsx:119-131`). |
| QA-21 | A11y ringan: target <44px (gagal hanya AAA; minimum AA 24px terpenuhi — toggle bahasa 34px berdampingan `Header.tsx:149-161` yang paling ketat), `creamMuted` light di atas `elevated` solid **4,4971:1** (marjinal, pemakaian langsung tidak ditemukan — terverifikasi supervisor), border `hairline` 1,22–1,95:1 untuk batas non-teks, kata About belum-menyala 1,52–3,02:1 kondisional-scroll (WS-B F-11 — batas Sev-3/4, supervisor menaruh di sini karena sementara & SR tidak terpengaruh), residual hover-transition saat reduced-motion, toggle archive Projects tanpa `aria-controls`, `aria-label` EN hard-coded marquee (`Skills.tsx:149`), alt multi-halaman sertifikat identik, heading kartu Projects setara grup. |
| QA-22 | Konten/dokumen minor: 4 `credentialUrl` IBM redirect ke login generik `sb-auth.skillsbuild.org` (endpoint hidup 200-final; keterjangkauan pasca-login perlu cek manual buka — WS-A F-01); search sertifikat tidak menyertakan `expirationDate` (`Certifications.tsx:294-307`); label toast marquee Skills tetap EN di mode ID (`Skills.tsx:116-120`); foto profil aktual **3:4** (1195×1593) bukan 4:5 seperti tertulis di QA_PLAN/AGENTS.md (WS-A F-04, supervisor terverifikasi via PIL); format tanggal ID `08 Juli` vs `8 Juli` inkonsisten (F-05); definisi hitung baseline "61 aset/32 URL" hanya benar tanpa `profile.ts` — inklusifnya 62/35 (F-03, supervisor terverifikasi). |

## 6. Metrik Build (baseline TC-BLD-07)

Sumber: eksekusi WS-D (§3) — build nyata, bukan estimasi.

| Artefak | Ukuran | Gzip |
|---|---|---|
| `dist/assets/index-*.js` | 429,03 kB | 122,32 kB |
| `dist/assets/index-*.css` | 71,63 kB | 12,74 kB |
| `dist/index.html` | 2,52 kB | 1,14 kB |
| **Total `dist/`** | **15.274.470 B = 14,567 MiB, 67 file** | = 64 file `public/` tersalin persis + 3 artefak build |

Komposisi: `certificates/` 88,3% (12,87 MiB — PDF ~8,2 MiB + preview WebP ~4,2 MiB + 1 PNG 1,13 MiB), thumbnail proyek 722 KiB, `profile.jpg` 528 KiB. Aset berat dimuat on-demand/lazy sehingga tidak membebani muat awal, tetapi ukuran repo/host yang diserve penuh tetap 14,6 MiB. File terbesar: PNG AWS AI Academy Dicoding 1.151 KiB. Font: preconnect + `display=swap`, 3 family/7 style; JS `type=module` deferred; tidak ada preload/prefetch di `src/`.

## 7. Backlog NOT RUN-BROWSER (wajib sebelum klaim rilis penuh)

1. **Keyboard journey nyata** (TC-A11Y-01): urutan & visibilitas fokus, skip-link perpindahan fokus (QA-14), loop Tab modal termasuk tepi QA-12, Tab ke BackToTop (QA-03), fokus pasca-Escape drawer/modal.
2. **Screen reader** (NVDA+Chrome, VoiceOver+Safari): landmark/heading navigation, announce drawer/toggle/toast/copy (QA-04), dialog portrait (QA-13), duplikat marquee (QA-15).
3. **axe DevTools** 4 kombinasi tema×bahasa — konfirmasi QA-02/QA-15 + kontras versi browser.
4. **Lighthouse** mobile & desktop (TC-PRF-01/02) — belum ada skor apa pun; ambang §5 QA Plan belum bisa dinilai.
5. **Visual/responsif**: screenshot 5 viewport × 2 tema, overflow 360px, modal `dvh` Safari iOS, zoom 200%/400% reflow (TC-RSP, TC-A11Y-04), pengukuran piksel touch target nyata.
6. **Runtime efek**: FPS/memori canvas 5 menit, resume pindah tab, throttling CPU, toggle reduced-motion di tengah sesi (QA-07/19), drag scroll cepat & reveal (TC-NAV-08 runtime, TC-EFX).
7. **Runtime fungsional**: toggle/filter/search cepat beruntun, clipboard izin nyata Chrome/Safari (QA-04), mailto membuka aplikasi mail, buka 21 PDF & preview multi-halaman visual, modal konten panjang di 360px (QA-20).
8. **Fidelity konten penuh**: buka/OCR sampel PDF asli vs UI (TC-CRT-10) — pass ini hanya mencocokkan string data dengan `PORTFOLIO_CONTENT.md`.
9. **Cek manusia link**: LinkedIn (probe 999 anti-bot), 6 URL Dicoding (202 challenge), landing pasca-login 4 kredensial IBM (QA-22), rendering OG share-preview (QA-09).
10. **Branch dormant**: TC-PRJ-12 (empty-state kurasi) & TC-CRT-11 (section sembunyi) & injeksi status proyek — perlu branch dev dengan data dimanipulasi, lalu dibuang.
11. **Kompatibilitas**: Safari iOS nyata (`dvh`, clipboard private mode, zoom input search), Firefox, Android low-end (TC-CMP).

## 8. Rekomendasi Perbaikan (urut prioritas)

| # | Perbaikan | Menutup | Estimasi |
|---|---|---|---|
| 1 | Tulis `portfolio-theme` di `toggleTheme`/effect `ThemeContext` (try/catch seperti `LangContext`) | QA-01 | S — ±3 baris |
| 2 | Beri `aria-label` (EN/ID dari translations) pada dua input search | QA-02 | S |
| 3 | Sembunyikan BackToTop dengan `inert` (atau `tabIndex={-1}` + `aria-hidden`) saat tak terlihat; kembalikan fokus wajar setelah klik | QA-03 | S |
| 4 | Feedback clipboard jujur: pesan gagal khusus di catch & hormati nilai balik `execCommand` | QA-04 | S |
| 5 | Putuskan scope filter (saring featured ATAU perjelas copy + amendemen TC) | QA-05 | S–M (tergantung keputusan) |
| 6 | `onError` fallback untuk semua gambar kartu/modal, bukan hanya portrait | QA-06 | S |
| 7 | Redraw canvas statis setelah resize pada reduced-motion | QA-07 | S |
| 8 | Commit `package-lock.json` (jalankan `npm install` sekali) agar `npm ci`+`npm audit` bisa ditegakkan | QA-08 | S |
| 9 | Lengkapkan OG (`og:url`, `og:image`, twitter:card, canonical) | QA-09 | S |
| 10 | Klaster a11y header/modal: `tabIndex={-1}` di `<main>`, `aria-pressed` tombol filter, label dialog portrait = nama, fokus drawer pulih, trap menangani fokus di `<body>` | QA-11…15 | M |
| 11 | Hanya bila Lighthouse nanti meminta: code-splitting dan/atau `fetchpriority` foto hero | QA-10 | M |

Setelah #1–#3 (dan idealnya #4–#9): jalankan smoke test browser §7.1 QA Plan + backlog §7 di atas, lalu terbitkan QA_REPORT v2 sebagai bukti GO.

## 9. Lampiran — Jejak Workstream

| WS | Cakupan | Bukti utama yang masuk laporan |
|---|---|---|
| WS-A (`ses_d91b69a7bffe0y0A7Y5eM06jQg`) | TC-DAT, TC-PRJ-11, TC-CRT-03/09/10 | 62 aset 0 missing (direplikasi supervisor sebagai 62 inklusif profil), URL 35 unik 0×4xx/5xx, paritas 108 kunci, hitungan grup 1/13/4/1/2, probe live `novandaega.cv` 200 |
| WS-B (`ses_d91b69a7affei6lOl9QnuUHh7E`) | TC-A11Y, TC-THM-08, TC-MOD-04/09 | Tabel kontras 2 tema (3 pasang kunci di-recompute supervisor — cocok), landmark/heading, guard reduced-motion, inventaris touch target |
| WS-C (`ses_d91b69a79ffeULVMtsVjMUpmvD`) | TC-NAV/HRO/ABT/EXP/PRJ/CRT/SKL/CNT/MOD/EFX | Simulasi script hitungan & filter, bug C-01…C-12 (diadjudikasi supervisor di QA-03/04/05/06/07/16…20) |
| WS-D (`ses_d91b69a79ffdbCF04DFghzQ13E`) | TC-BLD/PRF/SEO/SEC | Build nyata sukses, angka dist §6, `rel` 13/13, 0 secret, absen lockfile, asimetri `setItem` (QA-01) |

Script bantu subagent & supervisor tersimpan di `C:\Users\NOVAN\AppData\Local\Temp\opencode\` (`ws_a_check.py`, `contrast_a11y.py`, `contrast_precise.py`, `ws_c_sim.py`, `wsd_dist.py`, `wsd_sec.py`, `sup_check_ws_a.py`, `sup_contrast_spot.py`) — dapat dihapus kapan saja, tidak ada yang masuk repo.
