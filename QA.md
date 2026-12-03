# Verifikasi versi 7 · 3 Desember 2026

PASS — Chromium 158 headless melalui Playwright pada server HTTP lokal.

- 13 lebar: 320, 360, 390, 720, 721, 860, 1000, 1001, 1180, 1320, 1321, 1440, 1600 px. Tidak ada overflow horizontal halaman.
- Screenshot 390×1000 dan 1440×1000 diperiksa: mobile satu kolom/navigasi bawah, desktop sidebar/dua kolom. Panel filter mobile juga diperiksa.
- Preferensi sistem gelap dan nilai dark mode lama di localStorage tidak mengubah tema terang. Tombol tema dan handler tema dihapus.
- 21.332 formasi dimuat; SLTA menghasilkan 1.562 hasil. Bookmark memperbarui badge sidebar dan daftar tersimpan.
- Pilihan perbandingan dibatasi tiga; dialog perbandingan, detail, pencarian tersimpan, dan filter mobile terbuka. Escape menutup dialog.
- Tidak ada page error pada alur yang diperiksa. Pemeriksaan sintaks JavaScript dan whitespace diff lolos.

Batas: perangkat fisik, keyboard virtual, pembaca layar, native share sheet, dan printer belum diuji. Fitur ekspor/persistensi telah diuji pada versi 6; pengujian versi ini berfokus pada layout, tema, filter, bookmark, dan dialog yang berubah.
