# Pemeriksaan versi 3 · 3 Desember 2026

Diuji dengan Chromium (Playwright) pada 1280 px terang, 1280 px gelap, dan 390 px.

## Lolos

- `node --check app.js` tanpa galat; tidak ada galat konsol selama alur uji.
- Lebar scroll dokumen sama dengan lebar viewport pada 1280 px dan 390 px.
- Filter SLTA: 1.562 formasi. Kata kunci Pengaman: 4. Instansi Kementerian Agama: 2.319. Jurusan Bioinformatika: 93. Reset kembali ke 21.332.
- Simpan formasi dari detail, filter Hanya tersimpan, ekspor CSV, tombol Berikutnya, panel Tentang data.
- Filter ponsel terbuka dan tertutup; lencana jumlah filter muncul.
- Satu-satunya tautan `http` pada halaman: https://sscasn.bkn.go.id/. Tidak ada tautan kode sumber maupun situs referensi.

## Belum diperiksa

- Perangkat fisik, keyboard virtual, safe area, hasil cetak printer, dan pembacaan layar.
- Kontras warna diperiksa dengan perhitungan, belum dengan alat otomatis.
- Akurasi data terhadap BKN; `data.json` tidak diubah.
