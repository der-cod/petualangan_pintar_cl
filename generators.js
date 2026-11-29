import { factors, isPrime, rnd, pick, shuffle } from './math.js';

// Bentuk soal: {kompetensi, level, q, options, answerIndex, hint, explain, errorTag}
function build(base, correct, wrongs) {
  const opts = shuffle([correct, ...wrongs]);
  return { ...base, options: opts.map(String), answerIndex: opts.indexOf(correct) };
}
const uniqueWrongs = (correct, cands, n = 3) => [...new Set(cands.filter(x => x !== correct && x > 0))].slice(0, n);
const NAMA = ['Ayu', 'Budi', 'Citra', 'Dimas', 'Rani', 'Fajar'];
const BENDA = ['kue', 'permen', 'kelereng', 'stiker'];

export const generators = {
  faktor() {
    const N = pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 48, 60]);
    const f = pick(factors(N).filter(x => x > 1 && x < N));
    const bad = []; for (let x = 2; x < N && bad.length < 8; x++) if (N % x !== 0) bad.push(x);
    return build({ kompetensi: 'faktor', level: 1, q: `Manakah yang merupakan faktor dari ${N}?`,
      hint: `Faktor adalah bilangan yang membagi ${N} tanpa sisa.`,
      explain: `${N} ÷ ${f} = ${N / f} tanpa sisa, jadi ${f} adalah faktor dari ${N}. Bilangan lain menyisakan sisa jika membagi ${N}.`,
      errorTag: 'Mengira faktor sama dengan kelipatan' }, f, shuffle(bad).slice(0, 3));
  },
  kelipatan() {
    const k = pick([3, 4, 5, 6, 7, 8, 9]); const m = rnd(3, 9); const c = k * m;
    const w = []; for (let x = c - 3; x <= c + 3; x++) if (x > 0 && x % k !== 0) w.push(x);
    return build({ kompetensi: 'kelipatan', level: 2, q: `Manakah yang merupakan kelipatan ${k}?`,
      hint: `Kelipatan ${k} didapat dari ${k} × 1, ${k} × 2, ${k} × 3, dan seterusnya.`,
      explain: `${c} = ${k} × ${m}, jadi ${c} adalah kelipatan ${k}. Bilangan lain tidak bisa dibagi ${k} tanpa sisa.`,
      errorTag: 'Mengira kelipatan sama dengan faktor' }, c, shuffle(w).slice(0, 3));
  },
  banyakFaktor() {
    const N = pick([12, 16, 18, 20, 24, 28, 30, 36, 40, 42, 48]); const c = factors(N).length;
    return build({ kompetensi: 'faktor', level: 2, q: `Ada berapa faktor dari ${N}?`,
      hint: 'Cari semua pasangan perkalian yang hasilnya sama dengan bilangan itu.',
      explain: `Faktor ${N}: ${factors(N).join(', ')}. Jumlahnya ${c}.`,
      errorTag: 'Lupa menghitung 1 dan bilangan itu sendiri' }, c, uniqueWrongs(c, [c - 1, c + 1, c + 2, c - 2, N / 2]));
  },
  ceritaKelipatan() {
    const k = pick([4, 5, 6, 8, 10, 12]); const m = rnd(3, 8); const c = k * m;
    return build({ kompetensi: 'kelipatan', level: 3,
      q: `Sebuah bus berangkat pertama kali pada menit ke-${k}, lalu berangkat lagi setiap ${k} menit. Pada menit ke berapa bus berangkat untuk ke-${m} kalinya?`,
      hint: `Keberangkatan terjadi pada kelipatan ${k}. Cari kelipatan ke-${m}.`,
      explain: `Keberangkatan: ${k}, ${k * 2}, ${k * 3}, ... Kelipatan ke-${m} adalah ${k} × ${m} = ${c}. Jadi bus berangkat ke-${m} pada menit ke-${c}.`,
      errorTag: `Menjumlahkan ${k} + ${m}, bukan mengalikan` }, c, uniqueWrongs(c, [k + m, c - k, c + k, c + 1, k * (m + 2)]));
  },
  ceritaFaktor() {
    const N = pick([12, 16, 18, 20, 24, 30, 36]); const nama = pick(NAMA); const b = pick(BENDA); const c = factors(N).length;
    return build({ kompetensi: 'faktor', level: 3,
      q: `${nama} punya ${N} ${b}. ${nama} ingin membagi semuanya ke beberapa kotak, setiap kotak berisi sama banyak dan tidak ada sisa. Ada berapa pilihan banyak kotak? (1 kotak juga boleh)`,
      hint: `Banyak kotak harus membagi ${N} tanpa sisa. Cari faktor ${N}.`,
      explain: `Banyak kotak harus faktor dari ${N}: ${factors(N).join(', ')}. Jadi ada ${c} pilihan.`,
      errorTag: 'Tidak mengubah soal cerita menjadi faktor' }, c, uniqueWrongs(c, [c - 1, c + 1, c + 2, N / 2, c - 2]));
  },
  prima() {
    const n = pick([7, 9, 11, 13, 15, 17, 21, 23, 25, 27, 29, 33]); const ans = isPrime(n) ? 'Prima' : 'Bukan prima';
    return { kompetensi: 'faktor', level: 1, q: `Apakah ${n} bilangan prima?`, options: ['Prima', 'Bukan prima'],
      answerIndex: ['Prima', 'Bukan prima'].indexOf(ans),
      hint: 'Bilangan prima hanya punya tepat dua faktor: 1 dan dirinya sendiri.',
      explain: `Faktor ${n}: ${factors(n).join(', ')}. ${isPrime(n) ? 'Hanya dua faktor, jadi prima.' : 'Lebih dari dua faktor, jadi bukan prima.'}`,
      errorTag: 'Salah menentukan bilangan prima' };
  },
};

export function makeSession(komp, n = 10) {
  const names = Object.keys(generators), seen = new Set(), out = []; let guard = 0;
  while (out.length < n && guard++ < 500) {
    const q = generators[pick(names)]();
    if (komp && !komp.includes(q.kompetensi)) continue;
    if (seen.has(q.q)) continue;
    seen.add(q.q); out.push(q);
  }
  return out;
}
export const remedial = komp => { for (let i = 0; i < 50; i++) { const q = generators[pick(Object.keys(generators))](); if (q.kompetensi === komp && q.level <= 2) return q; } return generators.faktor(); };
