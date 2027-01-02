// Cutscene lain: motoran, basemen, mobil di McD, kaca toko cookies, telepon, dua versi, dan alat pemutarnya.
'use strict';

// ---------- Pemutar umum ----------
const tulisTeks = (s, isi, o) => { s.teks = Object.assign({ s: isi, t: T }, o); };
const hapusTeks = s => { if (s.teks && !s.teks.habis) s.teks.habis = T + 18; };
function* teksLalu(s, isi, n, o) { tulisTeks(s, isi, o); yield* wait(n); hapusTeks(s); yield* wait(22); }
// s: keadaan adegan. gambar(c, t, s): dipanggil tiap frame. alur(s): generator. Esc melewati.
function* sinema(s, gambar, alur, o = {}) {
  const m = T;
  Object.assign(s, { a: T, t: 0, bar: o.barAwal ? 1 : 0 });
  s.ganti = n => { s.shot = n; s.a = T; s.t = 0; };
  resolusi(3); pasangGema(true);
  setLatar(c => {
    (typeof gambar === 'function' ? gambar : gambar[s.shot])(c, s.t, s);
    vinyet(c, s.vinyet == null ? 0.55 : s.vinyet);
    if (s.gelap > 0) { c.globalAlpha = s.gelap; R(c, -4, 0, W + 8, H, '#05040c'); c.globalAlpha = 1; }
    R(c, -4, 0, W + 8, 24 * s.bar, '#05040c'); R(c, -4, H - 24 * s.bar, W + 8, 25, '#05040c');
    gambarTeks(c, s); if (s.lirik) gambarLirik(c, s.lirik);
    if (T - m < 200 && !o.tanpaLewat) { c.globalAlpha = clamp((200 - T + m) / 40, 0, 0.55); txt(c, 'Esc: lewati', W - 8, 8, '#d9cbe6', { al: 'r' }); c.globalAlpha = 1; }
  }, () => { s.t = T - s.a; s.bar = Math.min(1, s.bar + 0.05); if (s.tik) s.tik(); });
  const g0 = alur(s);
  try { for (;;) { if (hit.B && T - m > 30 && !o.tanpaLewat) break; if (g0.next().done) break; yield; } }
  finally {
    if (s.tutup) s.tutup();
    Object.assign(ui, { dlg: null, pick: null, hold: null, bar: null, hint: null, fade: 1, fadeCol: o.akhir || '#07060c' });
    pasangGema(false); setLatar(() => {}); resolusi(1);
  }
  yield* wait(8);
}
const sedangBicara = who => ui.dlg && ui.dlg.who === who && ui.dlg.n < ui.dlg.total ? [0, 1, 2, 1, 0, 2, 1][Math.floor(T / 6) % 7] : 0;
const raut = (who, biasa) => { const d = ui.dlg && ui.dlg.who === who ? ui.dlg.mood : null; return !d ? biasa : d; };
const wajahHidup = (who, biasa, geser, lirik, o) => ({ mood: kedip(T, raut(who, biasa), geser), buka: sedangBicara(who), lirik: lirik || 0, air: o && o.air });
const ulangi = (c, cn, off, lebar) => { const x = -(((off % lebar) + lebar) % lebar); taruh(c, cn, x, 0); if (x + lebar < W + 30) taruh(c, cn, x + lebar, 0); };

