// Bab 1 sampai 6: dari orang asing sampai kaca besar. Kalimatnya ada di cerita.js.
'use strict';

// ---------- BAB 1: telepon berwaktu, lalu balon ----------
function* bab1() {
  const S = CERITA.bab1;
  lagu('malam'); suasana('kamar', 1.5);
  yield* dialog(S.buka.slice(0, 1));
  const st = { list: [], t: 450, kenal: 0, min: 450 };
  setLatar(c => gambarTerbelah(c, st), () => { if (st.t > st.min) st.t = Math.max(st.min, st.t - 0.24); });
  yield* fadeTo(0, 50);
  yield* dialog(S.buka.slice(1));
  sfx.notif(); yield* wait(30);
  const batas = [340, 230, 120, 25];
  for (let i = 0; i < S.ronde.length; i++) {
    const r = S.ronde[i];
    st.min = batas[i];
    const p = yield* choose(r.pilih, 160);
    const ok = yield* timing('Ngomong waktu berani', 0.05 + i * 0.006, 0.34);
    yield* kirim(st, 'aku', ok ? r.pilih[p] : r.gagap);
    if (!ok) yield* kirim(st, 'dia', S.gagapBalas);
    for (const b of r.balas) yield* kirim(st, 'dia', b);
    for (let k = 0; k < 20; k++) { st.kenal = Math.min(0.75, st.kenal + 0.19 / 20); yield; }
  }
  while (st.t > 25) { st.t -= 1.5; yield; }
  const l = yield* choose(S.pamit, 160);
  yield* kirim(st, 'aku', S.pamit[l]);
  yield* kirim(st, 'dia', S.pamitBalas);
  st.min = 0; while (st.t > 0) yield;
  sfx.coret(); st.t = null; st.judul = 'Panggilan berakhir'; st.list = [];
  for (let k = 0; k < 40; k++) { st.kenal = Math.max(0, st.kenal - 0.02); yield; }
  yield* pesanTunggal('Ulasan dari orang asing', S.ulasan);
  yield* dialog(S.sesudah);
  yield* fadeTo(1, 40);
  // Sisi dia: menonton iklan satu per satu demi balon
  yield* dialog(S.sisiDia);
  const q = { i: 0, v: 0, balon: [] };
  setLatar(c => gambarIklan(c, q), () => { for (const b of q.balon) if (b.y > b.ty) b.y -= 1.2; });
  yield* fadeTo(0, 40);
  for (q.i = 0; q.i < 3; q.i++) {
    q.v = 0;
    yield* tahan('Tahan E untuk nonton iklan', 1.8, v => { q.v = v; });
    q.balon.push({ x: 304 + q.i * 20, y: 130, ty: 58 + (q.i % 2) * 14, col: ['#f08a8a', '#f3c677', '#8fd0c4'][q.i] });
    sfx.dapat(); yield* wait(34);
  }
  q.i = 2; st.list = []; st.judul = '12 Januari 2025';
  yield* fadeTo(1, 30);
  setLatar(c => {
    c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(kamar('dia', true), 0, 0); c.restore();
    R(c, 0, 0, 110, H, '#0b0814'); drawP(c, AKU, 52, 144, 1, 'duduk', -1, { sil: '#181226' });
    drawP(c, DIA, W - 52, 144, -1, 'duduk', -1); glow(c, W - 68, 116, 36, '#7fb8e8', 0.4);
    kotakChat(c, st);
  });
  yield* fadeTo(0, 30);
  for (const t of S.pesan) yield* kirim(st, 'dia', t, 40);
  yield* wait(50);
  yield* dialog(S.tutup);
  yield* fadeTo(1, 50);
}
function kotakChat(c, st) {
  R(c, 108, 0, 168, H, '#0e0b1a'); R(c, 110, 0, 164, H, '#1d1830'); R(c, 110, 0, 164, 25, '#2a2342'); R(c, 110, 25, 164, 1, '#43385f');
  if (st.judul) txt(c, st.judul, W / 2, 9, '#ffe9c2', { al: 'c' });
  gambarChat(c, st, 116, 30, 152, 150);
}
function gambarIklan(c, q) {
  c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(kamar('dia', true), 0, 0); c.restore();
  R(c, 0, 0, 276, H, '#150f22');
  drawP(c, DIA, W - 52, 144, -1, 'duduk', -1); glow(c, W - 68, 116, 36, '#7fb8e8', 0.5);
  panel(c, 40, 14, 200, 132, '#0e0b1a', '#5d4a72'); R(c, 46, 20, 188, 104, q.i === 1 ? '#2c5a7a' : '#d98a4a');
  const b = Math.floor(T / 10) % 2;
  if (q.i === 1) { // game yang tidak mirip iklannya
    R(c, 46, 104, 188, 20, '#5a8458'); pc(c, 90 + (T % 60), 94 - b * 4, 8, '#f3c677'); R(c, 190, 84, 26, 20, '#b5555a'); txt(c, 'MAIN SEKARANG!', 140, 36, '#fff', { al: 'c', sc: 1, sh: '#1b1526' }); txt(c, 'CUMA 1% YANG BISA', 140, 52, '#ffe0a0', { al: 'c' });
  } else {
    pc(c, 132, 78, 26, '#33283a'); pc(c, 132, 78, 22, '#4a4052'); R(c, 156, 74, 44, 7, '#33283a'); pc(c, 128 + b * 6, 74 - b * 5, 8, '#fff8e6'); pc(c, 128 + b * 6, 74 - b * 5, 3, '#f7b733');
    txt(c, q.i ? 'BELI SEKARANG!!!' : 'ANTI LENGKET!', 140, 28, '#fff', { al: 'c', sc: 1, sh: '#7a3a2c' }); txt(c, 'DISKON 90%', 140, 110, '#fff4dc', { al: 'c' });
  }
  R(c, 46, 126, 188, 3, '#33243f'); R(c, 46, 126, 188 * q.v, 3, '#f3c677');
  txt(c, CERITA.bab1.iklan[Math.min(2, q.i)], 140, 134, '#c4b3cf', { al: 'c' });
  for (const p of q.balon) { const y = p.y + Math.sin(T / 20 + p.x) * 2; R(c, p.x, y + 9, 1, 14, '#d9cbe6'); pc(c, p.x, y, 8, p.col); R(c, p.x - 4, y - 4, 2, 3, '#fff'); }
}

