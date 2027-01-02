// Bab 13: hari-hari indah, diputar sekali lagi mengikuti satu lagu utuh. Lalu malam tahun baru, sebelum ending.
'use strict';

// Ketukan lagu (audio/reuni.mp3): 108 ketuk per menit, 4 ketuk = 1 bar. Semua pergantian gambar jatuh di awal bar.
const KETUK = 60 / 108, BAR = KETUK * 4, AWALBAR = 0.155;
const sejakKetuk = p => { const b = (p - AWALBAR) / KETUK; return b - Math.floor(b); };
const denyut = p => Math.exp(-sejakKetuk(p) * 4);
const perbesar = (c, z, x, y, fn) => { c.save(); c.translate(x, y); c.scale(z, z); c.translate(-x, -y); const o = fn(); c.restore(); return o; };
const HANGAT = { gelap: 0.08, malam: '#6a3050', kiri: 0.4, kanan: 0.85, warna: '#ffe0a8', tebal: 2 };
const KEL = (() => { const r = rng(9); return Array.from({ length: 44 }, () => ({ x: r() * W, y: r() * H, v: 0.25 + r() * 0.6, f: r() * 6, s: 1.4 + r() * 2.6, col: ['#f39ab4', '#fffaf0', '#f7cf4d', '#cf3b4c'][r() * 4 | 0] })); })();
function kelopak(c, t, k) { for (const q of KEL) { c.save(); c.translate(q.x + Math.sin(t / 40 + q.f) * 14, (q.y + t * q.v) % (H + 20) - 10); c.rotate(t / 60 + q.f); c.globalAlpha = k; c.fillStyle = q.col; c.beginPath(); c.ellipse(0, 0, q.s, q.s * 0.55, 0, 0, 7); c.fill(); c.restore(); } c.globalAlpha = 1; }
// Dua muka menghadap kamera: dia di kiri, aku di kanan
function berdua(c, t, ma, md, o = {}) {
  const k = o.k || 1, L = o.L || HANGAT, n1 = Math.sin(t / 47) * 0.8, n2 = Math.sin(t / 53 + 2) * 0.8, y = o.y || 0;
  terang(c, muka(DIA, { mood: kedip(t, md, 90), lirik: o.ld || 0, buka: o.bd || 0 }), 118 - 85 * k, 36 + y + n2, k, L); terang(c, muka(AKU, { mood: kedip(t, ma, 20), lirik: o.la || 0, buka: o.ba || 0 }), 262 - 85 * k, 20 + y + n1, k, L);
}
// Dua orang dari belakang, bergandengan
function berduaBelakang(c, x, y, u, lk, L, tanganBayang) {
  const ph = Math.floor(lk) & 7, my = y - (46 + Math.sin(lk / 8 * Math.PI * 2) * 6) * u;
  terang(c, punggung(DIA, ph), x - 63 * u, y - 124 * u, u, L); terang(c, punggung(AKU, (ph + 4) & 7), x - 17 * u, y - 124 * u, u, L);
  for (const [w, a, b] of [[7.6, '#120c1c', '#120c1c'], [6, tanganBayang || '#e8cdb8', tanganBayang || '#a5765a']]) [[x - 11 * u, y - 76 * u, a], [x + 8 * u, y - 80 * u, b]].forEach(([x0, y0, col]) => { c.strokeStyle = col; c.lineWidth = w * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + (x - x0) * 0.4, (y0 + my) / 2 + 5 * u, x, my); c.stroke(); });
}
function orangKotak(c, x, y, f, lompat) { // tokoh main roblox
  const e = '#14122a'; R(c, x - 9, y - 35, 18, 35, e); R(c, x - 13, y - 23 - lompat * 9, 26, 12, e);
  R(c, x - 5 - lompat * 2, y - 11, 5, 10, f.celana); R(c, x + lompat * 2, y - 11, 5, 10, f.celanaG); R(c, x - 6, y - 23, 12, 12, f.baju); R(c, x - 6, y - 14, 12, 3, f.bajuG);
  R(c, x - 12, y - 22 - lompat * 9, 5, 10, f.kulit); R(c, x + 7, y - 22 - lompat * 9, 5, 10, f.kulit); R(c, x - 6, y - 34, 12, 11, f.kulit); R(c, x - 8, y - 37, 16, 5, f.rambut); R(c, x - 8, y - 35, 4, f.id === 'dia' ? 18 : 6, f.rambut);
  R(c, x - 1, y - 29, 2, 3, '#241a26'); R(c, x + 4, y - 29, 2, 3, '#241a26'); if (f.kacamata) { R(c, x - 3, y - 30, 10, 1, f.kacamata); R(c, x - 3, y - 26, 10, 1, f.kacamata); R(c, x + 2, y - 30, 1, 5, f.kacamata); }
}
// Crocs hitamku yang solnya tebal, dari atas, jari di atas. Letak lubang dan Jibbits mengikuti fotonya. d: 0 kiri, 1 kanan
const _crocs = [];
const LUBANG = [[[54, 24], [69, 35], [54, 41], [27, 46], [43, 51], [57, 62], [69, 73], [43, 76], [23, 80]], [[60, 25], [43, 38], [58, 45], [72, 37], [41, 58], [67, 58], [50, 79], [74, 78]]];
const JIBBITS = [[0, 34, 31, 0, -0.95], [0, 31, 63, 1, -0.75], [0, 73, 53, 2, 0.6], [1, 60, 66, 4, 0.5], [1, 82, 50, 3, -0.2]]; // [sepatu, x, y, mobil, miring]
function crocs(d) {
  if (_crocs[d]) return _crocs[d];
  const [cn, c] = mk(112, 180), k = kuas(c, 112, 180), a = '#3b3a42', b = '#26252c', t = '#5e5d68'; c.save(); if (d) { c.translate(112, 0); c.scale(-1, 1); }
  k.isi('M58 4 C26 2 8 28 9 62 C10 86 17 100 16 122 C15 156 30 174 54 174 C80 174 94 156 94 126 C94 100 106 88 106 58 C106 26 88 6 58 4Z', '#1b1a20'); k.garis('M78 12 C98 26 104 48 101 70 C98 92 90 104 90 126', '#45444e', 3);
  for (const [x, y, r] of [[86, 24, 0.7], [97, 42, 1.25], [99, 62, 1.6], [95, 82, 1.9]]) { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = '#0c0b10'; c.fillRect(-6, -2.2, 12, 4.4); c.restore(); }
  k.isi('M50 7 C24 7 11 30 12 60 C13 82 19 98 19 118 C19 148 31 166 53 166 C76 166 86 146 85 118 C84 98 93 82 93 56 C92 26 76 7 50 7Z', b); k.isi('M50 7 C24 7 11 30 12 58 C13 80 20 92 22 98 C40 86 66 86 84 97 C88 86 93 76 92 54 C91 26 76 7 50 7Z', a);
  k.isi('M24 100 C40 88 66 88 82 99 C78 110 78 116 78 124 C78 146 69 158 53 158 C36 158 27 146 27 124 C27 114 27 108 24 100Z', '#111016'); k.isi('M30 104 C42 95 64 95 76 103 C73 112 73 118 73 124 C73 142 65 152 53 152 C40 152 32 142 32 124 C32 116 32 110 30 104Z', '#2c2b33'); for (let y = 108; y < 150; y += 6) for (let x = 40; x < 68; x += 6) k.bulat([[x + (y / 6 % 2) * 3, y, 1]], '#45444e');
  for (let i = 0; i < 15; i++) for (let q = 0; q < 2; q++) { const u = i / 14, x = 24 + u * 58, y = 95 - Math.sin(u * Math.PI) * 9 - q * 3.4; c.fillStyle = '#1b1a20'; c.fillRect(x, y, 1.7, 1.7); } // tekstur berbintik di bawah lidahnya
  k.garis('M19 116 C25 148 81 148 87 116', '#15141a', 14); k.garis('M19 114 C25 145 81 145 87 114', '#34333b', 11); k.garis('M26 122 C38 139 70 139 80 122', '#1f1e25', 4); k.garis('M24 118 C34 134 72 134 82 118', t, 1.3, null, 0.8);
  k.bulat([[19, 113, 6.4], [87, 113, 6.4]], '#15141a'); k.bulat([[19, 113, 4], [87, 113, 4]], '#8b8a96'); k.bulat([[19, 113, 2], [87, 113, 2]], '#3b3a42');
  k.garis('M18 46 C21 26 34 15 50 14', t, 3.4, null, 0.9); c.restore();
  for (const [x, y] of LUBANG[d]) { k.bulat([[x, y, 4]], '#121117'); k.bulat([[x + 0.6, y + 1, 2.6]], '#4c4b55'); }
  const r = rng(31 + d); for (let i = 0; i < 26; i++) { c.globalAlpha = 0.25 + r() * 0.35; c.fillStyle = '#a9a8b0'; c.fillRect(24 + r() * 62, 26 + r() * 62, 0.8, 0.8); } c.globalAlpha = 1; // debu jalanan
  return _crocs[d] = outline(cn, '#0d0b14');
}
function jibbit(c, i, x, y, s, r) { // 0 ambulans, 1 pemadam, 2 derek, 3 truk hijau, 4 truk kuning
  const [a, b, d] = [['#f4f1ea', '#c9c4bd', '#e2703a'], ['#d8303c', '#98202e', '#f4f1ea'], ['#f07a2c', '#b4521a', '#fff0dc'], ['#35a85a', '#1f7440', '#f07a2c'], ['#f2dc35', '#b8a01e', '#fff6b8']][i];
  const K = (x, y, w, h, q) => { c.fillStyle = q; c.fillRect(x, y, w, h); }, O = '#15121c';
  c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); c.fillStyle = 'rgba(0,0,0,.45)'; c.beginPath(); c.roundRect(-13, -7, 28, 19, 3); c.fill();
  c.fillStyle = O; c.beginPath(); c.roundRect(-14.5, -9.5, 29, 19, 3); c.fill();
  if (i === 2) { K(-13, 1, 26, 5, a); K(-13, 5, 26, 1.4, b); c.strokeStyle = a; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-1, 1); c.lineTo(-11, -7); c.stroke(); c.strokeStyle = d; c.lineWidth = 1; c.beginPath(); c.moveTo(-11, -7); c.lineTo(-11, -1); c.stroke(); } // lengan dereknya
  else if (i === 4) { c.fillStyle = a; c.beginPath(); c.moveTo(-13.5, -7.5); c.lineTo(3, -5.5); c.lineTo(2, 3); c.lineTo(-10, 3); c.fill(); for (let q = -9; q < 1; q += 3.4) K(q, -5, 1, 7.4, b); K(-12, 3.4, 25, 2.6, b); }
  else { K(-13, -8, 16, 13.4, a); K(-13, 4, 26, 2, b); }
  c.fillStyle = a; c.beginPath(); c.moveTo(3.6, 5.6); c.lineTo(3.6, -5.4); c.lineTo(9.4, -5.4); c.lineTo(13, 0); c.lineTo(13, 5.6); c.fill(); c.fillStyle = '#bfe4f2'; c.beginPath(); c.moveTo(5.4, -0.4); c.lineTo(5.4, -3.8); c.lineTo(8.6, -3.8); c.lineTo(10.9, -0.4); c.fill(); K(11.4, 2, 1.8, 1.8, '#fff3b0');
  if (i === 0) { K(-7, -6.4, 3.2, 9, '#dc3340'); K(-9.9, -3.5, 9, 3.2, '#dc3340'); K(3.6, 2.6, 9.4, 1.6, d); K(4.6, -7.4, 3.4, 2, '#dc3340'); } if (i === 1) { K(-12, -6.6, 14, 1.4, d); for (let q = -11; q < 2; q += 2.8) K(q, -8, 1, 2.8, d); c.strokeStyle = d; c.lineWidth = 1.5; c.beginPath(); c.arc(-5, 0, 2.7, 0, 7); c.stroke(); K(4.6, -7.4, 3.4, 2, '#7fc4ee'); } if (i === 3) { for (let q = -11; q < 2; q += 3.4) K(q, -6.4, 1, 9.6, b); K(-13, 1.6, 16, 1.8, d); }
  for (const q of [-7.5, 7.5]) { c.fillStyle = O; c.beginPath(); c.arc(q, 6.4, 4.2, 0, 7); c.fill(); c.fillStyle = '#9a98a4'; c.beginPath(); c.arc(q, 6.4, 2.5, 0, 7); c.fill(); c.fillStyle = '#e8e6ee'; c.beginPath(); c.arc(q, 6.4, 1, 0, 7); c.fill(); }
  c.restore();
}
// Empat warna bunga yang kupilih, dalam satu buket
const MEKAR = [[-30, -4, 0], [30, -8, 1], [0, -34, 2], [2, 4, 3], [-44, -26, 3], [44, -32, 0], [-22, -50, 1], [24, -54, 3], [-16, -22, 0], [20, -20, 2], [-46, 6, 2], [48, 4, 1], [0, -62, 0]];
function buketBesar(c, n, t) {
  const daun = (x, y, r) => { c.save(); c.translate(x, y); c.rotate(r); c.fillStyle = '#3f6e4a'; c.beginPath(); c.ellipse(0, -16, 6, 20, 0, 0, 7); c.fill(); c.strokeStyle = '#6fa06a'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 2); c.lineTo(0, -32); c.stroke(); c.restore(); };
  for (const [x, y, r] of [[-50, -6, -1], [50, -6, 1], [-36, -40, -0.6], [36, -42, 0.6], [-10, -62, -0.2], [12, -64, 0.25]]) daun(x, y, r + Math.sin(t / 40 + x) * 0.03);
  c.fillStyle = '#c9a98c'; c.beginPath(); c.moveTo(-64, -14); c.lineTo(64, -18); c.lineTo(14, 92); c.lineTo(-14, 92); c.fill();
  MEKAR.forEach(([x, y, w], i) => {
    const k = clamp((n - i) * 1.5, 0, 1); if (k <= 0) return; const s = (k < 1 ? 1 + Math.sin(k * Math.PI) * 0.25 : 1) * k, [a, b, m] = [['#fffaf0', '#dccfc4', '#f2b84c'], ['#f7cf4d', '#d09a2c', '#8a5020'], ['#d23c50', '#8f2038', '#e8687a'], ['#f39ab4', '#c8607e', '#ffe3a0']][w]; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(i * 1.3 + Math.sin(t / 45 + i) * 0.05);
    c.fillStyle = 'rgba(50,20,40,.28)'; c.beginPath(); c.arc(0, 3, 17, 0, 7); c.fill();
    if (w === 2) { c.fillStyle = b; c.beginPath(); c.arc(0, 0, 17, 0, 7); c.fill(); for (let q = 0; q < 5; q++) { const r = q * 1.257; c.fillStyle = a; c.beginPath(); c.ellipse(Math.cos(r) * 8, Math.sin(r) * 8, 10, 7.5, r + 1.57, 0, 7); c.fill(); } c.strokeStyle = b; c.lineWidth = 1.8; c.beginPath(); for (let q = 0; q < 30; q++) { const r = q * 0.42; c.lineTo(Math.cos(r) * q * 0.36, Math.sin(r) * q * 0.36); } c.stroke(); pc(c, 0, 0, 1.5, m); }
    else { for (const [l, col] of [[0, b], [1, a]]) for (let q = 0; q < 8; q++) { const r = q * 0.785 + l * 0.39; c.fillStyle = col; c.beginPath(); c.ellipse(Math.cos(r) * 10.5, Math.sin(r) * 10.5, 8, 4.8, r, 0, 7); c.fill(); } c.fillStyle = m; c.beginPath(); c.arc(0, 0, 5, 0, 7); c.fill(); c.fillStyle = 'rgba(70,30,20,.35)'; c.beginPath(); c.arc(0.8, 1, 2.6, 0, 7); c.fill(); }
    c.restore();
  });
  c.fillStyle = '#f0dfca'; c.beginPath(); c.moveTo(-70, -6); c.quadraticCurveTo(-30, 26, 6, 22); c.lineTo(12, 92); c.lineTo(-14, 92); c.fill(); c.fillStyle = '#e2cbb0'; c.beginPath(); c.moveTo(70, -10); c.quadraticCurveTo(34, 26, -6, 22); c.lineTo(-4, 92); c.lineTo(14, 92); c.fill();
  c.strokeStyle = '#c9a98c'; c.lineWidth = 1; for (const q of [[-52, 10, -10], [-34, 22, -6], [52, 8, 11], [32, 22, 8]]) { c.beginPath(); c.moveTo(q[0], q[1]); c.lineTo(q[2], 90); c.stroke(); }
  c.fillStyle = '#d2566a'; R(c, -17, 62, 34, 8, '#d2566a'); for (const d of [-1, 1]) { c.beginPath(); c.ellipse(d * 12, 62, 12, 6, d * -0.4, 0, 7); c.fill(); c.beginPath(); c.moveTo(0, 66); c.lineTo(d * 12, 92); c.lineTo(d * 20, 88); c.fill(); } pc(c, 0, 65, 5, '#a83a52');
}
let _sma = null;
function sekolahMalam() {
  if (_sma) return _sma;
  const [cn, c] = mk(W, H), r = rng(83); dgrad(c, 0, 0, W, 160, ['#0b0e2c', '#1c2050', '#3c3268', '#5c4470']); for (let i = 0; i < 120; i++) R(c, r() * W, r() * 90, 1, 1, r() < 0.25 ? '#fff' : '#8f92c4');
  for (let i = 0; i < 60; i++) pc(c, r() * W, 124 + r() * 10, 8 + r() * 9, r() < 0.5 ? '#141a38' : '#1a2244');
  R(c, 66, 66, 252, 86, '#3a3458'); R(c, 58, 58, 268, 9, '#241f40'); R(c, 66, 106, 252, 4, '#2a2548'); R(c, 160, 44, 64, 108, '#454068'); c.fillStyle = '#241f40'; c.beginPath(); c.moveTo(150, 46); c.lineTo(192, 24); c.lineTo(234, 46); c.fill(); R(c, 174, 50, 36, 13, '#1b1734'); txt(c, 'SMA', 192, 53, '#ffe9c2', { al: 'c' });
  R(c, 178, 116, 28, 36, '#1b1734'); R(c, 191, 116, 2, 36, '#454068'); R(c, 340, 46, 2, 106, '#8a86a8'); R(c, 342, 48, 16, 5, '#b8404c'); R(c, 342, 53, 16, 5, '#e8e4f0');
  dgrad(c, 0, 152, W, 64, ['#3a3460', '#242046', '#15122c']); R(c, 0, 151, W, 1, '#6d6494'); for (let x = 0; x < W; x += 7) { if (x > 168 && x < 216) continue; R(c, x, 136, 1, 22, '#15122c'); } R(c, 0, 138, 168, 1, '#15122c'); R(c, 216, 138, 170, 1, '#15122c');
  return _sma = cn;
}
const JENDELASMA = (() => { const o = []; for (const y of [76, 118]) for (const x of [76, 98, 120, 142, 232, 254, 276, 298]) o.push([x, y]); const r = rng(6); return o.sort(() => r() - 0.5); })();