// ---------- Helm dan motor yang ditumpangi ----------
const HELM = { aku: ['#2c3346', '#1c2130', '#6d7c98'], dia: ['#e9d3d6', '#bfa0ab', '#fff6f2'] };
const _mh = {};
function mukaHelm(f, o) {
  const dasar = muka(f, o), key = dasar._id || (dasar._id = ++mukaHelm.n);
  if (_mh[key]) return _mh[key];
  const [cn, c] = mk(170, 200), k = kuas(c, 170, 200), [a, b, d] = HELM[f.id];
  c.drawImage(dasar, 0, 0);
  k.isi('M85 8 C36 8 26 54 28 102 C29 112 34 116 42 114 L49 104 C45 78 50 62 85 61 C120 62 125 78 121 104 L128 114 C136 116 141 112 142 102 C144 54 134 8 85 8Z', a);
  k.isi('M28 102 C27 60 34 26 62 13 C44 34 40 66 42 114 C34 116 29 112 28 102Z', b);
  k.isi('M49 74 C52 54 70 50 85 50 C100 50 118 54 121 74 L121 66 C116 46 102 42 85 42 C68 42 54 46 49 66Z', b);
  k.garis('M92 15 C112 18 126 34 130 56', d, 3, null, 0.8);
  k.garis('M44 112 C50 134 66 148 85 149 C104 148 120 134 126 112', '#15121f', 2.6);
  return _mh[key] = outline(cn, '#120c1c');
}
mukaHelm.n = 0;
let _naik = null;
function bagianMotor() {
  if (_naik) return _naik;
  const buat = fn => { const [cn, c] = mk(150, 118); fn(kuas(c, 150, 118), c); return outline(cn, '#120c1c'); };
  const o = {};
  o.motor = buat(k => {
    k.garis('M36 92 L52 80', '#3a3648', 5); k.garis('M118 92 L104 48', '#8a8698', 4);
    k.isi('M10 64 C14 56 30 58 44 60 L78 62 C80 74 84 82 92 83 L100 82 C102 66 100 56 97 46 L107 44 C114 58 116 70 114 80 C110 90 100 92 88 92 L54 92 C46 78 26 78 14 74Z', '#34353f');
    k.isi('M14 70 C28 74 48 74 56 92 L88 92 C82 90 74 84 70 76 C50 70 30 70 14 70Z', '#1f1f28');
    k.isi('M97 46 L107 44 C114 58 116 70 114 80 C108 70 102 58 97 46Z', '#5d606e');
    k.garis('M17 67 C34 68 50 68 60 76 C68 84 78 86 90 85', '#7c8090', 1.5, null, 0.85); k.garis('M104 52 C109 60 112 68 112 76', '#9da2b2', 1.5, null, 0.8); // kilap cat hitam
    k.isi('M12 58 C24 53 40 57 52 58 C62 59 72 58 78 60 L77 65 L16 65Z', '#1d1a28');
    k.isi('M8 60 L16 58 L16 68 L9 67Z', '#d2566a'); k.isi('M104 36 L114 40 L113 48 L104 47Z', '#dfe6ee'); k.isi('M109 40 L115 41 L114 47 L109 47Z', '#fff3c8');
    k.garis('M94 42 L104 40', '#1d1a28', 4); k.garis('M103 40 L100 28', '#8a8698', 1.6); k.bulat([[99, 26, 5, 3.4]], '#3a3648');
    k.isi('M106 80 C112 74 126 76 130 86 L126 86 C122 80 114 80 108 86Z', '#26262f'); k.isi('M22 78 C28 74 42 76 46 88 L40 88 C36 82 28 82 24 86Z', '#2a2638');
  });
  const orang = (k, f, x, sepatuX, peluk) => {
    const [ha, hb, hc] = HELM[f.id], S = f.id === 'aku';
    // kaki
    k.garis(`M${x} 58 L${x + 22} 62 L${sepatuX} 84`, f.celanaG, 11); k.garis(`M${x} 57 L${x + 22} 61 L${sepatuX} 83`, f.celana, 9); k.garis(`M${sepatuX - 2} 88 L${sepatuX + 8} 88`, f.sepatu, 5);
    // badan condong sedikit
    k.isi(`M${x - 9} 62 C${x - 12} 48 ${x - 9} 34 ${x - 3} 27 L${x + 11} 27 C${x + 16} 36 ${x + 13} 50 ${x + 10} 62Z`, S ? f.jaket : f.baju); k.isi(`M${x - 9} 62 C${x - 12} 48 ${x - 9} 34 ${x - 3} 27 L${x + 1} 27 C${x - 4} 38 ${x - 4} 50 ${x - 2} 62Z`, S ? f.jaketG : f.bajuG);
    if (f.motif && !S) for (let i = 0; i < 6; i++) k.garis(`M${x + (i % 2) * 6} ${36 + i * 4} h2`, f.motif, 1.4);
    // leher, muka, helm
    k.isi(`M${x} 20 h9 v9 h-9Z`, f.gelap);
    k.isi(`M${x + 2} 6 L${x + 16} 6 L${x + 18} 14 L${x + 16} 22 L${x + 4} 22Z`, f.kulit); k.bulat([[x + 14, 13, 1.2, 1.8]], '#241a26'); k.garis(`M${x + 12} 19 L${x + 15} 18.6`, '#a5605a', 1.2);
    if (f.kacamata) { k.garis(`M${x + 10} 13 a3.4 3.4 0 1 0 6.8 0 a3.4 3.4 0 1 0 -6.8 0 M${x + 5} 12 L${x + 10} 12`, f.kacamata, 1.2); }
    k.isi(`M${x - 4} 23 C${x - 9} 8 ${x - 3} -3 ${x + 8} -2 C${x + 16} -2 ${x + 20} 4 ${x + 19} 8 L${x + 9} 8 L${x + 6} 22Z`, ha); k.isi(`M${x - 4} 23 C${x - 9} 8 ${x - 3} -3 ${x + 4} -2 C${x - 1} 6 ${x} 16 ${x + 2} 22Z`, hb); k.garis(`M${x + 6} 1 Q${x + 12} 0 ${x + 15} 4`, hc, 1.4); k.garis(`M${x + 5} 20 L${x + 9} 24`, '#15121f', 1.4);
    // lengan
    if (S) { k.garis(`M${x + 3} 33 L${x + 16} 45 L${x + 32} 42`, f.jaketG, 8); k.garis(`M${x + 3} 32 L${x + 16} 43 L${x + 30} 41`, f.jaket, 6.4); k.garis(`M${x + 32} 41 L${x + 36} 41`, f.kulit, 5); }
    else { k.garis(`M${x + 3} 33 L${x + 9} 46 L${x + 21} 48`, f.bajuG, 7); k.garis(`M${x + 3} 32 L${x + 9} 45 L${x + 19} 47`, f.baju, 5.6); k.garis(`M${x + 20} 47 L${x + 24} 47`, f.kulit, 4.4); }
  };
  o.aku = buat((k, c) => { c.translate(0, 4); orang(k, AKU, 62, 86); });
  o.dia = buat((k, c) => { c.translate(0, 4); orang(k, DIA, 35, 58); });
  return _naik = o;
}
function roda(c, x, y, r, a) {
  c.fillStyle = '#100d18'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = '#4b475a'; c.beginPath(); c.arc(x, y, r * 0.62, 0, 7); c.fill();
  c.strokeStyle = '#15121f'; c.lineWidth = r * 0.12; for (let i = 0; i < 5; i++) { const q = a + i * 1.2566; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(q) * r * 0.62, y + Math.sin(q) * r * 0.62); c.stroke(); }
  c.fillStyle = '#8a8698'; c.beginPath(); c.arc(x, y, r * 0.18, 0, 7); c.fill();
}
// y = permukaan jalan. o: {dia: 0..1, laju: 0..1, putar, tanpaAku}
function boncengan(c, x, y, s, t, L, o) {
  const B = bagianMotor(), g0 = o.laju * Math.sin(t / 3.1) * 0.35 + Math.sin(t / 11) * 0.3, ox = x - 72 * s, oy = y - 105 * s;
  c.fillStyle = 'rgba(5,4,20,.5)'; c.beginPath(); c.ellipse(x, y, 62 * s, 5 * s, 0, 0, 7); c.fill();
  const lampu = c.createLinearGradient(ox + 112 * s, 0, ox + 300 * s, 0); lampu.addColorStop(0, 'rgba(255,238,190,.42)'); lampu.addColorStop(1, 'rgba(255,238,190,0)');
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = lampu; c.beginPath(); c.moveTo(ox + 114 * s, oy + 42 * s); c.lineTo(ox + 300 * s, oy + 62 * s); c.lineTo(ox + 300 * s, oy + 116 * s); c.lineTo(ox + 114 * s, oy + 50 * s); c.fill(); c.restore();
  roda(c, ox + 34 * s, oy + 92 * s, 13 * s, o.putar); roda(c, ox + 119 * s, oy + 92 * s, 13 * s, o.putar);
  terang(c, B.motor, ox, oy + g0, s, L);
  if (o.dia > 0) {
    c.save(); c.globalAlpha = o.dia; // rambutnya tertiup dari bawah helm
    for (let i = 0; i < 7; i++) { const q = t / 7 + i * 0.8, p = 0.35 + o.laju * 0.65; c.strokeStyle = i % 3 ? '#1d1822' : '#51475a'; c.lineWidth = (3.4 - i * 0.25) * s; c.lineCap = 'round'; const x0 = ox + (33 + i * 0.5) * s, y0 = oy + (20 + i * 1.1) * s; c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(x0 - 6 * p * s, y0 + 7 * s, x0 - 14 * p * s, y0 + (10 - 5 * p + Math.sin(q) * 2.4 * p) * s, x0 - (6 + 19 * p - i) * s, y0 + (24 - 15 * p + Math.sin(q + 1) * 4 * p + i) * s); c.stroke(); }
    terang(c, B.dia, ox, oy + g0 * 1.3, s, L); c.restore();
  }
  if (!o.tanpaAku) terang(c, B.aku, ox, oy + g0 * 1.15, s, L);
  glow(c, ox + 113 * s, oy + 47 * s, 24 * s, '#fff0c0', 0.75); glow(c, ox + 10 * s, oy + 66 * s, 12 * s, '#ff5a6a', 0.6);
}
// Jalan malam yang tidak habis-habis. Mengembalikan cahaya untuk orang di layar x = px
const JARAK = 235;
function jalanMalam(c, cam, t, o) {
  const P = latarPulang(), px = o.px || 190, f = o.fajar || 0;
  c.drawImage(P.sky, -8, 0, W + 40, H);
  if (f > 0) { c.globalAlpha = f; dgrad2(c, -8, 0, W + 20, 152, '#2c3a78', '#f0a488'); c.globalAlpha = 1; }
  ulangi(c, P.far, cam * 0.07, 900); ulangi(c, P.mid, cam * 0.45, 1700);
  if (f > 0) { c.globalAlpha = f * 0.16; R(c, -8, 0, W + 20, 152, '#ffb090'); c.globalAlpha = 1; }
  dgrad2(c, -8, 150, W + 20, 70, '#352c55', '#15112a'); R(c, -8, 149, W + 20, 1.2, '#6d5c88'); R(c, -8, 156, W + 20, 2, '#15112c');
  c.fillStyle = 'rgba(190,175,215,.45)'; for (let i = -1; i < 9; i++) { const x = i * 58 - ((cam % 58) + 58) % 58; c.fillRect(x, 182, 30, 2); }
  c.fillStyle = 'rgba(255,255,255,.05)'; const r = rng(5); for (let i = 0; i < 46; i++) { const x = ((r() * 460 - cam) % 460 + 460) % 460 - 30; c.fillRect(x, 160 + r() * 40, 5 + (o.laju || 0) * 22, 0.7); }
  const L = { gelap: 0.55 - f * 0.25, malam: '#191a52', kiri: 0, kanan: f * 0.5, warna: '#ffd79a', dekat: 0, tebal: 1 };
  const a = Math.floor((cam - 60) / JARAK);
  for (let i = a; i < a + 4; i++) {
    const x = i * JARAK + 120 - cam; if (x < -80 || x > W + 80) continue;
    R(c, x - 14, 30, 2.6, 120, '#0f0d20'); R(c, x - 14, 28.5, 18, 1.8, '#0f0d20'); R(c, x - 3, 30, 9, 2.4, '#fff3cf');
    kerucut(c, x + 1, 32, 130, 52, '#ffc878', 0.42 - f * 0.25); kolam(c, x + 1, 172, 76, 14, '#ffb868', 0.5 - f * 0.3); glow(c, x + 1, 31, 26, '#ffe2a8', 0.8 - f * 0.4);
    const d = (x - px) / 74, k = Math.exp(-d * d); if (k > L.dekat) { L.dekat = k; L.gelap = Math.min(L.gelap, 0.55 - k * 0.42); L.kanan = Math.max(f * 0.5, d > -0.2 ? k : k * 0.2); L.kiri = d < 0.2 ? k : k * 0.15; }
  }
  return L;
}
function garisCepat(c, cam, k) { // benda dekat kamera, tersapu
  if (k <= 0.02) return;
  for (const [i, x0, w, col] of [[0, 0, 120, '#070716'], [1, 610, 60, '#0b0a1e'], [2, 1050, 150, '#070716']]) { const x = ((x0 - cam * 2.6) % 1500 + 1500) % 1500 - 200; c.globalAlpha = 0.85 * k; const gr = c.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, 'rgba(7,7,22,0)'); gr.addColorStop(0.5, col); gr.addColorStop(1, 'rgba(7,7,22,0)'); c.fillStyle = gr; c.fillRect(x, i === 1 ? 0 : 168, w, H); } c.globalAlpha = 1;
}
function lampuMerah(c, x, sisa, warna) { // rendah, supaya tetap masuk layar waktu kamera mendekat
  R(c, x, 100, 3, 50, '#0f0d20'); R(c, x + 2, 100, 0.8, 50, '#3b345c'); R(c, x - 7, 64, 17, 38, '#0f0d20'); R(c, x - 6, 65, 15, 36, '#1b1830');
  [['#ff4a55', 'merah'], ['#ffc04a', 'kuning'], ['#5ce08a', 'hijau']].forEach(([k, n], i) => { const on = n === warna; pc(c, x + 1.5, 72 + i * 11, 4, on ? k : '#2c2740'); if (on) glow(c, x + 1.5, 72 + i * 11, 60, k, 0.7); });
  R(c, x - 27, 66, 18, 15, '#0f0d20'); if (sisa != null) txt(c, String(Math.max(0, Math.ceil(sisa))).padStart(2, '0'), x - 17.5, 70, warna === 'hijau' ? '#7af0a8' : '#ff7a80', { al: 'c' });
}
// Spion: muka terlihat dari dekat di kaca bundar
function gambarSpion(c, t, s, isi) {
  dgrad2(c, 0, 0, W, H, '#14123a', '#2f2350');
  const cam = s.cam || 0;
  for (let i = 0; i < 13; i++) { const u = ((i * 0.077 + cam / 900) % 1), x = W / 2 + (i % 2 ? 1 : -1) * (30 + Math.pow(u, 2) * 460), y = 86 - Math.pow(u, 2) * 120; glow(c, x, y, 8 + u * 60, i % 3 ? '#ffb868' : '#e0607a', 0.35 + u * 0.35); }
  // lengan dan setang
  c.fillStyle = '#1c3338'; c.beginPath(); c.moveTo(-10, 240); c.quadraticCurveTo(30, 150, 96, 176); c.lineTo(118, 230); c.fill(); c.strokeStyle = '#0c0a16'; c.lineWidth = 9; c.beginPath(); c.moveTo(96, 214); c.quadraticCurveTo(140, 182, 172, 168); c.stroke(); c.strokeStyle = '#8a8698'; c.lineWidth = 4; c.beginPath(); c.moveTo(170, 170); c.lineTo(194, 142); c.stroke();
  const g0 = Math.sin(t / 2.7) * 0.4 * (s.laju == null ? 1 : s.laju), cx = 214, cy = 92 + g0;
  c.fillStyle = '#0c0a16'; c.beginPath(); c.ellipse(cx, cy, 97, 66, -0.05, 0, 7); c.fill();
  c.save(); c.beginPath(); c.ellipse(cx, cy, 91, 60, -0.05, 0, 7); c.clip();
  dgrad2(c, 100, 20, 240, 150, '#1a1748', '#51305c');
  for (let i = 0; i < 11; i++) { const u = 1 - ((i * 0.091 + cam / 1300) % 1), x = cx + (i % 2 ? 1 : -1) * (12 + Math.pow(u, 2) * 170), y = 70 - Math.pow(u, 2) * 60; glow(c, x, y, 5 + u * 36, i % 3 ? '#ffc878' : '#8fa6e8', 0.6); }
  isi(c, cx, cy, g0); c.restore();
  c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, 86, 55, -0.05, 3.5, 4.6); c.stroke();
}

