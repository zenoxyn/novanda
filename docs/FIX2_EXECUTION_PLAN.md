# Rencana Eksekusi Round 2 — Sisa QA_REPORT (Sev-3 QA-15 + Sev-4) + Commit + Smoke + Lighthouse

| Item | Detail |
|---|---|
| Tanggal | 13 Desember 2026 |
| Dasar | `docs/QA_REPORT.md` register QA-15…QA-22 (sisa setelah FIX_REPORT) + instruksi user: kerjakan semua langkah lanjutan **kecuali deploy (langkah 5)** |
| Supervisor | Agen utama — plan ini, penugasan, review diff, gate typecheck/build, Lighthouse, commit, laporan |
| Eksekutor kode | 5 subagent paralel (R2-A…R2-E), kepemilikan file disjoint |
| Hasil akhir | Semua fix round-2 terverifikasi + ter-commit + `docs/BROWSER_SMOKE_CHECKLIST.md` + percobaan Lighthouse terdokumentasi + `docs/FIX2_REPORT.md` + laporan chat |

## 1. Keputusan Supervisor Sebelum Subagent Jalan

1. **Urutan diubah: commit di akhir, bukan di awal.** Fix pass-1 (belum ter-commit) dan round-2 menyentuh file yang sama (Projects, Certifications, Modal, Hero, Experience, Header…). Satu commit gabungan di akhir menghindari split-commit manual yang rapuh. Isi commit: seluruh fix pass 1+2, `package-lock.json`, dan dokumen QA/FIX.
2. **Browser smoke (#3) dikerjakan sejauh mungkin di sini:** (a) artifact checklist eksekusi-manual `docs/BROWSER_SMOKE_CHECKLIST.md` (R2-E), (b) smoke lokal supervisor di fase 2 (serve `dist/` + fetch + cek aset dari server lokal). **Interaksi browser beneran tetap tidak bisa diklaim** — checklist itu yang dijalankan user di Chrome/Safari-nya.
3. **Lighthouse (#4) oleh supervisor sekuensial setelah build final** — ia butuh `dist/` hasil merge, jadi tidak bisa paralel dengan WS kode. Dicoba bila Chrome tersedia di mesin ini (cek `chrome.exe`); bila tidak ada/gagal, dicatat NOT RUN + penyebabnya. Tanpa install dependency ke proyek (`npx` cache saja).
4. **Sub-item Sev-4 yang ditunda dengan alasan** (tidak dikerjakan round ini, tercatat di FIX2_REPORT): ukuran touch target <44px (AA 24px sudah terpenuhi; menaikkan ukuran = perubahan visual yang butuh verifikasi browser), kontras `hairline` dekoratif & lightup-word sementara (desain kondisional), residual hover-transition saat reduced-motion (efek hover sesaat), credentialUrl IBM dinding-login (verifikasi pasca-login manusia), mount-once guard *ViewfinderCursor* sebagian — lihat spesifikasi R2-D (yang bisa diperbaiki secara dinamis dikerjakan, sisanya dicatat).
5. **QA-17 selesai sebagai keputusan:** perilaku highlight auto-expire diterima; teks TC-ABT-02 di QA_PLAN adalah dokumen historis v1 dan tidak diedit diam-diam — keputusan ini yang berlaku.

## 2. Matriks Workstream & Kepemilikan File

| WS | Agen | File eksklusif | Menutup |
|---|---|---|---|
| **R2-A** Skills | subagent #1 | `src/components/sections/Skills.tsx` | QA-15 (marquee duplikat inert), QA-21 bagian `aria-label` hard-coded marquee, QA-22 bagian toast label (perbaiki bila bisa jujur dengan i18n existing; selain itu laporkan defer) |
| **R2-B** Projects & Certifications (komponen) | subagent #2 | `src/components/sections/Projects.tsx`, `src/components/sections/Certifications.tsx` | QA-21 (judul kartu proyek setara-grup → hierarki benar; toggle archive `aria-controls`), QA-22 (search sertifikat ikut `expirationDate`) |
| **R2-C** Modal, Experience, Header, ScrollEngine | subagent #3 | `src/components/ui/Modal.tsx`, `src/components/sections/Experience.tsx`, `src/components/layout/Header.tsx`, `src/lib/useScrollEngine.ts` | QA-20 (close button sticky; reset drawer saat ≥lg), QA-18 (klik manual edu membersihkan timer school-jump), QA-16 (nav tak menandai Skills/Contact), QA-21 (alt halaman sertifikat bernomor) |
| **R2-D** Hero, Cursor, Tokens | subagent #4 | `src/components/sections/Hero.tsx`, `src/components/effects/ViewfinderCursor.tsx`, `src/index.css` | QA-20 (pill internship render kondisional), QA-19 (guard dinamis tilt/cursor), QA-21 (token `creamMuted` light digelapkan terukur ≥4,6:1 di atas `elevated`) |
| **R2-E** Data minor & Dokumen smoke | subagent #5 | `src/data/certifications.ts`, `AGENTS.md`, `docs/BROWSER_SMOKE_CHECKLIST.md` (baru) | QA-22 (nol-di-depan tanggal ID), rasio foto di AGENTS.md, artefak smoke #3 |

Tidak ada workstream yang mengedit `src/translations/*` / `src/types/*` / `package.json` di round ini. `package-lock.json` sudah ada dari pass-1.

## 3. Spesifikasi per Workstream

### R2-A — Skills (`Skills.tsx`)
- **QA-15**: chip marquee duplikat (`~23-46`): beri `inert` pada wrapper `<span>` bila `duplicate` (dan pertahankan `tabIndex={-1}`); `aria-hidden` pada `<button>` buang bila `inert` sudah mencakup (hindari pola focusable+aria-hidden). Visual loop tidak berubah.
- **QA-21**: `aria-label` EN hard-coded pada container marquee (`~149`) — hapus (div generik mengabaikannya) atau beri `role` yang benar; pilih penghapusan.
- **QA-22 toast**: pin toast memakai label statis EN (`~116-120` vs `data/skills.ts`). Inspeksi sumber labelnya: bila label berasal dari nama kategori dwibahasa yang sudah ada di translations, pakai itu; bila nama kategori memang EN-by-design di data (dipakai identik di kedua bahasa di tempat lain), **jangan** buat jalur i18n baru — laporkan sebagai defer dengan bukti.

### R2-B — Projects & Certifications
- **QA-21 heading**: judul kartu proyek `<h3>` (`Projects.tsx:~87`) setara h3-grup → turunkan ke `<h4>` (kelas Tailwind eksplisit dipertahankan, visual identik; pola sudah benar di Certifications).
- **QA-21 aria-controls**: tombol toggle archive Projects (`~418-442`) belum punya `aria-controls` (padanan sertifikat sudah benar). Beri id pada panel archive dan rujuk dari tombol.
- **QA-22**: `matchesCertification` (`Certifications.tsx:~294-307`) tambahkan `cert.expirationDate?.[lang]` ke haystack.

### R2-C — Modal / Experience / Header / ScrollEngine
- **QA-20 close sticky** (`Modal.tsx:~100-148`): header panel (berisi tombol ×) dibuat `sticky top-0` di dalam kontainer scroll panel dengan latar `bg-surface` + z-index aman, agar × selalu terjangkau pada konten panjang. Tampilan awal (belum scroll) identik.
- **QA-21 alt nomor halaman**: `alt` gambar sertifikat modal multi-halaman dibedakan per halaman secara bahasa-netral (mis. sufiks nomor dalam kurung dari indeks map). Satu halaman = tanpa perubahan perilaku selain alt.
- **QA-18** (`Experience.tsx:~64-67,191-199`): klik/keyboard manual pada kartu edu membersihkan `window.__eduHighlightTimer` milik school-jump, agar highlight manual tidak terhapus timer. Perilaku school-jump itu sendiri tidak berubah.
- **QA-20 drawer resurrect** (`Header.tsx`): listener `matchMedia('(min-width: 1024px)')` yang me-reset `menuOpen=false` saat melintasi ke desktop; cleanup listener benar.
- **QA-16** (`useScrollEngine.ts:~38-59` + verifikasi `Header.tsx`): saat section aktif adalah `skills`/`contact` (tidak ada di `navItems`), tidak ada item yang ditandai aktif — hilangkan perilaku "item terakhir menang" di dasar halaman. Nav desktop & drawer konsisten.

### R2-D — Hero / Cursor / Tokens
- **QA-20 pill** (`Hero.tsx:~119-131`): render kondisional sungguhan `{PROFILE.internshipStatus.enabled && …}` menggantikan trik `hidden`. Saat `enabled=true` label EN/ID tampil seperti sebelumnya.
- **QA-19 tilt** (`Hero.tsx:~51`): guard reduced-motion dievaluasi dinamis — pindahkan cek `prefersReducedMotion()` ke dalam handler pointer (per-event) atau listener perubahan media-query; efek kepekaan hasil akhir sama saat mount.
- **QA-19 cursor** (`ViewfinderCursor.tsx:~35-39,240`): dengarkan perubahan media-query reduced-motion & pointer-fine untuk menyalakan/mematikan sistem cursor di tengah sesi (bukan sekali di mount), dengan cleanup listener.
- **QA-21 token** (`index.css` variabel light `creamMuted`): gelapkan secukupnya agar rasio atas `elevated` solid ≥4,6:1 (saat ini 4,4971:1 pada RGB 98,106,96 di atas 235,230,218) — hitung sendiri dengan script di TEMP dan laporkan RGB akhir + rasio hasil. Sentuh **hanya** token light tersebut; token dark tidak diubah.

### R2-E — Data Minor & Smoke Checklist
- **QA-22 data** (`certifications.ts:428,432`): `'08 Juli 2026'` → `'8 Juli 2026'`; `'Berlaku hingga 08 Juli 2029'` → `'Berlaku hingga 8 Juli 2029'`. Tidak ada string lain yang disentuh.
- **QA-22 docs** (`AGENTS.md:55`): frasa rasio foto profil `(1195×1593, 4:5)` → `(1195×1593, 3:4)`. (QA_PLAN/FIX_REPORT historis tidak diedit.)
- **Smoke #3** buat `docs/BROWSER_SMOKE_CHECKLIST.md`: checklist eksekusi manual bahasa Indonesia, terstruktur per area pasca-fix (tema persisten, BackToTop tak terfokus, skip-link, drawer Escape, modal 3 jenis + trap + fallback gambar, filter/search kedua bahasa, clipboard sukses & ditolak, reduced-motion + resize, mobile 360px & Safari iOS, console/network bersih), mencantumkan kasus P0 QA Plan terkait + cara lulus/gagal tiap poin + kolom isian (browser/perangkat/hasil). Ini artefak untuk dijalankan user — tulis dengan jelas bahwa dokumen ini **belum dieksekusi** siapa pun.

## 4. Urutan Eksekusi

| Fase | Kegiatan | Penanggung jawab | Gate |
|---|---|---|---|
| 0 | Plan ini terbit | Supervisor | — |
| 1 | R2-A…R2-E paralel (file disjoint) | 5 subagent | 5 laporan diterima |
| 2a | Review diff per file vs spesifikasi | Supervisor | Tidak ada edit liar |
| 2b | `npm run typecheck` + `npm run build` | Supervisor | Hijau |
| 2c | Smoke lokal: serve `dist/`, fetch beranda + aset kunci, pastikan 200 | Supervisor | Log tercatat |
| 2d | Lighthouse: cek Chrome → bila ada jalankan ke server lokal (skor median bila memungkinkan), bila tidak → NOT RUN + alasan | Supervisor | Skor asli atau alasan jujur |
| 2e | Commit seluruh working tree (fix pass1+2 + lockfile + dokumen) | Supervisor | Hash commit tercatat, status bersih |
| 3 | `docs/FIX2_REPORT.md` + amendemen status di laporan ini bila perlu + laporan chat user | Supervisor | Selesai kecuali deploy (#5) & browser-checklist user |

## 5. Aturan Main

1. Kepemilikan file ketat (§2); butuh file lain → laporkan, jangan sentuh.
2. Dilarang `npm install`, dependency baru, edit `package.json`. Lighthouse via `npx` cache hanya oleh supervisor di fase 2d.
3. Visual jalur-sehat tidak berubah (pengecualian sah: header modal sticky saat scroll, pill internship yang memang tak tampil, token muted light yang 1–2% lebih gelap).
4. Tanpa klaim runtime browser oleh subagent mana pun.
5. PowerShell: tanpa `&&`.

## 6. Kriteria Selesai

- [ ] 5/5 laporan R2 diterima; diff hanya di file §2.
- [ ] Typecheck + build hijau pasca-merge.
- [ ] Smoke lokal tercatat; Lighthouse ada skor **atau** NOT RUN beralasan.
- [ ] Satu commit berisi seluruh fix + lockfile + dokumen; `git status` bersih (kecuali `dist/` yang ter-ignore).
- [ ] `FIX2_REPORT.md` terbit: per-defect status (fixed/deferred), hash commit, sisa backlog browser-user (§3 checklist sudah jadi artefak).

## 7. Status Penugasan (diisi supervisor)

| WS | Session subagent | Status |
|---|---|---|
| R2-A Skills | `ses_d9197d338ffeWy6FlEvczP0drh` | Selesai fase 1 |
| R2-B Projects & Certifications | `ses_d9197d32fffeL60dlJnetlyMJf` | Selesai fase 1 |
| R2-C Modal/Experience/Header/Scroll | `ses_d9197d32affemVVydegymZQEX8` | Selesai fase 1 |
| R2-D Hero/Cursor/Tokens | `ses_d9197d2fdffelYhmRWkolAd5ij` | Selesai fase 1 |
| R2-E Data & Smoke Checklist | `ses_d9197d2f6ffe5PQfvxsLNuaNVy` | Selesai fase 1 |
