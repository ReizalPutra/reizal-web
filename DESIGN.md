# REIZAL.DEV — RE:BUILD

> **Panduan desain untuk portofolio personal MRP · Astro · Balanced Editorial**
>
> Pengunjung harus bisa mengenali nama, peran, dan jalan menuju proyek dalam lima detik. Gunakan energi poster pada halaman pembuka, lalu beri ruang untuk membaca bukti kerja.

Simpan dokumen ini di akar repositori, sejajar dengan `astro.config.mjs`. Baca sebelum membuat atau mengubah halaman, komponen, aset, dan animasi. Dokumen ini menetapkan arah desain; ia bukan tema yang otomatis mengubah tampilan situs.

## 1. Keputusan utama

| Pertanyaan | Keputusan |
|---|---|
| Siapa pembacanya? | Perekrut yang memindai cepat dan engineer yang ingin memeriksa cara kerja proyek. |
| Apa yang harus terlihat dulu? | Nama, peran, satu kalimat spesifik, dan aksi **Lihat proyek**. CV menjadi aksi kedua bila berkasnya sudah siap. |
| Apa ciri visualnya? | Monogram MRP, biru terang, judul rapat, potongan diagonal, dan satu aksen merah. |
| Apa yang tidak boleh bergantung pada animasi? | Identitas, navigasi, isi proyek, bukti, CV, dan kontak. |
| Apa yang menang saat aturan bertabrakan? | Kebenaran isi → aksesibilitas → keterbacaan → konsistensi → efek visual. |

**Balanced Editorial** berarti judul punya daya tarik poster, sedangkan isi mengikuti struktur artikel teknis. Ambil inspirasi abstrak dari kontras, ritme, dan bidang diagonal Persona 3 Reload. Jangan menyalin karakter, aset, musik, logo, komposisi layar, atau menu game. Pengunjung tidak perlu memahami referensinya untuk memakai situs.

### Aturan untuk desainer dan agen coding

1. Pertahankan satu fokus di setiap bagian. Jika menghilangkan ornamen membuat judul lebih mudah dibaca, hapus ornamennya.
2. Gunakan **MRP** sebagai satu-satunya logo utama. Dua garis miring dari kit awal menjadi pemisah dekoratif, bukan logo kedua. **RE:BUILD** adalah konsep edisi, bukan pengganti nama orang.
3. Gunakan token yang sudah ada. Jangan membuat palet, durasi, font, atau gaya tombol baru untuk satu halaman.
4. Mulai dengan HTML semantik dan CSS. Tambahkan interaksi hanya jika membantu orang menemukan atau memahami karya.
5. Jangan mengarang jabatan, angka performa, testimoni, status ketersediaan, atau tautan. Bedakan prototipe, eksperimen, dan pekerjaan produksi.
6. Bila dokumen lama berbeda: **kit MRP** menentukan logo dan perilaku komponen yang tersedia; **token RE:BUILD** menentukan fondasi; dokumen ini menentukan cara memadukannya.

## 2. Komposisi halaman

### Beranda · `/`

| Urutan | Isi dan tindakan | Tata letak |
|---|---|---|
| Header | MRP → beranda. Proyek, Tentang, Pengalaman, Kontak. | Logo kiri, tautan kanan. Pada layar kecil, ganti daftar dengan tombol Menu berlabel. |
| Hero | Satu H1 untuk nama. Peran, kalimat pendek tentang pekerjaan, Lihat proyek, lalu CV. | Blue dengan teks Ink. Nama dominan di kiri, satu ilustrasi sistem orisinal di kanan. Tidak ada layar pemuatan. |
| Proyek · `#work` | Satu proyek utama dan maksimal dua proyek pendukung. | Ink dengan teks Paper. Utama selebar kontainer, dua sisanya sejajar jika muat. |
| Tentang · `#about` | Profil singkat dan kemampuan yang dikaitkan ke contoh kerja. | Paper dengan teks Ink. Dua kolom: narasi dan bukti. Jangan gunakan grafik persentase skill. |
| Pengalaman · `#experience` | Peran, institusi, periode, kontribusi yang dapat diverifikasi. | Baris dengan garis pembatas. Tanggal dan peran selalu terbaca; rincian boleh dilipat. |
| Kontak · `#contact` | Email utama, GitHub, LinkedIn, kembali ke atas. | Blue dengan teks Ink. Tautan tertulis jelas, bukan sekadar deretan ikon. |

