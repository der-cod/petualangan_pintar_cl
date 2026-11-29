// Pilot kelas 4: topik "Faktor dan Kelipatan". Bagian A–J mengikuti standar master prompt.
const grid = (r, c) => { const s = 22; let d = ''; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) d += `<circle cx="${12 + j * s}" cy="${12 + i * s}" r="8" fill="#F2A900"/>`; return `<svg viewBox="0 0 ${c * s + 4} ${r * s + 4}" role="img" aria-label="${r} baris, masing-masing ${c} benda" style="max-width:${c * s + 4}px">${d}</svg>`; };
export const kelas4 = [{
  id: 'faktor-kelipatan', judul: 'Faktor dan Kelipatan', kompetensi: ['faktor', 'kelipatan'],
  bagian: [
    { j: 'A. Apa yang akan dipelajari?', h: '<p>Kamu akan belajar mencari <b>faktor</b> (cara membagi rata tanpa sisa) dan <b>kelipatan</b> (hasil loncat dengan langkah yang sama).</p>' },
    { j: 'B. Mengapa penting?', h: '<p>Saat membagi 12 kue ke beberapa kotak sama rata, atau menghitung jadwal bus yang berangkat tiap 5 menit, kamu memakai faktor dan kelipatan.</p>' },
    { j: 'C. Konsep dasar', h: '<p><b>Faktor</b> dari 12 adalah bilangan yang membagi 12 tanpa sisa. <b>Kelipatan</b> dari 3 adalah 3, 6, 9, 12, ... (hasil 3 × 1, 3 × 2, 3 × 3, ...).</p>' },
    { j: 'D. Ilustrasi: 12 benda disusun rata', h: '<p>Setiap susunan rapi menunjukkan sepasang faktor:</p>' + grid(1, 12) + '<p>1 × 12</p>' + grid(2, 6) + '<p>2 × 6</p>' + grid(3, 4) + '<p>3 × 4</p><p>Maka faktor 12 adalah 1, 2, 3, 4, 6, 12.</p>' },
    { j: 'E. Contoh sehari-hari', h: '<p>Ibu punya 12 kue. Kue bisa dimasukkan ke 1, 2, 3, 4, 6, atau 12 kotak dengan isi sama banyak. Tidak bisa ke 5 kotak, karena ada sisa.</p>' },
    { j: 'F. Contoh soal dan pembahasan', h: `
      <p><b>1. (Mudah)</b> Apakah 4 faktor dari 12?<br>Diketahui: 12 dan 4. Ditanya: apakah 12 habis dibagi 4. Cara: 12 ÷ 4 = 3 tanpa sisa. Jawab: <b>ya</b>.</p>
      <p><b>2. (Sedang)</b> Tulis 4 kelipatan pertama dari 6.<br>Cara: 6 × 1, 6 × 2, 6 × 3, 6 × 4. Jawab: <b>6, 12, 18, 24</b>. Kita mengalikan karena kelipatan adalah loncatan 6 yang berulang.</p>
      <p><b>3. (Cerita)</b> Ayu punya 18 permen, dibagi ke kotak sama rata tanpa sisa. Berapa pilihan banyak kotak?<br>Cara berpikir: banyak kotak harus membagi 18 tanpa sisa, yaitu faktor 18 = 1, 2, 3, 6, 9, 18. Jawab: <b>6 pilihan</b>.</p>` },
    { j: 'G. Kesalahan yang sering terjadi', h: '<p>Anak menjawab "faktor dari 6 adalah 12" karena tertukar. <b>Salah:</b> 12 adalah kelipatan 6, bukan faktor. Faktor tidak pernah lebih besar dari bilangannya; kelipatan tidak pernah lebih kecil.</p>' },
    { j: 'I. Rangkuman', h: '<p><b>Faktor:</b> membagi tanpa sisa, selalu ≤ bilangannya.<br><b>Kelipatan:</b> hasil perkalian berulang, selalu ≥ bilangannya.</p>' },
    { j: 'J. Evaluasi pemahaman', h: '<p>Jelaskan dengan kata-katamu: mengapa 7 faktor dari 21, tetapi 21 bukan faktor dari 7? Lalu kerjakan latihan di bawah (level 1 sampai 3, termasuk soal cerita).</p>' },
  ],
}];
