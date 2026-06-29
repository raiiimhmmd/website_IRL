# Innova Reborn Lovers — Website Komunitas

Website profil komunitas Toyota Kijang Innova Reborn Indonesia.

## Struktur Folder

```
innova-reborn-lovers/
├── assets/
│   ├── removebglogoj.png     ← Logo komunitas
│   └── qr_linktree.png       ← QR code Linktree
│
├── components/
│   ├── nav.html              ← Navigasi (1 sumber untuk semua halaman)
│   └── footer.html           ← Footer (1 sumber untuk semua halaman)
│
├── css/
│   ├── style.css             ← Base styles (dipakai semua halaman)
│   ├── galeri.css            ← Styles khusus galeri.html
│   ├── berita.css            ← Styles khusus berita.html
│   └── tentang.css           ← Styles khusus tentang.html
│
├── js/
│   ├── components.js         ← Muat nav & footer, set link aktif otomatis
│   ├── main.js               ← Scroll reveal + flow alur (index.html)
│   ├── galeri.js             ← Filter & search galeri
│   └── berita.js             ← Filter & search berita
│
├── index.html                ← Halaman utama
├── galeri.html               ← Galeri event & foto
├── berita.html               ← Berita & artikel
├── tentang.html              ← Tentang, sejarah, visi misi, pengurus
└── README.md
```

## Cara Menjalankan Lokal

Karena `components.js` menggunakan `fetch()` untuk memuat nav dan footer,
file **tidak bisa** dibuka langsung via `file://` di browser (CORS block).

Gunakan server lokal:

```bash
# Cara 1 — Node.js (direkomendasikan)
npx serve .

# Cara 2 — Python (jika sudah terinstall)
python3 -m http.server 8080

# Cara 3 — VS Code
# Install ekstensi "Live Server", klik kanan index.html → Open with Live Server
```

Lalu buka `http://localhost:3000` (atau port yang tampil) di browser.

## Cara Update Nav atau Footer

Cukup edit **satu file**:

- Nav → `components/nav.html`
- Footer → `components/footer.html`

Semua halaman akan otomatis menggunakan versi terbaru.

## Cara Tambah Halaman Baru

1. Buat file HTML baru (misal `forum.html`)
2. Gunakan template berikut:

```html
<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Forum — Innova Reborn Lovers</title>
    <link rel="stylesheet" href="css/style.css" />
    <!-- tambahkan css halaman di sini jika perlu -->
  </head>
  <body>
    <div class="texture"></div>
    <div id="nav-placeholder"></div>

    <main>
      <!-- konten halaman di sini -->
    </main>

    <div id="footer-placeholder"></div>
    <script src="js/components.js"></script>
    <script src="js/main.js"></script>
  </body>
</html>
```

3. Tambahkan entry di `js/components.js` pada `PAGE_NAV_MAP`:

```js
'forum.html': 'forum',
```

4. Tambahkan link di `components/nav.html`:

```html
<a href="forum.html" data-nav="forum">Forum</a>
```

## Aset yang Perlu Diganti

| File | Keterangan |
|------|-----------|
| `assets/removebglogoj.png` | Logo komunitas (sudah ada) |
| `assets/qr_linktree.png` | QR Linktree (sudah ada) |
| Foto galeri | Ganti `.galeri-placeholder` dengan `<img>` |
| Foto berita | Ganti `.artikel-placeholder` dengan `<img>` |
| Foto pengurus | Ganti `.avatar-placeholder` dengan `<img>` |
| Link sosmed | Update di `components/footer.html` |