// ---------- BAB 2: pesan yang datang terlambat ----------
function* bab2() {
  const S = CERITA.bab2;
  lagu('malam'); suasana('kampus', 1.5);
  const st = { list: [], judul: 'Feb 2025', bg: 'kampus', lama: null, k: 1, cepat: 0 };
  const gambarBg = (c, n) => { c.drawImage(tempat(n), 0, 0); };
  setLatar(c => {
    gambarBg(c, st.bg);
    if (st.lama && st.k < 1) { c.globalAlpha = 1 - st.k; gambarBg(c, st.lama); c.globalAlpha = 1; }
    shadow(c, 52, GY + 1, 20); drawP(c, AKU, 52, GY, 1, 'hp', -1);
    drawP(c, DIA, W - 52, GY, -1, 'hp', -1, { sil: '#1c1530' });
    if (st.cepat > 0) { c.globalAlpha = st.cepat * 0.5; R(c, 0, 0, W, H, (T >> 3) % 2 ? '#1b1a40' : '#6d5a8c'); c.globalAlpha = 1; }
    kotakChat(c, st);
  }, () => { if (st.k < 1) st.k += 0.02; });
  // Semua chat Maum dari awal tetap ada, dan bisa digeser ke atas untuk dibaca lagi
  let hari = ''; const tandai = (st, n) => { if (n !== hari) { hari = n; st.list.push({ tgl: n }); } };
  tandai(st, CERITA.bab1.tglPesan); st.list.push(...CERITA.bab1.pesan.map(t => ({ d: 'dia', t })));
  yield* fadeTo(0, 50);
  yield* dialog(S.buka);
  const pindah = n => { if (n !== st.bg) { st.lama = st.bg; st.bg = n; st.k = 0; suasana(n === 'gunung' ? 'gunung' : n === 'jepang' ? 'siang' : 'kampus', 2); } };
  lagu('sore');
  for (const j of S.jejak) {
    if (j.lompat) {
      const n = j.lompat.length;
      yield* tahan('Tahan E: biarkan waktu lewat', 0.8 + n * 0.55, v => {
        const b = j.lompat[Math.min(n - 1, Math.floor(v * n))];
        if (v > 0 && b !== st.judul) { st.judul = b; sfx.geser(); }
        st.cepat = held.A ? Math.min(1, st.cepat + 0.05) : Math.max(0, st.cepat - 0.05);
        if (v > 0.5) pindah(j.tempat);
      });
      st.cepat = 0;
      yield* wait(20);
    } else { st.judul = j.tgl; pindah(j.tempat); }
    if (j.tempat === 'jepang') { yield* dialog(j.narasi); tandai(st, st.judul); yield* obrolan(st, j.chat); continue; }
    if (j.chat) { tandai(st, st.judul); yield* obrolan(st, j.chat); }
    if (j.narasi) yield* dialog(j.narasi);
  }
  yield* fadeTo(1, 40);
  suasana('kamar', 1); lagu('malam');
  yield* dialog(S.langsungBuka);
  const lg = { list: st.list, judul: '14 Agu 2026', kenal: 1, bawah: 194 }; tandai(lg, lg.judul);
  setLatar(c => gambarTerbelah(c, lg));
  yield* fadeTo(0, 40);
  yield* obrolan(lg, S.langsung);
  // jeda untuk membaca ulang sebelum teleponnya mulai
  while (!hit.A) { ui.hint = petunjukGeser(lg, S.telepon); yield; } ui.hint = null; yield;
  lg.bawah = 142; lg.list = []; lg.gulir = 0; sfx.notif(); lg.t = 0; lg.naik = true;
  const dasarUp = scene.update;
  scene.update = () => { if (dasarUp) dasarUp(); if (lg.naik) if (lg.t < 3600) lg.t += 30; };
  yield* wait(130);
  yield* dialog(S.tutup);
  yield* fadeTo(1, 50);
}

