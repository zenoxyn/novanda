# Laporan Fix Pass — Tindak Lanjut `docs/QA_REPORT.md`

| Item | Detail |
|---|---|
| Tanggal | 13 Desember 2026 |
| Dasar | `docs/QA_REPORT.md` §8 rekomendasi #1–#10 · rencana `docs/FIX_EXECUTION_PLAN.md` |
| Eksekutor | Supervisor (agen utama) + 5 subagent paralel FIX-A…FIX-E dengan kepemilikan file disjoint |
| Status perubahan | **Di working tree, belum di-commit** — 14 file termodifikasi + `package-lock.json` baru + 4 dokumen QA/FIX. `package.json` tidak berubah |
| Mode bukti | Diff ter-review supervisor per hunk + `typecheck` + `build` + grep titik. **Runtime browser tetap NOT RUN** (lihat §5) |

## 1. Hasil Gate Supervisor (Fase 2)

| Gate | Hasil |
|---|---|
| Review `git diff` | 14 file berubah (`172 insertions, 60 deletions`) — persis union kepemilikan di plan, tidak ada file di luar daftar, tidak ada perubahan visual pada jalur sehat |
| `npm run typecheck` | ✅ Hijau (`tsc -b --noEmit`, exit 0) — dijalankan supervisor setelah semua WS selesai; kunci FIX-B bertemu referensi FIX-C/D |
| `npm run build` | ✅ Hijau (Vite 8.4.2, 47 modul, 0,8 dtk). JS 431,53 kB/gzip 122,88 kB (baseline QA_REPORT §6: 429,03/122,32 — naik ±2,5 kB dari perbaikan), CSS 71,67 kB, `index.html` 3,15 kB (naik dari 2,52 kB karena meta baru) |
| `package-lock.json` | ✅ Dibuat supervisor via `npm install --package-lock-only --ignore-scripts` → `npm ci` kini dapat dijalankan (belum dieksekusi di mesin ini) |
| `npm audit` | ✅ **0 vulnerabilities** (48 paket) — sebelumnya mustahil (`ENOLOCK`) |
| Verifikasi titik | ✅ `setItem` tema (`ThemeContext.tsx:60`), `inert` BackToTop (`BackToTop.tsx:25`), `aria-label` search (`Projects.tsx:473`, `Certifications.tsx:482`), `aria-pressed` filter (`Projects.tsx:456`, `Certifications.tsx:461`), `copyFailedFeedback` (`Contact.tsx:101`), meta OG di `dist/index.html:20-25` |

## 2. Keputusan yang Diambil Supervisor di Plan

1. **QA-05: filter tetap khusus-archive, copy diperjelas.** Intent terbaca dari copy existing (`translations/index.ts:57-58,155-156`) dan posisi kontrol di dalam panel archive. Placeholder kini eksplisit: EN `Search archive projects or technologies...` / ID `Cari proyek arsip atau teknologi...` (dan padanannya untuk sertifikasi). Makna TC-PRJ-03/04/05 & TC-CRT-04 dengan ini diamendemen menjadi scope-archive — bila nanti produk ingin featured ikut tersaring, itu keputusan terpisah dengan diff kecil.
2. **QA-10: parsial.** Hanya `fetchPriority="high"` + `loading="eager"` hero. Code-splitting ditunda sampai ada pengukuran Lighthouse browser.
3. **Lockfile sekuensial oleh supervisor** untuk menghindari race antar-subagent.

## 3. Defect → Perbaikan (bukti pasca-fix)

### Sev-2 — SEMUA TERPERBAIKI (statik)

| ID | Perbaikan | Bukti | WS |
|---|---|---|---|
| QA-01 | Tema kini ditulis ke `localStorage` setiap berubah (pola try/catch sama dengan `LangContext`) | `ThemeContext.tsx:59-61` | FIX-A |
| QA-02 | Kedua input search ber-`aria-label` bilingual dari kunci baru | `Projects.tsx:473`, `Certifications.tsx:482`; kunci `translations/index.ts:62,159,254,352` + tipe `types/index.ts:216,276` | FIX-B + FIX-C |
| QA-03 | BackToTop memakai `inert` saat tak terlihat (nonaktif total: fokus/AT/interaksi) — dipilih atas `tabIndex+aria-hidden` karena didukung tipe React 19.3 proyek & menutup risiko `aria-hidden-focus` | `BackToTop.tsx:25` | FIX-A |

### Sev-3 — terperbaiki

