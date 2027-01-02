// Waktu yang diputar ulang: pembuka, bab 12, dan ending dengan lagunya.
'use strict';

// Layar rusak: gambar dipotong-potong dan digeser. k 0..1
let _gg = null;
function gangguan(c, k) {
  if (k <= 0.01) return;
  if (!_gg) _gg = mk(W, H);
  const [cn, x] = _gg; x.globalCompositeOperation = 'copy'; x.drawImage(cv, 0, 0, W, H); x.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 10; i++) { const y = Math.random() * H, h = 2 + Math.random() * 16, dx = (Math.random() - 0.5) * 60 * k; c.globalAlpha = 0.9; c.drawImage(cn, 0, y, W, h, dx, y, W, h); }
  c.globalAlpha = 0.16 * k; for (let i = 0; i < 6; i++) R(c, 0, Math.random() * H, W, 1 + Math.random() * 3, Math.random() < 0.5 ? '#d2566a' : '#8fd0c4');
  c.globalAlpha = 0.2 * k; for (let y = T % 3; y < H; y += 3) R(c, 0, y, W, 1, '#000'); c.globalAlpha = 1;
}
function gambarMalam(c, t, s) { // mejaku, 03.50
  dgrad2(c, 0, 0, W, H, '#12162f', '#0a0916');
  const z = 1.02 + t / 9000; c.save(); c.translate(192, 100); c.scale(z, z); c.translate(-192, -100);
  // jendela dan kota
  R(c, 34, 26, 118, 82, '#0b0a18'); dgrad2(c, 38, 30, 110, 74, '#141a40', '#3a2f5c'); for (let i = 0; i < 26; i++) { const r = Math.sin(i * 91.7) * 0.5 + 0.5; c.globalAlpha = 0.4 + 0.5 * Math.sin(t / 30 + i); R(c, 40 + r * 106, 32 + (i * 13) % 42, 0.9, 0.9, '#fff'); } c.globalAlpha = 1;
  for (let x = 38, i = 0; x < 146; x += 11, i++) { const h = 12 + (i * 7) % 19; R(c, x, 104 - h, 10, h, '#10102a'); if (i % 2) R(c, x + 3, 108 - h, 2, 2, '#ffc878'); } R(c, 92, 30, 2, 74, '#0b0a18');
  // meja, lampu, buku
  R(c, 0, 146, W, 80, '#2a1c28'); R(c, 0, 146, W, 2, '#5a3f48'); glow(c, 300, 110, 130, '#ffb868', 0.42);
  R(c, 326, 84, 3, 62, '#15121f'); c.fillStyle = '#b5703a'; c.beginPath(); c.moveTo(286, 92); c.lineTo(306, 74); c.lineTo(332, 80); c.lineTo(326, 98); c.fill(); R(c, 312, 143, 32, 4, '#15121f');
  c.fillStyle = '#f0e4cc'; c.beginPath(); c.moveTo(240, 158); c.lineTo(318, 158); c.lineTo(334, 176); c.lineTo(230, 176); c.fill(); c.strokeStyle = '#b9a68c'; c.lineWidth = 0.7; c.beginPath(); c.moveTo(280, 158); c.lineTo(282, 176); c.stroke();
  // aku dari belakang, diterangi hp
  glow(c, 166, 124, 90, '#8fc4f0', 0.4 * (s.layar == null ? 1 : s.layar)); terang(c, punggung(AKU, 0), 92, 68, 1.9, { gelap: 0.6, malam: '#0c0f2c', kanan: 0.75, kiri: 0.55, warna: '#ffb868', warnaKiri: '#8fc4f0', tebal: 1 });
  c.restore();
}
const KILAS = [c => c.drawImage(tempat('kampus'), 0, 0), c => { dgrad2(c, 0, 0, W, H, '#1a1f3c', '#0a0a18'); c.drawImage(muka(AKU, { mood: 'sedih', air: 1 }), 107, 14); }, c => { dgrad2(c, 0, 0, W, H, '#3a2560', '#120a20'); for (let i = 0; i < 20; i++) txt(c, CERITA.kata[i % 3], (i * 97) % W, (i * 41) % H, '#d2566a', { al: 'c', sc: 1 + i % 2 }); }, c => { taruh(c, pantulanToko(), 0, 0); c.drawImage(muka(AKU, { mood: 'senyum' }), 50, 30, 128, 150); c.drawImage(muka(DIA, { mood: 'tawa' }), 206, 30, 128, 150); }, c => { dgrad2(c, 0, 0, W, H, '#f0a070', '#8a5078'); c.drawImage(muka(DIA, { mood: 'kaget' }), 107, 14); }, c => { c.drawImage(panggung(), 0, 0); }, c => { const L = jalanMalam(c, 300, 0, { px: 180 }); boncengan(c, 180, 184, 1.1, 0, L, { dia: 1, laju: 1, putar: 0 }); }, c => { c.drawImage(kamar('aku', true), 0, 0, 110, H, 0, 0, W / 2, H); c.drawImage(kamar('dia', true), 0, 0, 110, H, W / 2, 0, W / 2, H); }, c => c.drawImage(tempat('jepang'), 0, 0), c => c.drawImage(tempat('gunung'), 0, 0), c => c.drawImage(latarKelabu().sky, 0, 0), c => { dgrad2(c, 0, 0, W, H, '#141a3a', '#3b3f72'); txt(c, '07:30', W / 2, 92, '#ffe9c2', { al: 'c', sc: 4 }); }, c => { R(c, 0, 0, W, H, '#f8eedb'); }];
const _kilas = [];
function kilas(i) { if (!_kilas[i]) { const [cn, c] = mk(W, H); KILAS[i](c); _kilas[i] = cn; } return _kilas[i]; }

