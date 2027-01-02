// Prolog, bab 10, dan bab 11. Kalimatnya ada di cerita.js.
'use strict';

// ---------- Buku catatan: dipakai di prolog dan bab 14 ----------
function gambarBuku(c, st) {
  dgrad2(c, 0, 0, W, H, '#4a2f3c', '#1d1322');
  for (let y = 10; y < H; y += 22) R(c, 0, y, W, 1, 'rgba(20,10,20,.25)');
  glow(c, 330, 10, 230, '#ffb868', 0.42);
  R(c, 46, 16, 300, 144, 'rgba(12,6,16,.4)'); R(c, 42, 12, 300, 144, '#f8eedb'); R(c, 42, 12, 300, 3, '#fffaf0'); R(c, 42, 153, 300, 3, '#d3c2ab');
  R(c, 56, 12, 1, 144, '#e0a39a');
  for (let y = 38; y < 152; y += 13) R(c, 42, y, 300, 1, '#d9cdbd');
  for (let y = 22; y < 152; y += 13) { pc(c, 48, y, 2, '#3a2632'); R(c, 38, y - 1, 9, 2, '#b8b2c0'); }
  txt(c, st.tgl, 334, 20, '#a08a86', { al: 'r' }); if (st.judul) txt(c, st.judul, 64, 20, '#a5504f');
  let y = 42, ux = 0, uy = 0;
  for (const b of st.baris) {
    let sisa = b.n; for (const l of b.l) { const s = l.slice(0, Math.max(0, Math.floor(sisa))); txt(c, s, 64, y, b.lama ? '#8d7f86' : '#33283f'); if (sisa > 0) { ux = 66 + textW(s); uy = y + 6; } sisa -= l.length; y += 13; }
  }
  if (st.nulis) { const g0 = Math.sin(T * 0.9); for (let i = 0; i < 26; i++) R(c, ux + i * 0.7 + g0, uy - i * 1.1, 3, 2, i < 4 ? '#2a2036' : i > 22 ? '#d2566a' : '#e0954a'); }
  if (st.balik > 0) { const k = st.balik; R(c, 42 + 300 * (1 - k), 12, 300 * k, 144, '#efe2cc'); R(c, 42 + 300 * (1 - k), 12, 5, 144, 'rgba(60,30,40,.25)'); }
}
function* tulis(st, s, cepat) {
  const b = { l: wrap(s, 264), n: 0 }, n = b.l.join('').length;
  st.baris.push(b); st.nulis = true;
  while (b.n < n) { b.n += cepat || 0.42; if (T % 7 === 0) noise(0.05, 0.02, 2600, 'bandpass'); yield; }
  b.n = n + 1; st.nulis = false; yield* wait(26);
}

// ---------- PROLOG ----------
function* prolog() {
  const S = CERITA.prolog, st = { tgl: S.tgl, baris: [] };
  yield* pembuka();
  lagu('malam'); suasana('kamar', 2);
  yield* dialog(S.buka);
  setLatar(c => gambarBuku(c, st));
  yield* fadeTo(0, 60);
  for (const h of S.hari) {
    yield* wait(20);
    const p = yield* choose(h, 162);
    yield* tulis(st, typeof h[p] === 'string' ? h[p] : h[p].t);
  }
  yield* wait(30);
  yield* dialog(S.tutup);
  yield* fadeTo(1, 60);
}

