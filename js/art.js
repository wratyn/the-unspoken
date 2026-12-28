// Semua gambar dibuat lewat kode: karakter, potret, latar.
'use strict';

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
function dgrad(c, x, y, w, h, cols) {
  const n = cols.length - 1;
  for (let j = 0; j < h; j++) {
    const t = j / (h - 1) * n, i = Math.min(n - 1, Math.floor(t)), f = t - i;
    c.fillStyle = cols[i]; c.fillRect(x, y + j, w, 1);
    c.fillStyle = cols[i + 1];
    for (let k = 0; k < w; k++) if (f > (BAYER[((y + j) & 3) * 4 + (k & 3)] + 0.5) / 16) c.fillRect(x + k, y + j, 1, 1);
  }
}
function pc(c, x, y, r, col) {
  c.fillStyle = col;
  x = Math.round(x); y = Math.round(y);
  for (let j = -Math.floor(r); j <= r; j++) {
    const w = Math.floor(Math.sqrt(r * r - j * j) + 0.3);
    c.fillRect(x - w, y + j, w * 2 + 1, 1);
  }
}
function glow(c, x, y, r, col, a) {
  const gr = c.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
  c.save(); c.globalAlpha = a; c.globalCompositeOperation = 'lighter';
  c.fillStyle = gr; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
// Garis tepi gelap otomatis supaya sprite terbaca di latar apa pun
function outline(cn, col) {
  const [o, x] = mk(cn.width, cn.height), [s, q] = mk(cn.width, cn.height);
  q.drawImage(cn, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = col; q.fillRect(0, 0, s.width, s.height);
  for (const d of [[1, 0], [-1, 0], [0, 1], [0, -1]]) x.drawImage(s, d[0], d[1]);
  x.drawImage(cn, 0, 0);
  return o;
}
// Versi pudar dari sebuah gambar (untuk bab sesudah kejadian)
function pudar(cn, amt, tint) {
  const [o, x] = mk(cn.width, cn.height);
  x.drawImage(cn, 0, 0);
  const im = x.getImageData(0, 0, o.width, o.height), d = im.data;
  for (let i = 0; i < d.length; i += 4) {
    const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
    for (let k = 0; k < 3; k++) d[i + k] = (d[i + k] * (1 - amt) + l * amt) * tint[k];
  }
  x.putImageData(im, 0, 0);
  return o;
}

// ---------- Tampilan karakter. Ganti warna di sini. ----------
const FACES = {
  // aku: rambut hitam agak keriting, kacamata bulat, kaus putih. jaket = dipakai saat pakai tudung
  aku: { id: 'aku', kulit: '#c58d64', gelap: '#9d6a49', rambut: '#1f1a24', kilau: '#4c4152', baju: '#f3efe6', bajuG: '#cbc3c4', celana: '#a7a8b2', celanaG: '#83848f', sepatu: '#2b2632', jaket: '#3f6f74', jaketG: '#2b5258', gaya: 'ikal', kacamata: '#17131c', tag: '#7fc4b8' },
  // dia: rambut hitam panjang belah tengah, kulit putih, mata bulat, kemeja batik biru
  dia: { id: 'dia', kulit: '#f8dfcb', gelap: '#deb59e', rambut: '#1d1822', kilau: '#51475a', baju: '#8ea6c8', bajuG: '#6a82a8', motif: '#d3e0f0', celana: '#34303f', celanaG: '#25222e', sepatu: '#efe8de', gaya: 'panjang', bulat: true, pendek: 2, tag: '#a9c4ea' },
  teman: { id: 'teman', kulit: '#bd8660', gelap: '#996546', rambut: '#231d2b', kilau: '#3d3550', baju: '#a7576a', bajuG: '#7d3d52', celana: '#3d4a4a', celanaG: '#2d3838', sepatu: '#d8d0c8', gaya: 'pendek', tag: '#dd8fa0' },
  bayang: { id: 'bayang', kulit: '#4a3a66', gelap: '#382b50', rambut: '#1d1530', kilau: '#5d4a80', baju: '#33264d', bajuG: '#261b3b', celana: '#261d3c', celanaG: '#1c142e', sepatu: '#5d4a80', gaya: 'ikal', kacamata: '#8f7ac0', tag: '#a58bd0', mata: '#e8dcff' }
};

const spr = {};
// pose: 'jalan' | 'gandeng' (jalan tanpa lengan depan) | 'duduk' | 'duduk2' (tanpa hp) | 'peluk' | 'hp'. ph: fase langkah 0..7. o: {tudung, sil}
function person(f, pose, ph, o) {
  o = o || {};
  const key = [f.id, pose, ph, o.tudung ? 1 : 0, o.sil || ''].join();
  if (spr[key]) return spr[key];
  if (o.tudung && f.jaket) f = Object.assign({}, f, { baju: f.jaket, bajuG: f.jaketG, motif: null });
  const [cn, c] = mk(44, 58);
  const walk = (pose === 'jalan' || pose === 'gandeng') && ph >= 0;
  const a = walk ? ph / 8 * Math.PI * 2 : 0, sw = walk ? Math.sin(a) : 0;
  const bob = walk ? Math.round(Math.abs(Math.cos(a)) * 1.2) - 1 : 0;
  const dd = pose === 'duduk' || pose === 'duduk2', pd = f.pendek || 0, x = 14, y = dd ? 10 : 2 + bob + pd;
  const limb = (lx, ly, len, w, dx, col) => {
    for (let i = 0; i < len; i++) R(c, lx + dx * i / len, ly + i, w, 1, col);
  };
  // rambut belakang
  if (f.gaya === 'panjang') { R(c, x - 1, y + 6, 6, 18, f.rambut); R(c, x - 2, y + 10, 3, 12, f.rambut); R(c, x, y + 23, 4, 2, f.rambut); }
  // lengan belakang
  if (pose === 'jalan') { limb(x + 9, y + 20, 11, 3, -sw * 5, f.bajuG); R(c, x + 9 - sw * 5, y + 30, 3, 3, f.gelap); }
  // kaki
  if (dd) {
    R(c, x + 3, y + 33, 14, 5, f.celana); R(c, x + 3, y + 36, 14, 2, f.celanaG);
    R(c, x + 13, y + 36, 5, 9, f.celana); R(c, x + 13, y + 45, 7, 3, f.sepatu);
  } else {
    const l = 15 - pd, top = y + 35, lift = v => Math.max(0, Math.round(v * 2));
    const c2 = walk ? Math.cos(a) : 0;
    limb(x + 6, top, l - lift(-c2) - bob, 5, -sw * 6, f.celanaG);
    R(c, x + 6 - sw * 6, top + l - lift(-c2) - bob, 7, 3, f.gelap);
    R(c, x + 6 - sw * 6, top + l - lift(-c2) - bob, 7, 2, f.sepatu);
    limb(x + 3, top, l - lift(c2) - bob, 5, sw * 6, f.celana);
    R(c, x + 3 + sw * 6, top + l - lift(c2) - bob, 7, 3, f.sepatu);
  }
  // badan
  R(c, x + 2, y + 18, 11, 18, f.baju); R(c, x + 1, y + 20, 1, 14, f.bajuG); R(c, x + 2, y + 19, 3, 17, f.bajuG);
  R(c, x + 2, y + 34, 11, 2, f.bajuG);
  if (o.tudung) { R(c, x + 4, y + 17, 8, 3, f.bajuG); R(c, x + 9, y + 20, 1, 4, '#e9dfcb'); }
  if (f.motif) for (let i = 0; i < 9; i++) R(c, x + 5 + (i % 3) * 3 + (i / 3 | 0) % 2, y + 20 + (i / 3 | 0) * 5, 1, 2, f.motif);
  // leher dan kepala
  R(c, x + 5, y + 15, 5, 3, f.gelap);
  R(c, x + 2, y + 4, 12, 12, f.kulit); R(c, x + 3, y + 3, 10, 14, f.kulit);
  R(c, x + 2, y + 13, 3, 3, f.gelap); R(c, x + 3, y + 15, 7, 1, f.gelap);
  R(c, x + 14, y + 10, 1, 2, f.kulit);
  // wajah
  const m = f.mata || '#241a26';
  R(c, x + 7, y + 9, 1, 3, m); R(c, x + 12, y + 9, 1, 3, m);
  if (!f.mata) { R(c, x + 6, y + 12, 2, 1, '#d8846e'); R(c, x + 12, y + 12, 2, 1, '#d8846e'); R(c, x + 10, y + 14, 2, 1, f.gelap); }
  // kacamata
  if (f.kacamata) {
    const k = f.kacamata;
    R(c, x + 3, y + 9, 2, 1, k); R(c, x + 5, y + 8, 5, 1, k); R(c, x + 5, y + 12, 5, 1, k); R(c, x + 5, y + 8, 1, 5, k); R(c, x + 9, y + 8, 1, 5, k);
    R(c, x + 10, y + 9, 1, 1, k); R(c, x + 11, y + 8, 3, 1, k); R(c, x + 11, y + 12, 3, 1, k); R(c, x + 11, y + 8, 1, 5, k); R(c, x + 14, y + 8, 1, 5, k);
  }
  // rambut
  if (o.tudung) {
    R(c, x, y + 3, 5, 15, f.baju); R(c, x + 1, y + 1, 12, 5, f.baju); R(c, x + 3, y, 8, 2, f.baju);
    R(c, x, y + 5, 2, 12, f.bajuG); R(c, x + 4, y + 5, 9, 2, f.rambut); R(c, x + 4, y + 6, 2, 8, f.bajuG);
  } else if (f.gaya === 'ikal') {
    R(c, x + 1, y + 2, 12, 5, f.rambut); R(c, x, y + 4, 5, 8, f.rambut); R(c, x + 3, y, 9, 3, f.rambut);
    R(c, x + 12, y + 3, 3, 4, f.rambut); R(c, x + 6, y + 6, 2, 2, f.rambut); R(c, x + 10, y + 6, 2, 1, f.rambut);
    R(c, x - 1, y + 5, 2, 4, f.rambut); R(c, x + 1, y + 11, 2, 2, f.rambut);
    for (const q of [[1, -1, 3], [5, -2, 3], [9, -1, 3], [13, 1, 2], [-1, 2, 2], [15, 4, 1]]) R(c, x + q[0], y + q[1], q[2], 2, f.rambut);
    R(c, x + 5, y, 2, 1, f.kilau); R(c, x + 9, y + 2, 2, 1, f.kilau); R(c, x + 2, y + 4, 2, 1, f.kilau); R(c, x + 6, y + 4, 2, 1, f.kilau); R(c, x + 12, y + 1, 1, 1, f.kilau);
  } else if (f.gaya === 'panjang') {
    R(c, x + 1, y + 1, 13, 5, f.rambut); R(c, x + 3, y, 9, 2, f.rambut); R(c, x, y + 3, 5, 14, f.rambut);
    R(c, x + 5, y + 5, 3, 2, f.rambut); R(c, x + 13, y + 4, 2, 5, f.rambut);
    R(c, x + 4, y + 2, 7, 1, f.kilau); R(c, x + 1, y + 8, 1, 8, f.kilau);
  } else {
    R(c, x + 1, y + 1, 13, 4, f.rambut); R(c, x + 3, y, 9, 2, f.rambut); R(c, x + 1, y + 3, 4, 7, f.rambut); R(c, x + 6, y + 2, 5, 1, f.kilau);
  }
  // lengan depan
  if (dd) {
    R(c, x + 5, y + 21, 4, 8, f.baju); R(c, x + 5, y + 27, 9, 3, f.baju); R(c, x + 13, y + 26, 3, 3, f.kulit);
    if (pose === 'duduk') R(c, x + 15, y + 22, 3, 6, '#241c30'); if (pose === 'duduk') R(c, x + 15, y + 23, 1, 4, '#bfe6ff');
  } else if (pose === 'hp') {
    R(c, x + 5, y + 21, 4, 7, f.baju); R(c, x + 5, y + 26, 9, 3, f.bajuG); R(c, x + 13, y + 24, 3, 3, f.kulit);
    R(c, x + 15, y + 19, 3, 6, '#241c30'); R(c, x + 15, y + 20, 1, 4, '#bfe6ff');
  } else if (pose === 'peluk') {
    R(c, x + 5, y + 21, 13, 4, f.baju); R(c, x + 5, y + 24, 13, 1, f.bajuG); R(c, x + 17, y + 21, 3, 3, f.kulit);
  } else if (pose !== 'gandeng') {
    limb(x + 5, y + 20, 11, 4, sw * 5, f.baju); limb(x + 5, y + 20, 11, 1, sw * 5, f.bajuG);
    R(c, x + 5 + sw * 5, y + 30, 3, 3, f.kulit);
  }
  let out = outline(cn, '#1d1524');
  if (o.sil) { const q = out.getContext('2d'); q.globalCompositeOperation = 'source-in'; q.fillStyle = o.sil; q.fillRect(0, 0, 44, 58); }
  return spr[key] = out;
}
// x = tengah badan, y = telapak kaki
function drawP(c, f, x, y, dir, pose, ph, o) {
  const s = person(f, pose || 'jalan', ph == null || ph < 0 ? -1 : ph & 7, o);
  c.save();
  c.translate(Math.round(x), Math.round(y) - 55);
  if (dir < 0) c.scale(-1, 1);
  c.drawImage(s, -22, 0);
  c.restore();
}
function shadow(c, x, y, w) {
  c.fillStyle = 'rgba(20,10,30,.32)';
  c.fillRect(Math.round(x - w / 2), y - 1, w, 2); c.fillRect(Math.round(x - w / 2 + 2), y + 1, w - 4, 1);
}

// ---------- Potret 64x72, tampak depan ----------
const prt = {};
function portrait(f, mood, tudung) {
  const key = f.id + mood + (tudung ? 1 : 0);
  if (prt[key]) return prt[key];
  if (tudung && f.jaket) f = Object.assign({}, f, { baju: f.jaket, bajuG: f.jaketG, motif: null });
  const [cn, c] = mk(64, 72);
  // rambut belakang
  if (f.gaya === 'panjang' && !tudung) { R(c, 15, 18, 34, 40, f.rambut); R(c, 13, 26, 38, 28, f.rambut); }
  // bahu
  for (let i = 0; i < 20; i++) { const w = Math.min(27, 13 + i * 2); R(c, 32 - w, 52 + i, w * 2, 1, f.baju); R(c, 32 - w, 52 + i, 5, 1, f.bajuG); }
  R(c, 27, 44, 10, 11, f.gelap); R(c, 28, 50, 8, 5, f.kulit);
  if (tudung) { R(c, 22, 52, 6, 5, f.bajuG); R(c, 36, 52, 6, 5, f.bajuG); R(c, 27, 57, 1, 8, '#e9dfcb'); R(c, 36, 57, 1, 6, '#e9dfcb'); }
  else if (f.gaya === 'ikal') { R(c, 25, 53, 14, 2, f.bajuG); for (let i = 0; i < 12; i += 2) R(c, 26 + i, 55 + (i < 6 ? i / 2 : (10 - i) / 2), 1, 1, '#8b8f99'); } // kalung rantai
  if (f.motif) {
    R(c, 29, 54, 6, 1, f.kulit); R(c, 30, 55, 4, 3, f.kulit); R(c, 31, 58, 2, 3, f.kulit); R(c, 27, 52, 2, 5, f.bajuG); R(c, 35, 52, 2, 5, f.bajuG);
    for (let i = 0; i < 14; i++) { const mx = 10 + (i % 7) * 7 + (i / 7 | 0) * 3, my = 61 + (i / 7 | 0) * 6; if (mx < 28 || mx > 34) { R(c, mx, my, 3, 1, f.motif); R(c, mx + 1, my - 1, 1, 3, f.motif); } }
  }
  if (tudung) { pc(c, 32, 30, 20, f.baju); R(c, 13, 30, 38, 22, f.baju); R(c, 13, 30, 4, 22, f.bajuG); pc(c, 32, 31, 16, f.bajuG); }
  // muka
  for (let j = 14; j <= 48; j++) {
    let w = 13;
    if (j < 18) w = 9 + (j - 14);
    if (j > 38) w = Math.round(13 - Math.pow(j - 38, 1.45) * 0.28);
    R(c, 32 - w, j, w * 2, 1, f.kulit); R(c, 32 - w, j, j > 36 ? 4 : 2, 1, f.gelap);
  }
  if (!tudung) { R(c, 17, 29, 3, 7, f.gelap); R(c, 45, 29, 2, 7, f.kulit); }
  // rambut depan
  if (f.gaya === 'ikal') {
    if (!tudung) for (const p of [[19, 20, 5], [23, 15, 6], [32, 13, 7], [41, 15, 6], [45, 21, 5], [17, 16, 3], [27, 9, 3], [37, 8, 3], [46, 15, 3], [17, 26, 3], [46, 26, 3]]) pc(c, p[0], p[1], p[2], f.rambut);
    for (const p of [[24, 21, 4], [31, 20, 4], [39, 21, 4]]) pc(c, p[0], p[1], p[2], f.rambut);
    if (!tudung) for (const p of [[23, 12], [31, 9], [39, 12], [17, 19], [44, 19], [27, 16], [36, 16], [23, 21], [40, 21], [32, 20]]) { R(c, p[0], p[1], 4, 1, f.kilau); R(c, p[0] - 1, p[1] + 1, 1, 2, f.kilau); }
  } else if (f.gaya === 'panjang') {
    pc(c, 32, 20, 16, f.rambut);
    // belahan: buka dahi berbentuk segitiga lalu sisakan helai samping
    for (let j = 20; j <= 47; j++) {
      const w = Math.min(j < 40 ? 11 : 11 - (j - 40) * 0.9, 2 + (j - 20) * 1.3);
      R(c, 31 - w, j, w * 2 + 1, 1, f.kulit);
    }
    R(c, 22, 9, 12, 1, f.kilau); R(c, 20, 11, 4, 1, f.kilau); R(c, 40, 13, 4, 1, f.kilau); 
    // helai panjang jatuh di depan bahu
    for (let j = 38; j < 72; j++) { const k = Math.round(Math.sin(j * 0.16) * 1.5); R(c, 14 + k, j, 7, 1, f.rambut); R(c, 44 + k, j, 7, 1, f.rambut); if (j % 9 < 5) { R(c, 16 + k, j, 1, 1, f.kilau); R(c, 47 + k, j, 1, 1, f.kilau); } }
  } else {
    pc(c, 32, 18, 14, f.rambut);
    for (let j = 22; j <= 32; j++) R(c, 21, j, 23, 1, f.kulit);
    R(c, 18, 20, 3, 9, f.rambut); R(c, 44, 20, 3, 9, f.rambut); R(c, 26, 8, 10, 1, f.kilau);
  }
  // ekspresi
  const m = f.mata || '#2a1c2a', al = f.mata ? f.kilau : f.rambut;
  const eye = ex => {
    if (mood === 'senyum' && !f.bulat) { R(c, ex, 33, 1, 2, m); R(c, ex + 1, 32, 4, 1, m); R(c, ex + 5, 33, 1, 2, m); return; }
    if (mood === 'pejam') { R(c, ex, 34, 6, 1, m); R(c, ex + 1, 35, 4, 1, m); return; }
    if (mood === 'kaget') { R(c, ex - 1, 29, 8, 9, '#fbf1e6'); R(c, ex - 1, 28, 8, 1, m); R(c, ex + 2, 32, 3, 3, m); return; }
    if (f.bulat) { R(c, ex - 1, 30, 1, 2, m); R(c, ex, 29, 6, 1, m); }
    R(c, ex, 31, 6, 6, f.mata ? '#2a1d42' : '#fbf1e6'); R(c, ex, 30, 6, 1, m);
    const dy = mood === 'sedih' ? 1 : 0;
    R(c, ex + 1, 31 + dy, 4, 6 - dy, m); R(c, ex + 2, 32 + dy, 1, 2, '#fff');
    if (mood === 'sedih' && !f.mata) R(c, ex, 37, 6, 1, f.gelap);
  };
  eye(23); eye(35);
  if (mood === 'sedih') { R(c, 23, 27, 3, 1, al); R(c, 26, 26, 3, 1, al); R(c, 35, 26, 3, 1, al); R(c, 38, 27, 3, 1, al); }
  else { R(c, 23, 27, 6, 1, al); R(c, 35, 27, 6, 1, al); }
  if (f.kacamata) {
    const k = f.kacamata;
    for (const gx of [20, 33]) { R(c, gx + 1, 28, 9, 1, k); R(c, gx + 1, 40, 9, 1, k); R(c, gx, 29, 1, 11, k); R(c, gx + 10, 29, 1, 11, k); R(c, gx + 7, 30, 1, 2, '#ffffff'); R(c, gx + 8, 30, 1, 1, '#ffffff'); }
    R(c, 31, 32, 2, 1, k); R(c, 18, 32, 2, 1, k); R(c, 44, 32, 2, 1, k);
  }
  R(c, 32, 38, 1, 1, f.gelap); R(c, 32, 39, 2, 1, f.gelap);
  if (!f.mata) { R(c, 21, 38, 4, 2, '#dc8f74'); R(c, 39, 38, 4, 2, '#dc8f74'); }
  const mu = f.mata || '#8c4a44';
  if (mood === 'kaget') { R(c, 30, 41, 4, 5, mu); R(c, 31, 43, 2, 2, '#d9807a'); }
  else if (mood === 'senyum') { R(c, 28, 42, 1, 1, mu); R(c, 29, 43, 6, 1, mu); R(c, 35, 42, 1, 1, mu); }
  else if (mood === 'sedih') { R(c, 29, 44, 1, 1, mu); R(c, 30, 43, 4, 1, mu); R(c, 34, 44, 1, 1, mu); }
  else R(c, 29, 43, 6, 1, mu);
  return prt[key] = outline(cn, '#1d1524');
}

// ---------- Unsur latar ----------
function cloud(c, x, y, s, cols, r) {
  for (let k = 0; k < cols.length; k++)
    for (let i = 0; i < 9; i++) {
      const u = (i - 4) / 4;
      pc(c, x + u * 26 * s + r() * 4, y - k * 3 - (1 - u * u) * 8 * s * r(), (1 - Math.abs(u) * 0.7) * 8 * s + 1 - k, cols[k]);
    }
}
function tree(c, x, y, h, cols, r) {
  R(c, x - 3, y - h, 6, h, '#4a3038'); R(c, x + 1, y - h, 2, h, '#36222e');
  R(c, x - 10, y - h + 4, 8, 2, '#4a3038'); R(c, x + 3, y - h + 8, 8, 2, '#36222e');
  const cx = x, cy = y - h - 8;
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < 16 - k * 3; i++) {
      const a = r() * 6.28, d = r();
      pc(c, cx + Math.cos(a) * d * 26 - k * 4, cy + Math.sin(a) * d * 15 - k * 4 + 3, 8 - k * 1.8 + r() * 2, cols[k]);
    }
  for (let i = 0; i < 40; i++) R(c, cx - 30 + r() * 56, cy - 18 + r() * 28, 2, 1, cols[r() < 0.5 ? 2 : 0]);
}
function windowP(c, x, y, w, h, lit) {
  R(c, x - 1, y - 1, w + 2, h + 2, '#4a3040');
  R(c, x, y, w, h, lit ? '#ffd98a' : '#5d6f8c'); R(c, x, y, w, 2, lit ? '#fff0c0' : '#8aa0b5');
  R(c, x + (w >> 1), y, 1, h, '#4a3040'); R(c, x, y + (h >> 1), w, 1, '#4a3040');
}
function toko(c, x, y, w, h, wall, wallD, sign, aw, r) {
  R(c, x, y - h, w, h, wall); R(c, x, y - h, 4, h, wallD); R(c, x, y - 7, w, 7, wallD);
  for (let i = 0; i < w * h / 60; i++) R(c, x + 4 + r() * (w - 8), y - h + r() * (h - 8), 2, 1, wallD);
  // atap genteng
  for (let j = 0; j < 13; j++) {
    R(c, x - 6 + j * 0.6, y - h - j, w + 12 - j * 1.2, 1, j % 3 ? '#a2503f' : '#7c3a38');
    for (let i = (j >> 1) % 2 * 3; i < w + 10 - j; i += 6) R(c, x - 5 + j * 0.6 + i, y - h - j, 1, 1, '#c97050');
  }
  // jendela atas
  if (h > 75) for (let i = 12; i < w - 16; i += 26) windowP(c, x + i, y - h + 10, 12, 14, r() < 0.6);
  // etalase
  R(c, x + 8, y - 34, w - 34, 25, '#3a2a3c'); R(c, x + 9, y - 33, w - 36, 23, '#ffcf80');
  R(c, x + 9, y - 33, w - 36, 4, '#ffe6ad');
  for (let i = 12; i < w - 32; i += 7) { const q = 4 + r() * 8; R(c, x + i, y - 10 - q, 5, q, ['#b5555a', '#4f8784', '#e0954a', '#f1e0c0'][r() * 4 | 0]); }
  // pintu
  R(c, x + w - 21, y - 34, 15, 34, '#5a3440'); R(c, x + w - 19, y - 32, 11, 18, '#e7a45c'); R(c, x + w - 9, y - 14, 2, 3, '#f3c677');
  // kanopi belang
  for (let i = 0; i < w - 6; i++) { const k = (i >> 3) % 2; for (let j = 0; j < 9; j++) R(c, x + 3 + i, y - 46 + j, 1, 1, j > 7 ? '#6e3a48' : k ? '#f6e6c8' : aw); if (!k) R(c, x + 3 + i, y - 37, 1, 2, aw); }
  if (sign) {
    const sw = textW(sign) + 14;
    R(c, x + (w - sw) / 2, y - 62, sw, 14, '#33222f'); R(c, x + (w - sw) / 2 + 1, y - 61, sw - 2, 12, '#f6e6c8');
    txt(c, sign, x + w / 2, y - 58, '#8c3f4c', { al: 'c' });
  }
}
function lampu(c, x, y) {
  R(c, x, y - 74, 3, 74, '#39303f'); R(c, x + 2, y - 74, 1, 74, '#231c2a'); R(c, x - 2, y - 4, 7, 4, '#39303f');
  R(c, x, y - 76, 15, 2, '#39303f'); R(c, x + 10, y - 74, 7, 3, '#fff0c0');
}
function tiang(c, x, y) {
  R(c, x, y - 118, 4, 118, '#54404a'); R(c, x + 3, y - 118, 1, 118, '#3a2a36');
  R(c, x - 12, y - 112, 28, 3, '#54404a'); R(c, x - 9, y - 102, 22, 2, '#54404a');
  for (const i of [-11, -5, 7, 13]) R(c, x + i, y - 115, 2, 3, '#d9cdb8');
}
function kabel(c, x0, x1, y, sag, col) {
  c.fillStyle = col;
  for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0) * 2 - 1; c.fillRect(x, Math.round(y + (1 - u * u) * sag), 1, 1); }
}

