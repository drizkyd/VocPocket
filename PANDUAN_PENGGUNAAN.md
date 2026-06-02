# 🎓 Panduan Penggunaan untuk Guru dan Siswa

## Untuk Guru

### Persiapan Kelas

#### 1. Setup Awal
- Install Node.js di komputer lab
- Clone/copy project ke setiap komputer
- Jalankan `npm install` di setiap komputer
- Test `npm run dev` untuk memastikan semuanya berjalan

#### 2. Persiapan Materi
- Tentukan jurusan siswa
- Pilih vocabulary yang akan diajarkan
- Siapkan skenario praktik yang relevan dengan dunia kerja

#### 3. Strategi Pembelajaran

**Pertemuan 1: Pengenalan Platform**
- Tunjukkan fitur-fitur utama
- Biarkan siswa explore Home page
- Jelaskan cara menggunakan setiap fitur

**Pertemuan 2-3: Vocabulary Learning**
- Siswa belajar vocabulary sesuai jurusan
- Gunakan flip cards untuk interaksi
- Diskusikan pronunciation dan contoh kalimat
- Siswa tandai vocabulary yang sudah dipelajari

**Pertemuan 4: Quiz Game**
- Siswa mainkan quiz untuk test pemahaman
- Lihat skor dan feedback
- Diskusikan jawaban yang salah

**Pertemuan 5: Practical Activities**
- Siswa latih percakapan dengan skenario
- Guru memberikan feedback
- Diskusikan jawaban yang lebih baik

### Monitoring Siswa

#### Cara Melihat Progress
1. Lihat "Tandai Sudah Dipelajari" di Vocabulary Lesson
2. Lihat skor di Quiz Game
3. Lihat feedback di Practical Activities

#### Tips Motivasi
- Buat kompetisi quiz antar siswa
- Berikan reward untuk siswa dengan progress terbaik
- Diskusikan vocabulary yang sulit
- Hubungkan dengan situasi kerja nyata

### Customization untuk Kelas

#### Menambah Vocabulary Spesifik
Jika ada vocabulary khusus untuk industri lokal:
1. Edit `src/data/vocabularyData.js`
2. Tambah vocabulary baru
3. Restart dev server

#### Mengubah Skenario Praktik
Edit `src/components/PracticalActivity.jsx`:
```javascript
const activities = {
  perhotelan: [
    {
      id: 1,
      scenario: 'Skenario baru Anda',
      correctAnswers: ['Jawaban 1', 'Jawaban 2'],
      hint: 'Petunjuk'
    }
  ]
}
```

### Penilaian

#### Rubrik Penilaian Vocabulary
- **Excellent**: Siswa dapat menggunakan vocabulary dalam konteks
- **Good**: Siswa dapat mengingat arti dan contoh
- **Fair**: Siswa dapat mengingat arti
- **Poor**: Siswa belum menguasai

#### Rubrik Penilaian Quiz
- **Score 90-100**: Excellent
- **Score 80-89**: Good
- **Score 70-79**: Fair
- **Score <70**: Perlu remedial

#### Rubrik Penilaian Praktik
- **Excellent**: Jawaban grammatically correct dan natural
- **Good**: Jawaban correct tapi kurang natural
- **Fair**: Jawaban ada kesalahan tapi bisa dipahami
- **Poor**: Jawaban tidak sesuai atau tidak bisa dipahami

---

## Untuk Siswa

### Cara Memulai

#### Step 1: Buka Platform
1. Buka browser
2. Ketik `http://localhost:3000` (atau IP address dari guru)
3. Klik tombol untuk memulai

#### Step 2: Pilih Jurusan
- Klik jurusan Anda (Perhotelan, Tata Busana, dll)
- Setiap jurusan memiliki vocabulary yang berbeda

#### Step 3: Mulai Belajar
- Pilih fitur yang ingin digunakan
- Ikuti instruksi di layar

### Fitur Vocabulary Lessons

#### Cara Menggunakan Flip Cards
1. Lihat kartu dengan kata Bahasa Inggris
2. Baca pronunciation (cara pengucapan)
3. Klik kartu untuk melihat arti
4. Baca contoh kalimat dan terjemahannya
5. Klik lagi untuk kembali ke depan

#### Tips Belajar Vocabulary
- Ulangi setiap kata 3-5 kali
- Coba pronounce dengan benar
- Buat contoh kalimat sendiri
- Tandai sebagai "Sudah Dipelajari" setelah menguasai

#### Tracking Progress
- Lihat progress bar di atas
- Lihat berapa vocabulary yang sudah dipelajari
- Target: Pelajari semua vocabulary dalam satu jurusan

### Fitur Quiz Game

#### Cara Bermain
1. Pilih jurusan
2. Klik "Mulai Quiz"
3. Baca pertanyaan
4. Pilih jawaban yang benar
5. Lihat feedback
6. Lanjut ke pertanyaan berikutnya

