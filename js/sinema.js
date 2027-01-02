// Cutscene sinematik: alat gambar, wajah besar, tangan, cahaya, dan adegan-adegannya.
'use strict';

// ---------- Alat gambar ----------
const halus = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const antara = (a, b, t) => a + (b - a) * t;
// Naik dari 0 ke 1 selama n frame, mulai di frame a
const naik = (t, a, n) => halus((t - a) / n);

// Bentuk vektor yang tepinya dipertegas jadi pixel
function tegaskan(cn, x) {
  const im = x.getImageData(0, 0, cn.width, cn.height), d = im.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 120 ? 255 : 0;
  x.putImageData(im, 0, 0);
}
function kuas(c, w, h) {
  const tc = document.createElement('canvas'); tc.width = w; tc.height = h;
  const t = tc.getContext('2d', { willReadFrequently: true });
  const pakai = (fn, klip, alfa) => {
    t.clearRect(0, 0, w, h); t.save();
    if (klip) t.clip(new Path2D(klip));
    fn(t); t.restore(); tegaskan(tc, t);
    c.globalAlpha = alfa || 1; c.drawImage(tc, 0, 0); c.globalAlpha = 1;
  };
  return {
    isi: (p, col, klip, alfa) => pakai(q => { q.fillStyle = col; q.fill(new Path2D(p)); }, klip, alfa),
    garis: (p, col, l, klip, alfa) => pakai(q => { q.strokeStyle = col; q.lineWidth = l; q.lineCap = q.lineJoin = 'round'; q.stroke(new Path2D(p)); }, klip, alfa),
    bulat: (list, col, klip, alfa) => pakai(q => { q.fillStyle = col; for (const b of list) { q.beginPath(); q.ellipse(b[0], b[1], b[2], b[3] || b[2], b[4] || 0, 0, 7); q.fill(); } }, klip, alfa)
  };
}
// Kabur: perkecil dengan halus, nanti digambar membesar lagi
function kabur(cn, k) {
  let a = cn;
  for (let s = 2; s <= k; s *= 2) {
    const [b, x] = mk(Math.max(1, Math.ceil(cn.width / s)), Math.max(1, Math.ceil(cn.height / s)));
    x.imageSmoothingEnabled = true; x.drawImage(a, 0, 0, b.width, b.height); a = b;
  }
  a.asli = [cn.width, cn.height];
  return a;
}
function taruh(c, cn, x, y, s) {
  const [w, h] = cn.asli || [cn.width, cn.height];
  c.imageSmoothingEnabled = !!cn.asli;
  c.drawImage(cn, x, y, w * (s || 1), h * (s || 1));
  c.imageSmoothingEnabled = false;
}
// Versi satu warna, dan cahaya tepi (sisi yang kena lampu), disimpan per gambar
const _warna = new WeakMap(), _tepi = new WeakMap();
function simpan(map, cn, key, buat) { let m = map.get(cn); if (!m) map.set(cn, m = {}); return m[key] || (m[key] = buat()); }
const satuWarna = (cn, col) => simpan(_warna, cn, col, () => {
  const [o, x] = mk(cn.width, cn.height); x.drawImage(cn, 0, 0);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, o.width, o.height); return o;
});
const cahayaTepi = (cn, dx, dy, col) => simpan(_tepi, cn, [dx, dy, col].join(), () => {
  const [o, x] = mk(cn.width, cn.height); x.drawImage(satuWarna(cn, col), 0, 0);
  x.globalCompositeOperation = 'destination-out'; x.drawImage(cn, dx, dy); return o;
});
// Gambar dengan gelapnya malam dan cahaya dari kiri/kanan (0..1)
function terang(c, cn, x, y, s, L) {
  const w = cn.width * s, h = cn.height * s, a = c.globalAlpha;
  c.drawImage(cn, x, y, w, h);
  c.globalAlpha = a * (L.gelap == null ? 0.5 : L.gelap); c.drawImage(satuWarna(cn, L.malam || '#1a1a4a'), x, y, w, h);
  const t = L.tebal || 1;
  if (L.kanan > 0) { c.globalAlpha = a * L.kanan; c.drawImage(cahayaTepi(cn, -t, t, L.warna || '#ffcf8a'), x, y, w, h); }
  if (L.kiri > 0) { c.globalAlpha = a * L.kiri; c.drawImage(cahayaTepi(cn, t, t, L.warnaKiri || L.warna || '#ffcf8a'), x, y, w, h); }
  c.globalAlpha = a;
}
function kerucut(c, x, y, h, lebar, col, a) {
  const gr = c.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(255,190,110,0)');
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = gr;
  for (let i = 0; i < 3; i++) { const l = lebar * (1 - i * 0.24); c.globalAlpha = a / 3; c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x + 3, y); c.lineTo(x + l, y + h); c.lineTo(x - l, y + h); c.fill(); }
  c.restore();
}
function kolam(c, x, y, rx, ry, col, a) { c.save(); c.translate(x, y); c.scale(1, ry / rx); glow(c, 0, 0, rx, col, a); c.restore(); }
let _vinyet = null;
function vinyet(c, a) {
  if (!_vinyet) { const [cn, x] = mk(W, H), gr = x.createRadialGradient(W / 2, H / 2, 70, W / 2, H / 2, 225); gr.addColorStop(0, 'rgba(6,4,18,0)'); gr.addColorStop(1, 'rgba(6,4,18,1)'); x.fillStyle = gr; x.fillRect(0, 0, W, H); _vinyet = cn; _vinyet.asli = [W, H]; }
  c.globalAlpha = a; taruh(c, _vinyet, 0, 0); c.globalAlpha = 1;
}
function bokeh(c, list, t, a) {
  c.save(); c.globalCompositeOperation = 'lighter';
  for (const b of list) {
    const k = a * b.a * (0.75 + 0.25 * Math.sin(t / b.p + b.f));
    c.globalAlpha = k * 0.5; c.fillStyle = b.col; c.beginPath(); c.arc(b.x + Math.sin(t / 190 + b.f) * 4, b.y, b.r, 0, 7); c.fill();
    c.globalAlpha = k * 0.6; c.strokeStyle = b.col; c.lineWidth = 0.8; c.stroke();
  }
  c.restore();
}
function buatBokeh(n, seed, y0, y1, cols) { const r = rng(seed), o = []; for (let i = 0; i < n; i++) o.push({ x: r() * W, y: y0 + r() * (y1 - y0), r: 4 + r() * 13, a: 0.25 + r() * 0.5, p: 20 + r() * 50, f: r() * 6, col: cols[r() * cols.length | 0] }); return o; }

