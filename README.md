# Portofolio — Panduan Kustomisasi

Struktur file:
```
index.html      → semua konten & teks
css/style.css    → semua warna, font, layout
js/script.js     → efek mengetik, menu, animasi scroll
assets/          → foto profil, screenshot proyek, sertifikat (masih placeholder)
```

## 1. Ganti Teks
Buka `index.html`, cari teks seperti "Nama Kamu", "Nama Perusahaan", "Nama Proyek Satu", dll — tinggal timpa dengan data asli kamu. Semua ada di file itu, tidak tersebar di file lain.

## 2. Ganti Foto
Di folder `assets/` ada 6 gambar placeholder (SVG) yang jadi penanda posisi:
- `profile.svg` → foto profil kamu
- `project-1.svg`, `project-2.svg`, `project-3.svg` → screenshot tiap proyek
- `cert-1.svg`, `cert-2.svg` → foto/scan sertifikat

Cara paling gampang: simpan foto asli kamu dengan **nama file yang sama** (boleh format .jpg/.png, tinggal ubah juga ekstensi di `src="..."` pada `index.html`). Ukuran yang pas: foto profil persegi (misal 600x600px), screenshot proyek rasio 16:10, sertifikat rasio 7:5.

Mau nambah proyek/sertifikat lagi? Duplikasi blok `<article class="card card--project">` atau `card--cert` di `index.html`, lalu tambahkan gambarnya di `assets/`.

## 3. Ganti Link Sosial Media & Email
Cari bagian `<section id="kontak">` — ganti `mailto:nama@email.com` dan `href="#"` pada ikon GitHub/LinkedIn/Instagram dengan link asli kamu.

## 4. Ganti Warna
Semua warna diatur lewat "variabel" di paling atas `css/style.css` (bagian `:root`). Ubah nilai `--teal` dan `--blue` untuk ganti aksen warna, atau `--bg` untuk warna latar gelapnya.

## 5. Unduh CV
Tombol "Unduh CV" mengarah ke `assets/CV-NamaKamu.pdf` — taruh file PDF CV kamu di folder `assets/` dengan nama itu (atau ubah nama filenya di `index.html`).

## 6. Cara Membuka
Cukup buka `index.html` langsung di browser. Untuk deploy online, upload semua folder ini ke layanan gratis seperti GitHub Pages, Netlify, atau Vercel.
