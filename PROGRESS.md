# Progress dan Memory Tracker: Petualangan Matematika di Negeri Pelangi

> File ini mencatat status pengerjaan, keputusan arsitektur, inventaris file, dan catatan memori antarsesi agar progres tetap terjaga.

## Ringkasan Status Saat Ini

- **Fase aktif:** Implementasi game web lengkap (`M3` sampai `M6`) selesai dan build produksi (`tsc -b && vite build`) berhasil. Server dev berjalan di `http://localhost:5173/`.
- **Platform target:** Aplikasi Web Responsif (React + TypeScript + Vite).
- **Mode antislop:** Mode 1 (`DURING`), aktif bersama skill pendukung (`antislop-ui`, `antislop-copywriting`, `antislop-human`, `antislop-layoutmobile`, `antislop-code`).

---

## Papan Milestone

- [x] **M1: Analisis Dokumen Konsep**
  - Membaca `Konsep_Game_Edukasi_Petualangan_Matematika.docx` dan mengekstrak mockup visual `Gambar 1` (9 panel layar).
- [x] **M2: Arah Desain, Storyboard, PRD, dan Tracker (Web)**
  - Menyusun `DESIGN.md`, `STORYBOARD.md`, `PRD.md`, dan `PROGRESS.md`.
- [x] **M3: Setup Proyek Web (Vite + React + TypeScript)**
  - Membuat `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `src/vite-env.d.ts`, `src/styles/tokens.css`, dan `src/styles/global.css` dengan bundling font lokal (`@fontsource/fredoka`, `@fontsource/nunito`).
- [x] **M4: Sistem Audio, Penyimpanan Lokal, dan Bank Soal**
  - Mengimplementasikan `src/types/game.ts`, `src/utils/audio.ts` (57 klip MP3 suara Bahasa Indonesia alami `id-ID-GadisNeural` di `public/audio/` + Web Audio API chime lembut), `src/utils/storage.ts`, dan `src/data/questionBank.ts`.
- [x] **M5: Aset Ilustrasi Buku Cerita**
  - Membuat 3 latar pemandangan (`bg-opening.jpg`, `bg-map.jpg`, `bg-meadow.jpg`), 10 sprite karakter & properti berlatar transparan (`char-boy.png`, `char-girl.png`, `char-owl.png`, `mascot-bunny.png`, `mascot-fox.png`, `mascot-bear.png`, `mascot-turtle.png`, `mascot-deer.png`, `prop-basket.png`, `prop-trophy.png`), serta SVG objek matematika bergaya gradien halus.
- [x] **M6: Implementasi Layar Inti & 5 Level Permainan**
  - Memperbarui tampilan UI seluruh 10 layar agar sesuai gaya mockup Gambar 1 dengan peta interaktif 5 titik, keranjang anyaman terlukis, dan panel soal berkontras tinggi.
- [ ] **M7: Verifikasi Build, Uji Browser Langsung, dan Delivery Gate**
  - [x] Build produksi (`npm run build` / `tsc -b && vite build`) lulus dalam 1.73 detik tanpa error (`53` entri di `dist/assets`, `57` klip di `dist/audio`).
  - [x] Pemeriksaan 20 file sumber: `0` em dash, `0` kontrol non-semantik; server `http://localhost:5173/` merespons `HTTP 200` untuk HTML, gambar aset, dan audio MP3.
  - [ ] Uji klik otomatis di Chrome (`chrome_devtools`) masih menunggu remote debugging diaktifkan oleh pengguna.
- [x] **M8: Publikasi Repositori GitHub**
  - Menginisialisasi repo Git `main`, membuat `.gitignore` & `vercel.json`, login GitHub CLI (`erumaybe`), serta mengunggah seluruh kode game, aset, audio MP3, dokumen `.md`, dan `.docx` ke GitHub (`https://github.com/erumaybe/petualangan-matematika-negeri-pelangi`).
- [x] **M9: Deploy ke Vercel**
  - Terhubung langsung ke GitHub (`erumaybe/petualangan-matematika-negeri-pelangi`) melalui proyek Vercel `petualangan-matematika-negeri-pelangi` (`prj_kDtKloPdepliVbi5udpRMjglyIJN`).
  - Deploy Production (`main`) berhasil (`READY`) di `https://petualangan-matematika-negeri-pelan.vercel.app` (HTML, gambar aset, dan audio MP3 terverifikasi `HTTP 200`); push ke branch lain otomatis membuat Preview URL terpisah.
