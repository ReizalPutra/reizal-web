# Pengembangan dan deployment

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

Ikuti [daftar tugas dan alur PR atau merge lokal](build_plan.md) untuk setiap fitur.

## CI/CD

[GitHub Actions](.github/workflows/ci-cd.yml) memeriksa PR ke `main`, push ke `main`, dan eksekusi manual. Job **Build** menginstal dependensi dari lockfile, menjalankan Astro check dan build, lalu memastikan HTML dan favicon tersedia. Pada push atau eksekusi manual di `main`, artefak `dist` disimpan selama tujuh hari.

## Cloudflare Pages

GitHub Actions mengunggah hasil build dari `dist/` melalui [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/). Jika sudah punya proyek Direct Upload dengan branch produksi `main`, gunakan nama proyek tersebut dan lewati pembuatan proyek.

### 1. Buat proyek Pages

Jalankan perintah ini sekali. Ganti `reizal-web` jika nama sudah dipakai. Pilih akun Cloudflare tujuan saat login.

```sh
npx wrangler@4.177.0 login
npx wrangler@4.177.0 pages project create reizal-web --production-branch=main
npx wrangler@4.177.0 whoami
```

Catat **Account ID** dari akun yang dipilih. Di dashboard Cloudflare, buka **My Profile → API Tokens → Create Token → Create Custom Token**. Pilih izin **Account → Cloudflare Pages → Edit** dan batasi akses ke akun tujuan. [Panduan Cloudflare](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)

### 2. Konfigurasi GitHub

Di **Settings → Environments**, buat environment `production`. Batasi deployment ke branch `main`. Tambahkan token sebagai `CLOUDFLARE_API_TOKEN` di **Environment secrets**.

Di **Settings → Secrets and variables → Actions → Variables**, buat tiga repository variables.

| Nama | Nilai |
| --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID dari Wrangler |
| `CLOUDFLARE_PAGES_PROJECT` | Nama proyek Pages, misalnya `reizal-web` |
| `DEPLOY_ENABLED` | `false` selama persiapan, lalu `true` saat siap tayang |

### 3. Terbitkan situs

Setelah konten siap di `main`, ubah `DEPLOY_ENABLED` menjadi `true`. Buka **Actions → CI/CD → Run workflow**, pilih `main` dan jalankan workflow. Buka URL produksi di log **Deploy** dan periksa halaman.

Setiap push ke `main` berikutnya akan terbit setelah **Build** berhasil. PR hanya menjalankan **Build**. Untuk menjeda deployment berikutnya, ubah `DEPLOY_ENABLED` ke `false`. Situs yang sudah terbit tetap tersedia.
