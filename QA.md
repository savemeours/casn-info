# Pemeriksaan versi 5 · 3 Desember 2026

## Verifikasi pembaruan ruang kerja

Chromium 158 headless melalui Playwright, server HTTP lokal. Pemeriksaan sintaks `node --check app.js` lolos.

- Lebar 320, 390, 720, 860, 861, 1024, 1280, 1440 px: lebar dokumen sama dengan viewport; tidak ada overflow horizontal halaman.
- SLTA mengembalikan 1.562 formasi. Pencarian bernama disimpan, dipanggil kembali, dan bertahan setelah reload.
- Filter kuota minimum 2.600 menghasilkan satu formasi; kata kunci lokasi tidak ditemukan menghasilkan empty state. Nilai URL numerik negatif/tidak valid dibuang; batas penghasilan yang melampaui data menghasilkan nol hasil.
- Pilihan perbandingan dibatasi tiga. Modal menampilkan empat kolom termasuk kriteria, tertutup dengan Escape, pilihan bertahan setelah reload. Menghapus hingga tersisa satu menutup tabel dan meminta pilihan kedua.
- Tautan detail membuka formasi yang sama setelah navigasi ulang. Tautan pencarian menyimpan parameter pendidikan. Ekspor CSV menghasilkan berkas CASN-Info-Formasi.csv.
- Pada 390×844 px: filter native dialog membuka satu konten filter, pilihan BSSN menghasilkan dua formasi, tombol lihat hasil menutup dialog; favorit dan perbandingan dapat dibuka dari navigasi bawah. Berpindah ke 1280 px ketika filter terbuka menutup dialog dan memindahkan kontrol kembali ke sidebar.
- Detail ponsel berada di dalam viewport. Tema terang/gelap diperiksa dari screenshot; tidak ada page error selama pengujian.
- Seluruh 22 berkas logo tersedia dan sumber dicatat. Perubahan ini mempertahankan data sumber.

Belum diuji: ponsel fisik, keyboard virtual, pembaca layar, lembar berbagi sistem Android/iOS, dan printer. Emulasi lebar tidak membuktikan perilaku keyboard atau safe area perangkat fisik.

## Catatan pengujian versi 3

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