// ---------- Wajah besar 170x200, tampak depan ----------
// o: mood 'netral'|'senyum'|'tawa'|'kaget'|'pejam'|'tunduk', buka 0..2 (mulut bicara), lirik -1..1
const _muka = {};
function muka(f, o) {
  const tutup = o.mood === 'pejam' || o.mood === 'tawa', key = [f.id, o.mood, o.buka || 0, tutup ? 0 : o.lirik || 0, o.air || 0].join();
  if (_muka[key]) return _muka[key];
  const [cn, c] = mk(170, 200), k = kuas(c, 170, 200), cewek = f.gaya === 'panjang', G = '#2a1c2a';
  const wajah = cewek
    ? 'M54 72 C52 100 60 117 75 128 Q85 134 95 128 C110 117 118 100 116 72 C116 44 54 44 54 72Z'
    : 'M52 70 C51 102 57 119 73 131 Q85 138 97 131 C113 119 119 102 118 70 C118 42 52 42 52 70Z';
  // rambut belakang
  if (cewek) {
    k.isi('M85 26 C54 24 40 46 40 80 C40 120 34 150 32 200 L138 200 C136 150 130 120 130 80 C130 46 116 24 85 26Z', f.rambut);
  } else k.bulat([[50, 60, 14], [54, 44, 14], [68, 32, 15], [85, 27, 15], [102, 32, 15], [116, 44, 14], [120, 60, 14], [47, 76, 9], [123, 76, 9], [85, 44, 24]], f.rambut);
  // badan dan leher
  k.isi(cewek ? 'M72 144 C60 154 34 156 24 168 C18 176 16 190 15 200 L155 200 C154 190 152 176 146 168 C136 156 110 154 98 144Z' : 'M68 146 C54 156 26 160 14 172 C6 180 4 192 3 200 L167 200 C166 192 164 180 156 172 C144 160 116 156 102 146Z', f.baju);
  k.isi(cewek ? 'M24 168 C18 176 16 190 15 200 L44 200 C38 186 34 176 40 162Z' : 'M14 172 C6 180 4 192 3 200 L36 200 C30 186 30 176 36 163Z', f.bajuG);
  k.garis(cewek ? 'M126 176 L122 200 M52 180 L56 200' : 'M130 180 L126 200 M46 182 L50 200 M100 190 L112 178', f.bajuG, 1.5);
  k.isi(cewek ? 'M74 118 L74 146 Q85 176 96 146 L96 118Z' : 'M69 118 L68 148 Q85 166 102 148 L101 118Z', f.kulit);
  k.isi(cewek ? 'M74 118 L74 140 Q88 142 96 128 L96 118Z' : 'M69 118 L69 144 Q90 146 101 130 L101 118Z', f.gelap);
  if (cewek) {
    k.isi('M72 142 L60 154 L80 172 L85 160Z M98 142 L110 154 L90 172 L85 160Z', f.baju); k.garis('M72 142 L60 154 L80 172 L85 161 M98 142 L110 154 L90 172 L85 161 M85 172 L85 200', f.bajuG, 1.5);
    for (let i = 0; i < 12; i++) { const x = 28 + (i % 6) * 22 + (i / 6 | 0) * 9, y = 176 + (i / 6 | 0) * 14; if (Math.abs(x - 85) > 9) { k.garis(`M${x - 3} ${y} L${x + 3} ${y} M${x} ${y - 3} L${x} ${y + 3}`, f.motif, 1.2); k.bulat([[x, y, 1.4]], '#fff'); } }
  } else {
    k.garis('M67 148 Q85 168 103 148', f.bajuG, 3); for (let i = 0; i <= 12; i++) { const u = i / 12 * 2 - 1; k.bulat([[85 + u * 17, 163 - u * u * 13, 1.1]], i % 2 ? '#dfe3ea' : '#8b8f99'); }
    k.bulat([[51, 92, 5, 9], [119, 92, 5, 9]], f.kulit); k.bulat([[51, 93, 2.5, 5]], f.gelap); k.bulat([[120, 93, 2, 5]], f.gelap);
  }
  // muka dan bayangannya
  k.isi(wajah, f.kulit);
  k.isi('M46 40 L62 40 C56 80 60 112 82 136 L46 140Z', f.gelap, wajah, 0.55);
  k.isi('M46 40 L124 40 L124 66 C104 58 66 60 46 74Z', f.gelap, wajah, 0.5);
  k.isi('M70 128 Q85 122 100 128 L100 140 L70 140Z', f.gelap, wajah, 0.35);
  k.bulat([[64, 104, 8, 4.5], [106, 104, 8, 4.5]], '#e2806c', wajah, cewek ? 0.38 : 0.26);
  // mata
  const m = o.mood, ey = 90, lk = Math.round((o.lirik || 0) * 3), tinggi = cewek ? 7 : 5.5;
  for (const [ex, s] of [[69, -1], [101, 1]]) {
    if (m === 'pejam' || m === 'tawa') {
      const u = m === 'tawa' ? -5 : 4;
      k.garis(`M${ex - 8} ${ey + 1} Q${ex} ${ey + 1 + u * 1.6} ${ex + 8} ${ey + 1}`, G, 2.2);
      if (cewek) k.garis(`M${ex + s * 8} ${ey + 1} L${ex + s * 11} ${ey - 1}`, G, 1.4);
    } else {
      const b = m === 'kaget' ? tinggi + 2 : m === 'tunduk' ? tinggi * 0.55 : tinggi, y = m === 'tunduk' ? ey + 3 : ey;
      const bola = `M${ex - 9} ${y + 1} Q${ex - 4} ${y - b * 1.35} ${ex + 2} ${y - b} Q${ex + 8} ${y - b * 0.7} ${ex + 9} ${y + 1} Q${ex + 2} ${y + b * 1.3} ${ex - 9} ${y + 1}Z`;
      k.isi(bola, '#fbf3ea'); k.isi(`M${ex - 10} ${y - b - 3} h20 v${b * 0.6 + 2} h-20Z`, '#c9b3b8', bola);
      const r = m === 'kaget' ? 3.8 : cewek ? 5.4 : 4.6, py = y + (m === 'tunduk' ? 2 : 0);
      k.bulat([[ex + lk, py, r, r + 0.8]], '#3a2528', bola); k.bulat([[ex + lk, py + 1.5, r - 1.8, r - 1.6]], '#6b4338', bola); k.bulat([[ex + lk, py, r * 0.45]], '#150d16', bola);
      k.bulat([[ex + lk + 2, py - 2.4, 1.6]], '#fff', bola); if (cewek) k.bulat([[ex + lk - 2, py + 2.5, 0.9]], '#fff', bola);
      k.garis(`M${ex - 9} ${y + 1} Q${ex - 4} ${y - b * 1.35} ${ex + 2} ${y - b} Q${ex + 8} ${y - b * 0.7} ${ex + 9} ${y + 1}`, G, cewek ? 2.6 : 2);
      if (cewek) k.garis(`M${ex + s * 8} ${y - 1} L${ex + s * 12} ${y - 4}`, G, 1.6);
      k.garis(`M${ex - 5} ${y + b * 0.95} Q${ex} ${y + b * 1.15} ${ex + 6} ${y + b * 0.75}`, f.gelap, 1);
    }
    const by = (m === 'kaget' ? 71 : 76) - (cewek ? 0 : 2);
    if (m === 'sedih' || o.air) k.garis(s < 0 ? `M${ex - 9} ${by + 5} Q${ex} ${by + 1} ${ex + 8} ${by - 2}` : `M${ex - 8} ${by - 2} Q${ex} ${by + 1} ${ex + 9} ${by + 5}`, f.rambut, cewek ? 1.8 : 3);
    else k.garis(`M${ex - 9} ${by + (s < 0 ? 3 : 1)} Q${ex} ${by - 3} ${ex + 9} ${by + (s < 0 ? 1 : 3)}`, f.rambut, cewek ? 1.8 : 3);
    if (o.air) { k.garis(`M${ex - 6} ${ey + 7} Q${ex} ${ey + 9} ${ex + 7} ${ey + 6}`, '#dff0ff', 1.6, null, 0.8); if (s > 0) { k.garis(`M${ex + 4} ${ey + 14} Q${ex + 6} ${ey + 20} ${ex + 4} ${ey + 26}`, '#dff0ff', 1.6, null, 0.65); k.bulat([[ex + 4, ey + 27, 2, 2.6]], '#eef8ff', null, 0.85); } }
  }
  // hidung dan mulut
  k.isi('M85 92 L80 108 Q85 112 89 108Z', f.gelap, null, 0.45); k.garis('M81 109 Q85 112 89 109', f.gelap, 1.4);
  const my = 119, bibir = cewek ? '#c4605f' : '#8f4d43', b = o.buka || 0;
  if (m === 'tawa') { const q = `M73 ${my - 3} Q85 ${my} 97 ${my - 3} Q95 ${my + 9} 85 ${my + 9} Q75 ${my + 9} 73 ${my - 3}Z`; k.isi(q, '#5c2430'); k.isi(`M73 ${my - 4} h24 v5 h-24Z`, '#fff8ee', q); k.bulat([[85, my + 9, 6, 3.5]], '#c9605f', q); k.garis(q, bibir, 1.2); }
  else if (b) { const q = `M${79 - b} ${my} Q85 ${my - 3 - b} ${91 + b} ${my} Q${90 + b} ${my + 3 + b * 3} 85 ${my + 3 + b * 3} Q${80 - b} ${my + 3 + b * 3} ${79 - b} ${my}Z`; k.isi(q, '#5c2430'); k.isi(`M76 ${my - 5} h18 v4 h-18Z`, '#fff8ee', q); k.garis(q, bibir, 1.4); }
  else if (m === 'kaget') { k.bulat([[85, my + 1, 4, 5]], '#5c2430'); k.garis(`M81 ${my + 1} a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0`, bibir, 1.2); }
  else if (m === 'sedih') k.garis(`M77 ${my + 2} Q85 ${my - 3} 93 ${my + 2}`, bibir, 2);
  else if (m === 'senyum' || m === 'tunduk') { k.garis(`M75 ${my - 2} Q85 ${my + 6} 95 ${my - 2}`, bibir, 2); k.garis('M73 115 L75 117 M97 115 L95 117', f.gelap, 1.2); if (cewek) k.garis(`M81 ${my + 5} Q85 ${my + 6} 89 ${my + 5}`, '#e79a90', 1.4); }
  else { k.garis(`M77 ${my} Q85 ${my + 1.5} 93 ${my}`, bibir, 2); if (cewek) k.garis(`M81 ${my + 3} Q85 ${my + 4} 89 ${my + 3}`, '#e79a90', 1.4); }
  // kacamata bulat
  if (f.kacamata) {
    for (const gx of [68, 102]) { k.bulat([[gx, 91, 13.5]], '#dfeaff', null, 0.09); k.garis(`M${gx - 14} 91 a14 13.5 0 1 0 28 0 a14 13.5 0 1 0 -28 0`, f.kacamata, 2.4); k.garis(`M${gx + 4} 82 L${gx + 9} 87 M${gx + 1} 82 L${gx + 9} 91`, '#fff', 1.1, null, 0.55); }
    k.garis('M82 89 Q85 86 88 89 M54 88 L49 87 M116 88 L121 87', f.kacamata, 2.4);
  }
  // rambut depan
  if (cewek) {
    k.isi('M85 30 C76 40 62 56 57 82 C54 104 52 128 56 160 C58 180 54 192 52 200 L30 200 C34 160 36 120 38 84 C40 46 58 26 85 26Z', f.rambut);
    k.isi('M85 30 C94 40 108 56 113 82 C116 104 118 128 114 160 C112 180 116 192 118 200 L140 200 C136 160 134 120 132 84 C130 46 112 26 85 26Z', f.rambut);
    k.garis('M80 34 C66 44 54 62 50 90 M76 32 C60 42 48 62 45 92 M44 110 C44 140 42 160 42 192 M50 128 C50 150 48 170 48 196 M90 34 C104 44 116 62 120 90 M126 108 C126 140 128 160 128 190 M121 128 C121 150 122 170 123 196', f.kilau, 1.2);
    k.garis('M56 46 Q66 36 78 34 M114 46 Q104 36 94 34', '#6d6078', 2, null, 0.8);
  } else {
    k.bulat([[54, 58, 9], [63, 55, 9], [74, 53, 9], [86, 52, 9], [97, 54, 9], [108, 55, 9], [117, 60, 8], [80, 60, 4], [103, 62, 4], [59, 64, 5], [53, 68, 6], [52, 75, 4], [116, 68, 6], [118, 75, 4]], f.rambut);
    const r = rng(12);
    for (let i = 0; i < 30; i++) { const a = r() * 6.28, d = Math.sqrt(r()), x = 85 + Math.cos(a) * d * 40, y = 42 + Math.sin(a) * d * 20; k.garis(`M${x - 4} ${y + 2} q1 -6 6 -4 q3 2 0 4`, r() < 0.7 ? f.kilau : '#6b5c74', 1.1); }
  }
  return _muka[key] = outline(cn, '#120c1c');
}