| ID | Perbaikan | Bukti | WS |
|---|---|---|---|
| QA-04 | Clipboard jujur: `writeText` reject → fallback `execCommand` sekali; sukses hanya bila benar-benar tersalin; gagal → toast `copyFailedFeedback`, tanpa `setCopied`. Jalur sukses perilaku persis semula (timer 2400ms) | `Contact.tsx:71-103` | FIX-D |
| QA-05 | Scope archive dipertahankan secara sadar; 4 placeholder diperjelas EN/ID (§2.1) | `translations/index.ts:63,160,255,353` | FIX-B |
| QA-06 | Fallback `onError` kini di semua gambar kartu (proyek + sertifikat reguler/featured) dan modal (proyek + semua halaman sertifikat), reuse state `imgError`; tampilan sehat identik | `Projects.tsx:57,66-71`, `Certifications.tsx:108,116-124,204,209-217`, `Modal.tsx:203-228,324-341` | FIX-C + FIX-D |
| QA-07 | Resize saat reduced-motion kini me-redraw frame statis setelah `resizeCanvas()` | `TerrainCanvas.tsx:388-393` | FIX-D |
| QA-08 | `package-lock.json` dibuat; `npm audit` = **0 vulnerabilities** | §1 | Supervisor |
| QA-09 | `og:url`, `og:image` (absolut `novandaega.cv/images/profile.jpg`), canonical, Twitter Card `summary_large_image` + title/description | `index.html:20-30`; terverifikasi di `dist/index.html:20-25` | FIX-E |
| QA-11 | Tombol filter kategori ber-`aria-pressed` di kedua section | `Projects.tsx:456`, `Certifications.tsx:461` | FIX-C |
| QA-12 | Focus-trap menangani fokus di luar modal (`<body>`): Tab → elemen pertama, Shift+Tab → terakhir; wrap normal utuh | `Modal.tsx:50-60` | FIX-D |
| QA-13 | Nama dialog portrait = `PROFILE.name` via `aria-label` kondisional; proyek/sertifikat tetap `aria-labelledby="modal-title"` | `Modal.tsx:88-89` | FIX-D |
| QA-14 | Klaster fokus: `<main tabIndex={-1}>`; drawer mengembalikan fokus ke tombol menu setelah Escape & klik item nav/CTA; kartu pendidikan dapat `role="button"` + `aria-pressed` (handler keyboard existing dipertahankan) | `App.tsx:54`, `Header.tsx:23,59-68,90-93,246,299,318`, `Experience.tsx:187-189` | FIX-A |

### Parsial / ditunda (disengaja, bukan terlupakan)

| ID | Status |
|---|---|
| QA-10 | **Parsial.** `fetchPriority="high"` + `loading="eager"` pada foto hero (`Hero.tsx:278-279`) selesai. Code-splitting chunk JS ditunda sampai Lighthouse browser memberi bukti — tanpa pengukuran, perubahan itu spekulatif. |
| QA-15 | **Belum dikerjakan.** Duplikat marquee `aria-hidden`-focus (`Skills.tsx:23-32`) tetap risiko Sev-3 terbuka; butuh perbaikan wrapper `inert` + verifikasi screen reader/axe runtime. Tidak masuk scope fix pass ini. |
| QA-16…QA-22 | **Terbuka (Sev-4).** Indikator nav Skills/Contact, race timer school-jump, guard mount-once, tombol close modal tak-sticky, drawer resurrect saat resize, isu dokumen kecil, dsb. — semua tetap di register QA_REPORT, tidak berubah oleh pass ini. QA-17 selesai sebagai keputusan spesifikasi (perilaku highlight auto-expire diterima; TC-ABT-02 perlu diamendemen kapan dokumen disentuh lagi). |

Catatan implementasi supervisor: fallback gambar sertifikat di modal memakai satu boolean `imgError` global — bila satu halaman gagal, seluruh stack diganti satu panel fallback (nama+issuer). Ini keputusan FIX-D yang masuk akal untuk konsistensi; bila kelak ingin fallback per-halaman, itu penyempurnaan terpisah.

## 4. Status Rilis Terbaru

- **Bloker kode Sev-2: habis.** Secara statik tidak ada lagi alasan NO-GO dari sisi kode.
- **Keputusan: GO BERSYARAT** — syaratnya satu: jalankan browser smoke/backlog §5 sebelum rilis publik berikutnya. Tanpa itu, klaim yang sah adalah "lolos static-assisted QA pass 2", bukan "lolos QA penuh".
- Perubahan **belum di-commit**: working tree berisi 14 file termodifikasi + `package-lock.json` + dokumen (`QA_PLAN.md`, `QA_EXECUTION_PLAN.md`, `QA_REPORT.md`, `FIX_EXECUTION_PLAN.md`, `FIX_REPORT.md`). Review diff lalu commit adalah langkah user berikutnya.

## 5. Sisa Backlog Runtime (tidak berubah dari QA_REPORT §7, tetap wajib)

Keyboard journey nyata (termasuk konfirmasi `inert`, trap tepi QA-12 pasca-fix, drawer focus-restore), screen reader (nama dialog portrait QA-13, marquee QA-15, announce clipboard), axe 4 kombinasi, Lighthouse (syarat QA-10 lanjutan), screenshot responsif & Safari iOS (`dvh`, clipboard, `inert` di Safari lama), zoom/reflow, fidelity PDF 21 sertifikat, cek manusia LinkedIn/Dicoding/login IBM, dan branch dormant TC-PRJ-12/TC-CRT-11.

## 6. Jejak Workstream

| WS | Session | File | Menutup |
|---|---|---|---|
| FIX-A | `ses_d91ad4b14ffehBGNxYqFFODOLY` | ThemeContext, BackToTop, App, Header, Experience | QA-01, QA-03, QA-14 |
| FIX-B | `ses_d91ad4b0effeuvMRVTNIVy0tNC` | translations, types | QA-02/QA-04 kunci, QA-05 teks |
| FIX-C | `ses_d91ad4b06ffe1dH82K6aLGZmoA` | Projects, Certifications | QA-02 wire, QA-11, QA-06 kartu |
| FIX-D | `ses_d91ad4ad1ffe7mnz9sLrGbJQtG` | Modal, Contact, TerrainCanvas | QA-04, QA-06 modal, QA-07, QA-12, QA-13 |
| FIX-E | `ses_d91ad4acaffeOfspmlccav3eXY` | index.html, Hero | QA-09, QA-10 parsial |
| Supervisor | sesi ini | package-lock.json, verifikasi, laporan | QA-08, Fase 2 (§1) |
