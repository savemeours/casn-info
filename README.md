# CASN Info 2026

## Tata letak versi 6

Direktori dengan pembuka ringkas dan statistik inline. Desktop menempatkan filter di kiri dan informasi formasi/kuota/penghasilan di kanan. Pada lebar ≤1000 px filter menjadi dialog; pada ≤720 px formasi menjadi kartu dengan aksi sebaris dan navigasi bawah berikon.

Menu **Alat** memuat pencarian tersimpan, simpan pencarian, bagikan, CSV, dan cetak. Panel pencarian tersimpan tidak lagi mendahului hasil. Filter kuota/penghasilan ada di disclosure lanjutan. Lokasi lengkap dan semua kualifikasi tetap tersedia di detail. Penyimpanan lokal versi sebelumnya dipertahankan.

## Ruang kerja versi 5

- Bandingkan 2–3 formasi berdasarkan instansi, penempatan, kuota, penghasilan, usia, jenis, dan seluruh kualifikasi. Pilihan tetap tersedia setelah memuat ulang.
- Simpan hingga 6 kombinasi pencarian bernama, panggil kembali, atau hapus. Nama yang sama memperbarui pencarian sebelumnya.
- Filter kata kunci penempatan, kuota minimum, dan batas bawah nilai penghasilan tertinggi dalam data. Nilai penghasilan bukan jaminan gaji maupun keputusan kelayakan.
- Bagikan tautan pencarian dan tautan langsung ke detail formasi. Berbagi daftar favorit lokal sengaja dibatasi karena tidak tersedia di perangkat penerima.
- Desktop menggunakan filter samping dan baris formasi. Ponsel menggunakan kartu, dialog filter satu layar, dan navigasi bawah. Filter yang sama dipindahkan di DOM saat breakpoint 860 px berubah.
- Pencarian, pilihan perbandingan, dan favorit disimpan lokal melalui localStorage. Tidak ada akun, pengingat otomatis, atau sinkronisasi lintas perangkat.
- Perbandingan pada layar sempit digulir di dalam tabel; halaman utama tidak bergulir horizontal.

Portal pencarian formasi CASN independen. Bukan situs resmi BKN.

## Fitur

- Pencarian jabatan, lokasi, instansi, dan kode formasi (pintasan Ctrl K).
- Filter jenjang pendidikan, jurusan multi-pilih, semua jurusan, instansi, dan jenis formasi. Filter tersimpan di URL.
- Daftar formasi dengan kuota, penghasilan, dan kualifikasi; detail terbuka sebagai panel samping (lembar bawah di ponsel).
- Simpan formasi, urutkan, paginasi, ekspor CSV, dan cetak atau PDF (maksimal 1.000 hasil).
- Distribusi instansi mengikuti filter aktif.
- Tema terang dan gelap mengikuti pengaturan perangkat, dapat diganti manual.

## Data

`data.json` memuat `fields`, kamus `strings`, dan `rows`; teks disimpan sebagai indeks kamus untuk mengurangi ukuran. Data berupa salinan tersimpan dan belum diverifikasi langsung ke BKN. Formasi tanpa kualifikasi pendidikan tidak tercakup. Tidak ada sinkronisasi otomatis.

Seluruh tautan verifikasi mengarah ke https://sscasn.bkn.go.id/. Situs tidak meminta NIK, dokumen, atau kredensial SSCASN. Formasi tersimpan dan tema disimpan di localStorage perangkat pengguna (kunci `casn-info-saved` dan `casn-info-theme`).

## Menjalankan

HTML, CSS, dan JavaScript tanpa framework. Satu-satunya sumber eksternal adalah font Plus Jakarta Sans dari Google Fonts, dengan fallback font sistem.

```
python -m http.server 8080
node --check app.js
```

Untuk GitHub Pages, terbitkan dari cabang main, direktori root.

Arah desain: [DESIGN.md](DESIGN.md). Hasil pengujian: [QA.md](QA.md).
