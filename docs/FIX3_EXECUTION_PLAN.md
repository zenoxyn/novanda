# Rencana Eksekusi Round 3 — LH-1/LH-2/LH-3 + Browser Harness Nyata (Tanpa Deploy)

| Item | Detail |
|---|---|
| Tanggal | 13 Desember 2026 |
| Dasar | `docs/FIX2_REPORT.md` §2 (LH-1…LH-3) + instruksi user: browser dikerjakan sungguhan, semua selesai dulu, **jangan deploy/push** |
| Supervisor | Agen utama — plan, review, gate, **menjalankan browser harness + Lighthouse ulang**, commit lokal, laporan |
| Eksekutor kode | 3 subagent paralel (R3-A…R3-C) + 1 subagent pembuat harness (R3-D, menulis script; eksekusi oleh supervisor pasca-merge) |
| Hasil akhir | LH-1/LH-2 fixed (bukti axe), LH-3 membaik terukur (Lighthouse ulang), browser smoke beneran jalan (hasil per skenario), commit lokal, `docs/FIX3_REPORT.md`. Tidak ada push/deploy |

## 1. Keputusan Supervisor

1. **Browser harness bisa & wajib dikerjakan.** Chrome terverifikasi ada di mesin ini (`C:\Program Files\Google\Chrome\Application\chrome.exe`, dipakai Lighthouse round-2). Harness memakai `puppeteer-core` yang diinstall di folder TEMP supervisor (`C:\Users\NOVAN\AppData\Local\Temp\opencode\browser-harness\`), **bukan** dependency proyek. Ini menutup backlog interaksi yang selama ini `NOT RUN-BROWSER` — kecuali screen reader asli (NVDA/VoiceOver tidak bisa diotomasi) dan Safari iOS/device fisik.
2. **LH-2 diperbaiki dengan menaikkan lantai opacity** kata redup sampai memenuhi ≥4,5:1 di kedua tema (dihitung, bukan kira-kira). Efek gradasi menyala→redup dipertahankan sekuat yang diizinkan ambang kontras. Ini penyesuaian desain yang disengaja untuk lulus axe — dicatat sebagai keputusan, bukan perubahan senyap.
3. **LH-1 diperbaiki secara struktural:** interaktivitas tombol dipindah dari `<li role="button">` ke elemen dalam, `<li>` kembali listitem polos. Divverifikasi axe ulang di harness (audit `list` harus lulus) — bila masih gagal, harness yang membuktikan dan supervisor tidak mengarang perbaikan kedua yang buta.
4. **LH-3 yang dikerjakan:** (a) kompres `profile.jpg` (file terbesar di muat awal), (b) React.lazy untuk komponen Modal (pemisahan chunk tanpa risiko visual/CLS). Lazy untuk section Certifications **tidak** dilakukan bila tidak bisa tanpa memindahkan satu-satunya sumber data — `App.tsx` mengimpor `hasPublicCertifications` dari `data/certifications.ts` sehingga chunk data tetap di bundle utama; memaksa split dengan duplikasi flag adalah risiko konsistensi, dinyatakan deferred beralasan di laporan. Canvas idle-pause tidak diubah (latar `fixed inset-0` selalu terlihat; metrik interaktif TBT yang terdistorsi dicatat apa adanya).
5. **Tidak ada push/deploy.** Commit lokal saja (pola round sebelumnya).

## 2. Matriks Workstream

| WS | Agen | File eksklusif | Menutup |
|---|---|---|---|
| **R3-A** List semantik | subagent #1 | `src/components/sections/Experience.tsx` | LH-1 |
| **R3-B** Lightup kontrast | subagent #2 | `src/index.css`, `src/lib/useScrollEngine.ts` | LH-2 |
| **R3-C** Performa muat awal | subagent #3 | `public/images/profile.jpg`, `src/App.tsx`, `src/components/sections/Hero.tsx` (hanya bila perlu penyesuaian img) | LH-3 (a)(b) |
| **R3-D** Browser harness (script) | subagent #4 | **Hanya** `C:\Users\NOVAN\AppData\Local\Temp\opencode\browser-harness\browser_smoke.mjs` (+install lokal TEMP). Dilarang edit repo | Skenario §4 — eksekusi oleh supervisor |

## 3. Spesifikasi Kode

### R3-A — LH-1 `Experience.tsx`
- Struktur sekarang: `<ol><li role="button" tabIndex={0} aria-pressed …>isi kartu</li></ol>` (baris pengalaman, ~110-170).
- Target: `<li>` polos (listitem) membungkus satu elemen interaktif dalam (mis. `<div role="button" tabIndex={0} aria-pressed>` pada wrapper konten kartu) yang memegang handler klik & Enter/Space existing (termasuk `clearTimeout` timer edu? — itu di kartu pendidikan terpisah, jangan sentuh). Kelas layout (`exp-row`, `group`, padding, hover) tetap di `<li>`; gaya fokus harus tetap masuk akal (outline pada elemen interaktif dalam).
- Setelah perubahan, jangan ada `role="button"` pada `<li>` mana pun. Hint `title` focus pindah ke elemen interaktif bila perlu.
- Kartu pendidikan (`<article role="button">`, bukan di dalam list) **tidak diubah**.

### R3-B — LH-2 `index.css` + `useScrollEngine.ts`
- Inspeksi jalur opacity kata: CSS awal `.lightup-word` (`index.css:~583-587`, dilaporkan 0,36) dan penugasan JS (`useScrollEngine.ts:~67-90`, dilaporkan 0,25 untuk kata belum terlampaui; ada dua famili warna teks: cream & creamSoft).
- Hitung dengan script Python di TEMP: alpha minimum agar rasio komposit vs latar token halaman (`obsidian` per tema: dark (11,14,12), light (244,241,232)) mencapai **≥4,5:1**, untuk cream dan creamSoft di kedua tema. Pilih satu lantai alpha global (berlaku semua) = maksimum dari kebutuhan berempat, dibulatkan ke atas 0,01. Laporkan angka per pasangan + alpha terpilih.
- Terapkan alpha lantai itu di **kedua tempat** (nilai CSS awal & penugasan JS) secara konsisten. Area yang sudah menyala (≥progress) tidak berubah perilakunya. Reduced-motion yang memaksa opacity 1 (`index.css:~802-805`) tidak disentuh.
- Jangan ubah token warna apa pun.

### R3-C — LH-3 `profile.jpg` + lazy Modal
- **Gambar:** tulis script Python (PIL ada di mesin ini) di TEMP: muat `public/images/profile.jpg` (1195×1593, 540.660 B), resize lebar ke **900px** (tinggi proporsional 1200), simpan JPEG quality 80, progressive bila didukung. Target ≤170 KiB. Tulis menimpa file yang sama (git menyimpan versi lama). Laporkan ukuran & dimensi sebelum/sesudah. Jangan ubah nama/format/lokasi.
- **Lazy Modal:** `App.tsx` — muat `Modal` via `React.lazy(() => import('./components/ui/Modal'))` dibungkus `<Suspense fallback={null}>` di tempat `<Modal />` sekarang. Modal tidak tampil saat belum dibuka sehingga fallback null aman. Jangan ubah provider/komposisi lain.
- **Certifications lazy:** nilai dengan bukti baris import `hasPublicCertifications` di `App.tsx` (dari `data/certifications.ts`). Bila split hanya bisa dicapai dengan menduplikasi/menyalin logika-data, **jangan lakukan** — laporkan sebagai deferred beralasan. Bila ternyata ada cara bersih tanpa duplikasi, itu bonus: laporkan rancanganmu dulu di laporan akhir... (tidak: kerjakan hanya bila bersih, selain itu defer).
- `Hero.tsx`: hanya bila penyesuaian atribut img diperlukan oleh resize (seharusnya tidak — CSS `object-cover`); jangan sentuh bila tidak perlu.

## 4. Spesifikasi Browser Harness (R3-D menulis, supervisor mengeksekusi)

Script ESM `browser_smoke.mjs` di TEMP, memakai `puppeteer-core`, `executablePath` Chrome terverifikasi, headless. Argumen: URL dasar (server `dist/` lokal yang dijalankan script sendiri via `node:http` statis sederhana **atau** terima argumen URL — pilih satu, dokumentasikan di kepala script; supervisor menyukai script self-contained: jalankan server statis `dist/` sendiri di port ephemeral). Setiap skenario cetak `PASS`/`FAIL` + bukti singkat; ringkasan akhir + exit code non-nol bila ada FAIL. `--no-sandbox` wajib (Windows headless aman dibuat argumen standar).

Skenario minimum (sesuai checklist `docs/BROWSER_SMOKE_CHECKLIST.md`):
1. Load: 0 console errors, 0 response ≥400 (kumpulkan via listener).
2. Tema: klik toggle → `data-theme` berubah & `localStorage portfolio-theme` tertulis; reload → tetap tema itu.
3. Bahasa: klik ID → `<html lang="id">`, title berubah; reload → tetap ID.
4. Skip-link: Tab pertama fokus ke skip link; Enter → fokus mendarat di `#main-content` (atau body dengan hash — catat aktualnya).
5. BackToTop: di puncak halaman, Tab berurutan tidak pernah mendarat di `#back-to-top`; setelah scroll 600px, inert lepas, klik → scroll ke 0.
6. Drawer (viewport 390×844): buka via tombol menu, `aria-expanded=true`; Escape → tertutup & fokus kembali ke tombol menu.
7. Modal proyek: klik View Details kartu pertama → dialog tampil, fokus di dalam modal, Tab berulang fokus tidak keluar, Escape menutup & fokus kembali ke tombol pemicu, scroll body pulih.
8. Modal sertifikat + blokir gambar: intercept abort satu preview (`**/14-aws-certified-ai-practitioner.webp`) → buka modal sertifikat featured → panel fallback tampil (bukan broken image).
9. Clipboard: (a) stub `navigator.clipboard.writeText` sukses → argumennya email yang benar + toast sukses; (b) stub reject & `execCommand` dipaksa false → toast berisi teks gagal (`copyFailedFeedback` sesuai bahasa aktif) dan tidak ada state copied.
10. Filter/search: buka archive Projects → ketik query teknologi nyata → jumlah kartu berkurang wajar; query gibberish → pesan no-match tampil. Certifications: query tahun kedaluwarsa (`2029`) → ada hasil dari additional (regresi QA-22).
11. Reduced motion: emulasi `(prefers-reduced-motion: reduce)` via CDP → reload → marquee track tidak beranimasi/transform none; pointermove di hero tidak mengubah transform tilt.
12. Mobile overflow: viewport 360 → `document.scrollingElement.scrollWidth <= clientWidth + 1`.
13. axe: inject `axe-core` (CDN jsdelivr bila terjangkau; bila gagal jaringan, skenario ini `SKIP` jujur) → jalankan di halaman atas (kedua tema bila murah) → laporkan pelanggaran per ruleId (target: `list` lulus pasca R3-A; `color-contrast` lulus pasca R3-B — laporkan aktual apa adanya).

R3-D **boleh** menjalankan trial terhadap `dist/` yang ada saat ini untuk memvalidasi mekanik harness (install `puppeteer-core` di folder TEMP-nya sendiri yang ditentukan §2) dan melaporkan hasil trial secara terpisah berlabel "trial pra-fix3". Eksekusi resmi tetap oleh supervisor setelah merge.

## 5. Urutan Eksekusi

| Fase | Kegiatan | Penanggung jawab |
|---|---|---|
| 0 | Plan ini | Supervisor |
| 1 | R3-A…R3-D paralel | 4 subagent |
| 2a | Review diff (termasuk cek biner profile.jpg berubah ukuran) | Supervisor |
| 2b | `typecheck` + `build` (catat ukuran chunk sebelum/sesudah lazy & berat gambar) | Supervisor |
| 2c | **Browser harness resmi** terhadap dist final (supervisor) — hasil per skenario masuk laporan | Supervisor |
| 2d | Lighthouse ulang (skor banding round-2: 47/93/100/100) | Supervisor |
| 2e | Bila harness/axe menemukan regresi dari fix round-3 → perbaiki seperlunya (supervisor langsung untuk hal sebaris, atau spawn subagent fix kecil), ulangi 2b–2d yang terdampak | Supervisor |
| 2f | Commit lokal (tanpa push) + `docs/FIX3_REPORT.md` (commit terpisah) | Supervisor |
| 3 | Laporan chat user: hasil harness per skenario, skor LH sebelum/sesudah, sisa jujur (screen reader & Safari fisik tetap tidak terotomasi; deploy belum) | Supervisor |

## 6. Aturan Main

1. Kepemilikan file ketat §2. R3-D tidak menyentuh repo sama sekali.
2. Dilarang: dependency baru di proyek, push, deploy. Install TEMP saja (harness supervisor & R3-D trial).
3. Tanpa klaim: harness PASS statik ≠ screen-reader lulus. Yang tidak bisa diotomasi ditulis tidak bisa.
4. PowerShell: tanpa `&&`; kuoting — script ke file TEMP.

## 7. Kriteria Selesai

- [ ] Axe (via harness): rule `list` lulus; `color-contrast` lulus atau sisa kegagalannya terenumerasi jujur per elemen.
- [ ] `profile.jpg` ≤170 KiB; chunk Modal terpisah di output build; Lighthouse Perf membaik dari 47 (angka aktual dilaporkan apa adanya).
- [ ] Browser harness resmi jalan sampai selesai; setiap FAIL punya tindak lanjut atau tercatat sebagai temuan baru ber-severity.
- [ ] Commit lokal terbit; tidak ada push; working tree bersih.
- [ ] `FIX3_REPORT.md` + laporan chat: sebelum→sesudah per metrik, skenario harness, sisa backlog jujur.

## 8. Status Penugasan (diisi supervisor)

| WS | Session | Status |
|---|---|---|
| R3-A List semantik | `ses_d918e07cdffeJbYA8WeZcl1I9L` | Berjalan (fase 1) |
| R3-B Lightup kontrast | `ses_d918e07cbffeMeFuB06yet1M7E` | Berjalan (fase 1) |
| R3-C Performa muat awal | `ses_d918e07cbffdl61eufyK2bCVQ8` | Berjalan (fase 1) |
| R3-D Browser harness | `ses_d918e07c9ffen78DLHm1meMcNr` | Berjalan (fase 1) |