// ---------- Tangan dari dekat ----------
// raih 0..1: tangan dia mendekat. pegang 0..1: jarinya menggenggam. balas 0..1: jariku membalas.
let _tg = null;
function tangan(raih, pegang, balas, ayun) {
  if (!_tg) { const cn = document.createElement('canvas'); cn.width = W; cn.height = H; _tg = [cn, cn.getContext('2d', { willReadFrequently: true })]; }
  const [cn, c] = _tg; c.clearRect(0, 0, W, H); c.lineCap = c.lineJoin = 'round';
  const alur = (p, l, col) => { c.strokeStyle = col; c.lineWidth = l; c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) { const q = p[i], n = p[i + 1], e = i === p.length - 2; c.quadraticCurveTo(q[0], q[1], e ? n[0] : (q[0] + n[0]) / 2, e ? n[1] : (q[1] + n[1]) / 2); } if (p.length === 2) c.lineTo(p[1][0], p[1][1]); c.stroke(); };
  const TG = '#3a2030';
  const jari = (p, l, f, kuku) => {
    alur(p, l + 2.4, TG); alur(p, l, f.gelap); alur(p.map(q => [q[0] + 0.8, q[1] - 1.3]), l - 3, f.kulit);
    if (kuku) { const a = p[p.length - 2], b = p[p.length - 1], r = Math.atan2(b[1] - a[1], b[0] - a[0]); c.fillStyle = f.kuku; c.beginPath(); c.ellipse(b[0] + Math.cos(r) * l * 0.12, b[1] + Math.sin(r) * l * 0.12 - 0.8, l * 0.34, l * 0.24, r, 0, 7); c.fill(); }
  };
  const lerp = (a, b, t) => a.map((q, i) => [antara(q[0], b[i][0], t), antara(q[1], b[i][1], t)]);
  const geser = (p, x, y) => p.map(q => [q[0] + x, q[1] + y]);
  const telapak = (p, f, bayang) => { const s = new Path2D(p); c.lineWidth = 2.4; c.strokeStyle = TG; c.stroke(s); c.fillStyle = f.kulit; c.fill(s); c.save(); c.clip(s); c.fillStyle = f.gelap; c.fill(new Path2D(bayang)); c.restore(); };
  const A = { kulit: AKU.kulit, gelap: AKU.gelap, kuku: '#e0b090' }, D = { kulit: DIA.kulit, gelap: DIA.gelap, kuku: '#f3b8b0' };
  const jauh = (1 - raih), dx = jauh * 74, dy = -jauh * 4 + ayun, ax = -balas * 2, ay = ayun + pegang * -3 + balas * 2;
  c.save();
  // lengan dan telapakku
  c.save(); c.translate(ax, ay);
  telapak('M92 -30 L128 -30 C134 20 146 52 160 72 C172 84 184 98 188 110 C190 122 176 134 162 130 C148 126 140 110 134 92 C116 62 100 20 92 -30Z', A, 'M92 -30 L104 -30 C112 20 126 60 146 90 C152 104 158 118 166 134 L130 134Z');
  c.restore();
  // jariku: santai menggantung, lalu melipat ke balik tangannya
  const santai = [[[182, 106], [193, 126], [192, 144]], [[176, 114], [186, 136], [182, 154]], [[168, 120], [176, 142], [171, 158]], [[160, 122], [165, 140], [160, 153]]];
  const lipat = [[[182, 106], [202, 124], [224, 122]], [[177, 114], [198, 134], [222, 133]], [[170, 120], [192, 143], [216, 143]], [[162, 124], [184, 149], [206, 150]]];
  for (let i = 3; i >= 0; i--) jari(geser(lerp(santai[i], lipat[i], balas), ax, ay), 11 - i * 0.6, A, balas < 0.5);
  // lengan dan telapak dia
  c.save(); c.translate(dx, dy);
  telapak('M268 -30 L298 -30 C288 20 266 56 246 78 C238 92 232 106 222 120 C212 128 200 124 196 114 C196 104 206 88 218 74 C240 48 260 14 268 -30Z', D, 'M298 -30 L288 -30 C278 16 258 50 238 74 C228 90 222 108 210 126 L236 126Z');
  c.restore();
  // jari dia: menggantung, menjulur, lalu melingkari tanganku
  const gantung = [[[202, 104], [192, 122], [193, 138]], [[208, 111], [200, 132], [201, 148]], [[214, 116], [209, 137], [209, 152]], [[220, 118], [218, 134], [218, 147]]];
  const julur = [[[202, 102], [186, 108], [172, 106]], [[205, 110], [188, 119], [172, 118]], [[208, 117], [192, 129], [177, 129]], [[213, 122], [199, 136], [186, 138]]];
  const lingkar = [[[202, 102], [176, 97], [158, 88]], [[204, 110], [176, 108], [153, 99]], [[207, 117], [178, 119], [153, 111]], [[211, 123], [184, 129], [160, 123]]];
  const j1 = naik(raih, 0.25, 0.7);
  for (let i = 3; i >= 0; i--) jari(geser(lerp(lerp(gantung[i], julur[i], j1), lingkar[i], pegang), dx, dy), 8.6 - (i === 3 ? 1 : 0), D, true);
  // jempol dia di balik, jempolku menutup di atas
  if (balas > 0) {
    const tip = [[[214, 128], [224, 122], [225, 116]], [[212, 139], [223, 134], [226, 128]], [[206, 148], [217, 145], [221, 140]]];
    for (let i = 2; i >= 0; i--) jari(geser(tip[i].map((q, k) => [antara(212, q[0], k ? balas : 1), antara(140, q[1], k ? balas : 1)]), ax, ay), 10 - i * 0.6, A, balas > 0.7);
  }
  const jp0 = [[158, 78], [176, 88], [190, 104]], jp1 = [[158, 78], [182, 82], [200, 96]];
  jari(geser(lerp(jp0, jp1, balas), ax, ay), 12, A, true);
  c.restore();
  tegaskan(cn, c);
  return cn;
}

