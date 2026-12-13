# Laporan Round 3 — LH-1/LH-2/LH-3 + Browser Harness Nyata (Tanpa Deploy)

| Item | Detail |
|---|---|
| Tanggal | 13 Desember 2026 |
| Commit kode | **`8d5d092` `fix(a11y,perf): LH-1 list semantik, LH-2 lightup kontrast, LH-3 gambar+lazy, kartu edu div`** (laporan ini di-commit terpisah sesudahnya) |
| Dasar | `docs/FIX2_REPORT.md` §2 (LH-1…LH-3) · `docs/FIX3_EXECUTION_PLAN.md` |
| Eksekutor | Supervisor + subagent R3-A…R3-D (R3-D menulis harness; eksekusi resmi oleh supervisor) |
| Deploy/push | **Tidak dilakukan** (instruksi user) — commit hanya lokal |

## 1. Browser Harness — DIEKSEKUSI PENUH (bukan lagi NOT RUN)

Harness `C:\Users\NOVAN\AppData\Local\Temp\opencode\browser-harness\browser_smoke.mjs` (puppeteer-core di TEMP, di luar repo) dijalankan supervisor terhadap `dist/` final: **29 passed, 0 failed, 0 skipped, exit 0**. Bukti kunci per skenario:

| Skenario | Hasil beneran di Chrome headless |
|---|---|
| S1 load | 0 console error, 0 response ≥400 (termasuk scroll memicu aset lazy) |
| S2 tema | Toggle menulis `portfolio-theme=light`; **reload tetap light** (QA-01 terbukti runtime) |
| S3 bahasa | Klik ID → `lang=id`, title "Portofolio Pribadi", reload tetap ID |
| S4 skip-link | Tab pertama → skip link; Enter → fokus mendarat di `#main-content` (`activeTag MAIN`) |
| S5 BackToTop | Di puncak: `inert=true`, fokus programmatic ditolak, 15× Tab tak pernah mendarat; scroll 600px → inert lepas; klik → `scrollY=0` |
| S6 drawer 390px | Escape menutup & fokus kembali ke `#mobile-menu-btn` |
| S7 modal proyek | Fokus awal di tombol close; 8× Tab tak keluar `#modal-backdrop`; Escape → fokus kembali ke trigger `data-open-project="nutritumbuh"`, `body overflow` pulih |
| S8 modal sertifikat | Preview AWS di-abort via intercept (cache dibersihkan) → panel fallback tampil, 0 `<img>` |
| S9 clipboard | (a) stub sukses menangkap argumen `novanda.arenta@gmail.com`, label "Copied"; (b) stub reject + `execCommand=false` → toast **"Copy failed — please copy the email manually."**, label tetap "Copy Email", ikon check tersembunyi |
| S10 search | Projects `Laravel`: 6→1 kartu; gibberish → pesan no-match; Certifications `2029`: 20→5 hasil additional (QA-22 terbukti runtime) |
| S11 reduced-motion | Emulasi CDP: marquee diam (`animationName: none`, rect stabil 2 sampel); pointermove hero tidak mengubah transform foto |
| S12 overflow 360 | `scrollWidth = clientWidth = 360` |
| S13 axe (CDN jsDelivr, Chrome headless) | **0 violations di dark maupun light** — rule `list` lulus, `color-contrast` lulus (target LH-1/LH-2), termasuk `aria-allowed-role` kartu edu yang sudah diperbaiki supervisor (`<article>`→`<div>`) |

Trial R3-D sebelumnya (pra-fix3) juga 29/29 — harness teruji mekaniknya di 4 run total tanpa flake pada run resmi.

Yang **tetap tidak** bisa harness ini buktikan: screen reader asli (NVDA/VoiceOver — tidak ada di mesin), Safari iOS fisik, dan genderang perasaan visual (mis. apakah gradasi lightup pada 0,76 masih terasa "menyala" cukup bagi mata manusia — selera desain, bukan kegagalan uji). Checklist manual `docs/BROWSER_SMOKE_CHECKLIST.md` tetap berguna untuk tiga hal itu.

## 2. LH-1 — Fixed & terbukti axe

`Experience.tsx`: `<li>` kini polos (semantik listitem utuh); handler + `role="button"` + `aria-pressed` pindah ke `<div>` dalam dengan handler verbatim. Kelas layout/reveal/ripple tetap di `<li>` (visual identik). Hipotesis penyebab (`role="button"` menimpa listitem) **terkonfirmasi** oleh axe S13 yang kini 0 pelanggaran. Trade-off tercatat R3-A: klik di padding tepi baris (12–32px) tidak lagi toggle (area konten tetap klik/fokus) — perilaku inklusif tetap: keyboard fokus ke div dalam dengan outline.

