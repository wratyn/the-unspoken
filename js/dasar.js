// Alat bersama untuk semua bab: dunia berjalan, layar chat, layar terbelah.
'use strict';

const AKU = FACES.aku, DIA = FACES.dia;
const setLatar = (draw, update) => { scene = { draw, update }; };

// ---------- Dunia berjalan ----------
function dunia(o) {
  return Object.assign({ len: 1040, cam: 0, hero: { x: 60, y: GY, dir: 1, ph: -1, f: AKU, o: {} }, lain: [], benda: [], dekat: null, fx: [] }, o);
}
function gerak(h, dx) {
  if (dx) { h.dir = Math.sign(dx); h.x += dx; h.w = (h.w || 0) + Math.abs(dx) * 0.135; h.ph = Math.floor(h.w) & 7; }
  else { h.ph = -1; h.w = 0; }
}
function ikut(d, h) { // d berjalan menemani h
  const tx = h.x - 27, dx = tx - d.x;
  if (Math.abs(dx) > 3) gerak(d, clamp(dx * 0.2, -1.35, 1.35)); else { gerak(d, 0); d.dir = h.ph < 0 ? (h.x > d.x ? 1 : -1) : h.dir; }
}
function kamera(w, cepat) {
  const t = clamp(w.hero.x - W / 2 + w.hero.dir * 22, 0, w.len - W);
  w.cam += (t - w.cam) * (cepat ? 1 : 0.07);
}
function gambarDunia(c, w) {
  w.latar(c, w.cam);
  c.save(); c.translate(-Math.round(w.cam), 0);
  for (const b of w.benda) if (b.gambar) b.gambar(c, b);
  for (const p of [...w.lain, w.hero]) { shadow(c, p.x, p.y + 1, 20); drawP(c, p.f, p.x, p.y, p.dir, p.pose || 'jalan', p.ph, p.o); }
  for (const q of w.fx) q.t ? txt(c, q.t, q.x, q.y, q.col, { al: 'c' }) : R(c, q.x, q.y, q.s || 2, 1, q.col);
  if (w.dekat && !ui.dlg && !ui.pick && !ui.bar && !ui.hold) {
    const b = w.dekat, y = (b.y || GY - 66) + Math.round(Math.sin(T / 12)), tw = textW(b.nama) + 22;
    panel(c, Math.round(b.x - tw / 2), y, tw, 14, '#fff4dc', '#2a2036');
    R(c, b.x - tw / 2 + 3, y + 3, 9, 8, '#2a2036'); txt(c, 'E', b.x - tw / 2 + 5, y + 3, '#ffe0a0');
    txt(c, b.nama, b.x - tw / 2 + 15, y + 3, '#2a2036');
  }
  c.restore();
}
function tickFx(w) {
  w.fx = w.fx.filter(q => { q.x += q.vx; q.y += q.vy; return --q.n > 0; });
}
function* jelajah(w, selesai) {
  for (;;) {
    const h = w.hero;
    gerak(h, (held.R ? 1.25 : 0) - (held.L ? 1.25 : 0));
    h.x = clamp(h.x, w.kiri || 14, w.kanan || w.len - 14);
    w.dekat = null;
    let best = 26;
    for (const b of w.benda) {
      if (b.mati && b.mati()) continue;
      const d = Math.abs(b.x - h.x);
      if (d < best) { best = d; w.dekat = b; }
    }
    if (w.dekat && hit.A) {
      const b = w.dekat;
      gerak(h, 0);
      if (Math.abs(b.x - h.x) > 6) h.dir = Math.sign(b.x - h.x);
      yield;
      yield* b.aksi(b);
    }
    if (selesai()) { gerak(h, 0); w.dekat = null; return; }
    yield;
  }
}

