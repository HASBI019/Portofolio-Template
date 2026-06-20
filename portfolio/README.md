# Portfolio — Struktur File

```
portfolio/
├── index.html          ← halaman utama, buka ini di browser
├── css/
│   └── style.css       ← semua styling
├── js/
│   ├── cursor.js        ← efek glow ngikutin mouse
│   ├── typing.js        ← efek terminal "ketik" + fade-in hero
│   ├── scroll-reveal.js ← animasi muncul pas di-scroll
│   ├── skills.js        ← animasi progress bar skill
│   └── konami.js        ← easter egg konami code
└── assets/              ← taruh foto kamu di sini
```

## Cara pasang foto kamu
1. Taruh file foto di folder `assets/`, misal `assets/foto-kamu.jpg`
2. Buka `index.html`, cari bagian `FOTO PROFIL` di hero section
3. Hapus teks placeholder `[FOTO KAMU DI SINI]`
4. Un-comment baris `<img id="profile-photo" src="assets/foto-kamu.jpg" ...>`
5. Hapus juga class `placeholder` dari div `profile-photo-wrap` biar stylingnya pas buat foto beneran

Pola yang sama berlaku buat slot foto di section **Hobi** (`.hobby-img-wrap`) — termasuk slot anime favorit kamu. Catatan: taruh fan-art/screenshot punya kamu sendiri di situ ya, bukan gambar yang Claude generate, karena karakter anime itu IP berhak cipta milik penciptanya.

## Section baru
- **Experience & Organisasi**: ada 2 badge di timeline — `Kerja Praktik` (cyan) dan `Organisasi` (magenta). Isi `[ORG_*]` di `index.html` buat pengalaman organisasi/UKM/komunitas kamu.
- **Hobi**: 4 card dengan slot foto masing-masing (AI coding, anime, Roblox Studio, billiard). Tambah/kurangi card sesuai kebutuhan, tinggal copy-paste blok `.hobby-card`.

## Kenapa lebih ringan dari versi sebelumnya?
- Glow cursor sekarang pakai `requestAnimationFrame` + `transform`, bukan ngegerakin posisi tiap pixel mousemove tanpa throttle
- Filter `blur()` yang berat dihapus, diganti radial-gradient biasa
- Scanline overlay full-screen dihapus (paling berat, render-nya di-recalculate terus)
- Semua animasi pakai `transform`/`opacity` (GPU-friendly), bukan properti yang bikin reflow

## Edit konten
Cari teks dalam `[BRACKET]` di `index.html` — itu semua placeholder yang perlu diganti. Detail lengkap ada di komentar paling atas `css/style.css`.
