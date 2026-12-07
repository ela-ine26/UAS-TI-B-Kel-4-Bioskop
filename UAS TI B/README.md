**Kelompok 4**
# ABSOLUTE CINEMA — Website Pemesanan Tiket Bioskop
1. Jossie Elaine Wahid – 2606810191
2. Mulla Ayu Gemintang – 2606751711
3. Najla Nurdiany Putri Harnoko – 2606751844
4. Joshua Adityo Herjuna – 2606810185

Website simulasi pemesanan tiket bioskop interaktif yang dibuat untuk memenuhi **Ujian Akhir Semester (UAS) Mata Kuliah Teknologi Informasi**. Aplikasi ini memudahkan pengguna melihat film yang sedang tayang, memeriksa detail dan trailer film, menggunakan kode promo, hingga memilih kursi studio dan mencetak E-Ticket secara otomatis.

## Link Website (Live Demo)
- **GitHub Pages:** `

## Fitur Utama
1. **Beranda (`index.html`):** Menampilkan hero carousel film pilihan, kolom pencarian judul film *real-time*, filter kategori genre, dan fitur salin kode promo (`ABSOLUT`).
2. **Now Playing (`now-playing.html`):** Filter jadwal berdasarkan studio (*Premiere*, *Studio 1*, *Studio 2*), pintasan jam tayang langsung ke halaman tiket, akses sinopsis, serta modal preview trailer YouTube.
3. **Detail Film (`detail.html`):** Menampilkan informasi lengkap sinopsis, durasi, harga tiket per kursi, sutradara, dan daftar pemeran (*cast*) secara dinamis.
4. **Promo (`promo.html`):** Daftar penawaran diskon tiket dan kode voucher yang dapat digunakan saat transaksi.
5. **Pesan Tiket (`tiket.html`):**
   - Pemilihan film, tanggal, dan jam tayang secara dinamis.
   - Denah kursi studio interaktif **4×5 (20 kursi)** dengan status *Tersedia*, *Dipilih*, dan *Terisi*.
   - Kalkulator harga otomatis dengan penerapan kode promo diskon **20%** (`ABSOLUT`).
   - Validasi input form (nomor WhatsApp wajib 10–15 digit angka).
   - Penyimpanan riwayat **E-Ticket** otomatis menggunakan `localStorage` beserta fitur pembatalan tiket dengan pop-up konfirmasi.

## Teknologi yang Digunakan
- **HTML5** — Struktur semantik halaman web.
- **CSS3** — Tata letak responsif (CSS Grid & Flexbox) dan palet warna kustom (`#290F0F`, `#E9E0B5`, `#3C87B1`).
- **JavaScript (ES6)** — Manipulasi DOM, filter data dinamis, kalkulasi harga, validasi form, dan manajemen `localStorage`.
- **GitHub & GitHub Pages** — Kontrol versi kolaboratif dan hosting website.

## Struktur File
```text
├── index.html          # Beranda
├── now-playing.html    # Halaman daftar film & jadwal tayang
├── detail.html         # Halaman detail sinopsis, sutradara, dan cast
├── promo.html          # Halaman daftar promo & kode diskon
├── tiket.html          # Halaman pemilihan kursi & pemesanan E-Ticket
├── style.css           # Stylesheet utama website
├── tiket.css           # Stylesheet khusus halaman pemesanan tiket
├── index.js            # Script interaktivitas halaman beranda
├── tiket.js            # Script logika denah kursi, kalkulator, dan E-Ticket
├── avengers.jpg        # Asset poster film 1
├── hungergames.jpg     # Asset poster film 2
├── yourname.jpg        # Asset poster film 3
└── README.md           # Dokumentasi proyek
