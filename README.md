# CASN Info

Web pencarian formasi CASN 2026 untuk GitHub Pages. Dibangun dengan HTML, CSS, dan JavaScript tanpa dependensi.

## Fitur

- Filter jenjang, jurusan multi-pilih, instansi, jenis formasi, kata kunci, dan favorit.
- Urutkan berdasarkan kuota, estimasi penghasilan, atau nama jabatan.
- Detail pendidikan, penempatan, usia, deskripsi, serta persyaratan.
- Simpan favorit dan tema terang/gelap di browser.
- Ekspor seluruh hasil filter ke CSV; cetak/PDF hingga 1.000 hasil.
- Filter dapat dibagikan melalui URL.
- Layout responsif dengan tabel yang dapat digeser di ponsel.

## Publikasi

GitHub Settings → Pages → Deploy from a branch → main / (root).

## Sumber data dan batasan

Portal independen, bukan situs resmi BKN. Dataset merupakan salinan informasi publik pada situs referensi https://sscasn2026.debrians.dev/. Klaim sumber BKN dari situs referensi belum diverifikasi langsung. Selalu periksa https://sscasn.bkn.go.id/ dan pengumuman resmi instansi sebelum mendaftar. Snapshot memiliki waktu pengambilan; tidak ada sinkronisasi otomatis atau jaminan pendaftaran sedang dibuka.

`data.json` menyimpan kolom pada `fields`, kamus string pada `strings`, dan rekaman pada `rows`. Angka, boolean, serta daftar pendidikan/persyaratan dipertahankan; kolom teks menggunakan indeks kamus agar unduhan lebih kecil. Cakupan dan waktu sumber ditampilkan di tombol Tentang data. Formasi tanpa kualifikasi pendidikan dapat tidak tercakup.

Favorit dan tema hanya disimpan pada localStorage. Tidak ada login, pengumpulan NIK, kredensial, analitik, atau unggahan dokumen.

## Pengembangan

Jalankan server statis dari folder ini, misalnya `python -m http.server 8080`, lalu buka http://localhost:8080. `node --check app.js` memeriksa sintaks JavaScript.

Desain diimplementasikan ulang berdasarkan susunan dan fungsi referensi; kode aplikasi ditulis khusus untuk proyek ini.