function* cutsceneMotor() {
  const S = CERITA.bab3.motor, s = { shot: 'jalan', cam: 0, laju: 1, putar: 0, zoom: 1.55, dia: 1, sisa: 9, warna: 'merah', xl: 900 };
  latarPulang(); bagianMotor(); yield;
  for (const m of ['netral', 'senyum', 'pejam', 'tunduk']) { mukaHelm(DIA, { mood: m, lirik: -1 }); mukaHelm(DIA, { mood: m }); yield; }
  const m = mesin(); suasana('jalan', 1);
  s.tutup = () => { m.tutup(); lagu(null); suasana(null, 1); };
  let v = 3.1; // piksel per frame
  s.tik = () => { s.cam += v; s.putar += v * 0.075; s.laju = v / 3.1; };
  const g1 = {
    pagar(c, t, s) {
    const z = 1.32; c.save(); c.translate(200, 150); c.scale(z, z); c.translate(-200, -150);
    const P = latarPulang(); c.drawImage(P.sky, -8, 0, W + 40, H); taruh(c, P.far, -330, 0);
    R(c, 150, 60, 260, 92, '#3a2c4a'); R(c, 146, 54, 268, 8, '#241a34'); for (const x of [176, 330]) { R(c, x, 78, 30, 26, '#241a34'); R(c, x + 2, 80, 26, 22, '#ffd08a'); R(c, x + 14, 80, 1.6, 22, '#241a34'); glow(c, x + 15, 92, 40, '#ffc070', 0.4); }
    R(c, 252, 82, 30, 70, '#241a34'); R(c, 255, 85, 24, 67, '#6d4a4c'); glow(c, 267, 76, 60, '#ffd79a', 0.6); R(c, 262, 72, 10, 4, '#fff3cf');
    dgrad2(c, -8, 150, W + 20, 70, '#352c55', '#15112a'); R(c, -8, 149, W + 20, 1.2, '#6d5c88');
    boncengan(c, 104, 168, 0.72, t, { gelap: 0.42, malam: '#191a52', kiri: 0, kanan: 0.6, warna: '#ffcf8a' }, { dia: 0, laju: 0.1, putar: 0 });
    const w = s.w, L = { gelap: 0.3, malam: '#191a52', kiri: 0.2, kanan: 0.7, warna: '#ffcf8a' };
    c.save(); c.translate(w.x, 155 - 41); if (w.dir < 0) c.scale(-1, 1); terang(c, person(DIA, 'jalan', w.ph), -22 * 0.75, 0, 0.75, L); c.restore();
    if (s.lambai) { const a = Math.sin((T - s.lambai) / 7) * 0.5, x = w.x - 4, y = 155 - 26; c.strokeStyle = '#1d1524'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 7 + a * 5, y - 12); c.stroke(); c.strokeStyle = '#d9c0b6'; c.lineWidth = 2.4; c.stroke(); }
    const k = s.tutupPagar || 0; for (let i = 0; i < 12; i++) { R(c, 152 + i * 7.4, 122, 1.6, 32, '#15112a'); R(c, 292 + i * 9, 122, 1.6, 32, '#15112a'); if (k > 0) R(c, 292 - 52 * k + i * 4.6 * k, 122, 1.6, 32, '#15112a'); } R(c, 150, 121, 90, 2, '#15112a'); R(c, 290, 121, 120, 2, '#15112a'); if (k > 0) R(c, 292 - 52 * k, 121, 52 * k, 2, '#15112a');
    c.restore();
  },
    jalan(c, t, s) {
      const z = s.zoom; c.save(); c.translate(180, 128); c.scale(z, z); c.translate(-180, -128);
      const L = jalanMalam(c, s.cam, t, { px: 172, laju: s.laju }); if (s.xl < 700) lampuMerah(c, s.xl, s.sisa, s.warna);
      if (s.xl < 700) { const k = s.warna === 'merah' ? '#ff5a62' : '#6af0a0'; L.warna = '#ffc890'; glow(c, 236, 120, 90, k, 0.28 * clamp((500 - s.xl) / 300, 0, 1)); }
      boncengan(c, 172, 180, 1, t, L, s); c.restore(); garisCepat(c, s.cam, s.laju * 0.9);
      if (s.beku > 0) { c.globalAlpha = s.beku * 0.4; R(c, 0, 0, W, H, '#3a3f8a'); c.globalAlpha = 1; for (const q of s.debu) { c.globalAlpha = s.beku * (0.5 + 0.5 * Math.sin(T / 40 + q[2])); c.fillStyle = '#ffeccc'; c.fillRect(q[0], q[1] + Math.sin(T / 90 + q[2]) * 3, 1, 1); } c.globalAlpha = 1; }
    },
    spion(c, t, s) { gambarSpion(c, t, s, (c, cx, cy, g0) => { const sisi = t > 120 && t < 175, L = { gelap: 0.3, malam: '#1c1850', kiri: 0.6 + 0.4 * Math.sin(s.cam / 55), kanan: 0.5 - 0.4 * Math.sin(s.cam / 55), warna: '#ffcf8a', tebal: 2 }; terang(c, mukaHelm(DIA, { mood: kedip(t, t > 185 ? 'tunduk' : 'senyum', 60), lirik: sisi || t > 185 ? 0 : -1 }), cx - 62, cy - 56 + g0 * 2, 0.74, L); c.fillStyle = '#20262f'; c.beginPath(); c.ellipse(cx + 86, cy + 40, 44, 62, -0.2, 0, 7); c.fill(); }); }
  };
  const r = rng(2); s.debu = Array.from({ length: 70 }, () => [r() * W, 28 + r() * 160, r() * 6]); s.beku = 0;
  yield* sinema(s, g1, function* () {
    lagu('motor'); m.atur(0.75, 0.9, 1.5);
    yield* fadeTo(0, 50);
    const q = teksLalu(s, S.berangkat, 190);
    for (let i = 0; i < 420; i++) { if (i > 40) q.next(); s.zoom = antara(1.55, 1.12, naik(i, 0, 420)); yield; }
    yield* fadeTo(1, 12); s.ganti('spion'); yield* fadeTo(0, 12);
    const q2 = teksLalu(s, S.spion, 210); for (let i = 0; i < 300; i++) { if (i > 30) q2.next(); yield; }
    yield* fadeTo(1, 12); s.ganti('jalan'); s.zoom = 1.12; s.xl = 690; yield* fadeTo(0, 12);
    // mengerem
    m.atur(0.25, 0.6, 1.6); const awal = v;
    while (s.xl > 276) { v = Math.max(0.35, awal * Math.sqrt(clamp((s.xl - 272) / 418, 0, 1))); s.xl -= v; yield; } v = 0; m.atur(0.02, 0.45, 0.6);
    const hitung = function* (n) { for (let i = 0; i < n; i++) { s.sisa -= 1 / 60; if (Math.ceil(s.sisa) !== Math.ceil(s.sisa + 1 / 60)) tone(880, 0.05, 'square', 0.012); yield; } };
    tulisTeks(s, S.merah); yield* hitung(80); hapusTeks(s); yield* hitung(20); tulisTeks(s, S.semoga); for (let i = 0; i < 240; i++) { s.zoom = antara(1.12, 1.5, naik(i, 0, 240)); yield; if (i % 2) s.sisa -= 1 / 60; } hapusTeks(s); yield* wait(20);
    s.teks = null; s.sisa = 3.4;
    // waktu ditahan
    let k = 0; ui.hold = { label: S.tahan, v: 0, col: '#ff7a80' }; while (held.A) yield;
    while (k < 1) { k = clamp(k + (held.A ? 1 / 210 : -1 / 70), 0, 1); ui.hold.v = k; s.beku = k; s.sisa = Math.max(2.6, s.sisa - (1 - k) * (held.A ? 1 / 200 : 0)); redamSuasana(1 - k, 0.3); m.atur(0.02 * (1 - k), 0.45 * (1 - k), 0.3); if (held.A && T % 26 === 0) alun(hz(76 + [0, 3, 8, 12][Math.floor(k * 4) % 4]), 1.6, 0.03, 'sine', 0.5); yield; }
    ui.hold = null; lagu(null); s.sisa = 3; tulisTeks(s, S.berhenti);
    for (let i = 0; i < 260; i++) { if (i % 88 === 0) sfx.jantung(); s.zoom = 1.5 + naik(i, 0, 260) * 0.12; yield; } hapusTeks(s); yield* wait(24);
    for (let i = 0; i < 24; i++) { s.beku = 1 - i / 24; yield; } s.beku = 0; redamSuasana(1); m.atur(0.05, 0.6);
    lagu('motor'); yield* hitung(150); s.warna = 'hijau'; s.sisa = 30; tone(1320, 0.12, 'sine', 0.05); tulisTeks(s, S.hijau); yield* wait(50); m.atur(0.8, 0.9, 1.6);
    for (let i = 0; i < 230; i++) { v = 3.1 * naik(i, 0, 170); s.xl -= v; s.zoom = antara(1.62, 1.1, naik(i, 0, 230)); if (i === 150) hapusTeks(s); yield; }
    yield* fadeTo(1, 40); m.atur(0.02, 0.2, 0.6); v = 0;
    lagu(null); suasana('kamar', 1); s.ganti('pagar'); s.w = { x: 176, ph: -1, dir: 1, w: 0 }; yield* fadeTo(0, 40);
    yield* wait(40); tulisTeks(s, S.sampai);
    while (s.w.x < 268) { gerak(s.w, 0.62); if (T % 26 === 0) langkah(); yield; } gerak(s.w, 0); s.w.dir = -1; s.lambai = T; yield* wait(120);
    for (let i = 0; i < 70; i++) { s.tutupPagar = i / 70; if (i === 60) noise(0.12, 0.05, 900, 'bandpass'); yield; } hapusTeks(s); yield* wait(60);
    yield* fadeTo(1, 50);
  });
}