const GY = 152; // garis pijakan kaki di semua dunia berjalan
let _sore = null;
function latarSore() {
  if (_sore) return _sore;
  const r = rng(7);
  const [sky, s] = mk(W, 170);
  dgrad(s, 0, 0, W, 150, ['#584a80', '#9b5f8c', '#e2837a', '#f8b56f', '#ffe3a0']);
  pc(s, 270, 96, 21, '#ffeab4'); pc(s, 270, 96, 18, '#fff6d8');
  cloud(s, 70, 42, 1.4, ['#a8668c', '#d98488', '#f6ab84'], r);
  cloud(s, 190, 66, 1.1, ['#c87684', '#f0a07c', '#ffcf96'], r);
  cloud(s, 336, 36, 1.3, ['#a8668c', '#d98488', '#f6ab84'], r);
  // gunung jauh dan kota: parallax pelan
  const [far, f] = mk(700, 170);
  for (let x = 0; x < 700; x++) {
    const m = 100 - 30 * Math.exp(-Math.pow((x - 180) / 70, 2)) - 22 * Math.exp(-Math.pow((x - 480) / 90, 2)) + Math.sin(x * 0.09) * 1.5;
    R(f, x, m, 1, 70, '#b7718a'); if (r() < 0.5) R(f, x, m, 1, 2, '#e0958c');
  }
  for (let x = 0; x < 700;) {
    const w = 14 + r() * 22, h = 22 + r() * 34;
    R(f, x, 150 - h, w, h, '#8c5678'); R(f, x, 150 - h, 2, h, '#a7688a');
    for (let j = 5; j < h - 4; j += 6) for (let i = 4; i < w - 3; i += 5) if (r() < 0.4) R(f, x + i, 150 - h + j, 2, 2, '#ffc987');
    x += w + r() * 5;
  }
  for (let i = 0; i < 90; i++) pc(f, r() * 700, 146 + r() * 6, 5 + r() * 6, '#704668');
  // jalan utama
  const L = 1040, [mid, m] = mk(L, H);
  const hijau = ['#33524e', '#5a7a4e', '#b09a4c'];
  // tiang listrik dan kabel
  for (const x of [16, 316, 612, 852]) tiang(m, x, GY);
  for (const p of [[18, 318], [318, 614], [614, 854], [854, 1040]]) { kabel(m, p[0], p[1], 39, 13, '#3f2c3c'); kabel(m, p[0], p[1], 50, 16, '#3f2c3c'); }
  tree(m, 40, GY - 4, 50, hijau, r);
  // gedung kampus
  R(m, 78, 62, 180, 90, '#e9c49a'); R(m, 78, 62, 180, 5, '#fbe4b8'); R(m, 78, 142, 180, 10, '#b98468');
  for (let i = 0; i < 180; i += 30) R(m, 78 + i, 67, 5, 85, '#d3a37e');
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) windowP(m, 88 + i * 30, 76 + j * 28, 15, 16, r() < 0.45);
  R(m, 70, 56, 196, 7, '#93505a'); R(m, 70, 56, 196, 2, '#c06f64');
  R(m, 118, 42, 100, 15, '#33222f'); R(m, 119, 43, 98, 13, '#f6e6c8'); txt(m, 'KAMPUS KITA', 168, 46, '#8c3f4c', { al: 'c' });
  // papan pengumuman
  R(m, 180, 112, 3, 40, '#5b3c40'); R(m, 226, 112, 3, 40, '#5b3c40'); R(m, 176, 104, 57, 28, '#6d4746'); R(m, 178, 106, 53, 24, '#c98f5e');
  for (const p of [[181, 108, '#fff4dc'], [194, 110, '#f3b7a0'], [207, 108, '#fff4dc'], [219, 111, '#bcd8c4']]) { R(m, p[0], p[1], 10, 14, p[2]); for (let i = 3; i < 12; i += 3) R(m, p[0] + 2, p[1] + i, 6, 1, '#8c7470'); }
  tree(m, 296, GY - 3, 54, hijau, r);
  toko(m, 340, GY, 104, 84, '#c96f62', '#a5504f', 'ES TEH', '#4f8784', r);
  toko(m, 462, GY, 92, 66, '#7fa08c', '#5f8074', 'FOTOKOPI', '#d5874a', r);
  tree(m, 590, GY - 2, 48, hijau, r);
  R(m, 622, 120, 86, 32, '#c7977a'); R(m, 622, 118, 86, 3, '#efc99a'); for (let i = 0; i < 86; i += 8) R(m, 622 + i, 124, 1, 26, '#a87a66');
  toko(m, 736, GY, 98, 80, '#dca45e', '#b57d48', 'WARTEG', '#b5555a', r);
  tree(m, 872, GY - 3, 56, hijau, r);
  // gerbang konser
  R(m, 912, 58, 8, 94, '#3c2c4c'); R(m, 1010, 58, 8, 94, '#3c2c4c'); R(m, 904, 52, 122, 26, '#33243f'); R(m, 907, 55, 116, 20, '#5c3a6c');
  txt(m, 'KONSER', 965, 58, '#ffe0a0', { al: 'c', sc: 2, sh: '#33243f' });
  for (let i = 0; i < 13; i++) R(m, 909 + i * 9, 79, 3, 3, ['#ffd98a', '#f08a8a', '#8fd0c4'][i % 3]);
  R(m, 924, 100, 82, 52, '#2a1f38'); for (let i = 0; i < 82; i += 6) R(m, 924 + i, 100, 3, 52, '#352848');
  for (const x of [270, 560, 716]) lampu(m, x, GY);
  // trotoar dan jalan
  R(m, 0, GY - 4, L, 14, '#cf9c82'); R(m, 0, GY - 4, L, 1, '#f3cda2'); R(m, 0, GY + 9, L, 4, '#8d6068');
  for (let x = 0; x < L; x += 20) R(m, x, GY - 3, 1, 12, '#b07f70');
  dgrad(m, 0, GY + 13, L, H - GY - 13, ['#644a62', '#46354e']);
  for (let x = 10; x < L; x += 46) R(m, x, 192, 24, 2, '#d9b08a');
  for (let i = 0; i < 700; i++) R(m, r() * L, GY + 14 + r() * 50, 2, 1, r() < 0.5 ? '#735872' : '#3d2e46');
  for (let i = 0; i < 60; i++) R(m, r() * L, GY - 2 + r() * 10, 3, 1, r() < 0.5 ? '#c98a4a' : '#94a05a');
  return _sore = { sky, far, mid, L };
}
let _kelabu = null;
function latarKelabu() {
  if (_kelabu) return _kelabu;
  const s = latarSore(), t = [0.74, 0.8, 0.92];
  return _kelabu = { sky: pudar(s.sky, 0.82, t), far: pudar(s.far, 0.82, t), mid: pudar(s.mid, 0.68, t), L: s.L };
}
function drawJalan(c, b, cam) {
  c.drawImage(b.sky, 0, 0);
  c.drawImage(b.far, -Math.round(cam * 0.3), 0);
  c.drawImage(b.mid, -Math.round(cam), 0);
}

