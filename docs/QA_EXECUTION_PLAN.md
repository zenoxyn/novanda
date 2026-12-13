# Rencana Eksekusi QA — Portfolio Novanda Ega Arenta

| Item | Detail |
|---|---|
| Acuan | `docs/QA_PLAN.md` v1.0 (13 Des 2026) |
| Tanggal eksekusi | 13 Desember 2026 |
| Supervisor | Agen utama (sesi ini) — pemilik rencana, penugasan, verifikasi ulang, dan laporan akhir |
| Eksekutor | 4 subagent paralel (workstream WS-A s.d. WS-D) |
| Hasil akhir | `docs/QA_REPORT.md` (laporan tertulis) + ringkasan di chat |
| Mode pass ini | **Static-assisted**: audit kode, script integritas, build, dan analisis bundle. Environment ini tidak memiliki verifikasi browser-level (`AGENTS.md:65-70`) → kasus yang hanya bisa dibuktikan di browser nyata ditandai `NOT RUN-BROWSER` di laporan, menjadi backlog residual |

## 1. Tujuan Eksekusi

Menjalankan QA Plan secara terstruktur dalam satu pass: setiap workstream memeriksa area sesuai pembagian TC, supervisor memverifikasi ulang temuan load-bearing, lalu seluruhnya disintesis menjadi satu laporan dengan keputusan GO / GO-bersyarat / NO-GO.

## 2. Peran & Tanggung Jawab Supervisor

Supervisor (agen utama) bertanggung jawab atas:

1. Rencana ini + penugasan per workstream dengan scope TC yang tidak tumpang-tindih.
2. Menjaga standar bukti: setiap klaim lulus/gagal harus punya `file:line` atau output perintah — bukan opini.
3. **Verifikasi ulang mandiri** terhadap temuan Sev-1/Sev-2 dan angka kunci dari subagent sebelum masuk laporan (re-run script/grep sendiri).
4. Sintesis: deduplikasi temuan lintas workstream, penilaian severity final, keputusan rilis, backlog residual browser-test.
5. Penulisan `docs/QA_REPORT.md` dan penyampaian ringkasan akhir ke user.