// ---------- Basemen: dari belakang, menuju motor yang diparkir ----------
const _md = {};
function mobilDepan(i) {
  if (_md[i]) return _md[i];
  const [a, b, d] = [['#8f9aac', '#66708a', '#c9d2dc'], ['#8c3f4c', '#5f2a3a', '#b8606a'], ['#3d5268', '#2a394c', '#6d879c'], ['#cfc6bc', '#9a9094', '#f2ebe2']][i % 4], [cn, c] = mk(96, 70), k = kuas(c, 96, 70);
  k.isi('M10 60 h14 v8 h-14Z M72 60 h14 v8 h-14Z', '#100d18'); k.isi('M22 8 Q48 2 74 8 L84 30 L12 30Z', b); k.isi('M26 11 Q48 6 70 11 L78 28 L18 28Z', '#33475c'); k.isi('M30 11 L44 9 L34 28 L20 28Z', '#5a7488');
  k.isi('M8 34 Q10 28 48 28 Q86 28 88 34 L91 56 Q90 62 84 62 L12 62 Q6 62 5 56Z', a); k.isi('M5 52 L91 52 L90 58 Q88 62 84 62 L12 62 Q6 62 5 56Z', b); k.garis('M12 34 Q48 28 84 34', d, 1.6);
  k.isi('M30 42 h36 v8 h-36Z', '#1a1724'); k.isi('M9 38 L24 41 L24 47 L9 45Z M87 38 L72 41 L72 47 L87 45Z', '#e6eef2'); k.isi('M38 53 h20 v6 h-20Z', '#1a1724'); k.garis('M41 56 h14', '#cfd6e0', 1.4);
  return _md[i] = outline(cn, '#0d0a16');
}
SHOT.basemen = function (c, t, s) {
  const HZ = 88, VX = 192, sc = z => 1 / z, gy = z => HZ + 92 / z, cy = z => HZ - 78 / z, at = (X, z) => VX + X / z, maju = s.maju, KB = '#1c2530';
  const kedipLampu = i => (i === 3 && Math.sin(T / 5) * Math.sin(T / 13) > 0.55 ? 0.25 : 1) * (s.padam && i * 1.6 - maju < s.padam ? 0 : 1);
  dgrad2(c, 0, 0, W, HZ, '#2a3440', KB); dgrad2(c, 0, HZ, W, H - HZ, KB, '#4a525a');
  const quad = (a, b, d, e, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.lineTo(e[0], e[1]); c.fill(); };
  // dinding samping
  quad([at(-300, 0.5), cy(0.5)], [at(-300, 14), cy(14)], [at(-300, 14), gy(14)], [at(-300, 0.5), gy(0.5)], '#38424c'); quad([at(300, 0.5), cy(0.5)], [at(300, 14), cy(14)], [at(300, 14), gy(14)], [at(300, 0.5), gy(0.5)], '#333c47');
  for (const X of [-1, 1]) quad([at(X * 300, 0.5), gy(0.5) - 50 / 0.5], [at(X * 300, 14), gy(14) - 50 / 14], [at(X * 300, 14), gy(14) - 38 / 14], [at(X * 300, 0.5), gy(0.5) - 38 / 0.5], '#c98a3c');
  const ben = [];
  for (let i = 0; i < 10; i++) { const z = i * 1.6 + 1 - maju; ben.push({ z: z + 0.8, balok: i }, { z, lampu: i }); for (const sisi of [-1, 1]) ben.push({ z: z + 0.6, tiang: i, sisi }); }
  for (let i = 0; i < 14; i++) { const z = i * 1.05 + 1.5 - maju; ben.push({ z, mobil: i, sisi: -1 }); if (i < 4 || i > 9) ben.push({ z: z + 0.3, mobil: i + 2, sisi: 1 }); else for (let j = 0; j < 2; j++) ben.push({ z: z + j * 0.5, motor: i + j, sisi: 1 }); }
  ben.push({ z: 5 - maju, tanda: 1 }, { z: s.zP, orang: 1 }); ben.sort((a, b) => b.z - a.z);
  let dekat = 0;
  for (const b of ben) {
    if (b.z < 0.5 || b.z > 13.5) continue;
    const k = sc(b.z), kabut = clamp((b.z - 3) / 11, 0, 0.86), y = gy(b.z);
    if (b.balok != null) { const z2 = b.z + 0.24; quad([at(-300, b.z), cy(b.z) + 14 * k], [at(300, b.z), cy(b.z) + 14 * k], [at(300, b.z), cy(b.z) - 1], [at(-300, b.z), cy(b.z) - 1], '#26303a'); quad([at(-300, b.z), cy(b.z) + 14 * k], [at(300, b.z), cy(b.z) + 14 * k], [at(300, z2), cy(z2) + 14 / z2], [at(-300, z2), cy(z2) + 14 / z2], '#1a222b'); }
    if (b.lampu != null) {
      const n = kedipLampu(b.lampu), z2 = b.z + 0.55; for (const X of [-52, 52]) { quad([at(X - 5, b.z), cy(b.z) + 5 * k], [at(X + 5, b.z), cy(b.z) + 5 * k], [at(X + 5, z2), cy(z2) + 5 / z2], [at(X - 5, z2), cy(z2) + 5 / z2], n > 0.1 ? '#f4fff2' : '#3a4450'); if (n > 0.1) { glow(c, at(X, b.z), cy(b.z) + 5 * k, 74 * k, '#cfeedd', 0.5 * n); kolam(c, at(X, b.z + 0.2), gy(b.z + 0.2), 96 * k, 17 * k, '#c8e6d4', 0.34 * n); } }
      if (n > 0.1) dekat = Math.max(dekat, n * Math.exp(-Math.pow(b.z + 0.2 - s.zP, 2) * 2.2));
    }
    if (b.tiang != null) { const x = at(b.sisi * 132, b.z), w = 26 * k, t0 = cy(b.z), h0 = y - t0; R(c, x - w / 2, t0, w, h0, '#6d7780'); R(c, b.sisi < 0 ? x + w / 2 - w * 0.24 : x - w / 2, t0, w * 0.24, h0, '#8f9aa0'); for (let q = 0; q < 6; q++) R(c, x - w / 2, y - 62 * k + q * 9 * k, w, 4.8 * k, q % 2 ? '#1d1a22' : '#e0b03c'); if (b.tiang % 2 === 0) { const nm = 'B' + (1 + (b.tiang >> 1)), tw = textW(nm) * 1.7 * k; c.drawImage(textImg(nm, '#fff6d8'), x - tw / 2, t0 + 44 * k, tw, 14 * k); } c.globalAlpha = kabut; R(c, x - w / 2, t0, w, h0, KB); c.globalAlpha = 1; }
    if (b.mobil != null) { const im = mobilDepan(b.mobil), w = 118 * k, x = at(b.sisi * 218, b.z); c.fillStyle = 'rgba(6,8,14,.5)'; c.beginPath(); c.ellipse(x, y, w * 0.5, 6 * k, 0, 0, 7); c.fill(); c.drawImage(im, x - w / 2, y - w * 70 / 96, w, w * 70 / 96); c.globalAlpha = 0.3 + kabut * 0.7; c.drawImage(satuWarna(im, KB), x - w / 2, y - w * 70 / 96, w, w * 70 / 96); c.globalAlpha = 1; }
    if (b.motor != null) { const im = motorKecil(b.motor % 5); c.save(); c.translate(at(b.sisi * 210, b.z), y); c.scale(-k * 2, k * 2); c.drawImage(im, -30, -42); c.globalAlpha = kabut; c.drawImage(satuWarna(im, KB), -30, -42); c.restore(); }
    if (b.tanda) { const x = VX, w = 92 * k, y0 = cy(b.z) + 14 * k; R(c, x - w / 2, y0, w, 19 * k, '#2c6a4c'); const nm = 'PARKIR \u2192', tw = textW(nm) * 1.5 * k; c.drawImage(textImg(nm, '#f4fff2'), x - tw / 2, y0 + 4 * k, tw, 12 * k); }
    if (b.orang) {
      const ph = Math.floor(s.lk) & 7, u = 0.98 * k, L = { gelap: 0.4 - dekat * 0.26, malam: '#16222e', kiri: 0.35 + dekat * 0.5, kanan: 0.35 + dekat * 0.5, warna: '#dff5e4' }, x = VX;
      c.fillStyle = 'rgba(8,12,18,.42)'; for (const q of [-23, 23]) { c.beginPath(); c.ellipse(x + q * u, y + 1, 20 * u, 4.4 * u, 0, 0, 7); c.fill(); }
      const ay = Math.sin(s.lk / 8 * Math.PI * 2) * 6, my = y - (46 + ay) * u, lg = (x0, y0, col, w) => { c.strokeStyle = col; c.lineWidth = w * u; c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo((x0 + x) / 2 + (x0 - x) * 0.1, (y0 + my) / 2 + 5 * u, x, my); c.stroke(); };
      terang(c, punggung(DIA, ph), x - 63 * u, y - 124 * u, u, L); terang(c, punggung(AKU, (ph + 4) & 7), x - 17 * u, y - 124 * u, u, L);
      lg(x - 11 * u, y - 76 * u, '#120c1c', 8.4); lg(x + 8 * u, y - 80 * u, '#120c1c', 8.4); lg(x - 11 * u, y - 76 * u, '#dfc8bc', 6); lg(x + 8 * u, y - 80 * u, '#a5765a', 6);
      // pantulan di lantai basemen
      c.save(); c.globalAlpha = 0.13; c.translate(x, y); c.scale(1, -0.55); c.drawImage(punggung(DIA, ph), -63 * u, -124 * u, 80 * u, 128 * u); c.drawImage(punggung(AKU, (ph + 4) & 7), -17 * u, -124 * u, 80 * u, 128 * u); c.restore();
    }
  }
};

