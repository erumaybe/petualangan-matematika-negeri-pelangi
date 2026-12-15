# Design Direction: Petualangan Matematika di Negeri Pelangi (Web)

> Dokumen arah visual dan interaksi untuk game edukasi berbasis web **Petualangan Matematika di Negeri Pelangi**. Disusun berdasarkan `Konsep_Game_Edukasi_Petualangan_Matematika.docx` dan referensi visual Gambar 1.

## Design Read dan Dial Liveliness

Reading this as: Web-based educational math game for early childhood (ages 5 to 6, Kelompok B) and accompanying teachers or parents across laptop, tablet, and smartphone browsers, in a storybook-meadow cartoon visual language based on Gambar 1, dial **ENERGY 2 / RHYTHM 2 / MOTION 2**.

| Dial | Nilai | Alasan (R-31) |
|---|---|---|
| **ENERGY** | 2 (Balanced) | Anak usia 5 sampai 6 tahun membutuhkan suasana ceria dan hangat, tetapi latar tidak boleh terlalu ramai agar fokus anak tetap pada objek berhitung. |
| **RHYTHM** | 2 (Balanced) | Bilah navigasi atas konsisten di semua level supaya anak mudah menemukan tombol Rumah dan Suara, sementara area bermain tengah berubah sesuai jenis tugas tiap level. |
| **MOTION** | 2 (Balanced) | Animasi hadir saat transisi layar, umpan balik ketukan jawaban, dan pengisian bintang untuk memandu perhatian anak, tanpa animasi mengambang atau berkedip terus-menerus (R-19), dan berhenti di bawah `prefers-reduced-motion: reduce` (R-39). |

### Tuas Liveliness (Levers)

- **Satu titik fokus per layar:** Di layar pembuka fokusnya tombol Mulai; di peta fokusnya lima pulau misi; di dalam level fokusnya area objek matematika (keranjang apel, perbandingan keranjang, kartu kelompok, papan ukur ulat, atau jalur balon).
- **Kontras hierarki yang tegas:** Teks pertanyaan dan angka opsi memakai ukuran besar dan tebal, sedangkan elemen ilustrasi latar diletakkan di tepi kanvas dengan saturasi lebih lembut.
- **Ruang kosong terstruktur:** Jarak antartombol jawaban minimal `16px` (`1rem`) agar sentuhan jari anak pada tablet/ponsel tidak salah tekan.
- **Satu aksen utama:** Kuning Emas Matahari (`#FBBF24`) dipakai khusus untuk tombol aksi utama (Mulai), bintang pencapaian, dan sorotan pilihan aktif.
- **Motif identitas:** Bingkai papan kayu hangat dan balon dialog karakter hewan di sisi kiri (atau atas ringkas pada layar sempit) sebagai penuntun suara.

## Palet Warna dan Verifikasi Kontras (R-25, R-29)

Palet dibatasi pada 3 warna inti dan 1 warna aksen utama, ditambah warna netral hangat, sehingga tampilan tetap konsisten dan nyaman dilihat anak.

| Peran | Nama Token CSS | Kode Hex | Alasan Pemilihan (R-31) |
|---|---|---|---|
| Inti 1 (Latar Alam) | `--color-meadow` / `--surface-meadow` | `#2E7D32` / `#F3FAF1` | Merepresentasikan padang rumput Negeri Pelangi serta tombol navigasi utama seperti "Ayo Bermain!" dan "Kembali ke Menu". |
| Inti 2 (Kertas & Kayu) | `--surface-cream` / `--color-wood` | `#FFF9EE` / `#5D4037` | Memberi permukaan hangat berlatar terang untuk papan soal, papan petunjuk, dan kartu objek tanpa silau putih polos. |
| Inti 3 (Langit & Air) | `--color-sky` / `--surface-sky` | `#1565C0` / `#E1F5FE` | Menjadi latar langit, sungai peta petualangan, serta tombol suara dan opsi kontras tinggi. |
| Aksen Utama | `--color-sun-gold` | `#FBBF24` | Dipakai untuk CTA Mulai, bintang pencapaian, dan penanda progres agar mata anak langsung tertuju pada capaian. |
| Netral Teks | `--color-espresso` | `#2C1810` | Menggantikan hitam pekat agar teks terasa hangat namun tetap jauh di atas batas kontras WCAG AA. |

### Hasil Pengukuran Kontras WCAG 2.x (Terukur)

Semua pasangan dihitung menggunakan rumus luminansi relatif WCAG 2.x (ambang minimal: 4.5:1 teks normal, 3.0:1 teks besar 18px+/komponen):

- `#2C1810` di atas `#FFF9EE` (teks soal pada papan krem): **16.09:1** (Lulus AA)
- `#5D4037` di atas `#FFF9EE` (judul kayu pada papan krem): **8.89:1** (Lulus AA)
- `#FFFFFF` di atas `#2E7D32` (teks putih pada tombol hijau): **5.13:1** (Lulus AA)
- `#2C1810` di atas `#FBBF24` (teks gelap pada tombol emas Mulai): **10.10:1** (Lulus AA)
- `#FFFFFF` di atas `#1565C0` (teks putih pada tombol biru): **5.75:1** (Lulus AA)
- `#FFFFFF` di atas `#6A1B9A` (teks putih pada tombol ungu): **9.39:1** (Lulus AA)
- `#2C1810` di atas `#F3FAF1` (teks gelap pada permukaan hijau muda): **15.86:1** (Lulus AA)
- `#2C1810` di atas `#E1F5FE` (teks gelap pada permukaan biru langit): **15.01:1** (Lulus AA)
- `#FFFFFF` di atas `#C62828` (teks putih pada lencana Level 1 merah apel): **5.62:1** (Lulus AA)
- `#2C1810` di atas `#FDE68A` (teks gelap pada pita ajakan halaman depan): **13.54:1** (Lulus AA)