Subagent tidak mengedit file proyek sama sekali (read-only pass). Script bantu hanya boleh di `C:\Users\NOVAN\AppData\Local\Temp\opencode\`.

## 3. Matriks Penugasan

| WS | Agen | Cakupan TC (dari QA_PLAN) | Metode | Deliverable ke supervisor |
|---|---|---|---|---|
| **WS-A — Data & Konten** | subagent general #1 | TC-DAT-01…08, TC-PRJ-11, TC-CRT-03/09/10, hitungan proyek/sertifikat | Script Python: cek 61 aset, inventaris URL eksternal (32 unik) + status HTTP bila dapat dijangkau, paritas kunci terjemahan EN/ID, konsistensi `sitemap.xml`/`robots.txt`, dimensi foto profil | Tabel status per TC + daftar diskrepansi konten/data dengan `file:line` |
| **WS-B — Aksesibilitas** | subagent general #2 | TC-A11Y-01…07, TC-THM-08, TC-MOD-04/09, TC-SKL-01/02 (sisi a11y) | Audit statik: hitung rasio kontras pasangan warna utama dari variabel CSS (2 tema), inventaris `aria-*`/landmark/heading/`alt`, guard reduced-motion, ukuran touch target dari kelas, jalur keyboard di kode modal/drawer | Tabel kontras terukur, temuan a11y ber-severity, daftar item `NOT RUN-BROWSER` |
| **WS-C — Fungsional Section** | subagent general #3 | TC-HRO, TC-ABT, TC-EXP, TC-PRJ-01…10/12, TC-CRT-01/02/04…08/11, TC-SKL-03…05, TC-CNT-01…05, TC-NAV-01…08, TC-MOD-01…03/05…08 | Telusur kode per fitur: cocokkan implementasi vs ekspektasi TC, buru bug (termasuk konfirmasi TC-CNT-02 clipboard & TC-LNG-06 search-bahasa-aktif), simulasi logika filter/visibilitas dari data | Status per TC (PASS-STATIC/FAIL/RISK) + deskripsi bug dengan `file:line` dan langkah reproduksi logis |
| **WS-D — Build, Performa, SEO, Keamanan** | subagent general #4 | TC-BLD-01/03/07, TC-PRF-01…05, TC-SEO, TC-SEC-01…05 | `npm run build`, analisis ukuran `dist/` & aset terbesar, cek isi `dist/` (sitemap/robots/aset), `npm audit`, grep secret/`dangerouslySetInnerHTML`/`rel=noopener`/kunci localStorage, meta OG & font loading | Angka bundle nyata, hasil audit, temuan keamanan/SEO ber-severity |

> Bahasa: EN/ID (TC-LNG-01…06) ikut terverifikasi lintas WS-A (paritas kunci) dan WS-C (perilaku toggle/search) — supervisor menggabungkan di laporan.

### Status penugasan (diisi supervisor)

| WS | Session subagent | Status |
|---|---|---|
| WS-A — Data & Konten | `ses_d91b69a7bffe0y0A7Y5eM06jQg` | Berjalan (fase 1) |
| WS-B — Aksesibilitas | `ses_d91b69a7affei6lOl9QnuUHh7E` | Berjalan (fase 1) |
| WS-C — Fungsional Section | `ses_d91b69a79ffeULVMtsVjMUpmvD` | Berjalan (fase 1) |
| WS-D — Build/Performa/Keamanan | `ses_d91b69a79ffdbCF04DFghzQ13E` | Berjalan (fase 1) |

## 4. Urutan Eksekusi

| Fase | Kegiatan | Penanggung jawab | Gate |
|---|---|---|---|
| 0 — Persiapan | QA Plan selesai; baseline tercatat (`typecheck` hijau, 61 aset ada — diverifikasi sebelum pass) | Supervisor | Rencana ini terbit |
| 1 — Audit paralel | WS-A…WS-D jalan bersamaan, read-only | 4 subagent | Semua deliverable WS diterima supervisor |
| 2 — Verifikasi supervisor | Re-run bukti kunci: build status, hitungan aset, temuan Sev-1/2, kontras kritis; cek silang duplikat | Supervisor | Setiap temuan mayor punya bukti terverifikasi mandiri |
| 3 — Sintesis & laporan | Tulis `docs/QA_REPORT.md`: matriks hasil per TC, defect terurut severity, metrik build, backlog `NOT RUN-BROWSER`, keputusan rilis | Supervisor | Laporan terbit + ringkasan chat ke user |
| 4 — Post-rilis (backlog) | Browser test nyata: keyboard journey, screen reader, Lighthouse, screenshot visual, uji Safari iOS — sesuai daftar residual di laporan | User / sesi lanjutan | — |

## 5. Aturan Main Pass Ini

1. **Read-only**: tidak ada edit ke `src/`, `public/`, `docs/` oleh subagent mana pun selama fase 1.
2. Status jujur: `PASS-STATIC` (bukti kode/script) ≠ lulus runtime. Yang butuh klik manusia/screen reader/Lighthouse diberi `NOT RUN-BROWSER` — dilarang diklaim lulus.
3. Setiap temuan: ID TC + `file:line` + severity usul (skala `QA_PLAN.md` §8) + bukti.
4. Script bantu di folder temp yang ditentukan; hati-hati kuoting PowerShell (tulis script ke file, jangan `python -c` berkuot campuran; `&&` tidak didukung PowerShell — pakai `;`).
5. Tidak ada instalasi dependency baru tanpa persetujuan supervisor.
6. Server dev/preview tidak dibiarkan menggantung: WS-D memakai build statik untuk analisis; smoke HTTP lokal bila perlu hanya sesaat lalu dimatikan.

## 6. Kriteria Selesai Pass Ini

- [ ] 4/4 deliverable WS diterima dan terverifikasi silang di fase 2.
- [ ] `docs/QA_REPORT.md` terbit: matriks TC per area, defect Sev-1…4 terurut, angka build, keputusan rilis, backlog residual.
- [ ] Tidak ada klaim PASS tanpa bukti; semua `NOT RUN-BROWSER` terdaftar eksplisit.
- [ ] Ringkasan akhir disampaikan ke user di chat (keputusan + defect teratas + next step).

## 7. Risiko & Batasan yang Diketahui

- Browser-level testing (agentik visual, keyboard nyata, screen reader, Lighthouse) tidak tersedia di environment ini — pass statik tidak bisa menggantikannya; konsekuensinya keputusan rilis bersifat **bersyarat** terhadap backlog fase 4.
- URL eksternal bisa memblokir bot (GitHub/Credly/Dicoding) → status `403/bot-blocked` dicatat sebagai "perlu cek manual", bukan otomatis defect.
- Audit statik tidak menangkap timing/animation jank runtime — TC-EFX runtime masuk backlog.
