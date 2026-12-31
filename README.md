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

HRMS masih berupa ilustrasi konsep. CV, kontak, dan riwayat kerja perlu diverifikasi sebelum rilis.

Ikuti [daftar tugas dan alur PR atau merge lokal](build_plan.md) untuk setiap fitur.
