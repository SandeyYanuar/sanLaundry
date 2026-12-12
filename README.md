# SanLaundry — Halaman Promosi

Halaman promosi satu halaman untuk SanLaundry, laundry kiloan Rp15.000/kg dengan layanan antar-jemput. Saat halaman digulir, adegan pembuka bercerita dalam empat babak: pakaian kusut masuk ke mesin cuci, dibilas air bersih, lalu kembali terlipat rapi. Semua tombol booking membuka WhatsApp dengan pesan yang sudah terisi.

**Lihat halamannya: [sanlaundry.newwie2801.workers.dev](https://sanlaundry.newwie2801.workers.dev)**

## Tangkapan layar

![Bagian atas halaman promosi SanLaundry](screenshots/halaman.jpg)

## Isi halaman

- Pembuka: cerita mesin cuci yang mengikuti gulir
- Layanan laundry kiloan dan harganya
- Cara kerja dalam empat langkah: pesan, dijemput, dicuci, diantar
- Tentang SanLaundry
- Alamat, jam buka, dan kontak WhatsApp

## Teknologi

HTML, CSS, dan JavaScript tanpa kerangka dan tanpa langkah build. Animasi pembuka berupa ilustrasi SVG yang digerakkan GSAP dan ScrollTrigger, dan tetap tampil diam bagi pengunjung yang mematikan animasi. Situsnya dipublikasikan lewat Cloudflare Workers sebagai aset statis dari folder `public/`.

## Mengubah isi

Nomor WhatsApp, pesan booking, alamat, jam buka, nomor telepon, dan teks bagian Tentang diatur di `public/js/config.js`; halaman menyesuaikan sendiri. Alamat dan jam buka masih berisi contoh dan perlu diganti sebelum tayang.

## Menjalankan

Tidak perlu instalasi. Buka `public/index.html` di browser, atau jalankan server statis apa pun dari folder `public/`:

```bash
npx serve public
```

Untuk mempublikasikan ke Cloudflare:

```bash
npx wrangler deploy
```

## Struktur

```
public/
  index.html      halaman promosi
  css/style.css   gaya halaman
  js/config.js    isi yang bisa diganti: WhatsApp, alamat, jam buka, teks Tentang
  js/main.js      mengisi halaman dari config dan animasi muncul saat digulir
  js/hero.js      animasi pembuka empat babak
wrangler.jsonc    pengaturan Cloudflare Workers
```
