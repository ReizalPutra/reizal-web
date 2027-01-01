# RE:BUILD — Daftar tugas portofolio

Tujuan rilis pertama adalah membantu recruiter backend di Jabodetabek dan Indonesia memahami nama, peran target, proyek, dan cara menghubungi pemilik portofolio dalam lima detik. Gunakan bahasa Inggris untuk konten situs. Sebut .NET sebagai fokus belajar sampai ada proyek yang bisa diperiksa.

## Alur setiap fitur

1. Pilih satu tugas dan buat branch dari `main` terbaru. Gunakan nama branch di bawah. Perbaikan terpisah memakai `fix/<topik>`.
2. Kerjakan hanya ruang lingkup tugas. Periksa perubahan dengan `git diff`, jalankan `pnpm check`, `pnpm build`, dan uji kriteria tugas. Simpan screenshot desktop dan mobile jika UI berubah.
3. Tandai kriteria yang sudah terbukti, lalu commit perubahan terkait di branch tersebut. Gunakan pesan seperti `feat: add project collection`.
4. Jika remote tersedia dan publikasi diizinkan, buat satu PR ke `main` mengikuti [template](.github/pull_request_template.md). Tunggu pemeriksaan dan review yang diwajibkan sebelum merge.
5. Untuk repo lokal tanpa remote, setelah pengujian lulus dan review yang diminta selesai, jalankan `git switch main` lalu `git merge --no-ff <branch>`. Periksa `git status`. Jangan commit langsung ke `main`.

## T01 · Fondasi — `chore/portfolio-foundation`

- [x] Pertahankan Astro statis, TypeScript strict, pnpm lockfile, perintah check dan build.
- [x] Susun homepage dengan BaseLayout, navigasi, hero, kartu HRMS, profil, pengalaman, dan footer. Simpan data pribadi di `src/data/profile.ts`.
- [x] Gunakan token CSS, komponen Astro, SVG individual, dan font lokal. Bersihkan starter Astro, desain mentah, dan aset tak terpakai.
- [x] Dokumentasikan alur per fitur dan simpan [preview desktop](review/home-1440.png) serta [mobile](review/home-390.png).

## T02 · Review UI dan aksesibilitas — `feat/responsive-navigation`

- [x] Tinjau hero dan CTA di 320, 390, 768, 1024, dan 1440 px. Pastikan teks terbaca tanpa tumpang tindih dan tanpa scroll horizontal pada simulasi zoom 200% dengan lebar viewport setengah ukuran awal.
- [x] Pertahankan margin 20/40/80 px dan gap 16/20/24 px untuk mobile, tablet, dan desktop. Gunakan biru, hitam, putih dan aksen merah dari token.
- [x] Uji skip link, Tab, Enter, Escape, fokus, navigasi tanpa JavaScript, dan reduced motion. Periksa menu saat berpindah ukuran layar.
- [ ] Minta review visual dan uji pemahaman lima detik sebelum mengunci desain.

## T03 · Profil dan kontak — `feat/profile-contact`

- [x] Perbarui profil, keahlian, pendidikan, pengalaman, kontak dan kartu proyek bank berdasarkan kedua PDF.
- [ ] Konfirmasi izin publikasi CV yang memuat nomor telepon dan cek alamat LinkedIn.

- [ ] Konfirmasi nama sesuai CV, lokasi umum, peran, ketersediaan, kemampuan, serta tanggal dan tanggung jawab kerja.
- [ ] Tambahkan CV yang disetujui ke `public/cv.pdf`. Aktifkan Resume, email, GitHub, dan LinkedIn setelah masing-masing diverifikasi.
- [ ] Uji semua tautan. Hindari tautan kosong, sertifikasi belum selesai, dan metrik tanpa bukti.

## T04 · Koleksi proyek dan halaman detail — `feat/project-collection`