// ---------- Kamar ----------
const kamarC = {};
function kamar(siapa, malam) { // panel layar terbelah, 110x216
  const key = siapa + malam;
  if (kamarC[key]) return kamarC[key];
  const [cn, c] = mk(110, H), r = rng(siapa === 'aku' ? 3 : 11), a = siapa === 'aku';
  dgrad(c, 0, 0, 110, 168, a ? ['#1b2140', '#27305a', '#2d3a62'] : ['#2e1d40', '#46294f', '#573352']);
  for (let i = 0; i < 110; i += 12) R(c, i, 0, 1, 168, a ? '#222a4e' : '#3c2348');
  // jendela
  R(c, 14, 24, 48, 50, '#141126'); dgrad(c, 17, 27, 42, 44, a ? ['#141a3a', '#3b3f72', '#7c5c88'] : ['#1c1438', '#57407a', '#a8688a']);
  for (let i = 0; i < 16; i++) R(c, 18 + r() * 40, 28 + r() * 24, 1, 1, '#fff4dc');
  if (a) { pc(c, 48, 38, 5, '#fff0c8'); pc(c, 46, 37, 4, '#3b3f72'); }
  for (let x = 17; x < 58; x += 7) { const h = 6 + r() * 12; R(c, x, 71 - h, 7, h, '#1d1836'); R(c, x + 2, 73 - h, 1, 2, '#ffd98a'); }
  R(c, 37, 27, 2, 44, '#141126'); R(c, 10, 22, 56, 3, '#5a4460');
  R(c, 10, 24, 6, 54, a ? '#4a5f8a' : '#a85c70'); R(c, 60, 24, 6, 54, a ? '#4a5f8a' : '#a85c70');
  // poster dan rak
  R(c, 76, 30, 24, 32, a ? '#c9705a' : '#e0a45a'); R(c, 78, 32, 20, 28, a ? '#e8b070' : '#f5dca8'); pc(c, 88, 45, 6, a ? '#3f8380' : '#a85c70');
  R(c, 72, 82, 36, 3, '#6a4a50'); for (let i = 0; i < 7; i++) { const h = 8 + r() * 5; R(c, 74 + i * 4, 82 - h, 3, h, ['#b5555a', '#4f8784', '#e0954a', '#e9dfcb'][r() * 4 | 0]); }
  // lampu tumblr
  kabel(c, 0, 109, 8, 9, '#6a5a70');
  for (let i = 6; i < 108; i += 11) { const u = i / 109 * 2 - 1; pc(c, i, 10 + (1 - u * u) * 9, 1, '#ffd98a'); }
  // kasur
  R(c, 0, 134, 92, 24, a ? '#3b5a80' : '#96506a'); R(c, 0, 134, 92, 4, a ? '#5c80a5' : '#c47488'); R(c, 0, 128, 24, 9, '#e9dfcb'); R(c, 0, 135, 24, 2, '#b8a8a8');
  R(c, 0, 158, 94, 10, '#4a303c'); R(c, 90, 126, 5, 46, '#5e3d46');
  dgrad(c, 0, 168, 110, 48, ['#5a3c4a', '#33233a']);
  for (let y = 172; y < H; y += 9) R(c, 0, y, 110, 1, '#2e1f34');
  c.fillStyle = 'rgba(10,8,34,' + (malam ? 0.42 : 0.1) + ')'; c.fillRect(0, 0, 110, H);
  return kamarC[key] = cn;
}
let _siang = null;
function kamarSiang() {
  if (_siang) return _siang;
  const [cn, c] = mk(W, H), r = rng(21);
  dgrad(c, 0, 0, W, GY - 6, ['#d9b48c', '#eccb9c', '#f5dcb0']);
  for (let i = 0; i < W; i += 16) R(c, i, 0, 1, GY - 6, '#dbb68e');
  R(c, 0, GY - 12, W, 6, '#a8725c'); R(c, 0, GY - 12, W, 1, '#cf9a76');
  // jendela besar dan cahaya
  R(c, 150, 26, 84, 66, '#8c5a50'); dgrad(c, 154, 30, 76, 58, ['#8fc4d4', '#c4e0d4', '#fbeec8']);
  cloud(c, 178, 52, 0.7, ['#d6e8e0', '#f4f6ea'], r); for (let i = 0; i < 22; i++) pc(c, 154 + r() * 76, 84 + r() * 5, 4, '#6f9460');
  R(c, 191, 30, 3, 58, '#8c5a50'); R(c, 154, 58, 76, 2, '#8c5a50'); R(c, 146, 92, 92, 4, '#a8725c');
  R(c, 138, 20, 108, 4, '#6d4746'); for (const x of [140, 232]) for (let i = 0; i < 14; i++) R(c, x + i, 24, 1, 76, i % 4 < 2 ? '#4f8784' : '#3f716f');
  // kasur
  R(c, 14, 112, 104, 30, '#5b83a0'); R(c, 14, 112, 104, 5, '#82a9bd'); R(c, 18, 104, 28, 11, '#fbf1e0'); R(c, 18, 112, 28, 3, '#d5c5b8');
  for (let i = 52; i < 112; i += 12) for (let j = 120; j < 138; j += 9) R(c, i + (j % 2) * 5, j, 3, 3, '#82a9bd');
  R(c, 10, 142, 112, 8, '#7d4f4a'); R(c, 8, 92, 6, 60, '#93605a'); R(c, 118, 122, 5, 30, '#93605a');
  // poster konser
  R(c, 40, 34, 38, 48, '#5c3a6c'); R(c, 43, 37, 32, 42, '#e0837a'); pc(c, 59, 56, 9, '#ffe3a0'); R(c, 43, 68, 32, 11, '#33243f'); txt(c, 'LIVE', 59, 70, '#ffe0a0', { al: 'c' });
  R(c, 88, 42, 22, 28, '#fbf1e0'); R(c, 90, 44, 18, 18, '#4f8784');
  // meja belajar
  R(c, 262, 112, 104, 6, '#93605a'); R(c, 262, 112, 104, 2, '#bd8468'); R(c, 266, 118, 5, 34, '#7d4f4a'); R(c, 356, 118, 5, 34, '#7d4f4a'); R(c, 320, 118, 36, 24, '#85564e'); R(c, 336, 128, 6, 2, '#f3c677');
  R(c, 348, 86, 3, 26, '#4a3a4a'); R(c, 336, 80, 16, 8, '#d5874a'); R(c, 342, 110, 14, 2, '#4a3a4a');
  R(c, 268, 104, 24, 8, '#4a3a4a'); R(c, 270, 97, 20, 13, '#33283a'); R(c, 272, 99, 16, 9, '#55485c');
  // rak buku
  R(c, 270, 52, 88, 4, '#93605a'); for (let i = 0; i < 17; i++) { const h = 12 + r() * 9; R(c, 273 + i * 5, 52 - h, 4, h, ['#b5555a', '#4f8784', '#e0954a', '#fbf1e0', '#6a4560'][r() * 5 | 0]); }
  // lantai
  dgrad(c, 0, GY - 6, W, H - GY + 6, ['#bd8468', '#93605a', '#6d4550']);
  for (let y = GY; y < H; y += 12) { R(c, 0, y, W, 1, '#8c5a50'); for (let x = (y % 24) * 2; x < W; x += 56) R(c, x, y, 1, 12, '#8c5a50'); }
  c.fillStyle = 'rgba(255,240,190,.2)';
  for (let j = 0; j < 40; j++) c.fillRect(150 - j, GY + j, 84, 1);
  return _siang = cn;
}
function tabletKecil(c, x, y, nyala) {
  R(c, x, y, 18, 12, '#2a2036'); R(c, x + 1, y + 1, 16, 10, nyala ? '#bfe6ff' : '#4a4058');
  if (nyala) R(c, x + 3, y + 3, 9, 1, '#5d8ab0');
}