// ---------- BAB 3: GELEX ----------
const KENANGAN = ['stiker', 'foto', 'tako'];
function gambarKenangan(c, dapat) {
  KENANGAN.forEach((k, i) => {
    const x = 8 + i * 22;
    if (dapat[k]) c.drawImage(polaroid(k, false), x, 7, 19, 22);
    else { c.globalAlpha = 0.45; panel(c, x, 7, 19, 22, '#33243f', '#fbf1e0'); c.globalAlpha = 1; }
  });
}
function* polaroidBesar(st, k) {
  st.pol = { k, t: 0 };
  for (let i = 0; i < 100; i++) { st.pol.t = i; if (i > 25 && hit.A) break; yield; }
  st.pol = null;
}
// Pingpong: pukul bola ke piramida gelas kertas
function* pingpong(st) {
  const cups = [];
  for (let b = 0; b < 3; b++) for (let i = 0; i < 3 - b; i++) cups.push({ b, x: 236 + b * 9 + i * 18, y: 124 - b * 17, vx: 0, vy: 0, jatuh: false });
  const q = st.pp = { cups, bola: null, ty: 100, t: 0, ayun: 0, info: null };
  ui.hint = 'E: pukul waktu garisnya pas ke gelas';
  yield;
  while (cups.some(k => !k.jatuh)) {
    q.t++;
    if (q.ayun > 0) q.ayun--;
    if (!q.bola) {
      q.ty = 98 + Math.sin(q.t * 0.055) * 44;
      if (hit.A) { q.bola = { x: 104, y: 106, k: 0, ty: q.ty }; q.ayun = 12; sfx.geser(); }
    } else {
      const b = q.bola; b.k += 0.034; b.x = 104 + b.k * 140; b.y = 106 + (b.ty - 106) * b.k - Math.sin(b.k * Math.PI) * 12;
      const kena = cups.filter(k => !k.jatuh && b.x > k.x - 8 && b.x < k.x + 8 && b.y > k.y - 2 && b.y < k.y + 17);
      if (kena.length) {
        const br = Math.min(...kena.map(k => k.b));
        for (const k of cups) if (!k.jatuh && k.b >= br) { k.jatuh = true; k.vx = 0.8 + Math.random() * 1.8; k.vy = -1 - Math.random() * 2; }
        sfx.pecah(); ui.shake = 6; q.info = { s: 'Kena!', t: 50 }; q.bola = null; yield* pauseFisik(q, 24);
      } else if (b.x > 310 || b.y > 142) { q.info = { s: b.ty < 72 ? 'Ketinggian' : 'Meleset', t: 40 }; sfx.duk(); q.bola = null; }
    }
    fisik(q);
    yield;
  }
  ui.hint = null; sfx.dapat();
  yield* pauseFisik(q, 60);
  st.pp = null;
}
function fisik(q) { for (const k of q.cups) if (k.jatuh) { k.x += k.vx; k.y += k.vy; k.vy += 0.16; } if (q.info && --q.info.t <= 0) q.info = null; }
function* pauseFisik(q, n) { while (n--) { fisik(q); yield; } }
function gambarPingpong(c, q) {
  R(c, 0, 0, W, H, 'rgba(16,10,24,.6)');
  panel(c, 52, 14, 280, 162, '#d8cfd6', '#33222f'); R(c, 54, 16, 276, 30, '#4f8784'); txt(c, 'UKM TENIS MEJA', W / 2, 26, '#fff4dc', { al: 'c' });
  c.save(); c.beginPath(); c.rect(54, 16, 276, 158); c.clip();
  R(c, 62, 141, 260, 6, '#2f6a78'); R(c, 62, 141, 260, 1, '#fff'); R(c, 76, 147, 5, 28, '#4a4052'); R(c, 304, 147, 5, 28, '#4a4052');
  if (!q.bola) for (let i = 1; i < 14; i++) { const k = i / 14, y = 106 + (q.ty - 106) * k - Math.sin(k * Math.PI) * 12; R(c, 104 + k * 140, y, 2, 2, i % 2 ? '#d2566a' : '#f3c677'); }
  for (const k of q.cups) if (k.y < 190) { for (let j = 0; j < 16; j++) R(c, k.x - 5 - (15 - j) * 0 - j * 0.15, k.y + j, 11 + j * 0.3, 1, j < 2 ? '#c43d4c' : '#fbf4ea'); R(c, k.x + 3, k.y + 2, 2, 14, '#ddd2d8'); }
  const a = q.ayun * 1.4;
  drawP(c, AKU, 82 + a * 0.3, 150, 1, 'jalan', -1);
  R(c, 96 + a, 108, 3, 9, '#a8724a'); pc(c, 98 + a, 102, 7, '#c43d4c');
  if (q.bola) pc(c, q.bola.x, q.bola.y, 2, '#fff8e6'); else pc(c, 107, 106, 2, '#fff8e6');
  if (q.info) txt(c, q.info.s, 200, 56, q.info.s === 'Kena!' ? '#a5504f' : '#6b5a7c', { al: 'c', sc: 2 });
  c.restore();
}
const SEGMEN = ['Joget', 'FOTO!', 'Nyanyi', 'Pantun', 'Kuis', 'Zonk'];
function* roulette(st) {
  const q = st.rl = { a: 0, v: 0 }, seg = Math.PI * 2 / 6;
  ui.hint = 'E: putar'; yield;
  while (!hit.A) { q.a += 0.01; yield; }
  ui.hint = null; sfx.lompat();
  // berhenti di FOTO!: penunjuk di atas (-PI/2)
  const awal = q.a % (Math.PI * 2), tuju = -Math.PI / 2 - 1.5 * seg + Math.PI * 2 * 6;
  let lalu = 0;
  for (let i = 0; i <= 200; i++) {
    const k = 1 - Math.pow(1 - i / 200, 3); q.a = awal + (tuju - awal) * k;
    const n = Math.floor(q.a / seg); if (n !== lalu) { lalu = n; tone(700, 0.03, 'square', 0.03); }
    yield;
  }
  sfx.dapat(); yield* wait(60);
  st.rl = null;
}
function gambarRoulette(c, q) {
  R(c, 0, 0, W, H, 'rgba(16,10,24,.6)');
  const x = W / 2, y = 94, r = 66, seg = Math.PI * 2 / 6, col = ['#c96f62', '#f5a623', '#4f8784', '#5c7fb0', '#dca45e', '#6d5468'];
  pc(c, x, y, r + 5, '#33222f'); pc(c, x, y, r + 3, '#f6e6c8');
  for (let i = 0; i < 6; i++) { c.fillStyle = col[i]; c.beginPath(); c.moveTo(x, y); c.arc(x, y, r, q.a + i * seg, q.a + (i + 1) * seg); c.fill(); }
  for (let i = 0; i < 6; i++) { const a = q.a + (i + 0.5) * seg; txt(c, SEGMEN[i], x + Math.cos(a) * 42, y + Math.sin(a) * 42 - 4, '#fff', { al: 'c', sh: '#33222f' }); }
  pc(c, x, y, 8, '#33222f'); pc(c, x, y, 5, '#f3c677');
  for (let j = 0; j < 12; j++) R(c, x - 6 + j / 2, y - r - 10 + j, 12 - j, 1, '#d2566a');
}
function* bab3() {
  const S = CERITA.bab3;
  yield* dialog(S.buka.slice(0, 1));
  lagu('sore'); suasana('pasar', 1.5);
  const dapat = {}, st = { flash: 0, malam: 0 };
  let tamat = false, sapa = false;
  const dia = { x: 118, y: GY, dir: -1, ph: -1, f: DIA, o: {}, pose: 'hp' };
  const w = dunia({ len: 900, latar: (c, cam) => drawJalan(c, latarGelex(), cam), lain: [dia], kanan: 880 });
  w.hero.x = 40; w.temani = false;
  const ambil = function* (k) { dapat[k] = true; sfx.dapat(); toast('Kenangan tersimpan'); yield* polaroidBesar(st, k); };
  const teman = { x: 278, y: GY, dir: -1, ph: -1, f: FACES.teman, o: {} };
  w.lain.unshift(teman);
  w.benda = [
    { x: 278, y: 76, nama: 'Sapa', mati: () => sapa, *aksi() { yield* dialog(S.teman); sapa = true; } },
    { x: 388, y: 72, nama: 'Main pingpong', mati: () => dapat.stiker, *aksi() { yield* dialog(S.pingpong); yield* pingpong(st); yield* dialog(S.stiker); yield* ambil('stiker'); } },
    { x: 608, y: 72, nama: 'Putar roulette', mati: () => dapat.foto, *aksi() {
      yield* dialog(S.roulette); yield* roulette(st); yield* dialog(S.tantangan);
      const ok = yield* timing('Jepret waktu dua-duanya siap', 0.06, 0.26);
      sfx.jepret(); st.flash = 12; yield* wait(14);
      yield* ambil('foto'); yield* dialog(ok ? S.fotoOk : S.fotoBuram);
    } },
    { x: 718, y: 72, nama: 'Beli takoyaki', mati: () => dapat.tako, *aksi() { yield* dialog(S.tako.slice(0, 2)); yield* ambil('tako'); yield* dialog(S.tako.slice(2)); } },
    { x: 848, y: 56, nama: 'Pulang', *aksi() { if (Object.keys(dapat).length < 3) { yield* dialog(S.belum); return; } yield* dialog(S.pulang); tamat = true; } }
  ];
  const daun = rng(9);
  setLatar(c => {
    gambarDunia(c, w);
    if (st.malam > 0) {
      c.globalAlpha = st.malam * 0.55; R(c, 0, 0, W, H, '#1c1a4c'); c.globalAlpha = 1;
      for (const t of TENDA) glow(c, t[0] + 46 - w.cam, 112, 70, '#ffb060', st.malam * 0.55);
    }
    gambarKenangan(c, dapat);
    if (st.pp) gambarPingpong(c, st.pp);
    if (st.rl) gambarRoulette(c, st.rl);
    if (st.pol) {
      const k = clamp(st.pol.t / 14, 0, 1);
      R(c, 0, 0, W, H, 'rgba(20,10,30,.45)');
      c.save(); c.translate(W / 2, 92 + (1 - k) * 60); c.rotate(-0.05); c.drawImage(polaroid(st.pol.k, false), -60, -68, 120, 136); c.restore();
    }
    if (st.flash > 0) { c.globalAlpha = st.flash / 12; R(c, 0, 0, W, H, '#fff'); c.globalAlpha = 1; }
  }, () => {
    if (w.temani) ikut(dia, w.hero);
    kamera(w); tickFx(w); if (st.flash > 0) st.flash--;
    const m = Object.keys(dapat).length / 3; st.malam += clamp(m - st.malam, -0.004, 0.004);
    if (T % 26 === 0) w.fx.push({ col: daun() < 0.5 ? '#e8a04c' : '#d2785a', x: w.cam + daun() * W, y: 40, vx: -0.35, vy: 0.42, n: 270 });
  });
  kamera(w, true);
  yield* fadeTo(0, 50);
  yield* dialog(S.buka.slice(1, 2));
  while (w.hero.x < 92) { gerak(w.hero, 1); yield; }
  gerak(w.hero, 0); dia.pose = null;
  yield* dialog(S.buka.slice(2));
  w.temani = true;
  ui.hint = '\u2190 \u2192 jalan     E lakukan';
  const hint = T;
  yield* jelajah(w, () => { if (T - hint > 420 && ui.hint && ui.hint[0] === '\u2190') ui.hint = null; return tamat; });
  ui.hint = null;
  yield* fadeTo(1, 40);
  yield* cutsceneMotor();
  lagu('malam'); suasana('kamar', 1); const kmr = { list: [], judul: '28 Agu 2026', kenal: 1 }; setLatar(c => gambarTerbelah(c, kmr)); yield* fadeTo(0, 40);
  yield* pesanTunggal('Dia, 20.41', S.chat);
  yield* dialog(S.chatSesudah);
  yield* fadeTo(1, 50);
}

