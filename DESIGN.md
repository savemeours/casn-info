# CASN Info: arah desain versi 3

## Ruang kerja versi 5

Arah: direktori pencarian dengan kepadatan desktop dan alur pilihan berbasis kartu di ponsel. ENERGY 1 / RHYTHM 2 / MOTION 1. Warna, font, dan logo versi sebelumnya dipertahankan agar pengguna tetap mengenali situs.

| Area | Desktop | Lebar ≤860 px | Alasan |
| --- | --- | --- | --- |
| Pembuka | Pencarian di kiri, ringkasan di kanan mulai 1100 px | Pembuka ringkas, pencarian dan ringkasan berurutan | Mempercepat akses ke hasil pada layar sempit |
| Filter | Rail samping lengket | Dialog layar penuh; satu konten filter yang dipindahkan | Kontrol tetap berukuran sentuh tanpa menggandakan state |
| Formasi | Baris tiga kolom untuk kuota, jabatan, dan aksi | Kartu: instansi/jabatan, lokasi/kualifikasi, kuota/penghasilan, aksi | Pemindaian sejajar di desktop; urutan baca di ponsel |
| Navigasi | Tautan di header dan toolbar hasil | Navigasi bawah dengan hitungan favorit/perbandingan | Aksi pilihan tersedia dekat jangkauan ibu jari |
| Perbandingan | Tabel hingga tiga pilihan | Tabel dengan kolom kriteria lengket dan gulir lokal | Menjaga hubungan antaratribut tanpa memotong data |
| Pencarian tersimpan | Hingga tiga kolom | Dua kolom, satu kolom di bawah 400 px | Menjaga keterbacaan nama dan kontrol hapus |

Tray perbandingan memakai bayangan karena posisinya berada di atas konten. Ruang bawah halaman dicadangkan agar tray dan navigasi tidak menutupi akhir konten; dialog native masuk top layer. Semua perilaku gerak tetap fungsional dan menghormati reduced motion.

## Penyempurnaan logo instansi

- Arah: direktori formasi yang ringkas, dengan identitas instansi sebagai penanda sebelum jabatan. ENERGY 1 / RHYTHM 1 / MOTION 1.
- Logo diletakkan di bidang putih 48 px agar warna lambang terjaga pada kedua tema; rasio gambar dipertahankan dengan object-fit: contain.
- Nama instansi berada di atas jabatan; jarak 14 px memisahkan lambang dari teks, sedangkan jarak 12 px memisahkan penempatan dan kualifikasi.
- Nama panjang membungkus di kolom fleksibel yang dapat mengecil, termasuk Kemendukbangga/BKKBN. Nomor urut distribusi diganti logo karena identitas lebih berguna untuk pemindaian daftar.
- Aset disimpan lokal, tanpa permintaan eksternal saat halaman memuat logo. Sumber dicatat pada assets/sources.json; sebagian merupakan ikon situs resmi dari cache favicon Google, sebagian diunduh langsung dari situs resmi.
- Teks inisial menjadi cadangan jika aset gagal dimuat; logo dekoratif memiliki alt kosong karena nama instansi sudah ditampilkan bersebelahan.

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
