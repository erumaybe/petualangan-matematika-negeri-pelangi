# Product Requirements Document (PRD): Petualangan Matematika di Negeri Pelangi (Web)

## 1. Informasi Produk

- **Nama produk:** Petualangan Matematika di Negeri Pelangi
- **Platform:** Aplikasi web responsif (browser laptop, komputer, tablet, dan ponsel)
- **Target pengguna:** Anak usia dini Kelompok B (usia 5 sampai 6 tahun) sebagai pemain utama, serta guru TK/PAUD dan orang tua sebagai pendamping
- **Sumber konsep:** [Konsep_Game_Edukasi_Petualangan_Matematika.docx](file:///d:/Pribadi/VibeCode/Leni/Konsep_Game_Edukasi_Petualangan_Matematika.docx) dan referensi visual Gambar 1
- **Arah desain:** [DESIGN.md](file:///d:/Pribadi/VibeCode/Leni/DESIGN.md)
- **Storyboard:** [STORYBOARD.md](file:///d:/Pribadi/VibeCode/Leni/STORYBOARD.md)

## 2. Tujuan Produk dan Sasaran Pembelajaran

Game ini menyajikan latihan konsep dasar matematika usia dini secara bertahap dan tanpa tekanan waktu. Sesuai dokumen konsep, lima kemampuan utama yang dilatih adalah:
1. Mengenal lambang bilangan dan menghitung benda satu per satu (korespondensi satu-satu).
2. Membandingkan kuantitas (lebih banyak, lebih sedikit, sama banyak).
3. Mengelompokkan benda berdasarkan jenis, warna, atau bentuk.
4. Mengukur dan membandingkan panjang dengan satuan tidak baku serta titik awal sejajar.
5. Mengenali dan melanjutkan pola berulang sederhana (pola AB hingga AAB/ABC).

Game berfungsi sebagai alat bantu belajar melalui bermain dan menyediakan ruang pencatatan observasi bagi guru, bukan sebagai satu-satunya penentu penilaian anak.

## 3. Kebutuhan Fungsional

### 3.1 Alur Utama dan Navigasi (S1, S2, S3, S9)

- **FR-01 Halaman Pembuka:** Menampilkan judul game, ilustrasi dua petualang cilik berlatar Negeri Pelangi, ajakan singkat, tombol utama `Mulai`, tombol `Petunjuk Bermain`, dan akses `Mode Pendamping`.
- **FR-02 Peta Petualangan:** Menampilkan lima lokasi misi bernomor 1 sampai 5 beserta nama misi dan status progres nyata (terkunci/siap/selesai dan jumlah bintang yang terkumpul).
- **FR-03 Mode Urutan Level:** Mendukung dua mode yang dapat dipilih guru di Mode Pendamping: mode `Berurutan` (level terbuka setelah level sebelumnya selesai) dan mode `Pilih Bebas` (guru dapat langsung membuka level mana pun sesuai rencana belajar hari itu).
- **FR-04 Petunjuk Bermain:** Menampilkan empat langkah bermain beserta narasi suara bahasa Indonesia dan tombol `Ayo Bermain` menuju Peta.
- **FR-05 Layar Penutup dan Penghargaan:** Menampilkan apresiasi, total bintang nyata yang dikumpulkan, ringkasan level yang sudah dicoba, tombol `Main Lagi`, dan `Kembali ke Menu`.

### 3.2 Lima Level Tantangan Matematika (S4 sampai S8)

Setiap level menjalankan 1 sesi berisi 3 variasi soal dari bank soal level tersebut, tanpa penghitung waktu mundur dan tanpa pengurangan nilai.

- **FR-06 Level 1 (Kebun Berhitung):**
  - Menampilkan keranjang berisi buah dengan jumlah 1 sampai 5 (tingkat `Dasar`) atau 6 sampai 10 (tingkat `Lanjut`).
  - Anak dapat mengklik/mengetuk buah satu per satu untuk memunculkan angka hitung urut (`1, 2, 3...`) di atas buah sebagai alat bantu visual.
  - Menyediakan 3 tombol angka pilihan besar di bawah keranjang.
- **FR-07 Level 2 (Pasar Buah Ceria):**
  - Menampilkan dua keranjang buah berlabel `Keranjang A` dan `Keranjang B`.
  - Pertanyaan mencakup "lebih banyak", "lebih sedikit", dan pada tingkat `Lanjut` mencakup "sama banyak" dengan selisih jumlah yang lebih rapat.
  - Anak dapat menjawab dengan mengklik gambar keranjang atau tombol pilihan.
- **FR-08 Level 3 (Hutan Pengelompokan):**
  - Tingkat `Dasar`: anak memilih kelompok yang semuanya buah vs bukan buah dari dua kartu besar.
  - Tingkat `Lanjut`: mencakup pengelompokan berdasarkan warna atau bentuk, dengan dukungan klik dan seret (drag-and-drop) maupun satu ketuk agar tetap mudah dipakai di layar sentuh dan keyboard.
- **FR-09 Level 4 (Taman Pengukur Panjang):**
  - Menampilkan dua objek (ulat atau pita) yang disejajarkan pada titik awal kiri yang sama agar konsep perbandingan panjang akurat.
  - Menyediakan tombol bantu `Tampilkan Balok Satuan` yang memunculkan blok satuan tidak baku berangka di bawah kedua objek.
  - Tingkat `Dasar` membandingkan mana yang lebih panjang/lebih pendek; tingkat `Lanjut` juga menanyakan jumlah balok satuan panjang benda.
- **FR-10 Level 5 (Jembatan Pola Pelangi):**
  - Menampilkan urutan balon atau bentuk geometri dengan satu kotak kosong `?` di akhir pola.
  - Anak memilih kartu pelengkap dari 3 opsi dengan cara menyeret (drag-and-drop) ke kotak `?` atau cukup mengetuk/mengklik opsi.
  - Tingkat `Dasar` memakai pola AB; tingkat `Lanjut` memakai pola AAB dan ABC.

### 3.3 Umpan Balik, Audio, dan Mode Pendamping (S10)

- **FR-11 Umpan Balik Non-Punitif:** Jawaban benar memicu ucapan pujian, animasi bintang menyala, dan nada lembut. Jawaban belum tepat memicu pesan bimbingan lembut tanpa mengurangi bintang, dan menandai pilihan yang sudah dicoba dengan teks + ikon (bukan warna saja) agar anak dapat mencoba kembali.
- **FR-12 Narasi Suara dan Efek Audio:**
  - Menggunakan Web Speech API (`window.speechSynthesis`, preferensi bahasa `id-ID`) untuk membacakan instruksi tiap layar dan tiap soal secara otomatis (jika suara aktif) maupun saat tombol `Suara` diklik.
  - Menggunakan Web Audio API untuk efek nada ding lembut (jawaban benar) dan nada netral lembut (coba lagi), sehingga audio tetap bekerja tanpa perlu mengunduh berkas eksternal.
  - Menyediakan tombol mute/unmute di bilah atas yang statusnya tersimpan.
- **FR-13 Mode Pendamping (Guru dan Orang Tua):**
  - Dilindungi gerbang dewasa sederhana (pertanyaan hitung sederhana di modal yang dapat ditutup dengan `Escape`).
  - Pengaturan: toggle mode `Berurutan` vs `Pilih Bebas`, pilihan tingkat `Dasar` / `Lanjut` per level, toggle suara, dan tombol `Reset Progres`.
  - Catatan Observasi Guru: formulir input 4 kolom (`Nama anak`, `Level/konsep`, `Catatan perilaku/strategi`, `Tindak lanjut`), daftar catatan tersimpan lokal di `localStorage`, tombol hapus per catatan, serta tombol `Unduh Catatan (.csv)` yang mengekspor file `.csv` asli.

## 4. Kebutuhan Non-Fungsional dan Kepatuhan Antislop

- **NFR-01 Tanpa WebView / Sepenuhnya Web Standar:** Berjalan langsung di browser modern (Chrome, Edge, Firefox, Safari mobile/desktop) tanpa ketergantungan backend atau runtime aplikasi native.
- **NFR-02 Responsif di Semua Lebar Layar (R-03):** Tiga tata letak terdefinisi (ponsel `< 640px`, tablet `640px` sampai `1023px`, desktop `>= 1024px`), bebas scroll horizontal, tanpa teks atau kartu terpotong, dengan ukuran target sentuh minimal `48px` x `48px`.
- **NFR-03 Aksesibilitas WCAG AA dan Keyboard (R-25, R-32, R-39):**
  - Seluruh pasangan teks/latar memenuhi minimal 4.5:1 (teks normal) dan 3.0:1 (teks besar/komponen).
  - Seluruh kontrol memakai elemen HTML semantik (`<button>`, landmark `<header>`, `<main>`), memiliki `cursor: pointer`, indikator `:focus-visible` yang kontras, `aria-label` untuk tombol ikon, serta navigasi penuh dengan `Tab`, `Enter`, `Space`, dan `Escape`.
  - Menghormati `@media (prefers-reduced-motion: reduce)`.
- **NFR-04 State UI Lengkap (R-27):**
  - Empty state pada peta saat belum ada bintang (`0 dari 15 bintang`) dan pada daftar catatan observasi guru.
  - State informasi ketersediaan suara `speechSynthesis` bahasa Indonesia di browser (jika tidak tersedia, tampilkan informasi jelas dan pertahankan teks + efek nada Web Audio).
  - Error/validasi formulir pada form catatan guru dan gerbang pendamping bila input kosong.
- **NFR-05 Kejujuran Konten (R-02, R-15, R-16, R-17, R-18, R-36, R-38):**
  - Nol karakter em dash (`U+2014`) di seluruh antarmuka dan dokumentasi.
  - Nol data statistik palsu, testimoni fiktif, atau badge dekoratif tanpa fungsi.
  - Seluruh skor dan catatan hanya menampilkan data nyata dari sesi pengguna.

## 5. Arsitektur Teknis Web

- **Stack Utama:** React + TypeScript + Vite (menghasilkan bundel statis HTML, CSS, dan JS yang ringan, cepat, dan mudah di-deploy atau dijalankan lokal).
- **Ilustrasi & Aset Visual:** Custom inline SVG dan komponen visual terstruktur dengan ukuran/rasio tetap (`aspect-ratio` / `width` & `height` eksplisit sesuai R-40) agar tajam di semua resolusi layar, cepat dimuat offline, dan tidak bergantung pada aset eksternal yang rawan gagal muat. (Dapat diganti atau ditambah ilustrasi PNG kustom jika pengguna menyediakan berkas gambar nantinya.)
- **Struktur Modul yang Direncanakan:**
  - `src/types/game.ts`: Definisi tipe level, soal, progres, pengaturan, dan catatan observasi.
  - `src/data/questionBank.ts`: Bank soal bervariasi untuk Level 1 sampai 5 (masing-masing tingkat Dasar dan Lanjut).
  - `src/utils/audio.ts`: Pengelola Web Speech API (`id-ID`) dan synthesizer nada lembut Web Audio API.
  - `src/utils/storage.ts`: Persistensi progres bintang, pengaturan guru, dan catatan observasi di `localStorage` + generator ekspor CSV.
  - `src/components/illustrations/`: Komponen SVG karakter (Petualang Cilik, Burung Hantu, Kelinci, Rubah, Beruang, Kura-kura, Rusa) dan objek matematika (Apel, Pisang, Stroberi, Keranjang, Ulat, Balok Satuan, Balon, Piala).
  - `src/screens/`: Layar `OpeningScreen`, `MapScreen`, `GuideScreen`, `LevelScreen` (dengan renderer aktivitas khusus Level 1 sampai 5), `ClosingScreen`, dan `CompanionModalScreen`.

## 6. Rencana Verifikasi Sebelum Rilis (R-35)

Sebelum dinyatakan selesai, aplikasi web harus melalui verifikasi nyata:
1. Build produksi (`npm run build`) lulus tanpa error TypeScript atau bundler.
2. Pemeriksaan langsung di browser lokal melalui server dev/preview pada tiga ukuran viewport: ponsel (`375px`), tablet (`768px`), dan desktop (`1280px`).
3. Uji klik/ketuk dan navigasi keyboard (`Tab`, `Enter`, `Space`, `Escape`) pada setiap tombol, kartu pilihan, drag-and-drop dan alternatif ketuknya, form catatan guru, unduh CSV, serta cek konsol browser bebas error.
4. Uji coba Delivery Gate `antislop` lengkap (Blok 1 sampai Blok 4 + checklist `antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`).