// ---------- BAB 4: konser. Lagunya rekaman asli (audio/konser.mp3), nadanya detik dalam klip itu ----------
const JALUR = ['L', 'D', 'U', 'R'], PANAH = ['\u2190', '\u2193', '\u2191', '\u2192'], WARNA = ['#8fd0c4', '#f3c677', '#f08a8a', '#c9a0e8'];
const NADA = [8.5, 9.5, 10, 10.75, 11.25, 12.25, 12.75, 13.25, 14.25, 14.75, 15.5, 16.25, 17, 17.5, 18.25, 19, 19.5, 20.25, 20.75, 21.5, 22.25, 22.75, 23.25, 24.25, 24.75, 25.25, 26.25, 27, 27.5, 28.25, 29, 29.5, 30.25, 30.75, 31.25, 31.75, 32.25, 32.75, 33.25, 34.25, 34.75, 35.5, 36, 36.75, 37.25, 38.25, 39.25, 39.75, 40.25, 40.75, 41.5, 42.25, 43.25, 43.75, 44.25, 44.75, 45.75, 46.25, 46.75, 47.25, 47.75, 48.5, 49.5, 50, 50.5, 51.5, 52.25, 53.5, 54.25, 55.25, 56.25, 56.75, 57.25, 59.5];
const LAJU = 92, JENDELA = 0.17; // piksel per detik, dan toleransi tekan
function* bab4() {
  const S = CERITA.bab4, acak = rng(8);
  let jl = 0;
  const notes = NADA.map(s => ({ s, j: jl = (jl + 1 + Math.floor(acak() * 3)) % 4 }));
  const st = { main: false, seru: 0.25, kena: 0, info: null, tekan: [0, 0, 0, 0] };
  const fx = { fx: [] }, r = rng(2), orang = [];
  for (let i = 0; i < 46; i++) orang.push({ x: r() * W, y: 138 + (i % 3) * 9, h: r() < 0.35, p: r() * 6 });
  orang.sort((a, b) => a.y - b.y);
  yield* dialog(S.buka.slice(0, 1)); yield* dialog(S.minum); suasana('mal', 1);
  setLatar(c => {
    c.drawImage(panggung(), 0, 0);
    const pos = rek ? rek.t : 0, beat = rek ? pos * 2 : T / 40, b = Math.floor(beat) % 2;
    for (let i = 0; i < 5; i++) {
      const x = 156 + i * 46, a = Math.sin(T / 50 + i * 1.3) * 40;
      c.globalAlpha = 0.1 + st.seru * 0.22; c.fillStyle = WARNA[(i + b) % 4];
      c.beginPath(); c.moveTo(x - 2, 40); c.lineTo(x + 2, 40); c.lineTo(x + a + 20, 150); c.lineTo(x + a - 20, 150); c.fill(); c.globalAlpha = 1;
      pc(c, x, 41, 3, WARNA[(i + b) % 4]);
    }
    pemusik(c, 204, 108, b, 'gitar'); pemusik(c, 249, 108, 1 - b, 'mik'); pemusik(c, 292, 106, 0, 'drum'); pemusik(c, 322, 108, b, 'gitar');
    glow(c, 249, 90, 100, '#e0607a', 0.25 + st.seru * 0.3);
    for (const o of orang) {
      const y = o.y + Math.round(Math.sin(beat * Math.PI + o.p) * 2 * (0.4 + st.seru)), k = o.y > 150 ? '#160e26' : '#21143a';
      pc(c, o.x, y, 5, k); R(c, o.x - 7, y + 5, 14, 40, k);
      if (o.h && st.seru > 0.4) { R(c, o.x + 6, y - 9, 2, 16, k); R(c, o.x + 5, y - 11, 3, 3, st.seru > 0.7 ? '#ffe0a0' : k); }
    }
    const jp = st.main ? b : 0;
    glow(c, 250, 150, 60, '#ffb070', 0.3 + st.seru * 0.2);
    drawP(c, DIA, 268, 186 - jp, -1, 'jalan', -1); drawP(c, AKU, 238, 186 - (st.main ? 1 - jp : 0), 1, 'jalan', -1);
    for (const q of fx.fx) txt(c, q.t, q.x, q.y, q.col, { al: 'c' });
    if (st.main) {
      c.globalAlpha = 0.82; R(c, 16, 0, 108, H, '#120b22'); c.globalAlpha = 1;
      for (let i = 0; i < 4; i++) {
        const x = 20 + i * 25;
        R(c, x, 0, 24, H, i % 2 ? '#1c1230' : '#22163a');
        if (st.tekan[i] > 0) { c.globalAlpha = 0.3; R(c, x, 0, 24, 182, WARNA[i]); c.globalAlpha = 1; }
        panel(c, x + 2, 172, 20, 16, held[JALUR[i]] ? WARNA[i] : '#33243f', WARNA[i]);
        txt(c, PANAH[i], x + 12, 176, held[JALUR[i]] ? '#1b1526' : WARNA[i], { al: 'c' });
      }
      for (const n of notes) {
        if (n.done) continue;
        const y = 180 - (n.s - pos) * LAJU;
        if (y < -10 || y > H) continue;
        panel(c, 23 + n.j * 25, Math.round(y) - 5, 18, 10, n.lewat ? '#4a3a5c' : WARNA[n.j], n.lewat ? '#5d4a72' : '#fff');
      }
      if (st.info) txt(c, st.info.s, 70, 154, st.info.col, { al: 'c', sh: '#120b22' });
    }
  }, () => { tickFx(fx); for (let i = 0; i < 4; i++) if (st.tekan[i] > 0) st.tekan[i]--; if (st.info && --st.info.t <= 0) st.info = null; });
  lagu(null);
  yield* fadeTo(0, 50);
  yield* dialog(S.buka.slice(1));
  toast('Tekan panah waktu nadanya sampai di bawah');
  st.main = true; suasana(null, 1);
  const q = putar('audio/konser.mp3');
  try {
    while (q.t < 61) {
      for (let i = 0; i < 4; i++) if (hit[JALUR[i]]) {
        st.tekan[i] = 8;
        let best = null, bd = JENDELA;
        for (const n of notes) if (!n.done && !n.lewat && n.j === i && Math.abs(n.s - q.t) < bd) { bd = Math.abs(n.s - q.t); best = n; }
        if (best) {
          best.done = true; st.kena++; st.seru = Math.min(1, st.seru + 0.045); noise(0.03, 0.05, 6000);
          st.info = { s: bd < 0.075 ? 'Pas!' : 'Oke', t: 24, col: WARNA[i] };
          if (st.kena % 3 === 0) fx.fx.push({ t: '\u2665', col: '#f08a8a', x: 246 + Math.random() * 14, y: 128, vx: 0.15 - Math.random() * 0.3, vy: -0.5, n: 70 });
        }
      }
      for (const n of notes) if (!n.done && !n.lewat && q.t - n.s > JENDELA) { n.lewat = true; st.seru = Math.max(0.15, st.seru - 0.04); }
      yield;
    }
    // lagunya selesai pelan-pelan, bukan mendadak
    st.main = false; if (rek && !rek.gagal) yield* pudarRek(220); else { lagu(null); yield* wait(40); }
  } finally { stopRek(); }
  st.main = false; lagu(null);
  yield* dialog(st.kena > notes.length * 0.5 ? S.ramai : S.sepi);
  yield* fadeTo(1, 50);
  yield* cutsceneGandeng();
  // Malamnya, di chat
  const mlm = { list: [], kenal: 1, judul: '29 Agu 2026' };
  lagu('malam');
  setLatar(c => {
    gambarTerbelah(c, mlm);
    const m = mlm.list[mlm.list.length - 1]; if (mlm.bintang && m.w && mlm.gulir < 110 - m.h) { c.save(); c.beginPath(); c.rect(110, 30, 164, 112); c.clip(); c.translate(116 + m.w + 10, 138 - m.h / 2 + Math.round(mlm.gulir)); c.fillStyle = '#f3c677'; bintang(c, 0, 0, 5, '#f3c677', 2); c.fill(); c.restore(); }
  });
  yield* fadeTo(0, 40);
  yield* obrolan(mlm, S.chat);
  mlm.bintang = true; sfx.dapat();
  yield* dialog(S.tutup);
  yield* fadeTo(1, 60);
}
// ---------- BAB 5: photobooth, surat, bunga, pintu mobil ----------
const GAYA = [
  { aku: 'netral', dia: 'netral', urut: ['U', 'L', 'R'] }, { aku: 'pejam', dia: 'pejam', urut: ['D', 'D', 'U', 'D'] },
  { aku: 'kaget', dia: 'netral', urut: ['R', 'U', 'L', 'R'] }, { aku: 'kaget', dia: 'kaget', urut: ['U', 'D', 'U', 'L', 'R'] }
];
function lengan(c, x0, y0, x1, y1, t, col) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i += 2) R(c, x0 + (x1 - x0) * i / n - t / 2, y0 + (y1 - y0) * i / n - t / 2, t, t, col); }
function tanganGaya(c, i, x, y, f) { // x,y = tengah dada, skala 2
  const k = f.kulit;
  if (i === 0) { lengan(c, x - 52, y + 22, x + 24, y - 2, 12, k); lengan(c, x + 2, y + 46, x, y + 6, 12, k); }
  if (i === 1) { lengan(c, x - 30, y + 46, x - 4, y + 4, 12, k); lengan(c, x + 30, y + 46, x + 4, y + 4, 12, k); pc(c, x, y, 9, k); R(c, x, y - 8, 1, 16, f.gelap); }
  if (i === 2 && f.id === 'aku') { lengan(c, x + 40, y + 34, x + 6, y + 20, 12, k); pc(c, x + 2, y + 18, 8, k); }
  if (i === 3 && f.id === 'aku') { lengan(c, x - 40, y + 46, x - 58, y + 12, 12, k); lengan(c, x + 36, y + 46, x + 54, y + 12, 12, k); }
  if (i === 3 && f.id === 'dia') { lengan(c, x - 46, y + 10, x - 26, y - 54, 11, k); lengan(c, x + 46, y + 10, x + 26, y - 54, 11, k); }
}
function gambarGaya(c, i, ok) {
  c.drawImage(bilik(), 0, 0);
  const g0 = GAYA[i], ma = ok ? g0.aku : 'senyum', md = ok ? g0.dia : 'senyum', besar = i === 2 && ok;
  c.drawImage(portrait(AKU, ma), 52, besar ? 44 : 22, 128, 144);
  if (ok) tanganGaya(c, i, 116, besar ? 160 : 140, AKU);
  c.drawImage(portrait(DIA, md), besar ? 170 : 188, besar ? 6 : 34, besar ? 192 : 128, besar ? 216 : 144);
  if (ok) tanganGaya(c, i, 252, 150, DIA);
}
function* photobooth() {
  const S = CERITA.bab5, st = { i: 0, pos: 0, ok: false, flash: 0, foto: [], strip: 0 };
  setLatar(c => {
    if (st.strip) {
      R(c, 0, 0, W, H, '#2a2036'); const k = clamp(st.strip / 40, 0, 1), y = Math.round(-200 + 206 * k);
      panel(c, 142, y, 100, 148, '#fff', '#c9b8a8'); txt(c, 'PHOTO NEWS', 192, y + 3, '#2a1c2a', { al: 'c' });
      st.foto.forEach((f, n) => c.drawImage(f, 148 + (n % 2) * 0, y + 13 + n * 33, 88, 31));
      return;
    }
    gambarGaya(c, st.i, st.ok);
    panel(c, W / 2 - 74, 168, 148, 40, '#1b1526', '#8d7596');
    txt(c, 'Tiru: ' + S.pose[st.i], W / 2, 173, '#fff4dc', { al: 'c' });
    const u = GAYA[st.i].urut; u.forEach((k, n) => { const x = W / 2 - u.length * 11 + n * 22, on = n < st.pos; panel(c, x + 1, 186, 20, 16, on ? '#f3c677' : '#33243f', '#f3c677'); txt(c, PANAH[JALUR.indexOf(k)], x + 11, 190, on ? '#1b1526' : '#f3c677', { al: 'c' }); });
    if (st.flash > 0) { c.globalAlpha = Math.min(1, st.flash / 12); R(c, 0, 0, W, H, '#fff'); c.globalAlpha = 1; }
  }, () => { if (st.flash > 0) st.flash--; if (st.strip) st.strip++; });
  yield* fadeTo(0, 40);
  for (st.i = 0; st.i < 4; st.i++) {
    st.pos = 0; st.ok = false; const u = GAYA[st.i].urut;
    while (st.pos < u.length) {
      for (const k of JALUR) if (hit[k]) { if (k === u[st.pos]) { st.pos++; tone(420 + st.pos * 90, 0.08, 'triangle', 0.1); } else { st.pos = 0; sfx.coret(); ui.shake = 6; } break; }
      yield;
    }
    st.ok = true; yield* wait(34);
    const [f, fc] = mk(W, H); gambarGaya(fc, st.i, true);
    const [kc, kx] = mk(88, 31); kx.imageSmoothingEnabled = true; kx.drawImage(f, 40, 30, 304, 107, 0, 0, 88, 31); st.foto.push(kc);
    sfx.jepret(); st.flash = 14; yield* wait(46);
    if (st.i === 3) break;
  }
  st.strip = 1; sfx.dapat();
  yield* wait(80);
  yield* dialog(S.bilikTutup);
  yield* fadeTo(1, 40);
}
function* suratUltah() {
  const S = CERITA.bab5; let i = 0, t = 0;
  suasana('kamar', 1.5);
  yield* dialog(S.suratBuka);
  lagu('akhir');
  setLatar(c => {
    c.drawImage(kamar('aku', true), 0, 0, 110, H, 0, 0, W, Math.round(W / 110 * H)); R(c, 0, 0, W, H, 'rgba(14,10,30,.55)');
    glow(c, W / 2, 90, 170, '#ffd9a0', 0.25);
    R(c, 62, 16, 264, 160, '#d9c4a8'); R(c, 60, 14, 264, 160, '#fff8ea');
    for (let y = 40; y < 168; y += 14) R(c, 70, y, 244, 1, '#e8dcc4');
    R(c, 60, 14, 264, 3, '#a9c4ea');
    let n = Math.floor(t * 0.8);
    wrap(S.surat[i], 232).forEach((l, k) => { if (n > 0) txt(c, l.slice(0, n), 76, 44 + k * 14 - 11, '#4a3a4c'); n -= l.length; });
    pc(c, 300, 158, 3, '#d2566a'); pc(c, 305, 158, 3, '#d2566a'); for (let j = 0; j < 7; j++) R(c, 297 + j * 0.8, 160 + j, 12 - j * 1.7, 1, '#d2566a');
  }, () => t++);
  yield* fadeTo(0, 40);
  for (i = 0; i < S.surat.length; i++) {
    t = 0; yield;
    const total = S.surat[i].length / 0.8;
    while (!(hit.A && t > 10)) { if (t > total) ui.hint = 'E: lanjut baca'; yield; }
    if (t < total) { t = total; yield; while (!hit.A) yield; }
    ui.hint = null; sfx.pilih();
    if (i === S.surat.length - 1) break;
  }
  yield* dialog(S.suratTutup);
  yield* fadeTo(1, 40);
}
function gambarBuket(c, x, y, isi) {
  for (let j = 0; j < 34; j++) R(c, x - 20 + j * 0.42, y + j, 40 - j * 0.84, 1, j % 6 ? '#e9d8c4' : '#cdb79e');
  R(c, x - 8, y + 24, 16, 4, '#d2566a');
  const pos = [[-13, -4], [12, -5], [-1, -15], [1, 2]];
  isi.forEach((b, i) => { bunga(c, x + pos[i][0], y + pos[i][1], b, 1.7); R(c, x + pos[i][0] + 6, y + pos[i][1] + 5, 4, 2, '#5a8458'); });
}
function* bab5() {
  const S = CERITA.bab5;
  suasana('mal', 1.5);
  yield* dialog(S.bilikBuka);
  lagu('sore');
  yield* photobooth();
  yield* suratUltah();
  // Menyiapkan bunga
  lagu('sore'); suasana('siang', 1.5);
  const pilih = [];
  setLatar(c => {
    c.drawImage(kamarSiang(), 0, 0); R(c, 0, 0, W, H, 'rgba(26,16,30,.35)');
    figura(c, 60, 40); gambarBuket(c, 262, 84, pilih);
  });
  yield* fadeTo(0, 40);
  yield* dialog(S.siapBuka);
  let sisa = Object.keys(BUNGA);
  while (sisa.length) { const p = yield* choose(sisa, 208 - (sisa.length * 14 + 8)); pilih.push(sisa.splice(p, 1)[0]); sfx.dapat(); yield* wait(16); }
  yield* dialog(S.bungaTutup);
  yield* fadeTo(1, 40);
  // Pintu mobil
  suasana('kampus', 1.5);
  yield* dialog(S.mobilBuka);
  const st = { buka: 0, hati: false };
  const w = dunia({ len: W, latar: (c) => { drawJalan(c, latarFeb(), 0); mobil(c, 268, GY + 4, st.buka); if (st.buka > 0.5) { const bx = 277, by = GY - 25; for (let j = 0; j < 14; j++) R(c, bx - 7 + j * 0.4, by + j, 14 - j * 0.8, 1, '#e9d8c4'); [[-5, -2], [5, -2], [0, -7], [0, 1]].forEach((q, i) => bunga(c, bx + q[0], by + q[1], pilih[i], 0.7)); R(c, 247, GY - 27, 20, 15, '#a8724a'); R(c, 249, GY - 25, 16, 11, '#26222e'); for (let i = 0; i < 3; i++) R(c, 252 + (i % 2), GY - 23 + i * 3, 10 - (i % 2) * 2, 1, '#fff'); } } });
  const dia = { x: 104, y: GY, dir: 1, ph: -1, f: DIA, o: {} };
  w.lain = [dia]; w.hero.x = 346; w.hero.dir = -1;
  setLatar(c => gambarDunia(c, w), () => tickFx(w));
  yield* fadeTo(0, 50);
  while (dia.x < 226) { gerak(dia, 1); yield; }
  gerak(dia, 0);
  ui.hint = 'E: buka pintunya'; while (!hit.A) yield; ui.hint = null;
  sfx.geser();
  for (let i = 0; i < 20; i++) { st.buka = i / 19; yield; }
  sfx.dapat(); ui.shake = 6;
  yield* wait(30);
  yield* dialog(S.kejutan.slice(0, 1));
  const depanMobil = scene; ui.fadeCol = '#fff4dc'; yield* fadeTo(1, 14); yield* cutsceneMayI(); scene = depanMobil; lagu('sore'); yield* fadeTo(0, 40);
  yield* dialog(S.kejutan.slice(2));
  for (let i = 0; i < 12; i++) { w.fx.push({ t: '\u2665', col: i % 2 ? '#f08a8a' : '#f3c677', x: 220 + Math.random() * 110, y: GY - 50, vx: 0.3 - Math.random() * 0.6, vy: -0.45, n: 100 }); if (i % 3 === 0) sfx.masuk(); yield* wait(6); }
  yield* wait(40);
  yield* dialog(S.tutup);
  yield* fadeTo(1, 70);
}