// ---------- Panggung konser ----------
let _panggung = null;
function panggung() {
  if (_panggung) return _panggung;
  const [cn, c] = mk(W, H), r = rng(5);
  dgrad(c, 0, 0, W, 150, ['#150e2c', '#2c1a4c', '#5a2c66', '#a04a72']);
  for (let i = 0; i < 60; i++) R(c, r() * W, r() * 50, 1, 1, '#d9cbe6');
  R(c, 130, 34, 238, 5, '#241834'); for (let i = 130; i < 368; i += 8) { R(c, i, 39, 1, 6, '#3c2c4c'); } R(c, 130, 45, 238, 2, '#241834');
  R(c, 130, 34, 6, 92, '#1c1230'); R(c, 362, 34, 6, 92, '#1c1230');
  R(c, 140, 48, 218, 60, '#3c2054'); for (let i = 0; i < 218; i += 10) R(c, 140 + i, 48, 1, 60, '#4a2a62');
  dgrad(c, 0, 150, W, H - 150, ['#1a1030', '#100a20']);
  R(c, 124, 108, 250, 20, '#1c1230'); R(c, 124, 108, 250, 2, '#e0837a');
  for (const x of [146, 334]) { R(c, x, 74, 18, 34, '#120b22'); pc(c, x + 9, 84, 6, '#2c1a4c'); pc(c, x + 9, 99, 6, '#2c1a4c'); pc(c, x + 9, 84, 2, '#6b5a7c'); pc(c, x + 9, 99, 2, '#6b5a7c'); }
  return _panggung = cn;
}
function pemusik(c, x, y, bob, tipe) {
  const k = '#120b22';
  y += bob;
  pc(c, x, y - 30, 5, k); R(c, x - 5, y - 25, 10, 14, k); R(c, x - 5, y - 11, 4, 11, k); R(c, x + 2, y - 11, 4, 11, k);
  if (tipe === 'gitar') { R(c, x - 9, y - 18, 10, 7, '#e0954a'); R(c, x + 1, y - 17, 14, 2, '#c97050'); }
  if (tipe === 'mik') { R(c, x + 8, y - 28, 1, 28, k); R(c, x + 6, y - 30, 4, 4, '#d9cbe6'); R(c, x + 4, y - 23, 5, 2, k); }
  if (tipe === 'drum') { R(c, x - 14, y - 12, 28, 12, '#b5555a'); R(c, x - 14, y - 12, 28, 2, '#f6e6c8'); R(c, x - 18, y - 22, 10, 1, '#f3c677'); R(c, x + 9, y - 22, 10, 1, '#f3c677'); }
}