**Contoh batas konten hero** — gunakan sebagai draf, bukan klaim final:

```text
MRP                                      Proyek   Tentang   Pengalaman   Kontak
─────────────────────────────────────────────────────────────────────────────
REIZAL                           │
PUTRA                            │    Ilustrasi susunan lapisan sistem
Software Engineer · Backend      │    dengan satu arah diagonal
[Kalimat tentang fokus kerja]    │
[Lihat proyek →]   [Unduh CV ↓]  │
─────────────────────────────────────────────────────────────────────────────
Proyek pilihan
```

Gunakan nama tampilan yang telah disetujui. Jika nama panjang, pecah di spasi antarbagian nama, bukan di tengah kata. Hilangkan tombol CV jika berkas belum tersedia. Jika fokus .NET masih dalam tahap belajar, jelaskan sebagai fokus belajar, bukan pengalaman profesional.

### Studi kasus · `/work/[slug]`

Kembalikan pengunjung ke daftar proyek melalui tautan yang jelas. Urutan baca:

1. Judul, konteks masalah, status, peran pribadi, dan ruang lingkup.
2. Satu gambar yang membuktikan alur, disertai keterangan singkat.
3. Masalah → kendala → keputusan teknis → alternatif yang tidak dipilih.
4. Diagram alur, pengujian, hasil yang bisa diperiksa, batasan, dan pelajaran.
5. Repositori atau demo yang valid, proyek berikutnya jika ada, lalu kontak.

**Contoh kurasi:** HRMS dapat menjadi proyek utama bila bukti tersedia. Tunjukkan alur izin akses dan satu skenario pengujian yang benar-benar dijalankan. Infrastructure Lab atau Rental Management dapat menjadi pendukung bila materinya siap. Jangan menerbitkan rute kosong, data pegawai, alamat jaringan internal, konfigurasi rahasia, atau screenshot sistem kantor tanpa izin.

Halaman studi kasus memakai bidang Paper dan lebar teks sekitar **64ch**. Gunakan diagonal untuk pergantian konteks, bukan di belakang paragraf, tabel, diagram, atau kode.

## 3. Identitas MRP dan aset

| Kebutuhan | Varian | Ukuran dan aturan |
|---|---|---|
| Header terang atau biru | `mrp-wide-ink.svg` | 106 px bawaan, minimal 84 px. |
| Header gelap | `mrp-wide-paper.svg` | 96–120 px. Jangan gunakan versi Ink di atas Ink. |
| Logo dengan nama situs | `mrp-signature-ink.svg` | 220–320 px, minimal 180 px. Hindari saat nama sudah dominan di dekatnya. |
| Ruang persegi | `mrp-stack-ink.svg` | Minimal 40 px. M di atas, R dan P di bawah. |
| Profil | `mrp-avatar-blue.svg` | Rasio 1:1. Periksa potongan lingkaran sebelum unggah. |
| Tab | `favicon.svg` dan `favicon.ico` | Statis. Gunakan versi mikro 16/32 px, bukan logo mendatar yang diperkecil. |
| Intro opsional | `MrpIntro.astro` | Hanya pada Ink, sekali, tidak menggantikan H1. |

