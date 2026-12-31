# Portofolio Reizal Putra

Homepage statis untuk portofolio software engineer dengan fokus backend. Dibangun dengan Astro 7, TypeScript strict, CSS lokal, dan font dari Fontsource.

## Pengembangan lokal

Gunakan Node.js 24 dan pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm exec astro dev --background
pnpm exec astro dev status
pnpm exec astro dev logs
pnpm exec astro dev stop
```

## Verifikasi produksi

```sh
pnpm check
pnpm build
pnpm preview
```

Astro menghasilkan situs statis di `dist/`. Data profil berada di `src/data/profile.ts`. Komponen di `src/components/` memakai token bersama dari `src/styles/tokens.css` dan ilustrasi dari `src/assets/art/`.

## Status

[Desktop 1440 px](review/home-1440.png) · [Mobile 390 px](review/home-390.png)

Profil, pengalaman dan proyek Bank Sehat Sejahtera bersumber dari CV dan portofolio proyek. Konfirmasi izin publikasi CV dan cek kontak sebelum rilis.

Ikuti [daftar tugas dan alur PR atau merge lokal](build_plan.md) untuk setiap fitur.

## CI/CD

[GitHub Actions](.github/workflows/ci-cd.yml) memeriksa PR ke `main`, push ke `main`, dan eksekusi manual. Job **Build** menginstal dependensi dari lockfile, menjalankan Astro check dan build, lalu memastikan HTML dan favicon tersedia. Pada push atau eksekusi manual di `main`, artefak `dist` disimpan selama tujuh hari.

### Aktivasi produksi

1. Hubungkan repo ke GitHub dan aktifkan Actions. Jadikan **Build** pemeriksaan wajib untuk PR ke `main` melalui aturan branch jika tersedia.
2. Buat proyek [Cloudflare Pages Direct Upload](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/) dengan branch produksi `main`. Hindari integrasi Git otomatis kedua agar satu perubahan hanya diterbitkan sekali.
3. Di GitHub Settings → Environments, buat `production` dan batasi deployment ke `main`. Tambahkan secret `CLOUDFLARE_API_TOKEN` dengan izin Cloudflare Pages Edit untuk akun tujuan. Tambahkan dua environment variables, `CLOUDFLARE_ACCOUNT_ID` dan `CLOUDFLARE_PAGES_PROJECT` (nama proyek persis).
4. Setelah konten siap tayang, buka Settings → Secrets and variables → Actions → Variables. Buat **repository variable** `DEPLOY_ENABLED` bernilai `true`. Flag ini dibaca sebelum job memasuki environment.
5. Pilih Actions → CI/CD → Run workflow pada `main`. Periksa URL produksi di log Wrangler. Push berikutnya ke `main` otomatis menerbitkan artefak yang lulus CI. PR tidak menjalankan job produksi.

Ubah `DEPLOY_ENABLED` menjadi `false` untuk menghentikan deployment berikutnya. Situs yang telah tayang tetap tersedia. Jika pindah ke VPS, pertahankan job build dan ganti job deploy dengan pengiriman artefak yang sama ke server.
