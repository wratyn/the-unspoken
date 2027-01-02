// Bab 7 sampai 9 dan layar judul. Kalimatnya ada di cerita.js.
'use strict';

// ---------- BAB 7: tablet ----------
function gambarTablet(c, isi) {
  R(c, 0, 0, W, H, 'rgba(16,10,24,.62)');
  panel(c, 46, 8, 292, 176, '#1b1526', '#4a3a5c'); R(c, 54, 16, 276, 160, '#fdf8ee');
  c.save(); c.beginPath(); c.rect(54, 16, 276, 160); c.clip(); isi(c); c.restore();
}
function gambarMateri(c, p) {
  for (let y = 40; y < 176; y += 12) R(c, 54, y, 276, 1, '#e8dfd0');
  R(c, 54, 16, 276, 16, '#3f8380'); txt(c, 'Video tutor: Fungsi Kuadrat', 62, 20, '#f4fff8');
  if (T % 60 < 40) pc(c, 298, 24, 3, '#e0566a'); txt(c, 'REC', 305, 20, '#f4fff8');
  const s = 'y = x  - 4x + 3', n = Math.floor(clamp(p / 0.3, 0, 1) * s.length);
  txt(c, s.slice(0, n), 70, 46, '#2a2036', { sc: 2 });
  if (n > 5) txt(c, '2', 70 + textW('y = x') * 2 + 2, 42, '#2a2036');
  const ax = clamp((p - 0.3) / 0.2, 0, 1);
  R(c, 130, 142, 150 * ax, 1, '#5d4a72'); R(c, 170, 166 - 98 * ax, 1, 98 * ax, '#5d4a72');
  if (ax >= 1) { txt(c, 'x', 284, 138, '#5d4a72'); txt(c, 'y', 160, 70, '#5d4a72'); }
  const k = clamp((p - 0.5) / 0.5, 0, 1);
  let px = 0, py = 0;
  if (k > 0) for (let i = 0; i <= 100 * k; i++) { const u = i / 100 * 4.8 - 0.4; px = 170 + u * 22; py = 142 - (u * u - 4 * u + 3) * 14; R(c, px, py, 2, 2, '#d2566a'); }
  if (k > 0 && k < 1) { R(c, px + 2, py - 7, 2, 6, '#2a2036'); R(c, px + 4, py - 12, 2, 6, '#e0954a'); }
}