- Jaga ruang kosong minimal ¼ tinggi logo mendatar atau ⅛ sisi monogram. Jangan mengubah rasio, kemiringan 12°, lubang huruf, atau segitiga pada P.
- Nama warna berkas menunjukkan **warna huruf**. Gunakan `mono` untuk cetak satu warna dan `white` bila dibutuhkan di bidang gelap.
- Ikon bergaris 2 px pada kanvas 24 × 24. Satu keluarga ikon per halaman. Ikon dekoratif memakai `aria-hidden="true"` atau `alt=""`; kontrol tanpa teks diberi nama aksesibel.
- Gunakan diagram, screenshot tersanitasi, atau ilustrasi struktur berlapis yang menjelaskan proyek. Satu motif utama per bagian. Titik raster dan garis bantu hanya di ruang kosong.
- Jangan menempatkan judul di atas area gambar yang ramai. Jangan menggunakan logo sebagai pola berulang atau watermark di belakang tulisan.

## 4. Warna dan kontras

Gunakan nama peran untuk komponen, misalnya `--rb-surface-brand` atau `--rb-text-primary`. Token dasar memakai awalan `--rb-color-*`; kit logo memiliki alias `--mrp-*`. Nilai heksadesimal di bawah adalah acuan untuk audit, bukan alasan menduplikasi warna di setiap komponen.

| Token | Nilai | Fungsi | Pasangan teks yang dianjurkan |
|---|---|---|---|
| Blue | #00A3E0 | Hero, kontak, fokus di bidang gelap | Ink di atas Blue |
| Ink | #080B10 | Judul, navigasi, bagian proyek, aksi utama hero | Paper atau Muted di atas Ink |
| Paper | #F4F7FA | Profil, artikel, area baca | Ink atau Deep di atas Paper |
| Red | #DF1029 | Potongan P dan aksen kecil | Bukan teks kecil di Blue atau Ink |
| Deep | #24496D | Keterangan, panel diagram, fokus di Paper | Paper di atas Deep |
| Muted | #A7B5C2 | Metadata pada bidang gelap | Muted hanya di atas Ink untuk teks kecil |

**Rasio kontras pasangan warna solid**, dihitung dari palet tanpa overlay:

| Pasangan | Rasio | Keputusan |
|---|---:|---|
| Ink / Paper | 18,33:1 | Judul dan paragraf |
| Muted / Ink | 9,41:1 | Metadata di area proyek |
| Deep / Paper | 8,69:1 | Teks sekunder |
| Ink / Blue | 6,86:1 | Hero, tombol dan footer |
| Paper / Blue | 2,67:1 | Jangan dipakai untuk tulisan atau indikator penting |
| Red / Blue | 1,72:1 | Ornamen saja; jangan dipakai untuk status atau fokus |

Target proyek: minimal **4,5:1** untuk teks biasa, **3:1** untuk teks besar dan indikator penting. Periksa latar aktual setelah hover, transparansi, dan perubahan tema. Di atas Blue, gunakan outline Ink; pada panel kompleks pakai dua lapis Paper dan Ink. Jangan mengandalkan warna saja.

Rasio awal 55:30:12:3 (Blue, Ink, Paper, Red) hanya untuk eksplorasi poster. Jangan memaksanya pada artikel. Permukaan terang dan gelap berubah mengikuti bagian; tidak ada tema alternatif otomatis pada versi pertama.

## 5. Tipografi

- **Unbounded** untuk nama atau frasa poster. Maksimal dua baris yang dirancang sengaja pada desktop; utamakan keterbacaan di ponsel.
- **Space Grotesk** untuk peran, judul isi, tombol, dan paragraf. Hindari huruf kapital penuh untuk paragraf.
- **JetBrains Mono** untuk metadata seperti tahun, peran teknis, dan nama teknologi. Jangan menata seluruh artikel sebagai kode.