// ---------- Dua orang dari belakang, 80x128 ----------
const _balik = {};
function punggung(f, ph) {
  const key = f.id + ph; if (_balik[key]) return _balik[key];
  const [cn, c] = mk(80, 128), k = kuas(c, 80, 128), cewek = f.gaya === 'panjang', a = ph / 8 * Math.PI * 2, s = Math.sin(a), bob = Math.abs(Math.cos(a)) * 1.6, y = bob + (cewek ? 6 : 0);
  // kaki: yang melangkah ke depan terlihat lebih pendek
  for (const d of [-1, 1]) {
    const u = s * d, x = 40 + d * 6, bawah = 121 - Math.max(0, u) * 7;
    k.isi(`M${x - 6} ${76 + y} L${x + 6} ${76 + y} L${x + 4.5} ${bawah} L${x - 4.5} ${bawah}Z`, u > 0 ? f.celanaG : f.celana); k.isi(`M${x + 2} ${78 + y} L${x + 6} ${76 + y} L${x + 4.5} ${bawah} L${x + 1} ${bawah}Z`, f.celanaG);
    k.isi(`M${x - 6} ${bawah - 1} h12 v${5 - Math.max(0, -u) * 1.5} h-12Z`, f.sepatu);
  }
  const L = cewek ? 14 : 17; // setengah lebar bahu
  k.isi(`M${40 - 6} ${36 + y} C${40 - L} ${37 + y} ${40 - L - 1} ${42 + y} ${40 - L} ${52 + y} L${40 - 13} ${80 + y} L${40 + 13} ${80 + y} L${40 + L} ${52 + y} C${40 + L + 1} ${42 + y} ${40 + L} ${37 + y} ${40 + 6} ${36 + y}Z`, f.baju);
  k.isi(`M${40 + 7} ${38 + y} L${40 + L} ${52 + y} L${40 + 13} ${80 + y} L${40 + 5} ${80 + y}Z`, f.bajuG, null, 0.7); k.garis(`M40 ${50 + y} L38 ${76 + y} M31 ${60 + y} L33 ${78 + y}`, f.bajuG, 1);
  // lengan luar; lengan dalam digambar terpisah karena bergandengan
  const l = cewek ? -1 : 1, ax = 40 + l * (L - 1);
  k.garis(`M${ax} ${44 + y} Q${ax + l * 5} ${58 + y} ${ax + l * 4} ${72 + y - s * l * 3}`, f.kulit, 6); k.garis(`M${ax} ${44 + y} Q${ax + l * 4} ${50 + y} ${ax + l * 4.5} ${56 + y}`, f.baju, 8);
  if (f.motif) for (let i = 0; i < 8; i++) k.garis(`M${29 + (i % 4) * 7} ${66 + (i / 4 | 0) * 8 + y} h2`, f.motif, 1.4);
  k.isi(`M35 ${28 + y} h10 v10 h-10Z`, f.gelap);
  k.bulat([[40, 20 + y, 13, 14]], f.kulit); if (!cewek) k.bulat([[27, 22 + y, 2.5, 4], [53, 22 + y, 2.5, 4]], f.kulit);
  if (cewek) { k.isi(`M40 ${4 + y} C24 ${4 + y} 25 ${22 + y} 26 ${34 + y} C27 ${48 + y} 25 ${54 + y} 28 ${61 + y} Q40 ${66 + y} 52 ${61 + y} C55 ${54 + y} 53 ${48 + y} 54 ${34 + y} C55 ${22 + y} 56 ${4 + y} 40 ${4 + y}Z`, f.rambut); k.garis(`M34 ${12 + y} C31 ${26 + y} 34 ${40 + y} 32 ${58 + y} M46 ${12 + y} C48 ${28 + y} 45 ${42 + y} 47 ${59 + y} M40 ${8 + y} L40 ${60 + y}`, f.kilau, 1); }
  else { k.bulat([[30, 14, 7], [36, 8, 7], [44, 8, 7], [50, 14, 7], [28, 21, 6], [52, 21, 6], [40, 18, 12], [34, 28, 5], [40, 29, 6], [46, 28, 5]].map(q => [q[0], q[1] + y, q[2]]), f.rambut); const r = rng(4); for (let i = 0; i < 13; i++) { const x = 29 + r() * 20, yy = 6 + r() * 22 + y; k.garis(`M${x} ${yy} q1 -3 4 -2`, f.kilau, 1); } }
  return _balik[key] = outline(cn, '#120c1c');
}

// ---------- Suara keramaian: derau yang disaring, bisa dibuat makin jauh ----------
function keramaian() {
  if (!ac) return { atur() {}, tutup() {} };
  const n = ac.sampleRate * 4, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) { const u = i / n * Math.PI * 2; d[i] = (Math.random() * 2 - 1) * (0.55 + 0.2 * Math.sin(u * 7) + 0.15 * Math.sin(u * 13 + 1) + 0.1 * Math.sin(u * 29 + 2)); }
  const s = ac.createBufferSource(), p = ac.createBiquadFilter(), f = ac.createBiquadFilter(), v = ac.createGain();
  s.buffer = b; s.loop = true; p.type = 'bandpass'; p.frequency.value = 620; p.Q.value = 0.5; f.type = 'lowpass'; f.frequency.value = 3000; v.gain.value = 0.0001;
  s.connect(p); p.connect(f); f.connect(v); v.connect(master); s.start();
  return {
    atur(vol, frek, detik) { const t = ac.currentTime; v.gain.setTargetAtTime(vol, t, detik / 3); f.frequency.setTargetAtTime(frek, t, detik / 3); },
    tutup() { v.gain.setTargetAtTime(0, ac.currentTime, 0.3); s.stop(ac.currentTime + 1.5); }
  };
}
const jangkrik = () => { for (let i = 0; i < 3; i++) setTimeout(() => tone(4300 + i * 40, 0.05, 'sine', 0.008), i * 75); };
const langkah = () => noise(0.05, 0.035, 700, 'lowpass');

