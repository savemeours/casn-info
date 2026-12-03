# CASN Info

Portal pencarian formasi CASN independen pada https://savemeours.github.io/casn-info/.

## UX/UI versi 2

Pembuka navy, pencarian utama, filter samping pada desktop dan disclosure pada ponsel, kartu formasi dengan kuota/penghasilan/kualifikasi, serta detail modal. Tema terang/gelap dan favorit lokal dipertahankan.

Filter mendukung jenjang, jurusan multi-pilih, semua jurusan, instansi, jenis, kata kunci, dan favorit. Hasil dapat diurutkan, dipaginasi, diekspor CSV, atau dicetak/PDF (maksimal 1.000 hasil). Filter tersimpan dalam URL.

## Data

Bukan situs resmi BKN. Snapshot berasal dari https://sscasn2026.debrians.dev/ dan belum diverifikasi langsung ke BKN. Waktu/cakupan ditampilkan di Tentang data. Formasi tanpa kualifikasi pendidikan tidak tercakup. Tidak ada sinkronisasi otomatis atau jaminan status pendaftaran.

Periksa https://sscasn.bkn.go.id/ dan pengumuman instansi sebelum mendaftar. Situs tidak meminta NIK, dokumen, atau kredensial SSCASN. Favorit dan tema disimpan pada localStorage perangkat pengguna.

`data.json` memuat `fields`, kamus `strings`, dan rekaman `rows`; teks disimpan sebagai indeks kamus untuk mengurangi ukuran tanpa menggandakan teks persyaratan.

## Menjalankan dan menerbitkan

HTML, CSS, JavaScript tanpa dependensi. Jalankan server statis seperti `python -m http.server 8080` dari root. Periksa sintaks menggunakan `node --check app.js`.

GitHub Pages: main, direktori root. Perubahan pada main diterbitkan oleh workflow Pages bawaan. Riwayat commit menyimpan versi sebelumnya.

Arah desain: [DESIGN.md](DESIGN.md). Bukti pengujian dan batasannya: [QA.md](QA.md).