| Gaya | Bobot | Ponsel / tablet / desktop (px) | Tinggi baris | Jarak huruf |
|---|---:|---:|---:|---:|
| display-xl | 900 | 56 / 80 / 128 | 0,97 | −0,04em |
| display-l | 800 | 44 / 64 / 96 | 1,00 | −0,03em |
| h1 | 700 | 36 / 48 / 64 | 1,08 | −0,03em |
| h2 | 700 | 28 / 36 / 48 | 1,12 | −0,02em |
| h3 | 600 | 24 / 28 / 32 | 1,18 | −0,02em |
| body-l | 400 | 18 / 18 / 20 | 1,45 | 0 |
| body-m | 400 | 16 / 16 / 16 | 1,50 | 0 |
| label | 500 | 12 / 13 / 14 | 1,30 | +0,01em |
| meta | 500 | 12 / 12 / 12 | 1,35 | +0,02em |

Gaya visual terpisah dari semantik: nama dapat berupa elemen `h1` dengan gaya `display-xl`. Gunakan satu H1, H2 untuk bagian, H3 untuk judul proyek. Teks dekoratif duplikat tidak boleh dibaca dua kali oleh pembaca layar. Paragraf 54–72 karakter per baris, jarak 16–24 px. Sediakan font pengganti sistem dan jangan menunggu font untuk menampilkan teks.

## 6. Grid dan responsivitas

| Rentang | Kolom | Margin minimum | Gutter | Komposisi |
|---|---:|---:|---:|---|
| < 768 px | 4 | 20 px | 16 px | Teks → aksi → ilustrasi. Satu proyek per baris. |
| 768–1439 px | 8 | 40 px | 20 px | Hero 5 + 3. Proyek pendukung 4 + 4. |
| ≥ 1440 px | 12 | 80 px | 24 px | Hero 7 + 5. Proyek utama: teks 5, media 7. Pendukung 6 + 6. |

Lebar isi maksimum **1280 px**. Margin boleh bertambah di layar lebar. Ukuran referensi desain: 390, 768 dan 1440 px. Bila teks tidak muat, turunkan jumlah kolom lebih awal. Jangan memaksa tinggi hero satu layar atau mengunci tinggi kartu.

- Jarak: 0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 px. Pakai 8–16 untuk satu kelompok, 20–32 antarblok, 48–128 antarbagian.
- Radius 0 untuk panel dan tombol, 4 px untuk detail kecil. Garis 1 px untuk pemisah, 2 px untuk penekanan. Hindari kartu membulat pada setiap blok.
- Gunakan satu arah diagonal per adegan: 8° tenang, 15° dominan, 30° hanya untuk potongan kecil. Sudut 12° khusus identitas MRP. Teks dan area klik tetap horizontal. Potong lapisan hias, jangan memotong kontrol beserta garis fokusnya.
- Kartu memakai rasio media 5:3. Di ponsel, gambar muncul sebelum judul kartu, tetapi sesudah teks dan aksi hero. Diagram horizontal menjadi urutan vertikal. Tabel lebar dan blok kode boleh digulir di dalam wadah sendiri.

### Contoh grid global

Contoh ini mengasumsikan token fondasi sudah dimuat. Kelas anak memilih rentang kolom sesuai kebutuhan; jangan membuat semua bagian selalu terbagi dua.

```css
*, *::before, *::after { box-sizing: border-box; }
.rb-grid {
  width: min(1280px, calc(100% - 2 * var(--rb-margin)));
  margin-inline: auto;
  display: grid;
  grid-template-columns: repeat(var(--rb-columns), minmax(0, 1fr));
  gap: var(--rb-gutter);
}
.rb-grid > * { min-inline-size: 0; grid-column: 1 / -1; }
@media (min-width: 768px) {
  .rb-grid > .hero-copy { grid-column: 1 / span 5; }
  .rb-grid > .hero-art  { grid-column: 6 / -1; }
}
@media (min-width: 1440px) {
  .rb-grid > .hero-copy { grid-column: 1 / span 7; }
  .rb-grid > .hero-art  { grid-column: 8 / -1; }
}
```

## 7. Komponen dan perilaku

### Header dan navigasi