// ---------- Latar jalan pulang: beberapa lapis dengan kedalaman ----------
function motor(c, x, y, col, colG) {
  const K = '#15121f';
  pc(c, x - 15, y - 6, 6, K); pc(c, x + 15, y - 6, 6, K); pc(c, x - 15, y - 6, 3, '#565266'); pc(c, x + 15, y - 6, 3, '#565266');
  R(c, x - 22, y - 17, 20, 7, col); R(c, x - 20, y - 19, 10, 2, col); R(c, x - 22, y - 12, 18, 3, colG); R(c, x - 6, y - 11, 14, 4, colG);
  R(c, x - 19, y - 22, 19, 4, K); for (let i = 0; i < 14; i++) R(c, x + 8 + i * 0.35, y - 24 + i, 4, 1, i < 11 ? col : colG);
  R(c, x + 6, y - 28, 5, 5, col); R(c, x + 10, y - 27, 3, 3, '#fff0c0'); R(c, x + 2, y - 29, 6, 2, K); R(c, x + 6, y - 34, 1, 6, '#8a8494'); pc(c, x + 4, y - 34, 2, '#8a8494'); R(c, x - 24, y - 17, 3, 3, '#d2566a');
}
const LP = [150, 390, 640, 900, 1170, 1430]; // letak lampu jalan
let _pulang = null;
function latarPulang() {
  if (_pulang) return _pulang;
  const r = rng(77), o = {};
  const [sky, s] = mk(W, H); dgrad(s, 0, 0, W, 170, ['#0b0c2a', '#15163f', '#2a2258', '#4b2f68', '#7a4468']);
  for (let i = 0; i < 110; i++) { const y = r() * 100; R(s, r() * W, y, 1, 1, r() < 0.2 ? '#fff' : '#7f82b8'); }
  // gedung dan bukit jauh
  const [far, f] = mk(900, H);
  for (let x = 0; x < 900;) { const w = 16 + r() * 30, h = 20 + r() * 38; R(f, x, 150 - h, w, h + 10, '#1a1740'); R(f, x, 150 - h, 1, h, '#2c2658'); for (let j = 5; j < h; j += 6) for (let i = 4; i < w - 3; i += 5) if (r() < 0.2) R(f, x + i, 150 - h + j, 2, 2, r() < 0.7 ? '#e8b06a' : '#8fa6d8'); x += w + r() * 8; }
  o.far = kabur(far, 2);
  const [smk, k] = mk(410, 26); for (let i = 0; i < 90; i++) pc(k, r() * 410, 20 + r() * 5, 4 + r() * 8 * Math.abs(Math.sin(i)), r() < 0.6 ? '#151433' : '#1d1b40');
  o.semak = kabur(smk, 2);
  // panggung di kejauhan
  const [pg, p] = mk(260, H);
  R(p, 40, 70, 180, 82, '#241436'); R(p, 34, 62, 192, 12, '#130c26'); R(p, 34, 62, 7, 92, '#130c26'); R(p, 219, 62, 7, 92, '#130c26'); R(p, 52, 80, 156, 56, '#7a2f66');
  for (let i = 0; i < 9; i++) pc(p, 50 + i * 20, 72, 3, ['#ffd98a', '#f08a8a', '#8fd0c4', '#c9a0e8'][i % 4]);
  for (let i = 0; i < 70; i++) { const x = 10 + r() * 240; pc(p, x, 138 + r() * 8, 4, '#120b22'); R(p, x - 4, 141, 9, 16, '#120b22'); }
  o.panggung = kabur(pg, 4);
  // pohon, pagar, warung
  const L = 1700, [mid, m] = mk(L, H), daun = ['#131f3a', '#1d3148', '#2f4a52'];
  R(m, 0, 118, L, 36, '#221d42'); R(m, 0, 116, L, 3, '#3a3264'); for (let x = 0; x < L; x += 22) { R(m, x, 119, 1, 34, '#191535'); R(m, x + 1, 119, 1, 34, '#2c2650'); }
  for (let x = 40; x < L; x += 105 + r() * 60) tree(m, x, 150, 58 + r() * 16, daun, r);
  for (const [x, nama, kol] of [[250, 'ANGKRINGAN', '#e0954a'], [760, 'ES KRIM', '#5fa39c'], [1210, 'BAKSO', '#d2566a']]) {
    R(m, x, 88, 86, 64, '#33203a'); R(m, x + 4, 100, 78, 28, '#ffc46e'); R(m, x + 4, 100, 78, 5, '#ffe2a4');
    for (let i = 0; i < 9; i++) { const h = 5 + r() * 9; R(m, x + 8 + i * 8, 128 - h, 5, h, ['#8c3f4c', '#4f6f84', '#a86a3c', '#f1e0c0'][r() * 4 | 0]); }
    R(m, x - 3, 128, 92, 4, '#6d4746'); R(m, x, 132, 86, 20, '#4a2c40');
    for (let i = 0; i < 96; i++) for (let j = 0; j < 9; j++) R(m, x - 5 + i, 91 + j, 1, 1, (i >> 3) % 2 ? '#e9d8bc' : kol);
    R(m, x + 10, 74, 66, 13, '#1d1430'); txt(m, nama, x + 43, 77, '#ffe0a0', { al: 'c' });
    pc(m, x + 26, 106, 4, '#2a1a30'); R(m, x + 20, 110, 13, 18, '#2a1a30'); pc(m, x + 58, 108, 4, '#2a1a30'); R(m, x + 53, 112, 11, 16, '#2a1a30');
  }
  o.mid = mid;
  // jalan, trotoar, lampu, motor
  const [dkt, q] = mk(L, H);
  dgrad(q, 0, 148, L, 68, ['#3a3058', '#2a2348', '#191534']); R(q, 0, 147, L, 1, '#6d5c88'); R(q, 0, 163, L, 2, '#15112c'); R(q, 0, 162, L, 1, '#5a4c78');
  for (let x = 0; x < L; x += 18) R(q, x, 149, 1, 13, '#2c2549'); for (let i = 0; i < 1500; i++) R(q, r() * L, 166 + r() * 50, 1 + r() * 2, 1, r() < 0.5 ? '#3a3260' : '#141028'); for (let x = 20; x < L; x += 60) R(q, x, 190, 30, 2, '#6a5c84');
  for (const x of LP) { R(q, x, 44, 3, 106, '#0f0d20'); R(q, x + 2, 44, 1, 106, '#3b345c'); R(q, x - 3, 146, 9, 4, '#0f0d20'); R(q, x, 42, 18, 2, '#0f0d20'); R(q, x + 11, 44, 9, 3, '#fff3cf'); }
  for (const [x, c1, c2] of [[1010, '#8c3f58', '#5c2a42'], [1050, '#34353f', '#1f1f28'], [1088, '#a8a0b8', '#6c667e'], [1236, '#3f6f74', '#2b5258'], [1274, '#8c3f58', '#5c2a42'], [1314, '#5c5470', '#403a54'], [1352, '#b88a4c', '#7c5a34']]) motor(q, x, 151, c1, c2);
  o.dkt = dkt;
  // benda dekat kamera, kabur
  const [fg, d] = mk(1100, H);
  for (const x of [60, 330, 700, 1010]) { for (let i = 0; i < 26; i++) pc(d, x + (r() - 0.5) * 90, 206 + (r() - 0.5) * 34, 6 + r() * 9, '#070716'); } R(d, 520, 0, 13, H, '#070716');
  o.fg = kabur(fg, 4);
  // orang lewat dekat kamera
  const org = (w, t) => { const [cn, x] = mk(150, 230); pc(x, 75, 42, 27, '#080614'); x.fillStyle = '#080614'; x.beginPath(); x.moveTo(60, 60); x.quadraticCurveTo(8, 78, 4, 130); x.lineTo(0, 230); x.lineTo(150, 230); x.lineTo(146, 130); x.quadraticCurveTo(142, 78, 90, 60); x.fill(); if (t) { x.fillRect(48, 34, 54, 60); } return kabur(cn, 4); };
  o.org = [org(0, 0), org(0, 1)];
  o.sky = sky;
  return _pulang = o;
}

