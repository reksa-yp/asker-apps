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

Aplikasinya ada di `al-quran/app/` (versi browser sekaligus isi APK) dan kode Android-nya di `src/al-quran/android/`. Folder itu tidak disentuh `build.mjs`.

Untuk merilis versi baru:

1. Ubah `VERSI` dan tambah catatan di urutan teratas `CATATAN` dalam `al-quran/app/index.html`. Catatan ini tampil sebagai pop up setelah pengguna memperbarui.
2. Ubah `INTI` di `al-quran/app/sw.js`. Ubah `DATA` hanya kalau isi `data/` atau `fonts/` berubah.
3. Naikkan `versionCode` dan `versionName` di `src/al-quran/android/AndroidManifest.xml`.
4. Jalankan `src/al-quran/android/build.sh` (kebutuhannya tertulis di berkas itu) dengan kunci tanda tangan yang sama. Kunci berbeda membuat aplikasi lama tidak bisa diperbarui. Simpan hasilnya di `al-quran/app/unduh/Al-Quran-X.Y.apk`.
5. Isi `al-quran/app/versi.json` dengan versi, link APK, dan catatan yang sama. File inilah yang memunculkan pop up pembaruan di HP pengguna.
6. Samakan link dan bagian `baru` di `apps.json`, lalu jalankan `node build.mjs`.

Kunci tanda tangan (`.jks`) dan sandinya tidak boleh diunggah ke repo ini.

© 2026 ASKER. All rights reserved.