// ---------- Dunia batin ----------
let _batin = null;
function latarBatin() {
  if (_batin) return _batin;
  const r = rng(33), [sky, s] = mk(W, H);
  dgrad(s, 0, 0, W, H, ['#0b0820', '#1a1038', '#34184e', '#5c2658', '#7c3558']);
  for (let i = 0; i < 90; i++) R(s, r() * W, r() * 130, 1, 1, r() < 0.3 ? '#fff' : '#7a68a0');
  // rumah terbalik dan gelembung chat, melayang
  const [far, f] = mk(900, H);
  for (let i = 0; i < 9; i++) {
    const x = 20 + i * 100 + r() * 30, w = 34 + r() * 20, h = 26 + r() * 26;
    R(f, x, 0, w, h, '#22133f'); for (let j = 0; j < 10; j++) R(f, x - 4 + j * 1.6, h + j, w + 8 - j * 3.2, 1, '#2c194c');
    for (let j = 6; j < h - 6; j += 9) for (let k = 6; k < w - 6; k += 10) R(f, x + k, j, 4, 5, r() < 0.35 ? '#c2577a' : '#1a0e33');
  }
  for (let i = 0; i < 18; i++) {
    const x = r() * 860, y = 62 + r() * 60, w = 24 + r() * 26;
    panel(f, Math.round(x), Math.round(y), Math.round(w), 13, '#3a2058', '#4c2c6c'); R(f, x + 5, y + 13, 4, 2, '#4c2c6c');
    for (let k = 5; k < w - 7; k += 6) R(f, x + k, y + 5, 4, 2, '#5c3a7c');
  }
  return _batin = { sky, far };
}
function lantaiBatin(c, x0, x1, y, r) {
  const w = x1 - x0;
  for (let j = 0; j < H - y; j++) {
    const inset = j > 14 ? (j - 14) * 0.45 : 0;
    if (w - inset * 2 < 4) break;
    R(c, x0 + inset, y + j, w - inset * 2, 1, j < 2 ? '#b27ac0' : j < 5 ? '#6c4488' : (j >> 2) % 2 ? '#3a2458' : '#33204e');
  }
  for (let i = 0; i < w / 5; i++) R(c, x0 + 3 + r() * (w - 6), y + 6 + r() * 14, 4, 1, '#4c3070');
  for (let i = 0; i < w / 14; i++) { const h = 2 + r() * 5; R(c, x0 + 3 + r() * (w - 6), y - h, 1, h, '#8c5aa8'); }
}
// Potret dua orang di polaroid. abu: versi yang sudah kehilangan warna
const pol = {};
function polaroid(tipe, abu) {
  const key = tipe + abu;
  if (pol[key]) return pol[key];
  let [cn, c] = mk(60, 68);
  c.scale(2, 2);
  R(c, 0, 0, 30, 34, '#fbf1e0'); R(c, 0, 33, 30, 1, '#c9b8a8'); dgrad(c, 3, 3, 24, 22, ['#e2837a', '#f8b56f', '#ffe3a0']);
  c.save(); c.beginPath(); c.rect(3, 3, 24, 22); c.clip();
  if (tipe === 'foto') { c.drawImage(portrait(FACES.dia, 'senyum'), -5, 4, 32, 36); c.drawImage(portrait(FACES.aku, 'senyum'), 7, 1, 32, 36); bintang(c, 15, 14, 12, '#f5a623', 2.5); }
  if (tipe === 'stiker') { pc(c, 15, 14, 9, '#fff'); pc(c, 15, 14, 8, '#f5c542'); R(c, 11, 11, 2, 3, '#2a1c2a'); R(c, 18, 11, 2, 3, '#2a1c2a'); R(c, 13, 17, 5, 1, '#2a1c2a'); R(c, 9, 15, 2, 1, '#e8806a'); R(c, 20, 15, 2, 1, '#e8806a'); }
  if (tipe === 'tako') { R(c, 5, 18, 20, 5, '#f1e0c0'); R(c, 5, 18, 20, 1, '#fff8e6'); for (const x of [8, 15, 22]) { pc(c, x, 14, 3, '#b8692f'); R(c, x - 2, 11, 4, 1, '#6e3a22'); R(c, x - 1, 12, 3, 1, '#fff4dc'); } R(c, 15, 4, 1, 8, '#e9c49a'); }
  c.restore();
  if (abu) cn = pudar(cn, 0.9, [0.6, 0.55, 0.75]);
  return pol[key] = cn;
}
// Bingkai bintang seperti di booth foto
function bintang(c, x, y, r, col, tebal) {
  c.strokeStyle = col; c.lineWidth = tebal; c.beginPath();
  for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.55 : r; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); }
  c.closePath(); c.stroke();
}

