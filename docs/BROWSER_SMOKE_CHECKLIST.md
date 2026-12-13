# Checklist Smoke Browser Manual — Portfolio Novanda Ega Arenta

> **STATUS DOKUMEN: BELUM DIEKSEKUSI OLEH SIAPA PUN.**
> Dokumen ini adalah artefak checklist untuk **dijalankan secara manual oleh user di browser nyata** (Chrome/Edge/Firefox/Safari). Isi dokumen ini **bukan hasil pengujian** — semua kolom hasil masih kosong dan belum ada satu pun poin di bawah ini yang boleh diklaim lulus/gagal atas dasar dokumen ini.
>
> Checklist ini adalah perluasan eksekusi dari `docs/QA_PLAN.md` §7.1 (smoke ±30 menit, P0 saja) dengan backlog runtime `docs/QA_REPORT.md` §7. Referensi kasus uji (TC-…) merujuk ke `docs/QA_PLAN.md` §6.

## Cara Pakai

1. Jalankan di build **preview/produksi** (`npm run build` lalu `npm run preview`, atau URL Vercel) — bukan hanya `npm run dev`, karena yang diuji adalah bundle produksi.
2. Kerjakan berurutan per area. Setiap poin: isi **Browser/Perangkat**, centang **Hasil: Lulus/Gagal**, dan tulis **Catatan** (langkah reproduksi singkat bila Gagal, plus screenshot bila perlu).
3. **Lulus** = perilaku teramati persis sama dengan kriteria "Lulus bila" pada poin itu. **Gagal** = ada penyimpangan apa pun; tetap lanjut ke poin berikutnya dan catat penyimpangannya.
4. Ulangi poin-poin tema×bahasa (Area B–C) sekali di tiap kombinasi bila waktu memungkinkan; minimal sekali di dark/EN lalu sekali di light/ID.
5. Estimasi: ±45–60 menit untuk satu putaran penuh (Area J/Lighthouse boleh dipisah).

## Info Sesi (isi sebelum mulai)

| Item | Isian |
|---|---|
| Tanggal eksekusi | |
| Tester | |
| URL yang diuji (preview/Vercel) | |
| Commit/build | |
| Browser & versi (desktop) | |
| Perangkat & browser (mobile, bila ada) | |
| Viewport desktop | |
| Viewport mobile / device emulation | |

---

## A. Muat Awal, Console & Network

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| A1 | Buka URL di tab baru bersih. **Lulus bila** halaman termuat penuh, semua 7 section tampil, tidak blank/sebagian (TC-BLD-02/03, P0). **Gagal bila** ada area kosong permanen atau halaman macet loading. | | ⬜ Lulus ⬜ Gagal | |
| A2 | Buka DevTools → Console, reload, lalu scroll penuh atas→bawah. **Lulus bila** 0 error JS (warning bawaan browser/library dicatat apa adanya). **Gagal bila** ada error merah terkait aplikasi. | | ⬜ Lulus ⬜ Gagal | |
| A3 | DevTools → Network: reload + scroll penuh + buka 1 modal. **Lulus bila** tidak ada request berstatus 404/failed untuk gambar, font, CSS/JS, preview sertifikat (TC-BLD-03, P0). **Gagal bila** ada aset penting 404. | | ⬜ Lulus ⬜ Gagal | |
| A4 | Setelah mengganti tema (Area B), hard-refresh `Ctrl+Shift+R` (Windows) / `Cmd+Shift+R` (Mac). **Lulus bila** tidak ada flash tema lawan sebelum render (TC-BLD-02, P0). **Gagal bila** halaman sempat berkedip ke tema lain. | | ⬜ Lulus ⬜ Gagal | |