// Menyusun isi chat dari naskah jadi gelembung
function susunChat(isi) {
  let y = 44; const out = [];
  isi.forEach(([d, t, keras], i) => {
    const buram = typeof t === 'object', l = buram ? null : wrap(t, d ? 158 : 240);
    const h = buram ? 8 + t.b * 9 + 4 : l.length * 10 + 8, w = buram ? 70 + (i * 37) % 60 : Math.max(...l.map(textW)) + 14;
    out.push({ d, n: buram ? t.b : 0, l, keras, y, h, w }); y += h + (d ? 8 : 12);
  });
  return [out, y];
}
function gambarIsiChat(c, st) {
  usap.T = T; usap.st = null;
  R(c, 0, 0, W, H, '#0c0916');
  const g0 = st.gemetar || 0;
  c.save(); c.translate(Math.round(Math.sin(T * 1.7) * g0), Math.round(Math.cos(T * 2.3) * g0 * 0.7));
  panel(c, 46, 8, 292, 184, '#1b1526', '#3a2f4c'); R(c, 54, 16, 276, 168, '#191428');
  c.save(); c.beginPath(); c.rect(54, 34, 276, 150); c.clip();
  st.isi.forEach((m, i) => {
    const y = Math.round(m.y - st.gulir), me = m.d === 'dia', x = me ? 322 - m.w : 62;
    if (y > 190 || y < -40) return;
    if (!m.d) { const k = clamp((150 - y) / 30, 0, 1); c.globalAlpha = k; m.l.forEach((q, k2) => txt(c, q, W / 2, y + 4 + k2 * 10, '#8fd0c4', { al: 'c' })); c.globalAlpha = 1; return; }
    panel(c, x, y, m.w, m.h, m.keras ? '#7a2f48' : me ? '#33424f' : '#33294a', m.keras ? '#d2566a' : me ? '#415461' : '#43385f');
    if (m.l) m.l.forEach((q, k) => txt(c, q, x + 7, y + 5 + k * 10, m.keras ? '#ffe3e0' : '#dfe8ee'));
    else for (let k = 0; k < m.n; k++) for (let q = 0, u = 7; u < m.w - 14; q++) { const l = 5 + (i * 7 + k * 5 + q * 11) % 12; R(c, x + u, y + 6 + k * 9, Math.min(l, m.w - 8 - u), 4, me ? '#4c6070' : '#54466e'); u += l + 3; }
  });
  c.restore();
  R(c, 54, 16, 276, 18, '#2a2342'); pc(c, 66, 25, 5, '#54466e'); txt(c, st.atas, 76, 21, '#c4b3cf');
  c.restore();
}
function* bacaChat(st, chat) {
  const [isi, y] = susunChat(chat.isi);
  Object.assign(st, { mode: 'chat', isi, atas: chat.atas, gulir: -110, maks: Math.max(0, y - 150), beku: 0 });
  yield* wait(20);
  ui.hint = 'Tahan \u2193 untuk membaca';
  while (st.gulir < st.maks) {
    const u = ambilUsap(); if (st.beku > 0) { st.beku--; yield; continue; }
    st.gulir = Math.max(-110, st.gulir + (held.D || held.A ? 0.95 : held.U ? -2 : clamp(-u, -4, 2.2)));
    for (const m of isi) if (!m.lihat && m.y - st.gulir < 116) {
      m.lihat = 1;
      if (m.keras) { st.beku = 80; ui.shake = 16; sfx.duk(); st.gemetar = Math.min(2.4, (st.gemetar || 0) + 0.4); ui.hint = 'Tahan \u2193'; } else if (!m.d) st.beku = 60;
    }
    if (T % 64 === 0) sfx.jantung();
    yield;
  }
  ui.hint = null;
  yield* wait(80);
}
function* bab7() {
  const S = CERITA.bab7;
  lagu('sore'); suasana('siang', 1.5);
  let tahap = 0;
  const st = { mode: null, p: 0 };

  const w = dunia({ len: W, latar: c => c.drawImage(kamarSiang(), 0, 0), kiri: 26, kanan: 356 });
  w.hero.x = 190;
  w.benda = [
    { x: 306, nama: 'Meja', y: 70, gambar: c => tabletKecil(c, 302, 101, tahap === 3), *aksi() {
      if (tahap === 0) { sfx.coret(); yield* dialog(S.rusak); tahap = 1; } else if (tahap === 1) yield* dialog(S.mejaBelum); else tahap = 3;
    } },
    { x: 76, nama: 'Kasur', y: 74, mati: () => tahap > 1, gambar: c => { if (tahap < 2) tabletKecil(c, 78, 104, tahap === 1 && T % 80 < 50); }, *aksi() {
      if (tahap === 0) yield* dialog(S.kasurBelum); else { sfx.dapat(); yield* dialog(S.pinjam); tahap = 2; }
    } }
  ];
  setLatar(c => {
    gambarDunia(c, w);
    if (st.mode === 'rekam') gambarTablet(c, q => gambarMateri(q, st.p));
    if (st.mode === 'chat') gambarIsiChat(c, st);
    if (st.mode === 'gema') gambarGema(c, st.gema);
  }, () => kamera(w));
  yield* fadeTo(0, 50);
  yield* dialog(S.buka);
  ui.hint = '\u2190 \u2192 jalan     E lakukan';
  yield* jelajah(w, () => tahap === 3);
  st.mode = 'rekam'; ui.hint = 'Tahan E untuk menulis dan merekam';
  yield* wait(20);
  while (st.p < 0.62) { if (held.A) { st.p += 0.0021; if (T % 9 === 0) noise(0.03, 0.02, 4000); } yield; }
  ui.hint = null; lagu('biasa');
  yield* dialog(S.telepon.slice(0, 1));
  for (let i = 0; i < 2; i++) { sfx.notif(); yield* wait(50); }
  yield* dialog(S.telepon.slice(1));
  lagu(null); redamSuasana(0.35, 2);
  let dt = 0;
  yield* tahan('Tahan E untuk membuka', 2.2, () => { if (dt++ % 55 === 0) sfx.jantung(); });
  yield* bacaChat(st, S.chat1);
  const rekaman = scene; yield* fadeTo(1, 20); yield* cutsceneTelepon(); scene = rekaman; st.mode = null; yield* fadeTo(0, 30);
  yield* dialog(S.antara);
  dt = 0;
  yield* tahan('Tahan E untuk membuka', 2.6, () => { if (dt++ % 45 === 0) sfx.jantung(); });
  yield* bacaChat(st, S.chat2);

  st.gema = 0; st.mode = 'gema';
  for (let i = 0; i < 210; i++) { st.gema = i; if (i % Math.max(6, 36 - (i / 6 | 0)) === 0) { sfx.duk(); ui.shake = 6; } yield; }
  ui.fade = 1; ui.fadeCol = '#000';
  yield* wait(90);
  yield* dialog(S.sesudah.slice(0, 1)); yield* cutsceneDuaVersi();
  yield* dialog(S.sesudah.slice(1));
}
function gambarGema(c, t) {
  R(c, 0, 0, W, H, '#0a0612');
  const n = Math.floor(Math.pow(t / 210, 2) * 130) + 1, r = rng(77);
  for (let i = 0; i < n; i++) {
    const k = CERITA.kata[i % 3], sc = r() < 0.2 ? 3 : r() < 0.5 ? 2 : 1, a = r();
    c.globalAlpha = 0.35 + a * 0.65;
    txt(c, k, r() * W + Math.sin(T + i) * 0.8, i === 0 ? 100 : r() * H - 6, a > 0.7 ? '#ffe3e0' : a > 0.35 ? '#d2566a' : '#7a2f48', { al: 'c', sc });
  }
  c.globalAlpha = 1;
}

