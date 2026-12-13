# Laporan Fix Round 2 — Sisa Register QA + Commit + Smoke Lokal + Lighthouse

| Item | Detail |
|---|---|
| Tanggal | 13 Desember 2026 |
| Commit kode | **`a8c0c41` `fix(a11y): perbaikan hasil QA pass 1+2 — tema persisten, aksesibilitas, clipboard, SEO`** (28 file, +3056/−99; laporan ini di-commit terpisah sesudahnya) |
| Dasar | `docs/FIX2_EXECUTION_PLAN.md` · register `docs/QA_REPORT.md` QA-15…QA-22 |
| Eksekutor | Supervisor (agen utama) + 5 subagent R2-A…R2-E |
| Deploy | **Dilewati sesuai instruksi user** (langkah 5) — belum ada push/deploy dari pass ini |

## 1. Gate Supervisor (Fase 2, semua dijalankan sesi ini)

| Gate | Hasil |
|---|---|
| Review diff | 20 file kode/docs termodifikasi + 7 file baru (dokumen QA/FIX + checklist + lockfile) — persis union kepemilikan plan; spot-grep semua klaim R2 terkonfirmasi (`inert` marquee `Skills.tsx:24`, `aria-controls="projects-archive"` `Projects.tsx:425`, sticky header `Modal.tsx:106`, `clearTimeout` timer edu `Experience.tsx:194,200`, `sectionIds` skills/contact `useScrollEngine.ts:31,41,50`, pill kondisional `Hero.tsx:123`, `matchMedia 1024px` drawer `Header.tsx:71`, haystack `expirationDate` `Certifications.tsx:328`) |
| `npm run typecheck` | ✅ Hijau |
| `npm run build` | ✅ Hijau — JS 432,09 kB/gzip 123,01 kB, CSS 71,67 kB/gzip 12,75 kB, HTML 3,15 kB (banding baseline QA_REPORT §6: JS +3,06 kB dari seluruh perbaikan) |
| Token kontras | ✅ Recompute supervisor: light `creamMuted` baru (97,104,96) = **4,6109:1** atas elevated — persis klaim R2-D |
| Smoke lokal | ✅ Serve `dist/` (python http.server sesaat, lalu dimatikan): 9/9 titik HTTP 200 — `/`, JS, CSS, `sitemap.xml`, `robots.txt`, `profile.jpg`, thumbnail, preview sertifikat, **PDF berspasi ter-encode** (`%PDF`, 827.118 byte). Serve ini bukan browser — interaksi tetap NOT RUN (§4) |
| Commit | ✅ `a8c0c41`; working tree bersih sesudahnya (kecuali laporan ini) |

## 2. Lighthouse — DIEKSEKUSI (langkah 4 kini punya bukti)

Supervisor menjalankan Lighthouse 13.8.0 headless Chrome terhadap server lokal `dist/` (1 run, emulasi mobile default/Lantern, kategori penuh). JSON mentah: TEMP lokal supervisor (tidak masuk repo).

| Kategori | Skor | Ambang rencana QA (§5) | Status |
|---|---|---|---|
| Performance | **47** | ≥85 | ❌ di bawah ambang — lihat LH-3 |
| Accessibility | **93** | ≥95 | ❌ kurang 2 poin — LH-1 & LH-2 |
| Best Practices | **100** | ≥95 | ✅ |
| SEO | **100** | ≥95 | ✅ (validasi meta OG baru) |

Lab metrics: LCP **3,9 s** (skor 0,53), FCP skor 0,26, Speed Index 4,9 s, CLS **0** (sempurna), total byte weight **1.132 KiB** (hero JPG 528 KiB + JS 432 kB mendominasi). TBT & "interactive" (display 129,6s / 180,1s) **terdistorsi oleh animasi canvas yang selalu berjalan** di bawah simulasi Lantern (mainthread-work 178,6s, scripting JS-bundle 4,1s tersimulasi) — angka interaktif itu tidak dibaca literal sebagai waktu tunggu pengguna nyata, tetapi arahnya jelas: muat-awal mobile berat.

**Temuan baru dari eksekusi (masuk register):**

- **LH-1 (Sev-3, baru)** — Audit `list` gagal pada `ol#experience-list` (1 item). Struktur DOM tampak valid (`ol > li` saja); hipotesis terkuat: `role="button"` pada `<li>` menimpa semantik listitem sehingga axe menilai struktur list rusak. Perbaikan yang benar (pindahkan interaktivitas ke elemen dalam, atau pola list+button bersarang) **membutuhkan verifikasi screen reader** — tidak dikerjakan refactor-buta di pass ini.
- **LH-2 (= QA-21 lightup, kini terkuantifikasi)** — Audit `color-contrast` gagal pada **84 elemen**, semuanya `span.lightup-word` di About (opacity kata-belum-menyala 0,25–0,36). Ini state transien by-design yang sudah di-flag WS-B; axe memotretnya sebagai kegagalan. Opsi tindak lanjut: naikkan opacity minimum kata redup (perubahan desain, perlu cek visual) — diputuskan sebagai pass desain terpisah, **bukan** diubah senyap di sini.
- **LH-3 (QA-10 lanjutan)** — Performance 47 (mobile tersimulasi): kandidat perbaikan berurut bukti — (1) kompres/resize `profile.jpg` 528 KiB, (2) code-split/lazy section di bawah fold (JS satu chunk 432 kB), (3) jeda canvas Terrain saat offscreen/tersembunyi untuk menormalkan metrik interaktif. Ketiganya butuh profil browser sebelum/sesudah; dinyatakan sebagai backlog performa terukur, bukan dikerjakan spekulatif.