- Tautan pertama saat Tab adalah **Lewati ke konten** menuju `#main`. Bungkus logo statis dalam tautan berlabel “Beranda”. Logo bukan judul kedua.
- Item aktif memakai garis bawah dan `aria-current="page"` untuk halaman, atau `aria-current="location"` untuk bagian yang benar-benar aktif. Tambahkan selector untuk `location` bila memakai navigasi per bagian; CSS kit menargetkan `page`.
- Gunakan `details.mrp-menu` dan `summary` berlabel Menu untuk navigasi sederhana. Jika memakai dialog modal, Escape menutup, fokus tetap di dalam saat terbuka dan kembali ke pemicu saat tutup.
- Jika header melekat, sediakan jarak gulir pada target anker dan pastikan judul serta fokus keyboard tidak tertutup.

### Aksi

| Permukaan | Aksi utama | Aksi sekunder |
|---|---|---|
| Blue | Ink dengan teks Paper | Tautan Ink bergaris bawah |
| Ink | Blue dengan teks Ink | Tautan Paper dan panah |
| Paper | Ink dengan teks Paper | Tautan Deep bergaris bawah |

Gunakan satu aksi utama per kelompok. Tinggi CTA target 52 px, minimum 48 px; sasaran sentuh minimum 44 × 44 px. Tombol boleh bertumpuk dan selebar kontainer di layar kecil. Aksi yang memindahkan lokasi memakai tautan; aksi lokal memakai tombol. Hindari “Klik di sini” dan tautan ke `#` tanpa tujuan.

**Pengecualian penting:** `.mrp-cta` bawaan berwarna biru. Pada hero biru gunakan modifier kontras berikut setelah CSS kit. Garis fokus harus tetap terlihat tanpa hover.

```css
.on-brand .mrp-cta:not(:disabled) {
  min-height: 52px;
  color: var(--mrp-paper);
  background: var(--mrp-ink);
  border-color: var(--mrp-ink);
}
.on-brand .mrp-cta:not(:disabled):is(:hover, :focus-visible) {
  color: var(--mrp-ink);
  background: var(--mrp-paper);
}
.on-brand :is(a, button, summary):focus-visible {
  outline: 3px solid var(--mrp-ink);
  outline-offset: 5px;
}
```

### Proyek, pengalaman, dan kontak

- **ProjectFeatured**: judul, masalah satu kalimat, kontribusi, maksimal empat teknologi inti, media, dan satu tindakan “Baca studi kasus”. Pada Ink, gunakan teks Paper dan metadata Muted.
- **ProjectCard**: satu tujuan. Jika seluruh kartu adalah tautan, jangan memasukkan tombol atau tautan lain di dalamnya. Tempatkan tautan repositori terpisah di luar kartu atau pada halaman detail.
- **Tag**: label teknologi bukan tombol kecuali benar-benar memfilter. Tampilkan teks alih-alih angka penguasaan.
- **ExperienceRow**: gunakan `details/summary` bila perlu. Ringkasan tetap bermakna saat tertutup. Untuk panel kustom, sinkronkan `aria-expanded` dan `aria-controls`.
- **Kontak**: tautan email dapat digunakan tanpa JavaScript. Salin alamat hanya sebagai tambahan. Tampilkan “Alamat disalin” pada `role="status"` setelah salin berhasil. Bila gagal, alamat tetap dapat dipilih.
- **Keadaan kosong atau gagal**: sembunyikan bagian yang belum punya materi saat build dan hapus tautan menunya. Jika gambar gagal, pertahankan ukuran, judul, dan tautan. Halaman 404 menyediakan jalan ke beranda dan proyek.

## 8. Animasi dan transisi

Gerak menunjukkan hubungan antarelemen. Tidak ada preloader, musik otomatis, kursor pengganti, pengambilalihan scroll, atau efek glitch berulang. Favicon dan logo header selalu diam.