// ---------- GELEX: tenda-tenda UKM ----------
function tenda(c, x, y, w, sign, col, r) {
  R(c, x + 3, y - 60, w - 6, 56, '#d8cfd6'); R(c, x + 3, y - 60, w - 6, 10, '#b9adbd');
  for (let i = 8; i < w - 8; i += 12) R(c, x + i, y - 50, 1, 46, '#c4b9c8');
  for (let i = 0; i < 7; i++) R(c, x + 10 + i * (w - 22) / 7, y - 46 + (i % 2) * 5, 7, 9, ['#fff4dc', col, '#f3c677'][i % 3]);
  R(c, x, y - 62, 3, 62, '#8a8494'); R(c, x + w - 3, y - 62, 3, 62, '#8a8494');
  R(c, x + 8, y - 18, w - 16, 4, '#fbf4ea'); R(c, x + 8, y - 14, w - 16, 14, col); R(c, x + 8, y - 14, w - 16, 2, 'rgba(0,0,0,.18)');
  for (let i = 0; i < 5; i++) R(c, x + 13 + i * (w - 28) / 5, y - 22 - r() * 2, 6, 5, ['#f3c677', '#4f8784', '#fbf1e0', '#b5555a'][r() * 4 | 0]);
  for (let j = 0; j < 36; j++) { const k = Math.pow(1 - j / 36, 1.7), hw = 2 + (w / 2 + 2) * k; R(c, x + w / 2 - hw, y - 66 - j, hw * 2, 1, '#fbf4ea'); R(c, x + w / 2 + hw * 0.35, y - 66 - j, hw * 0.65, 1, '#ddd2d8'); }
  R(c, x - 2, y - 66, w + 4, 8, '#fbf4ea'); for (let i = 0; i < w + 2; i += 8) pc(c, x + 2 + i, y - 58, 3, '#fbf4ea');
  R(c, x + w / 2, y - 108, 1, 7, '#8a8494'); R(c, x + w / 2 + 1, y - 108, 7, 4, col);
  const sw = textW(sign) + 10; R(c, x + (w - sw) / 2, y - 67, sw, 12, '#33222f'); txt(c, sign, x + w / 2, y - 65, '#ffe9c2', { al: 'c' });
}
const TENDA = [[232, 'UKM MUSIK', '#5c7fb0'], [342, 'TENIS MEJA', '#4f8784'], [452, 'UKM TARI', '#b5555a'], [562, 'ROULETTE', '#d5874a'], [672, 'TAKOYAKI', '#a5504f']];
let _gelex = null, _feb = null;
function gedungFeb(m, r) {
  R(m, 20, 58, 170, 94, '#e4ddd6'); R(m, 20, 58, 170, 4, '#fbf6ee'); R(m, 20, 142, 170, 10, '#a99c9c');
  for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) windowP(m, 30 + i * 32, 72 + j * 30, 20, 16, r() < 0.4);
  for (let j = 0; j < 4; j++) R(m, 24, 66 + j * 22, 162, 1, '#cfc4be');
  R(m, 12, 50, 186, 9, '#6d4746'); R(m, 12, 50, 186, 2, '#a5705c');
  R(m, 78, 34, 54, 17, '#33222f'); R(m, 79, 35, 52, 15, '#f6e6c8'); txt(m, 'FEB', 105, 36, '#a5504f', { al: 'c', sc: 2 });
  R(m, 92, 104, 28, 48, '#4a3040'); R(m, 94, 106, 24, 46, '#f0b56a'); R(m, 105, 106, 2, 46, '#4a3040');
}
function tanah(m, L, r) {
  R(m, 0, GY - 4, L, H - GY + 4, '#b58a70'); R(m, 0, GY - 4, L, 1, '#e8c79c');
  for (let i = 0; i < L; i++) { R(m, r() * L, GY - 2 + r() * 62, 2 + r() * 3, 1, ['#a47a64', '#c79c7c', '#8f6858', '#d9a45c'][r() * 4 | 0]); }
  dgrad(m, 0, GY + 26, L, H - GY - 26, ['#a47a64', '#6d4d50']);
}
function latarGelex() {
  if (_gelex) return _gelex;
  const s = latarSore(), r = rng(19), L = 900, [mid, m] = mk(L, H), hijau = ['#33524e', '#5a7a4e', '#b09a4c'];
  gedungFeb(m, r);
  for (const x of [212, 330, 446, 552, 664, 786]) tree(m, x, GY - 4, 58, hijau, r);
  tanah(m, L, r);
  for (const t of TENDA) tenda(m, t[0], GY, 92, t[1], t[2], r);
  R(m, 846, 74, 4, 78, '#4a4252'); R(m, 822, 70, 52, 16, '#33222f'); R(m, 823, 71, 50, 14, '#5c7fb0'); txt(m, 'PARKIR', 848, 74, '#fff', { al: 'c' });
  for (let k = 0; k < 6; k++) { kabel(m, 200 + k * 108, 308 + k * 108, 40, 9, '#54404a'); for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9 * 2 - 1; pc(m, 206 + k * 108 + i * 12, 41 + (1 - u * u) * 9, 1, ['#ffd98a', '#f08a8a', '#8fd0c4'][i % 3]); } }
  // orang lalu-lalang di belakang
  for (let i = 0; i < 26; i++) { const x = 220 + r() * 560, c = ['#6d5468', '#84627a', '#5a4a66'][r() * 3 | 0]; pc(m, x, GY - 38 + r() * 3, 4, c); R(m, x - 5, GY - 34, 10, 16, c); R(m, x - 4, GY - 18, 3, 15, c); R(m, x + 1, GY - 18, 3, 15, c); }
  return _gelex = { sky: s.sky, far: s.far, mid, L };
}
// Halaman FEB di hari biasa, tanpa tenda
function latarFeb() {
  if (_feb) return _feb;
  const s = latarSore(), r = rng(23), [mid, m] = mk(W, H), hijau = ['#33524e', '#5a7a4e', '#b09a4c'];
  gedungFeb(m, r);
  for (let i = 0; i < 190; i++) if (i % 2) pc(m, 196 + i, GY - 6, 5 + r() * 3, hijau[r() < 0.7 ? 0 : 1]);
  tree(m, 226, GY - 4, 56, hijau, r); tree(m, 344, GY - 4, 62, hijau, r); lampu(m, 292, GY);
  tanah(m, W, r);
  return _feb = { sky: s.sky, far: s.far, mid, L: W };
}
// Mobil tampak samping. buka: 0..1 pintu depan terbuka
function mobil(c, x, y, buka) {
  const b = '#c9d2dc', d = '#98a5b5', k = '#1d1a26';
  R(c, x - 58, y - 24, 116, 18, b); R(c, x - 58, y - 12, 116, 6, d); R(c, x - 60, y - 20, 3, 10, d); R(c, x + 57, y - 18, 4, 8, d);
  for (let j = 0; j < 20; j++) R(c, x - 40 + j * 0.7, y - 25 - j, 74 - j * 1.2, 1, j > 17 ? b : '#6f8ba5');
  R(c, x - 27, y - 46, 53, 2, b); R(c, x - 6, y - 45, 4, 21, b); R(c, x - 42, y - 25, 78, 1, b);
  R(c, x + 55, y - 20, 4, 4, '#fff0c0'); R(c, x - 59, y - 20, 3, 5, '#d2566a');
  for (const wx of [-35, 34]) { pc(c, x + wx, y - 6, 10, k); pc(c, x + wx, y - 6, 5, '#8a8f9c'); pc(c, x + wx, y - 6, 2, k); }
  if (buka > 0) {
    R(c, x - 24, y - 44, 44, 36, '#2a2433'); R(c, x - 24, y - 15, 44, 7, '#4a4052'); R(c, x - 24, y - 44, 44, 2, '#ffe0a0'); glow(c, x - 2, y - 30, 34, '#ffd9a0', 0.5 * buka);
    const w = Math.round(12 * buka); R(c, x + 20, y - 44, w, 38, d); R(c, x + 21, y - 42, w - 2, 16, '#a9c4d8'); R(c, x + 20, y - 26, w, 2, b); R(c, x + 20, y - 10, w, 1, '#6a7888');
  } else R(c, x + 2, y - 21, 6, 2, d);
}
// Bunga satuan dan buket
const BUNGA = { Putih: ['#fffaf0', '#f3c677'], Kuning: ['#f7cf4d', '#b8692f'], Merah: ['#cf3b4c', '#8c2436'], Pink: ['#f39ab4', '#c9607e'] };
function bunga(c, x, y, warna, s) {
  const k = BUNGA[warna]; s = s || 1;
  for (const d of [[0, -3], [3, 0], [0, 3], [-3, 0], [2, 2], [-2, -2], [2, -2], [-2, 2]]) pc(c, x + d[0] * s, y + d[1] * s, 2 * s, k[0]);
  pc(c, x, y, 1.4 * s, k[1]);
}
function figura(c, x, y) {
  R(c, x, y, 132, 86, '#7a4e34'); R(c, x + 2, y + 2, 128, 82, '#a8724a'); R(c, x + 7, y + 7, 118, 72, '#26222e');
  txt(c, 'May I be', x + 66, y + 17, '#fff', { al: 'c' }); txt(c, 'your', x + 66, y + 31, '#fff', { al: 'c' }); txt(c, 'boyfriend?', x + 66, y + 46, '#fff', { al: 'c', sc: 2 });
}

