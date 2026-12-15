# Storyboard: Petualangan Matematika di Negeri Pelangi (Web)

> Peta layar dan alur interaksi game edukasi berbasis web berdasarkan `Konsep_Game_Edukasi_Petualangan_Matematika.docx` dan mockup visual Gambar 1.

## Peta Alur Layar

```
[S1: Halaman Pembuka]
   |---> (Tombol "Mulai") ------------------> [S2: Peta Petualangan]
   |---> (Tombol "Petunjuk") ---------------> [S3: Petunjuk Bermain] ---> [S2: Peta Petualangan]
   |---> (Tombol "Mode Pendamping") --------> [S10: Catatan & Pengaturan Guru]

[S2: Peta Petualangan]
   |---> Level 1 ---> [S4: Kebun Berhitung]
   |---> Level 2 ---> [S5: Pasar Buah Ceria]
   |---> Level 3 ---> [S6: Hutan Pengelompokan]
   |---> Level 4 ---> [S7: Taman Pengukur Panjang]
   |---> Level 5 ---> [S8: Jembatan Pola Pelangi]
   |---> (Tombol "Lihat Penghargaan") -----> [S9: Layar Penutup & Penghargaan]
```

Semua layar misi (`S4` sampai `S8`) memiliki tombol kembali ke Peta (`S2`) dan tombol lanjut langsung ke level berikutnya setelah misi selesai.

---

## Detail Tiap Layar

### S1: Halaman Pembuka

- **Tujuan:** Menyambut anak, memperkenalkan tema Negeri Pelangi, dan menyajikan satu ajakan utama untuk memulai permainan.
- **Komposisi Visual (mengacu Panel 1 Gambar 1):**
  - Latar langit biru cerah dan padang bunga dengan istana pelangi di bagian tengah belakang.
  - Dua karakter petualang cilik mengapit pita teks (anak laki-laki bertopi rimba dan anak perempuan berhijab merah muda dengan tas punggung).
  - Judul `<h1>` besar: "Petualangan Matematika di Negeri Pelangi".
  - Pita pengantar: "Ayo Bertualang Belajar Matematika Sambil Bermain!".
  - Tombol CTA utama Sun Gold (`#FBBF24`) berlabel `Mulai` dengan ikon putar (play).
  - Tombol sekunder: `Petunjuk Bermain` dan tombol `Mode Pendamping` (dilengkapi konfirmasi soal berhitung singkat untuk orang dewasa agar anak tidak masuk tidak sengaja).
- **Narasi Audio (Web Speech API `id-ID` saat audio aktif atau tombol Suara diklik):**
  "Halo petualang cilik! Ayo bertualang belajar matematika sambil bermain di Negeri Pelangi. Tekan tombol Mulai untuk berangkat."
- **Responsif & Aksesibilitas:**
  - Pada viewport ponsel (`< 640px`), kedua karakter disusun ringkas mengapit pita ajakan di atas tombol `Mulai`, tanpa ada elemen yang terpotong atau menyebabkan scroll horizontal.
  - Dapat diakses penuh via `Tab` + `Enter`/`Space`.

---

### S2: Peta Petualangan (Pilih Tantanganmu)

- **Tujuan:** Menampilkan lima lokasi misi di Negeri Pelangi dan capaian bintang yang tersimpan di browser (`localStorage`).
- **Komposisi Visual (mengacu Panel 2 Gambar 1):**
  - Bilah atas (`<header>`): tombol `Kembali ke Halaman Pembuka` (ikon Rumah) di kiri, papan judul kayu "Pilih Tantanganmu!" di tengah, dan tombol `Suara` di kanan (menampilkan status "Suara Aktif" atau "Suara Senyap" pada `aria-label` dan ikon visual).
  - Peta pulau dan sungai dengan 5 titik misi bernomor 1 sampai 5:
    1. **Kebun Berhitung** (ikon apel)
    2. **Pasar Buah Ceria** (ikon kios buah)
    3. **Hutan Pengelompokan** (ikon pohon & beruang)
    4. **Taman Pengukur Panjang** (ikon penggaris kayu & ulat)
    5. **Jembatan Pola Pelangi** (ikon pelangi)
  - Pada ponsel sempit (`< 640px`), lima titik misi mengalir menjadi lintasan vertikal berurut yang tetap terhubung oleh jalur sungai/jalan agar tiap tombol tetap luas (`>= 48px`) dan teks tidak bertumpuk. Pada tablet dan desktop, tata letak mengikuti posisi peta menyebar seperti Gambar 1.
