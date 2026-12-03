# CASN Info 2026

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
