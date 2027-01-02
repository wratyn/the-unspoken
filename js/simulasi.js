// Belajar bareng, album bersama, dan simulasi dari nol.
'use strict';

// ---------- Belajar bareng ----------
// Baju dan kacamata dia waktu itu
const DIAB = Object.assign({}, DIA, { id: 'diaBelajar', baju: '#f4efe8', bajuG: '#cdc3c6', kacamata: '#6a5248' });
let _menulis = null;
function diaMenulis() { // kepala (dari samping) dan badan terpisah, supaya kepalanya bisa menunduk
  if (_menulis) return _menulis;
  const f = DIAB, o = {};
  { const [cn, c] = mk(124, 132), k = kuas(c, 124, 132);
    const wajah = 'M42 28 C33 34 31 44 33 53 C32 58 31 60 28 65 C26 69 22 72 23 75 C24 77 28 77 30 78 C28 80 28 82 30 83 C28 85 29 88 32 89 C31 93 32 97 36 100 C42 104 52 101 60 95 C70 88 76 78 78 64 L78 28Z';
    k.isi('M66 8 C96 8 112 30 111 60 C110 80 112 96 100 112 C88 122 72 120 64 108 C58 92 62 66 56 40Z', f.rambut);
    k.isi('M52 92 L50 116 L80 120 L82 84Z', f.gelap); k.isi(wajah, f.kulit); k.isi('M50 100 C64 94 74 84 78 64 L78 40 L56 40 C58 62 56 84 44 102Z', f.gelap, wajah, 0.5);
    k.bulat([[45, 76, 8, 5]], '#e2806c', wajah, 0.42);
    // mata yang melihat ke bawah
    k.garis('M31 61 Q39 69 49 62', '#2a1c2a', 2.6); k.garis('M33 64 L29 67 M37 66 L34 70 M42 66.5 L41 70', '#2a1c2a', 1.3); k.garis('M33 57 Q40 55 48 58', f.gelap, 1.1); k.garis('M33 50 Q40 45 49 49', f.rambut, 1.8);
    k.garis('M30 83.5 Q34 84 37 81.5', '#c4605f', 2); k.garis('M25 76 Q28 77 30 76', f.gelap, 1.2);
    k.bulat([[39, 64, 11, 11.5]], '#dfeaff', null, 0.12); k.garis('M28 64 a11 11.5 0 1 0 22 0 a11 11.5 0 1 0 -22 0', f.kacamata, 1.8); k.garis('M50 61 L66 58', f.kacamata, 1.8); k.garis('M33 57 L38 62', '#ffffff', 1.2, null, 0.7);
    // rambut depan: dari belahan, jatuh melewati pipi
    k.isi('M68 6 C44 2 28 18 31 40 C36 36 44 32 48 28 C50 42 57 50 57 64 C57 76 51 84 56 96 C60 108 70 116 82 114 C98 112 110 98 110 74 C112 58 110 46 106 38 C100 16 86 6 68 6Z', f.rambut);
    k.garis('M54 16 C48 22 42 28 35 31 M64 14 C60 34 70 50 68 68 C66 82 62 90 68 104 M78 14 C86 36 80 58 84 76 C86 90 80 100 80 110 M90 22 C100 42 94 62 98 80 C98 92 94 100 92 106', f.kilau, 1.3); k.garis('M56 12 Q70 8 84 16', '#6d6078', 2, null, 0.8);
    o.kepala = outline(cn, '#120c1c'); }
  { const [cn, c] = mk(200, 170), k = kuas(c, 200, 170);
    k.isi('M104 22 C88 28 80 46 78 72 L70 170 L168 170 C170 126 164 70 146 38 C136 24 118 18 104 22Z', f.baju); k.isi('M146 38 C164 70 170 126 168 170 L140 170 C146 120 144 70 128 30Z', f.bajuG, null, 0.75);
    k.garis('M98 70 C102 96 98 130 92 166 M128 92 C124 120 126 140 120 166', f.bajuG, 1.6);
    // lengan yang menulis
    k.garis('M30 78 L98 122', f.gelap, 15); k.garis('M29 76 L97 119', f.kulit, 13); k.isi('M108 52 C94 64 84 98 82 122 C90 136 106 138 114 132 C124 108 132 80 128 58 C122 48 114 48 108 52Z', f.baju); k.isi('M128 58 C132 80 124 108 114 132 L106 135 C114 108 120 82 118 50Z', f.bajuG, null, 0.8); k.garis('M82 122 Q96 138 114 132', f.bajuG, 1.8);
    k.garis('M50 82 Q50 92 44 97', '#e6c27a', 1.8);
    o.badan = outline(cn, '#120c1c'); }
  { const [cn, c] = mk(90, 130), k = kuas(c, 90, 130); // helai panjang yang bergelombang
    k.isi('M20 2 C8 14 14 26 20 36 C28 48 10 58 12 74 C14 86 26 88 20 104 C18 112 22 120 30 124 C40 116 32 104 42 94 C52 82 40 72 48 60 C52 54 56 62 54 72 C52 84 64 88 60 102 C72 94 76 80 70 66 C66 54 78 44 74 28 C72 16 66 6 58 0Z', f.rambut);
    k.garis('M26 4 C18 18 26 30 30 40 C34 52 20 60 22 74 C24 86 32 90 28 108 M40 4 C34 22 44 34 40 48 C36 62 30 66 34 82 M54 4 C62 20 54 34 60 48 C66 60 60 70 64 84', f.kilau, 1.3);
    o.helai = cn; }
  { const [cn, c] = mk(60, 60), k = kuas(c, 60, 60); // tangan dan pena, bergerak sendiri
    k.garis('M20 42 L36 8', '#b9b2b8', 4.2); k.garis('M20 42 L36 8', '#fffdf8', 2.8); k.garis('M19 44 L21 40', '#4a4450', 1.8);
    k.bulat([[36, 38, 12, 10, 0.3]], f.gelap); k.bulat([[36, 36.5, 11.5, 9.4, 0.3]], f.kulit); k.garis('M34 31 L24 33 L21 38', f.gelap, 6); k.garis('M34 30 L24 32 L21 37', f.kulit, 4.6); k.garis('M34 37 L25 39 L23 43', f.gelap, 5.6); k.garis('M34 36 L25 38 L23 42', f.kulit, 4.2);
    o.tangan = outline(cn, '#120c1c'); }
  return _menulis = o;
}
let _nunjuk = null;
function tanganNunjuk() { // tanganku di depan dagu, telunjuknya ke arah dia
  if (_nunjuk) return _nunjuk;
  const [cn, c] = mk(130, 130), k = kuas(c, 130, 130), K = AKU.kulit, G = AKU.gelap;
  k.garis('M76 128 L72 90', G, 31); k.garis('M74 128 L70 90', K, 27); k.isi('M52 66 C48 84 54 102 72 106 C88 106 92 88 88 70 C84 56 60 52 52 66Z', K); k.isi('M80 62 C92 72 92 96 78 105 L66 105 C82 94 82 76 74 58Z', G, null, 0.6);
  k.garis('M58 66 L22 28', G, 12); k.garis('M57 65 L21 27', K, 9.4); k.bulat([[19.5, 25.5, 3, 2.4, 0.8]], '#e0b090');
  for (const [y, x] of [[62, 104], [74, 108], [86, 103]]) { k.garis(`M64 ${y + 2} Q82 ${y - 10} ${x} ${y}`, '#7c5038', 12.4); k.garis(`M64 ${y + 1} Q82 ${y - 11} ${x} ${y - 1}`, K, 9.8); k.bulat([[x + 1, y - 1.4, 3, 2.4]], '#e0b090'); }
  return _nunjuk = outline(cn, '#120c1c');
}
let _kafe = null;
function latarKafe() {
  if (_kafe) return _kafe;
  const [cn, c] = mk(460, 290), r = rng(51);
  dgrad2(c, 0, 0, 460, 290, '#8f7656', '#c0a47c'); for (let i = 0; i < 5200; i++) { const x = 70 + r() * 390, y = r() * 200; R(c, x, y, 1 + r() * 2.4, 1, r() < 0.5 ? '#d6bd94' : '#947a58'); }
  // lorong di kiri, dengan lampu-lampu kecil
  c.fillStyle = '#3a2c26'; c.beginPath(); c.moveTo(0, 0); c.lineTo(86, 0); c.lineTo(60, 290); c.lineTo(0, 290); c.fill(); c.fillStyle = '#57422f'; c.beginPath(); c.moveTo(56, 0); c.lineTo(86, 0); c.lineTo(66, 290); c.lineTo(44, 290); c.fill();
  for (let i = 0; i < 6; i++) { glow(c, 34 - i * 2, 20 + i * 20, 15 - i, '#ffe2a8', 0.95); pc(c, 34 - i * 2, 20 + i * 20, 3 - i * 0.3, '#fff6dc'); }
  R(c, 190, 0, 92, 26, '#5b3b28'); R(c, 195, 0, 82, 21, '#e2cfa8'); R(c, 205, 0, 62, 14, '#a8764a');
  // sandaran sofa
  c.fillStyle = '#6b5238'; c.beginPath(); c.moveTo(56, 172); c.lineTo(460, 156); c.lineTo(460, 290); c.lineTo(50, 290); c.fill(); c.fillStyle = '#c29a68'; c.beginPath(); c.moveTo(56, 175); c.lineTo(460, 159); c.lineTo(460, 290); c.lineTo(50, 290); c.fill(); for (let i = 0; i < 8; i++) { pc(c, 86 + i * 50, 182 - i * 2, 1.4, '#6b5238'); } for (let i = 0; i < 500; i++) R(c, 60 + r() * 400, 190 + r() * 100, 3, 1, r() < 0.5 ? '#b48c5c' : '#cda676');
  return _kafe = kabur(cn, 2);
}
// o: sandar 0..1, tunduk, tunjuk 0..1, mA, lirik
function gambarBelajar(c, t, o) {
  const D = diaMenulis(), sd = o.sandar || 0, L = { gelap: 0.14, malam: '#5a3420', kanan: 0.5, kiri: 0.35, warna: '#ffe0a8', tebal: 1 };
  taruh(c, latarKafe(), -36, -30); glow(c, 330, 10, 210, '#ffdc9c', 0.3);
  const nf = Math.sin(t / 48), nf2 = Math.sin(t / 55 + 1);
  // aku, paling dekat kamera
  c.save(); c.translate(287, 214); c.rotate(-0.045 * sd); c.translate(-287, -214); terang(c, muka(AKU, { mood: o.mA || 'netral', lirik: o.lirik || 0, buka: 0 }), 198, 6 + nf * 0.7 + sd * 2, 1.04, Object.assign({}, L, { tebal: 2 })); c.restore();
  // dia, punggungnya menyandar ke bahuku
  c.save(); c.translate(206, 232); c.rotate(-0.12 * (1 - sd) + 0.13 * sd); c.scale(0.9, 0.9); c.translate(-190 + sd * 26, -220 + nf2 * 0.6);
  const LD = Object.assign({}, L, { kiri: 0.9, warnaKiri: '#a8d0ff', kanan: 0.3 });
  // tablet
  c.save(); c.translate(-22, -34); c.fillStyle = '#2a2430'; c.beginPath(); c.moveTo(2, 168); c.lineTo(62, 150); c.lineTo(118, 226); c.lineTo(36, 248); c.fill(); c.fillStyle = '#9ccaff'; c.beginPath(); c.moveTo(9, 170); c.lineTo(60, 155); c.lineTo(110, 223); c.lineTo(38, 242); c.fill();
  c.strokeStyle = '#3a5a9c'; c.lineWidth = 1; for (let i = 0; i < 7; i++) { const u = i / 7, x0 = 18 + u * 30, y0 = 173 + u * 52, n = i < 4 ? 1 : i === 4 ? (t % 240) / 240 : 0; c.beginPath(); for (let j = 0; j <= 20 * n; j++) { const x = x0 + j * 2.1, y = y0 - j * 0.62 + Math.sin(j * 1.9 + i) * 1.5; j ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); } c.restore();
  glow(c, 70, 128, 96, '#8fc4ff', 0.42);
  terang(c, D.badan, 46, 78, 1, LD);
  const tl = (o.tunduk == null ? 1 : o.tunduk) * 0.3 + Math.sin(t / 70) * 0.02; c.save(); c.translate(152, 92); c.rotate(-tl); terang(c, D.kepala, -70, -96, 1, LD); glow(c, -34, -14, 34, '#9fccff', 0.2 + 0.05 * Math.sin(t / 19)); c.restore(); c.save(); c.translate(150, 84); c.rotate(-0.05 - tl * 0.35); terang(c, D.helai, -41, -26, 1, Object.assign({}, LD, { kiri: 0, kanan: 0 })); c.restore();
  const q = t / 5; terang(c, D.tangan, 36 + (t % 240) / 240 * 9 + Math.sin(q) * 1.2, 117 + Math.cos(q * 1.3) * 1.1, 1, LD); c.restore();
  if (o.tunjuk > 0) terang(c, tanganNunjuk(), 168 + Math.sin(t / 9) * 1.5 * o.tunjuk, 96 + (1 - o.tunjuk) * 130 + Math.cos(t / 9) * o.tunjuk, 1, Object.assign({}, L, { tebal: 2 }));
  // kertas coretanku di meja
  c.save(); c.translate(286, 212); c.rotate(-0.05); R(c, -86, -14, 190, 60, '#f2ece0'); c.globalAlpha = 0.6; for (let i = 0; i < 4; i++) for (let j = 0; j < 9; j++) R(c, -78 + j * 19 + i * 3, -9 + i * 8, 7 + (i * 7 + j * 5) % 9, 1, '#5c6a8c'); c.restore(); c.globalAlpha = 1;
}
function* cutsceneBelajar() {
  const S = CERITA.bab10.belajar, s = { shot: 'a', goyang: 1, sandar: 0, tunjuk: 0, tunduk: 1, mA: 'netral', tutupLensa: 0, rot: -0.3, z: 1.34, vinyet: 0.45 };
  latarKafe(); yield; diaMenulis(); tanganNunjuk(); yield; for (const m of ['netral', 'tunduk', 'senyum', 'tawa', 'pejam', 'kaget']) for (const l of [0, -1]) { muka(AKU, { mood: m, lirik: l }); yield; }
  suasana('toko', 1); s.tutup = () => { suasana(null, 1); lagu(null); };
  yield* sinema(s, { a(c, t, s) {
    const g0 = s.goyang; c.save(); c.translate(W / 2 + Math.sin(t / 13) * 7 * g0 + Math.sin(t / 37) * 1.6, H / 2 + Math.cos(t / 10) * 5 * g0 + Math.sin(t / 29) * 1.2); c.rotate(s.rot + Math.sin(t / 41) * 0.006); c.scale(s.z, s.z); c.translate(-W / 2 + (s.geserX || 0), -H / 2);
    gambarBelajar(c, t, { sandar: s.sandar, tunjuk: s.tunjuk, tunduk: s.tunduk, mA: kedip(t, s.mA, 50), lirik: s.mataku }); c.restore();
    // tampilan perekam di hp
    if (Math.floor(T / 30) % 2) pc(c, 24, 36, 3, '#ff4a55'); txt(c, '00:' + String(Math.min(59, Math.floor(t / 60))).padStart(2, '0'), 31, 33, '#fff4dc', { sh: '#2a1a1a' });
    if (s.tutupLensa > 0) { const k = s.tutupLensa; for (let i = 0; i < 4; i++) { c.globalAlpha = 0.55; c.fillStyle = ['#7a4a38', '#96604a', '#643a2e', '#4a2a24'][i]; c.beginPath(); c.ellipse(W + 120 - k * 330 + i * 26, 210 - k * 90 + i * 8, 190 * k + 30, 160 * k + 20, -0.4, 0, 7); c.fill(); } c.globalAlpha = Math.pow(k, 3); R(c, 0, 0, W, H, '#1a0e0e'); c.globalAlpha = 1; }
  } }, function* () {
    const pena = setelan => { if (T % setelan === 0) noise(0.05 + Math.random() * 0.06, 0.016, 3600 + Math.random() * 900, 'bandpass'); };
    lagu('sore'); const buka = fadeTo(0, 26);
    for (let i = 0; i < 110; i++) { buka.next(); const k = naik(i, 20, 90); s.goyang = 1 - k * 0.9; s.rot = -0.3 * (1 - k); s.z = antara(1.34, 1.06, k); s.geserX = (1 - k) * 46; pena(13); yield; }
    tulisTeks(s, S[0]); for (let i = 0; i < 130; i++) { pena(13); yield; } hapusTeks(s);
    s.mataku = -1; s.mA = 'senyum'; for (let i = 0; i < 30; i++) { s.tunjuk = halus(i / 29); pena(13); yield; } sfx.blip(); tulisTeks(s, S[1]); for (let i = 0; i < 150; i++) { pena(13); yield; } hapusTeks(s);
    for (let i = 0; i < 24; i++) { s.tunjuk = 1 - halus(i / 23); yield; } s.tunjuk = 0; s.mataku = 0; s.mA = 'netral'; yield* wait(26);
    // dia menyender, dan semua yang lain jadi pelan
    lagu(null); for (let i = 0; i < 100; i++) { s.sandar = naik(i, 0, 92); s.z = 1.06 + naik(i, 0, 100) * 0.1; s.goyang = 0.1 * (1 - i / 100); if (i === 62) { noise(0.25, 0.03, 420, 'lowpass'); s.mA = 'kaget'; } if (i === 50) redamSuasana(0.15, 2); yield; }
    sfx.jantung(); yield* wait(36); s.mA = 'tunduk'; s.goyang = 0; lagu('gandeng'); tulisTeks(s, S[2]); for (let i = 0; i < 150; i++) { pena(17); yield; } hapusTeks(s);
    s.mA = 'senyum'; yield* wait(18); tulisTeks(s, S[3]); for (let i = 0; i < 180; i++) { s.z += 0.0003; pena(17); yield; } hapusTeks(s);
    for (let i = 0; i < 26; i++) { s.tutupLensa = halus(i / 25); yield; } noise(0.12, 0.12, 500, 'lowpass'); ui.fade = 1; lagu(null); yield* wait(36);
  });
}
// ---------- Album bersama ----------
// Isi album: adegan-adegan dari game ini, tanpa foto asli
const esKrim = (c, x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#d99a58'; c.beginPath(); c.moveTo(-9, 0); c.lineTo(9, 0); c.lineTo(0, 30); c.fill(); for (const [a, b, r] of [[0, -2, 12], [0, -11, 9], [1, -18, 5]]) { pc(c, a, b, r, '#fff6e6'); pc(c, a + 3, b + 2, r * 0.6, '#eadcc8'); } c.restore(); };
const tiketFt = (c, x, y, r) => { c.save(); c.translate(x, y); c.rotate(r); R(c, -74, -27, 148, 54, '#4fb3c4'); R(c, -70, -23, 140, 46, '#f6e2a0'); R(c, -70, 6, 140, 17, '#f0b85a'); pc(c, -44, -2, 11, '#4a86a8'); R(c, -56, 4, 25, 6, '#2f5f80'); txt(c, 'FAST TRACK', 16, -15, '#8a3f50', { al: 'c', sc: 1.5 }); txt(c, 'GELEX', 16, 2, '#8a3f50', { al: 'c' }); for (let i = 0; i < 9; i++) R(c, 56, -19 + i * 4.4, 9, i % 3 ? 2 : 3, '#33222a'); c.restore(); };
const duaMuka = (c, a, b, x, y, L) => { terang(c, muka(AKU, { mood: a }), 168 + x, 26, 1.05, L); terang(c, muka(DIA, { mood: b }), 34 - x, 40 + y, 1.05, L); };
const SORE = { gelap: 0.06, malam: '#6a3050', kiri: 0.5, kanan: 0.8, warna: '#ffe0a8', tebal: 2 };
const FOTO = [
  c => gambarBelajar(c, 90, { sandar: 1, mA: 'senyum', tunduk: 1 }),
  c => SHOT.selfie(c, 200, { foto: 200, kilat: 0, t: 200 }),
  c => gambarGaya(c, 0, true), c => gambarGaya(c, 1, true), c => gambarGaya(c, 2, true), c => gambarGaya(c, 3, true),
  c => { dgrad2(c, 0, 0, W, H, '#7fb8d8', '#ffe2b4'); terang(c, muka(DIA, { mood: 'tawa' }), 92, 8, 1.18, SORE); },
  c => { dgrad2(c, 0, 0, W, H, '#f0a070', '#8a5078'); duaMuka(c, 'tawa', 'senyum', 0, 0, SORE); },
  c => { dgrad2(c, 0, 0, W, H, '#3a2c50', '#7a4a5c'); bokeh(c, BK2, 40, 0.9); duaMuka(c, 'pejam', 'tawa', -8, -6, SORE); },
  c => { R(c, 0, 0, W, H, '#5a5058'); tiketFt(c, 190, 74, -0.5); tiketFt(c, 196, 146, -0.34); },
  c => { dgrad2(c, 0, 0, W, H, '#2c2450', '#6a3c5c'); glow(c, 250, 50, 130, '#ffc84a', 0.6); esKrim(c, 152, 92, 2.9); esKrim(c, 232, 98, 2.9); },
  c => { R(c, 0, 0, W, H, '#8a5a44'); for (let y = 0; y < H; y += 18) R(c, 0, y, W, 1, '#6d4434'); c.save(); c.translate(192, 92); c.scale(2.6, 2.6); gambarBuket(c, 0, 0, Object.keys(BUNGA)); c.restore(); },
  c => { const L = jalanMalam(c, 300, 0, { px: 180 }); c.save(); c.translate(180, 184); c.scale(1.5, 1.5); c.translate(-180, -184); boncengan(c, 180, 184, 1.1, 0, L, { dia: 1, laju: 1, putar: 0 }); c.restore(); },
  c => c.drawImage(polaroid('tako', false), 82, -20, 220, 250), c => c.drawImage(polaroid('foto', false), 82, -20, 220, 250),
  c => { dgrad2(c, 0, 0, W, H, '#f0c4b0', '#b5808c'); terang(c, muka(DIA, { mood: 'kaget' }), 92, 8, 1.18, SORE); },
  c => { dgrad2(c, 0, 0, W, H, '#a8c4b0', '#f0e4c4'); terang(c, muka(DIA, { mood: 'senyum', lirik: 1 }), 92, 8, 1.18, SORE); }
];
const SIS = 138, _foto = [];
function fotoKecil(i) { // potongan persegi dari tengah
  if (_foto[i]) return _foto[i];
  const [b, x] = mk(W, H); FOTO[i](x); const [cn, c] = mk(SIS, SIS); c.imageSmoothingEnabled = true; const geser = i === 0 ? 112 : 84; c.drawImage(b, geser, 0, 216, 216, 0, 0, SIS, SIS); return _foto[i] = cn;
}
const acakFoto = (() => { const r = rng(64), o = []; let a = -1, n = 0; for (let i = 0; i < 220; i++) { if (n <= 0) { let b; do b = Math.floor(r() * FOTO.length); while (b === a); a = b; n = 1 + Math.floor(r() * 3); } o.push(a); n--; } o[219] = 6; o[218] = 7; o[214] = 0; o[210] = 1; o[0] = 14; o[1] = 14; o[2] = 9; return o; })();
const KOL = 4, SEL = 49, BARIS = 55; // 4 x 55 = 220
function gambarAlbum(c, t, s) {
  const S = CERITA.album, v = s.v, x0 = 94, w = KOL * SEL;
  dgrad2(c, 0, 0, W, H, '#12142e', '#080812'); glow(c, 192, 108, 210, '#7fa8e8', 0.3);
  const garis = clamp((v - 9) / 40, 0, 1); // makin cepat, foto jadi garis cahaya
  const z = s.z; c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.rotate(s.rot || 0); c.translate(-W / 2, -H / 2 + (s.masuk || 0));
  c.fillStyle = '#05050c'; c.beginPath(); c.roundRect(x0 - 9, -40, w + 17, 330, 16); c.fill(); c.strokeStyle = '#4a4a66'; c.lineWidth = 1.2; c.stroke();
  c.save(); c.beginPath(); c.rect(x0, -30, w, 300); c.clip(); R(c, x0, -30, w, 300, '#0d0d16');
  // gulir = jarak dari foto paling baru; baris 0 = paling lama, di atas
  const dasar = 190 + s.gulir, ulur = 1 + garis * 1.6, a0 = Math.floor((s.gulir - 60) / SEL), nB = Math.ceil(300 / SEL) + 2;
  for (let n = Math.max(0, a0); n < Math.min(BARIS, a0 + nB + 1); n++) for (let k = 0; k < KOL; k++) {
    const i = (BARIS - 1 - n) * KOL + k, y = dasar - (n + 1) * SEL; if (y > 230 || y < -90) continue;
    c.globalAlpha = 1 - garis * 0.45; c.imageSmoothingEnabled = true; c.drawImage(fotoKecil(acakFoto[i]), x0 + k * SEL + 0.7, y + 0.7 - (ulur - 1) * 30, SEL - 1.4, (SEL - 1.4) * ulur); c.imageSmoothingEnabled = false;
  } c.globalAlpha = 1;
  const atas = dasar - BARIS * SEL; if (atas > -30) { txt(c, '28 Agu 2026', x0 + w / 2, atas - 12, '#8a8aa8', { al: 'c' }); } // di atasnya tidak ada apa-apa lagi
  // kepala album
  c.globalAlpha = clamp(1 - v / 7, 0, 1);
  const gr = c.createLinearGradient(0, 20, 0, 66); gr.addColorStop(0, 'rgba(8,8,18,.95)'); gr.addColorStop(1, 'rgba(8,8,18,0)'); c.fillStyle = gr; c.fillRect(x0, -30, w, 96); R(c, x0, -30, w, 51, 'rgba(8,8,18,.95)');
  txt(c, S.judul, x0 + 10, 30, '#fff4dc', { sc: 1.5 }); txt(c, S.jumlah, x0 + 10, 44, '#a9a9c8');
  // dua orang di album
  const ikon = (x, y, r, col, h) => { pc(c, x, y, r, col); txt(c, h, x + 0.5, y - 3, '#14121f', { al: 'c' }); };
  ikon(x0 + w - 28, 38, 8, '#7fc4b8', 'R'); ikon(x0 + w - 15, 38, 8, '#a9c4ea', '?'); c.globalAlpha = 1;
  if (s.lembar > 0) {
    const y = 226 - halus(s.lembar) * 128; c.globalAlpha = s.lembar * 0.55; R(c, x0, -30, w, 300, '#000'); c.globalAlpha = 1; c.fillStyle = '#20202e'; c.beginPath(); c.roundRect(x0 + 4, y, w - 8, 170, 9); c.fill(); R(c, x0 + w / 2 - 13, y + 5, 26, 2, '#55556e');
    txt(c, S.orang, x0 + 16, y + 14, '#a9a9c8'); c.fillStyle = '#2d2d40'; c.beginPath(); c.roundRect(x0 + 12, y + 26, w - 24, 58, 6); c.fill(); R(c, x0 + 42, y + 55, w - 58, 0.7, '#46465e');
    ikon(x0 + 27, y + 41, 9, '#7fc4b8', 'R'); txt(c, CERITA.nama.aku, x0 + 43, y + 33, '#fff4dc'); txt(c, S.pemilik, x0 + 43, y + 44, '#8a8aa8');
    if (s.sorot > 0) { c.globalAlpha = s.sorot * (0.2 + 0.08 * Math.sin(t / 18)); R(c, x0 + 13, y + 56, w - 26, 27, '#a9c4ea'); c.globalAlpha = 1; } ikon(x0 + 27, y + 70, 9, '#a9c4ea', '?'); txt(c, CERITA.nama.dia, x0 + 43, y + 62, '#fff4dc'); txt(c, S.bisa, x0 + 43, y + 73, '#8a8aa8');
  }
  c.restore(); c.restore();
  if (garis > 0) { const r = rng(7); c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 150; i++) { const d = 0.4 + r() * 1.6, x = W / 2 + (r() - 0.5) * W * d, l = (20 + r() * 80) * d, y = ((r() * 460 + s.gulir * d) % 460) - 150; c.globalAlpha = garis * (0.16 + r() * 0.5); R(c, x, y, 0.5 + d, l * (0.4 + garis), r() < 0.5 ? '#8fc4ff' : '#ffd9a0'); } c.restore(); c.globalAlpha = 1; }
  if (s.tgl) { const sc = 1.5, tw = textW(s.tgl) * sc + 16; c.fillStyle = 'rgba(10,12,34,.86)'; c.beginPath(); c.roundRect(W / 2 - tw / 2, 92, tw, 20, 9); c.fill(); txt(c, s.tgl, W / 2, 96, '#dfe8ff', { al: 'c', sc }); }
  txt(c, '03.50', 16, 34, '#8fa6d8', { sc: 2 }); gangguan(c, s.rusak || 0);
  if (s.putih > 0) { c.globalAlpha = s.putih; R(c, 0, 0, W, H, '#dfeaff'); c.globalAlpha = 1; }
}
function* cutsceneAlbum() {
  const S = CERITA.album, s = { shot: 'a', gulir: 0, v: 0, z: 1.04, rot: -0.02, masuk: 200, lembar: 0, sorot: 0, rusak: 0, tgl: null, vinyet: 0.6 }, PENUH = BARIS * SEL;
  latarKafe(); diaMenulis(); latarPulang(); bagianMotor(); yield; for (let i = 0; i < FOTO.length; i++) { fotoKecil(i); yield; }
  lagu('sepi'); suasana('kamar', 1.2); s.tutup = () => { suasana(null, 1); lagu(null); };
  s.tik = () => { s.gulir = Math.max(0, s.gulir + s.v); };
  yield* sinema(s, gambarAlbum, function* () {
    yield* fadeTo(0, 40); for (let i = 0; i < 60; i++) { s.masuk = 200 * (1 - naik(i, 0, 58)); yield; } tulisTeks(s, S.teks[0]);
    for (let i = 0; i < 170; i++) { s.v = 0.55 * naik(i, 0, 50) * (1 - naik(i, 130, 40)); yield; } s.v = 0; hapusTeks(s); yield* wait(14);
    sfx.geser(); for (let i = 0; i < 26; i++) { s.lembar = i / 25; yield; } yield* wait(26); for (let i = 0; i < 20; i++) { s.sorot = i / 19; yield; } tulisTeks(s, S.teks[1]); yield* wait(130); hapusTeks(s); yield* wait(24);
    lagu(null); redamSuasana(0.3); tulisTeks(s, S.teks[2], { col: '#a9c4ea' }); yield* wait(150); hapusTeks(s); yield* wait(40); sfx.jantung(); yield* teksLalu(s, S.teks[3], 130);
    s.sorot = 0; for (let i = 25; i >= 0; i--) { s.lembar = i / 25; yield; }
    // menggulir ke atas: makin cepat, melewati foto pertama, sampai sebelum kami bertemu
    ui.hint = S.hint; lagu('ulang'); let n = -1, m = 0;
    while (s.gulir < PENUH + 40) { const kuat = held.U || held.A; s.v = clamp(s.v + (kuat ? 0.11 : -0.25), 0, 24); if (s.v > 0.5) m++; const u = clamp(s.gulir / PENUH, 0, 1), k = Math.min(S.tanggal.length - 1, Math.floor(u * S.tanggal.length)); if (s.gulir > 60) s.tgl = S.tanggal[k]; if (k !== n) { n = k; tone(hz(74 - k * 2), 0.14, 'triangle', 0.05); } if (s.v > 2 && T % Math.max(3, 11 - (s.v | 0)) === 0) noise(0.018, 0.03, 2400, 'bandpass'); s.z = 1.04 + s.v * 0.011; s.rot = -0.02 * (1 - u); yield; }
    ui.hint = null; tulisTeks(s, S.lewat); s.rusak = 0.5; dentum(); for (let i = 0; i < 300; i++) { s.v = Math.min(70, s.v + 0.16); s.z = 1.3 + naik(i, 0, 300) * 1.4; s.rusak = Math.max(0.1 + i / 900, s.rusak - 0.02); const k = Math.min(S.sebelum.length - 1, i / 300 * S.sebelum.length | 0); if (s.tgl !== S.sebelum[k]) { s.tgl = S.sebelum[k]; s.rusak = 0.6; tone(hz(62 - k * 2), 0.16, 'triangle', 0.06); } if (i === 190) hapusTeks(s); if (i === 236) hisap(1.05); s.putih = naik(i, 262, 36); yield; }
    yield* wait(4);
  }, { akhir: '#dfeaff' });
}