- **Narasi Audio:**
  "Pilih tantanganmu! Ada lima tempat seru di Negeri Pelangi."
- **State Khusus (R-27):**
  - First-run / Empty state: Level 1 berstatus siap dimainkan; progres tertulis nyata `0 dari 15 bintang`. Jika mode "Buka Semua Level" diaktifkan guru, kelima lokasi langsung aktif.
  - Setelah minimal 1 level diselesaikan atau seluruh 5 level tuntas, tombol `Lihat Penghargaan` aktif menuju `S9`.

---

### S3: Petunjuk Bermain

- **Tujuan:** Memberi penjelasan ringkas langkah permainan untuk anak dan pendamping sebelum memilih level.
- **Komposisi Visual (mengacu Panel 3 Gambar 1):**
  - Bilah atas: tombol `Rumah` di kiri, tombol `Suara` di kanan.
  - Ilustrasi burung hantu bertopi wisuda memegang tongkat penunjuk di sisi kiri (atau di atas pada ponsel).
  - Papan kayu bertuliskan "Petunjuk Bermain" dengan 4 langkah bernomor:
    1. Pilih level tantangan.
    2. Perhatikan instruksi dengan baik.
    3. Pilih jawaban yang menurutmu benar.
    4. Kumpulkan bintang di setiap level.
  - Tombol CTA hijau: `Ayo Bermain`.
- **Narasi Audio:**
  Membacakan keempat langkah secara berurutan saat tombol `Suara` ditekan atau saat layar pertama dibuka jika suara aktif.
- **Interaksi:**
  - Klik `Ayo Bermain` -> masuk ke `S2: Peta Petualangan`.
  - Klik `Rumah` -> kembali ke `S1: Halaman Pembuka`.

---

### Template Bilah Atas Bersama untuk Layar Misi (S4 sampai S8)

Agar anak cepat mengenali navigasi di seluruh level, bilah atas pada `S4` sampai `S8` konsisten:
- **Kiri:** Tombol `Kembali ke Peta` (`>= 48px` x `48px`).
- **Tengah:** Lencana nama level dengan ikon khas level + indikator progres soal dalam level (3 soal per sesi level, ditampilkan sebagai 3 bintang progres nyata) dan penanda tingkat (`Dasar` / `Lanjut`).
- **Kanan:** Tombol `Dengarkan Instruksi` (ikon Suara, `>= 48px` x `48px`) untuk mengulang narasi soal kapan saja.

**Aturan Umpan Balik Positif di Semua Level (Sesuai Konsep Bagian 6):**
- **Jawaban Benar:** Muncul pesan apresiasi hangat ("Hebat! Jawabannya benar."), bintang progres menyala, nada ding lembut dari Web Audio API, lalu tombol `Soal Berikutnya` atau `Selesai Level` muncul (tanpa batas waktu).
- **Jawaban Belum Tepat:** Tidak ada pengurangan bintang dan tidak ada suara yang mengagetkan. Karakter memberi petunjuk membimbing (misalnya "Hampir tepat! Ayo kita hitung bersama satu per satu lagi.") dan tombol yang sudah dicoba ditandai lembut dengan label teks + ikon agar tidak bergantung pada warna saja (R-25, `antislop-human`).

---

### S4: Level 1, Kebun Berhitung

- **Konsep:** Berhitung dan mengenal lambang bilangan.
- **Karakter Pendamping:** Kelinci berbaju terusan biru.
- **Soal & Aktivitas (mengacu Panel 4 Gambar 1):**
  - Balon dialog kelinci: "Ayo hitung jumlah apel di keranjang! Ada berapa apel?"
  - Area tengah: Keranjang anyaman berisi sejumlah buah apel (atau buah lain sesuai variasi soal). Anak bisa mengklik/mengetuk tiap buah di keranjang untuk menandainya satu per satu dengan nomor urut `1, 2, 3...` sebagai alat bantu hitung konkret.
  - Pilihan jawaban: 3 tombol angka besar di bawah keranjang (misalnya `3`, `4`, `5` untuk jumlah 4).