## B. Tema Dark/Light

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| B1 | Klik toggle tema dark→light. **Lulus bila** seluruh halaman berganti tanpa reload dan background canvas ikut berpalet terang (TC-THM-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| B2 | Klik toggle tema light→dark. **Lulus bila** kembali ke dark tanpa reload (TC-THM-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| B3 | Pilih light, lalu reload halaman biasa. **Lulus bila** tema tetap light setelah reload (TC-THM-02, P0 — regresi QA-01 persistensi). **Gagal bila** kembali ke dark. | | ⬜ Lulus ⬜ Gagal | |
| B4 | Dengan tema terpilih dari B3, buka tab baru ke situs yang sama. **Lulus bila** tab baru memakai tema yang sama (TC-THM-02, P0). | | ⬜ Lulus ⬜ Gagal | |
| B5 | Baca semua section di kedua tema, termasuk teks kecil/muted. **Lulus bila** semua teks terbaca jelas tanpa area menyilaukan/terlalu redup di dark maupun light (TC-THM-08, P0). **Gagal bila** ada teks yang harus menebak-nebak isinya. | | ⬜ Lulus ⬜ Gagal | |

## C. Bahasa EN↔ID

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| C1 | Klik toggle bahasa EN→ID. **Lulus bila** semua label UI, section, modal, toast, dan placeholder search berganti ke Bahasa Indonesia (TC-LNG-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| C2 | Klik toggle bahasa ID→EN. **Lulus bila** semua kembali ke English (TC-LNG-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| C3 | Pilih ID, reload. **Lulus bila** bahasa tetap ID, judul tab browser berubah mengikuti bahasa, dan atribut bahasa halaman berubah (TC-LNG-02, P0). Ulangi sekali ke EN. | | ⬜ Lulus ⬜ Gagal | |
| C4 | Dalam mode ID, telusuri semua section + buka ketiga jenis modal. **Lulus bila** tidak ada teks UI berbahasa Inggris yang nyasar (nama teknologi/produk seperti "Laravel" dikecualikan — catat bila ragu) (TC-LNG-04, P1). | | ⬜ Lulus ⬜ Gagal | |

## D. Navigasi & Keyboard

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| D1 | Dari tab baru, tekan **Tab pertama**. **Lulus bila** skip-link "Skip to content/Lewati ke konten" langsung terlihat, dan Enter memindahkan fokus ke area konten utama (TC-NAV-01, P0). **Gagal bila** Tab pertama mendarat di elemen lain atau skip-link tak terlihat. | | ⬜ Lulus ⬜ Gagal | |
| D2 | Klik tiap anchor nav: `#hero`, `#about`, `#experience`, `#projects`, `#certifications`, `#skills`, `#contact`. **Lulus bila** tiap klik scroll mulus ke section tepat, URL hash berubah, dan judul section tidak tertutup header sticky (TC-BLD-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| D3 | Di viewport mobile (±360px / emulation), buka drawer lewat tombol menu. **Lulus bila** drawer terbuka, isi nav lengkap, dan `aria-expanded` tombol berubah (TC-NAV-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| D4 | Dengan drawer terbuka, tekan **Escape**. **Lulus bila** drawer tertutup **dan fokus kembali ke tombol menu pemicu** (bukan hilang ke `<body>`) (TC-NAV-04, P0). **Gagal bila** drawer tetap terbuka atau fokus lenyap. | | ⬜ Lulus ⬜ Gagal | |
| D5 | Buka drawer lagi, lalu klik salah satu item nav. **Lulus bila** drawer tertutup dan halaman scroll ke section tujuan (TC-NAV-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| D6 | Tanpa scroll sama sekali (posisi paling atas), tekan Tab berulang dari atas halaman. **Lulus bila** fokus **tidak pernah** mendarat di tombol "Back to top" yang tak terlihat (TC-NAV-06, P0 — regresi QA-03 tombol hantu). **Gagal bila** ada Tab-stop tak terlihat. | | ⬜ Lulus ⬜ Gagal | |
| D7 | Scroll >400px hingga tombol BackToTop muncul, lalu klik/Enter tombol itu. **Lulus bila** tombol muncul setelah ambang scroll dan klik mengembalikan ke atas (TC-NAV-06, P1). | | ⬜ Lulus ⬜ Gagal | |

## E. Modal — 3 Jenis (Portrait, Proyek, Sertifikat)

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| E1 | Klik foto profil di Hero. **Lulus bila** modal portrait terbuka berisi foto tanpa distorsi, halaman belakang tidak ikut scroll (TC-HRO-05/TC-MOD-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| E2 | Klik "View details" pada satu kartu proyek. **Lulus bila** modal proyek milik proyek itu yang terbuka (judul/stack/limitations sesuai kartunya) (TC-PRJ-09/TC-MOD-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| E3 | Klik tombol detail pada satu kartu sertifikat (featured dan satu kartu biasa). **Lulus bila** modal sertifikat yang benar terbuka (TC-CRT-05/TC-MOD-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| E4 | Untuk **masing-masing** dari 3 jenis modal: buka, lalu tekan **Escape**. **Lulus bila** modal tertutup dan scroll halaman pulih (TC-MOD-02, P0). | | ⬜ Lulus ⬜ Gagal | |
| E5 | Buka modal, klik area backdrop di luar panel (harus tertutup), lalu buka lagi dan klik di **dalam** panel (harus tetap terbuka). **Lulus bila** keduanya berperilaku begitu (TC-MOD-02/03, P0/P1). | | ⬜ Lulus ⬜ Gagal | |
| E6 | Di mobile 360px, buka modal proyek dengan konten panjang (mis. FP-Growth), scroll isi modal sampai bawah. **Lulus bila** tombol ×/tutup selalu terlihat/terjangkau tanpa harus scroll balik ke atas (TC-MOD-06, P0 — regresi QA-20 tombol tidak sticky). **Gagal bila** hanya bisa ditutup setelah scroll ke puncak. | | ⬜ Lulus ⬜ Gagal | |
| E7 | Dengan modal terbuka, tekan **Tab** dan **Shift+Tab** berulang. **Lulus bila** fokus berputar hanya di dalam modal, tidak pernah bocor ke elemen halaman belakang (TC-MOD-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| E8 | Buka modal lewat kartu/penuh keyboard, tutup dengan Escape (ulangi sekali dengan tombol ×). **Lulus bila** fokus kembali tepat ke elemen pemicu semula (TC-MOD-02, P0). | | ⬜ Lulus ⬜ Gagal | |
| E9 | Simulasi gambar gagal: DevTools → Network → klik kanan request `/images/profile.jpg` → **Block request URL**, reload, klik foto profil. **Lulus bila** fallback tampil (monogram "NE") dan modal tetap bisa dibuka/ditutup normal (TC-HRO-06/TC-MOD-07, P1). Ulangi pola blokir yang sama untuk satu thumbnail proyek bila sempat. Matikan blokir setelah selesai. | | ⬜ Lulus ⬜ Gagal | |

## F. Projects & Certifications — Filter, Search, Link

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| F1 | Di Projects, klik toggle arsip buka→tutup→buka secara cepat. **Lulus bila** panel muncul/hilang konsisten, ikon/header sinkron, hitungan arsip = 6 (3 featured teratas tetap tampil) (TC-PRJ-01/02, P0). | | ⬜ Lulus ⬜ Gagal | |
| F2 | Di Certifications, klik toggle "tampilkan semua". **Lulus bila** grup tambahan terbuka dengan total 20 sertifikat tambahan (21 − 1 featured) dan label hitungan benar di bahasa aktif (TC-CRT-01/02, P0). | | ⬜ Lulus ⬜ Gagal | |
| F3 | Di Projects (arsip terbuka), klik tiap kategori filter termasuk kategori sekunder (mis. terapkan filter lalu pastikan proyek hasil filter sekunder ikut muncul). **Lulus bila** hanya proyek cocok yang tampil dan tombol aktif jelas (TC-PRJ-03, P0). | | ⬜ Lulus ⬜ Gagal | |
| F4 | Di Certifications, klik tiap filter grup. **Lulus bila** hanya sertifikat di grup itu yang tampil (TC-CRT-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| F5 | Tab ke tombol filter Projects dan Certifications; amati status tertekan. **Lulus bila** tombol aktif terbaca sebagai tertekan oleh teknologi bantu/atribut (mis. screen reader mengumumkan pressed) — bukan hanya warna yang membedakan (TC-A11Y-03, P1 — regresi QA-11). **Gagal bila** status hanya bisa dilihat dari warna. | | ⬜ Lulus ⬜ Gagal | |
| F6 | Di Projects, cari kata kunci judul dan teknologi (mis. `Laravel`), termasuk huruf besar-kecil acak. **Lulus bila** hasil cocok secara substring tanpa peka huruf besar-kecil (TC-PRJ-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| F7 | Di Certifications, cari nama sertifikat, issuer, dan satu tanggal/ID kredensial (mis. substring credential ID atau tahun berlaku). **Lulus bila** hasil cocok ditemukan (TC-CRT-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| F8 | Terapkan **filter + search sekaligus** (Projects lalu Certifications). **Lulus bila** hasilnya irisan keduanya (TC-PRJ-05/TC-CRT-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| F9 | Cari kata acak yang pasti tidak ada hasil (mis. `zzqqx`). **Lulus bila** tampil pesan "tidak ada hasil" yang jelas, bukan area kosong membingungkan (TC-PRJ-05, P0). | | ⬜ Lulus ⬜ Gagal | |
| F10 | Reset: pilih filter `ALL`/semua lalu kosongkan kotak search di kedua section. **Lulus bila** daftar arsip kembali penuh seperti awal (TC-PRJ-06, P1). | | ⬜ Lulus ⬜ Gagal | |
| F11 | Klik link live demo dan repo pada kartu/modal proyek (minimal 2 proyek berbeda). **Lulus bila** membuka tab baru ke URL yang benar untuk proyek itu, halaman tujuan termuat, tidak tertukar antarproyek (TC-PRJ-10, P0). | | ⬜ Lulus ⬜ Gagal | |
| F12 | Klik link dokumen asli pada modal/kartu sertifikat: minimal featured (AWS) + 2 sertifikat lain, termasuk satu yang path-nya memakai spasi. **Lulus bila** PDF terbuka di tab baru tanpa 404 (TC-CRT-06, P0). Idealnya ulangi untuk 21 PDF; catat yang belum sempat di kolom Catatan — jangan dianggap lulus. | | ⬜ Lulus ⬜ Gagal | |

## G. Contact & Clipboard

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| G1 | Izin clipboard normal: klik **Copy Email**, lalu tempel (Ctrl+V) ke aplikasi catatan/bar alamat. **Lulus bila** clipboard berisi tepat `novanda.arenta@gmail.com`, ikon berubah centang, toast sukses muncul lalu hilang ±2400ms (TC-CNT-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| G2 | Skenario izin **ditolak**: DevTools → Console, jalankan `navigator.clipboard.writeText = () => Promise.reject(new Error('denied'))`, lalu klik Copy Email. **Lulus bila** toast berbunyi **gagal** (pesan kesalahan), bukan sukses — dan tidak ada ikon centang sukses palsu (TC-CNT-02, P1 — regresi QA-04). **Gagal bila** tetap dilaporkan "tersalin". Reload halaman untuk mengembalikan fungsi clipboard asli. | | ⬜ Lulus ⬜ Gagal | |
| G3 | Klik baris email (mailto). **Lulus bila** aplikasi mail default terbuka dengan alamat tujuan `novanda.arenta@gmail.com` (TC-CNT-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| G4 | Klik kanal GitHub, LinkedIn, Instagram. **Lulus bila** tiap kanal membuka tab baru ke profil yang benar dan handle yang ditampilkan sama dengan tujuan URL (TC-CNT-04, P0). | | ⬜ Lulus ⬜ Gagal | |

## H. Reduced-Motion

Cara mengaktifkan: DevTools → Rendering → "Emulate CSS media feature `prefers-reduced-motion`" = `reduce` (dan/atau nyalakan Reduce Motion di OS), lalu reload.

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| H1 | Dengan reduced-motion ON, buka section Skills dan tunggu beberapa detik. **Lulus bila** marquee diam/tidak berjalan (TC-SKL-02/TC-EFX-02, P0). | | ⬜ Lulus ⬜ Gagal | |
| H2 | Dengan reduced-motion ON, amati background TerrainCanvas 5 detik. **Lulus bila** canvas diam/statis, tidak ada animasi mengalir yang dipaksa (TC-EFX-02, P0). | | ⬜ Lulus ⬜ Gagal | |
| H3 | Masih reduced-motion ON: **resize jendela** (seret tepi jendela / putar orientasi emulation). **Lulus bila** background tetap terisi gambar statis, tidak kosong/blank setelah resize (TC-EFX-03, P1 — regresi QA-07). **Gagal bila** latar menjadi kosong sampai ganti tema. | | ⬜ Lulus ⬜ Gagal | |
| H4 | Masih reduced-motion ON: gerakkan mouse melintasi area Hero. **Lulus bila** tilt 3D hero mati total (tidak miring/glare) (TC-HRO-02/TC-EFX-02, P1). Matikan emulasi setelah area ini selesai. | | ⬜ Lulus ⬜ Gagal | |

## I. Mobile 360px & Safari iOS

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|
| I1 | Atur viewport 360px (device emulation atau HP nyata), scroll penuh. **Lulus bila** layout 1 kolom, tabel/grid tidak overflow horizontal, teks tidak terpotong tak terjangkau (TC-RSP-01, P0). | | ⬜ Lulus ⬜ Gagal | |
| I2 | Di 360px, buka modal proyek dan modal sertifikat multi-halaman. **Lulus bila** panel pas layar (tidak terpotong, tidak lebih besar dari viewport) dan isi bisa di-scroll (TC-MOD-06/TC-CMP-02, P0). | | ⬜ Lulus ⬜ Gagal | |
| I3 | Di 360px, geser (scroll horizontal) deretan chip kategori Projects dan Certifications dengan sentuhan. **Lulus bila** chip bisa digeser lancar dan chip aktif terlihat (TC-RSP-02, P1). | | ⬜ Lulus ⬜ Gagal | |
| I4 | Di 360px (sentuh), buka-tutup drawer dan navigasi lewat drawer. **Lulus bila** semua teroperasikan sentuhan/jempol tanpa hover (TC-NAV-04, P0). | | ⬜ Lulus ⬜ Gagal | |
| I5 | Ketuk kotak search Projects/Certifications di mobile. **Lulus bila** keyboard muncul normal **tanpa zoom layar aneh**/layout rusak (TC-CMP-02, P0). **Gagal bila** browser mem-zoom halaman secara mengganggu saat fokus. | | ⬜ Lulus ⬜ Gagal | |
| I6 | **Bila ada Safari iOS nyata:** ulangi I2 (modal `dvh` pas layar), G1 (clipboard), dan scroll cepat di Safari iOS. **Lulus bila** modal pas layar, scroll tidak macet, copy email berfungsi atau gagal dengan anggun (TC-CMP-02, P0). Bila tidak ada perangkat iOS, tulis "Tidak dijalankan — tidak ada perangkat" di Catatan; **jangan** centang Lulus. | | ⬜ Lulus ⬜ Gagal | |

## J. Performa Kilat & Metadata Sosial

| ID | Langkah uji — kriteria lulus/gagal (ref QA_PLAN) | Cara mencatat | Browser/Perangkat | Hasil (Lulus/Gagal) | Catatan |
|---|---|---|---|---|---|
| J1 | Lighthouse **mobile**, satu kali jalan. | Tulis skor Perf/A11y/Best Practices/SEO persis apa adanya (bandingkan dengan ambang `docs/QA_PLAN.md` §5 bila perlu). Jangan mengarang skor. | | ⬜ Lulus ⬜ Gagal | Mode: Throttling … Skor: Perf=…/A11y=…/BP=…/SEO=… |
| J2 | Lighthouse **desktop**, satu kali jalan. | Idem J1 untuk kategori desktop. | | ⬜ Lulus ⬜ Gagal | Skor: Perf=…/A11y=…/BP=…/SEO=… |
| J3 | **Bila sempat:** tempel URL produksi ke OG/share debugger (mis. Facebook Sharing Debugger / LinkedIn Post Inspector). | **Lulus bila** pratinjau menampilkan title, description, dan gambar sosial yang benar (TC-SEO-01, P1). Bila belum sempat, tulis "belum dijalankan" di Catatan — jangan centang Lulus. | | ⬜ Lulus ⬜ Gagal | |

## Ringkasan Akhir Sesi (diisi setelah selesai)

| Item | Isian |
|---|---|
| Jumlah Lulus (dari total poin) | dari 58 poin |
| Jumlah Gagal | |
| Poin tidak sempat dijalankan (ID) | |
| Daftar ID yang Gagal (untuk dilaporkan sebagai defect) | |
| Skor Lighthouse mobile (J1) | Perf=… · A11y=… · BP=… · SEO=… |
| Skor Lighthouse desktop (J2) | Perf=… · A11y=… · BP=… · SEO=… |
| Keputusan tester | ⬜ Lanjut rilis ⬜ Perbaiki dulu poin Gagal ⬜ Lainnya: … |

> Poin yang Gagal sebaiknya dilaporkan dengan: ID poin + ID kasus TC, browser/perangkat, tema/bahasa/viewport, langkah reproduksi, hasil aktual vs diharapkan, dan screenshot bila ada (format mengikuti `docs/QA_PLAN.md` §8).