// ---------- Mal: bioskop, toko cookies, kaca besar ----------
let _mal = null;
function latarMal() {
  if (_mal) return _mal;
  const L = 660, [cn, c] = mk(L, H), r = rng(41);
  dgrad(c, 0, 0, L, GY - 4, ['#4b4364', '#6f5f80', '#9a8094']); for (let i = 0; i < L; i += 44) R(c, i, 0, 2, GY - 4, '#5d5272');
  for (let i = 20; i < L; i += 66) { R(c, i, 8, 30, 3, '#fff4dc'); glow(c, i + 15, 14, 34, '#ffe0a0', 0.35); }
  R(c, 24, 40, 150, 108, '#241c34'); R(c, 24, 36, 150, 16, '#8c2f44'); txt(c, 'BIOSKOP', 99, 40, '#ffe0a0', { al: 'c' });
  for (const [x, a, b] of [[34, '#27506e', '#6fb0c4'], [80, '#7a3a44', '#e0954a'], [126, '#3a4a3a', '#9ab07a']]) { R(c, x, 60, 36, 52, '#e9dfcb'); dgrad(c, x + 2, 62, 32, 48, [a, b]); }
  pc(c, 52, 80, 6, '#dff0f0'); for (let i = 0; i < 4; i++) R(c, 38 + i * 3, 94 + i * 3, 26 - i * 4, 1, '#dff0f0');
  R(c, 230, 48, 140, 100, '#7a4a34'); R(c, 226, 44, 148, 16, '#f1e0c0'); txt(c, 'COOKIES', 300, 48, '#7a3a2c', { al: 'c' });
  R(c, 240, 66, 120, 30, '#4a2c24'); for (let i = 0; i < 9; i++) { pc(c, 248 + i * 13, 80, 5, '#c98a4a'); for (let k = 0; k < 3; k++) R(c, 245 + i * 13 + k * 2, 78 + (k * 3) % 5, 1, 1, '#4a2c24'); }
  R(c, 236, 112, 128, 36, '#e9c49a'); R(c, 236, 112, 128, 3, '#fff4dc');
R(c, 412, 48, 150, 100, '#3d4a5c'); R(c, 408, 44, 158, 16, '#dfe6ee'); txt(c, 'TOKO BUKU', 487, 48, '#33475c', { al: 'c' }); R(c, 420, 66, 134, 78, '#ffe9c2');
  for (let k = 0; k < 3; k++) { R(c, 420, 88 + k * 22, 134, 2, '#7a4e34'); for (let i = 0; i < 26; i++) { const h = 10 + r() * 7; R(c, 422 + i * 5, 88 + k * 22 - h, 4, h, ['#b5555a', '#4f8784', '#e0954a', '#6a4560', '#8fa6c8'][r() * 5 | 0]); } }
  dgrad(c, 0, GY - 4, L, H - GY + 4, ['#cbbcc4', '#8f7c90', '#5d4e68']); R(c, 0, GY - 4, L, 1, '#efe4e4');
  for (let i = -100; i < L; i += 48) for (let j = 0; j < H - GY; j++) R(c, i + j * 0.8, GY + j, 1, 1, '#a593a4');
  return _mal = cn;
}

