# Pemeriksaan versi 2 · 3 Desember 2026

## Hasil uji

- PASS: `node --check app.js` dan `git diff --check`.
- PASS: seluruh ID DOM yang dipakai JavaScript tersedia dan tidak ganda.
- PASS: browser desktop 1363 px, iframe 390 px (layout 375 px setelah scrollbar) dan 768 px (layout 753 px). Lebar scroll dokumen sama dengan lebar layout pada dua iframe; tidak ditemukan elemen keluar viewport tablet.
- PASS: tema terang/gelap diperiksa; toggle ponsel bekerja.
- PASS: filter SLTA menghasilkan 1.562 formasi; kata kunci Pengaman menghasilkan 4 formasi; jenis disabilitas menghasilkan 421 formasi; Kementerian Agama menghasilkan 2.319 formasi.
- PASS: jurusan multi-pilih, hapus jurusan, sertakan semua jurusan, hapus filter chip, reset utama, dan reset dari hasil kosong diklik.
- PASS: urutan kuota, penghasilan, nama; 50 hasil per halaman; berikutnya menampilkan 51–100; tombol sebelumnya bekerja.
- PASS: daftar instansi diperluas ke 22, diperkecil ke enam, dan dipakai menyaring pencarian.
- PASS: detail melalui judul kartu; simpan/hapus favorit, filter favorit, salin ringkasan, tutup melalui Escape dan tombol tutup. Data tersimpan lama tetap terbaca dengan kunci yang sama.
- PASS: ekspor menghasilkan unduhan CSV. Cetak dipanggil pada empat hasil, lalu daftar kembali ke pagination.
- PASS: Ctrl+K memfokuskan `query`. Dialog native menyediakan fokus modal dan Escape. Outline fokus didefinisikan untuk seluruh kontrol.
- PASS: loading terlihat saat memuat. Hasil kosong menyediakan reset. Halaman QA tanpa data menampilkan galat dan tombol coba lagi, tanpa klaim data berhasil dimuat.
- PASS: disclosure filter ponsel dibuka, SLTA dipilih, lalu ditutup; hasil tetap tersaring.
- PASS: navigasi pencarian/instansi dan CTA pencarian menggunakan anchor yang ada. Tautan BKN, referensi, dan repositori tetap menggunakan tujuan yang sama.

## Delivery gate

- R-02 PASS: tanda pisah panjang tidak ditambahkan ke copy UI baru; teks sumber lama disimpan sebagai data.
- R-03 PASS: pemeriksaan lebar dan screenshot pada desktop, ponsel, serta tablet di atas.
- R-17/R-18/R-36/R-38 PASS: angka berasal dari dataset yang sama, tidak ada testimoni atau klaim baru.
- R-23/R-24 PASS: tidak membuat aset gambar/logo/avatar; navigasi sesuai otorisasi rombak UX dan memiliki anchor nyata.
- R-25 PASS: pasangan utama terukur: muted/putih 5,78:1; teal/putih 6,12:1; muted hero/navy 9,71:1; muted gelap/surface gelap 8,39:1; teal gelap/surface gelap 9,48:1.
- R-26/R-27 PASS: kontrol dan state diuji sebagaimana daftar hasil uji.
- R-28 PASS: tidak ada FAQ generik.
- R-32/R-39 PASS: elemen native, label terlihat, nama tombol, dialog berlabel, fokus terlihat, shortcut dan Escape diuji; reduced motion tersedia; zoom tidak diblokir.
- R-33 PASS: HTML/CSS/JS ditulis langsung pada sumber, tidak ada skrip patch saat runtime.
- R-34 PASS: kedua tema diperiksa melalui screenshot dan kontrol toggle.
- R-35 PASS: aplikasi dijalankan dan alur interaktif direkam di atas.
- R-37 PASS: arah, dials, alternatif, dan alasan desain dicatat dalam DESIGN.md sebelum pengujian.
- R-40 PASS: tidak ada media tanpa dimensi, font atau skrip pihak ketiga; loading memiliki area minimum yang disediakan; tidak ada klaim performa.
- Purpose gate PASS: tidak ada gradient, glow, glass, ilustrasi, ikon dekoratif, atau template animasi; bayangan hanya memisahkan search panel dan overlay. Aksen dan tipografi memiliki alasan di DESIGN.md.
- Liveliness PASS: ENERGY 2 / RHYTHM 2 / MOTION 1; pembuka navy dan pencarian sebagai fokus, area kerja terstruktur, aksen teal untuk aksi/seleksi, ritme header-pencarian-filter-kartu-instansi.
- Craftsmanship/quality PASS: hierarki serta radius mengikuti peran, CTA spesifik, satu aksen, native disclosure ponsel, data/provenance dipertahankan, tidak meniru produk lain.

## Batas pengujian

Ukuran ponsel/tablet diuji melalui iframe browser, bukan perangkat fisik. Keyboard virtual, safe area perangkat, dan hasil printer fisik belum diperiksa. Pengujian tidak memverifikasi akurasi sumber formasi BKN dan tidak mengubah snapshot data.