// ---------- Di mobil, pojok parkiran McD ----------
let _mcd = null;
function latarMcd() {
  if (_mcd) return _mcd;
  const [cn, c] = mk(W, H), r = rng(61);
  dgrad(c, 0, 0, W, 150, ['#0d0f2a', '#1c1b40', '#33284e']); for (let x = 0; x < W;) { const w = 18 + r() * 26, h = 20 + r() * 34; R(c, x, 128 - h, w, h + 6, '#171436'); for (let j = 5; j < h; j += 7) for (let i = 4; i < w - 3; i += 6) if (r() < 0.2) R(c, x + i, 128 - h + j, 2, 2, '#d8a468'); x += w + 3; }
  // restoran di kejauhan kiri
  R(c, 16, 84, 150, 62, '#4a2f34'); R(c, 10, 76, 162, 11, '#b8323c'); R(c, 10, 76, 162, 3, '#e0545a'); R(c, 24, 96, 134, 34, '#ffdb96'); for (let i = 0; i < 6; i++) R(c, 24 + i * 24, 96, 2, 34, '#4a2f34'); for (let i = 0; i < 7; i++) { pc(c, 34 + i * 18, 114, 3, '#7a4a40'); R(c, 31 + i * 18, 117, 7, 13, '#7a4a40'); }
  dgrad(c, 0, 142, W, 74, ['#2e2a48', '#1f1c36', '#141228']); for (let i = 0; i < 7; i++) { R(c, 186 + i * 34, 150, 1, 40, '#6a6690'); } R(c, 180, 149, 204, 1, '#6a6690');
  // tiang tanda
  R(c, 190, 70, 4, 76, '#17142c'); R(c, 168, 44, 48, 36, '#b8323c'); R(c, 170, 46, 44, 32, '#c93c44'); lengkungM(c, 192, 74, 12, '#ffc72c'); 
  // pojok: pagar dan pohon
  R(c, 330, 108, 54, 40, '#221d3c'); for (let i = 0; i < 24; i++) pc(c, 330 + r() * 60, 92 + r() * 22, 6 + r() * 6, r() < 0.6 ? '#141a34' : '#1c2742');
  R(c, 306, 44, 3, 104, '#0f0d20'); R(c, 292, 43, 16, 2, '#0f0d20'); R(c, 288, 45, 9, 3, '#fff3cf');
  return _mcd = cn;
}
function lengkungM(c, x, y, s, col) { c.strokeStyle = col; c.lineWidth = s * 0.34; c.lineCap = 'butt'; c.beginPath(); for (const d of [-1, 1]) { c.moveTo(x + d * s, y); c.bezierCurveTo(x + d * s, y - s * 2.6, x + d * s * 0.16, y - s * 2.6, x, y - s * 0.1); } c.stroke(); }
const TETES = (() => { const r = rng(14); return Array.from({ length: 80 }, () => ({ x: r() * W, y: r() * 150, r: 0.6 + r() * 1.7, v: r() < 0.25 ? 0.25 + r() * 0.5 : 0, f: r() * 200 })); })();
const LUARMOBIL = {
  luar(c, t, s) {
    const z = 1.05 + naik(t, 0, 500) * 0.3; c.save(); c.translate(282, 146); c.scale(z, z); c.translate(-282, -146); c.drawImage(latarMcd(), 0, 0);
    glow(c, 192, 62, 90, '#ffb03c', 0.4); glow(c, 90, 112, 110, '#ffcf8a', 0.3); kolam(c, 92, 158, 110, 12, '#ffcf8a', 0.3); kerucut(c, 292, 47, 118, 52, '#ffdca0', 0.45); kolam(c, 290, 166, 80, 14, '#ffcf90', 0.5);
    mobil(c, 282, 172, 0); c.globalAlpha = 0.35; R(c, 222, 126, 122, 48, '#14143a'); c.globalAlpha = 1; glow(c, 282, 136, 40, '#ffc987', 0.45); for (const [x, a] of [[272, 0], [291, 1]]) { c.fillStyle = '#1a1424'; c.beginPath(); c.ellipse(x, 139, 3.6 + (a ? 0 : 1), 4.2, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x, 149, 7, 6, 0, Math.PI, 0); c.fill(); if (a) R(c, x - 4, 138, 8, 8, '#1a1424'); }
    c.fillStyle = 'rgba(200,214,240,.35)'; for (let i = 0; i < 110; i++) { const x = (i * 47.3 + 400 - t * 0.9) % 430 - 20, y = (i * 91.7 + t * 6.2) % 220; c.fillRect(x, y, 0.7, 6); }
    c.fillStyle = 'rgba(200,214,240,.4)'; for (let i = 0; i < 18; i++) { const u = (t / 24 + i * 0.29) % 1; c.fillRect((i * 83) % W - u * 2, 172 + (i * 31) % 36, 2 + u * 5, 0.6); }
    c.restore();
  },
  dalam(c, t, s) {
    dgrad2(c, 0, 0, W, H, '#100f28', '#2a1f3c');
    // jendela belakang: lampu restoran buram
    glow(c, 66, 70, 120, '#ff5a4a', 0.32); glow(c, 300, 60, 100, '#ffc04a', 0.24); bokeh(c, BK2, t * 0.5, 0.6);
    R(c, 0, 132, W, 90, '#14111f'); // jok
    c.fillStyle = '#1d1930'; for (const x of [112, 272]) { c.beginPath(); c.ellipse(x, 150, 64, 96, 0, 0, 7); c.fill(); }
    const L = { gelap: 0.4, malam: '#15153e', kiri: 0.75, kanan: 0.3, warna: '#ffb45c', warnaKiri: '#ff7a62', tebal: 2 };
    terang(c, muka(AKU, wajahHidup('aku', s.mA || 'sedih', 20, s.lA)), 112 - 78, 28 + Math.sin(t / 60) * 0.6, 0.92, L); terang(c, muka(DIA, wajahHidup('dia', s.mD || 'sedih', 110, s.lD, { air: s.air })), 272 - 78, 38 + Math.sin(t / 66 + 2) * 0.6, 0.92, Object.assign({}, L, { kiri: 0.4, kanan: 0.6 }));
    // setir, dasbor, pilar
    c.strokeStyle = '#0a0814'; c.lineWidth = 9; c.beginPath(); c.ellipse(112, 196, 60, 34, 0, 3.3, 6.2); c.stroke(); c.fillStyle = '#0a0814'; c.fillRect(0, 186, W, 40);
    c.beginPath(); c.moveTo(0, 0); c.lineTo(30, 0); c.lineTo(8, 200); c.lineTo(0, 200); c.fill(); c.beginPath(); c.moveTo(W, 0); c.lineTo(W - 30, 0); c.lineTo(W - 8, 200); c.lineTo(W, 200); c.fill(); R(c, 0, 0, W, 9, '#0a0814'); R(c, 172, 8, 40, 13, '#0a0814');
    // hujan di kaca, lalu wiper menyapunya
    const w = (t % 300) / 80, a = w < 1 ? Math.sin(w * Math.PI) : 0;
    for (const q of TETES) { const y = (q.y + (q.v ? (t + q.f) * q.v : 0)) % 176, umur = (t % 300) < 40 ? 0.1 : clamp(((t % 300) - 60 - q.f * 0.5) / 60, 0, 1); c.globalAlpha = 0.6 * umur; c.fillStyle = q.x < 190 ? '#ffb79a' : '#ffe2b0'; c.beginPath(); c.arc(q.x, y, q.r, 0, 7); c.fill(); if (q.v) { c.globalAlpha = 0.14 * umur; c.fillRect(q.x - 0.4, y - 26, 0.9, 26); } } c.globalAlpha = 1;
    c.strokeStyle = '#07060f'; c.lineWidth = 3; for (const x of [70, 230]) { const g0 = -0.06 - a * 1.5; c.beginPath(); c.moveTo(x, 192); c.lineTo(x + Math.cos(g0) * 118, 192 + Math.sin(g0) * 118); c.stroke(); }
    if (s.lengkung) { c.globalAlpha = 0.2; lengkungM(c, 330, 60, 14, '#ffc72c'); c.globalAlpha = 1; }
  }
};
function* cutsceneMobil() {
  const S = CERITA.bab6, s = { shot: 'luar', lengkung: 1, mA: 'netral', mD: 'tunduk' };
  latarMcd(); for (const m of ['sedih', 'netral', 'pejam']) for (const b of [0, 1, 2]) { muka(DIA, { mood: m, buka: b }); muka(AKU, { mood: m, buka: b }); yield; }
  suasana('hujan', 1); lagu('sepi'); s.tutup = () => { suasana(null, 1.2); };
  yield* sinema(s, LUARMOBIL, function* () {
    yield* fadeTo(0, 50); yield* teksLalu(s, S.mobilBuka, 170); yield* fadeTo(1, 24);
    s.ganti('dalam'); s.mD = 'sedih'; suasana('mobil', 1); yield* fadeTo(0, 30); yield* wait(90); s.lD = 1; s.lA = 0; yield* wait(30);
    yield* dialog(S.mobil.slice(0, 1)); s.air = 1; s.lA = -1; yield* wait(60); yield* dialog(S.mobil.slice(1, 2)); s.lA = 0; s.lD = 0; yield* wait(110); yield* fadeTo(1, 50);
  });
}