- [x] Definisikan koleksi Markdown di `src/content.config.ts` dengan glob untuk `src/content/projects/*.md`. Validasi title, summary, role, stack, order, featured, draft, dan URL opsional repo/demo. Default draft bernilai true.
- [x] Gunakan `getPublishedProjects()` di homepage dan `getStaticPaths()`. Saring draft dan urutkan menurut order lalu id. Tampilkan featured pertama selebar grid dan sisanya dua kolom di desktop atau satu di mobile.
- [x] Buat `src/pages/work/[id].astro` memakai entry.id, render(entry), dan CaseLayout. Navigasi kembali ke `/#work` harus berfungsi.
- [x] Uji entri sementara dalam status publik lalu draft. Pastikan kartu dan rute hilang dari build saat draft. Hapus entri uji.

## T05 · Studi kasus Bank Sehat Sejahtera — `feat/bank-case-study`

Bergantung pada T04 dan bukti proyek yang boleh dibagikan.

- [x] Fokuskan studi kasus pada company profile, katalog produk, simulasi kredit dan pembaruan konten. Sebut modul lain secara singkat.
- [x] Gunakan hanya screenshot halaman publik dari portofolio. Pastikan tidak ada data nasabah atau informasi internal.
- [ ] Konfirmasi konten sebelum publikasi.
- [x] Uji akses langsung ke `/work/bprss/`, navigasi kembali, serta repo atau demo jika tersedia.

## T06 · Metadata dan kesiapan rilis — `feat/release-metadata`

- [x] Pasang Google Tag Manager di BaseLayout melalui `feat/google-tag-manager` dan periksa hasil build.
- [x] Tambahkan title dan description tiap rute, Open Graph, halaman 404 dan navigasi kembali. Isi site dan canonical setelah URL produksi ditentukan. Buat sitemap tanpa draft.
- [x] Uji hasil `pnpm preview` untuk gambar, tautan, console, keyboard, zoom, dan navigasi browser. Catat kondisi Lighthouse mobile dengan target Performance ≥ 90 dan Accessibility ≥ 95.
  - Chromium lokal, lebar 195–1440 px, navigasi keyboard dan riwayat browser. Simulasi zoom 200% memakai setengah lebar viewport.
  - Lighthouse mobile lokal, GTM diblokir. Homepage 99/100 untuk performa dan 100/100 untuk aksesibilitas. Halaman proyek 100/100 untuk keduanya.
- [ ] Verifikasi tautan eksternal dan pengukuran produksi dengan GTM aktif.
- [ ] Pastikan profil akurat, satu studi kasus terverifikasi, CV dan kontak aktif, serta tidak ada placeholder publik.

## T07a · Pipeline CI/CD — `chore/portfolio-ci-cd`

- [x] Seragamkan nama workflow `CI/CD`, job `Build` dan `Deploy`, serta artefak `dist` di branch `chore/ci-naming`.

- [x] Periksa PR dan main dengan instalasi terkunci, Astro check, build, serta validasi HTML dan favicon.
- [x] Pisahkan job deployment Cloudflare Pages dari build. Batasi ke main dan gunakan artefak hasil CI.
- [x] Uji lokal dengan actionlint dan instalasi bersih. Dokumentasikan aktivasi di [README](README.md).

- [x] Rapikan README dan jelaskan setup Cloudflare Pages serta GitHub Actions di `docs/cloudflare-setup`.

## T07b · Publikasi — `chore/cloudflare-release`

- [ ] Hubungkan repo ke GitHub dan verifikasi CI pada PR pertama.
- [ ] Setelah T02–T06 selesai dan publikasi disetujui, konfigurasi Pages Direct Upload, environment production, dan variabel aktivasi sesuai README.
- [ ] Jalankan workflow di main, periksa URL produksi dari ponsel, lalu perbarui README dengan URL, screenshot dan keputusan teknis.

## Identitas MRP — `feat/brand-motion`

- [x] Terapkan logo, favicon, ikon perangkat, intro 700 ms, interaksi dan transisi halaman dari paket MRP.
- [x] Uji navigasi, reduced motion, serta tampilan desktop dan mobile.

- [x] Simpan panduan di `DESIGN.md` dan sesuaikan logo, grid hero, CTA serta navigasi aktif.

## Opsional setelah rilis

Pertimbangkan proyek kedua yang punya bukti. Tunda blog, CMS, login, database, filter, dan framework tambahan sampai ada kebutuhan nyata.

Panduan Astro tersedia di [AGENTS.md](AGENTS.md) dan [dokumentasi resmi](https://docs.astro.build/).