// Malam terakhir: mengetik pesan yang tidak jadi dikirim, lalu memutar balik waktu
function* pembuka() {
  const S = CERITA.ulang, s = { shot: 'malam', ketik: '', jam: S.jam, rusak: 0, maju: 0 };
  latarPulang(); bagianMotor(); yield; for (let i = 0; i < KILAS.length; i++) { kilas(i); yield; }
  s.tutup = () => { lagu(null); suasana(null, 1); }; let siap = false;
  yield* sinema(s, {
    malam(c, t, s) {
      gambarMalam(c, t, s);
      if (s.hp) { const w = 128, y = 40; panel(c, 214, y, w, 40, '#1b1a30', '#4a4468'); txt(c, 'Dia', 222, y + 6, '#f3c677'); txt(c, s.ketik + (T % 40 < 22 ? '|' : ''), 222, y + 23, '#fff4dc'); }
      txt(c, s.jam, 192, 34, '#dfe6ff', { al: 'c', sc: 2, sh: '#0a0916' }); gangguan(c, s.rusak);
    },
    putar(c, t, s) { const n = clamp(Math.floor(s.maju), 0, KILAS.length - 1), k = s.maju % 1; c.drawImage(kilas(n), -10 - k * 14, -6 - k * 8, W + 20 + k * 28, H + 12 + k * 16); c.globalAlpha = 0.3; R(c, 0, 0, W, H, '#1a1a4a'); c.globalAlpha = 1; for (let i = 0; i < 3; i++) { const y = (T * 5 + i * 80) % 240 - 12; c.globalAlpha = 0.22; R(c, 0, y, W, 9, '#fff'); } c.globalAlpha = 1; gangguan(c, 0.35 + s.rusak * 0.6); txt(c, '<< ULANG', 26, 32, '#fff', { sc: 1, sh: '#000' }); txt(c, S.tanggal[n], W - 24, 32, '#fff', { al: 'r', sc: 2, sh: '#000' }); }
  }, function* () {
    suasana('kamar', 1.5); yield* fadeTo(0, 80); yield* wait(30); yield* teksLalu(s, S.teks[0], 130);
    s.hp = 1;
    for (const p of S.pesan) { for (let i = 1; i <= p.length; i++) { s.ketik = p.slice(0, i); sfx.blip(); yield* wait(6); } yield* wait(46); for (let i = p.length; i >= 0; i--) { s.ketik = p.slice(0, i); if (i % 2) noise(0.02, 0.03, 2000, 'bandpass'); yield* wait(3); } yield* wait(22); }
    s.hp = 0; yield* teksLalu(s, S.teks[1], 110); yield* teksLalu(s, S.teks[2], 110);
    // jamnya macet, lalu pemain memutar balik
    s.rusak = 0.5; sfx.coret(); yield* wait(12); s.rusak = 0; yield* wait(30); s.rusak = 0.8; dentum(); yield* wait(10); s.rusak = 0.12; s.jam = '03.49'; tone(880, 0.05, 'square', 0.02); yield* wait(40); s.jam = '03.48'; tone(880, 0.05, 'square', 0.02); yield* wait(30);
    ui.hint = S.tombol; let v = 0; redamSuasana(0.3); lagu('ulang');
    while (v < 1) { v = clamp(v + (held.L || held.A ? 1 / 90 : -1 / 60), 0, 1); s.rusak = 0.12 + v * 0.8; if (v > 0 && T % 9 === 0) { const m = 230 - Math.floor(v * 90); s.jam = String(Math.floor(m / 60)).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0'); tone(900 + v * 500, 0.03, 'square', 0.015); } yield; } ui.hint = null;
    hisap(0.9); s.ganti('putar'); s.rusak = 1;
    while (s.maju < KILAS.length - 0.02) { const u = s.maju / KILAS.length; const l = 0.035 + 0.05 * Math.sin(u * Math.PI); const n0 = Math.floor(s.maju); s.maju += l; s.rusak = Math.max(0, s.rusak - 0.03); if (Math.floor(s.maju) !== n0) { s.rusak = 0.7; noise(0.1, 0.08, 900 + n0 * 200, 'bandpass'); tone(hz(84 - n0 * 2), 0.12, 'triangle', 0.05); } yield; }
    lagu(null); ui.fadeCol = '#f8eedb'; yield* fadeTo(1, 24); siap = true; yield* wait(20);
  }, { akhir: '#07060c' });
}

// ---------- BAB 12: kalau waktu bisa diulang ----------
function gambarPintu(c, x, y, p, nyala) {
  glow(c, x, y - 34, 60, nyala ? '#ffd9a0' : '#9fb4ff', 0.45 + 0.1 * Math.sin(T / 20 + x)); R(c, x - 20, y - 74, 40, 74, '#1b1230'); R(c, x - 19, y - 73, 38, 73, nyala ? '#f3c677' : '#8fa6e8'); R(c, x - 16, y - 70, 32, 70, nyala ? '#ffe9c2' : '#1a2350');
  if (!nyala) for (let i = 0; i < 9; i++) { c.globalAlpha = 0.3 + 0.3 * Math.sin(T / 7 + i * 2); R(c, x - 16, y - 68 + i * 7.6, 32, 1, '#8fd0ff'); } c.globalAlpha = 1;
}
function* napas(st, S) { // bernapas sendiri: tahan untuk menarik, lepas untuk membuang
  for (let i = 0; i < 3; i++) {
    ui.hint = S.tarik; while (held.A) yield; let k = 0;
    while (k < 1) { if (held.A) { k += 1 / 190; if (T % 40 === 0) alun(hz(64 + i * 3 + k * 5), 1.6, 0.03, 'sine', 0.8); } else k = Math.max(0, k - 1 / 120); st.napas = k; yield; }
    ui.hint = S.buang; while (held.A) yield; const a = st.tenang;
    for (let n = 0; n < 240; n++) { st.napas = 1 - n / 240; st.tenang = a + (0.3 * n / 240); if (n === 0) noise(1.2, 0.03, 700, 'lowpass'); yield; } ui.hint = null;
  }
  st.napas = null;
}
function* bab12() {
  const S = CERITA.bab12, L = 1180, r = rng(8);
  yield* cutsceneAlbum(); yield* cutsceneSimulasi();
  lagu('ulang'); suasana('hampa', 1.5);
  yield* dialog(S.buka);
  const [lt, lc] = mk(L, H); lantaiBatin(lc, 0, L, GY, r);
  const pintu = S.pintu.map((p, i) => ({ p, x: [860, 560, 260][i], beres: false }));
  const w = dunia({ len: L }); Object.assign(w.hero, { x: 1110, dir: -1 });
  const serpih = Array.from({ length: 60 }, () => [r() * L, r() * 140, r() * 6, 0.4 + r()]);
  let rusak = 0;
  const lorong = { draw: c => {
    const b = latarBatin(); c.drawImage(b.sky, 0, 0); c.globalAlpha = 0.55; R(c, 0, 0, W, H, '#101a4a'); c.globalAlpha = 1; c.drawImage(b.far, -Math.round(w.cam * 0.3), 0);
    c.save(); c.translate(-Math.round(w.cam), 0); c.drawImage(lt, 0, 0);
    for (const q of serpih) { const y = (q[1] - T * 0.12 * q[3] % 140 + 280) % 140; c.globalAlpha = 0.5 + 0.4 * Math.sin(T / 30 + q[2]); R(c, q[0], y, 1, 3, '#9fc4ff'); } c.globalAlpha = 1;
    for (const q of pintu) { gambarPintu(c, q.x, GY, q.p, q.beres); txt(c, q.p.tgl, q.x, GY - 88, q.beres ? '#ffe0a0' : '#bcd0ff', { al: 'c' }); }
    shadow(c, w.hero.x, GY + 1, 20); drawP(c, AKU, w.hero.x, GY, w.hero.dir, 'jalan', w.hero.ph); c.globalAlpha = 0.2; for (let i = 1; i < 4; i++) drawP(c, AKU, w.hero.x + i * 9 * -w.hero.dir * (w.hero.ph < 0 ? 0 : 1), GY, w.hero.dir, 'jalan', w.hero.ph, { sil: '#8fa6e8' }); c.globalAlpha = 1; c.restore();
    const u = clamp((w.hero.x - 100) / 1010, 0, 1), hr = Math.floor(28 - (1 - u) * 50), bl = hr > 0 ? [hr, 'Des'] : [30 + hr, 'Nov']; panel(c, W / 2 - 44, 8, 88, 18, '#0e1230', '#6a7fc8'); txt(c, String(bl[0]).padStart(2, '0') + ' ' + bl[1] + ' 2026', W / 2, 13, '#cfe0ff', { al: 'c' });
    gangguan(c, rusak);
  }, update() { kamera(w); if (rusak > 0) rusak = Math.max(0, rusak - 0.04); if (w.hero.ph >= 0 && T % 11 === 0) { rusak = Math.max(rusak, 0.1); tone(700 + Math.random() * 500, 0.03, 'square', 0.007); } } };
  scene = lorong; kamera(w, true); yield* fadeTo(0, 60);
  for (let i = 0; i < pintu.length; i++) {
    const q = pintu[i], P = q.p; ui.hint = S.jalan;
    while (w.hero.x > q.x + 4) { gerak(w.hero, held.L ? -1.5 : held.R && w.hero.x < L - 40 ? 1 : 0); yield; } ui.hint = null; gerak(w.hero, 0); rusak = 1; hisap(0.5); yield* wait(28); ui.fadeCol = '#cfe0ff'; yield* fadeTo(1, 16);
    yield* [ulangChat, ulangMalam, ulangSiang][i](S, P);
    q.beres = true; scene = lorong; rusak = 0.8; lagu('ulang'); suasana('hampa', 1); ui.fadeCol = '#07060c'; yield* fadeTo(0, 40);
  }
  yield* dialog(S.data);
  ui.hint = S.jalan; while (w.hero.x > 40) { gerak(w.hero, held.L ? -1.5 : 0); yield; } ui.hint = null; gerak(w.hero, 0); hisap(0.8); rusak = 1; yield* wait(30); ui.fadeCol = '#cfe0ff'; yield* fadeTo(1, 24);
  yield* lepasLampu(S);
}
const tulisUlang = c => { txt(c, '<< ULANG', 118, 34, '#8fa6e8'); };
function* ulangChat(S, P) {
  lagu('sepi'); suasana('kamar', 1); const st = { list: [], judul: P.tgl, kenal: 0.55 }; let pesan = null;
  setLatar(c => { gambarTerbelah(c, st); tulisUlang(c); if (pesan) txt(c, pesan, W / 2, 148, '#8fa6e8', { al: 'c' }); });
  ui.fadeCol = '#cfe0ff'; yield* fadeTo(0, 40); yield* dialog([['', P.dulu]]);
  yield* choose(P.pilih, 164); for (const k of P.kirim) yield* kirim(st, 'aku', k);
  // mengetik lama, lalu tidak ada apa-apa
  st.ketik = 1; yield* wait(230); st.ketik = null; sfx.coret(); for (let i = 0; i < 30; i++) { st.kenal = 0.55 * (1 - i / 30); yield; } pesan = S.kosong; yield* wait(120); yield* fadeTo(1, 40, '#07060c');
}
function* ulangMalam(S, P) {
  lagu('sepi'); suasana('kamar', 1); const st = { tenang: 0.06, chat: null, napas: null }, r = rng(6), gema1 = Array.from({ length: 16 }, (_, i) => ({ s: CERITA.kata[i % 3], x: 20 + r() * 340, y: 28 + r() * 84, f: r() * 6 }));
  setLatar(c => {
    c.drawImage(kamarSiang(), 0, 0); for (const x of [154, 194]) dgrad2(c, x, 30, x === 154 ? 37 : 36, 58, '#1a2350', '#6a5a8c'); c.globalAlpha = 0.72 - st.tenang * 0.2; R(c, 0, 0, W, H, '#12132f'); c.globalAlpha = 1; glow(c, 344, 90, 130, '#ffc070', 0.3 + st.tenang * 0.25); glow(c, 88, 120, 110, '#ffb070', st.tenang * 0.35);
    const k = clamp(1 - st.tenang * 1.1, 0, 1); for (const q of gema1) { c.globalAlpha = k * (0.35 + 0.35 * Math.sin(T / 23 + q.f)); txt(c, q.s, q.x + Math.sin(T / 40 + q.f) * 3, q.y, '#d2566a', { al: 'c' }); } c.globalAlpha = 1;
    drawP(c, AKU, 64, 152, 1, st.chat ? 'duduk' : 'duduk2', -1);
    panel(c, 10, 8, textW(P.tgl) + 14, 15, '#1b1526', '#8fa6e8'); txt(c, P.tgl, 17, 12, '#cfe0ff'); panel(c, 268, 8, 106, 15, '#1b1526', '#8d7596'); txt(c, CERITA.bab10.tenang, 274, 12, '#ffe9c2'); R(c, 314, 13, 54, 5, '#3a3048'); R(c, 314, 13, 54 * st.tenang, 5, st.tenang > 0.5 ? '#8fd0c4' : '#d2566a');
    if (st.chat) { panel(c, 192, 30, 176, 118, '#1d1830', '#43385f'); gambarChat(c, st.chat, 204, 36, 152, 142); }
    if (st.napas != null) { const u = 14 + halus(st.napas) * 32; c.globalAlpha = 0.25; c.fillStyle = '#bfe8ff'; c.beginPath(); c.arc(220, 92, u, 0, 7); c.fill(); c.globalAlpha = 0.9; c.strokeStyle = '#e8f6ff'; c.lineWidth = 1; c.beginPath(); c.arc(220, 92, u, 0, 7); c.stroke(); c.globalAlpha = 0.3; c.beginPath(); c.arc(220, 92, 46, 0, 7); c.stroke(); c.globalAlpha = 1; }
  });
  ui.fadeCol = '#cfe0ff'; yield* fadeTo(0, 40); yield* dialog([['', P.dulu]]); yield* choose(P.pilih, 162);
  st.chat = { list: [] }; for (const k of P.kirim) yield* kirim(st.chat, 'aku', k); yield* wait(60); st.chat = null; yield* wait(20);
  yield* napas(st, P); yield* wait(30); yield* dialog(P.sesudah); yield* fadeTo(1, 40, '#07060c');
}
function* ulangSiang(S, P) {
  lagu('sepi'); suasana('siang', 1); const d = { x: 232, k: 1 };
  setLatar(c => {
    c.drawImage(kamarSiang(), 0, 0); c.globalAlpha = 0.22; R(c, 0, 0, W, H, '#1a2350'); c.globalAlpha = 1; shadow(c, 150, GY + 9, 20); drawP(c, AKU, 150, GY + 8, 1, 'jalan', -1);
    c.globalAlpha = 0.25 + d.k * 0.6; drawP(c, DIA, d.x, GY + 8, -1, 'jalan', -1, d.k < 0.5 ? { sil: '#8fa6e8' } : null); c.globalAlpha = 1; if (d.k < 0.9) for (let i = 0; i < 22; i++) R(c, d.x - 14 + Math.random() * 28, GY - 46 + Math.random() * 54, 6, 1, i % 2 ? '#cfe0ff' : '#6a7fc8');
    panel(c, 10, 8, textW(P.tgl) + 14, 15, '#1b1526', '#8fa6e8'); txt(c, P.tgl, 17, 12, '#cfe0ff'); if (d.pesan) txt(c, d.pesan, d.x, GY - 64, '#cfe0ff', { al: 'c', sh: '#1a1430' });
  });
  ui.fadeCol = '#cfe0ff'; yield* fadeTo(0, 40); yield* dialog([['', P.dulu]]); yield* choose(P.pilih, 162); yield* dialog(P.ucap);
  yield* wait(80); for (let i = 0; i < 70; i++) { d.k = 1 - i / 70; if (i % 14 === 0) noise(0.08, 0.05, 3000, 'bandpass'); yield; } d.pesan = S.kosong; yield* wait(130); yield* fadeTo(1, 40, '#07060c');
}
// Kembali ke lampu merah di bab 3. Kali ini yang harus dilakukan: melepasnya.
function* lepasLampu(S) {
  const s = { shot: 'a', cam: 900, dia: 1, laju: 0, putar: 0, beku: 1, sisa: 3, warna: 'merah', xl: 276, zoom: 1.6 }, r = rng(2), debu = Array.from({ length: 80 }, () => [r() * W, 28 + r() * 160, r() * 6]), m = mesin();
  let v = 0; s.tutup = () => { m.tutup(); lagu(null); suasana(null, 1); }; s.tik = () => { s.cam += v; s.putar += v * 0.075; s.laju = v / 3.1; };
  yield* sinema(s, { a(c, t) {
    c.save(); c.translate(180, 128); c.scale(s.zoom, s.zoom); c.translate(-180, -128); const L = jalanMalam(c, s.cam, t, { px: 172, laju: s.laju }); L.warna = '#ffc890';
    if (s.xl < 700 && s.xl > -60) lampuMerah(c, s.xl, s.sisa, s.warna); glow(c, 236, 120, 90, s.warna === 'merah' ? '#ff5a62' : '#6af0a0', 0.25 * clamp((s.xl + 60) / 300, 0, 1)); boncengan(c, 172, 180, 1, s.beku ? 0 : t, L, s); c.restore(); garisCepat(c, s.cam, s.laju * 0.9);
    c.globalAlpha = s.beku * 0.36; R(c, 0, 0, W, H, '#3a4aa0'); for (const q of debu) { c.globalAlpha = s.beku * (0.5 + 0.5 * Math.sin(T / 40 + q[2])); c.fillStyle = '#e8f0ff'; c.fillRect(q[0], q[1], 1.2, 1.2); } c.globalAlpha = 1;
  } }, function* () {
    lagu(null); suasana('hampa', 1); yield* fadeTo(0, 70); yield* wait(30); for (const x of S.merah) { yield* teksLalu(s, x, 150); sfx.jantung(); }
    ui.hint = S.lepas; yield; while (!hit.A) { if (T % 90 === 0) sfx.jantung(); yield; } ui.hint = null; suasana('jalan', 1); m.atur(0.05, 0.6); for (let i = 0; i < 60; i++) { s.beku = 1 - i / 60; yield; } s.beku = 0;
    for (; s.sisa > 0; s.sisa -= 1 / 60) { if (Math.ceil(s.sisa) !== Math.ceil(s.sisa + 1 / 60)) tone(880, 0.05, 'square', 0.012); yield; }
    s.warna = 'hijau'; s.sisa = 30; tone(1320, 0.12, 'sine', 0.05); lagu('motor'); tulisTeks(s, S.hijau); m.atur(0.8, 0.9, 1.6);
    for (let i = 0; i < 330; i++) { v = 3.1 * naik(i, 0, 170); s.xl -= v; s.zoom = antara(1.6, 1.06, naik(i, 0, 300)); s.dia = 1 - naik(i, 90, 200); if (i === 190) hapusTeks(s); yield; }
    yield* wait(50); yield* fadeTo(1, 60);
  });
}

// ---------- BAB 14: yang akhirnya kutulis, lalu ending ----------
function* bab14() {
  const S = CERITA.bab14, P = CERITA.prolog, st = { tgl: P.tgl, baris: P.hari.map(h => ({ l: wrap(h[h.length - 1], 264), n: 999, lama: true })) };
  lagu('akhir'); suasana('kamar', 1.5);
  setLatar(c => gambarBuku(c, st));
  yield* fadeTo(0, 60);
  yield* dialog(S.buka);
  for (const h of S.halaman) {
    for (let i = 0; i <= 26; i++) { st.balik = i / 26; yield; } noise(0.2, 0.06, 1800, 'bandpass');
    st.tgl = S.tgl; st.judul = h.judul; st.baris = [];
    for (let i = 26; i >= 0; i--) { st.balik = i / 26; yield; }
    const sisa = h.isi.slice();
    while (sisa.length) { const p = yield* choose(sisa.slice(0, 3), 162); yield* tulis(st, sisa.splice(p, 1)[0], 0.6); }
    yield* wait(60);
  }
  yield* dialog(S.tutup);
  lagu(null); suasana(null, 2);
  yield* fadeTo(1, 90);
  yield* wait(40);
}

// Lirik: muncul kata per kata, di tengah bawah
function gambarLirik(c, q) {
  const kata = q.s.split(' '), u = (q.p - q.a) / (q.b - q.a), k = clamp(Math.min((q.p - q.a) / 0.35, (q.b - q.p) / 0.5), 0, 1); if (k <= 0) return;
  const sc = 4 / 3, lebar = textW(q.s) * sc; let x = W / 2 - lebar / 2;
  c.save(); c.globalAlpha = k * 0.4; const gr = c.createLinearGradient(0, 140, 0, 192); gr.addColorStop(0, 'rgba(6,4,18,0)'); gr.addColorStop(1, 'rgba(6,4,18,1)'); c.fillStyle = gr; c.fillRect(0, 140, W, 52);
  kata.forEach((w, i) => { const m = clamp((u * 1.45 - i / kata.length) * 5, 0, 1); c.globalAlpha = k * m; const wl = textW(w) * sc; c.drawImage(textImg(w, '#1a1030'), x + 1, 171 - (1 - m) * -3, wl, 8 * sc); c.drawImage(textImg(w, '#fff0cc'), x, 170 + (1 - m) * 3, wl, 8 * sc); x += wl + 4 * sc; }); c.restore();
}
// Semua kalimat yang pernah tercoret di sepanjang game, untuk dilepas jadi cahaya
function kalimatTercoret() {
  const o = [], cari = v => { if (Array.isArray(v)) v.forEach(cari); else if (v && typeof v === 'object') { if (v.kunci && v.t.length > 4) o.push(v.t); Object.values(v).forEach(cari); } };
  for (const k of ['prolog', 'bab9', 'bab10']) cari(CERITA[k]); CERITA.bab11.beda.forEach(b => o.push(...b.hati)); return [...new Set(o)];
}
const AKHIR = {
  jalan(c, t, s) {
    const z = s.zoom, p = s.p; c.save(); c.translate(180, 128); c.scale(z, z); c.translate(-180, -128);
    const L = jalanMalam(c, s.cam, t, { px: 172, laju: s.laju, fajar: s.fajar });
    if (s.xl > -60 && s.xl < 700) { lampuMerah(c, s.xl, s.sisa, s.warna); glow(c, 236, 120, 80, s.warna === 'merah' ? '#ff5a62' : '#6af0a0', 0.2); }
    // di bawah lampu, sekejap, dia masih ada di belakang
    boncengan(c, 172, 180, 1, t, L, Object.assign({}, s, { dia: s.bayang > 0 ? clamp(Math.pow(L.dekat, 1.6) * s.bayang, 0, 0.92) : 0 }));
    c.restore(); garisCepat(c, s.cam, s.laju * 0.9);
  },
  spion(c, t, s) { gambarSpion(c, t, s, (c, cx, cy, g0) => {
    const L = { gelap: 0.34, malam: '#1c1850', kiri: 0.6 + 0.4 * Math.sin(s.cam / 55), kanan: 0.5 - 0.4 * Math.sin(s.cam / 55), warna: '#ffcf8a', tebal: 2 }, a = clamp(Math.sin(s.cam / 70) * 2 - 1, 0, 1) * s.bayang;
    terang(c, mukaHelm(AKU, { mood: kedip(t, 'sedih', 40), lirik: t > 110 ? 0 : -1, air: t > 170 ? 1 : 0 }), cx - 70, cy - 54 + g0 * 2, 0.74, L); if (a > 0) { c.globalAlpha = a * 0.8; terang(c, mukaHelm(DIA, { mood: 'senyum', lirik: -1 }), cx + 14, cy - 30 + g0 * 2, 0.5, L); c.globalAlpha = 1; }
  }); },
  bukit(c, t, s) {
    const p = s.p, F = naik(p, 69.2, 5), up = s.naik * 150, HZ = 126 + up; // cakrawala
    const camp = (a, b, k) => { const f = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), x = f(a), y = f(b); return 'rgb(' + x.map((q, i) => Math.round(q + (y[i] - q) * k)).join() + ')'; };
    const gr = c.createLinearGradient(0, -150 + up, 0, HZ + 4); gr.addColorStop(0, camp('#0a0d2a', '#2f4a92', F)); gr.addColorStop(0.55, camp('#20204c', '#a87aa8', F)); gr.addColorStop(0.85, camp('#4a3560', '#ffb08a', F)); gr.addColorStop(1, camp('#7a5068', '#ffe6a8', F)); c.fillStyle = gr; c.fillRect(-4, -4, W + 8, HZ + 8);
    for (const b of s.bintang) { c.globalAlpha = b.a * (1 - F * 0.85) * (0.7 + 0.3 * Math.sin(t / b.p + b.f)); c.fillStyle = '#fff'; const y = b.y + up * 0.9; if (y < HZ - 14) c.fillRect(b.x, y, b.s, b.s); } c.globalAlpha = 1;
    const my = HZ + 12 - naik(p, 69.2, 26) * 46; if (F > 0) { glow(c, 214, my, 60 + F * 220, '#ffd890', 0.9 * F); glow(c, 214, my, 60, '#fff6dc', F); c.save(); c.beginPath(); c.rect(0, 0, W, HZ); c.clip(); c.fillStyle = '#fff8e0'; c.beginPath(); c.arc(214, my, 17, 0, 7); c.fill(); c.restore();
      c.save(); c.globalCompositeOperation = 'lighter'; c.translate(214, my); for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + t / 900; c.globalAlpha = 0.07 * F * (0.6 + 0.4 * Math.sin(t / 50 + i * 2)); c.fillStyle = '#ffe2a0'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 420, Math.sin(a) * 420); c.lineTo(Math.cos(a + 0.14) * 420, Math.sin(a + 0.14) * 420); c.fill(); } c.restore(); }
    // gunung dan kota di bawah
    c.fillStyle = camp('#1c1a40', '#7a5a8c', F); c.beginPath(); c.moveTo(-4, HZ + 6); c.lineTo(30, HZ - 8); c.lineTo(86, HZ - 46); c.lineTo(98, HZ - 45); c.lineTo(150, HZ - 10); c.lineTo(196, HZ + 1); c.lineTo(300, HZ - 6); c.lineTo(W + 4, HZ - 16); c.lineTo(W + 4, HZ + 10); c.fill();
    dgrad2(c, -4, HZ, W + 8, 100, camp('#15143a', '#5c4a74', F), camp('#0d0c26', '#2c2448', F)); const r = rng(31); for (let i = 0; i < 230; i++) { const u = r(), x = r() * W, y = HZ + 3 + u * u * 52; c.globalAlpha = (0.4 + 0.5 * Math.sin(t / 26 + i * 3)) * (1 - F * 0.55); c.fillStyle = r() < 0.7 ? '#ffc878' : '#bcd4ff'; c.fillRect(x, y, 0.8 + u, 0.8 + u * 0.6); } c.globalAlpha = 1;
    // kalimat-kalimat yang akhirnya lepas
    if (p > 69.2) for (const q of s.kalimat) { const u = (p - 69.2 - q.d) / q.l; if (u < 0 || u > 1) continue; const y = HZ + 20 - u * (190 + q.v * 50), k = Math.sin(Math.min(1, u * 3) * Math.PI / 2) * (1 - Math.pow(u, 3)); c.globalAlpha = k * 0.95; const x = q.x + Math.sin(t / 60 + q.f) * 7, wd = textW(q.s); c.save(); c.translate(x, y + 4); c.scale(1 + wd / 60, 1); glow(c, 0, 0, 20, '#fff0c4', 0.6 * k); c.restore(); txt(c, q.s, x, y, '#57294a', { al: 'c', sh: '#fff2cf' }); const cr = clamp(1 - u * 5, 0, 1); if (cr > 0) R(c, x - wd / 2, y + 4, wd * cr, 1, '#d2566a'); } c.globalAlpha = 1;
    for (let i = 0; i < 60 * F; i++) { const u = (t / (260 + i * 5) + i * 0.137) % 1; c.globalAlpha = Math.sin(u * Math.PI) * 0.8; c.fillStyle = '#fff0c0'; c.fillRect((i * 67.3) % W + Math.sin(t / 50 + i) * 8, HZ + 50 - u * 230, 1.1, 1.1); } c.globalAlpha = 1;
    // tanah tempatku berdiri, motor, dan aku
    const GY2 = 172 + up * 1.25, L = { gelap: 0.72 - F * 0.36, malam: '#0e0d2c', kanan: 0.2 + F * 0.8, kiri: F * 0.7, warna: '#ffe0a0', tebal: 1 }; c.fillStyle = camp('#0a0918', '#2a1c34', F); c.beginPath(); c.moveTo(-4, GY2 + 2); c.quadraticCurveTo(120, GY2 - 12, 240, GY2 - 3); c.quadraticCurveTo(320, GY2 + 1, W + 4, GY2 - 8); c.lineTo(W + 4, 400); c.lineTo(-4, 400); c.fill(); for (let i = 0; i < 70; i++) { const x = i * 5.6, y = GY2 - 5 + Math.sin(x / 50) * 3; c.strokeStyle = camp('#0a0918', '#4a3040', F); c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + 4); c.lineTo(x + Math.sin(t / 30 + i) * 2, y - 3 - (i * 7) % 5); c.stroke(); }
    c.save(); c.translate(96, GY2 + 6); terang(c, bagianMotor().motor, -52, -92 * 0.74, 0.74, L); roda(c, -52 + 34 * 0.74, 0, 13 * 0.74, 0.4); roda(c, -52 + 119 * 0.74, 0, 13 * 0.74, 0.4); c.restore();
    terang(c, punggung(AKU, 0), 190, GY2 - 92, 0.8, L);
  },
  muka(c, t, s) {
    dgrad2(c, 0, 0, W, H, '#6a78b8', '#ffc490'); glow(c, 330, 90, 260, '#fff0c0', 0.75); bokeh(c, s.bk, t, 0.7); const z = 1.4 + naik(t, 0, 620) * 0.12; c.save(); c.translate(178, 114); c.scale(z, z); const m = t < 90 ? 'pejam' : t < 330 ? 'netral' : 'senyum'; terang(c, muka(AKU, { mood: kedip(t, m, 0), lirik: t > 90 ? 1 : 0, air: t < 330 ? 1 : 0 }), -85, -95 + Math.sin(t / 50) * 0.7, 1, { gelap: 0.06, malam: '#5a3a70', kiri: 0.25, kanan: 1, warna: '#fff2c4', tebal: 2 }); c.restore();
  },
  langit(c, t, s) {
    dgrad2(c, 0, 0, W, H, '#5a78c0', '#ffe2b4'); glow(c, 192, 230, 260, '#fff4d0', 0.8); for (let i = 0; i < 70; i++) { const u = (t / (300 + i * 4) + i * 0.137) % 1; c.globalAlpha = Math.sin(u * Math.PI) * 0.8; c.fillStyle = '#fffaf0'; c.fillRect((i * 67.3) % W + Math.sin(t / 50 + i) * 8, H - u * 230, 1.2, 1.2); } c.globalAlpha = 1;
    const a = T - s.a; CERITA.akhir.penutup.forEach((q, i) => { c.globalAlpha = clamp((a - 30 - i * 105) / 60, 0, 1); txt(c, q, W / 2, 56 + i * 17, '#3a2a48', { al: 'c' }); }); c.globalAlpha = clamp((a - 520) / 80, 0, 1); txt(c, 'the unspoken', W / 2, 146, '#8a3f50', { al: 'c', sc: 2 }); c.globalAlpha = 1;
  }
};
function* penutup() {
  const S = CERITA.akhir, s = { shot: 'jalan', p: 0, cam: 0, laju: 1, putar: 0, zoom: 1.5, bayang: 0, fajar: 0, xl: 9999, sisa: 5, warna: 'merah', naik: 0, bintang: [], bk: buatBokeh(18, 21, 20, 190, ['#fff0c0', '#ffd0a0', '#ffe8d8']), vinyet: 0.5 };
  latarPulang(); bagianMotor(); yield; for (const m of ['sedih', 'pejam']) for (const a of [0, 1]) { mukaHelm(AKU, { mood: m, air: a }); mukaHelm(AKU, { mood: m, lirik: -1, air: a }); yield; } mukaHelm(DIA, { mood: 'senyum', lirik: -1 }); for (const m of ['pejam', 'netral', 'senyum']) { muka(AKU, { mood: m, lirik: 1, air: 1 }); muka(AKU, { mood: m, lirik: 1 }); yield; }
  const r = rng(41); for (let i = 0; i < 200; i++) s.bintang.push({ x: r() * W, y: -140 + r() * 260, a: 0.3 + r() * 0.7, p: 14 + r() * 40, f: r() * 6, s: r() < 0.12 ? 1.5 : 0.8 });
  s.kalimat = kalimatTercoret().map((t, i) => ({ s: t, x: clamp(80 + (i * 137) % 240, textW(t) / 2 + 12, W - textW(t) / 2 - 12), d: 0.4 + i * 1.02, l: 11, v: 0.5, f: 0 }));
  const m = mesin(); let v = 3; suasana('jalan', 2); s.tutup = () => { m.tutup(); stopRek(); suasana(null, 1); lagu(null); };
  const q = putar('audio/akhir.mp3', 'sepi');
  s.tik = () => { s.p = q.t; s.cam += v; s.putar += v * 0.075; s.laju = v / 3; const l = S.lirik.find(x => s.p >= x[0] && s.p < x[1]); s.lirik = l ? { s: l[2], a: l[0], b: l[1], p: s.p } : null; const x = S.teks.find(x => s.p >= x[0] && s.p < x[1]); if (x && (!s.teks || s.teks.s !== x[2])) tulisTeks(s, x[2]); if (!x && s.teks) hapusTeks(s); };
  const sampai = function* (p, fn) { const a = q.t; while (q.t < p) { if (fn) fn(clamp((q.t - a) / (p - a), 0, 1)); yield; } };
  const potong = function* (n) { yield* fadeTo(1, 9); s.ganti(n); yield* fadeTo(0, 9); };
  yield* sinema(s, AKHIR, function* () {
    ui.fade = 1; m.atur(0.7, 0.45, 2); redamSuasana(0.4); const buka = fadeTo(0, 130);
    yield* sampai(22.6, k => { buka.next(); s.zoom = antara(1.7, 1.12, halus(k)); s.fajar = k * 0.06; });
    yield* sampai(32.7, k => { s.bayang = Math.min(1, k * 4); s.zoom = 1.12 + k * 0.1; }); yield* potong('spion'); s.bayang = 1; yield* sampai(42.8);
    // lampu merah yang sama, sendirian
    yield* potong('jalan'); s.zoom = 1.2; s.xl = 520; s.bayang = 0; m.atur(0.2, 0.35, 1.4);
    yield* sampai(46.2, () => { v = Math.max(0.3, 3 * Math.sqrt(clamp((s.xl - 272) / 248, 0, 1))); if (s.xl > 276) s.xl -= v; else v = 0; }); v = 0; m.atur(0.02, 0.3); s.sisa = 6;
    yield* sampai(52.2, k => { s.sisa = 6 * (1 - k); s.zoom = 1.2 + k * 0.4; s.fajar = 0.1; }); s.warna = 'hijau'; s.sisa = 30; m.atur(0.7, 0.45, 1.6);
    yield* sampai(62.6, k => { v = 3 * halus(k * 4); s.xl -= v; s.zoom = antara(1.6, 1.1, halus(k)); s.bayang = Math.max(0, 0.8 - k * 1.1); s.fajar = 0.1 + k * 0.25; });
    // di atas kota. mesin mati, sepi sebentar, lalu lagunya pecah
    m.atur(0, 0, 0.8); yield* potong('bukit'); v = 0; redamSuasana(0.08, 1); yield* sampai(69.1); s.vinyet = 0.3; ui.fadeCol = '#fff4dc'; ui.fade = 0.75; ui.shake = 6; const redup = fadeTo(0, 50);
    yield* sampai(89, k => { redup.next(); s.naik = halus(k * 1.05) * 0.62; }); ui.fadeCol = '#fff4dc'; yield* fadeTo(1, 16); s.ganti('muka'); suasana('pagi', 2); yield* fadeTo(0, 24);
    yield* sampai(99.6); yield* fadeTo(1, 26); s.ganti('langit'); s.vinyet = 0.12; yield* fadeTo(0, 30); yield* sampai(112);
    ui.hint = 'E: kembali ke judul'; while (!hit.A) yield; ui.hint = null; yield* pudarRek(50); yield* fadeTo(1, 60, '#07060c');
  }, { barAwal: 1 });
}
