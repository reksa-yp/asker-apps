# ASKER

Landing page untuk semua aplikasi buatan ASKER. Situs statis, langsung jalan di GitHub Pages tanpa proses build.

## Mengubah isi

| Yang diubah | File |
|---|---|
| Daftar aplikasi, harga, fitur, tombol | `apps.json` |
| Ketentuan, privasi, dan keamanan tiap aplikasi | `legal.json` |
| Tampilan, tanya jawab, dan nomor WhatsApp | `index.html` |
| Gambar layar dan logo | `img/` |
| Gambar latar parallax | `bg/` |

## Menambah aplikasi

1. Tambah satu data di `apps.json`. Salin data yang sudah ada, lalu ganti isinya.
2. Tambah dokumennya di `legal.json` dengan `id` yang sama.
3. Simpan logo dan gambar layarnya di `img/`.
4. Isi `latar` dengan salah satu nama di `bg/`, misalnya `pos` atau `job`.

`"demo": 1` menampilkan tombol **Minta demo** ke WhatsApp. Jangan menulis alamat demo di repo ini, karena isinya bisa dibaca semua orang.

© 2026 ASKER. All rights reserved.