| Token | Waktu | Penerapan |
|---|---:|---|
| instant | 100 ms | Aksi ditekan turun 2 px, lalu kembali. |
| fast | 180 ms | Garis navigasi, menu sederhana, kartu naik 4 px, panah maju 6 px. |
| normal | 300 ms | Isi sekunder naik 12 px atau 8 px pada ponsel; transisi antardokumen. |
| slow | 500 ms | Judul bergeser dari kiri 20 px **atau** satu ilustrasi masuk. |
| hero | 700 ms | Durasi lengkap logo, tidak termasuk waktu menunggu buatan. |
| stagger | 60 ms | Jeda awal maksimal empat elemen. Navigasi dan kontak tidak ikut antre. |

Kurva masuk `cubic-bezier(.16,1,.3,1)`; respons biasa `cubic-bezier(.2,0,0,1)`; keluar `cubic-bezier(.7,0,.84,0)`. Gunakan token `--mrp-enter`, `--mrp-standard`, dan `--mrp-exit`.

**Pilih satu pembuka.** Default: navbar statis dan judul masuk singkat. Alternatif: logo animasi pada bidang Ink dan judul statis. Huruf M/R/P mulai pada 0/60/120 ms, masing-masing selama 500 ms. Segitiga masuk pada 520 ms selama 180 ms. Semua selesai pada 700 ms. Jangan menahan navigasi atau mengulang logo setiap kembali ke bagian atas.

**Perpindahan halaman:** sapuan diagonal 300 ms dari kiri hanya untuk navigasi internal antardokumen. Jangan memutar sapuan untuk tautan anker, membuka menu, mengunduh CV, atau mengirim email. Tanpa dukungan transisi, gunakan perpindahan HTML biasa. Jangan menambah transisi keluar 180 ms dari prototipe lama di depan sapuan baru.

**Gerak minimal:** bila sistem memilih `prefers-reduced-motion: reduce` atau root memiliki `data-mrp-reduce`, tampilkan keadaan akhir langsung. Pertahankan outline, garis bawah, dan perubahan status. Gunakan komponen inline atau logo statis untuk pilihan internal; SVG eksternal dalam `img` tidak mewarisi atribut root. Jangan memaksa mode gerak penuh saat sistem meminta pengurangan.

## 9. Penerapan dalam proyek Astro

Struktur berikut adalah **target proyek**, bukan daftar berkas yang disertakan dalam dokumen ini. Gunakan kit MRP dan fondasi RE:BUILD yang sudah ada. Tidak perlu mengimpor layer Figma atau FigCraft.

```text
DESIGN.md
public/
  brand/                         # logo, ikon, pola
  favicon.svg, favicon.ico, …     # salin aset publik dan manifest dari kit
src/
  layouts/Base.astro
  pages/index.astro
  pages/work/[slug].astro
  components/mrp/                # BrandHead, MrpLogo, MrpIntro dari kit
  components/portfolio/          # SiteHeader, Hero, ProjectCard, Contact, …
  styles/
    tokens.css                   # fondasi RE:BUILD
    mrp-tokens.css               # alias dan nilai cadangan
    mrp.css                      # interaksi komponen
    mrp-pages.css                # opsional, lintas halaman
    global.css                   # grid, tipografi, variasi kontras
  content/work/                  # materi proyek terverifikasi
```

**Urutan integrasi**