// ---------- BAB 6: ribut pertama, lalu kaca besar ----------
function* bab6() {
  const S = CERITA.bab6;
  lagu('sepi'); suasana('kamar', 1.5);
  const st = { list: [], judul: '18 Okt 2026', kenal: 1 };
  setLatar(c => gambarTerbelah(c, st));
  yield* fadeTo(0, 50);
  yield* dialog(S.buka);
  yield* obrolan(st, S.ribut);
  yield* dialog(S.jujur);
  yield* fadeTo(1, 40);
  yield* cutsceneMobil();
  yield* dialog(S.mobil.slice(2));
  // Mal: dari bioskop ke toko cookies di sebelahnya. Kacanya ada di dalam toko.
  yield* dialog(S.malBuka.slice(0, 1));
  lagu('sore'); suasana('mal', 1.5);
  let masuk = false;
  const dia = { x: 74, y: GY, dir: 1, ph: -1, f: DIA, o: {} };
  const w = dunia({ len: 660, lain: [dia], kanan: 420, latar: (c, cam) => c.drawImage(latarMal(), -Math.round(cam), 0) });
  w.hero.x = 104;
  w.benda = [{ x: 300, y: 84, nama: 'Beli cookies', *aksi() { yield* dialog(S.cookies); sfx.dapat(); masuk = true; } }];
  setLatar(c => gambarDunia(c, w), () => { ikut(dia, w.hero); kamera(w); });
  kamera(w, true);
  yield* fadeTo(0, 40);
  yield* dialog(S.malBuka.slice(1));
  ui.hint = '\u2190 \u2192 jalan     E lakukan';
  yield* jelajah(w, () => masuk);
  ui.hint = null;
  yield* fadeTo(1, 40);
  yield* cutsceneKaca();
  yield* dialog(S.sate);
  // Malamnya
  lagu('malam'); suasana('kamar', 1);
  st.list = []; st.judul = '7 Nov 2026';
  setLatar(c => gambarTerbelah(c, st));
  yield* fadeTo(0, 40);
  yield* obrolan(st, S.malamChat);
  yield* dialog(S.tutup);
  for (let i = 0; i < 60; i++) { st.kenal = 1 - i / 60 * 0.6; yield; }
  yield* fadeTo(1, 60);
}
