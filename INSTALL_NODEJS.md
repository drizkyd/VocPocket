# 📦 Panduan Instalasi Node.js

## Langkah 1: Download Node.js

1. Buka browser dan kunjungi: https://nodejs.org/
2. Anda akan melihat 2 pilihan:
   - **LTS (Long Term Support)** - Versi stabil (RECOMMENDED)
   - **Current** - Versi terbaru dengan fitur baru

3. **Klik tombol LTS** untuk download versi stabil

## Langkah 2: Install Node.js

### Windows:
1. Buka file installer yang sudah didownload (biasanya bernama `node-vXX.X.X-x64.msi`)
2. Klik "Next" untuk memulai instalasi
3. Setujui License Agreement
4. Pilih lokasi instalasi (default sudah baik)
5. Pastikan opsi berikut tercentang:
   - ✅ Node.js runtime
   - ✅ npm package manager
   - ✅ Add to PATH
6. Klik "Install"
7. Tunggu hingga instalasi selesai
8. Klik "Finish"

### macOS:
1. Buka file installer (`.pkg`)
2. Ikuti wizard instalasi
3. Masukkan password jika diminta
4. Tunggu hingga selesai

### Linux:
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install nodejs npm

# Fedora
sudo dnf install nodejs npm
```

## Langkah 3: Verifikasi Instalasi

Buka Terminal/PowerShell dan jalankan:

```bash
node --version
npm --version
```

Anda seharusnya melihat nomor versi untuk kedua perintah di atas.

**Contoh output:**
```
v18.16.0
9.6.7
```

## Langkah 4: Jalankan Project

Setelah Node.js terinstall, buka Terminal/PowerShell dan jalankan:

```bash
cd "c:\Users\HP\OneDrive\Documents\NGABDI\interactive-english"
npm install
npm run dev
```

## Penjelasan Perintah:

- `npm install` - Menginstall semua dependencies yang diperlukan
- `npm run dev` - Menjalankan development server

Browser akan otomatis membuka di `http://localhost:3000`

## Troubleshooting

### Error: "npm is not recognized"
- Pastikan Node.js sudah terinstall dengan benar
- Restart Terminal/PowerShell setelah instalasi
- Cek apakah Node.js ada di PATH

### Error: "Port 3000 already in use"
```bash
npm run dev -- --port 3001
```

### Instalasi lambat
- Cek koneksi internet
- Coba gunakan npm cache clean:
```bash
npm cache clean --force
npm install
```

## Versi Node.js yang Direkomendasikan

- **Minimum**: Node.js 16+
- **Recommended**: Node.js 18 LTS atau lebih baru

## Setelah Instalasi Selesai

1. Buka Terminal/PowerShell
2. Navigasi ke folder project:
   ```bash
   cd "c:\Users\HP\OneDrive\Documents\NGABDI\interactive-english"
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Jalankan development server:
   ```bash
   npm run dev
   ```
5. Browser akan otomatis membuka platform di `http://localhost:3000`

---

**Selamat! Anda siap menggunakan Interactive English for Vocational Students!** 🎉

Jika ada pertanyaan, baca file dokumentasi lainnya atau cek troubleshooting di atas.
