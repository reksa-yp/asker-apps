# ASKER

Landing page untuk semua aplikasi buatan ASKER. Situs statis di https://asker.hdt-bersama.web.id/ lewat GitHub Pages.

## Mengubah isi

| Yang diubah | File |
|---|---|
| Aplikasi, harga, fitur, tombol, dan teks SEO | `apps.json` |
| Ketentuan, privasi, dan keamanan | `legal.json` |
| Isi halaman depan dan tanya jawab | `src/home.html` |
| Warna, ukuran, dan tata letak | `src/site.css` |
| Nomor WhatsApp | `assets/render.js` dan `build.mjs` |

Setelah mengubah file di atas, buat ulang halamannya dengan Node.js, lalu unggah semua hasilnya:

```
node build.mjs
```

Jangan mengubah `index.html`, `sitemap.xml`, atau isi folder tiap aplikasi secara langsung. Semuanya ditimpa saat dibuat ulang.

## Menambah aplikasi

1. Tambah satu data di `apps.json`. Salin data yang sudah ada, lalu ganti isinya, termasuk bagian `seo`.
2. Tambah dokumennya di `legal.json` dengan `id` yang sama.
3. Simpan logo dan gambar layarnya di `img/`, dan gambar pratinjau 1200x630 di `og/` dengan nama `id`-nya.
4. Isi `latar` dengan salah satu nama di `bg/`, misalnya `pos` atau `job`.
5. Jalankan `node build.mjs`.

`"demo": 1` menampilkan tombol **Minta demo** ke WhatsApp. Jangan menulis alamat demo aplikasi tersebut di repo ini, karena isinya bisa dibaca semua orang. IT Asset Management dikecualikan: demo dan unduhannya memang terbuka.

© 2026 ASKER. All rights reserved.