- [x] **M10: Optimasi WebP, Buah Lebih Besar, Tombol 3D, & HP Tanpa Scroll (Branch `revisi-ui-asset`)**
  - Mengompresi 13 gambar aset dari total 4.692 KB menjadi 476 KB WebP serta menambahkan preload aset pembuka dan prefetch sprite berikutnya.
  - Mempertahankan tata letak bersih versi awal, menghapus kotak putih di belakang apel pada keranjang Level 1, memangkas tinggi keranjang agar buah duduk alami di bibir keranjang, dan memperbesar ukuran buah (`88px` di Level 1, `72px` di Level 2, `70px` sampai `76px` di Level 3).
  - Memperbarui tombol dengan gaya bevel 3D bertingkat agar lebih jelas disentuh.
  - Merapikan layout ponsel (`< 640px`): maskot ringkas di samping nama, keranjang Level 2 & kartu Level 3 tetap berdampingan 2 kolom, dan jarak vertikal diringkas agar soal, buah, dan tombol jawaban muat dalam satu layar HP tanpa perlu scroll.

---

## Keputusan Arsitektur dan Perubahan Rencana

| Tanggal | Keputusan | Alasan |
|---|---|---|
| 2026-12-14 | Menggunakan antislop Mode 1 (`DURING`) | Pilihan langsung pengguna agar standar bebas slop diterapkan sejak perencanaan dan penulisan kode. |
| 2026-12-14 | Beralih dari APK native Android ke Web | Permintaan pembaruan rencana dari pengguna; selaras dengan dokumen konsep asli dan langsung dapat dibangun serta diuji di mesin saat ini. |
| 2026-12-14 | Memilih stack React + TypeScript + Vite + SVG kustom + Fontsource lokal | Menghasilkan web statis yang cepat, responsif, bebas dependensi jaringan eksternal pada runtime (R-40), serta mudah diakses via keyboard/sentuhan. |
| 2026-12-14 | Dial Liveliness ditetapkan `ENERGY 2 / RHYTHM 2 / MOTION 2` | Menjaga suasana ceria ramah anak Kelompok B tanpa membebani perhatian atau membuat animasi berlebihan. |

---

## Inventaris File di Workspace

| File | Peran | Status |
|---|---|---|
| `Konsep_Game_Edukasi_Petualangan_Matematika.docx` | Sumber konsep pembelajaran & Gambar 1 | Referensi |
| `DESIGN.md` | Arah visual, palet terukur WCAG AA, tipografi, dan aturan UI | Selesai |
| `STORYBOARD.md` | Alur 10 layar (S1 sampai S10), skrip suara, dan responsif | Selesai |
| `PRD.md` | Spesifikasi kebutuhan fungsional, non-fungsional, dan arsitektur web | Selesai |
| `PROGRESS.md` | Catatan progres, keputusan, dan memori antarsesi | Aktif |
| `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html` | Konfigurasi proyek React + TypeScript + Vite | Selesai |
| `src/styles/tokens.css`, `src/styles/global.css` | Token desain WCAG AA dan gaya responsif 3 breakpoint | Selesai |
| `src/types/game.ts`, `src/data/questionBank.ts` | Tipe data dan 30 variasi soal Level 1 sampai 5 | Selesai |
| `src/utils/audio.ts`, `src/utils/storage.ts` | Narasi suara `id-ID`, synthesizer nada, `localStorage`, ekspor CSV | Selesai |
| `src/components/TopBar.tsx`, `src/components/illustrations/*` | Bilah atas bersama, ikon, objek matematika, dan karakter SVG | Selesai |
| `src/screens/*`, `src/App.tsx`, `src/main.tsx` | Seluruh layar permainan (S1 sampai S10) dan pengelola state | Selesai |

---

## Log Memori Sesi

### Sesi 2026-12-14
- **Yang sudah dikerjakan:**
  - Menginisialisasi proyek Vite + React + TypeScript + `@fontsource/fredoka` + `@fontsource/nunito`.
  - Mengimplementasikan seluruh 10 layar (`OpeningScreen`, `MapScreen`, `GuideScreen`, `LevelScreen` Level 1 sampai 5, `ClosingScreen`, `CompanionModal`) sesuai `DESIGN.md` dan `STORYBOARD.md`.
  - Menjalankan `npm run build` (`tsc -b && vite build`) dengan hasil sukses, serta memvalidasi 30/30 soal di `questionBank.ts` dan 20 file sumber terhadap aturan `antislop`.
  - Menjalankan server dev lokal di `http://localhost:5173/` (`HTTP 200`).
- **Hal yang belum selesai / perlu dilanjutkan:**
  - Uji klik otomatis melalui `chrome_devtools` terhambat karena Chrome pada mesin pengguna belum menyalakan remote debugging (`chrome://inspect/#remote-debugging`). Pengguna sudah dapat membuka langsung `http://localhost:5173/` di browser untuk mencoba game, atau mengaktifkan remote debugging bila ingin pengujian otomatis dijalankan penuh.