// ---------- Tiap adegan: (c, t frame, u 0..1, p detik lagu) ----------
const INDAH = {
  telepon(c, t, u, p) { // Januari 2025, dua kamar, tujuh setengah menit
    perbesar(c, 1.02 + u * 0.14, 192, 112, () => {
      c.drawImage(kamar('aku', true), 0, 0, 110, H, 0, 0, W / 2, H); c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(kamar('dia', true), 0, 0, 110, H, 0, 0, W / 2, H); c.restore(); drawP(c, AKU, 84, 150, 1, 'duduk', -1); drawP(c, DIA, W - 84, 150, -1, 'duduk', -1);
      glow(c, 102, 122, 60, '#8fc8ff', 0.5); glow(c, W - 102, 122, 60, '#ffc0d0', 0.5); R(c, W / 2 - 1, -20, 2, H + 40, '#0e0b1a');
      for (let i = 0; i < 17; i++) { const k = i / 16, y = 118 - Math.sin(k * Math.PI) * 26, a = Math.max(0, Math.sin((k * 2 - t / 34) * Math.PI)); c.globalAlpha = 0.25 + a * 0.75; pc(c, 116 + k * 152, y, 1.2 + a, k < 0.5 ? '#bfe0ff' : '#ffd0dc'); } c.globalAlpha = 1;
      txt(c, jam(450 - t / 60), W / 2, 56, '#ffe9c2', { al: 'c', sc: 3, sh: '#1a1430' });
    });
  },
  parkour(c, t, u, p) { // kami pernah main roblox bareng
    dgrad2(c, 0, 0, W, H, '#1a1650', '#e07a9c'); const r = rng(44), b = Math.max(0, (p - AWALBAR) / KETUK), h = i => 142 + Math.round(Math.sin(i * 1.7) * 15 + Math.sin(i * 0.6) * 10), pos = q => { const i = Math.floor(q), f = halus((q - i) * 1.25), g0 = clamp((q - i) * 1.25, 0, 1); return [i * 56 + f * 56, antara(h(i), h(i + 1), f) - Math.sin(g0 * Math.PI) * 26, Math.sin(g0 * Math.PI)]; };
    const A = pos(b), D = pos(b + 2.5), cam = A[0] - 112; for (let i = 0; i < 70; i++) { c.globalAlpha = 0.3 + r() * 0.6; R(c, (r() * 460 - cam * 0.05 % 460 + 920) % 460 - 20, r() * 130, 1, 1, '#fff'); } c.globalAlpha = 1;
    pc(c, 306, 66, 20, '#ffe9c2'); glow(c, 306, 66, 80, '#ffd9a0', 0.5); for (let i = 0; i < 9; i++) { const x = ((i * 97 - cam * 0.25) % 800 + 800) % 800 - 120, y = 96 + (i * 31) % 50; R(c, x, y, 46, 90, i % 2 ? '#4a3a86' : '#5c4796'); R(c, x, y, 46, 4, '#7a62b4'); }
    for (let i = Math.floor(cam / 56) - 1; i < cam / 56 + 8; i++) { const x = i * 56 - cam, y = h(i), k = ['#f3c677', '#8fd0c4', '#f08a8a', '#c9a0e8'][((i % 4) + 4) % 4]; R(c, x - 19, y, 38, 11, '#14122a'); R(c, x - 18, y + 1, 36, 9, k); R(c, x - 18, y + 1, 36, 2, '#fff6dc'); R(c, x - 18, y + 8, 36, 2, 'rgba(30,20,60,.35)'); }
    orangKotak(c, D[0] - cam, D[1], DIA, D[2]); orangKotak(c, A[0] - cam, A[1], AKU, A[2]); txt(c, CERITA.nama.dia, D[0] - cam, D[1] - 48, '#fff', { al: 'c', sh: '#2a1f5c' }); txt(c, CERITA.nama.aku, A[0] - cam, A[1] - 48, '#fff', { al: 'c', sh: '#2a1f5c' });
  },
  feb(c, t, u, p) { // 28 Agustus, 16.45
    perbesar(c, 1.42 + u * 0.16, 152, 126, () => {
      drawJalan(c, latarFeb(), 0); glow(c, 300, 70, 210, '#ffd08a', 0.45); const x = Math.min(138, 34 + t * 0.34), diam = x >= 138; shadow(c, 172, GY + 1, 20); drawP(c, DIA, 172, GY, -1, u < 0.3 ? 'hp' : 'jalan', -1); shadow(c, x, GY + 1, 20); drawP(c, AKU, x, GY, 1, 'jalan', diam ? -1 : Math.floor(t * 0.13) & 7);
      for (let i = 0; i < 26; i++) { const k = (t / 240 + i * 0.37) % 1; c.globalAlpha = Math.sin(k * Math.PI) * 0.8; c.fillStyle = '#ffeec0'; c.fillRect(30 + (i * 53) % 260, 150 - k * 90, 1, 1); } c.globalAlpha = 1;
    });
  },
  gelex(c, t, u, p) {
    const cam = 170 + t * 0.62; perbesar(c, 1.34, 192, 132, () => { drawJalan(c, latarGelex(), cam); glow(c, 192, 60, 220, '#ffc078', 0.34); const ph = Math.floor(t * 0.13) & 7; for (const [x, f, d] of [[166, AKU, 0], [200, DIA, 3]]) { shadow(c, x, GY + 1, 20); drawP(c, f, x, GY, 1, 'jalan', (ph + d) & 7); } });
    for (let i = 0; i < 9; i++) { const x = ((i * 120 - cam * 1.9) % 900 + 900) % 900 - 60; glow(c, x, 42 + (i * 17) % 22, 22, ['#ffd98a', '#f08a8a', '#8fd0c4'][i % 3], 0.5); } const P = latarPulang(); c.globalAlpha = 0.85; taruh(c, P.org[0], 560 - t * 2.1, 30, 1.2); c.globalAlpha = 1;
  },
  tako(c, t, u, p) {
    dgrad2(c, 0, 0, W, H, '#2c2450', '#a8506a'); bokeh(c, BK, t, 0.8); for (let i = 0; i < 13; i++) { const x = i * 32, y = 34 + Math.sin(i / 12 * Math.PI) * 14; R(c, x, y - 4, 1, 4, '#33222f'); glow(c, x, y, 16, ['#ffd98a', '#f08a8a', '#8fd0c4'][i % 3], 0.8); pc(c, x, y, 2, '#fff4dc'); }
    const g0 = u > 0.45; berdua(c, t, g0 ? 'tawa' : 'senyum', g0 ? 'tawa' : 'senyum', { la: -1, ld: 1, y: -8 });
    c.save(); c.translate(190, 192 - denyut(p) * 1.5); c.fillStyle = '#b98a56'; c.beginPath(); c.moveTo(-82, -6); c.lineTo(82, -6); c.lineTo(66, 20); c.lineTo(-66, 20); c.fill(); R(c, -82, -8, 164, 4, '#f0d9ac'); for (let i = 0; i < 5; i++) { const x = -60 + i * 30; pc(c, x, -14, 13, '#8a4a22'); pc(c, x, -15, 12, '#c9803c'); pc(c, x - 3, -19, 5, '#e0a45a'); R(c, x - 8, -22, 16, 4, '#5c2c1c'); R(c, x - 6, -24, 3, 7, '#fff4dc'); R(c, x + 2, -23, 3, 6, '#fff4dc'); R(c, x - 2, -26, 5, 2, '#6a8a4c'); }
    for (let i = 0; i < 7; i++) { const k = (t / 110 + i / 7) % 1; c.globalAlpha = (1 - k) * 0.22; pc(c, -50 + i * 17 + Math.sin(t / 22 + i) * 6, -26 - k * 62, 5 + k * 8, '#fff'); } c.globalAlpha = 1; c.restore();
  },
  motor(c, t, u, p) { const cam = t * 3.1; perbesar(c, antara(1.5, 1.12, halus(u)), 180, 128, () => { const L = jalanMalam(c, cam, t, { px: 172, laju: 1 }); boncengan(c, 172, 180, 1, t, L, { dia: 1, laju: 1, putar: cam * 0.075 }); }); garisCepat(c, cam, 0.8); },
  spion(c, t, u, p) { const cam = 900 + t * 3.1; gambarSpion(c, t, { cam, laju: 1 }, (c, cx, cy, g0) => { const L = { gelap: 0.26, malam: '#1c1850', kiri: 0.6 + 0.4 * Math.sin(cam / 55), kanan: 0.5 - 0.4 * Math.sin(cam / 55), warna: '#ffcf8a', tebal: 2 }; terang(c, mukaHelm(DIA, { mood: kedip(t, u > 0.62 ? 'tawa' : 'senyum', 60), lirik: u > 0.3 ? -1 : 0 }), cx - 62, cy - 56 + g0 * 2, 0.74, L); c.fillStyle = '#20262f'; c.beginPath(); c.ellipse(cx + 86, cy + 40, 44, 62, -0.2, 0, 7); c.fill(); }); },
  lampu(c, t, u, p) { // lampu merah yang kuharap lama
    perbesar(c, 1.42 + u * 0.24, 196, 124, () => { const L = jalanMalam(c, 900, t, { px: 172, laju: 0 }); L.warna = '#ffc890'; lampuMerah(c, 276, Math.max(1, 12 - t / 60), 'merah'); glow(c, 236, 120, 90, '#ff5a62', 0.3); boncengan(c, 172, 180, 1, t, L, { dia: 1, laju: 0, putar: 0 }); });
    for (let i = 0; i < 46; i++) { c.globalAlpha = 0.5 + 0.5 * Math.sin(t / 40 + i); c.fillStyle = '#ffeccc'; c.fillRect((i * 71.3) % W, 30 + (i * 47.7) % 150 + Math.sin(t / 90 + i) * 3, 1, 1); } c.globalAlpha = 1;
  },
  konser(c, t, u, p) {
    const d = denyut(p), n = Math.floor((p - AWALBAR) / KETUK), WR = ['#ff8a5c', '#c9a0e8', '#e0607a', '#ffd98a', '#8fd0c4']; perbesar(c, 1.12 + d * 0.015 + u * 0.06, 240, 90, () => {
      c.drawImage(panggung(), 0, 0); for (let i = 0; i < 6; i++) { const a = Math.sin(t / 34 + i * 1.3) * 70; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.12 + d * 0.16; c.fillStyle = WR[(i + n) % 5]; c.beginPath(); c.moveTo(150 + i * 38, 40); c.lineTo(130 + i * 38 + a, 190); c.lineTo(172 + i * 38 + a, 190); c.fill(); c.restore(); }
      [[184, 'gitar'], [226, 'mik'], [270, 'drum'], [314, 'gitar']].forEach(([x, k], i) => pemusik(c, x, 108, -Math.round(d * 2 * (i % 2 ? 1 : 0.6)), k)); glow(c, 248, 92, 130, WR[n % 5], 0.3 + d * 0.3);
    });
    const r = rng(15); for (let i = 0; i < 46; i++) { const x = r() * 420 - 18, y = 138 + r() * 34 - d * (2 + r() * 4), h = r(); pc(c, x, y, 7, '#120b22'); R(c, x - 9, y + 6, 18, 70, '#120b22'); if (h < 0.36) { const w = Math.sin(t / 14 + i) * 5; c.strokeStyle = '#120b22'; c.lineWidth = 3; c.beginPath(); c.moveTo(x + 6, y + 10); c.lineTo(x + 9 + w, y - 15); c.stroke(); glow(c, x + 9 + w, y - 18, 12, WR[i % 5], 0.9); pc(c, x + 9 + w, y - 18, 1.6, '#fff'); } }
    const L = { gelap: 0.46, malam: '#1c1040', kiri: 0.9, kanan: 0.9, warna: WR[n % 5], warnaKiri: WR[(n + 2) % 5], tebal: 1 }, l1 = Math.abs(Math.sin(sejakKetuk(p) * Math.PI)) * 7, l2 = Math.abs(Math.sin((sejakKetuk(p) + 0.12) * Math.PI)) * 6; terang(c, punggung(DIA, 0), 98, 68 - l2, 1.25, L); terang(c, punggung(AKU, 0), 168, 62 - l1, 1.25, L);
  },
  selfie(c, t, u, p) { const k = clamp((t - 128) / 34, 0, 1); SHOT.selfie(c, Math.min(t + 24, 152), { foto: t > 128 ? 152 : 0, kilat: t > 128 ? 1 - k : 0 }); },
  tangan(c, t, u, p) { const ps = naik(u, 0.34, 0.16), bl = naik(u, 0.58, 0.2); SHOT.tangan(c, t, { hening: 0.4 + u * 0.5, raih: naik(u, 0, 0.3), pegang: ps, balas: bl }); },
  jalan(c, t, u, p) { const w = t * 0.116, ph = Math.floor(w) & 7; SHOT.jalan(c, t + 300, { x: 330 + t * 0.86, ph, ay: Math.sin(w * Math.PI / 4), zoom: 1.5 - halus(u) * 0.34, panggung: 0.9 - u * 0.3 }); },
  booth(c, t, u, p) { const b = Math.min(3, Math.floor(u * 4)), f = u * 4 - b; perbesar(c, 1.02 + f * 0.05, 192, 108, () => gambarGaya(c, b, true)); const k = Math.max(0, 1 - f * 3.4); if (k > 0) { c.globalAlpha = k; R(c, 0, 0, W, H, '#fff'); c.globalAlpha = 1; } },
  jibbits(c, t, u, p) {
    R(c, 0, 24, W, 180, '#9a6650'); for (let y = 24; y < 200; y += 28) { R(c, 0, y, W, 1, '#7c4c3c'); for (let x = (y / 28 % 2) * 60 + 30; x < W; x += 130) R(c, x, y, 1, 28, '#7c4c3c'); } glow(c, 300, 50, 240, '#ffe2b0', 0.55);
    const sp = d => 192 + (d ? 60 : -60); perbesar(c, 1.04 + u * 0.1, 192, 74, () => {
      for (const d of [0, 1]) { c.fillStyle = 'rgba(30,12,20,.45)'; c.beginPath(); c.ellipse(sp(d) + 3, 122, 52, 86, 0, 0, 7); c.fill(); c.drawImage(crocs(d), sp(d) - 56, 26); }
      JIBBITS.forEach(([d, x, y, m, r], i) => { const k = clamp((u * 7.4 - i * 1.05 - 0.3) * 1.5, 0, 1), q = halus(k); if (k <= 0) return; jibbit(c, m, sp(d) - 56 + x, 26 + y - (1 - q) * 34, 1.9 - q * 1.05 + (k > 0.7 && k < 1 ? Math.sin((k - 0.7) / 0.3 * Math.PI) * 0.12 : 0), r * q); });
    });
  },
  buket(c, t, u, p) {
    dgrad2(c, 0, 0, W, H, '#f3b67c', '#96587c'); glow(c, 192, 84, 200, '#fff0c0', 0.75); bokeh(c, BK2, t, 0.6); perbesar(c, 0.98 + u * 0.1 + denyut(p) * 0.014, 192, 108, () => { c.save(); c.translate(192, 110); c.rotate(Math.sin(t / 40) * 0.03); buketBesar(c, 2 + u * 15, t); c.restore(); }); kelopak(c, t, 0.5);
  },
  mayi(c, t, u, p) { dgrad2(c, 0, 0, W, H, '#f0a070', '#8a5078'); glow(c, 300, 60, 200, '#ffe0a0', 0.6); bokeh(c, BK2, t, 0.8); const m = u < 0.25 ? 'kaget' : u < 0.72 ? 'tawa' : 'senyum'; perbesar(c, 1.28 + u * 0.14, 192, 112, () => terang(c, muka(DIA, { mood: kedip(t, m, 80), air: m === 'senyum' ? 1 : 0 }), 107, 15 + Math.sin(t / 50) * 0.7, 1, { gelap: 0.1, malam: '#6a3050', kiri: 0.3, kanan: 1, warna: '#ffe6b0', tebal: 2 })); kelopak(c, t, 0.85); },
  gelap(c, t, u, p) { // semuanya masih ada, mengambang
    dgrad2(c, 0, 0, W, H, '#0c0b20', '#05050e'); const o = POTRET.map((n, i) => ({ n, a: i * 2.399, z: ((((i * 7) % POTRET.length) / POTRET.length + t / 1500) % 1) })).sort((a, b) => a.z - b.z);
    for (const q of o) { const s = 0.1 + Math.pow(q.z, 2) * 0.42, w = W * s, h = 168 * s, d = 40 + q.z * 210, x = W / 2 + Math.cos(q.a) * d, y = 108 + Math.sin(q.a) * d * 0.5; c.save(); c.translate(x, y); c.rotate(Math.sin(q.a * 3 + t / 120) * 0.09); c.globalAlpha = Math.sin(q.z * Math.PI) * 0.92; c.fillStyle = '#fbf1e0'; c.fillRect(-w / 2 - 2.4, -h / 2 - 2.4, w + 4.8, h + 8); c.imageSmoothingEnabled = true; c.drawImage(potret(q.n), 0, 24, W, 168, -w / 2, -h / 2, w, h); c.imageSmoothingEnabled = false; c.globalAlpha *= 0.34; c.fillStyle = '#10122e'; c.fillRect(-w / 2, -h / 2, w, h); c.restore(); } c.globalAlpha = 1;
  },
  sushi(c, t, u, p) {
    dgrad2(c, 0, 0, W, H, '#4a2a30', '#8c5240'); for (let x = 0; x < W; x += 24) R(c, x, 0, 1, H, 'rgba(30,14,20,.35)'); for (const x of [40, 192, 344]) { glow(c, x, 44, 70, '#ffb070', 0.7); c.fillStyle = '#d2503c'; c.beginPath(); c.ellipse(x, 42, 15, 18, 0, 0, 7); c.fill(); for (let i = -2; i < 3; i++) R(c, x - 14, 42 + i * 6, 28, 1, '#a83a30'); R(c, x - 6, 22, 12, 4, '#2a1620'); }
    berdua(c, t, u > 0.5 ? 'tawa' : 'senyum', u > 0.28 ? 'tawa' : 'senyum', { la: -1, ld: 1, y: -4, k: 0.9 });
    c.save(); c.translate(0, 14); R(c, 0, 146, W, 60, '#33222a'); R(c, 0, 146, W, 3, '#c98a5c'); R(c, 0, 150, W, 36, '#55505e'); for (let i = 0; i < 24; i++) R(c, ((i * 18 - t * 0.55) % 432 + 432) % 432 - 20, 150, 1, 36, '#46414e');
    for (let i = 0; i < 6; i++) { const x = ((i * 84 - t * 0.55) % 504 + 504) % 504 - 60, y = 167; c.fillStyle = 'rgba(10,6,14,.4)'; c.beginPath(); c.ellipse(x, y + 6, 32, 8, 0, 0, 7); c.fill(); c.fillStyle = ['#f0e4d0', '#d2566a', '#4f8784'][i % 3]; c.beginPath(); c.ellipse(x, y + 2, 31, 8, 0, 0, 7); c.fill(); c.fillStyle = '#fffaf0'; c.beginPath(); c.ellipse(x, y, 26, 6, 0, 0, 7); c.fill();
      for (const d of [-11, 11]) { if (i % 3 === 2) { pc(c, x + d, y - 5, 9, '#1d2a26'); pc(c, x + d, y - 6, 7, '#fffaf0'); pc(c, x + d, y - 6, 3, '#f08a6a'); } else { R(c, x + d - 9, y - 8, 18, 8, '#fffaf0'); R(c, x + d - 10, y - 13, 20, 7, i % 3 ? '#f7cf4d' : '#f08a5c'); R(c, x + d - 7, y - 12, 3, 5, i % 3 ? '#ffe9a0' : '#ffc4a4'); R(c, x + d + 1, y - 12, 3, 5, i % 3 ? '#ffe9a0' : '#ffc4a4'); if (i % 3) R(c, x + d - 2, y - 13, 4, 12, '#1d2a26'); } } }
    c.restore();
  },
  belajar(c, t, u, p) { perbesar(c, 1.1 + u * 0.14, 190, 100, () => gambarBelajar(c, t, { sandar: 1, tunduk: 1, mA: kedip(t, 'senyum', 50), lirik: u > 0.3 && u < 0.62 ? -1 : 0 })); },
  eskrim(c, t, u, p) {
    c.save(); c.translate(-120, -56); taruh(c, mcdKabur(), 0, 0, 1.75); c.restore(); glow(c, 220, 50, 130, '#ffb03c', 0.5); bokeh(c, BK2, t, 0.5); const L = { gelap: 0.24, malam: '#1c1a4c', kiri: 0.7, kanan: 0.8, warna: '#ffd08a', warnaKiri: '#ff8a7a', tebal: 2 }, tos = naik(u, 0.3, 0.1) * (1 - naik(u, 0.46, 0.12)); berdua(c, t, tos > 0.5 ? 'tawa' : 'senyum', tos > 0.5 || u > 0.66 ? 'tawa' : 'senyum', { la: -1, ld: 1, L, y: -4 });
    for (const [d, x] of [[1, 154], [-1, 228]]) { c.save(); c.translate(x + d * tos * 20, 170 - tos * 12 + Math.sin(t / 30 + d) * 1.5); c.rotate(d * (0.1 + tos * 0.1)); esKrim(c, 0, 0, 1.4); c.restore(); } if (tos > 0.9) glow(c, 191, 132, 36, '#fff4d0', 0.8);
  },
  chat(c, t, u, p) {
    dgrad2(c, 0, 0, W, H, '#1a1c48', '#5a3a70'); bokeh(c, BK, t, 0.35); const S = CERITA.bab13.chat, n = (u * 1.3) * S.length, y0 = []; let y = 0; S.forEach(([d, s0], i) => { const l = wrap(s0, 170); y0.push([y, l]); y += l.length * 10 + 15; }); let bawah = 0; for (let i = 0; i < S.length; i++) { const k = halus(clamp(n - i, 0, 1)); if (k > 0) bawah = antara(bawah, y0[i][0] + y0[i][1].length * 10 + 15, k); }
    S.forEach(([d, , bin], i) => { const k = clamp((n - i) * 2.4, 0, 1); if (k <= 0) return; const l = y0[i][1], w = Math.max(...l.map(textW)) + 16, h = l.length * 10 + 9, me = d === 'aku', x = me ? 296 - w : 88, yy = 176 - bawah + y0[i][0]; if (yy < 16) return; c.globalAlpha = k; perbesar(c, 0.8 + k * 0.2, me ? 296 : 88, yy + h, () => { panel(c, x, yy, w, h, me ? '#3f8380' : '#4a4480', me ? '#6fb8b0' : '#7a72b8'); l.forEach((q, j) => txt(c, q, x + 8, yy + 5 + j * 10, '#fff8ea')); if (bin && n - i > 0.35) { const b = Math.min(1, (n - i - 0.35) * 4); c.save(); c.translate(x + w + 9, yy + h / 2); c.scale(b * 1.3, b * 1.3); c.fillStyle = '#ffdc6a'; c.beginPath(); for (let q = 0; q < 10; q++) { const a = -Math.PI / 2 + q * Math.PI / 5, r = q % 2 ? 2.6 : 6; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.fill(); glow(c, 0, 0, 22, '#ffdc6a', 0.7); c.restore(); } }); c.globalAlpha = 1; });
    for (const [x, f, m] of [[46, DIA, u > 0.55 ? 'tawa' : 'senyum'], [338, AKU, u > 0.6 ? 'tawa' : 'senyum']]) { const r = 36; glow(c, x, 138, 62, f.tag, 0.4); c.save(); c.beginPath(); c.arc(x, 138, r, 0, 7); c.clip(); dgrad2(c, x - 40, 98, 80, 80, '#f0b88c', '#a8607c'); terang(c, muka(f, { mood: kedip(t, m, x) }), x - 85 * 0.56, 138 - 90 * 0.56 + Math.sin(t / 40 + x), 0.56, HANGAT); c.restore(); c.strokeStyle = f.tag; c.lineWidth = 2; c.beginPath(); c.arc(x, 138, r + 1.5, -Math.PI / 2, -Math.PI / 2 + ((t / 300 + x / 90) % 1) * Math.PI * 2); c.stroke(); } // pesan video bundar
  },
  sma(c, t, u, p) {
    perbesar(c, 1.34 - halus(u) * 0.26, 192, 130, () => { c.drawImage(sekolahMalam(), 0, 0); JENDELASMA.forEach(([x, y], i) => { const k = clamp((u * 21 - i) * 1.5, 0, 1); R(c, x, y, 14, 18, '#1b1734'); if (k > 0) { c.globalAlpha = k; R(c, x + 1, y + 1, 12, 16, '#ffd58a'); R(c, x + 6, y + 1, 2, 16, '#8a6a58'); glow(c, x + 7, y + 9, 22, '#ffc870', 0.55 * k); c.globalAlpha = 1; } });
      kolam(c, 190, 172, 120, 14, '#ffb868', 0.34 * u); const L = { gelap: 0.5 - u * 0.2, malam: '#15163c', kiri: 0.5 * u + 0.2, kanan: 0.5 * u + 0.2, warna: '#ffd79a', tebal: 1 }; boncengan(c, 96, 184, 0.44, 0, L, { dia: 0, laju: 0, putar: 0, tanpaAku: 1 }); c.save(); terang(c, punggung(DIA, 0), 178, 138, 0.38, L); terang(c, punggung(AKU, 0), 202, 136, 0.38, L); c.restore(); });
    const k = (u * 2.2) % 1; if (u < 0.45) { c.globalAlpha = Math.sin(k * Math.PI); c.strokeStyle = '#fff'; c.lineWidth = 1; c.beginPath(); c.moveTo(300 - k * 150, 34 + k * 40); c.lineTo(322 - k * 150, 28 + k * 40); c.stroke(); c.globalAlpha = 1; }
  },
  kamu(c, t, u, p) { // caranya dia ketawa, kaget, malu, dan melihatku
    const i = u < 1 / 3 ? 0 : u < 0.5 ? 1 : u < 2 / 3 ? 2 : 3, W0 = [['#f0a86c', '#a05a7c'], ['#7fb8d0', '#f0d0a8'], ['#e89aa8', '#7c5490'], ['#f8c890', '#e08878']][i], m = ['tawa', 'kaget', 'tunduk', 'senyum'][i], f = [u * 3, (u - 1 / 3) * 6, (u - 0.5) * 6, (u - 2 / 3) * 3][i];
    dgrad2(c, 0, 0, W, H, W0[0], W0[1]); glow(c, 300, 50, 220, '#fff0c8', 0.6); bokeh(c, BK2, t, 0.7); perbesar(c, 1.3 + f * 0.1, 192, 112, () => terang(c, muka(DIA, { mood: i === 3 ? kedip(t, m, 30) : m, lirik: i === 3 && f < 0.35 ? -1 : 0 }), 107, 15 + (i === 0 ? Math.abs(Math.sin(t / 9)) * -1.6 : Math.sin(t / 50) * 0.7), 1, HANGAT));
  },
  kilat(c, t, u, p) { // semuanya sekaligus
    const b = Math.floor((p - AWALBAR) / KETUK * (u > 0.5 ? 1 : 0.5) + 0.001), f = ((p - AWALBAR) / KETUK * (u > 0.5 ? 1 : 0.5)) % 1, n = ((b * 7) % POTRET.length + POTRET.length) % POTRET.length; c.imageSmoothingEnabled = true; const z = 1.06 + f * 0.07; c.drawImage(potret(POTRET[n]), W / 2 - W * z / 2, H / 2 - H * z / 2, W * z, H * z); c.imageSmoothingEnabled = false; c.globalAlpha = Math.max(0, 0.6 - f * 2); R(c, 0, 0, W, H, '#fff0cc'); c.globalAlpha = u * 0.3; R(c, 0, 0, W, H, '#ffdc98'); c.globalAlpha = 1;
  },
  cahaya(c, t, u, p) { // berjalan ke arah terang
    dgrad2(c, 0, 0, W, 130, '#7a78b8', '#ffc890'); const sy = 104; glow(c, 192, sy, 300, '#ffe4a8', 0.9); c.fillStyle = '#fff8e0'; c.beginPath(); c.arc(192, sy, 34 + u * 12, Math.PI, 0); c.fill(); c.save(); c.globalCompositeOperation = 'lighter'; c.translate(192, sy); for (let i = 0; i < 16; i++) { const a = Math.PI + i / 15 * Math.PI + Math.sin(t / 200) * 0.04; c.globalAlpha = 0.07 + denyut(p) * 0.06; c.fillStyle = '#ffe2a0'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 420, Math.sin(a) * 420); c.lineTo(Math.cos(a + 0.1) * 420, Math.sin(a + 0.1) * 420); c.fill(); } c.restore();
    c.fillStyle = '#8a5a7c'; c.beginPath(); c.moveTo(0, 110); c.lineTo(50, 92); c.lineTo(88, 74); c.lineTo(100, 75); c.lineTo(150, 102); c.lineTo(250, 104); c.lineTo(320, 96); c.lineTo(W, 104); c.lineTo(W, 120); c.lineTo(0, 120); c.fill(); dgrad2(c, 0, 108, W, 110, '#d8946c', '#4c3050'); c.fillStyle = '#6c4a5c'; c.beginPath(); c.moveTo(184, 108); c.lineTo(200, 108); c.lineTo(330, 216); c.lineTo(54, 216); c.fill(); c.fillStyle = 'rgba(255,236,190,.55)'; c.beginPath(); c.moveTo(188, 108); c.lineTo(196, 108); c.lineTo(240, 216); c.lineTo(144, 216); c.fill();
    for (let i = 0; i < 7; i++) { const k = ((i / 7 - t / 420) % 1 + 1) % 1, y = 110 + k * k * 100; c.fillStyle = 'rgba(255,248,220,.5)'; c.fillRect(192 - k * 2, y, 1 + k * 4, 2 + k * 9); }
    const s = antara(1.02, 0.66, halus(u)), y = antara(196, 168, halus(u)), L = { gelap: 0.42, malam: '#4a2444', kiri: 0.95, kanan: 0.95, warna: '#fff0c0', tebal: 1 }; c.fillStyle = 'rgba(50,20,50,.4)'; c.beginPath(); c.moveTo(192 - 32 * s, y); c.lineTo(192 + 34 * s, y); c.lineTo(192 + 76 * s, 216); c.lineTo(192 - 76 * s, 216); c.fill(); berduaBelakang(c, 192, y, s, t * 0.115, L);
    for (let i = 0; i < 12; i++) { const k = (t / 330 + i * 0.283) % 1, x = (i * 71) % W + Math.sin(t / 40 + i) * 16, yy = 214 - k * 220; c.save(); c.translate(x, yy); c.rotate(Math.sin(t / 30 + i) * 0.5); c.globalAlpha = Math.sin(k * Math.PI) * 0.95; c.fillStyle = '#fbf1e0'; c.fillRect(-12, -9, 24, 19); c.imageSmoothingEnabled = true; c.drawImage(potret(POTRET[i % POTRET.length]), 60, 24, 264, 168, -10.5, -7.5, 21, 14); c.imageSmoothingEnabled = false; c.restore(); } c.globalAlpha = 1; kelopak(c, t, 0.6);
  },
  pudar(c, t, u, p) { gambarPudar(c, t, p < 250.4 ? [1, 1, 1.5, 2, 3, 4, 6, 8, 12, 16][Math.min(9, Math.floor(u / 0.072))] : Math.max(1, 16 - (p - 250.4) * 40), p < 250.4 ? 'senyum' : 'tawa'); }
};
let _mk2 = null;
const mcdKabur = () => _mk2 || (_mk2 = kabur(latarMcd(), 2));
// Mukanya, makin lama makin kehilangan detail. butir = lebar satu kotak
let _pd = null;
function gambarPudar(c, t, butir, mood) {
  const isi = x => { dgrad2(x, 0, 0, W, H, '#f6c08c', '#c8788c'); glow(x, 300, 50, 240, '#fff4d0', 0.8); perbesar(x, 1.3, 192, 112, () => terang(x, muka(DIA, { mood: butir < 2.5 ? kedip(t, mood, 30) : mood }), 107, 15 + Math.sin(t / 50) * 0.7, 1, HANGAT)); };
  if (butir <= 1) { isi(c); return; } if (!_pd) _pd = [mk(W, H), mk(W, H)]; const [[a, x], [b, y]] = _pd, w = Math.ceil(W / butir), h = Math.ceil(H / butir); isi(x); y.globalCompositeOperation = 'copy'; y.imageSmoothingEnabled = true; y.imageSmoothingQuality = 'high'; y.drawImage(a, 0, 0, w, h); c.imageSmoothingEnabled = false; c.drawImage(b, 0, 0, w, h, 0, 0, w * butir, h * butir);
}
// Potret: satu gambar diam dari tiap adegan
const POTRET = ['telepon', 'feb', 'gelex', 'tako', 'motor', 'spion', 'konser', 'selfie', 'jalan', 'jibbits', 'buket', 'mayi', 'sushi', 'belajar', 'eskrim', 'sma', 'kamu'], _potret = {};
function potret(n) { if (!_potret[n]) { const [cn, c] = mk(W, H); INDAH[n](c, 170, n === 'kamu' ? 0.2 : n === 'mayi' ? 0.5 : 0.56, 20.3); _potret[n] = cn; } return _potret[n]; }

