# Rencana Eksekusi Perbaikan (Fix Pass) — Menindaklanjuti `docs/QA_REPORT.md`

| Item | Detail |
|---|---|
| Tanggal | 13 Desember 2026 |
| Dasar | `docs/QA_REPORT.md` §8 (rekomendasi #1–#10) + register defect QA-01…QA-22 |
| Supervisor | Agen utama (sesi ini) — pemilik plan, penugasan, review diff, gate verifikasi, laporan akhir |
| Eksekutor | 5 subagent paralel dengan kepemilikan file **disjoint** (tidak ada file yang diedit dua agen) |
| Hasil akhir | Kode terperbaiki + `package-lock.json` + `docs/FIX_REPORT.md` + laporan chat ke user |
| Di luar scope | Backlog `NOT RUN-BROWSER` QA_REPORT §7 (butuh browser nyata); code-splitting/#11 penuh menunggu Lighthouse |

## 1. Keputusan Supervisor (dibuat di plan ini, sebelum subagent jalan)

1. **QA-05 (scope filter): tetap archive-only, copy diperjelas.** Keputusan produk: kartu featured adalah kurasi permanen; kontrol filter/search memang hidup di panel archive (`Projects.tsx:444-483`, `Certifications.tsx:425-469`) dan copy intent-nya ada di `translations/index.ts:57-58,155-156`. Yang diperbaiki adalah *sinyal menyesatkan*: placeholder search diubah menjadi eksplisit-archive di EN & ID. TC literal di QA_PLAN diamendemen maknanya via keputusan ini (tercatat di FIX_REPORT), bukan diubah diam-diam.
2. **QA-10 (performa #11): parsial yang aman.** Tanpa Lighthouse, hanya `fetchPriority="high"` + `loading="eager"` eksplisit pada foto hero (FIX-E). Code-splitting ditunda sampai ada pengukuran browser — tercatat sebagai deferred, bukan dilupakan.
3. **Lockfile oleh supervisor secara sekuensial** di fase verifikasi (`npm install --package-lock-only`), bukan oleh subagent — menghindari race `node_modules` saat 5 agen paralel.

## 2. Matriks Workstream & Kepemilikan File

| WS | Agen | File yang BOLEH diedit (ekslusif) | Menutup defect |
|---|---|---|---|
| **FIX-A** State & Layout | subagent #1 | `src/contexts/ThemeContext.tsx`, `src/components/layout/BackToTop.tsx`, `src/App.tsx`, `src/components/layout/Header.tsx`, `src/components/sections/Experience.tsx` | QA-01, QA-03, QA-14 (bagian main-tabIndex, drawer focus-restore, kartu edu) |
| **FIX-B** Strings & Types | subagent #2 | `src/translations/index.ts`, `src/types/index.ts` | Kunci baru untuk QA-02/QA-04; teks placeholder QA-05. **Agen lain DILARANG menyentuh 2 file ini** |
| **FIX-C** Projects & Certifications | subagent #3 | `src/components/sections/Projects.tsx`, `src/components/sections/Certifications.tsx` | QA-02 (wire aria-label), QA-11 (`aria-pressed` filter), QA-06 bagian kartu (img `onError` fallback) |
| **FIX-D** Modal, Contact, Terrain | subagent #4 | `src/components/ui/Modal.tsx`, `src/components/sections/Contact.tsx`, `src/components/effects/TerrainCanvas.tsx` | QA-06 bagian modal, QA-04 (logika clipboard), QA-07, QA-12 (trap tepi), QA-13 (label dialog portrait) |
| **FIX-E** SEO & Hero Perf | subagent #5 | `index.html`, `src/components/sections/Hero.tsx` | QA-09 (OG/canonical/Twitter), QA-10 parsial (fetchPriority hero) |

### Kontrak nama kunci terjemahan (disepakati di plan — FIX-C/D mengacu persis ini)

| Kunci baru | EN | ID | Dipakai oleh |
|---|---|---|---|
| `projects.searchLabel` | `Search archive projects` | `Cari proyek di arsip` | FIX-C aria-label input |
| `certifications.searchLabel` | `Search additional certifications` | `Cari sertifikasi tambahan` | FIX-C aria-label input |
| `contact.copyFailedFeedback` | `Copy failed — please copy the email manually.` | `Gagal menyalin — silakan salin email secara manual.` | FIX-D toast gagal |

Placeholder yang diubah teksnya oleh FIX-B (kunci tidak berubah):
- EN `projects.searchPlaceholder`: `Search archive projects or technologies...` · ID: `Cari proyek arsip atau teknologi...`
- EN `certifications.searchPlaceholder`: `Search additional certifications or issuers...` · ID: `Cari sertifikasi tambahan atau penerbit...`

## 3. Spesifikasi Perbaikan per Workstream

### FIX-A — State & Layout
- **QA-01** `ThemeContext.tsx`: persistensi tema. Di `toggleTheme` dan/atau effect, tulis `localStorage.setItem(THEME_STORAGE_KEY, theme)` dalam try/catch (pola sama `LangContext.tsx:35-37`). Terima juga perbaikan bila dilakukan hanya di effect.
- **QA-03** `BackToTop.tsx`: saat `!visible`, tombol wajib tidak bisa difokus & tidak terbaca AT: pakai atribut `inert` bila kompatibel dengan tipe React 19 yang dipakai, atau `tabIndex={-1}` + `aria-hidden={true}`. Pilih salah satu, justifikasi singkat di laporan. Fokus setelah klik tetap masuk akal (opsional: pindah fokus ke `<main>`/atas — hanya bila simpel & aman).
- **QA-14a** `App.tsx`: `<main id="main-content" tabIndex={-1}>` agar skip-link memindahkan fokus secara konsisten.
- **QA-14b** `Header.tsx`: drawer — kembalikan fokus ke tombol menu setelah Escape (dan setelah klik item bila aman); hormati pola yang ada (`aria-expanded/controls` sudah benar). Jangan ubah visual drawer.
- **QA-14c** `Experience.tsx` kartu pendidikan (~`187-197`): inspeksi dulu; beri semantik interaktif yang benar (`role="button"` + `tabIndex={0}` + handler Enter/Space + `aria-pressed` bila memang toggle, meniru baris pengalaman) **atau** jadikan `<button>` sungguhan. Visual harus identik.

### FIX-B — Strings & Types
- Tambahkan 3 kunci di tabel §2 ke **kedua objek EN & ID** di `src/translations/index.ts` **dan** ke interface `Translations` di `src/types/index.ts` (section yang sesuai). `tsc` ketat adalah hakimnya — struktur wajib simetris.
- Ubah teks 4 placeholder sesuai §2. Jangan ubah string lain.

### FIX-C — Projects & Certifications
- **QA-02**: kedua `<input type="search">` (`Projects.tsx:467-471`, `Certifications.tsx:452-456`) dapat `aria-label={t.…searchLabel}` (kunci FIX-B). Placeholder tetap dari translations.
- **QA-11**: tombol filter kategori dapat `aria-pressed={selectedCategory === cat}`.
- **QA-06 (kartu)**: thumbnail kartu proyek & sertifikat (termasuk featured) diberi fallback bila gambar gagal: pola state `imgError` per komponen → render blok fallback bermuatan teks (judul/kategori) seperti cabang tanpa-thumbnail yang sudah ada. Visual saat gambar sehat **tidak berubah**.

### FIX-D — Modal, Contact, Terrain
- **QA-04** `Contact.tsx`: jalur gagal clipboard harus jujur — di catch: tampilkan `t.contact.copyFailedFeedback`, **jangan** set `copied`. Fallback `execCommand('copy')`: hormati nilai kembali boolean; `false` ⇒ jalur gagal yang sama. Jalur sukses tidak berubah perilaku (centang + toast + timer 2400ms).
- **QA-06 (modal)** `Modal.tsx`: `onError` pada gambar proyek & semua gambar sertifikat modal → reuse state `imgError` yang ada; saat error render fallback panel (ikon/teks judul), bukan img rusak. Portrait yang sudah bekerja jangan diubah perilakunya.
- **QA-12** `Modal.tsx`: trap menangani fokus yang sudah berada di luar modal (mis. di `<body>`): saat Tab/Shift+Tab dan `activeElement` bukan di dalam backdrop, arahkan ke elemen fokusabel pertama/terakhir yang sesuai. Perilaku wrap normal tidak berubah.
- **QA-13** `Modal.tsx`: nama aksesibel dialog portrait = nama orang (`PROFILE.name`), proyek/sertifikat tetap judul item. Implementasi bebas (kondisional `aria-label`/`aria-labelledby` atau heading sr-only) — hasil akhir yang dinilai.
- **QA-07** `TerrainCanvas.tsx`: `onResize` setelah `resizeCanvas()` harus me-redraw satu frame statis bila reduced-motion aktif (mirror jalur `__redrawBgTerrain`, `:382-386`). Mode animasi normal tidak berubah.

### FIX-E — SEO & Hero
- **QA-09** `index.html`: tambahkan `og:url` = `https://novandaega.cv/`, `og:image` = `https://novandaega.cv/images/profile.jpg`, `<link rel="canonical">` yang sama, dan Twitter Card (`summary_large_image`, title/description mengikuti meta yang ada). Jangan mengubah title/description/favicon/script pre-paint yang ada.
- **QA-10 parsial** `Hero.tsx`: img profil (`~274-280`) dapat `fetchPriority="high"` (prop React 19) dan `loading="eager"` eksplisit. Sisanya tidak disentuh.

## 4. Urutan Eksekusi

| Fase | Kegiatan | Penanggung jawab | Gate |
|---|---|---|---|
| 0 | Plan ini terbit + kontrak kunci §2 dikunci | Supervisor | Subagent hanya jalan setelah ini |
| 1 | FIX-A…FIX-E paralel, masing-masing hanya file miliknya | 5 subagent | Laporan per-WS diterima |
| 2a | Review `git diff` per file (supervisor membaca tiap hunk — tidak ada edit liar/visual berubah tanpa alasan) | Supervisor | Diff bersih & sesuai spesifikasi |
| 2b | `npm run typecheck` → `npm run build` | Supervisor | Keduanya hijau (FIX-B keys vs FIX-C/D references bertemu di sini) |
| 2c | `npm install --package-lock-only` lalu `npm audit` (ringkas) | Supervisor | `package-lock.json` ada; audit tercatat apa adanya |
| 2d | Verifikasi titik: grep `setItem` tema, `aria-label` search, `inert`/`tabIndex` BackToTop, `aria-pressed` filter, `onError` modal/kartu, redraw resize, meta OG di `dist/index.html` | Supervisor | Setiap QA-xx punya bukti pasca-fix |
| 3 | `docs/FIX_REPORT.md` + laporan chat: defect→fix→bukti, sisa QA-10/QA-11…15 yang belum tuntas bila ada, keputusan NO-GO→status baru, backlog browser tetap | Supervisor | Laporan terbit, `git status` hanya file yang disengaja |

## 5. Aturan Main Fix Pass

1. **Kepemilikan file ketat** (§2). Butuh file di luar daftar → lapor ke supervisor di hasil akhir, jangan sentuh.
2. Dilarang: install dependency baru, menjalankan `npm install` (lockfile urusan supervisor), mengedit `docs/`, mengubah visual bila gambar/fitur sehat (perubahan visual hanya fallback/error state).
3. Gaya kode mengikuti fileexisting (try/catch storage, pola `imgError`/`is-pinned` yang sudah ada). Komentar baru minim & fungsional.
4. Bila `typecheck` lokal subagent gagal karena kunci FIX-B belum ada (paralel), itu **diketahui & diterima** — jangan akali dengan `as any`/hardcode string bahasa; gate penentu di fase 2b supervisor.
5. PowerShell: tanpa `&&`, hindari `python -c` berkuot campuran (tulis script ke TEMP bila perlu).
6. Jujur soal runtime: tidak ada klaim "sudah dites di browser" — bukti pass ini = diff + typecheck + build + grep titik. Browser smoke tetap backlog.

## 6. Kriteria Selesai Fix Pass

- [ ] 5/5 laporan WS diterima; `git diff` tidak menyentuh file di luar §2 (+ lockfile supervisor).
- [ ] `typecheck` & `build` hijau; `dist/index.html` memuat meta OG baru.
- [ ] Accept-precondition terpenuhi: `npm ci` kini bisa dijalankan (lockfile ada); hasil `npm audit` tercatat.
- [ ] Setiap QA-01/02/03/04/06/07/09/11 (+QA-10 parsial, QA-14) punya bukti pasca-fix di FIX_REPORT; yang parsial dinyatakan parsial.
- [ ] `FIX_REPORT.md` terbit dengan status rilis terbaru & backlog runtime yang tersisa.

## 7. Risiko yang Diketahui

- **Integrasi antar-WS**: FIX-C/D mereferensikan kunci FIX-B yang lahir paralel — risiko nama kunci meleset ditutup oleh kontrak §2 + gate typecheck fase 2b. Bila meleset, supervisor memperbaiki *pemakaian* (bukan diam-diam mengubah kontrak) dan mencatatnya.
- **React 19 `inert`**: dukungan tipe JSX untuk prop boolean `inert` bervariasi versi — FIX-A memakai jalur aman `tabIndex`/`aria-hidden` bila `inert` mengganggu typecheck.
- **`encodeURI`/path spasi** tidak disentuh siapa pun di pass ini (hanya `onError` ditambah) — risiko 404 tidak bertambah.
- **Perubahan visual tak sengaja** — dimitigasi review hunk-per-hunk fase 2a; screenshot regresi tetap backlog browser.

## 8. Status Penugasan (diisi supervisor)

| WS | Session subagent | Status |
|---|---|---|
| FIX-A State & Layout | `ses_d91ad4b14ffehBGNxYqFFODOLY` | Selesai fase 1 |
| FIX-B Strings & Types | `ses_d91ad4b0effeuvMRVTNIVy0tNC` | Selesai fase 1 |
| FIX-C Projects & Certifications | `ses_d91ad4b06ffe1dH82K6aLGZmoA` | Selesai fase 1 |
| FIX-D Modal/Contact/Terrain | `ses_d91ad4ad1ffe7mnz9sLrGbJQtG` | Selesai fase 1 |
| FIX-E SEO & Hero | `ses_d91ad4acaffeOfspmlccav3eXY` | Selesai fase 1 |
