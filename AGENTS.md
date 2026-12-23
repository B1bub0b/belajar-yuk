# Aturan Arsitektur Proyek (`belajar-yuk`)

Aturan wajib berikut berlaku untuk setiap perubahan, penambahan fitur, penambahan konten soal, dan refactoring di repositori ini.

## 1. Modular (Separation of Concerns)
- Jangan menumpuk banyak logika atau tampilan dalam satu file besar.
- Usahakan setiap file komponen (`.tsx`) dan logika (`.ts`) maksimal sekitar **250-300 baris**.
- Jika sebuah file mulai melebihi batas tersebut, pecah menjadi sub-komponen, custom hook, atau helper terpisah yang jelas tanggung jawabnya.

## 2. Struktur Data per Pulau & Mapel
- Pisahkan data soal dan materi ke file tersendiri per pulau di dalam subfolder mata pelajaran:
  - Contoh untuk PAI: `src/data/pai/quranHadits.ts`, `src/data/pai/akidahAkhlak.ts`, `src/data/pai/fiqih.ts`, `src/data/pai/ski.ts`.
  - Contoh untuk mapel lain di masa depan: `src/data/english/...`.
- Gabungkan data per pulau melalui file `index.ts` kecil sebagai pintu ekspor tunggal.

## 3. Pemisahan Logika & Gaya
- Letakkan logika murni dan stateful helper (seperti acak soal/opsi, perhitungan skor/bintang, helper canvas, timer) di `src/utils/` atau `src/hooks/`.
- Letakkan CSS khusus (seperti styling font Arab, `@keyframes` animasi, utility khusus) di `src/styles/` agar tidak menumpuk dalam satu file CSS utama.

## 4. Komponen UI Data-Driven
- Komponen peta, briefing, dan battle tidak boleh mengunci teks, label, atau tema khusus PAI secara statis (hardcoded).
- Semua teks, warna tema, landmark, ikon, dan konten harus bersumber dari data konfigurasi agar komponen bisa langsung dipakai ulang untuk mata pelajaran lain (seperti Bahasa Inggris) tanpa duplikasi kode.

## 5. Keamanan Perubahan & Verifikasi Build
- Setiap kali melakukan refactor, menambah konten, atau menambah fitur, pastikan seluruh mekanik dan alur game yang sudah berjalan tidak rusak.
- Selalu tutup setiap pekerjaan perubahan kode dengan menjalankan `npm run build` hingga selesai tanpa error TypeScript maupun build.