Bonus supervisor: kartu pendidikan `<article role="button">` → `<div role="button">` (2 tag) menghilangkan pelanggaran `aria-allowed-role` minor yang ditemukan harness trial R3-D.

## 3. LH-2 — Fixed & terbukti axe

Lantai opacity kata redup dinaikkan ke **0,76** di CSS (`index.css:585`) dan JS (`useScrollEngine.ts:85`), hasil hitung R3-B (kebutuhan per pasangan: dark cream 0,49 · dark creamSoft 0,64 · light cream 0,61 · light creamSoft 0,76 — pada 0,76 rasio terendah 4,52:1). Axe `color-contrast`: **lulus kedua tema** (S13). Harga desainnya nyata dan disadari: kontras visual kata belum-menyala vs menyala kini tipis (0,76 vs 1,0) — keputusan desain sadar demi WCAG AA, dapat ditinjau visual oleh pemilik.

## 4. LH-3 — Byte turun nyata, skor simulasinya tidak stabil

- **Gambar:** `profile.jpg` 1195×1593/540.660 B → **800×1066/162.274 B (158,5 KiB)** oleh supervisor dari berkas asli git (satu kali kompresi; percobaan R3-C di 900px mentok 188,6 KiB pada quality 75). Display hero/modal jauh di bawah 800px CSS sehingga resolusi ini aman.
- **Lazy Modal:** chunk utama 432,09 → **418,11 kB**; `Modal-*.js` 16,02 kB/gzip 3,84 kB terpisah (di-load saat render pertama, modal tertutup = tak terlihat).
- **Lazy Certifications: deferred beralasan** — `App.tsx` mengimpor `hasPublicCertifications` dari `data/certifications.ts:793-795`; seluruh array data 21 entri ikut ke bundle utama walau komponen di-lazy. Split bersih butuh memecah file data (risiko di luar nilai).
- **Lighthouse (headless Chrome, lokal, emulasi mobile; 2 run pasca-fix + 1 pra-fix pembanding):**

| Run | Perf | A11y | BP | SEO | LCP |
|---|---|---|---|---|---|
| Pra-fix3 (round-2) | 47 | 93 | 100 | 100 | 3,9s |
| Pasca-fix3 run-1 | 39 | **100** | 100 | 100 | 5,5s |
| Pasca-fix3 run-2 | 51 | **100** | 100 | 100 | 3,6s |

**Accessibility 93→100 dan stabil di 2 run** — LH-1+LH-2 tuntas terukur. **Performance tidak naik meyakinkan** (sebaran antar-run ±12 poin menenggelamkan penghematan ±360 KiB): pembacaan jujurnya, skor Perf simulasi Lantern di situs ini didominasi faktor lain (stylesheet font render-blocking, parse JS di CPU throttle, animasi canvas kontinu yang mendistorsi TBT/interactive). Ambang Perf ≥85 **belum tercapai** — dinyatakan terbuka sebagai pass performa lanjutan (profiling browser nyata: font loading strategy, pemecahan chunk data sertifikat, keputusan canvas), bukan diklaim selesai.

## 5. Status Akhir Semua Register

- QA-01…QA-22: fixed / fixed-parsial-beralasan / keputusan — tidak ada yang masih "FAIL statik tak tersentuh". Sisa yang masih terbuka adalah item minor beralasan (touch <44px AAA, toast label Skills, IBM post-login manual, perf ≥85) — semuanya terenumerasi di FIX2_REPORT §3 dan laporan ini §4, bukan disembunyikan.
- **Deploy: belum** (instruksi). HEAD lokal: `8d5d092` (+ laporan ini). Produksi `novandaega.cv` masih build lama sampai user push/deploy.
- Sisa yang memang hanya bisa manusia: cek dengar screen reader (NVDA/JAWS/VoiceOver) dan Safari iOS fisik, plus penilaian visual lightup 0,76.

## 6. Jejak

| WS | Session | Hasil |
|---|---|---|
| R3-A | `ses_d918e07cdffeJbYA8WeZcl1I9L` | LH-1 restruktur list, visual dipertahankan |
| R3-B | `ses_d918e07cbffeMeFuB06yet1M7E` | LH-2 alpha 0,76 terhitung dari 4 pasangan tema |
| R3-C | `ses_d918e07cbffdl61eufyK2bCVQ8` | Gambar 900px/188,6 KiB (dilanjutkan supervisor ke 800px/158,5 KiB) + lazy Modal; Certifications lazy deferred beralasan |
| R3-D | `ses_d918e07c9ffen78DLHm1meMcNr` | Harness 13 skenario/29 assertion; trial 29/29 |
| Supervisor | sesi ini | <article>→<div> kartu edu, recompress final, eksekusi harness resmi 29/29, Lighthouse 2 run, commit `8d5d092`, laporan ini |