// Dua orang berjalan bergandengan, dari samping
function pasangan(c, x, y, langkahPh, ay, L) {
  const ph = langkahPh < 0 ? -1 : langkahPh & 7, bob = 0;
  const xd = x - 22;
  for (const px of [x, xd]) { c.save(); c.translate(px, y + 1); c.scale(1, 0.22); c.fillStyle = 'rgba(5,4,20,.5)'; c.beginPath(); c.arc(0, 0, 13, 0, 7); c.fill(); c.restore(); }
  // bayangan panjang yang berputar saat melewati lampu
  if (L.arah != null) { const kuat = 0.32 * L.dekat; for (const [px, f] of [[xd, DIA], [x, AKU]]) { c.save(); c.globalAlpha = kuat; c.translate(px, y); c.transform(1, 0, -L.arah * 1.5, -0.3, 0, 0); c.drawImage(satuWarna(person(f, 'gandeng', ph), '#05041a'), -22, -55); c.restore(); } }
  terang(c, person(DIA, 'gandeng', ph), xd - 22, y - 55, 1, L);
  terang(c, person(AKU, 'gandeng', (ph < 0 ? -1 : (ph + 4) & 7)), x - 22, y - 55, 1, L);
  // lengan yang bertaut
  const bx = x - 5, by = y - 33 + bob, dx = xd + 2, dy = y - 31, mx = (bx + dx) / 2 + ay * 5, my = y - 16 - Math.abs(ay) * 3;
  const garis = (x0, y0, x1, y1, w, col) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5); c.fillStyle = col; for (let i = 0; i <= n; i++) c.fillRect(Math.round(x0 + (x1 - x0) * i / n - w / 2), Math.round(y0 + (y1 - y0) * i / n - w / 2), w, w); };
  const g = 1 - L.gelap * 0.62, w = h => { const v = parseInt(h.slice(1), 16), m = [26, 26, 74]; return 'rgb(' + [v >> 16, v >> 8 & 255, v & 255].map((q, i) => Math.round(m[i] + (q - m[i]) * g)).join() + ')'; };
  garis(dx, dy, mx, my, 5, '#1a1226'); garis(bx, by, mx, my, 5, '#1a1226');
  garis(dx, dy, mx, my, 3, w(DIA.kulit)); garis(dx, dy, (dx * 2 + mx) / 3, (dy * 2 + my) / 3, 3, w(DIA.baju)); garis(bx, by, mx, my, 3, w(AKU.kulit)); garis(bx, by, (bx * 2 + mx) / 3, (by * 2 + my) / 3, 3, w(AKU.baju));
}

// ---------- Tiap shot: fungsi gambar(c, t, s). Layar yang terlihat ada di y 24..192 ----------
const BK = buatBokeh(26, 5, 10, 130, ['#ff8a5c', '#ffd98a', '#e0607a', '#c9a0e8', '#8fd0c4']);
const BK2 = buatBokeh(16, 8, 30, 120, ['#ffb060', '#ffd98a', '#f08a8a', '#8fa6e8']);
const wajahDua = (c, s, xa, xd, y, k, ma, md, L) => {
  const nap = Math.sin(s.t / 46), nap2 = Math.sin(s.t / 52 + 2);
  terang(c, muka(DIA, md), xd - 85 * k, y + 16 * k + nap2 * 0.8, k, Object.assign({}, L, { kiri: L.kiri * 0.6 }));
  terang(c, muka(AKU, ma), xa - 85 * k, y + nap * 0.8, k, L);
};
const kedip = (t, m, geser) => (t + geser) % 190 < 7 && m !== 'tawa' && m !== 'pejam' ? 'pejam' : m;