// ---------- Kaca besar di dalam toko cookies ----------
let _toko = null;
function pantulanToko() { // isi toko dilihat dari kaca, sudah terbalik
  if (_toko) return _toko;
  const [cn, c] = mk(W, H), r = rng(33);
  dgrad(c, 0, 0, W, H, ['#6d4636', '#a06a4a', '#c98e60']); for (let x = 0; x < W; x += 20) R(c, x, 0, 1, H, '#8a5a40');
  for (const x of [70, 192, 314]) { R(c, x, 0, 1, 22, '#33222a'); for (let j = 0; j < 9; j++) R(c, x - j, 22 + j, j * 2 + 1, 1, '#2f4a4c'); glow(c, x, 33, 74, '#ffe0a0', 0.6); }
  // papan nama terbaca terbalik
  R(c, 246, 38, 92, 20, '#33222a'); c.save(); c.translate(292, 0); c.scale(-1, 1); txt(c, 'COOKIES', 0, 44, '#ffe0a0', { al: 'c', sc: 1.5 }); c.restore();
  // rak dan oven
  R(c, 28, 50, 110, 3, '#4a2c24'); R(c, 28, 78, 110, 3, '#4a2c24'); for (let i = 0; i < 9; i++) { const h = 12 + r() * 6; R(c, 34 + i * 12, 50 - h, 9, h, ['#e9d8bc', '#b5555a', '#5f8a86', '#e0a45a'][r() * 4 | 0]); R(c, 34 + i * 12, 78 - 13, 9, 13, ['#f1e4d0', '#c98a4a', '#7a4a34'][r() * 3 | 0]); }
  R(c, 210, 64, 130, 74, '#4b4a58'); R(c, 214, 68, 122, 66, '#5f5e6e'); R(c, 222, 78, 80, 44, '#1b1420'); dgrad(c, 224, 80, 76, 40, ['#ffb050', '#e0702c', '#a8431c']); for (let k = 0; k < 2; k++) { R(c, 224, 96 + k * 16, 76, 1.5, '#3a2018'); for (let i = 0; i < 6; i++) pc(c, 232 + i * 12, 93 + k * 16, 4, '#8c5228'); }
  for (let i = 0; i < 3; i++) pc(c, 318, 84 + i * 14, 4, '#33323e');
  R(c, 0, 136, W, 80, '#7a4a34'); R(c, 0, 136, W, 4, '#e9c49a'); for (let i = 0; i < 12; i++) { pc(c, 20 + i * 32, 131, 5, '#c98a4a'); R(c, 18 + i * 32, 129, 1, 1, '#4a2c24'); R(c, 21 + i * 32, 132, 1, 1, '#4a2c24'); }
  return _toko = kabur(cn, 2);
}
const _bh = {};
function belakangKepala(f) { // punggung besar, diam
  return _bh[f.id] || (_bh[f.id] = kabur(satuGelap(punggung(f, 0)), 2));
}
function satuGelap(cn) { const [o, x] = mk(cn.width, cn.height); x.drawImage(cn, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(22,12,22,.5)'; x.fillRect(0, 0, o.width, o.height); return o; }
const TOKO = {
  kaca(c, t, s) {
    const z = s.z || 1; c.save(); c.translate(192, 96); c.scale(z, z); c.translate(-192, -96);
    dgrad2(c, -40, -20, W + 80, H + 40, '#5a3a3a', '#2e1e28'); for (let x = -40; x < W + 40; x += 16) R(c, x, -20, 0.8, H + 40, 'rgba(20,10,16,.35)');
    R(c, 34, 14, 316, 134, '#8a6430'); R(c, 34, 14, 316, 2, '#f0d080'); R(c, 37, 17, 310, 128, '#c9a45c'); R(c, 41, 21, 302, 120, '#3a2622');
    c.save(); c.beginPath(); c.rect(41, 21, 302, 120); c.clip();
    taruh(c, pantulanToko(), 0, 8); glow(c, 262, 108, 80, '#ff9a4a', 0.3 + 0.05 * Math.sin(t / 9));
    // orang lain lewat di belakang
    const P = latarPulang(); c.globalAlpha = 0.28; taruh(c, P.org[0], (t * 0.35) % 620 - 170, 44, 0.62); c.globalAlpha = 1;
    const L = { gelap: 0.12, malam: '#4a2a30', kiri: 0.35, kanan: 0.6, warna: '#ffd9a0', tebal: 2 }, k = 0.62, y0 = 34, gl = s.retak ? Math.sin(T * 2.3) * s.retak * 5 : 0;
    // kepala mereka sejajar
    terang(c, muka(AKU, wajahHidup('aku', s.mA || 'senyum', 10, s.lA)), 136 - 85 * k + gl, y0 + Math.sin(t / 60) * 0.5, k, L);
    terang(c, muka(DIA, wajahHidup('dia', s.mD || 'senyum', 90, s.lD)), 248 - 85 * k, y0 - 3 + Math.sin(t / 52 + 1) * 0.5, k, L);
    if (s.hp > 0) { glow(c, 252, 132, 60, '#9fd0ff', 0.5 * s.hp); R(c, 240, 128, 24, 16, '#1a1622'); R(c, 241, 129, 22, 15, '#bfe2ff'); }
    if (s.sejajar > 0) { c.globalAlpha = s.sejajar; c.strokeStyle = '#fff6dc'; c.lineWidth = 0.7; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(80, 48); c.lineTo(304, 48); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; }
    if (s.retak > 0) for (let i = 0; i < 5; i++) { const y = 26 + ((i * 37 + T * 3) % 108); c.globalAlpha = s.retak * 0.6; R(c, 41, y, 302, 1.6, i % 2 ? '#d2566a' : '#7fb8e8'); } c.globalAlpha = 1;
    c.fillStyle = 'rgba(255,255,255,.09)'; c.beginPath(); c.moveTo(70, 141); c.lineTo(150, 21); c.lineTo(178, 21); c.lineTo(98, 141); c.fill(); c.beginPath(); c.moveTo(112, 141); c.lineTo(192, 21); c.lineTo(198, 21); c.lineTo(118, 141); c.fill();
    c.restore();
    // punggung kami, dekat kamera
    taruh(c, belakangKepala(AKU), 136 - 78, 118, 1.95); taruh(c, belakangKepala(DIA), 248 - 78, 110, 1.95);
    c.restore();
    R(c, 14, 30, 42, 25, '#1b1526'); R(c, 15, 31, 40, 23, '#33222f'); txt(c, 'OVEN', 35, 34, '#a58fae', { al: 'c' }); txt(c, jam(Math.max(0, s.oven)), 35, 44, s.oven > 0 ? '#ff9a5c' : '#8fd0c4', { al: 'c' });
  }
};
function* cutsceneKaca() {
  const S = CERITA.bab6, s = { shot: 'kaca', mA: 'senyum', mD: 'netral', hp: 0, oven: 184, z: 1.08, retak: 0, sejajar: 0 };
  latarPulang(); pantulanToko(); belakangKepala(AKU); belakangKepala(DIA); yield; for (const m of ['tawa', 'tunduk', 'senyum', 'netral', 'kaget', 'pejam']) { muka(DIA, { mood: m }); muka(AKU, { mood: m }); muka(AKU, { mood: m, lirik: 1 }); yield; }
  suasana('toko', 1); lagu('sore'); s.tutup = () => { suasana(null, 1); lagu(null); };
  s.tik = () => { if (T % 20 === 0 && s.oven > 0) s.oven--; s.z = 1.08 + Math.min(0.1, s.t / 14000); };
  yield* sinema(s, TOKO, function* () {
    yield* fadeTo(0, 45); yield* dialog(S.pesan); yield* dialog(S.kacaBuka.slice(0, 1)); for (let i = 0; i < 60; i++) { s.sejajar = Math.sin(i / 60 * Math.PI) * 0.7; yield; } s.sejajar = 0; yield* dialog(S.kacaBuka.slice(1));
    // hp-nya menyala
    sfx.notif(); for (let i = 0; i < 20; i++) { s.hp = i / 20; yield; } s.hp = 1; s.mD = 'tunduk'; yield* wait(50); lagu(null); s.mD = 'tawa'; sfx.blip(true);
    ui.hint = S.lirikHint; let n = 0; while (!hit.A) { n++; s.mD = n % 170 < 90 ? 'tawa' : 'tunduk'; if (n % 170 < 90 && n % 13 === 0) sfx.blip(true); yield; } ui.hint = null;
    s.lA = 1; yield* dialog(S.lirik.slice(0, 1));
    sfx.coret(); redamSuasana(0.3, 0.3); s.mD = 'kaget'; for (let i = 0; i < 12; i++) { s.hp = 1 - i / 12; yield; } s.hp = 0; yield* wait(34); s.mD = 'netral'; s.lD = 1; yield* dialog(S.lirik.slice(1, 3)); s.lA = 0;
    // sekejap, pantulannya salah
    yield* wait(30); s.retak = 1; ui.shake = 8; noise(0.12, 0.1, 2600, 'bandpass'); yield* wait(9); s.retak = 0; yield* wait(26); s.retak = 0.6; yield* wait(4); s.retak = 0; s.mA = 'senyum';
    yield* dialog(S.lirik.slice(3)); redamSuasana(1); [84, 88].forEach((m, i) => setTimeout(() => tone(hz(m), 0.5, 'sine', 0.06), i * 160)); s.oven = 0; yield* wait(70); yield* fadeTo(1, 50);
  });
}

// ---------- Pintu mobil dibuka: detik sebelum "may I?" ----------
function* cutsceneMayI() {
  const S = CERITA.bab5, s = { shot: 'a', kelopak: 0 };
  for (const m of ['kaget', 'tawa', 'senyum', 'netral', 'pejam']) { muka(DIA, { mood: m, air: m === 'senyum' ? 1 : 0 }); muka(AKU, { mood: m }); yield; }
  const r = rng(9), kel = Array.from({ length: 46 }, () => ({ x: r() * W, y: r() * H, v: 0.25 + r() * 0.6, f: r() * 6, s: 1.4 + r() * 2.6, col: ['#f39ab4', '#fffaf0', '#f7cf4d', '#cf3b4c'][r() * 4 | 0] }));
  const kelopak = (c, t, k) => { for (const q of kel) { const y = (q.y + t * q.v) % (H + 20) - 10, x = q.x + Math.sin(t / 40 + q.f) * 14; c.save(); c.translate(x, y); c.rotate(t / 60 + q.f); c.globalAlpha = k; c.fillStyle = q.col; c.beginPath(); c.ellipse(0, 0, q.s, q.s * 0.55, 0, 0, 7); c.fill(); c.restore(); } c.globalAlpha = 1; };
  const latar = (c, t) => { dgrad2(c, 0, 0, W, H, '#f0a070', '#8a5078'); glow(c, 300, 60, 200, '#ffe0a0', 0.6); bokeh(c, BK2, t, 0.8); };
  const L = { gelap: 0.1, malam: '#6a3050', kiri: 0.3, kanan: 1, warna: '#ffe6b0', tebal: 2 };
  s.tutup = () => { lagu(null); };
  yield* sinema(s, {
    aku(c, t) { latar(c, t); const z = 1.3 + t / 2400; c.save(); c.translate(150, 112); c.scale(z, z); terang(c, muka(AKU, { mood: kedip(t, s.mA, 30), buka: s.ngomong ? [0, 1, 1, 0][Math.floor(t / 8) % 4] : 0, lirik: 1 }), -85, -95, 1, L); c.restore(); kelopak(c, t, 0.4); },
    dia(c, t) { latar(c, t); const z = 1.3 + t / 2600; c.save(); c.translate(216, 114); c.scale(z, z); terang(c, muka(DIA, { mood: kedip(t, s.mD, 80), air: s.mD === 'senyum' ? 1 : 0, lirik: s.mD === 'tawa' ? 0 : -1 }), -85, -97, 1, L); c.restore(); kelopak(c, t, 0.8); }
  }, function* () {
    lagu(null); s.mD = 'kaget'; s.mA = 'netral'; s.ganti('dia'); yield* fadeTo(0, 8, '#fff4dc'); yield* wait(80);
    s.ganti('aku'); for (const [i, q] of S.detik.entries()) { tulisTeks(s, q); for (let n = 0; n < 120; n++) { if (n % (44 - i * 8) === 0) sfx.jantung(); yield; } hapusTeks(s); yield* wait(18); }
    s.ngomong = true; tulisTeks(s, '"May I?"', { col: '#ffe0a0' }); yield* wait(60); s.ngomong = false; yield* wait(70); s.teks = null;
    s.ganti('dia'); yield* wait(60); s.mD = 'tawa'; lagu('gandeng'); sfx.dapat(); yield* wait(150); s.mD = 'senyum'; yield* wait(150); yield* fadeTo(1, 40, '#fff4dc');
  }, { akhir: '#fff4dc' });
}

// ---------- Telepon: "siapapun" ----------
function* cutsceneTelepon() {
  const S = CERITA.bab7.siapapun, s = { shot: 'a', ada: 1, gelombang: 0, nama: 0 };
  for (const m of ['sedih', 'netral', 'kaget', 'pejam']) for (const b of [0, 1, 2]) { muka(AKU, { mood: m, buka: b }); yield; }
  suasana('siang', 1); s.tutup = () => { suasana(null, 1); };
  const buf = mk(170, 200);
  yield* sinema(s, {
    a(c, t) {
      dgrad2(c, 0, 0, W, H, '#20263c', '#0e0d1e'); const k = kamarSiang(); c.globalAlpha = 0.22; c.drawImage(k, -30 - t * 0.02, -20, W * 1.2, H * 1.2); c.globalAlpha = 1; glow(c, 300, 86, 130, '#7fb8e8', 0.22);
      // hp dengan nama kontak dan gelombang suaranya
      c.save(); c.translate(294, 98); c.rotate(0.05); R(c, -41, -70, 82, 140, '#0a0912'); R(c, -38, -66, 76, 132, '#1b1a30'); pc(c, 0, -34, 15, '#33406a'); pc(c, 0, -38, 5, '#8fa6d8'); R(c, -8, -31, 16, 8, '#8fa6d8');
      txt(c, 'Dia', 0, -14, '#fff4dc', { al: 'c' }); txt(c, 'tersambung', 0, -3, '#8d86b0', { al: 'c' });
      for (let i = -13; i <= 13; i++) { const h = 1 + s.gelombang * (5 + 15 * Math.abs(Math.sin(i * 1.7 + T / 5) * Math.cos(i * 0.6 - T / 9))); R(c, i * 2.6, 26 - h / 2, 1.5, h, '#8fd0c4'); }
      txt(c, samar(S.nama, 1 - s.nama, T), 0, 48, s.nama > 0.6 ? '#7a6a88' : '#f3c677', { al: 'c' }); c.restore();
      // mukaku, makin tembus pandang
      const z = 1.12 + naik(t, 0, 900) * 0.12, L = { gelap: 0.3, malam: '#141a40', kiri: 0.2, kanan: 0.9, warna: '#9fd0ff', tebal: 2 }, [bc, bx] = buf;
      bx.clearRect(0, 0, 170, 200); terang(bx, muka(AKU, wajahHidup('aku', s.mA || 'sedih', 20, 1)), 0, 0, 1, L);
      c.save(); c.translate(134, 112); c.scale(z, z); c.globalAlpha = 0.07 + s.ada * 0.93; c.drawImage(bc, -85, -92); if (s.ada < 1) { c.globalAlpha = (1 - s.ada) * 0.55; c.drawImage(cahayaTepi(muka(AKU, { mood: 'sedih' }), -2, 0, '#cfe4ff'), -85, -92); c.drawImage(cahayaTepi(muka(AKU, { mood: 'sedih' }), 2, 0, '#cfe4ff'), -85, -92); } c.restore(); c.globalAlpha = 1;
      if (s.besar) { const q = (T - s.besar) / 170; for (let i = 0; i < 4; i++) { const u = q - i * 0.13; if (u > 0 && u < 1) { c.globalAlpha = i ? (1 - u) * 0.45 : Math.min(1, (1 - u) * 2.2); const sc = 2 + Math.floor(u * 9) / 3; txt(c, S.siapapun, W / 2, 96 - 4 * sc, i ? '#7a5a80' : '#ffe3e0', { al: 'c', sc, sh: i ? null : '#120a20' }); } } c.globalAlpha = 1; }
    }
  }, function* () {
    yield* fadeTo(0, 40); yield* dialog(S.tanya); yield* wait(110);
    s.gelombang = 1; tulisTeks(s, S.dia, { col: '#a9c4ea' }); for (let i = 0; i < 130; i++) { if (i % 6 === 0) sfx.blip(true); yield; } s.gelombang = 0; yield* wait(30); hapusTeks(s);
    // semua suara mendadak jauh
    redamSuasana(0, 0.2); lagu(null); s.mA = 'kaget'; s.besar = T; dentum(); denging(7); ui.shake = 10; yield* wait(100);
    s.mA = 'sedih'; const q = (function* () { for (const x of S.teks) yield* teksLalu(s, x, 130); })();
    for (let i = 0, jalan = true; jalan || i < 460; i++) { if (jalan) jalan = !q.next().done; s.ada = 1 - naik(i, 40, 400); s.nama = naik(i, 60, 320); if (i % 100 === 0) sfx.jantung(); yield; }
    yield* wait(50); yield* fadeTo(1, 50);
  });
}

// ---------- Dua versi dari orang yang sama ----------
function* cutsceneDuaVersi() {
  const S = CERITA.bab7.duaVersi, s = { shot: 'a', tukar: 0, buka: 0, cepat: 0, kata: null, i: 0, geser: 0, satu: 0 };
  for (const m of ['senyum', 'tawa', 'netral', 'pejam']) for (const l of [0, 1, -1]) { muka(DIA, { mood: m, lirik: l }); yield; }
  suasana('hampa', 1); s.tutup = () => { suasana(null, 1.4); lagu(null); };
  const sisi = (c, manis, x0, w, t, gx) => {
    c.save(); c.beginPath(); c.rect(x0, 0, w, H); c.clip();
    if (manis) { dgrad2(c, x0, 0, w, H, '#f0a878', '#a05a6a'); glow(c, 192, 60, 190, '#ffe6b0', 0.55); } else { dgrad2(c, x0, 0, w, H, '#141a3c', '#0a0816'); glow(c, 192, 190, 150, '#5a78d8', 0.35); }
    const L = manis ? { gelap: 0.02, kanan: 0.5, kiri: 0.7, warna: '#fff0c8', tebal: 2 } : { gelap: 0.5, malam: '#10164a', kanan: 0.8, kiri: 0.3, warna: '#8fb4ff', tebal: 2 };
    c.translate(192 + gx, 110); const z = 1.24 + t / 9000; c.scale(z, z); terang(c, muka(DIA, { mood: manis ? kedip(t, 'senyum', 0) : 'tawa' }), -85, -94, 1, L); c.restore();
  };
  yield* sinema(s, {
    a(c, t) {
      const g0 = s.geser * (Math.random() - 0.5) * 10, b = Math.floor(s.tukar) % 2 === 0;
      if (s.satu > 0) { const n = 8 + s.satu * 14; for (let i = 0; i < n; i++) sisi(c, (i + Math.floor(T / 5)) % 2 === 0, i * W / n, W / n + 1, t, g0); }
      else { sisi(c, b, 0, 192, t, -s.buka * 34 + g0); sisi(c, !b, 192, 192, t, s.buka * 34 - g0); }
      R(c, 191.2, 0, 1.6 * (1 - s.satu), H, '#fff4dc');
      if (s.kata) { const k = clamp((T - s.kata.t) / 5, 0, 1), kiri = s.kata.kiri; c.globalAlpha = k; const sc = textW(s.kata.s) * 2 > 178 ? 1 : 2; txt(c, s.kata.s, kiri ? 94 : 290, s.kata.y, kiri === b ? '#fffbe8' : '#ffb0b8', { al: 'c', sc, sh: kiri === b ? '#8a4a50' : '#120a20' }); c.globalAlpha = 1; }
      if (s.gerisik > 0) { for (let i = 0; i < 40; i++) { c.globalAlpha = s.gerisik * Math.random() * 0.5; R(c, Math.random() * W, Math.random() * H, 20 + Math.random() * 90, 1, Math.random() < 0.5 ? '#fff' : '#d2566a'); } c.globalAlpha = 1; }
    }
  }, function* () {
    yield* fadeTo(0, 60); lagu('tegang');
    for (let i = 0; i < 12; i++) { // kalimat manis dan pahit bergantian, makin cepat
      const manis = i % 2 === 0; s.kata = { s: (manis ? S.manis : S.pahit)[i >> 1], t: T, kiri: manis, y: 60 + (i * 37) % 76 }; manis ? tone(hz(72 + (i % 5) * 2), 0.5, 'sine', 0.05) : sfx.coret(); s.geser = i / 40;
      yield* wait(Math.max(13, 74 - i * 6));
    }
    s.kata = null; s.geser = 0;
    for (let i = 0; i < 3; i++) {
      tulisTeks(s, S.tanya); yield* wait(16); const p = yield* choose(S.pilih, 150);
      s.teks = null; s.gerisik = 1; ui.shake = 12; dentum(); for (let n = 0; n < 9 + i * 6; n++) { s.tukar++; yield* wait(2); } s.tukar = Math.floor(s.tukar) + (p === 0) * 1; s.gerisik = 0.12; s.buka = (i + 1) * 0.16; yield* teksLalu(s, S.salah[i], 84); s.teks = null;
    }
    for (let i = 0; i < 170; i++) { s.satu = naik(i, 0, 150); s.gerisik = 0.1 + s.satu * 0.7; s.geser = s.satu * 0.6; if (i % Math.max(5, 22 - (i >> 3)) === 0) sfx.duk(); yield; }
    lagu(null); s.gelap = 1; hisap(0.4); yield* wait(60); denging(6, 0.008);
    for (const x of S.tutup) yield* teksLalu(s, x, 150); yield* wait(20); ui.fade = 1;
  });
}

// ---------- Empat jam berdebat ----------
function* cutsceneDebat(st) {
  const kata = CERITA.bab9.pecahan, r = rng(17), s = { shot: 'a', jam: 13.5, serpih: [], siapa: 0 };
  for (const m of ['sedih', 'pejam', 'netral']) for (const b of [0, 1, 2]) for (const l of [1, -1]) { muka(AKU, { mood: m, buka: b, lirik: l }); muka(DIA, { mood: m, buka: b, lirik: l, air: 1 }); yield; }
  suasana('siang', 1); lagu('tegang'); s.tutup = () => { lagu(null); if (st) st.jam = 17; };
  yield* sinema(s, {
    a(c, t) {
      const k = (s.jam - 13) / 4, g0 = Math.max(0, k - 0.3) * 2.4;
      dgrad2(c, 0, 0, W, H, k < 0.6 ? '#b88a60' : '#5c4470', '#33243f'); c.globalAlpha = 0.5; c.drawImage(kamarSiang(), -20, -10, W * 1.12, H * 1.12); c.globalAlpha = 0.3 + k * 0.4; R(c, 0, 0, W, H, k < 0.6 ? '#6a3a40' : '#1c1640'); c.globalAlpha = 1;
      // jam dinding besar di tengah
      c.save(); c.translate(192, 84); c.globalAlpha = 0.9; c.fillStyle = '#fbf1e0'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.strokeStyle = '#33222f'; c.lineWidth = 4; c.stroke(); for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * Math.PI / 6); R(c, -0.8, -36, 1.6, i % 3 ? 4 : 8, '#33222f'); c.restore(); }
      c.lineCap = 'round'; const a = s.jam / 12 * Math.PI * 2, b = s.jam % 1 * Math.PI * 2; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * 19, -Math.cos(a) * 19); c.stroke(); c.lineWidth = 2.4; c.strokeStyle = '#a5504f'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(b) * 31, -Math.cos(b) * 31); c.stroke(); c.restore();
      const L = { gelap: 0.12 + k * 0.4, malam: '#1c1640', kanan: 0.6, kiri: 0.4, warna: '#ffd09a', tebal: 2 }, ng = [0, 1, 2, 1, 0, 2, 1][Math.floor(t / 5) % 7];
      const u = Math.sin(t * 0.9) * g0;
      terang(c, muka(AKU, { mood: s.siapa ? kedip(t, 'sedih', 0) : 'sedih', buka: s.siapa ? 0 : ng, lirik: 1 }), -8 - k * 14 + u, 34, 0.94, L); terang(c, muka(DIA, { mood: s.siapa ? 'sedih' : kedip(t, 'sedih', 70), buka: s.siapa ? ng : 0, lirik: -1, air: 1 }), 232 + k * 14 - u, 40, 0.94, L);
      for (const q of s.serpih) { const v = (T - q.t) / q.n; if (v > 1) continue; c.globalAlpha = Math.sin(v * Math.PI) * 0.95; txt(c, q.s, antara(q.x, 192 + (q.x < 192 ? 60 : -60), v), q.y - v * 14, q.d ? '#ffd0c4' : '#bfe8de', { al: 'c', sc: q.sc, sh: '#1b1020' }); } c.globalAlpha = 1;
      txt(c, String(Math.floor(s.jam)).padStart(2, '0') + '.' + String(Math.floor(s.jam % 1 * 60)).padStart(2, '0'), 192, 132, '#ffe9c2', { al: 'c', sc: 2, sh: '#2a1a30' });
    }
  }, function* () {
    yield* fadeTo(0, 30); const N = 620;
    for (let i = 0; i < N; i++) {
      s.jam = 13.5 + 3.5 * Math.pow(i / N, 1.25); const jeda = Math.max(7, 46 - (i >> 4));
      if (i % jeda === 0) { s.siapa = 1 - s.siapa; s.serpih.push({ s: kata[r() * kata.length | 0], d: s.siapa, x: s.siapa ? 286 : 96, y: 40 + r() * 126, t: T, n: 90, sc: r() < 0.3 ? 2 : 1 }); s.serpih = s.serpih.filter(q => T - q.t < q.n); sfx.blip(!!s.siapa); }
      if (i % 20 === 0) detak(); yield;
    }
    s.jam = 17; lagu(null); s.serpih = []; dentum(); redamSuasana(0.2); yield* wait(110); yield* fadeTo(1, 30);
  });
}