// ---------- BAB 8: dunia batin ----------
const TANAH = [[0, 300, GY], [326, 610, GY], [636, 940, GY], [966, 1250, GY], [1276, 1640, GY], [214, 276, 122], [720, 784, 122], [1044, 1108, 122]];
function gambarCermin(c, x, y, beres) {
  R(c, x - 17, y - 74, 34, 74, '#1b1230'); R(c, x - 16, y - 73, 32, 72, beres ? '#f3c677' : '#8c5aa8'); R(c, x - 13, y - 70, 26, 66, beres ? '#ffe9c2' : '#2c1a4c');
  for (let i = 0; i < 26; i++) R(c, x - 13 + i, y - 40 - i, 1, 9, beres ? '#fff8e6' : '#43306a');
  if (!beres) for (const p of [[0, 0], [1, 2], [3, 3], [4, 6], [2, 9], [-2, 5], [-4, 8], [7, 5], [9, 9]]) R(c, x - 2 + p[0], y - 52 + p[1] * 2, 1, 3, '#c9a0e8');
}
function* geserCermin(st, i) {
  const awal = [[2, -1, 1], [-2, 1, 3, -1], [1, -3, 2, -1, 2]][i], off = awal.slice();
  const badan = i === 0, img = badan ? person(AKU, 'jalan', -1) : portrait(AKU, 'sedih');
  const sel = { k: 0 }, q = st.cermin = { i, off, sel, img, badan, t: 0, beres: 0 };
  ui.hint = '\u2191 \u2193 pilih     \u2190 \u2192 geser';
  yield;
  while (off.some(v => v)) {
    q.t++;
    if (hit.U) { sel.k = (sel.k + off.length - 1) % off.length; sfx.pilih(); }
    if (hit.D) { sel.k = (sel.k + 1) % off.length; sfx.pilih(); }
    const d = (hit.R ? 1 : 0) - (hit.L ? 1 : 0);
    if (d) { off[sel.k] = clamp(off[sel.k] + d, -4, 4); sfx.geser(); }
    yield;
  }
  ui.hint = null;
  if (!badan) q.img = portrait(AKU, 'netral');
  sfx.pecah(); ui.shake = 12;
  for (let k = 0; k < 70; k++) { q.beres = k; yield; }
  yield* dialog(CERITA.bab8.sesudahCermin[i]);
  st.cermin = null;
}
function gambarGeser(c, q) {
  R(c, 0, 0, W, H, 'rgba(8,5,20,.86)');
  const s = 2, iw = q.img.width * s, sh = q.badan ? 58 : 72, ih = sh * s, fx = W / 2 - 72, fy = 5, fw = 144, fh = 152;
  R(c, fx - 6, fy - 2, fw + 12, fh + 4, q.beres ? '#f3c677' : '#8c5aa8'); R(c, fx - 3, fy, fw + 6, fh, '#1b1230');
  dgrad2(c, fx, fy + 3, fw, fh - 6, q.beres ? '#ffd9a0' : '#3a2560', q.beres ? '#e8a878' : '#231540');
  c.save(); c.beginPath(); c.rect(fx, fy + 3, fw, fh - 6); c.clip();
  const n = q.off.length, x0 = Math.round(W / 2 - iw / 2), y0 = fy + fh - 5 - ih;
  for (let k = 0; k < n; k++) {
    const a = Math.round(sh * k / n), b = Math.round(sh * (k + 1) / n), dx = q.off[k] * 11;
    c.drawImage(q.img, 0, a, q.img.width, b - a, x0 + dx, y0 + a * s, iw, (b - a) * s);
    if (!q.beres && q.sel.k === k) { c.globalAlpha = 0.6 + 0.3 * Math.sin(T / 6); R(c, fx, y0 + a * s, fw, 1, '#f3c677'); R(c, fx, y0 + b * s - 1, fw, 1, '#f3c677'); c.globalAlpha = 1; }
  }
  if (q.i === 0) c.globalAlpha = 1;
  c.restore();
  const k = CERITA.kata[q.i];
  if (!q.beres) {
    txt(c, k, 56, 40 + Math.sin(T / 14) * 4, '#d2566a', { al: 'c' }); txt(c, k, W - 56, 84 + Math.sin(T / 11) * 4, '#d2566a', { al: 'c' });
    txt(c, k, 60, 122 + Math.sin(T / 9) * 3, '#7a2f48', { al: 'c' }); txt(c, k, W - 54, 28 + Math.sin(T / 17) * 3, '#7a2f48', { al: 'c' });
    if (!ui.dlg) txt(c, CERITA.bab8.cermin, W / 2, 172, '#e8dcff', { al: 'c' });
  } else {
    let r = rng(4);
    for (const p of [[56, 40], [W - 56, 84]]) { let x = p[0] - textW(k) / 2; for (const ch of k) { txt(c, ch, x + (r() - 0.5) * q.beres, p[1] + q.beres * q.beres * 0.05 * (0.5 + r()), '#7a2f48'); x += textW(ch) + 1; } }
  }
}
function dgrad2(c, x, y, w, h, a, b) { const gr = c.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, a); gr.addColorStop(1, b); c.fillStyle = gr; c.fillRect(x, y, w, h); }
function* bab8() {
  const S = CERITA.bab8;
  lagu('batin'); suasana('hampa', 1.5);
  const L = 1640, r = rng(12), acak = rng(91);
  const [lt, lc] = mk(L, H);
  for (const t of TANAH) lantaiBatin(lc, t[0], t[1], t[2], r);
  const st = { cermin: null, hangat: 0 };
  const h = { x: 40, y: GY, dir: 1, ph: -1, f: AKU, o: {}, vy: 0, aman: 40, kebal: 0 };
  const w = dunia({ len: L, hero: h });
  const cer = [{ x: 480 }, { x: 860 }, { x: 1190 }], ken = [{ k: 'foto', x: 245, y: 84 }, { k: 'stiker', x: 752, y: 84 }, { k: 'tako', x: 1076, y: 84 }];
  const by = { x: 1500, y: GY, dir: -1, ph: -1, f: FACES.bayang, o: {}, sk: 1 };
  let kata = [], tempel = [], cd = 60, jatuh = false;
  setLatar(c => {
    const b = latarBatin();
    c.drawImage(b.sky, 0, 0);
    // tablet sebagai bulan
    const mx = 292 - w.cam * 0.03;
    glow(c, mx, 46, 80, '#8f7ae0', 0.5); panel(c, Math.round(mx - 24), 26, 48, 34, '#d9e8ff', '#1b1230');
    for (let i = 0; i < 3; i++) { R(c, mx - 18 + (i % 2) * 14, 32 + i * 8, 22, 5, i === 1 ? '#d2566a' : '#9aa8d0'); }
    c.drawImage(b.far, -Math.round(w.cam * 0.35), 0);
    c.save(); c.translate(-Math.round(w.cam), 0);
    c.drawImage(lt, 0, 0);
    cer.forEach(m => gambarCermin(c, m.x, GY, m.beres));
    for (const k of ken) if (!k.ambil) { const y = k.y + Math.round(Math.sin(T / 20) * 3); glow(c, k.x, y, 26, '#c9a0e8', 0.4); c.drawImage(polaroid(k.k, true), k.x - 11, y - 13, 23, 26); }
    for (const q of kata) {
      if (q.y < GY) { const u = clamp((q.y + 20) / 150, 0.1, 1); c.globalAlpha = 0.25 + u * 0.4; R(c, q.x - q.w / 2 * u, GY + 1, q.w * u, 2, '#d2566a'); c.globalAlpha = 1; }
      txt(c, q.t, q.x, q.y, '#ff8a94', { al: 'c', sh: '#4a1838' });
    }
    if (by.x < w.cam + W + 60 && !by.hilang) {
      c.save(); c.translate(by.x, GY); c.scale(by.sk, by.sk); c.translate(-by.x, -GY); glow(c, by.x, GY - 26, 50, '#6a4ad0', 0.4); drawP(c, by.f, by.x, GY, by.dir, by.pose || 'jalan', by.ph); c.restore();
    }
    drawP(c, AKU, h.x, h.y, h.dir, h.pose || 'jalan', h.ph);
    tempel.forEach((q, i) => txt(c, q.t, h.x + q.ox + Math.sin(T / 15 + i) * 2, h.y - 46 + i * 9, '#ff8a94', { al: 'c', sh: '#4a1838' }));
    for (const q of w.fx) R(c, q.x, q.y, 2, 2, q.col);
    c.restore();
    if (st.hangat > 0) { c.globalAlpha = st.hangat * 0.4; R(c, 0, 0, W, H, '#ffb878'); c.globalAlpha = 1; }
    if (st.cermin) gambarGeser(c, st.cermin);
  }, () => { kamera(w); tickFx(w); });
  const pecahan = (x, y, col) => { for (let i = 0; i < 12; i++) w.fx.push({ x: x + (Math.random() - 0.5) * 30, y: y + Math.random() * 6, vx: (Math.random() - 0.5) * 1.6, vy: -Math.random() * 1.4, n: 26, col }); };
  kamera(w, true);
  yield* fadeTo(0, 60);
  yield* dialog(S.buka);
  ui.hint = '\u2190 \u2192 jalan     \u2191 lompat     hindari kata-katanya';
  const mulai = T;
  while (h.x < 1452) {
    if (T - mulai === 480) ui.hint = null;
    const n = tempel.length, v = 1.45 - n * 0.13;
    gerak(h, (held.R ? v : 0) - (held.L ? v : 0));
    const next = cer.findIndex(m => !m.beres);
    h.x = clamp(h.x, 12, L - 12);
    const py = h.y, diTanah = () => TANAH.find(t => h.x > t[0] - 4 && h.x < t[1] + 4 && Math.abs(h.y - t[2]) < 0.5);
    if (hit.J && diTanah()) { h.vy = -4.6 + n * 0.1; sfx.lompat(); }
    h.vy = Math.min(5, h.vy + 0.2); h.y += h.vy;
    for (const t of TANAH) if (h.vy >= 0 && py <= t[2] + 0.01 && h.y >= t[2] && h.x > t[0] - 4 && h.x < t[1] + 4) { h.y = t[2]; h.vy = 0; if (t[2] === GY) h.aman = clamp(h.x, t[0] + 14, t[1] - 14); }
    if (h.vy) h.ph = 1;
    if (h.y > H + 50) { h.x = h.aman; h.y = 40; h.vy = 0; sfx.duk(); }
    // kata-kata jatuh; berhenti setelah cerminnya beres
    if (next >= 0 && --cd <= 0) {
      const t = CERITA.kata[next + Math.floor(acak() * (3 - next))];
      kata.push({ t, w: textW(t), x: h.x + (acak() - 0.35) * 130, y: -10 });
      cd = 62 - next * 8;
    }
    if (h.kebal > 0) h.kebal--;
    kata = kata.filter(q => {
      q.y += 1.55;
      if (!h.kebal && Math.abs(q.x - h.x) < q.w / 2 + 4 && q.y + 7 > h.y - 48 && q.y < h.y - 6) {
        h.kebal = 40; ui.shake = 10; sfx.duk();
        if (tempel.length < 5) tempel.push({ t: q.t, ox: (acak() - 0.5) * 18 });
        return false;
      }
      if (q.y > GY - 6) { pecahan(q.x, GY - 4, '#d2566a'); return false; }
      return true;
    });
    for (const k of ken) if (!k.ambil && Math.abs(k.x - h.x) < 14 && Math.abs(h.y - 26 - k.y) < 34) {
      k.ambil = true; kata = []; gerak(h, 0); pecahan(k.x, k.y, '#c9a0e8'); sfx.masuk();
      yield* dialog(S.kenangan[k.k]); cd = 70;
    }
    if (next >= 0 && h.x >= cer[next].x - 18 && h.y === GY) {
      gerak(h, 0); kata = []; ui.hint = null; h.x = cer[next].x - 18;
      yield* geserCermin(st, next);
      cer[next].beres = true; tempel = tempel.filter(q => q.t !== CERITA.kata[next]); cd = 80;
    } else if (next >= 0) h.x = Math.min(h.x, cer[next].x - 18);
    yield;
  }
  tempel = []; ui.hint = null; gerak(h, 0); h.y = GY;
  yield* dialog(S.bayang);
  for (;;) {
    const p = yield* choose(S.pilihan);
    if (p === 0) {
      for (let i = 0; i < 16; i++) { h.x += i < 8 ? 2 : -2; yield; }
      sfx.duk(); ui.shake = 14;
      for (let i = 0; i < 20; i++) { by.sk = Math.min(1.7, by.sk + 0.015); yield; }
      yield* dialog(S.lawan);
    } else if (p === 1) {
      for (let i = 0; i < 70; i++) { gerak(h, -1.5); gerak(by, -1.5); yield; }
      gerak(h, 0); gerak(by, 0); h.dir = 1;
      yield* dialog(S.lari);
    } else break;
  }
  while (by.x - h.x > 17) { gerak(h, 0.8); by.sk = Math.max(1, by.sk - 0.02); yield; }
  gerak(h, 0); by.sk = 1; h.pose = by.pose = 'peluk';
  yield* tahan('Tahan E untuk memeluk', 3.5, v => { st.hangat = v; if (T % 24 === 0 && held.A) tone(hz(MOTIF[Math.floor(v * 15) * 2] || 76), 1, 'sine', 0.08); });
  yield* dialog(S.peluk);
  yield* fadeTo(1, 80, '#fff0d8');
  yield* fadeTo(1, 1, '#07060c');
}
// ---------- BAB 9: empat jam, lalu Senin ----------
function* bab9() {
  const S = CERITA.bab9;
  lagu('sepi'); suasana('siang', 1.5);
  yield* dialog(S.buka);
  const st = { jam: 13, dia: 0 }; // datang jam 1 siang, pulang jam 9 malam
  const h = { x: 150, dir: 1, ph: -1 }, d = { x: 400, dir: -1, ph: -1 };
  setLatar(c => {
    c.drawImage(kamarSiang(), 0, 0);
    const k = clamp((st.jam - 16) / 3, 0, 1);
    c.globalAlpha = k; for (const x of [154, 194]) dgrad2(c, x, 30, x === 154 ? 37 : 36, 58, '#141a40', k < 0.7 ? '#b8687a' : '#4a3a6c'); // langit di jendela ikut malam
    c.globalAlpha = 0.25 * (1 - k); R(c, 0, 0, W, H, '#4a2a4c'); c.globalAlpha = 0.6 * k; R(c, 0, 0, W, H, '#141636'); c.globalAlpha = 1;
    glow(c, 344, 90, 90, '#ffc070', 0.25 + k * 0.4);
    panel(c, 10, 8, 40, 15, '#1b1526', '#8d7596'); const m = Math.floor((st.jam % 1) * 60); txt(c, Math.floor(st.jam) + '.' + String(m).padStart(2, '0'), 30, 12, '#ffe9c2', { al: 'c' });
    if (st.gelap) { c.globalAlpha = st.gelap; R(c, 0, 0, W, H, '#0e0b1a'); c.globalAlpha = 1; }
    shadow(c, h.x, GY + 9, 20); drawP(c, AKU, h.x, GY + 8, h.dir, 'jalan', h.ph);
    if (d.x < 396) { shadow(c, d.x, GY + 9, 20); drawP(c, DIA, d.x, GY + 8, d.dir, 'jalan', d.ph); }
  });
  yield* fadeTo(0, 60);
  for (let i = 0; i < 3; i++) { sfx.duk(); yield* wait(16); }
  yield* wait(30);
  while (d.x > 206) { gerak(d, -1); yield; } gerak(d, 0);
  yield* dialog(S.putus);
  yield* choose(S.kunci1);
  const waktu = function* (ke) { while (st.jam < ke) { st.jam += 0.012; yield; } };
  yield* waktu(13.5);
  yield* dialog(S.peluk);
  // Dia mendekat, aku mundur
  ui.hint = S.mundur;
  let mundur = 0;
  while (mundur < 60) {
    if (d.x - h.x > 26) gerak(d, -0.5); else gerak(d, 0);
    if (held.L && h.x > 60) { gerak(h, -0.8); h.dir = 1; mundur++; } else gerak(h, 0);
    h.dir = 1; yield;
  }
  ui.hint = null; gerak(h, 0); h.dir = 1; gerak(d, 0);
  yield* dialog(S.debat);
  const kamarku = scene; yield* fadeTo(1, 30); yield* cutsceneDebat(st); scene = kamarku; lagu('sepi'); yield* fadeTo(0, 40);
  yield* dialog(S.balik);
  for (let i = 0; i < 40; i++) { st.gelap = i / 40 * 0.62; yield; }
  // Bar percaya tidak pernah bisa penuh. Memang begitu.

  const batas = [0.7, 0.84, 0.95];
  for (let i = 0; i < 3; i++) {
    yield* dialog(S.percaya[i]);
    ui.hold = { label: 'Tahan E untuk percaya', v: 0 };
    while (held.A) yield;
    while (ui.hold.v < batas[i]) {
      const sisa = batas[i] - ui.hold.v;
      ui.hold.v = Math.max(0, ui.hold.v + (held.A ? Math.max(0.0011, sisa * 0.014) : -0.012));
      if (sisa < 0.006 && held.A) break;
      if (T % 58 === 0) sfx.jantung();
      yield;
    }
    sfx.coret(); ui.shake = 14; ui.hold.col = '#d2566a';
    while (ui.hold.v > 0) { ui.hold.v = Math.max(0, ui.hold.v - 0.03); yield; }
    yield* wait(30);
    ui.hold = null;
  }
  for (let i = 0; i < 30; i++) { st.gelap = 0.62 * (1 - i / 30); yield; }
  suasana('kamar', 2); while (st.jam < 21) { st.jam = Math.min(21, st.jam + 0.022); yield; }
  while (d.x < 400) { gerak(d, 1.1); yield; }
  yield* wait(40);
  yield* dialog(S.jam9);
  yield* fadeTo(1, 60);
  // Senin
  lagu('biasa'); suasana('hujan', 1.5);
  yield* dialog(S.senin);
  const sudah = {}, w = dunia({ latar: (c, cam) => drawJalan(c, latarKelabu(), cam), kanan: 860 });
  Object.assign(w.hero, { x: 60, o: { tudung: true } });
  w.lain = [{ x: 252, y: GY, dir: -1, ph: -1, f: FACES.teman, o: {} }];
  const obrol = function* (k) { yield* dialog(S[k].tanya); yield* choose(S[k].pilih); yield* dialog(S[k].balas); sudah[k] = true; };
  w.benda = [
    { x: 252, nama: 'Cerita', y: 80, mati: () => sudah.teman, aksi: () => obrol('teman') },
    { x: 384, nama: 'Lihat', y: 92, mati: () => sudah.kaca, aksi: () => obrol('kaca') },
    { x: 700, nama: 'Pulang', y: 80, *aksi() { if (!sudah.teman || !sudah.kaca) yield* dialog(S.belum); else sudah.pulang = true; } }
  ];
  const hujan = Array.from({ length: 70 }, () => [Math.random() * 420, Math.random() * H]);
  setLatar(c => {
    gambarDunia(c, w);
    c.fillStyle = 'rgba(190,205,230,.45)';
    for (const p of hujan) c.fillRect(Math.round(p[0]), Math.round(p[1]), 1, 5);
  }, () => { kamera(w); for (const p of hujan) { p[1] += 4.2; p[0] -= 0.7; if (p[1] > H) { p[1] = -6; p[0] = Math.random() * 420; } } });
  kamera(w, true);
  yield* fadeTo(0, 60);
  ui.hint = '\u2190 \u2192 jalan     E lakukan';
  yield* jelajah(w, () => sudah.pulang);
  ui.hint = null;
  yield* dialog(S.tutup);
  yield* fadeTo(1, 70);
}