Untuk teks yang berada di atas ilustrasi alam atau langit, wajib diberi panel padat berwarna `#FFF9EE` atau `#FDE68A` dengan opasitas minimal 94% agar kontras tidak turun di area gambar yang cerah (R-25).

## Tipografi (R-06)

- **Jenis huruf:** Huruf sans-serif membulat yang mudah dibaca anak usia 5 sampai 6 tahun: **Nunito** untuk teks instruksi dan navigasi, serta **Fredoka** untuk judul game dan angka pilihan besar (disediakan secara lokal atau fallback `system-ui, -apple-system, sans-serif` agar bebas ketergantungan jaringan).
- **Alasan pemilihan:** Angka `3`, `4`, `5`, dan huruf terbuka pada Nunito/Fredoka meminimalkan kekeliruan pengenalan bentuk angka oleh anak pra-membaca, sekaligus ramah tanpa terlihat kaku seperti monospace.
- **Skala ukuran fluid (`clamp()`):**
  - Judul utama layar pembuka: `clamp(1.75rem, 3.8vw, 2.75rem)`
  - Teks instruksi soal: `clamp(1.125rem, 2.2vw, 1.45rem)` dengan `line-height: 1.45`
  - Angka pada tombol jawaban: `clamp(1.6rem, 3vw, 2.25rem)` (Bold)
  - Label tombol aksi & navigasi: `clamp(1rem, 1.5vw, 1.15rem)` (Bold), tanpa huruf kapital semua yang berjarak lebar.

## Bentuk, Elevasi, dan Radius (R-11, R-12, R-13)

- **Variasi radius (R-11):**
  - Kartu soal & papan kayu: `24px`
  - Tombol jawaban utama & tombol aksi: `18px` (bukan seragam kapsul untuk semua elemen)
  - Tombol ikon bulat (Rumah, Suara): `9999px` (lingkaran penuh, minimal `48px` x `48px`)
  - Kotak pilihan kartu gambar (Level 3 & Level 5): `16px` dengan garis tepi `3px` saat fokus atau dipilih.
- **Elevasi & bayangan (R-12):** Hanya tombol interaktif yang dapat ditekan dan papan soal utama yang memakai bayangan/garis bawah taktil (`0 4px 0 rgba(...)`) agar anak mudah membedakan mana elemen yang bisa diklik dan mana ilustrasi latar.
- **Pengelompokan (Anti-Nested Boxes):** Hindari kotak berlapis-lapis di dalam kartu. Satu wadah kartu soal langsung berisi objek dan teks instruksi tanpa membungkus setiap ikon di dalam kotak terpisah lagi.
- **Tanpa glow berlebih (R-13):** Efek sorotan hanya muncul sementara pada objek atau tombol yang baru saja dipilih anak atau saat fokus keyboard (`:focus-visible`).

## Prinsip Responsif dan Aksesibilitas Web (R-03, R-32, R-39, R-40)

1. **Tiga kondisi tata letak (bukan dua keadaan):**
   - **Ponsel sempit (`< 640px`):** Elemen ditumpuk vertikal; karakter pendamping tampil ringkas di atas/samping balon dialog agar area objek soal tetap lega dan bebas scroll horizontal.
   - **Tablet (`640px` sampai `1023px`):** Tata letak dua kolom adaptif atau grid 2 kolom nyaman untuk interaksi sentuh layar tablet.
   - **Laptop/Desktop (`>= 1024px`):** Komposisi kanvas panggung 16:10/16:9 terpusat seperti pada Gambar 1, karakter pendamping di sisi kiri dan area interaksi di sisi kanan.
2. **Target sentuh minimal `48px` x `48px`** (melebihi syarat 44px pada R-03); tombol jawaban utama minimal tinggi `68px` dengan jarak antar-target minimal `16px`.
3. **Semantik HTML & Keyboard (R-32, R-39):**
   - Seluruh aksi memakai `<button type="button">` asli, navigasi memakai kontrol berlabel jelas, tanpa `div`/`span` yang bisa diklik.
   - `cursor: pointer` pada seluruh kontrol aktif dan `cursor: not-allowed` pada tombol terkunci/nonaktif.
   - Indikator `:focus-visible` tebal (`3px solid #2C1810` + ring luar terang) yang kontras di setiap warna tombol.
   - Seluruh interaksi drag-and-drop memiliki alternatif satu klik/ketuk dan dapat dioperasikan penuh via `Tab`, `Enter`, `Space`, dan `Escape` (untuk menutup dialog).
   - Landmark dokumen lengkap (`<html lang="id">`, `<header>`, `<main>`, `<footer>`, satu `<h1>` per layar aktif, tanpa `user-scalable=no`).
4. **Performa & Dimensi Media (R-40):** Semua SVG/ilustrasi memiliki `width`, `height`, atau `aspect-ratio` eksplisit agar tidak terjadi pergeseran tata letak (CLS) saat halaman dimuat.
