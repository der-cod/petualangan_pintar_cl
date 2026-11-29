const KEY = 'petualangan-pintar-v1';
const blank = () => ({ profil: null, xp: 0, riwayat: [] });
export const load = () => { try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return blank(); } };
export const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { console.error(e); } };
export const exportJSON = s => JSON.stringify(s, null, 2);
export const importJSON = t => { const o = JSON.parse(t); if (!Array.isArray(o.riwayat)) throw new Error('Format tidak valid'); return { ...blank(), ...o }; };
export const level = xp => Math.floor(xp / 100) + 1;