// ---------- BAB 10: tenang sebentar ----------
// Orang yang warnanya makin pudar. r: 0 = utuh, 1 = hampir abu
function drawPudar(c, f, x, y, dir, pose, ph, r) {
  drawP(c, f, x, y, dir, pose, ph);
  if (r <= 0) return;
  c.save(); c.translate(Math.round(x), Math.round(y) - 55); if (dir < 0) c.scale(-1, 1);
  c.globalAlpha = r * 0.78; c.drawImage(satuWarna(person(f, pose, ph == null || ph < 0 ? -1 : ph & 7), '#3b3850'), -22, 0); c.restore();
}
function gelembung(c, s, x, y, me) {
  const w = textW(s) + 12; x = clamp(Math.round(x - w / 2), 4, W - w - 4);
  panel(c, x, y, w, 15, me ? '#3f8380' : '#4a3a5c', me ? '#5fa39c' : '#5d4a72'); txt(c, s, x + 6, y + 4, '#fff4dc');
}
function* bab10() {
  const S = CERITA.bab10, r = rng(6);
  const st = { tenang: 0.4, redup: 0, hari: '', chat: null, turun: 0, kata: 0 }, h = { x: 64 }, d = { x: 420, dir: -1, ph: -1, pose: 'jalan' };
  const gema = Array.from({ length: 16 }, (_, i) => ({ s: CERITA.kata[i % 3], x: 20 + r() * 340, y: 28 + r() * 84, f: r() * 6 }));
  lagu('sepi'); suasana('toko', 1.5);
  yield* dialog(S.buka);
  yield* cutsceneBelajar(); yield* wait(30); yield* dialog(S.sesudahBelajar); lagu('sepi'); suasana('kamar', 1.5);
  setLatar(c => {
    c.drawImage(kamarSiang(), 0, 0);
    for (const x of [154, 194]) dgrad2(c, x, 30, x === 154 ? 37 : 36, 58, '#1a2350', '#6a5a8c'); // langit malam di jendela
    for (let i = 0; i < 14; i++) R(c, 157 + (i * 29) % 70, 33 + (i * 17) % 34, 1, 1, '#fff'); R(c, 191, 30, 3, 58, '#8c5a50'); R(c, 154, 58, 76, 2, '#8c5a50');
    c.globalAlpha = 0.72 - st.tenang * 0.16; R(c, 0, 0, W, H, '#12132f'); c.globalAlpha = 1;
    glow(c, 344, 90, 130, '#ffc070', 0.3 + st.tenang * 0.25); glow(c, 88, 120, 110, '#ffb070', st.tenang * 0.35);
    // kata-kata itu, makin jelas kalau tidak tenang
    const k = clamp(1 - st.tenang * 1.35, 0, 1) * (st.gema == null ? 1 : st.gema);
    for (const q of gema) { c.globalAlpha = k * (0.35 + 0.35 * Math.sin(T / 23 + q.f)); txt(c, q.s, q.x + Math.sin(T / 40 + q.f) * 3, q.y, '#d2566a', { al: 'c' }); } c.globalAlpha = 1;
    drawP(c, AKU, h.x, 152, 1, st.chat ? 'duduk' : 'duduk2', -1);
    if (d.x < 405) { if (d.pose === 'jalan') shadow(c, d.x, GY + 9, 20); drawPudar(c, DIA, d.x, d.pose === 'jalan' ? GY + 8 : 152, d.dir, d.pose, d.ph, st.redup); }
    if (st.b1) gelembung(c, st.b1, h.x + 6, 62, true); if (st.b2) gelembung(c, st.b2, d.x + 14, 82, false);
    if (st.hari) { panel(c, 10, 8, textW(st.hari) + 14, 15, '#1b1526', '#8d7596'); txt(c, st.hari, 17, 12, '#ffe9c2'); }
    panel(c, 268, 8, 106, 15, '#1b1526', '#8d7596'); txt(c, S.tenang, 274, 12, '#ffe9c2'); R(c, 314, 13, 54, 5, '#3a3048'); R(c, 314, 13, 54 * st.tenang, 5, st.tenang > 0.5 ? '#8fd0c4' : '#d2566a');
    if (st.chat) { panel(c, 192, 30, 176, 118, '#1d1830', '#43385f'); gambarChat(c, st.chat, 204, 36, 152, 142); }
  }, () => { if (st.turun) { st.tenang = Math.max(0.03, st.tenang - st.turun); if (st.tenang < 0.3 && T % 66 === 0) sfx.jantung(); } });
  const kamarMalam = scene;
  for (const m of S.malam) {
    if (m === S.malam[2]) { yield* cutsceneInsomnia(); scene = kamarMalam; lagu('sepi'); suasana('kamar', 1); }
    st.hari = m.hari; st.turun = 0.0045; d.x = 420; d.pose = 'jalan'; d.dir = -1;
    yield* fadeTo(0, 45);
    yield* wait(60);
    yield* dialog(m.sendiri);
    if (m.pilih) yield* choose(m.pilih, 162);
    st.chat = { list: [] }; yield* obrolan(st.chat, m.chat); st.chat = null;
    while (d.x > 112) { gerak(d, -1.7); yield; } gerak(d, 0); d.dir = -1; d.pose = 'duduk2'; d.x = 106;
    st.turun = 0;
    const a = st.tenang, b = st.redup;
    yield* tahan(S.tahan, m.laju, v => { st.tenang = a + (1 - a) * v; st.redup = b + (m.redup - b) * v; if (held.A && T % 30 === 0) tone(hz(CHORD[(T / 120 | 0) % 4][T / 30 % 3 | 0] + 12), 1.4, 'sine', 0.06); });
    yield* dialog(m.tenang);
    d.pose = 'jalan'; d.x = 118; d.dir = 1; while (d.x < 262) { gerak(d, 0.9); yield; } gerak(d, 0); d.dir = -1;
    yield* dialog(m.pulang);
    st.turun = 0.006; d.dir = 1; while (d.x < 412) { gerak(d, 1); yield; }
    yield* wait(50);
    yield* fadeTo(1, 40);
  }
  // Bertanya lagi dan lagi. Naiknya makin sedikit, turunnya makin cepat.
  st.hari = ''; d.x = 106; d.pose = 'duduk2'; d.dir = -1; st.tenang = 0.3; st.turun = 0.002; st.gema = 0.5;
  yield* fadeTo(0, 45);
  for (let i = 0; i < S.tanya.length; i++) {
    ui.hint = S.tanyaHint; while (!hit.A) yield; ui.hint = null; yield;
    st.b1 = S.tanya[i][0]; sfx.kirim(); yield* wait(44 + i * 6);
    st.b2 = S.tanya[i][1]; sfx.blip(true);
    const naik = [0.5, 0.36, 0.24, 0.14, 0.06, 0][i]; for (let k = 0; k < 24; k++) { st.tenang = Math.min(1, st.tenang + naik / 24); st.redup = Math.min(1, st.redup + 0.0012); yield; }
    st.turun = 0.002 + i * 0.0013; yield* wait(46); st.b1 = st.b2 = null; yield* wait(20);
  }
  yield* wait(40);
  yield* dialog(S.tutup);
  yield* fadeTo(1, 70);
}