- **Variasi Kesulitan:**
  - **Dasar:** jumlah 1 sampai 5.
  - **Lanjut:** jumlah 6 sampai 10.
- **Narasi Audio:** Membacakan instruksi soal, dan menyebutkan angka secara berurutan saat buah diketuk bila fitur suara aktif.

---

### S5: Level 2, Pasar Buah Ceria

- **Konsep:** Membandingkan kuantitas (lebih banyak, lebih sedikit, sama banyak).
- **Karakter Pendamping:** Rubah penjaga kios buah.
- **Soal & Aktivitas (mengacu Panel 5 Gambar 1):**
  - Balon dialog rubah: "Keranjang mana yang berisi buah lebih banyak?" (atau variasi: "lebih sedikit" / "Apakah isi kedua keranjang sama banyak?").
  - Area tengah: Dua keranjang bersebelahan berlabel **Keranjang A** dan **Keranjang B** (misalnya A berisi 3 pisang, B berisi 5 stroberi). Kedua keranjang dan tombol pilihan (`Keranjang A`, `Keranjang B`, dan `Sama Banyak` pada tingkat Lanjut) sama-sama bisa diklik atau dioperasikan lewat keyboard.
- **Variasi Kesulitan:**
  - **Dasar:** selisih jumlah jelas (misalnya 2 vs 6 atau 3 vs 5).
  - **Lanjut:** selisih tipis (4 vs 5) serta soal jumlah sama banyak.

---

### S6: Level 3, Hutan Pengelompokan

- **Konsep:** Mengelompokkan benda berdasarkan jenis, warna, atau bentuk.
- **Karakter Pendamping:** Beruang kecil bertas biru.
- **Soal & Aktivitas (mengacu Panel 6 Gambar 1):**
  - Balon dialog beruang: "Pilih kelompok yang semuanya terdiri dari buah!" (atau variasi ciri warna/bentuk).
  - Mode pilihan kelompok: Dua kartu besar (Kelompok A berisi apel, pisang, jeruk, anggur; Kelompok B berisi bola, mobil mainan, boneka, buku). Anak memilih kartu yang sesuai ciri.
  - Mode sortir interaktif (variasi soal): Anak dapat menyeret benda (HTML5 Pointer/Drag) atau mengklik benda lalu mengklik keranjang kelompok yang sesuai (alternatif klik + keyboard wajib tersedia per R-32).
- **Variasi Kesulitan:**
  - **Dasar:** membedakan buah vs bukan buah.
  - **Lanjut:** mengelompokkan berdasarkan warna atau bentuk geometri.

---

### S7: Level 4, Taman Pengukur Panjang

- **Konsep:** Mengukur dan membandingkan panjang dengan satuan tidak baku.
- **Karakter Pendamping:** Kura-kura bertopi dan berkacamata.
- **Soal & Aktivitas (mengacu Panel 7 Gambar 1):**
  - Balon dialog kura-kura: "Dua ulat sedang berlomba! Ulat mana yang lebih panjang?" (atau "lebih pendek", atau "Berapa balok panjang pita ini?").
  - Area tengah: Papan kayu berjejer dengan titik awal kiri yang sejajar (sesuai rubrik evaluasi Bagian 9 `.docx`), menampilkan **Ulat A** dan **Ulat B** (atau pita/pensil dengan balok satuan tidak baku).
  - Tombol bantu `Hitung dengan Balok` menampilkan balok satuan berangka (`1, 2, 3...`) sejajar di bawah kedua objek agar anak memahami pengukuran satuan tidak baku secara visual.
  - Pilihan jawaban: tombol `Ulat A` / `Ulat B` (atau tombol angka satuan pada soal hitung balok).
- **Variasi Kesulitan:**
  - **Dasar:** perbedaan panjang jelas antara dua ulat atau pita.
  - **Lanjut:** menghitung panjang benda menggunakan jumlah balok satuan yang sejajar.

---

### S8: Level 5, Jembatan Pola Pelangi

