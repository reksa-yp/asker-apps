# ASKER

Landing page untuk semua aplikasi buatan ASKER. Situs statis di https://asker.hdt-bersama.web.id/ lewat GitHub Pages.

## Mengubah isi

| Yang diubah | File |
|---|---|
| Aplikasi, harga, fitur, tombol, dan teks SEO | `apps.json` |
| Ketentuan, privasi, dan keamanan | `legal.json` |
| Isi halaman depan dan tanya jawab | `src/home.html` dan `src/home.en.html` |
| Halaman Tentang saya | `src/tentang.html` dan `src/tentang.en.html` |
| Terjemahan Inggris isi aplikasi dan dokumen | `src/en.json` |
| Terjemahan Inggris tombol dan pesan | `assets/en.js` |
| Warna, ukuran, dan tata letak | `src/site.css` |
| Nomor WhatsApp | `assets/render.js` dan `build.mjs` |

Setelah mengubah file di atas, buat ulang halamannya dengan Node.js, lalu unggah semua hasilnya:

```
node build.mjs
```

Jangan mengubah `index.html`, `sitemap.xml`, atau isi folder tiap aplikasi secara langsung. Semuanya ditimpa saat dibuat ulang.

## Unduhan, rating, dan ulasan

Jumlah unduhan dihitung dari GitHub Releases setiap 6 jam ke `unduhan.json` (`tools/unduhan.mjs`). Rating dan ulasan disimpan di server donasi dan ditampilkan oleh `assets/nilai.js`. Ulasan langsung tampil; balas atau hapus lewat ASKER Admin.

## Dua bahasa

Bahasa Indonesia di alamat utama, bahasa Inggris di `en/`. Setiap mengubah teks Indonesia, tambahkan terjemahannya di `src/en.json` dengan teks Indonesia yang persis sama sebagai kunci. `node build.mjs` akan menyebutkan teks yang belum diterjemahkan.

## Menambah aplikasi

1. Tambah satu data di `apps.json`. Salin data yang sudah ada, lalu ganti isinya, termasuk bagian `seo`.
2. Tambah dokumennya di `legal.json` dengan `id` yang sama.
3. Simpan logo dan gambar layarnya di `img/`, dan gambar pratinjau 1200x630 di `og/` dengan nama `id`-nya.
4. Isi `latar` dengan salah satu nama di `bg/`, misalnya `pos` atau `job`.
5. Jalankan `node build.mjs`.

`"demo": 1` menampilkan tombol **Minta demo** ke WhatsApp. Jangan menulis alamat demo aplikasi tersebut di repo ini, karena isinya bisa dibaca semua orang. PinaIT dikecualikan: demo dan unduhannya memang terbuka.

## Aplikasi Al-Quran

Aplikasinya ada di repo [Al-Quran](https://github.com/reksa-yp/Al-Quran) dan dibuka di https://quran.hdt-bersama.web.id/. Cara merilisnya tertulis di README repo itu.

Folder `al-quran/app/` di sini hanya mengalihkan alamat lama. `versi.json` dan APK di dalamnya jangan dihapus: aplikasi Android versi 2.0 memeriksa pembaruan dari alamat itu.

© 2026 ASKER. All rights reserved.
