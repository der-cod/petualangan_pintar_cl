import assert from 'node:assert/strict';
import { factors, isPrime } from '../src/engine/math.js';
import { generators, makeSession } from '../src/engine/generators.js';
import { masteryOf } from '../src/core/mastery.js';

let n = 0;
assert.deepEqual(factors(12), [1, 2, 3, 4, 6, 12]);
assert.equal(isPrime(1), false); assert.equal(isPrime(2), true); assert.equal(isPrime(9), false); assert.equal(isPrime(13), true);
for (const [name, g] of Object.entries(generators)) {
  for (let i = 0; i < 500; i++) {
    const q = g(); n++;
    assert.equal(new Set(q.options).size, q.options.length, `${name}: opsi kembar`);
    assert.ok(q.options.length >= 2 && q.answerIndex >= 0, `${name}: kunci tidak ada`);
    const ans = q.options[q.answerIndex], nums = q.q.match(/\d+/g).map(Number), a = Number(ans);
    if (name === 'faktor') { assert.equal(nums[0] % a, 0); q.options.forEach((o, j) => j !== q.answerIndex && assert.notEqual(nums[0] % Number(o), 0)); }
    if (name === 'kelipatan') { assert.equal(a % nums[0], 0); q.options.forEach((o, j) => j !== q.answerIndex && assert.notEqual(Number(o) % nums[0], 0)); }
    if (name === 'banyakFaktor') assert.equal(a, factors(nums[0]).length);
    if (name === 'ceritaKelipatan') assert.equal(a, nums[0] * nums[2]); // nums: k, k, m (menit ke-k, tiap k, ke-m)
    if (name === 'ceritaFaktor') assert.equal(a, factors(nums[0]).length);
    if (name === 'prima') assert.equal(ans === 'Prima', isPrime(nums[0]));
    if (name.startsWith('cerita') || name === 'banyakFaktor') assert.ok(q.explain.includes(ans), `${name}: pembahasan tak memuat jawaban`);
  }
}
const s = makeSession(null, 10); assert.equal(new Set(s.map(q => q.q)).size, s.length);
const mk = (ok, lv) => ({ ok, level: lv });
assert.equal(masteryOf(Array(10).fill(mk(true, 1))).label, 'Sedang Berkembang');
assert.equal(masteryOf([...Array(9).fill(mk(true, 1)), mk(true, 3)]).label, 'Menguasai');
assert.equal(masteryOf(Array(10).fill(mk(false, 1))).label, 'Belum Menguasai');
console.log(`OK: ${n} soal dibangkitkan dan divalidasi; mastery lulus.`);
