# Petualangan Pintar (v0.1, Fase 1 + vertical slice kelas 4)

## Menjalankan
PWA butuh server HTTP (bukan buka file langsung):
    cd petualangan-pintar && python3 -m http.server 8080
Buka http://localhost:8080. Service worker aktif di localhost atau HTTPS (mis. GitHub Pages).

## Tes
    node tests/engine.test.mjs
Menguji 3000 soal acak: kunci, opsi unik, dan jawaban diverifikasi ulang terhadap definisi faktor/kelipatan/prima, plus logika penguasaan.

## Sudah ada
Profil, dashboard anak (XP, level, rekomendasi), materi kelas 4 "Faktor dan Kelipatan" (bagian A–J, kecuali H = latihan terpisah), latihan 10 soal acak tanpa duplikat dengan umpan balik, petunjuk dan soal remedial, penguasaan 3 kategori, dashboard orang tua, ekspor/impor JSON, manifest dan service worker.

## Belum ada
Kelas 1–3, 5–6 dan topik kelas 4 lainnya; soal isian; Game Center; misi/lencana/streak/tantangan harian; grafik waktu; ikon PNG; avatar; IndexedDB (saat ini localStorage). Pengujian di browser/perangkat nyata dan uji offline belum dilakukan.