// [panjang dalam bar, adegan, tanggal, kalimat]
function* siapkanIndah() {
  latarPulang(); bagianMotor(); yield; latarKafe(); diaMenulis(); yield; for (const m of ['senyum', 'tawa', 'kaget', 'tunduk', 'pejam', 'netral']) for (const l of [0, 1, -1]) { muka(DIA, { mood: m, lirik: l }); muka(AKU, { mood: m, lirik: l }); yield; }
  muka(DIA, { mood: 'senyum', air: 1 }); muka(DIA, { mood: 'pejam', air: 1 }); for (const m of ['senyum', 'tawa', 'pejam']) for (const l of [0, -1]) { mukaHelm(DIA, { mood: m, lirik: l }); yield; }
  for (let i = 0; i < 8; i++) { punggung(AKU, i); punggung(DIA, i); yield; } mcdKabur(); sekolahMalam(); crocs(0); crocs(1); yield; for (const n of POTRET) { potret(n); yield; }
}
function* bab13() {
  const S = CERITA.bab13, s = { shot: 'x', i: -1, kilat: 0, p: 0, vinyet: 0.4 }; let mulai = 0; const D = S.urutan.map(([n, g0, tgl, teks]) => { const o = { a: AWALBAR + mulai * BAR, b: AWALBAR + (mulai + n) * BAR, g0, tgl, teks: teks || [] }; mulai += n; return o; }); D[0].a = -1; D[D.length - 1].b = 999;
  lagu(null); suasana(null, 1); yield* siapkanIndah();
  const q = putar('audio/reuni.mp3', 'sore'); s.tutup = () => { stopRek(); lagu(null); suasana(null, 1); };
  s.tik = () => {
    s.p = q.t; const i = D.findIndex(d => q.t < d.b), d = D[i]; if (i !== s.i) { s.i = i; s.a = T; s.t = 0; s.kilat = i ? 0.5 : 0; if (s.teks) s.teks = null; }
    if (s.kilat > 0) s.kilat = Math.max(0, s.kilat - 0.045); const u = (q.t - Math.max(0, d.a)) / (Math.min(d.b, 259) - Math.max(0, d.a)); s.u = clamp(u, 0, 0.9999);
    const x = d.teks.find(x => u >= x[0] && u < x[1]); if (x && (!s.teks || s.teks.s !== x[2])) tulisTeks(s, x[2]); if (!x) hapusTeks(s);
  };
  yield* sinema(s, (c, t) => {
    const d = D[Math.max(0, s.i)]; INDAH[d.g0](c, t, s.u || 0, s.p); if (d.tgl) { c.globalAlpha = clamp(Math.min(t / 20, (150 - t) / 30), 0, 0.9); R(c, 12, 29, textW(d.tgl) + 8, 13, 'rgba(24,14,34,.72)'); txt(c, d.tgl, 16, 32, '#fff4dc'); c.globalAlpha = 1; } if (s.kilat > 0) { c.globalAlpha = s.kilat; R(c, 0, 0, W, H, '#fff4dc'); c.globalAlpha = 1; }
  }, function* () {
    yield* fadeTo(0, 90); while (q.t < 251.9) yield; yield* fadeTo(1, 50, '#fff4dc'); while (q.t < 255) yield; yield* fadeTo(1, 1, '#fff4dc'); for (let i = 0; i < 70; i++) { s.gelap = i / 70; yield; }
  });
}