// ---------- Malam tanpa tidur ----------
function* cutsceneInsomnia() {
  const S = CERITA.bab10.insomnia, r = rng(29), s = { shot: 'a', jam: S.jam[0], suara: 0.25, pejam: 0 };
  for (const m of ['netral', 'pejam', 'sedih']) { muka(AKU, { mood: m }); yield; }
  const kata = Array.from({ length: 30 }, (_, i) => ({ s: CERITA.kata[i % 3], x: r() * W, y: r() * 170, f: r() * 6, sc: r() < 0.25 ? 2 : 1 }));
  suasana('kamar', 1); s.tutup = () => { suasana(null, 1); };
  yield* sinema(s, {
    a(c, t) {
      dgrad2(c, 0, 0, W, H, '#11142e', '#080814'); const a = Math.sin(t / 260) * 40; c.save(); c.globalAlpha = 0.12; c.fillStyle = '#8fb4e8'; c.beginPath(); c.moveTo(250 + a, 0); c.lineTo(330 + a, 0); c.lineTo(190 + a, H); c.lineTo(90 + a, H); c.fill(); c.restore();
      // bantal dan mukaku, dilihat dari atas
      c.fillStyle = '#2b3352'; c.beginPath(); c.ellipse(192, 116, 128, 80, 0, 0, 7); c.fill(); c.fillStyle = '#39436a'; c.beginPath(); c.ellipse(188, 108, 116, 68, 0, 0, 7); c.fill();
      const L = { gelap: 0.56, malam: '#0e1238', kanan: 0.6, kiri: 0.1, warna: '#8fb4e8', tebal: 2 }; c.save(); c.translate(192, 116); c.rotate(-0.05); c.scale(1.1, 1.1); terang(c, muka(AKU, { mood: s.pejam ? 'pejam' : kedip(t, 'netral', 0), lirik: s.pejam ? 0 : Math.sin(t / 90) > 0.4 ? 1 : 0 }), -85, -92, 1, L); c.restore();
      for (const q of kata) { c.globalAlpha = clamp(s.suara * (0.6 + 0.5 * Math.sin(T / 19 + q.f)), 0, 0.95); txt(c, q.s, q.x + Math.sin(T / 33 + q.f) * 5 + (Math.random() - 0.5) * s.suara * 3, q.y, s.suara > 0.7 ? '#ff8a94' : '#b0506a', { al: 'c', sc: q.sc }); } c.globalAlpha = 1;
      txt(c, s.jam, W - 16, 32, '#8fa6d8', { al: 'r', sc: 2 });
    }
  }, function* () {
    yield* fadeTo(0, 60);
    for (let i = 0; i < S.jam.length; i++) {
      s.jam = S.jam[i]; let k = 0; ui.hint = S.tahan;
      while (k < 1) { s.pejam = held.A; k = clamp(k + (held.A ? 1 / (120 + i * 40) : -1 / 90), 0, 1); s.suara = 0.25 + k * (0.5 + i * 0.16); redamSuasana(1 - k, 0.2); if (held.A) { if (T % Math.max(8, 34 - Math.floor(k * 24)) === 0) { sfx.duk(); if (k > 0.6) ui.shake = 5; } } yield; }
      s.pejam = 0; ui.hint = null; sfx.pecah(); s.suara = 0.2; redamSuasana(1); yield* teksLalu(s, S.teks[i], 100); if (i < 2) { yield* fadeTo(1, 14); yield* fadeTo(0, 24); while (held.A) yield; }
    }
    yield* wait(20); yield* fadeTo(1, 50);
  });
}

