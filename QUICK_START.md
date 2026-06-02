# 🚀 Quick Start Guide - Interactive English

## Langkah 1: Buka Project di VS Code

1. Buka VS Code
2. File → Open Folder
3. Pilih folder `interactive-english`

## Langkah 2: Install Dependencies

Buka terminal di VS Code (Ctrl + `) dan jalankan:

```bash
npm install
```

Tunggu hingga semua dependencies terinstall (ini mungkin memakan waktu beberapa menit).

## Langkah 3: Jalankan Development Server

```bash
npm run dev
```

Browser akan otomatis membuka di `http://localhost:3000`

## 📱 Fitur yang Tersedia

### 1. 📚 Vocabulary Lessons
- Pilih jurusan Anda
- Lihat kartu vocabulary dengan gambar dan pronunciation
- Klik kartu untuk melihat arti dan contoh kalimat
- Tandai sebagai "Sudah Dipelajari"
- Lihat progress pembelajaran Anda

### 2. 🎮 Quiz Game
- Pilih jurusan
- Jawab pertanyaan multiple choice
- Dapatkan feedback langsung
- Lihat skor Anda

### 3. 💬 Practical Activities
- Pilih jurusan
- Baca skenario situasi kerja
- Tulis jawaban dalam Bahasa Inggris
- Dapatkan feedback untuk jawaban Anda

## 🎨 Struktur Halaman

### Home Page
- Pengenalan platform
- Fitur-fitur utama
- Tombol untuk mulai belajar

### Navigation Bar
- Logo untuk kembali ke home
- Tombol untuk akses Vocabulary, Quiz, dan Practice

## 📊 Vocabulary yang Tersedia

### Perhotelan 🏨
- Reservation, Check-in, Housekeeping, Concierge, Amenities

### Tata Busana 👗
- Fabric, Pattern, Seam, Hem, Embroidery

### Tata Boga 🍳
- Ingredient, Chop, Simmer, Garnish, Bake

### Kecantikan 💄
- Skincare, Moisturizer, Makeup, Facial, Sunscreen

### Pariwisata ✈️
- Tourist, Itinerary, Landmark, Accommodation, Souvenir

## 🔧 Customization

### Menambah Vocabulary Baru

Edit file `src/data/vocabularyData.js`:

```javascript
{
  id: 6,
  word: "New Word",
  pronunciation: "new-WORD",
  image: "🎯",
  meaning: "Arti baru",
  indonesian: "Terjemahan",
  exampleSentence: "This is an example sentence.",
  exampleTranslation: "Ini adalah contoh kalimat.",
  category: "Category Name"
}
```

### Menambah Jurusan Baru

1. Tambah di array `majors` di `vocabularyData.js`:
```javascript
{ id: 'newMajor', name: 'Nama Jurusan', icon: '🎯', color: 'bg-color-500' }
```

2. Tambah vocabulary untuk jurusan tersebut:
```javascript
newMajor: [
  { id: 1, word: "...", ... }
]
```

## 🛠️ Build untuk Production

```bash
npm run build
```

Hasil build akan ada di folder `dist/`

## 📱 Testing di Mobile

1. Jalankan `npm run dev`
2. Buka DevTools (F12)
3. Klik icon mobile device
4. Atau akses dari device lain di network yang sama dengan IP address

## 🐛 Troubleshooting

### Port 3000 sudah digunakan
```bash
npm run dev -- --port 3001
```

### Module not found error
```bash
rm -rf node_modules package-lock.json
npm install
```

### Styling tidak muncul
- Pastikan Tailwind CSS sudah terinstall
- Cek file `src/styles/index.css`
- Restart dev server

## 📚 File Penting

- `src/App.jsx` - Main component
- `src/components/` - Semua komponen
- `src/data/vocabularyData.js` - Data vocabulary
- `src/styles/index.css` - Global styles
- `tailwind.config.js` - Tailwind configuration

## 🎓 Tips Penggunaan

1. **Untuk Siswa**: Mulai dari Vocabulary Lessons, lalu Quiz, kemudian Practice
2. **Untuk Guru**: Gunakan sebagai media pembelajaran di kelas
3. **Untuk Orang Tua**: Monitor progress anak melalui fitur "Tandai Sudah Dipelajari"

## 📞 Support

Jika ada pertanyaan atau masalah, silakan:
1. Cek README.md untuk informasi lebih detail
2. Lihat file `.github/copilot-instructions.md` untuk setup details

---

**Selamat belajar! 🌟**
