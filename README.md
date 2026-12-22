# Firewall Rule Auditor

Aplikasi web lokal berbasis React dan TypeScript untuk mensimulasikan evaluasi aturan firewall serta mendeteksi konflik aturan seperti *shadowed* dan *duplicate*. Dibuat untuk pelajar jaringan dan pemeriksa kode yang ingin menguji logika firewall secara langsung.

## Teknologi
- React + TypeScript
- Vite
- CSS murni (`src/App.css`)

## Struktur folder
- `src/types/firewall.ts` — definisi tipe aturan, paket uji, dan konflik
- `src/engine/auditor.ts` — logika evaluasi *first-match* dan deteksi konflik
- `sample-rules/default-rules.json` — contoh data aturan firewall lokal
- `src/App.tsx` — antarmuka uji paket dan tabel urutan aturan
- `docs/` — tempat menyimpan tangkapan layar

## Tangkapan layar
<img width="960" height="600" alt="screenshot-utama" src="https://github.com/user-attachments/assets/14d361e9-cdf9-4513-bf50-4c0bbdd11a30" />


## Demo
- Video demo: belum dilampirkan (jalankan lokal sesuai panduan di bawah)
- Akun demo (khusus uji lokal, bukan akun asli): aplikasi berjalan tanpa login; catatan uji lokal menggunakan `demo-auditor` / `DemoPass123!`

## Cara menjalankan
1. Pasang Node.js versi 18 atau lebih baru.
2. Clone repositori: `git clone https://github.com/salmadeys/firewall-rule-auditor.git`
3. Masuk ke folder: `cd firewall-rule-auditor`
4. Pasang dependensi: `npm install`
5. Jalankan aplikasi: `npm run dev`
6. Buka `http://localhost:5173` di browser.

## Pembuat
- Nama: Salma Desya Gita
- Kelas / Sekolah: XII TJKT 2 — SMKN 9 Surakarta