// ---------- Judul ----------
const BAB = [prolog, bab1, bab2, bab3, bab4, bab5, bab6, bab7, bab8, bab9, bab10, bab11, bab12, bab13, bab14]; // nomor 0 = prolog
function* mainkan(i) {
  for (; i < BAB.length; i++) {
    ui.hint = ui.hold = ui.toast = null; ui.fadeCol = '#07060c'; lagu(null); suasana(null, 1.5);
    yield* kartu(i ? 'Bab ' + i : 'Prolog', CERITA.judul[i]);
    yield* BAB[i]();
  }
  yield* tahunBaru(); yield* penutup();
}
function* titleScreen() {
  Object.assign(ui, { dlg: null, pick: null, card: null, hold: null, hint: null, bar: null, toast: null, fadeCol: '#07060c' });
  lagu('malam'); suasana('jalan', 2);
  const t0 = T; let mode = 'menu', i = 0, cam = 250;
  setLatar(c => {
    drawJalan(c, latarSore(), cam);
    glow(c, 270, 96, 140, '#ffb060', 0.3);
    shadow(c, 92, GY + 1, 20); drawP(c, AKU, 92, GY, 1, 'jalan', -1); shadow(c, 318, GY + 1, 20); drawP(c, DIA, 318, GY, 1, 'jalan', -1);
    const s = 'the unspoken', kecil = mode !== 'menu', tw = textW(s) * (kecil ? 2 : 4), x = W / 2 - tw / 2, k = clamp((T - t0 - 70) / 45, 0, 1);
    txt(c, s, W / 2, 28, '#fff4dc', { al: 'c', sc: kecil ? 2 : 4, sh: '#4a2a48' });
    for (let q = 0; q < (tw + 16) * k; q += 2) R(c, x - 8 + q, (kecil ? 43 : 44) + Math.round(Math.sin(q * 0.05) * 3), 3, 3, '#d2566a');
    const list = mode === 'menu' ? ['Mulai', 'Pilih bab'] : CERITA.judul.map((j, n) => (n || 'Prolog') + '. ' + j);
    const w = 176, y0 = mode === 'menu' ? 162 : 51, b = mode === 'menu' ? 13 : 10;
    panel(c, W / 2 - w / 2, y0, w, list.length * b + 7, '#241c31', '#8d7596');
    list.forEach((l, n) => { if (n === i) R(c, W / 2 - w / 2 + 3, y0 + 3 + n * b, w - 6, b, '#43345a'); txt(c, l, W / 2, y0 + 3 + (b >> 1) - 3 + n * b, n === i ? '#ffe0a0' : '#c4b3cf', { al: 'c' }); });
    if (mode === 'menu') txt(c, 'Memuat ejekan soal fisik dan hubungan yang berat.  M: suara', W / 2, 203, '#e8d4dc', { al: 'c', sh: '#2a1c2e' });
  });
  yield* fadeTo(0, 40);
  for (;;) {
    const n = mode === 'menu' ? 2 : BAB.length;
    if (hit.U) { i = (i + n - 1) % n; sfx.pilih(); }
    if (hit.D) { i = (i + 1) % n; sfx.pilih(); }
    if (hit.B && mode !== 'menu') { mode = 'menu'; i = 0; }
    if (hit.A) {
      sfx.kirim();
      if (mode === 'menu' && i === 1) { mode = 'bab'; i = 0; }
      else { yield* fadeTo(1, 40); const m = mode === 'menu' ? 0 : i; yield* mainkan(m); lagu('malam'); mode = 'menu'; i = 0; return; }
    }
    yield;
  }
}

// index.html?cutscene : langsung ke cutscene pulang konser. ?cutscene=belajar / indah / tahunbaru / album / simulasi untuk yang lain (suara baru boleh menyala setelah ada tombol ditekan)
function* pratinjau() {
  ui.fade = 0; setLatar(() => {}); ui.hint = 'E: mulai cutscene';
  while (!hit.A) yield;
  ui.hint = null; ui.fade = 1; yield* ({ belajar: cutsceneBelajar, indah: bab13, tahunbaru: tahunBaru, album: cutsceneAlbum, simulasi: cutsceneSimulasi }[new URLSearchParams(location.search).get('cutscene')] || cutsceneGandeng)();
}
const pilihBab = parseInt(new URLSearchParams(location.search).get('bab'), 10);
co = new URLSearchParams(location.search).has('cutscene') ? pratinjau() : pilihBab >= 0 && pilihBab < BAB.length ? mainkan(pilihBab) : titleScreen();
requestAnimationFrame(t => { lastT = t; requestAnimationFrame(frame); });