#### Tips Menjawab Quiz
- Baca pertanyaan dengan teliti
- Pikirkan arti setiap pilihan jawaban
- Jika tidak yakin, gunakan proses eliminasi
- Lihat feedback untuk belajar dari kesalahan

#### Scoring
- Setiap jawaban benar = 1 poin
- Lihat skor akhir di akhir quiz
- Coba lagi untuk meningkatkan skor

### Fitur Practical Activities

#### Cara Latihan
1. Pilih jurusan
2. Baca skenario situasi kerja
3. Tulis jawaban dalam Bahasa Inggris
4. Klik "Periksa Jawaban"
5. Lihat feedback
6. Lanjut ke aktivitas berikutnya

#### Tips Menjawab
- Baca skenario dengan teliti
- Gunakan vocabulary yang sudah dipelajari
- Gunakan petunjuk (hint) jika perlu
- Jangan takut membuat kesalahan - itu bagian dari belajar

#### Contoh Jawaban Baik
- Gunakan kalimat lengkap
- Gunakan grammar yang benar
- Gunakan vocabulary yang tepat
- Jawaban harus sesuai dengan skenario

### Strategi Belajar Efektif

#### Jadwal Belajar
- **Hari 1-2**: Pelajari semua vocabulary
- **Hari 3**: Mainkan quiz game
- **Hari 4-5**: Latihan percakapan
- **Hari 6**: Review dan ulangi

#### Teknik Belajar
1. **Spaced Repetition**: Ulangi vocabulary setiap hari
2. **Active Recall**: Coba ingat tanpa melihat kartu
3. **Contextual Learning**: Hubungkan dengan pekerjaan Anda
4. **Peer Learning**: Belajar dengan teman

#### Cara Meningkatkan Skor Quiz
- Pelajari vocabulary dengan baik
- Pahami contoh kalimat
- Latihan berkali-kali
- Catat vocabulary yang sering salah

### Troubleshooting

#### Masalah: Tidak bisa membuka website
- **Solusi**: Pastikan URL benar (tanya guru)
- **Solusi**: Refresh browser (Ctrl+R)
- **Solusi**: Cek koneksi internet

#### Masalah: Kartu tidak bisa di-flip
- **Solusi**: Klik di tengah kartu
- **Solusi**: Refresh halaman
- **Solusi**: Coba browser lain

#### Masalah: Quiz tidak bisa dijawab
- **Solusi**: Pastikan sudah memilih jawaban
- **Solusi**: Refresh halaman
- **Solusi**: Tanya guru

### Tips Sukses

✅ **DO**
- Belajar secara konsisten
- Ulangi vocabulary yang sulit
- Gunakan petunjuk dengan bijak
- Diskusikan dengan teman
- Tanya guru jika ada yang tidak mengerti

❌ **DON'T**
- Jangan mencontek jawaban teman
- Jangan skip vocabulary yang sulit
- Jangan hanya mengandalkan quiz
- Jangan belajar hanya sebelum ujian
- Jangan takut membuat kesalahan

### Sumber Daya Tambahan

#### Untuk Pronunciation
- Dengarkan guru mengucapkan
- Coba ulangi dengan benar
- Minta feedback dari guru

#### Untuk Contoh Kalimat
- Lihat contoh di kartu
- Buat contoh sendiri
- Diskusikan dengan teman

#### Untuk Praktik Lebih
- Minta guru untuk skenario tambahan
- Latihan dengan teman
- Tonton video Bahasa Inggris untuk industri Anda

---

## Untuk Orang Tua

### Cara Mendukung Anak

#### Monitoring Progress
- Tanya anak tentang vocabulary yang dipelajari
- Lihat skor quiz anak
- Dengarkan anak mempraktikkan percakapan

#### Motivasi
- Apresiasi usaha anak
- Berikan reward untuk progress
- Hubungkan dengan karir masa depan

#### Dukungan Teknis
- Pastikan komputer/HP berfungsi baik
- Pastikan koneksi internet stabil
- Bantu jika ada masalah teknis

---

## FAQ

**Q: Berapa lama waktu yang dibutuhkan untuk menguasai satu jurusan?**
A: Sekitar 2-3 minggu dengan belajar konsisten 30 menit per hari.

**Q: Apakah bisa belajar offline?**
A: Saat ini belum, tapi akan ditambahkan di versi mendatang.

**Q: Bagaimana jika lupa password?**
A: Saat ini tidak ada login, jadi tidak ada password.

**Q: Bisa diakses dari HP?**
A: Ya, website ini mobile-friendly dan bisa diakses dari HP.

**Q: Apakah ada sertifikat setelah selesai?**
A: Belum ada, tapi guru bisa memberikan sertifikat sendiri.

---

**Selamat belajar dan semoga sukses! 🌟**
