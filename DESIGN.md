# CASN Info: arah desain versi 3

Tugas utama pengguna: mencari formasi, mempersempit berdasarkan pendidikan, memeriksa detail, menyimpan kandidat, lalu memverifikasi di SSCASN BKN.

## Token

- Warna: ink `#0F1B2D`, latar `#F4F6FA`, permukaan putih, garis `#E1E6EF`, aksen tunggal biru `#1E4FD6` (gelap: `#8AAEFF` di atas `#121A2B`).
- Tipografi: Plus Jakarta Sans (rancangan Tokotype, Indonesia) untuk seluruh teks, angka tabular untuk kuota dan statistik. Fallback: Segoe UI, font sistem.
- Bentuk: radius 14 px untuk panel, 10 px untuk kontrol, 6 px untuk tag.

## Keputusan

- Pembuka putih dan ringkas: judul, kolom pencarian besar, lalu empat angka ringkasan dalam satu strip. Tanpa ilustrasi atau gradien.
- Daftar formasi berupa satu panel dengan baris yang dipisahkan garis tipis, bukan tumpukan kartu identik. Kolom kiri menonjolkan kuota, tengah memuat jabatan, instansi, penempatan, dan kualifikasi, kanan memuat penghasilan dan aksi.
- Filter di rail kiri yang lengket pada desktop; pada layar sempit menjadi disclosure native dengan lencana jumlah filter aktif.
- Detail muncul sebagai panel samping (desktop) atau lembar bawah (ponsel) dari satu elemen `dialog`, sehingga pengguna tidak kehilangan posisi di daftar.
- Satu momen kontras: panel penutup navy untuk ajakan memeriksa di SSCASN BKN.
- Gerak hanya untuk respons aksi (panel detail, hover) dan skeleton muat dibatasi lima putaran. `prefers-reduced-motion` dihormati.
- Teks antarmuka memakai huruf kecil kalimat, tanpa label kapital, tanda panah, atau tanda pisah panjang.

## Sumber

Tidak ada tautan kode sumber atau situs referensi pihak ketiga. Semua tautan verifikasi mengarah ke https://sscasn.bkn.go.id/.
