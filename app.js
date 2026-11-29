import { load, save, exportJSON, importJSON, level } from '../core/storage.js';
import { masteryOf } from '../core/mastery.js';
import { makeSession, remedial } from '../engine/generators.js';
import { kelas4 } from '../curriculum/kelas4.js';

let S = load(); const $ = document.getElementById('app'); let sesi = null;
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KOMP = { faktor: 'Faktor', kelipatan: 'Kelipatan' };
const commit = () => save(S);

function setup() {
  $.innerHTML = `<h1>Halo, ayo mulai petualangan!</h1><div class="panel"><label for="nm">Nama kamu</label><input id="nm" autocomplete="off">
  <label for="kl">Kelas</label><select id="kl" style="font:inherit;padding:.6rem;border-radius:12px;width:100%"><option value="4">Kelas 4 (materi tersedia)</option></select>
  <p><small>Kelas lain belum tersedia. Data hanya tersimpan di perangkat ini.</small></p><button id="go">Mulai</button></div>`;
  document.getElementById('go').onclick = () => { const n = document.getElementById('nm').value.trim(); if (!n) return document.getElementById('nm').focus(); S.profil = { nama: n, kelas: 4 }; commit(); route(); };
}
function stats() {
  const by = {}; for (const k in KOMP) by[k] = S.riwayat.filter(h => h.komp === k);
  return by;
}
function beranda() {
  const by = stats(), total = S.riwayat.length, benar = S.riwayat.filter(h => h.ok).length;
  const lemah = Object.keys(KOMP).sort((a, b) => ['Belum Menguasai', 'Sedang Berkembang', 'Menguasai'].indexOf(masteryOf(by[a]).label) - ['Belum Menguasai', 'Sedang Berkembang', 'Menguasai'].indexOf(masteryOf(by[b]).label))[0];
  $.innerHTML = `<h1>Hai, ${esc(S.profil.nama)}!</h1><div class="panel"><span class="stat"><b>${S.xp}</b>XP</span><span class="stat"><b>${level(S.xp)}</b>Level</span><span class="stat"><b>${total}</b>soal dikerjakan</span></div>
  <div class="panel"><h2 style="margin:0">Berikutnya</h2><p>${total ? `Latih lagi <b>${KOMP[lemah]}</b>, karena itu yang paling perlu dikuatkan.` : 'Mulai dengan membaca materi Faktor dan Kelipatan.'}</p><a class="btn" href="#/materi">Belajar materi</a> <a class="btn" href="#/latihan">Latihan 10 soal</a></div>`;
}
function materi() {
  $.innerHTML = '<h1>Kelas 4: Faktor dan Kelipatan</h1>' + kelas4[0].bagian.map(b => `<section class="panel"><h2 style="margin-top:0">${b.j}</h2>${b.h}</section>`).join('') + '<a class="btn" href="#/latihan">Kerjakan latihan</a>';
}
function latihan() {
  if (!sesi) sesi = { qs: makeSession(kelas4[0].kompetensi, 10), i: 0, benar: 0 };
  const { qs, i } = sesi;
  if (i >= qs.length) { const sk = Math.round(sesi.benar / sesi.total * 100); const t = sesi.total; sesi = null;
    $.innerHTML = `<h1>Sesi selesai!</h1><div class="panel"><span class="stat"><b>${sk}%</b>benar</span><p>Kamu menjawab benar pada ${Math.round(sk * t / 100)} dari ${t} soal.</p></div><a class="btn" href="#/latihan">Latihan lagi</a> <a class="btn" href="#/orangtua">Lihat perkembangan</a>`; return; }
  sesi.total = qs.length; const q = qs[i];
  $.innerHTML = `<p>Soal ${i + 1} dari ${qs.length}</p><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div><h2>${esc(q.q)}</h2><div id="ops">${q.options.map((o, j) => `<button class="opsi" data-j="${j}">${esc(o)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  $.querySelectorAll('.opsi').forEach(b => b.onclick = () => jawab(q, +b.dataset.j));
}
function jawab(q, j) {
  const ok = j === q.answerIndex; document.querySelectorAll('.opsi').forEach((b, k) => { b.disabled = true; if (k === q.answerIndex) b.classList.add('benar'); else if (k === j) b.classList.add('salah'); });
  S.riwayat.push({ komp: q.kompetensi, level: q.level, ok, err: ok ? null : q.errorTag, t: Date.now() }); if (ok) { S.xp += 10; sesi.benar++; } commit();
  let teks;
  if (ok) teks = `<div class="fb"><b>Tepat sekali!</b> ${esc(q.explain)}</div>`;
  else { teks = `<div class="fb x"><b>Belum tepat, tidak apa-apa.</b> Petunjuk: ${esc(q.hint)}<br>${esc(q.explain)}<br><small>Satu soal sejenis akan muncul lagi untuk latihan ulang.</small></div>`; sesi.qs.push(remedial(q.kompetensi)); }
  document.getElementById('fb').innerHTML = teks + '<button id="nx">Lanjut</button>';
  document.getElementById('nx').focus(); document.getElementById('nx').onclick = () => { sesi.i++; latihan(); };
}
function orangtua() {
  const by = stats(), total = S.riwayat.length, benar = S.riwayat.filter(h => h.ok).length;
  if (!total) { $.innerHTML = '<h1>Perkembangan belajar</h1><div class="panel">Belum ada data latihan. Kerjakan latihan dulu agar perkembangan terlihat.</div>'; return; }
  const err = {}; S.riwayat.filter(h => !h.ok).forEach(h => err[h.err] = (err[h.err] || 0) + 1);
  const topErr = Object.entries(err).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const rows = Object.keys(KOMP).map(k => { const h = by[k], m = masteryOf(h), acc = h.length ? Math.round(h.filter(x => x.ok).length / h.length * 100) : 0;
    const cerita = h.filter(x => x.level === 3); const ca = cerita.length ? Math.round(cerita.filter(x => x.ok).length / cerita.length * 100) + '%' : 'belum ada';
    return `<div class="panel"><b>${KOMP[k]}</b>: ${m.label}<div class="bar" role="img" aria-label="Akurasi ${acc}%"><i style="width:${acc}%"></i></div><small>${h.length} soal, akurasi ${acc}%, soal cerita ${ca}. ${m.why}</small></div>`; }).join('');
  const saran = Object.keys(KOMP).filter(k => by[k].length).map(k => { const m = masteryOf(by[k]);
    return m.label === 'Menguasai' ? `${KOMP[k]}: sudah baik, boleh lanjut ke tantangan berikutnya.` : by[k].length < 6 ? `${KOMP[k]}: datanya belum cukup, lanjutkan latihan.` : `${KOMP[k]}: ${m.why} Dampingi anak mengulang materi lalu latihan lagi.`; });
  $.innerHTML = `<h1>Perkembangan belajar: ${esc(S.profil.nama)}</h1><div class="panel"><span class="stat"><b>${total}</b>soal</span><span class="stat"><b>${Math.round(benar / total * 100)}%</b>benar</span><span class="stat"><b>${S.xp}</b>XP</span></div>${rows}
  <h2>Kesalahan yang sering terjadi</h2><div class="panel">${topErr.length ? topErr.map(([e, n]) => `${esc(e)} (${n}×)`).join('<br>') : 'Belum ada kesalahan tercatat.'}</div>
  <h2>Saran pendampingan</h2><div class="panel">${saran.map(esc).join('<br>')}</div>
  <h2>Cadangkan data</h2><div class="panel"><button id="ex">Unduh cadangan</button> <label for="im" style="display:inline">Pulihkan dari file</label> <input id="im" type="file" accept=".json"><p><small>Data hanya ada di perangkat dan browser ini, tidak otomatis tersinkron.</small></p></div>`;
  document.getElementById('ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([exportJSON(S)], { type: 'application/json' })); a.download = 'petualangan-pintar-cadangan.json'; a.click(); };
  document.getElementById('im').onchange = async e => { try { S = importJSON(await e.target.files[0].text()); commit(); orangtua(); } catch (x) { alert('File tidak bisa dipakai: ' + x.message); } };
}
function route() {
  if (!S.profil) return setup();
  const r = location.hash.replace('#/', ''); if (r !== 'latihan') sesi = null;
  ({ materi, latihan, orangtua }[r] || beranda)(); $.focus();
}
addEventListener('hashchange', route); route();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
