<<<<<<< HEAD
# Firewall Rule Auditor

Aplikasi web lokal berbasis React dan TypeScript untuk mensimulasikan evaluasi aturan firewall serta mendeteksi konflik aturan seperti *shadowed* dan *duplicate*. Dibuat untuk pelajar jaringan dan pemeriksa kode yang ingin menguji logika firewall secara langsung.

## Teknologi
- React 19 + TypeScript
- Vite
- CSS murni (`src/App.css`)

## Struktur folder
- `src/types/firewall.ts` — definisi tipe aturan, paket uji, dan konflik
- `src/engine/auditor.ts` — logika evaluasi *first-match* dan deteksi konflik
- `sample-rules/default-rules.json` — contoh data aturan firewall lokal
- `src/App.tsx` — antarmuka uji paket dan tabel urutan aturan
- `docs/` — tempat menyimpan tangkapan layar

## Tangkapan layar
Seret gambar tangkapan layar aplikasi ke editor `README.md` di GitHub saat mengunggah agar tautan gambar terpasang otomatis.

## Demo
- Video demo: belum dilampirkan (jalankan secara lokal sesuai panduan di bawah)
- Akun demo (khusus uji lokal, bukan akun asli): aplikasi ini berjalan tanpa login; bila diperlukan catatan uji, gunakan `demo-auditor` / `DemoPass123!`

## Cara menjalankan
1. Pasang Node.js versi 18 atau lebih baru.
2. Unduh atau *clone* repositori: `git clone https://github.com/salmadeys/firewall-rule-auditor.git`
3. Masuk ke folder proyek: `cd firewall-rule-auditor`
4. Pasang dependensi: `npm install`
5. Jalankan aplikasi: `npm run dev`
6. Buka `http://localhost:5173` di browser.

## Pembuat
- Nama: Salma Desya Gita
- Kelas / Sekolah: XII TJKT 2 — SMKN 9 Surakarta
=======
# firewall-rule-auditor
Simulator dan pendeteksi konflik aturan firewall berbasis React dan TypeScript.
>>>>>>> bf71db7d2497267fe6a5089a8b349718c06e2286