// ---------- Malam tahun baru: kata-kata terakhir, sebelum lagu penutup ----------
function kembangApi(c, x, y, e, seed, col, R0) { // e: umur 0..1
  if (e <= 0 || e >= 1) return; const r = rng(seed), n = 54, k = 1 - Math.pow(1 - e, 3); c.save(); c.globalCompositeOperation = 'lighter'; glow(c, x, y, R0 * 1.7 * (1 - e), col, 0.7 * (1 - e));
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = R0 * (0.35 + 0.65 * Math.sqrt(r())), q = Math.cos(a) * d, w = Math.sin(a) * d; for (let j = 0; j < 4; j++) { const m = Math.max(0, k - j * 0.035); c.globalAlpha = (1 - e) * (1 - j * 0.24) * (e > 0.6 ? 0.5 + 0.5 * Math.sin(T * 0.7 + i) : 1); c.fillStyle = j ? col : '#fff8e0'; c.fillRect(x + q * m, y + w * m + e * e * 26, 1.5 - j * 0.25, 1.5 - j * 0.25); } } c.restore(); c.globalAlpha = 1;
}
const API = (() => { const r = rng(70), o = []; for (let i = 0; i < 34; i++) o.push({ t: i < 3 ? 26.85 + i * 0.28 : 27.4 + i * 0.27 + r() * 0.3, x: 50 + r() * 290, y: 46 + r() * 46, c: ['#ffb45c', '#f08aa8', '#8fd0ff', '#c9a0e8', '#ffe08a', '#8fe0c0'][i % 6], R: 30 + r() * 30, s: i * 7 + 1 }); return o; })();
const TAHUN = {
  tv(c, t, s) { // episode terakhir
    dgrad2(c, 0, 0, W, H, '#0c0c20', '#07060f'); const p = s.p, cr = p > 13.3; perbesar(c, 1.02 + p * 0.007, 192, 96, () => {
      R(c, 0, 150, W, 70, '#15111f'); glow(c, 192, 90, 190, cr ? '#7a9ad8' : '#ffb880', 0.4 + 0.05 * Math.sin(t / 7)); R(c, 108, 36, 168, 98, '#05050a'); R(c, 180, 134, 24, 10, '#05050a'); R(c, 150, 143, 84, 3, '#05050a'); c.save(); c.beginPath(); c.rect(112, 40, 160, 90); c.clip();
      if (!cr) { c.imageSmoothingEnabled = true; c.drawImage(potret(['motor', 'tako', 'jalan', 'mayi'][clamp(Math.floor((p - 1) / 3.1), 0, 3)]), 0, 20, W, 176, 112, 40, 160, 90); c.imageSmoothingEnabled = false; } else { R(c, 112, 40, 160, 90, '#080812'); const y = 128 - (p - 13.3) * 21; CERITA.tahunBaru.kredit.forEach((q, i) => txt(c, q, 192, y + i * 15, i ? '#b8c4e0' : '#fff4dc', { al: 'c', sc: i ? 1 : 1.5 })); } c.globalAlpha = 0.12; for (let y = 40; y < 130; y += 3) R(c, 112, y, 160, 1, '#000'); c.restore(); c.globalAlpha = 1;
      terang(c, punggung(AKU, 0), 62, 100, 1.2, { gelap: 0.74, malam: '#0a0a1e', kiri: 0.5, kanan: 0.5, warna: cr ? '#8fb0f0' : '#ffc890', tebal: 1 }); });
  },
  pesawat(c, t, s) { // hari terakhir liburan
    dgrad2(c, 0, 0, W, H, '#cfc8cc', '#8c8490'); R(c, 0, 176, W, 40, '#6d6674'); perbesar(c, 1.06, 250, 96, () => { c.fillStyle = '#a8a0aa'; c.beginPath(); c.roundRect(186, 22, 128, 156, 54); c.fill(); c.save(); c.beginPath(); c.roundRect(196, 32, 108, 136, 46); c.clip(); dgrad2(c, 190, 26, 124, 150, '#4a5c9c', '#ffb488'); glow(c, 286, 118, 110, '#ffe8b0', 0.9); pc(c, 288, 120, 9, '#fff8e0'); const r = rng(8); for (let i = 0; i < 26; i++) { const v = 0.15 + r() * 0.4, x = ((r() * 260 - t * v) % 260 + 260) % 260 + 130, y = 124 + r() * 44; c.globalAlpha = 0.5; pc(c, x, y, 8 + r() * 12, r() < 0.5 ? '#f4c8b4' : '#d898a8'); } c.globalAlpha = 1; c.fillStyle = '#e8e4ea'; c.beginPath(); c.moveTo(196, 150); c.lineTo(286, 112); c.lineTo(292, 102); c.lineTo(297, 103); c.lineTo(294, 116); c.lineTo(222, 168); c.lineTo(196, 168); c.fill(); R(c, 196, 32, 108, 20 - naik(t, 40, 150) * 14, '#d8d2d8'); c.restore(); c.strokeStyle = '#7c7482'; c.lineWidth = 2; c.beginPath(); c.roundRect(196, 32, 108, 136, 46); c.stroke(); });
    c.save(); c.translate(196, 0); c.scale(1, 1); terang(c, muka(AKU, { mood: t % 200 < 9 ? 'pejam' : 'sedih', lirik: 1 }), -180, 26 + Math.sin(t / 50) * 0.6, 1.06, { gelap: 0.2, malam: '#3a2c50', kiri: 0, kanan: 1, warna: '#ffe0b0', tebal: 2 }); c.restore();
  },
  kota(c, t, s) { // 31 Desember, menit terakhir
    const p = s.p, baru = p >= 26.8, api = baru ? API.filter(q => p > q.t && p < q.t + 2.4) : [], terangnya = api.reduce((a, q) => a + Math.pow(1 - (p - q.t) / 2.4, 2), 0);
    perbesar(c, 1.14 - naik(t, 0, 760) * 0.12, 192, 130, () => { dgrad2(c, -20, -20, W + 40, 170, '#080a22', '#33284e'); const r = rng(12); for (let i = 0; i < 90; i++) { c.globalAlpha = 0.25 + r() * 0.5; R(c, r() * W, r() * 100, 1, 1, '#fff'); } c.globalAlpha = Math.min(0.3, terangnya * 0.09); R(c, -20, -20, W + 40, 190, '#ffd0a8'); c.globalAlpha = 1;
      for (const q of API) { const u = (p - q.t + 0.5) / 0.5; if (u > 0 && u < 1) { c.globalAlpha = u; R(c, q.x + Math.sin(u * 8), antara(140, q.y, u), 1, 7 * (1 - u) + 2, '#ffe9c2'); c.globalAlpha = 1; } kembangApi(c, q.x, q.y, (p - q.t) / 2.4, q.s, q.c, q.R); }
      const r2 = rng(5); for (let x = -20; x < W + 20;) { const w = 14 + r2() * 26, h = 12 + r2() * 40; R(c, x, 146 - h, w, h + 12, '#12102a'); R(c, x, 146 - h, 1, h, '#2c2650'); for (let j = 4; j < h; j += 6) for (let i = 3; i < w - 2; i += 5) if (r2() < 0.32) R(c, x + i, 146 - h + j, 2, 2, r2() < 0.7 ? '#ffc878' : '#9fb8f0'); x += w + 2; }
      c.fillStyle = '#0a0818'; c.beginPath(); c.moveTo(-20, 158); c.quadraticCurveTo(120, 146, 230, 156); c.quadraticCurveTo(320, 162, W + 20, 150); c.lineTo(W + 20, 260); c.lineTo(-20, 260); c.fill(); const L = { gelap: 0.76, malam: '#0c0a20', kiri: 0.3 + Math.min(0.6, terangnya * 0.3), kanan: 0.3 + Math.min(0.6, terangnya * 0.3), warna: api.length ? api[api.length - 1].c : '#8fa6e8', tebal: 1 }; c.save(); c.translate(108, 172); terang(c, bagianMotor().motor, -44, -92 * 0.6, 0.6, L); roda(c, -44 + 34 * 0.6, 0, 13 * 0.6, 0.4); roda(c, -44 + 119 * 0.6, 0, 13 * 0.6, 0.4); c.restore(); terang(c, punggung(AKU, 0), 176, 84, 0.74, L); });
    const kd = Math.floor(60 - clamp((26.8 - p) * 1, 0, 59)); panel(c, W / 2 - 48, 30, 96, 31, 'rgba(10,10,30,.82)', '#5a5c8c'); txt(c, baru ? '1 Jan 2027' : '31 Des 2026', W / 2, 34, '#bcc8f0', { al: 'c' }); txt(c, baru ? '00.00' : '23.59.' + String(Math.min(59, kd)).padStart(2, '0'), W / 2, 45, baru ? '#ffe0a0' : '#fff4dc', { al: 'c', sc: 1.5 });
  },
  lupa(c, t, s) { // kenangannya padam satu per satu
    const p = s.p; dgrad2(c, 0, 0, W, H, '#0a0a1c', '#05050c'); const G = [[92, 74], [192, 62], [292, 78], [126, 134], [244, 136]], N = ['tako', 'feb', 'konser', 'eskrim', 'motor'];
    G.forEach(([x, y], i) => { const mati = clamp((p - 36.6 - i * 1.5) / 1.6, 0, 1), w = 88, h = 44, bt = 1 + Math.floor(mati * 9) * 1.6; x += Math.sin(t / 70 + i) * 2; y += Math.cos(t / 62 + i * 2) * 2; if (mati >= 1) { c.globalAlpha = 0.25; c.strokeStyle = '#5a5c80'; c.lineWidth = 0.8; c.strokeRect(x - w / 2, y - h / 2, w, h); c.globalAlpha = 1; return; } c.globalAlpha = 1 - mati * 0.75; glow(c, x, y, 70, '#ffcf98', 0.4 * (1 - mati)); R(c, x - w / 2 - 2, y - h / 2 - 2, w + 4, h + 4, '#fbf1e0'); const q = kecilkan(N[i], bt); c.imageSmoothingEnabled = mati === 0; c.drawImage(q, x - w / 2, y - h / 2, w, h); c.imageSmoothingEnabled = false; c.globalAlpha = 1; });
  },
  rasa(c, t, s) { const p = s.p, k = p - 44.5, b = k < 3.6 ? antara(22, 3.4, halus(k / 3.2)) : antara(3.4, 30, halus((k - 3.8) / 3.4)); gambarPudar(c, t, b, 'senyum'); c.globalAlpha = 0.34 + clamp((k - 4) / 4, 0, 1) * 0.5; R(c, 0, 0, W, H, '#0e1030'); c.globalAlpha = 1; },
  pulang(c, t, s) { // satu cahaya kecil di ujung, makin dekat
    const p = s.p, k = clamp((p - 52.4) / 12, 0, 1); dgrad2(c, 0, 0, W, H, '#07071a', '#0e0c22'); const w = antara(20, 250, Math.pow(k, 2.2)), h = w * 0.4375, y = antara(64, 92, k); glow(c, 192, y, 40 + w * 1.1, '#ffcf98', 0.5 + 0.1 * Math.sin(t / 20)); c.imageSmoothingEnabled = true; c.drawImage(potret('jalan'), 0, 24, W, 168, 192 - w / 2, y - h / 2, w, h); c.imageSmoothingEnabled = false;
    c.fillStyle = 'rgba(255,207,152,.1)'; c.beginPath(); c.moveTo(192 - w / 2, y + h / 2); c.lineTo(192 + w / 2, y + h / 2); c.lineTo(192 + w * 0.8 + 50, 216); c.lineTo(192 - w * 0.8 - 50, 216); c.fill(); const u = 0.84 - k * 0.1; if (k < 0.97) { c.globalAlpha = 1 - naik(k, 0.8, 0.16); terang(c, punggung(AKU, Math.floor(t * 0.09) & 7), 192 - 40 * u, 196 - 124 * u, u, { gelap: 0.72, malam: '#0c0a20', kiri: 0.7, kanan: 0.7, warna: '#ffd8a0', tebal: 1 }); c.globalAlpha = 1; }
  },
  sekali(c, t, s) { INDAH.jalan(c, t, clamp(t / 660, 0, 1), s.p); if (s.kilat > 0) { c.globalAlpha = s.kilat; R(c, 0, 0, W, H, '#fff4dc'); c.globalAlpha = 1; } }
};
const _kc = {};
function kecilkan(n, b) { const k = n + b.toFixed(1); if (_kc[k]) return _kc[k]; const w = Math.max(5, Math.round(176 / b)), h = Math.max(3, Math.round(88 / b)), [cn, c] = mk(w, h); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(potret(n), 8, 24, 368, 168, 0, 0, w, h); return _kc[k] = cn; }
function* tahunBaru() {
  const S = CERITA.tahunBaru, s = { shot: 'tv', p: 0, kilat: 0, vinyet: 0.55 }; lagu(null); suasana(null, 1); yield* siapkanIndah(); for (const l of [1]) for (const m of ['sedih', 'pejam']) { muka(AKU, { mood: m, lirik: l }); yield; } for (const n of ['tako', 'feb', 'konser', 'eskrim', 'motor']) { for (let i = 0; i < 10; i++) kecilkan(n, 1 + i * 1.6); yield; }
  const q = putar('audio/ingat.mp3', 'sepi'), URUT = [[17.85, 'tv'], [22.3, 'pesawat'], [35.6, 'kota'], [44.5, 'lupa'], [52.3, 'rasa'], [64.45, 'pulang'], [999, 'sekali']], meletus = new Set(); suasana('kamar', 2); redamSuasana(0.3); s.tutup = () => { stopRek(); lagu(null); suasana(null, 1); };
  s.tik = () => {
    s.p = q.t; const n = URUT.find(x => q.t < x[0])[1]; if (n !== s.shot) { s.ganti(n); if (n === 'sekali') s.kilat = 0.9; if (n === 'kota') suasana('gunung', 1); if (n === 'lupa') suasana('hampa', 1); if (n === 'sekali') suasana('jalan', 2); } s.kilat = Math.max(0, s.kilat - 0.02);
    const l = S.kata.find(x => s.p >= x[0] && s.p < x[1]); s.lirik = l ? { s: l[2], a: l[0], b: l[1], p: s.p } : null;
    API.forEach((a, i) => { if (!meletus.has(i) && s.p > a.t && s.p < a.t + 0.4) { meletus.add(i); tone(74, 0.7, 'sine', 0.16, 34); noise(0.5, 0.035, 900, 'lowpass'); } });
  };
  yield* sinema(s, TAHUN, function* () { yield* fadeTo(0, 90); while (q.t < 73.2) yield; yield* fadeTo(1, 130); yield* wait(40); });
}
