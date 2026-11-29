// Indikator: min. 6 jawaban; akurasi 10 jawaban terakhir; "Menguasai" wajib ada soal cerita (level 3) benar.
export function masteryOf(history) {
  if (history.length < 6) return { label: 'Belum Menguasai', why: 'Baru sedikit latihan (kurang dari 6 soal).' };
  const last = history.slice(-10), acc = last.filter(h => h.ok).length / last.length;
  const cerita = last.some(h => h.level === 3 && h.ok);
  if (acc >= 0.8 && cerita) return { label: 'Menguasai', why: 'Akurasi ≥ 80% dan sudah benar pada soal cerita.' };
  if (acc >= 0.8) return { label: 'Sedang Berkembang', why: 'Akurasi baik, tetapi belum benar pada soal cerita.' };
  if (acc >= 0.5) return { label: 'Sedang Berkembang', why: 'Akurasi 50–79%.' };
  return { label: 'Belum Menguasai', why: 'Akurasi di bawah 50%.' };
}