const SHOT = {
  // 1. Selfie di akhir konser, dilihat dari layar hp
  selfie(c, t, s) {
    const gy = Math.sin(t / 31) * 2.4 + Math.sin(t / 17), gx = Math.cos(t / 37) * 3, F = s.foto;
    dgrad2(c, 0, 0, W, H, '#28103e', '#8a3566');
    c.save(); if (!F) c.translate(gx, gy);
    for (let i = 0; i < 4; i++) { const a = Math.sin(t / 60 + i * 1.7) * 50; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.16; c.fillStyle = ['#ff8a5c', '#c9a0e8', '#e0607a', '#ffd98a'][i]; c.beginPath(); c.moveTo(60 + i * 90, -10); c.lineTo(80 + i * 90 + a, 220); c.lineTo(10 + i * 90 + a, 220); c.fill(); c.restore(); }
    bokeh(c, BK, F || t, 0.9);
    const m = t < 70 ? 'senyum' : 'tawa', L = { gelap: 0.22, malam: '#4a1a50', kiri: 0.7, kanan: 0.9, warna: '#ffb070', warnaKiri: '#e87aa8', tebal: 2 };
    wajahDua(c, { t: F || t }, 152, 250, 25, 1.06, { mood: kedip(t, m, 40) }, { mood: kedip(t, m, 120) }, L);
    c.restore();
    if (!F) { // tampilan kamera
      c.globalAlpha = 0.85; for (const [x, y, a, b] of [[34, 36, 1, 1], [350, 36, -1, 1], [34, 180, 1, -1], [350, 180, -1, -1]]) { R(c, a > 0 ? x : x - 12, y, 12, 1, '#fff'); R(c, x, b > 0 ? y : y - 12, 1, 12, '#fff'); }
      R(c, 100, 44, 1, 128, 'rgba(255,255,255,.2)'); R(c, 284, 44, 1, 128, 'rgba(255,255,255,.2)');
      if (t > 40) { const n = 3 - Math.floor((t - 40) / 40); if (n > 0) txt(c, String(n), 326, 42, '#fff', { al: 'c', sc: 2, sh: '#40204a' }); }
      c.globalAlpha = 1;
    }
    if (s.kilat > 0) { c.globalAlpha = s.kilat; R(c, 0, 0, W, H, '#fff6e8'); c.globalAlpha = 1; }
  },
  // 2. Dia bilang sesuatu, tapi terlalu berisik
  bicara(c, t, s) {
    const z = 1 + t / 2600;
    dgrad2(c, 0, 0, W, H, '#150c30', '#5a2a5c');
    c.save(); c.translate(W / 2, 108); c.scale(z, z); c.translate(-W / 2, -108);
    glow(c, 60, 60, 150, '#e0607a', 0.35); glow(c, 330, 50, 130, '#ff9a5c', 0.3);
    bokeh(c, BK, t, 0.75);
    const P = latarPulang();
    for (let i = 0; i < 7; i++) { c.globalAlpha = 0.5; taruh(c, P.org[i % 2], ((i * 97 + t * (i % 2 ? 0.35 : -0.3)) % 520 + 520) % 520 - 100, 88 + (i % 3) * 9, 0.62); } c.globalAlpha = 1;
    const ngomong = s.ngomong ? [0, 1, 2, 1, 0, 2, 1][Math.floor(t / 7) % 7] : 0;
    const L = { gelap: 0.36, malam: '#1c1248', kiri: 0.85, kanan: 0.85, warna: '#ffb070', warnaKiri: '#e87aa8', tebal: 2 };
    wajahDua(c, s, 116, 268, 27, 1.02, { mood: kedip(t, s.mAku, 30), lirik: 1 }, { mood: s.mDia === 'tunduk' ? 'tunduk' : kedip(t, s.mDia, 100), buka: ngomong, lirik: s.mDia === 'tunduk' ? 0 : -1 }, L);
    c.restore();
    for (const q of s.lewat) { const u = (t - q.a) / q.n; if (u > 0 && u < 1) taruh(c, P.org[q.i], antara(q.d > 0 ? -300 : W + 20, q.d > 0 ? W + 20 : -300, u), -6 + Math.sin(u * 26) * 3, 1.5); }
  },
  // 3. Tangan
  tangan(c, t, s) {
    const h = s.hening;
    dgrad2(c, 0, 0, W, H, '#17103a', '#3d2150');
    c.save(); const z = 1.02 + naik(t, 0, 500) * 0.16; c.translate(192, 104); c.scale(z, z); c.translate(-190, -102);
    bokeh(c, BK, t * (1 - h * 0.7), 0.55); glow(c, 190, 116, 130, '#ff9a6a', 0.12 + s.pegang * 0.22 + s.balas * 0.2);
    const P = latarPulang();
    for (let i = 0; i < 5; i++) { c.globalAlpha = 0.45 * (1 - h * 0.6); taruh(c, P.org[i % 2], ((i * 140 + t * (i % 2 ? 0.8 : -0.7) * (1 - h * 0.8)) % 640 + 640) % 640 - 160, 40, 1); } c.globalAlpha = 1;
    // badan di tepi layar
    c.fillStyle = '#d9d2d6'; c.beginPath(); c.moveTo(-40, -30); c.lineTo(84, -30); c.quadraticCurveTo(96, 40, 84, 118); c.lineTo(-40, 122); c.fill(); c.fillStyle = '#70718a'; c.beginPath(); c.moveTo(-40, 120); c.lineTo(84, 116); c.quadraticCurveTo(96, 170, 92, 240); c.lineTo(-40, 240); c.fill();
    c.fillStyle = '#6f88b4'; c.beginPath(); c.moveTo(430, -30); c.lineTo(312, -30); c.quadraticCurveTo(300, 40, 310, 112); c.lineTo(430, 116); c.fill(); c.fillStyle = '#25213a'; c.beginPath(); c.moveTo(430, 114); c.lineTo(310, 110); c.quadraticCurveTo(298, 170, 304, 240); c.lineTo(430, 240); c.fill();
    c.fillStyle = 'rgba(26,18,64,.42)'; c.fillRect(-40, -40, 500, 300);
    const cn = tangan(s.raih, s.pegang, s.balas, Math.sin(t / 40) * 1.2);
    c.drawImage(cn, 0, 0); c.globalAlpha = 0.2 * (1 - s.balas * 0.7); c.drawImage(tintSekali(cn, '#1c1248'), 0, 0); c.globalAlpha = 1;
    c.restore();
  },
  // 4. Mukaku
  mukaku(c, t, s) {
    const z = 1.42 + naik(t, 0, 420) * 0.13;
    dgrad2(c, 0, 0, W, H, '#120e33', '#4a2656'); glow(c, 330, 70, 170, '#ff9a5c', 0.4); bokeh(c, BK2, t * 0.6, 0.85);
    const m = t < 75 ? 'kaget' : t < 165 ? 'tunduk' : 'senyum', L = { gelap: 0.34, malam: '#1a1450', kanan: 1, kiri: 0.35, warna: '#ffc07a', warnaKiri: '#7a8ae0', tebal: 2 };
    c.save(); c.translate(172, 112); c.scale(z, z); terang(c, muka(AKU, { mood: t < 75 ? m : kedip(t, m, 0), lirik: m === 'senyum' ? 1 : 0 }), -85, -92 + Math.sin(t / 50) * 0.7, 1, L); c.restore();
  },
  // 5. Jalan pulang, lampu lewat satu-satu
  jalan(c, t, s) {
    const P = latarPulang(), z = s.zoom, fx = 196, fy = 118, x = s.x, cam = x - 184;
    c.save(); c.translate(fx, fy); c.scale(z, z); c.translate(-fx, -fy);
    c.drawImage(P.sky, -cam * 0.02 - 6, 0, W + 40, H);
    const px = 40 - cam * 0.2; // panggung makin jauh di belakang
    for (let i = 0; i < 4; i++) { const a = Math.sin(t / 70 + i * 1.4) * 40; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.13 * s.panggung; c.fillStyle = ['#e0607a', '#ffb060', '#c9a0e8', '#8fd0c4'][i]; c.beginPath(); c.moveTo(px + 60 + i * 40, 70); c.lineTo(px + 70 + i * 40 + a, -30); c.lineTo(px + 40 + i * 40 + a, -30); c.fill(); c.restore(); }
    taruh(c, P.far, -cam * 0.12 - 10, 0); taruh(c, P.panggung, px, 0); glow(c, px + 130, 100, 130, '#e0607a', 0.4 * s.panggung);
    c.drawImage(P.mid, -cam * 0.62 - 20, 0);
    for (const q of [250, 760, 1210]) glow(c, q + 43 - cam * 0.62 - 20, 114, 74, '#ffb060', 0.34);
    c.drawImage(P.dkt, -cam, 0);
    let L = { gelap: 0.56, malam: '#191a52', kiri: 0, kanan: 0, warna: '#ffd79a', arah: null, dekat: 0 };
    for (const l of LP) {
      const lx = l + 15 - cam; if (lx < -120 || lx > W + 120) continue;
      kerucut(c, lx, 46, 112, 46, '#ffc878', 0.4); kolam(c, lx, 158, 66, 15, '#ffb868', 0.5); glow(c, lx, 45, 26, '#ffe2a8', 0.8);
      const d = (l + 15 - (x - 12)) / 95, k = Math.exp(-d * d * 1.6); if (k > L.dekat) L = Object.assign(L, { dekat: k, gelap: 0.56 - k * 0.46, kanan: d > -0.12 ? k : k * 0.1, kiri: d < 0.12 ? k : k * 0.1, arah: clamp(d, -1, 1) });
    }
    pasangan(c, 184, 160, s.ph, s.ay, L);
    for (const l of LP) { const lx = l + 15 - cam; if (lx > -80 && lx < W + 80) { kerucut(c, lx, 46, 112, 46, '#ffc878', 0.13); for (let i = 0; i < 9; i++) { const u = (t / 260 + i * 0.37) % 1; c.globalAlpha = Math.sin(u * Math.PI) * 0.7; c.fillStyle = '#ffe9b8'; c.fillRect(lx + Math.sin(i * 2.3 + t / 90) * (8 + u * 26), 60 + (i * 31 % 90) + u * 10, 0.8, 0.8); } c.globalAlpha = 1; } }
    c.restore();
    c.save(); c.translate(fx, fy); c.scale(1 + (z - 1) * 1.5, 1 + (z - 1) * 1.5); c.translate(-fx, -fy); c.globalAlpha = 0.93; taruh(c, P.fg, 420 - cam * 1.55 % 1500, 0); c.restore(); c.globalAlpha = 1;
  }
};
const _mk = [];
function motorKecil(i) { if (!_mk[i]) { const [cn, c] = mk(60, 44); const w = [['#8c3f58', '#5c2a42'], ['#34353f', '#1f1f28'], ['#a8a0b8', '#6c667e'], ['#3f6f74', '#2b5258'], ['#b88a4c', '#7c5a34']][i]; motor(c, 30, 42, w[0], w[1]); _mk[i] = pudar(cn, 0.25, [0.62, 0.6, 0.85]); } return _mk[i]; }
let _ts = null;
function tintSekali(cn, col) { if (!_ts) _ts = mk(W, H); const [o, x] = _ts; x.globalCompositeOperation = 'copy'; x.drawImage(cn, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, W, H); return o; }

// ---------- Teks di bar bawah ----------
// Huruf yang belum terdengar diganti tanda acak; n = berapa huruf yang sudah jelas (urutan acak tetap)
function samar(s, n, t) {
  const r = rng(3), urut = [...s].map((h, i) => [r(), i]).filter(q => /\w/.test(s[q[1]])).sort((a, b) => a[0] - b[0]).map(q => q[1]), jelas = new Set(urut.slice(0, Math.floor(n * urut.length + 0.001)));
  return [...s].map((h, i) => !/\w/.test(h) || jelas.has(i) ? h : '-.~-:'[(i * 7 + Math.floor(t / 6)) % 5]).join('');
}
function gambarTeks(c, s) {
  const q = s.teks; if (!q) return;
  const isi = q.n != null ? samar(q.s, q.n, T) : q.s, k = clamp(Math.min(T - q.t, q.habis ? q.habis - T : 99) / 18, 0, 1), g = q.n != null ? (1 - q.n) * 0.9 : 0;
  c.globalAlpha = k; txt(c, isi, W / 2 + Math.sin(T * 1.7) * g, 200 + Math.cos(T * 2.1) * g, q.col || '#fff4dc', { al: 'c' }); c.globalAlpha = 1;
}