- **Konsep:** Mengenali keteraturan dan melanjutkan pola berulang sederhana.
- **Karakter Pendamping:** Rusa kecil berhias bunga.
- **Soal & Aktivitas (mengacu Panel 8 Gambar 1):**
  - Balon dialog rusa: "Ayo lengkapi pola warna berikut! Warna apa selanjutnya?"
  - Area tengah: Deretan slot pola di atas jembatan pelangi (misalnya Balon Merah, Balon Kuning, Balon Merah, Balon Kuning, lalu kotak bergaris putus bertanda `?`).
  - Area bawah: 3 kartu pilihan (Balon Merah, Balon Kuning, Balon Hijau). Anak dapat menyeret kartu pilihan ke slot `?` atau langsung mengklik/mengetuk kartu pilihannya.
- **Variasi Kesulitan:**
  - **Dasar:** pola AB (2 warna atau 2 bentuk bergantian).
  - **Lanjut:** pola AAB atau ABC.

---

### S9: Layar Penutup dan Penghargaan

- **Tujuan:** Memberi apresiasi positif setelah anak menuntaskan tantangan dan menampilkan ringkasan capaian nyata.
- **Komposisi Visual (mengacu Panel 9 Gambar 1):**
  - Judul besar: "Hebat! Kamu Telah Menyelesaikan Semua Tantangan!" (atau jika belum seluruh 5 level, judul menyesuaikan progres nyata: "Hebat! Kamu Sudah Menyelesaikan X dari 5 Misi!").
  - Ilustrasi kedua petualang cilik bersama piala emas.
  - Papan hasil: "Bintang yang kamu kumpulkan:" menampilkan jumlah bintang nyata dari `localStorage` dan status selesai tiap level.
  - Dua tombol aksi besar: `Main Lagi` (ungu) dan `Kembali ke Menu` (hijau).
- **Interaksi:**
  - Klik `Main Lagi` -> mereset sesi baru untuk bermain ulang dari Peta atau Level 1.
  - Klik `Kembali ke Menu` -> kembali ke `S1: Halaman Pembuka`.

---

### S10: Mode Pendamping (Guru dan Orang Tua)

- **Tujuan:** Memfasilitasi penyesuaian kesulitan dan pencatatan observasi guru sesuai Bagian 8, 9, dan 10 pada dokumen konsep.
- **Akses:** Tombol `Mode Pendamping` dari Halaman Pembuka atau Peta, dilindungi verifikasi singkat untuk pendamping (misalnya soal penjumlahan dua angka kecil seperti `4 + 3 = ?` dalam dialog modal yang bisa ditutup dengan `Escape` per R-26/R-32).
- **Fitur Nyata di Layar:**
  1. **Pengaturan Pembelajaran (tersimpan otomatis ke `localStorage`):**
     - Pilihan urutan level: `Berurutan (Level 1 sampai 5)` atau `Pilih Bebas oleh Guru`.
     - Pilihan tingkat kesulitan per level atau global: `Dasar` / `Lanjut`.
     - Pengaturan narasi suara dan efek audio.
     - Tombol `Reset Progres Bintang Anak` (dengan dialog konfirmasi sebelum menghapus).
  2. **Catatan Observasi Guru (Bagian 9 Konsep):**
     - Formulir tambah catatan dengan 4 kolom sesuai `.docx`: `Nama anak`, `Level/konsep`, `Catatan perilaku/strategi`, `Tindak lanjut`.
     - Daftar catatan tersimpan di `localStorage`.
     - Empty state yang jelas: "Belum ada catatan observasi. Isi formulir di atas setelah mendampingi anak bermain."
     - Tombol `Unduh Catatan (.csv)` yang benar-benar menghasilkan dan mengunduh file `.csv` berisi catatan nyata (bukan tombol palsu/toast saja, per R-26), serta tombol hapus per baris.
  3. **Status Audio Browser (R-27):**
     - Menampilkan status ketersediaan suara Bahasa Indonesia (`speechSynthesis`) di browser pengguna dan tombol `Uji Suara`, dengan catatan jujur jika browser tidak memiliki paket suara `id-ID` (game tetap berjalan lancar dengan teks instruksi dan efek nada lembut Web Audio API).