// ---------- Simulasi dari nol ----------
// Gambar yang tersusun dari kepingan. k 0..1
function susun(c, cn, k, seed) {
  if (k >= 1) { c.drawImage(cn, 0, 0, W, H); return; } if (k <= 0) return;
  const r = rng(seed), NX = 16, NY = 9, w = W / NX, h = H / NY, sx = cn.width / NX, sy = cn.height / NY;
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
    const d = (Math.hypot(i - 7.5, (j - 4) * 1.6) / 11) * 0.5 + r() * 0.14, ax = (r() - 0.5) * 260, ay = 90 + r() * 120, q = halus((k - d) / 0.36); if (q <= 0) continue;
    const x = i * w + (1 - q) * ax, y = j * h + (1 - q) * ay, e = 0.25 + q * 0.75, ox = (w - w * e) / 2, oy = (h - h * e) / 2; c.globalAlpha = Math.min(1, q * 1.6); c.drawImage(cn, i * sx, j * sy, sx, sy, x + ox, y + oy, w * e + 0.3, h * e + 0.3);
    if (q < 1) { c.globalAlpha = (1 - q) * 0.9; c.strokeStyle = '#8fd8ff'; c.lineWidth = 0.7; c.strokeRect(x + ox, y + oy, w * e, h * e); }
  } c.globalAlpha = 1;
}
function ruangSim(c, t, s) { // ruang kosong tempat dunianya disusun
  dgrad2(c, 0, 0, W, H, '#050818', '#0d1738'); const HZ = 112, m = s.maju || 0;
  glow(c, W / 2, HZ, 190, '#3f78d8', 0.34); c.strokeStyle = '#3c6cc4'; c.lineWidth = 0.7;
  for (let i = -14; i <= 14; i++) { c.globalAlpha = 0.34; c.beginPath(); c.moveTo(W / 2 + i * 9, HZ); c.lineTo(W / 2 + i * 74, H + 4); c.stroke(); } for (let i = 0; i < 11; i++) { const u = ((i + (t * 0.006 + m) % 1) / 11), y = HZ + Math.pow(u, 2.2) * 108; c.globalAlpha = 0.1 + u * 0.4; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const r = rng(13); for (let i = 0; i < 80; i++) { const x = r() * W, y = r() * HZ; c.globalAlpha = 0.2 + 0.5 * Math.abs(Math.sin(t / (30 + r() * 40) + i)); R(c, x, y, 0.8, 0.8, i % 5 ? '#9fc4ff' : '#ffd9a0'); } c.globalAlpha = 1;
}
// Pohon kemungkinan: cabang dari pilihanku (titik emas) dan dari pilihan dia (lingkaran kosong), berselang-seling
function buatPohon(seed) {
  const r = rng(seed), o = [], tumbuh = (x, y, d, buka) => { if (d > 7) return; const n = d === 0 ? [-1, 1] : r() < 0.12 ? [-1, 0, 1] : [-1, 1]; for (const q of n) { const nx = x + 40 + r() * 8, ny = y + q * buka * (0.75 + r() * 0.5); o.push({ x, y, nx, ny, d, aku: d % 2 === 0, f: r() * 6 }); tumbuh(nx, ny, d + 1, buka * 0.56); } };
  tumbuh(24, 104, 0, 36); return o;
}
function gambarPohon(c, P, k, o) { // k: seberapa jauh tumbuh. emas: bagianku yang menyala. o.beku: sesudah macet
  const e = o.emas || 0; c.lineCap = 'round';
  for (const q of P) { const u = clamp(k * 8.6 - q.d, 0, 1); if (u <= 0) continue; const x = antara(q.x, q.nx, u), y = antara(q.y, q.ny, halus(u)); c.globalAlpha = (q.aku ? 0.5 + e * 0.4 : 0.42) * (o.a == null ? 1 : o.a) * (1 - q.d * 0.06); c.strokeStyle = q.aku && e > 0 ? '#f3c677' : '#5f9be8'; c.lineWidth = Math.max(0.5, 2 - q.d * 0.22); c.beginPath(); c.moveTo(q.x, q.y); c.quadraticCurveTo((q.x + x) / 2, q.y, x, y); c.stroke(); }
  for (const q of P) { if (k * 8.6 - q.d < 1 || q.d > 5) continue; const r = Math.max(1, 3.1 - q.d * 0.35); c.globalAlpha = o.a == null ? 1 : o.a; if (q.aku) { c.fillStyle = e > 0 ? '#ffdc94' : '#9fc8ff'; c.beginPath(); c.arc(q.nx, q.ny, r, 0, 7); c.fill(); if (e > 0 && q.d < 3) glow(c, q.nx, q.ny, 12, '#ffc86a', 0.6 * e); } else { c.fillStyle = '#0a1230'; c.beginPath(); c.arc(q.nx, q.ny, r + 0.5, 0, 7); c.fill(); c.strokeStyle = '#cfe0ff'; c.lineWidth = 0.9; c.globalAlpha *= 0.6 + 0.4 * Math.sin(T / 16 + q.f); c.stroke(); } }
  c.globalAlpha = 1;
}
const _bs = []; // tiga dunia yang disusun ulang; sosok dia digambar terpisah karena tidak pernah utuh
const DUNIA = [
  { buat: c => { c.drawImage(kamar('aku', true), 0, 0, 110, H, 0, 0, W / 2, H); c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(kamar('dia', true), 0, 0, 110, H, 0, 0, W / 2, H); c.restore(); R(c, W / 2 - 1, 0, 2, H, '#0e0b1a'); drawP(c, AKU, 84, 150, 1, 'duduk', -1); glow(c, 102, 122, 40, '#7fb8e8', 0.5); }, dia: [W - 84, 150, 'duduk'], aku: [84, 88] },
  { buat: c => { drawJalan(c, latarSore(), 250); shadow(c, 138, GY + 1, 20); drawP(c, AKU, 138, GY, 1, 'jalan', -1); }, dia: [244, GY, 'jalan'], aku: [138, 82] },
  { buat: c => { jalanMalam(c, 300, 0, { px: 170 }); glow(c, 150, 110, 120, '#ffb868', 0.25); shadow(c, 138, 171, 20); drawP(c, AKU, 138, 170, 1, 'jalan', -1); }, dia: [244, 170, 'jalan'], aku: [138, 100] }
];
const duniaSim = i => { if (!_bs[i]) { const [cn, c] = mk(W, H); DUNIA[i].buat(c); _bs[i] = cn; } return _bs[i]; };
function sosokDia(c, x, y, pose, k) { // bentuknya ada, isinya tidak diketahui
  c.globalAlpha = k * (0.5 + 0.2 * Math.sin(T / 9)); drawP(c, DIA, x, y, -1, pose, -1, { sil: '#8fc0f0' }); c.globalAlpha = k * 0.5; drawP(c, DIA, x + (T % 7 < 2 ? 2 : 0), y, -1, pose, -1, { sil: '#dff0ff' });
  for (let i = 0; i < 26; i++) { c.globalAlpha = k * Math.random() * 0.9; R(c, x - 15 + Math.random() * 28, y - 54 + Math.random() * 54, 2 + Math.random() * 7, 1, i % 3 ? '#dff0ff' : '#4a78c8'); } c.globalAlpha = k; txt(c, '?', x, y - 68, '#dff0ff', { al: 'c', sc: 1.5 }); c.globalAlpha = 1;
}
function gambarSim(c, t, s) {
  const S = CERITA.simulasi; ruangSim(c, t, s);
  if (s.pohon > 0) gambarPohon(c, s.P, s.pohon, { emas: s.emas, a: s.pohonA });
  if (s.dunia != null && s.k > 0) { // dunia mengecil jadi satu titik di pangkal pohon
    const u = halus(s.kecil || 0), z = 1 - u * 0.96; c.save(); c.translate(antara(0, 24 - W * 0.02, u), antara(0, 104 - H * 0.02, u)); c.scale(z, z); susun(c, duniaSim(s.dunia), s.k, 5 + s.dunia); const D = DUNIA[s.dunia]; if (s.k > 0.7) sosokDia(c, D.dia[0], D.dia[1], D.dia[2], clamp((s.k - 0.7) / 0.3, 0, 1));
    if (s.ucap) { const l = wrap(s.ucap, 150), w = Math.max(...l.map(textW)) + 14, h = l.length * 10 + 8, x = clamp(D.aku[0] - w / 2, 10, W - w - 10), y = D.aku[1] - h; panel(c, x, y, w, h, '#3f8380', '#5fa39c'); l.forEach((q, i) => txt(c, q, x + 7, y + 5 + i * 10, '#f4fff8')); }
    c.restore();
  }
  if (s.montase != null) { const cn = kilas(s.montase); c.globalAlpha = 0.5; susun(c, cn, 0.5 + 0.5 * s.mk, s.montase + 40); c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#0d1a4a'); c.globalAlpha = 1; }
  if (s.kamar > 0) { // putaran terakhir: dua kamar yang gelap
    c.globalAlpha = s.kamar; c.drawImage(kamar('aku', true), 0, 0, 110, H, 0, 0, W / 2, H); c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(kamar('dia', true), 0, 0, 110, H, 0, 0, W / 2, H); c.restore(); c.globalAlpha = s.kamar * 0.62; R(c, 0, 0, W, H, '#070a20'); c.globalAlpha = s.kamar; drawP(c, AKU, 84, 150, 1, 'duduk', -1); drawP(c, DIA, W - 84, 150, -1, 'duduk', -1, { sil: '#0c0a1a' }); glow(c, 102, 122, 46, '#7fb8e8', 0.55); glow(c, W - 102, 122, 46, '#7fb8e8', 0.16 + (s.dering || 0) * 0.5); R(c, W / 2 - 1, 0, 2, H, '#05060f');
    for (let i = 0; i < 15; i++) { const x = 118 + i * 10.6, u = (t / 50 - i / 15) % 1; c.globalAlpha = s.kamar * (0.18 + (s.dering || 0) * 0.8 * Math.max(0, Math.sin((u < 0 ? u + 1 : u) * Math.PI))); pc(c, x, 118 - Math.sin(i / 14 * Math.PI) * 20, 1.4, '#bfe0ff'); } c.globalAlpha = 1;
  }
  gangguan(c, s.rusak || 0);
  // papan keterangan
  const alas = (x, y, w, h) => { c.fillStyle = 'rgba(6,10,30,.74)'; c.beginPath(); c.roundRect(x, y, w, h, 4); c.fill(); };
  const no = String(Math.floor(s.no)).padStart(3, '0'); if (s.besar) { txt(c, no, W / 2, 62, '#eaf4ff', { al: 'c', sc: 6, sh: '#16306a' }); } else if (!s.sembunyi) { const a = S.putaran + ' ' + no, b = s.tgl || S.tgl; alas(9, 28, textW(a) + 10, 15); alas(W - 19 - textW(b), 28, textW(b) + 10, 15); txt(c, S.putaran + ' ' + no, 14, 32, '#8fd8ff'); txt(c, s.tgl || S.tgl, W - 14, 32, '#8fd8ff', { al: 'r' }); }
  if (s.jam) txt(c, s.jam, W / 2, s.kamar ? 40 : 84, '#ffe9c2', { al: 'c', sc: s.kamar ? 3 : 5, sh: '#16306a' });
  if (s.hasil) { const w = textW(s.hasil) + 20; alas(W / 2 - w / 2, 170, w, 18); } if (s.hasil) txt(c, s.hasil, W / 2, 176, '#ffb0b8', { al: 'c', sh: '#0a1230' });
  if (s.daftar && s.daftar.length) alas(9, 119, 216, s.daftar.length * 10 + 7);
  (s.daftar || []).forEach((q, i) => { const a = clamp((T - q.t) / 10, 0, 1); c.globalAlpha = a; txt(c, '+ ' + q.s, 16 - (1 - a) * 8, 124 + i * 10, '#ffdc94', { sh: '#0a1230' }); }); c.globalAlpha = 1;
  if (s.macet) { c.globalAlpha = 0.72; R(c, 0, 76, W, 50, '#060a1e'); c.globalAlpha = 1; R(c, 0, 76, W, 1, '#8fd8ff'); R(c, 0, 125, W, 1, '#8fd8ff'); S.macet.forEach((q, i) => txt(c, q.slice(0, clamp(s.macet - i * 26, 0, 99)), W / 2 - textW(q) * (i ? 0.5 : 1), i ? 110 : 86, i ? '#bcd0ff' : '#ffffff', { sc: i ? 1 : 2 })); }
  if (s.legenda > 0) { c.globalAlpha = s.legenda; alas(10, 169, 160, 17); pc(c, 20, 177, 2.6, '#ffdc94'); txt(c, S.legenda[0], 28, 174, '#ffdc94'); c.strokeStyle = '#cfe0ff'; c.lineWidth = 1; c.beginPath(); c.arc(92, 177.5, 3, 0, 7); c.stroke(); txt(c, S.legenda[1], 100, 174, '#cfe0ff'); c.globalAlpha = 1; }
  if (s.putih > 0) { c.globalAlpha = s.putih; R(c, 0, 0, W, H, '#dfeaff'); c.globalAlpha = 1; }
}
function* cutsceneSimulasi() {
  const S = CERITA.simulasi, s = { shot: 'a', no: 0, k: 0, pohon: 0, pohonA: 1, emas: 0, P: buatPohon(3), putih: 1, rusak: 0, sembunyi: 1, vinyet: 0.45 }, sisa = S.ubah.map((u, i) => Object.assign({ i }, u));
  for (let i = 0; i < 3; i++) { duniaSim(i); yield; } for (let i = 0; i < KILAS.length; i++) { kilas(i); yield; }
  const rakit = k => { if (T % Math.max(2, 7 - (k * 5 | 0)) === 0) tone(hz(60 + [0, 3, 7, 10, 14][Math.random() * 5 | 0] + k * 12), 0.07, 'triangle', 0.022); };
  lagu(null); suasana('hampa', 1.5); s.tutup = () => { suasana(null, 1); lagu(null); }; s.tik = () => { if (s.rusak > 0) s.rusak = Math.max(0, s.rusak - 0.035); };
  yield* sinema(s, gambarSim, function* () {
    ui.fade = 0; for (let i = 0; i < 70; i++) { s.putih = 1 - naik(i, 0, 68); yield; } s.putih = 0; yield* wait(20);
    s.jam = '00:00'; for (let i = 0; i <= 50; i++) { s.jam = jam(450 * halus(i / 50)); if (i % 4 === 0) tone(900 + i * 8, 0.03, 'square', 0.012); yield; } s.sembunyi = 0; s.no = 1; dentum();
    for (const x of S.buka) yield* teksLalu(s, x, 110);
    for (let n = 0; n < 3; n++) { // tiga putaran pertama: pemain memilih apa yang diubah
      s.no = n + 1; const p = n < 2 ? yield* choose(sisa.map(u => u.t), 134) : (yield* choose([sisa[0].t], 148)), u = sisa.splice(p, 1)[0];
      s.jam = null; s.dunia = u.i; s.kecil = 0; s.ucap = null; hisap(0.9); lagu('ulang'); for (let i = 0; i <= 88; i++) { s.k = i / 88; s.maju = (s.maju || 0) + 0.02; rakit(s.k); yield; } sfx.masuk();
      yield* wait(20); s.ucap = u.aku; sfx.kirim(); tulisTeks(s, u.cerita); yield* wait(185); hapusTeks(s); s.ucap = null; s.rusak = 0.4; yield* wait(16);
      // mundur jauh: dunia ini cuma satu titik di pohon kemungkinan
      s.P = buatPohon(3 + n * 7); s.pohon = 0; s.pohonA = 1; for (let i = 0; i <= 64; i++) { s.kecil = i / 64; yield; } s.dunia = null; for (let i = 0; i <= 84; i++) { s.pohon = i / 84; if (i % 8 === 0) tone(hz(57 + i / 8 * 2), 0.3, 'sine', 0.04); yield; }
      s.hasil = S.hasil; sfx.coret(); yield* wait(74); s.hasil = null; s.rusak = 1; tulisTeks(s, S.lagi[n]); hisap(0.55); for (let i = 0; i <= 34; i++) { s.pohon = 1 - i / 34; yield; } s.pohon = 0; s.jam = jam(450); dentum(); yield* wait(30); hapusTeks(s); yield* wait(14);
    }
    // sisanya lewat begitu saja, makin cepat
    s.jam = null; s.besar = 1; s.daftar = []; lagu('tegang'); let m = 0, lama = 0; const N = 560;
    for (let i = 0; i < N; i++) { const u = i / N; s.no = 4 + 216 * Math.pow(u, 2.3); lama += 0.03 + u * 0.16; if (lama >= 1) { lama = 0; m++; s.rusak = 0.25 + u * 0.4; tone(hz(60 + m % 12), 0.06, 'square', 0.018); } s.montase = KILAS.length - 1 - m % KILAS.length; if (s.montase === 2) s.montase = 4; s.mk = halus(lama * 1.6); const d = Math.floor(u * 1.12 * S.kecil.length); if (d > s.daftar.length - 1 && s.daftar.length < S.kecil.length) { s.daftar.push({ s: S.kecil[s.daftar.length], t: T }); sfx.pilih(); } yield; }
    // macet
    s.no = 220; s.montase = null; s.besar = 0; s.daftar = null; s.rusak = 1; ui.shake = 12; lagu(null); dentum(); s.P = buatPohon(31); s.pohon = 1; s.emas = 0; redamSuasana(0.15, 0.3); denging(5, 0.007); yield* wait(60);
    for (let i = 0; i < 110; i++) { s.emas = naik(i, 0, 70); s.legenda = naik(i, 30, 40); if (i % 14 === 0 && i < 90) tone(hz([60, 64, 67, 71, 72, 76, 79][i / 14]), 0.9, 'sine', 0.05); yield; }
    for (let i = 0; i <= 52; i++) { s.macet = i; if (i % 3 === 0 && i < 46) tone(1200, 0.02, 'square', 0.012); yield; } yield* wait(150);
    for (let i = 0; i < 24; i++) { s.pohonA = 1 - i / 40; yield; } s.macet = 0; redamSuasana(0.5); for (const x of S.sadar) yield* teksLalu(s, x, 140);
    // putaran terakhir: telepon pertama. Terputus sebelum ada yang menjawab
    for (let i = 0; i < 50; i++) { s.pohonA = 0.4 * (1 - i / 50); s.legenda = 1 - i / 50; s.kamar = naik(i, 0, 50); yield; } s.pohon = 0; s.jam = jam(450); tulisTeks(s, S.sambung); yield* wait(40);
    for (let n = 0; n < 3; n++) { alun(425, 1, 0.05, 'sine', 0.04); for (let i = 0; i < (n < 2 ? 130 : 44); i++) { s.dering = i < 60 ? Math.sin(i / 60 * Math.PI) : 0; yield; } }
    s.gelap = 1; s.teks = null; noise(0.04, 0.16, 1800, 'bandpass'); redamSuasana(0, 0.05); ui.fade = 1; yield* wait(80);
  }, { akhir: '#07060c' });
}