1. Salin aset dan komponen kit tanpa menimpa berkas proyek yang sudah ada. Pastikan ikon dan manifest tidak terdaftar dua kali.
2. Muat `tokens.css` dari fondasi. `BrandHead.astro` mengimpor `mrp.css` yang memuat `mrp-tokens.css`. Muat aturan variasi proyek sesudahnya. Jika hanya memasang kit logo, tambahkan sendiri token grid, spasi, dan tipografi dari bagian 5–6; kit gerak saja tidak menyediakannya.
3. Mulai dengan halaman statis dan tautan biasa. Pakai koleksi konten untuk studi kasus, dengan kolom judul, slug, ringkasan, peran, status, bukti, gambar beserta alt, dan tautan opsional. Jangan membuat rute publik untuk draf.
4. Jika memakai transisi lintas dokumen, muat `mrp-pages.css` setelah gaya dasar pada kedua halaman. Jangan menggabungkan dua pengendali transisi. Navigasi utama tetap bekerja tanpa JavaScript.
5. Pertahankan komponen statis untuk identitas dan konten. Batasi JavaScript pada perilaku yang memerlukannya. Tetapkan ukuran gambar sebelum dimuat; jangan menunda media utama. Video demonstrasi dan master ekspor bukan aset yang dimuat beranda.
6. Verifikasi nama tampilan, peran, domain, CV, dan gambar sosial 1200 × 630. Aktifkan gambar sosial hanya setelah semuanya konsisten. Nama yang tertulis sebagai jalur di dalam SVG tidak ikut berubah ketika metadata diubah.

Contoh penggunaan untuk `src/layouts/Base.astro` (potongan, bukan layout lengkap):

```astro
---
import BrandHead from '../components/mrp/BrandHead.astro';
import MrpLogo from '../components/mrp/MrpLogo.astro';
const home = import.meta.env.BASE_URL.replace(/\/?$/, '/');
---
<!-- Di head, setelah judul dan metadata dasar -->
<BrandHead social={false} />

<!-- Di dalam header berwarna Blue -->
<a class="mrp-logo-link" href={home} aria-label="Beranda">
  <MrpLogo variant="wide" tone="ink" width={106} alt="" />
</a>
<a class="mrp-nav" href={home + '#work'}>Proyek</a>

<!-- Di dalam hero dengan class on-brand -->
<a class="mrp-cta" href="#work">
  Lihat proyek <span aria-hidden="true" class="mrp-arrow">→</span>
</a>
```

## 10. Kriteria selesai

Sebuah perubahan diterima jika hasilnya masih dapat dipakai saat dekorasi, animasi, dan JavaScript dimatikan.

- [ ] **Lima detik:** orang lain dapat menyebut nama, peran, dan cara melihat proyek tanpa petunjuk.
- [ ] **Konten:** setiap klaim memiliki dasar, tidak ada tombol palsu, data pribadi proyek sudah disamarkan, dan CV serta tautan tujuan dapat dibuka.
- [ ] **Responsif:** cek 320, 390, 768, 1024, dan 1440 px serta zoom 200%. Tidak ada scroll horizontal halaman, judul terpotong, atau fokus tersembunyi.
- [ ] **Keyboard:** lewati navigasi, masuk ke menu, pilih proyek, kembali, buka pengalaman, dan hubungi pemilik. Tab mengikuti urutan baca. Dialog dapat ditutup dengan Escape dan mengembalikan fokus.
- [ ] **Sentuh:** aksi tidak bergantung pada hover. Tombol dan menu tetap dapat dijangkau.
- [ ] **Gerak minimal:** logo langsung lengkap, panah tidak bergeser, kartu tidak naik, tidak ada sapuan halaman. Tautan tetap berfungsi tanpa JavaScript.
- [ ] **Identitas:** uji tab pada 16/32 px, header terang dan gelap, avatar lingkaran, dan gambar berbagi. Tidak ada logo kedua yang bersaing dengan MRP.
- [ ] **Produksi:** build dan preview proyek berhasil; periksa halaman detail, refresh langsung, kembali, rute 404, dan aset dari subfolder. Tidak ada URL kosong, duplikasi metadata, atau pergeseran besar saat font dan gambar dimuat.

**Urutan pengerjaan:** header + hero statis → satu proyek dengan bukti dan halaman detail → pengalaman + kontak → tampilan ponsel dan keyboard → animasi → pemeriksaan akhir. Jika waktu terbatas, terbitkan versi statis yang lengkap sebelum menambah efek.