// ---------- Bilik foto ----------
let _bilik = null;
function bilik() {
  if (_bilik) return _bilik;
  const [cn, c] = mk(W, H);
  for (let x = 0; x < W; x++) { const k = Math.sin(x * 0.21) + Math.sin(x * 0.093) * 0.6; R(c, x, 0, 1, H, k > 0.7 ? '#5a6cab' : k > 0 ? '#44548f' : k > -0.8 ? '#35427a' : '#273163'); }
  return _bilik = cn;
}

// ---------- Tempat-tempat selama setahun setengah ----------
const tempatC = {};
function tempat(nama) {
  if (tempatC[nama]) return tempatC[nama];
  const [cn, c] = mk(W, H), r = rng(nama.length * 7);
  if (nama === 'gunung') {
    dgrad(c, 0, 0, W, 170, ['#2d3a6e', '#7a6a9c', '#e8967c', '#ffd79a']); pc(c, 318, 104, 15, '#fff0c0');
    for (let i = 0; i < 40; i++) R(c, r() * W, r() * 50, 1, 1, '#fff');
    for (const [h, y, s, k] of [[70, 128, 120, '#8a6f98'], [56, 140, 80, '#5d5480']]) for (let x = 0; x < W; x++) { const m = y - h * Math.exp(-Math.pow((x - (k === '#8a6f98' ? 300 : 90)) / s, 2)) + Math.sin(x * 0.13) * 2 + r(); R(c, x, m, 1, H - m, k); }
    cloud(c, 60, 146, 1.6, ['#d9a8a8', '#f0c4b0', '#ffe4c8'], r); cloud(c, 330, 142, 1.8, ['#d9a8a8', '#f0c4b0', '#ffe4c8'], r); cloud(c, 200, 150, 1.8, ['#d9a8a8', '#f0c4b0', '#ffe4c8'], r);
    for (let x = 0; x < W; x++) { const m = GY - 1 + Math.sin(x * 0.05) * 2; R(c, x, m, 1, H - m, '#3a4a3e'); if (r() < 0.5) R(c, x, m - r() * 4, 1, 5, '#5a7a4e'); }
    R(c, 88, GY - 34, 2, 34, '#d9cdb8'); R(c, 90, GY - 34, 14, 9, '#cf3b4c'); R(c, 90, GY - 29, 14, 5, '#fff');
  } else if (nama === 'jepang') {
    dgrad(c, 0, 0, W, 170, ['#7fb0c4', '#b8d4cc', '#f0e4c4']);
    for (let i = 0; i < 90; i++) pc(c, r() * W, 30 + r() * 100, 8 + r() * 10, ['#2f4f44', '#3f6a50', '#5a8458'][r() * 3 | 0]);
    dgrad(c, 0, GY - 6, W, H - GY + 6, ['#a49a94', '#6f666c']); for (let y = GY; y < H; y += 9) R(c, 0, y, W, 1, '#857b80');
    // gerbang merah berderet, seperti di Fushimi Inari
    for (let i = 5; i >= 0; i--) for (const cx of [58, 326]) { const s = 1 - i * 0.13, h = 118 * s, w = 88 * s, y = GY + 4 - i * 4, k = i % 2 ? '#d2502e' : '#e8643a'; R(c, cx - w / 2, y - h, 6 * s, h, k); R(c, cx + w / 2 - 6 * s, y - h, 6 * s, h, k); R(c, cx - w / 2 - 7 * s, y - h - 5 * s, w + 14 * s, 7 * s, k); R(c, cx - w / 2 - 7 * s, y - h - 7 * s, w + 14 * s, 3 * s, '#2a2028'); R(c, cx - w / 2, y - h + 13 * s, w, 4 * s, k); R(c, cx - w / 2, y - 7 * s, 6 * s, 7 * s, '#2a2028'); R(c, cx + w / 2 - 6 * s, y - 7 * s, 6 * s, 7 * s, '#2a2028'); }
  } else { const b = latarSore(); c.drawImage(b.sky, 0, 0); c.drawImage(b.far, -40, 0); c.drawImage(b.mid, -58, 0); }
  return tempatC[nama] = cn;
}