// ---------- Alur cutscene ----------
function* cutsceneGandeng() {
  const S = CERITA.bab4, s = { shot: 'selfie', a: T, t: 0, bar: 0, foto: 0, kilat: 0, lewat: [], mAku: 'senyum', mDia: 'senyum', raih: 0, pegang: 0, balas: 0, hening: 0, x: 250, ph: -1, w: 0, ay: 0, zoom: 1.5, panggung: 1, naik: 0, maju: 0, zP: 1.25, lk: 0, teks: null };
  const ganti = n => { s.shot = n; s.a = T; s.t = 0; };
  const teks = (isi, o) => { s.teks = Object.assign({ s: isi, t: T }, o); };
  const hapus = () => { if (s.teks) s.teks.habis = T + 18; };
  // siapkan semua gambar selagi layar gelap, supaya tidak tersendat di tengah adegan
  latarPulang(); yield;
  for (const m of ['senyum', 'pejam', 'tawa', 'kaget', 'tunduk']) { for (const l of [0, 1]) { muka(AKU, { mood: m, lirik: l }); yield; muka(DIA, { mood: m, lirik: -l }); yield; } }
  for (const b of [1, 2]) { muka(DIA, { mood: 'senyum', buka: b, lirik: -1 }); yield; }
  for (let i = 0; i < 8; i++) { punggung(AKU, i); punggung(DIA, i); motorKecil(i % 5); mobilDepan(i % 4); yield; }
  resolusi(3); audioOn(); pasangGema(true); lagu(null);
  const ramai = keramaian();
  setLatar(c => {
    SHOT[s.shot](c, s.t, s); vinyet(c, 0.62);
    R(c, 0, 0, W, 24 * s.bar, '#05040c'); R(c, 0, H - 24 * s.bar, W, 24, '#05040c');
    gambarTeks(c, s);
    if (s.genggam) { const k = 0.6 + 0.4 * Math.sin(T / 12); c.globalAlpha = k; txt(c, S.genggam, W / 2, 200, '#f3c677', { al: 'c' }); c.globalAlpha = 1; }
    if (T - s.mulai < 200) { c.globalAlpha = clamp((200 - T + s.mulai) / 40, 0, 0.55); txt(c, 'Esc: lewati', W - 8, 8, '#d9cbe6', { al: 'r' }); c.globalAlpha = 1; }
  }, () => { s.t = T - s.a; s.bar = Math.min(1, s.bar + 0.04); });
  s.mulai = T;
  const alur = (function* () {
    // 1. selfie
    ramai.atur(0.3, 3200, 1.5); yield* fadeTo(0, 45);
    while (s.t < 160) { if (s.t === 40 || s.t === 80 || s.t === 120) sfx.geser(); yield; }
    s.foto = s.t; s.kilat = 1; sfx.jepret(); while (s.kilat > 0) { s.kilat -= 0.03; yield; } s.kilat = 0;
    yield* wait(70); yield* fadeTo(1, 14);
    // 2. bicara
    ganti('bicara'); s.lewat = [{ a: 30, n: 100, d: 1, i: 0 }, { a: 330, n: 90, d: -1, i: 1 }]; ramai.atur(0.5, 4200, 0.6);
    yield* fadeTo(0, 14); yield* wait(75);
    s.ngomong = true; teks(S.kalimat, { n: 0.12, col: '#a9c4ea' }); yield* wait(135); s.ngomong = false; yield* wait(24);
    s.mAku = 'kaget'; teks(S.hah, { col: '#9fdccf' }); yield* wait(110); hapus();
    s.mDia = 'tunduk'; yield* wait(62); s.teks = null; while (s.t < 432) yield; // orang lewat menutup layar sebentar
    s.mDia = 'senyum'; yield* wait(36); yield* fadeTo(1, 10);
    // 3. tangan: suara menghilang
    ganti('tangan'); ramai.atur(0.16, 500, 1.6); yield* fadeTo(0, 16);
    for (let i = 0; i < 80; i++) { s.raih = naik(i, 0, 80) * 0.55; s.hening = i / 80 * 0.5; yield; }
    sfx.jantung(); yield* wait(52); // ragu sebentar
    ramai.atur(0.03, 260, 1.2);
    for (let i = 0; i < 60; i++) { s.raih = 0.55 + naik(i, 0, 60) * 0.45; s.hening = 0.5 + i / 120; yield; }
    for (let i = 0; i <= 34; i++) { s.pegang = naik(i, 0, 34); if (i === 20) sfx.jantung(); yield; }
    s.pegang = 1; yield* wait(40); s.genggam = true; let n = 0; while (!hit.A) { if (++n % 80 === 0) sfx.jantung(); yield; } s.genggam = false;
    for (let i = 0; i <= 46; i++) { s.balas = naik(i, 0, 46); yield; } s.balas = 1;
    lagu('gandeng'); yield* wait(85); yield* fadeTo(1, 22);
    // 4. mukaku
    ganti('mukaku'); yield* fadeTo(0, 22); yield* wait(270); yield* fadeTo(1, 30);
    // 5. jalan
    ganti('jalan'); ramai.atur(0.1, 900, 1); let v = 0.86, akhir = T + 1140, terakhir = -1;
    const jalan = function* (sampai) {
      while (T < sampai) {
        const t = s.t; s.x += v; s.w += v * 0.135; s.ph = Math.floor(s.w) & 7; s.ay = Math.sin(s.w * Math.PI / 4);
        if ((s.ph & 3) === 1 && terakhir !== s.ph) langkah(); terakhir = s.ph;
        if (t > 500 && t % 150 === 0) jangkrik();
        s.zoom = antara(1.5, 1.06, naik(t, 0, 380)) + naik(t, 560, 420) * 0.62; s.panggung = 1 - naik(t, 200, 700) * 0.75;
        yield;
      }
    };
    const m0 = T; ui.fade = 1; const buka = fadeTo(0, 40), kaki = jalan(akhir);
    for (;;) {
      buka.next(); if (kaki.next().done) break;
      const t = T - m0;
      if (t === 330) { teks(S.kalimat, { n: 0.12, col: '#a9c4ea' }); ramai.atur(0.02, 400, 9); }
      if (t > 420 && t <= 780) s.teks.n = 0.12 + naik(t, 420, 360) * 0.88;
      if (t === 780) { s.teks.n = null; s.teks.t = T - 30; sfx.masuk(); }
      if (t === 930) hapus();
      if (t === 952) teks(S.ternyata);
      if (t === 1110) hapus();
      yield;
    }
    s.teks = null; ramai.atur(0.006, 300, 1);
    // 6. dari belakang, menyusuri parkiran basemen
    yield* fadeTo(1, 18); ganti('basemen'); s.maju = 0; s.lk = 0; s.zP = 1.12; suasana('basemen', 1); yield* fadeTo(0, 30); teks(S.ayun);
    for (let i = 0; i < 820; i++) {
      s.maju += 0.0044; s.lk += 0.115; s.zP = 1.12 + naik(i, 60, 760) * 2.7 + i * 0.0004;
      if (i % 35 === 0) { langkah(); const v = Math.max(0.01, 0.05 - i / 20000); setTimeout(() => noise(0.09, v, 520, 'bandpass'), 190); setTimeout(() => noise(0.09, v * 0.5, 460, 'bandpass'), 400); }
      if (i === 240) hapus(); if (i === 420) teks(S.indah); if (i === 690) hapus();
      if (i > 560) { const p = Math.floor((i - 560) / 34) * 1.6 * 0.5; if (p !== s.padam) { s.padam = p; tone(70, 0.12, 'square', 0.03); noise(0.04, 0.04, 900, 'bandpass'); } }
      if (i === 740) lagu(null);
      if (i > 750) ui.fade = (i - 750) / 70;
      yield;
    }
  })();
  try {
    for (;;) { if (hit.B && T - s.mulai > 30) break; if (alur.next().done) break; yield; }
  } finally {
    ramai.tutup(); suasana(null, 1); pasangGema(false); lagu(null); ui.fade = 1; ui.fadeCol = '#07060c'; setLatar(() => {}); resolusi(1);
  }
  yield* wait(20);
}