// ---------- Layar terbelah dan chat ----------
const jam = t => { t = Math.max(0, Math.ceil(t)); return String(t / 60 | 0).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); };
function gambarTerbelah(c, st) {
  // st: list, t (sisa detik), judul, kenal (0..1 seberapa kelihatan dia), aku (0..1)
  c.drawImage(kamar('aku', true), 0, 0);
  c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(kamar('dia', true), 0, 0); c.restore();
  drawP(c, AKU, 52, 144, 1, 'duduk', -1);
  glow(c, 68, 116, 36, '#7fb8e8', 0.4);
  drawP(c, DIA, W - 52, 144, -1, 'duduk', -1, { sil: '#130d22' });
  if (st.kenal > 0) { c.globalAlpha = st.kenal; drawP(c, DIA, W - 52, 144, -1, 'duduk', -1); c.globalAlpha = 1; }
  glow(c, W - 68, 116, 36, '#7fb8e8', 0.4);
  R(c, 108, 0, 168, H, '#0e0b1a'); R(c, 110, 0, 164, H, '#1d1830'); R(c, 110, 0, 164, 25, '#2a2342'); R(c, 110, 25, 164, 1, '#43385f');
  if (st.t != null) txt(c, jam(st.t), W / 2, 6, st.t < 61 ? '#f08a8a' : '#ffe9c2', { al: 'c', sc: 2 });
  else if (st.judul) txt(c, st.judul, W / 2, 9, '#ffe9c2', { al: 'c' });
  gambarChat(c, st, 116, 30, 152, st.bawah || 142);
}
function gambarChat(c, st, x, y0, w, y1) {
  c.save(); c.beginPath(); c.rect(x - 4, y0, w + 8, y1 - y0); c.clip();
  let y = y1 - 4 + (st.geser || 0);
  if (st.geser > 0) st.geser = Math.max(0, st.geser - 1.5);
  if (st.ketik) {
    y -= 14;
    if (st.ketik === 1) { panel(c, x, y, 25, 12, '#4a3a5c', '#5d4a72'); for (let i = 0; i < 3; i++) R(c, x + 6 + i * 5, y + 5 - (Math.floor(T / 8) % 3 === i ? 1 : 0), 2, 2, '#f3c677'); }
    else txt(c, st.ketik, x + 2, y + 2, '#a08bb0');
  }
  for (let i = st.list.length - 1; i >= 0 && y > y0 - 40; i--) {
    const m = st.list[i];
    if (!m.l) { m.l = wrap(m.t, 116); m.w = Math.max(...m.l.map(textW)) + 12; m.h = m.l.length * 10 + 6; }
    y -= m.h + 4;
    const me = m.d === 'aku', px = me ? x + w - m.w : x;
    panel(c, px, y, m.w, m.h, me ? '#3f8380' : '#4a3a5c', me ? '#5fa39c' : '#5d4a72');
    m.l.forEach((ln, k) => txt(c, ln, px + 6, y + 4 + k * 10, me ? '#f4fff8' : '#ffeedd'));
  }
  c.restore();
}
function* kirim(st, d, t, ketik) {
  if (d === 'dia') { st.ketik = 1; yield* wait(ketik || 34 + t.length); st.ketik = null; }
  st.list.push({ d, t }); st.geser = 14;
  d === 'dia' ? sfx.masuk() : sfx.kirim();
  yield* wait(26);
}

// Kirim satu per satu; pesan milik aku menunggu pemain menekan E
function* obrolan(st, list) {
  for (const [d, t] of list) {
    if (d === 'aku') { ui.hint = 'E: kirim'; st.siap = true; while (!hit.A) yield; ui.hint = null; st.siap = false; yield* kirim(st, d, t); }
    else yield* kirim(st, d, t, 26 + t.length * 0.6);
  }
  yield* wait(30);
}
// Satu pesan saja, di atas adegan apa pun
function* pesanTunggal(dari, isi) {
  const lama = scene, l = wrap(isi, 190), h = l.length * 11 + 30;
  let t = 0;
  setLatar(c => {
    lama.draw(c); const k = clamp(t / 16, 0, 1);
    R(c, 0, 0, W, H, 'rgba(14,10,24,' + 0.6 * k + ')');
    const y = Math.round(80 - h / 2 + (1 - k) * 40);
    panel(c, W / 2 - 110, y, 220, h, '#2a2342', '#8d7596'); txt(c, dari, W / 2 - 100, y + 7, '#f3c677');
    l.forEach((q, i) => txt(c, q, W / 2 - 100, y + 21 + i * 11, '#fff4dc'));
  }, () => { t++; if (lama.update) lama.update(); });
  sfx.notif();
  yield* wait(50);
  ui.hint = 'E: lanjut'; while (!hit.A) yield; ui.hint = null;
  scene = lama; yield;
}