// ---------- Sesudah kalimat terakhir ----------
function* cutsceneDiam() {
  const s = { shot: 'a' }; for (const m of ['sedih', 'pejam']) { muka(AKU, { mood: m, air: 0 }); muka(AKU, { mood: m, air: 1 }); yield; }
  lagu(null); suasana('kamar', 0.6);
  yield* sinema(s, { a(c, t) {
    dgrad2(c, 0, 0, W, H, '#1a1f3c', '#0a0a18'); glow(c, 192, 214, 150, '#7fb8e8', 0.4); const z = 1.36 + naik(t, 0, 800) * 0.22; c.save(); c.translate(192, 116); c.scale(z, z); const m = t > 330 && t < 400 ? 'pejam' : 'sedih'; terang(c, muka(AKU, { mood: kedip(t, m, 0), air: t > 400 ? 1 : 0 }), -85, -94 + Math.sin(t / 44) * 0.8, 1, { gelap: 0.42, malam: '#10143c', kiri: 0.4, kanan: 0.4, warna: '#9fd0ff', tebal: 2 }); c.restore();
  } }, function* () { redamSuasana(0.15, 2); denging(9, 0.007); yield* fadeTo(0, 50); yield* wait(40); for (const x of CERITA.bab11.diam) yield* teksLalu(s, x, 150); sfx.jantung(); yield* wait(60); yield* fadeTo(1, 60); });
  suasana(null, 1);
}