## 3. Status Defect Round 2 (QA-15…QA-22)

| ID | Status | Bukti ringkas |
|---|---|---|
| QA-15 | ✅ Fixed | `inert={!!duplicate}` wrapper marquee + `aria-hidden` pada button duplikat dihapus (`Skills.tsx:24,32`) — R2-A |
| QA-16 | ✅ Fixed | `sectionIds` kini memuat `skills`/`contact`; dasar halaman memilih `contact` — tidak ada nav item aktif palsu (`useScrollEngine.ts:31,41,50`) — R2-C |
| QA-17 | ✅ Selesai (keputusan) | Perilaku highlight auto-expire diterima; TC-ABT-02 QA_PLAN historis — keputusan di FIX2 plan §1.5 |
| QA-18 | ✅ Fixed | Klik/keyboard manual kartu edu membersihkan `__eduHighlightTimer` (`Experience.tsx:194,200`) — R2-C |
| QA-19 | ✅ Fixed | Tilt dicek per-event (`Hero.tsx:53-57`); cursor dengar perubahan media-query (`ViewfinderCursor.tsx:35-38,49,219-265`) — R2-D |
| QA-20 | ✅ Fixed (3 sub) | Pill internship render kondisional (`Hero.tsx:123`); header modal sticky (`Modal.tsx:106`); drawer reset saat ≥1024px (`Header.tsx:71`) — R2-C + R2-D |
| QA-21 | ⚠️ Parsial | Fixed: hierarki heading kartu (`Projects.tsx:89-91`), `aria-controls` archive (`:425,448`), alt nomor halaman (`Modal.tsx:205,212`), label marquee hard-coded dihapus (`Skills.tsx:148`), token light `creamMuted` → 4,6109:1 (`index.css:95`, recompute supervisor). Deferred beralasan: ukuran touch <44px (AA terpenuhi), `hairline` dekoratif, residual hover reduced-motion; lightup → LH-2 di atas |
| QA-22 | ⚠️ Parsial | Fixed: `08 Juli`→`8 Juli` ×2 (`certifications.ts:428,432`), search sertifikat ikut `expirationDate` (`Certifications.tsx:328`), rasio AGENTS.md 3:4. Deferred: label toast Skills (bukti R2-A: label data EN-polos `skills.ts:143-157`, bukan `LocalizedString`; butuh kunci+tipe baru) dan verifikasi pasca-login IBM (manusia/browser) |

## 4. Yang Tetap NOT RUN (tanpa klaim apa pun)

- **Interaksi browser nyata**: keyboard journey, screen reader, drawer/modal sentuh, clipboard izin nyata, mailto handler, reduced-motion runtime — semuanya memerlukan browser berinteraksi. Artefaknya siap di `docs/BROWSER_SMOKE_CHECKLIST.md` (**58 poin, belum dieksekusi siapa pun** — termasuk supervisor). Smoke lokal §1 hanya membuktikan server `dist/` menyajikan aset dengan benar.
- **Deploy (langkah 5)** dilewati sesuai instruksi. `novandaega.cv` produksi masih melayani build lama sampai user push/deploy.
- Ambang Lighthouse QA Plan (Perf ≥85, A11y ≥95) **belum tercapai** (47/93) — tercatat sebagai target pass performa/desain berikutnya (LH-1…LH-3), bukan disembunyikan.

## 5. Jejak Workstream Round 2

| WS | Session | Hasil kunci |
|---|---|---|
| R2-A | `ses_d9197d338ffeWy6FlEvczP0drh` | QA-15 fixed (+label marquee QA-21); QA-22 toast defer beralasan |
| R2-B | `ses_d9197d32fffeL60dlJnetlyMJf` | Heading kartu h4, `aria-controls`, search `expirationDate` |
| R2-C | `ses_d9197d32affemVVydegymZQEX8` | Sticky close, alt halaman, timer edu, drawer ≥lg, nav skills/contact |
| R2-D | `ses_d9197d2fdffelYhmRWkolAd5ij` | Pill kondisional, tilt per-event, cursor dinamis, token 4,6109:1 |
| R2-E | `ses_d9197d2f6ffe5PQfvxsLNuaNVy` | Tanggal ID, AGENTS rasio, `BROWSER_SMOKE_CHECKLIST.md` (58 poin) |
| Supervisor | sesi ini | Diff review, typecheck/build, smoke lokal, Lighthouse, commit `a8c0c41` |