// ---------- BAB 11: tarik ulur ----------
function gambarBenang(c, q) {
  c.drawImage(latarBatin().sky, 0, 0); R(c, 0, GY, W, H - GY, '#1a1030'); R(c, 0, GY, W, 1, '#6c4488');
  const L = q.geser || 0; for (let x = -((L % 34) + 34) % 34; x < W; x += 34) R(c, x, GY + 14, 16, 1, '#3a2458'); for (let x = -((L * 1.6 % 52) + 52) % 52; x < W; x += 52) R(c, x, GY + 38, 26, 1, '#33204e');
  const a = q.a, d = q.d;
  glow(c, a.x, GY - 24, 70, '#e0607a', 0.16);
  if (q.serat > 0) { // benang di antara keduanya
    const x0 = a.x + 9, x1 = d.x - 9, y0 = GY - 22, kendur = (1 - q.tegang) * 26 + 2, n = Math.abs(x1 - x0);
    for (let s = 0; s < q.serat; s++) for (let i = 0; i <= n; i++) { const u = i / n; R(c, x0 + (x1 - x0) * u, y0 + Math.sin(u * Math.PI) * kendur + Math.sin(u * 40 + s * 2) * 0.8 + s - q.serat / 2 + (q.tegang > 0.8 ? Math.sin(T * 1.9 + u * 9) : 0), 1, 1, s % 2 ? '#d2566a' : '#f08a8a'); }
  }
  for (const f of q.fx.fx) R(c, f.x, f.y, 3, 1, f.col);
  shadow(c, a.x, GY + 1, 20); drawP(c, AKU, a.x, GY, a.dir, a.pose || 'jalan', a.ph);
  if (d.x < W + 30) { shadow(c, d.x, GY + 1, 20); drawPudar(c, DIA, d.x, GY, d.dir, 'jalan', d.ph, 0.6); }
}
// Yang dipilih muncul dulu, lalu hurufnya berubah jadi kalimat lain sebelum terkirim
function* kirimBeda(st, hati, keluar) {
  const m = { d: 'aku', t: hati }; st.list.push(m); st.geser = 14; st.turun = true; yield* wait(50);
  const n = Math.max(hati.length, keluar.length), acak = rng(hati.length);
  const urut = Array.from({ length: n }, () => acak());
  for (let k = 0; k <= 46; k++) {
    if (k % 3 === 0) { m.t = Array.from({ length: n }, (_, i) => urut[i] < k / 46 ? keluar[i] || '' : hati[i] || '').join(''); m.l = null; if (k % 9 === 0) sfx.coret(); }
    yield;
  }
  m.t = keluar; m.l = null; sfx.kirim(); yield* wait(40);
}
function* bab11() {
  const S = CERITA.bab11;
  lagu('sepi'); suasana('kamar', 1.5);
  yield* dialog(S.buka);
  const st = { list: [], kenal: 1, judul: '9 Des 2026' };
  setLatar(c => { gambarTerbelah(c, st); if (st.tengah) st.tengah.forEach((s, i) => txt(c, s, W / 2, 78 + i * 14, i ? '#a08bb0' : '#ffe9c2', { al: 'c' })); });
  yield* fadeTo(0, 50);
  for (const q of S.beda) {
    const p = yield* choose(q.hati, 164);
    yield* kirimBeda(st, q.hati[p], q.keluar);
    for (const b of q.balas) yield* kirim(st, 'dia', b);
  }
  yield* wait(40); yield* fadeTo(1, 50);
  yield* dialog(S.sepuluh); yield* dialog(S.sebelas);
  // Dorong, tarik, dorong lagi. Tiap kali, benangnya menipis.
  lagu('tegang'); suasana('hampa', 1);
  const terbelah = scene, q = { a: { x: 130, dir: 1, ph: -1 }, d: { x: 254, dir: -1, ph: -1 }, serat: 7, tegang: 0.4, fx: { fx: [] } };
  let sasar = 0.4, dx = 254;
  const benang = { draw: c => gambarBenang(c, q), update() { tickFx(q.fx); q.tegang += (sasar - q.tegang) * 0.12; q.d.x += (dx - q.d.x) * 0.08; } };
  scene = benang; yield* fadeTo(0, 50);
  for (let i = 0; i < 12; i++) {
    const dorong = i % 2 === 0, k = dorong ? 'L' : 'R';
    ui.hint = dorong ? S.dorong : S.tarik;
    while (!hit[k]) yield;
    q.a.dir = dorong ? -1 : 1; sasar = 1; dx = dorong ? 268 + i * 2 : 238 + i * 2; ui.shake = 8; dorong ? sfx.coret() : sfx.duk();
    if (i % 2) { q.serat = Math.max(1, q.serat - 1); for (let n = 0; n < 9; n++) q.fx.fx.push({ x: 150 + Math.random() * 90, y: GY - 20, vx: Math.random() - 0.5, vy: Math.random() * 0.7, n: 60, col: '#d2566a' }); }
    for (let n = 0; n < 16; n++) { q.a.x += dorong ? -0.5 : 0.5; yield; } sasar = 0.45;
    yield* wait(Math.max(4, 20 - i));
  }
  ui.hint = null; yield* wait(30);
  yield* dialog(S.tarikTutup);
  yield* fadeTo(1, 40);
  // Memblokir, lalu menunggu
  lagu(null); suasana('kamar', 1); scene = terbelah; st.judul = '11 Des 2026';
  yield* fadeTo(0, 40);
  yield* tahan(S.blokir, 2.4, v => { st.kenal = 1 - v; });
  sfx.duk(); st.list = []; st.tengah = [S.diblokir]; yield* wait(60);
  for (let i = 0; i < S.jam.length; i++) {
    st.judul = S.jam[i]; ui.hint = S.cek; while (!hit.A) yield; ui.hint = null; sfx.pilih();
    st.tengah = [S.diblokir, S.kosong]; yield* wait(70); st.tengah = [S.diblokir];
    if (i === 1) yield* dialog(S.menunggu);
    if (i < S.jam.length - 1) for (let n = 0; n < 50; n++) { if (n % 25 === 0) sfx.geser(); yield; }
  }
  ui.hint = S.buka2; while (!hit.A) yield; ui.hint = null; st.tengah = null; st.kenal = 1; st.judul = '12 Des 2026'; sfx.pilih(); yield* wait(30);
  yield* obrolan(st, S.pagi);
  yield* wait(60); yield* fadeTo(1, 60);
  yield* cutsceneDiam(); lagu('batin'); suasana('hampa', 1);
  // Benangnya putus, dan mengejar tidak memperpendek jarak
  Object.assign(q, { serat: 1, geser: 0 }); q.a.x = 130; q.a.dir = 1; dx = q.d.x = 254; sasar = 0.9; scene = benang;
  yield* fadeTo(0, 50); yield* wait(50);
  sfx.pecah(); q.serat = 0; for (let n = 0; n < 26; n++) q.fx.fx.push({ x: 142 + n * 4, y: GY - 22, vx: (Math.random() - 0.5) * 0.4, vy: 0.2 + Math.random() * 0.3, n: 80, col: n % 2 ? '#d2566a' : '#f08a8a' });
  yield* wait(70); q.d.dir = 1;
  ui.hint = S.kejar; let lari = 0;
  while (lari < 330) {
    gerak(q.d, 0.0001); q.d.w += 0.12; q.d.ph = Math.floor(q.d.w) & 7;
    if (held.R) { lari++; q.geser += 1.6; q.a.dir = 1; q.a.w = (q.a.w || 0) + 0.24; q.a.ph = Math.floor(q.a.w) & 7; dx = 262 + lari * 0.3; if (T % 16 === 0) noise(0.05, 0.04, 700, 'lowpass'); if (lari > 90) ui.hint = null; } else { q.a.ph = -1; dx += 0.15; }
    yield;
  }
  q.a.ph = -1; for (let n = 0; n < 110; n++) { dx += 1; q.d.w += 0.12; q.d.ph = Math.floor(q.d.w) & 7; yield; }
  yield* dialog(S.kejarTutup);
  yield* fadeTo(1, 80);
}

