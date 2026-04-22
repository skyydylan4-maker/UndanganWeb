# Undangan Pernikahan - Arif & Sinta

## Struktur File

```
wedding-invitation/
├── index.html                    # File utama undangan
├── google-apps-script-rsvp.js    # Script Google Apps untuk RSVP
├── img/
│   ├── opening-bg.png            # Background opening
│   ├── hero-bg.png               # Background hero
│   ├── ring.png                  # Foto cincin
│   ├── story1.png                # Cerita 1
│   ├── story2.png                # Cerita 2
│   ├── story3.png                # Cerita 3
│   ├── story4.png                # Cerita 4
│   ├── gift-bg.png               # Background hadiah
│   ├── gallery1.jpg              # Galeri 1
│   ├── gallery2.jpg              # Galeri 2
│   ├── gallery3.jpg              # Galeri 3
│   ├── gallery4.jpg              # Galeri 4
│   ├── gallery5.jpg              # Galeri 5
│   └── gallery6.jpg              # Galeri 6
└── SETUP-RSVP.md                 # Panduan setup RSVP
```

## Fitur

- Dark mode dengan aksen gold
- Fully responsive (mobile-first)
- Countdown timer
- Galeri foto dengan modal
- Lokasi acara dengan Google Maps
- RSVP form yang tersimpan ke Google Spreadsheet
- Fitur hadiah (transfer bank BCA, Mandiri, BNI, GoPay, OVO, DANA)
- QR Code untuk transfer
- Copy to clipboard untuk nomor rekening & alamat
- Ucapan & doa dari tamu
- Background music toggle

## Cara Setup RSVP Spreadsheet

### Langkah 1: Buat Google Sheets
1. Buka https://sheets.google.com
2. Buat spreadsheet baru

### Langkah 2: Deploy Google Apps Script
1. Di spreadsheet, klik **Extensions > Apps Script**
2. Hapus semua kode default
3. Copy seluruh isi file `google-apps-script-rsvp.js`
4. Paste ke editor Apps Script
5. Klik **Deploy > New deployment**
6. Pilih type: **Web app**
7. Execute as: **Me**
8. Who has access: **Anyone**
9. Klik **Deploy**
10. Copy URL deployment yang muncul

### Langkah 3: Update index.html
1. Buka file `index.html`
2. Cari baris: `const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';`
3. Ganti dengan URL yang sudah di-copy
4. Simpan file

### Langkah 4: Test RSVP
1. Buka file index.html di browser
2. Buka undangan
3. Scroll ke bagian RSVP
4. Isi form dan kirim
5. Cek Google Sheets - data akan muncul!

## Cara Deploy Website

### Option 1: GitHub Pages (Gratis)
1. Upload semua file ke repository GitHub
2. Buka Settings > Pages
3. Select branch: main
4. Website akan live di `https://username.github.io/repo-name/`

### Option 2: Netlify (Gratis)
1. Buka https://netlify.com
2. Drag & drop folder wedding-invitation
3. Website langsung live!

### Option 3: Vercel (Gratis)
1. Buka https://vercel.com
2. Import dari GitHub atau drag & drop
3. Website langsung live!

## Kustomisasi

### Ganti Nama Pengantin
Cari dan replace di index.html:
- "Arif Rahman" → Nama mempelai pria
- "Sinta Dewi" → Nama mempelai wanita

### Ganti Tanggal
Cari "20 Desember 2025" dan ganti dengan tanggal Anda

### Ganti Lokasi
Cari iframe Google Maps dan ganti src URL dengan lokasi Anda:
- Buka Google Maps
- Cari lokasi venue
- Klik "Share" > "Embed a map"
- Copy iframe src URL

### Ganti Nomor Rekening
Cari bagian section "HADIAH" dan ganti:
- Nomor rekening BCA
- Nomor rekening Mandiri
- Nomor rekening BNI
- Nomor e-wallet

### Ganti Gambar
Replace file gambar di folder `img/` dengan foto Anda.
Pastikan nama file tetap sama.
