// Mesin game: kanvas, font pixel, input, suara, dialog, dan alur adegan.
'use strict';

const W = 384, H = 216;
const cv = document.getElementById('game');
const g = cv.getContext('2d');
cv.width = W; cv.height = H;
// Cutscene digambar 3x lebih halus supaya kamera dan cahayanya mulus. Bab biasa tetap 1x.
let SK = 1;
function resolusi(n) {
  if (SK === n) return;
  SK = n; cv.width = W * n; cv.height = H * n;
  cv.style.imageRendering = n > 1 ? 'auto' : '';
}

function resize() {
  const s = Math.min(innerWidth / W, innerHeight / H);
  const k = s >= 2 ? Math.floor(s * 2) / 2 : s;
  cv.style.width = W * k + 'px';
  cv.style.height = H * k + 'px';
}
addEventListener('resize', resize);
resize();

function mk(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.imageSmoothingEnabled = false;
  return [c, x];
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Font 5x7 (tiap huruf 5 kolom, bit 0 = atas) ----------
const FONT_HEX =
  '0000000000|00005F0000|0007000700|147F147F14|242A7F2A12|2313086462|3649562050|0000070000|' +
  '001C224100|0041221C00|2A1C7F1C2A|08083E0808|0080603000|0808080808|0000606000|2010080402|' +
  '3E5149453E|00427F4000|4261514946|2141454B31|1814127F10|2745454539|3C4A494930|0171090503|' +
  '3649494936|064949291E|0000360000|0080560000|0814224100|1414141414|0041221408|0201510906|' +
  '324979413E|7E1111117E|7F49494936|3E41414122|7F4141413E|7F49494941|7F09090901|3E41414972|' +
  '7F0808087F|00417F4100|2040413F01|7F08142241|7F40404040|7F020C027F|7F0408107F|3E4141413E|' +
  '7F09090906|3E4151215E|7F09192946|4649494931|01017F0101|3F4040403F|1F2040201F|3F4038403F|' +
  '6314081463|0708700807|6151494543|007F414100|0204081020|0041417F00|0402010204|8080808080|' +
  '0001020400|2054545478|7F48444438|3844444420|384444487F|3854545418|087E090102|18A4A4A47C|' +
  '7F08040478|00447D4000|4080847D00|7F10284400|00417F4000|7C04180478|7C08040478|3844444438|' +
  'FC24242418|18242418FC|7C08040408|4854545420|043F444020|3C4040207C|1C2040201C|3C4030403C|' +
  '4428102844|1CA0A0A07C|4464544C44|0008364100|00007F0000|0041360800|0804080810';
const GLYPH = {};
FONT_HEX.split('|').forEach((h, i) => {
  let cols = [];
  for (let k = 0; k < 10; k += 2) cols.push(parseInt(h.substr(k, 2), 16));
  if (i === 0) cols = [0, 0];
  else {
    while (cols.length > 1 && !cols[0]) cols.shift();
    while (cols.length > 1 && !cols[cols.length - 1]) cols.pop();
  }
  GLYPH[String.fromCharCode(32 + i)] = cols;
});
GLYPH['\u2665'] = [0x0E, 0x1F, 0x3E, 0x7C, 0x3E, 0x1F, 0x0E];
GLYPH['\u2192'] = [0x08, 0x08, 0x2A, 0x1C, 0x08];
GLYPH['\u2190'] = [0x08, 0x1C, 0x2A, 0x08, 0x08];
GLYPH['\u2191'] = [0x04, 0x02, 0x7F, 0x02, 0x04];
GLYPH['\u2193'] = [0x10, 0x20, 0x7F, 0x20, 0x10];

function textW(s) {
  let w = 0;
  for (const ch of s) w += (GLYPH[ch] || GLYPH['?']).length + 1;
  return Math.max(0, w - 1);
}
let textCache = new Map();
function textImg(s, col) {
  const key = col + s;
  let c = textCache.get(key);
  if (c) return c;
  if (textCache.size > 600) textCache = new Map();
  const [cn, x] = mk(Math.max(1, textW(s)), 8);
  x.fillStyle = col;
  let px = 0;
  for (const ch of s) {
    const gl = GLYPH[ch] || GLYPH['?'];
    for (let i = 0; i < gl.length; i++)
      for (let b = 0; b < 8; b++) if (gl[i] >> b & 1) x.fillRect(px + i, b, 1, 1);
    px += gl.length + 1;
  }
  textCache.set(key, cn);
  return cn;
}
// o: {al:'c'|'r', sh:warnaBayangan, sc:skala}
function txt(c, s, x, y, col, o) {
  if (!s) return;
  o = o || {};
  const sc = o.sc || 1, w = textW(s) * sc;
  if (o.al === 'c') x -= w / 2;
  if (o.al === 'r') x -= w;
  x = Math.round(x); y = Math.round(y);
  if (o.sh) c.drawImage(textImg(s, o.sh), x + sc, y + sc, w, 8 * sc);
  c.drawImage(textImg(s, col), x, y, w, 8 * sc);
}
function wrap(s, max) {
  const out = [];
  for (const para of s.split('\n')) {
    let line = '';
    for (const w of para.split(' ')) {
      const t = line ? line + ' ' + w : w;
      if (textW(t) > max && line) { out.push(line); line = w; } else line = t;
    }
    out.push(line);
  }
  return out;
}

// ---------- Input ----------
// L R U D = arah, A = aksi, J = lompat, B = kembali
const KEYS = {
  ArrowLeft: 'L', KeyA: 'L', ArrowRight: 'R', KeyD: 'R', ArrowUp: 'U', KeyW: 'U',
  ArrowDown: 'D', KeyS: 'D', KeyE: 'A', Enter: 'A', Space: 'A', KeyZ: 'A',
  Escape: 'B', KeyX: 'B'
};
const held = {}, hit = {};
function down(k) { if (!held[k]) hit[k] = true; held[k] = true; }
function up(k) { held[k] = false; }
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  audioOn();
  if (e.code === 'KeyM' && !e.repeat) toggleMute();
  const k = KEYS[e.code];
  if (!k) return;
  e.preventDefault();
  if (e.repeat) return;
  down(k);
  if (e.code === 'Space' || k === 'U') down('J');
});
addEventListener('keyup', e => {
  const k = KEYS[e.code];
  if (!k) return;
  up(k);
  if (e.code === 'Space' || k === 'U') up('J');
});
addEventListener('blur', () => { for (const k in held) held[k] = false; });
document.querySelectorAll('#touch button').forEach(b => {
  const ks = b.dataset.k.split('');
  b.addEventListener('pointerdown', e => { e.preventDefault(); audioOn(); ks.forEach(down); });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave'])
    b.addEventListener(ev, () => ks.forEach(up));
});

// ---------- Geser isi chat: roda mouse, trackpad, seret dengan jari atau mouse, dan panah atas bawah ----------
// usap.T diisi tiap kali ada chat yang bisa digeser di layar. Positif = ke pesan yang lebih lama.
const usap = { T: -9, st: null, d: 0, v: 0, y: null };
const bisaUsap = () => T - usap.T < 12, // layar lambat bisa menjalankan beberapa langkah per gambar
  skalaLayar = () => H / (cv.clientHeight || H);
cv.addEventListener('wheel', e => {
  if (!bisaUsap() || e.ctrlKey) return;
  e.preventDefault(); usap.d -= e.deltaY * (e.deltaMode === 1 ? 16 : 1) * skalaLayar(); usap.v = 0;
}, { passive: false });
cv.addEventListener('pointerdown', e => { if (!bisaUsap()) return; audioOn(); usap.y = e.clientY; usap.v = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
cv.addEventListener('mousedown', e => { if (bisaUsap()) e.preventDefault(); });
cv.addEventListener('pointermove', e => { if (usap.y == null) return; const d = (e.clientY - usap.y) * skalaLayar(); usap.y = e.clientY; usap.d += d; usap.v = usap.v * 0.4 + d * 0.6; });
for (const ev of ['pointerup', 'pointercancel']) cv.addEventListener(ev, () => { usap.y = null; });
function ambilUsap() { // jarak geser untuk frame ini, dengan sisa luncuran setelah jari dilepas
  let d = usap.d; usap.d = 0;
  if (usap.y == null) { d += usap.v; usap.v *= 0.92; if (Math.abs(usap.v) < 0.05) usap.v = 0; } else if (!d) usap.v *= 0.7;
  return d;
}
function gulirTick() {
  if (!bisaUsap()) { usap.st = null; usap.d = usap.v = 0; usap.y = null; return; }
  const st = usap.st; if (!st) return;
  let d = ambilUsap(); if (!ui.pick && !ui.bar) d += (held.U ? 2.4 : 0) - (held.D ? 2.4 : 0);
  if (d) st.turun = false; else if (st.turun) { d = -Math.max(1, st.gulir * 0.18); if (st.gulir <= 1) st.turun = false; }
  const baru = clamp((st.gulir || 0) + d, 0, st.maks || 0);
  if (baru !== st.gulir) { if (d) st.geserT = T; st.gulir = baru; }
  if (st.gulir < 3) st.baru = false;
}

// ---------- Suara (semuanya disintesis, tanpa file) ----------
let ac = null, master = null, muted = false, noiseBuf = null;
function audioOn() {
  if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ac = new AC();
  master = ac.createGain();
  master.gain.value = muted ? 0 : 0.7;
  master.connect(ac.destination);
  noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}
function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.7;
  if (rek) rek.a.muted = muted;
}
// Rekaman lagu asli. t = posisi detik, disamakan terus dengan audionya.
// Kalau filenya tidak bisa diputar, t tetap berjalan dan musik buatan menggantikan.
let rek = null;
function putar(src, ganti) {
  const a = new Audio(src), q = rek = { a, t: 0, jalan: false, gagal: false };
  a.muted = muted; a.volume = 0.85;
  const gagal = () => { if (rek === q) { q.gagal = true; lagu(ganti || 'konser'); } };
  a.play().then(() => { q.jalan = true; }).catch(gagal);
  return q;
}
function rekTick() {
  if (!rek) return;
  rek.t += 1 / 60;
  if (!rek.jalan) return;
  if (rek.a.ended) { rek.jalan = false; return; }
  const d = rek.a.currentTime - rek.t;
  rek.t += Math.abs(d) > 0.2 ? d : d * 0.1;
}
// Mengecilkan rekaman pelan-pelan selama n frame, lalu berhenti
function* pudarRek(n) {
  const q = rek; if (!q) return;
  const v = q.a.volume;
  for (let i = 1; i <= n && rek === q; i++) { q.a.volume = v * Math.pow(1 - i / n, 1.6); yield; }
  if (rek === q) stopRek();
}
function stopRek() { if (rek) { rek.a.pause(); rek = null; } }
document.addEventListener('visibilitychange', () => {
  if (!rek || !rek.jalan) return;
  if (document.hidden) rek.a.pause(); else rek.a.play().catch(() => {});
});
// Gema ruangan, hanya dinyalakan saat cutscene
let gema = null;
function pasangGema(nyala) {
  if (!ac) return;
  if (!nyala) { gema = null; return; }
  const n = Math.floor(ac.sampleRate * 2.4), b = ac.createBuffer(2, n, ac.sampleRate);
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); }
  const v = ac.createConvolver(), q = ac.createGain();
  v.buffer = b; q.gain.value = 0.5; v.connect(q); q.connect(master);
  gema = v;
}
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
function tone(f, dur, type, vol, slide) {
  if (!ac) return;
  const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
  v.gain.setValueAtTime(0.0001, t);
  v.gain.linearRampToValueAtTime(vol, t + 0.012);
  v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(v); v.connect(master); if (gema) v.connect(gema);
  o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, vol, freq, type) {
  if (!ac) return;
  const t = ac.currentTime, s = ac.createBufferSource(), v = ac.createGain(), f = ac.createBiquadFilter();
  s.buffer = noiseBuf;
  f.type = type || 'highpass'; f.frequency.value = freq;
  v.gain.setValueAtTime(vol, t);
  v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f); f.connect(v); v.connect(master);
  s.start(t); s.stop(t + dur);
}
const sfx = {
  blip: hi => tone(hi ? 520 : 390, 0.04, 'square', 0.018),
  pilih: () => tone(660, 0.07, 'triangle', 0.1),
  kirim: () => { tone(620, 0.1, 'sine', 0.12, 930); },
  masuk: () => { tone(880, 0.12, 'sine', 0.09); },
  dapat: () => { [72, 76, 79, 84].forEach((m, i) => setTimeout(() => tone(hz(m), 0.3, 'triangle', 0.09), i * 80)); },
  coret: () => { noise(0.18, 0.12, 1800, 'bandpass'); tone(150, 0.18, 'sawtooth', 0.05, 90); },
  duk: () => { tone(95, 0.3, 'sine', 0.35, 38); noise(0.08, 0.06, 300, 'lowpass'); },
  jantung: () => { tone(62, 0.16, 'sine', 0.4, 42); setTimeout(() => tone(54, 0.2, 'sine', 0.3, 36), 170); },
  lompat: () => tone(260, 0.12, 'triangle', 0.06, 420),
  geser: () => tone(330, 0.05, 'triangle', 0.08),
  pecah: () => { noise(0.45, 0.14, 3200); [88, 91, 95].forEach((m, i) => setTimeout(() => tone(hz(m), 0.4, 'sine', 0.05), i * 60)); },
  jepret: () => { noise(0.05, 0.2, 2500); setTimeout(() => noise(0.07, 0.14, 1500), 70); },
  notif: () => { tone(988, 0.1, 'sine', 0.12); setTimeout(() => tone(1319, 0.18, 'sine', 0.12), 100); },
  meong: () => tone(620, 0.3, 'triangle', 0.08, 430)
};

// Satu motif dipakai di seluruh game: riang di konser, sumbang di dunia batin.
const MOTIF = [76, 0, 79, 0, 81, 0, 79, 0, 76, 0, 0, 74, 72, 0, 74, 0, 76, 0, 79, 0, 84, 0, 83, 0, 81, 0, 0, 79, 76, 0, 0, 0];
const CHORD = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]];
let music = { mood: null, pos: 0, step: -1 };
function lagu(mood) { if (music.mood !== mood) music = { mood, pos: 0, step: -1 }; }
const TEMPO = { malam: 66, sore: 84, konser: 104, batin: 52, biasa: 58, akhir: 66, gandeng: 70 };
function musicTick() {
  if (!music.mood) return;
  music.pos += TEMPO[music.mood] / 1800;
  const s = Math.floor(music.pos);
  if (s === music.step) return;
  music.step = s;
  const i = s % 32, ch = CHORD[i >> 3], b = i % 8, m = MOTIF[i];
  if (MUSIK2[music.mood]) return MUSIK2[music.mood](s, i, ch, b, m);
  switch (music.mood) {
    case 'malam':
      tone(hz(ch[[0, 1, 2, 1][b % 4]] + 12), 0.9, 'sine', 0.05);
      if (s >= 32 && m) tone(hz(m), 0.9, 'triangle', 0.035);
      break;
    case 'sore':
      tone(hz(ch[[0, 2, 1, 2][b % 4]] + 12), 0.4, 'triangle', 0.05);
      if (b % 4 === 0) tone(hz(ch[0]), 0.7, 'sine', 0.12);
      if (s >= 16 && m) tone(hz(m), 0.5, 'triangle', 0.055);
      break;
    case 'konser':
      if (b % 4 === 0) tone(120, 0.18, 'sine', 0.35, 42);
      if (b % 4 === 2) noise(0.12, 0.1, 1400, 'bandpass');
      noise(0.03, 0.03, 7000);
      tone(hz(ch[0] - 0), 0.22, 'sawtooth', 0.045);
      if (b % 2 === 0) ch.forEach(n => tone(hz(n + 12), 0.25, 'square', 0.014));
      break;
    case 'batin':
      if (b === 0) { tone(hz(ch[0] - 12), 3.2, 'sine', 0.16); tone(hz(ch[0] - 11.7), 3.2, 'sine', 0.08); }
      if (m && i % 3 !== 1) tone(hz(m - 15) * (1 + Math.sin(s) * 0.012), 1.6, 'triangle', 0.035);
      break;
    case 'gandeng':
      tone(hz(ch[[0, 1, 2, 1][b % 4]] + 12 + (b > 3 ? 12 : 0)), 1.3, 'sine', 0.045);
      if (b === 0) { tone(hz(ch[0]), 3, 'sine', 0.09); ch.forEach(n => tone(hz(n + 12), 3.4, 'triangle', 0.012)); }
      if (s >= 16 && MOTIF[(s - 16) % 32]) tone(hz(MOTIF[(s - 16) % 32]), 1.4, 'triangle', 0.045);
      break;
    case 'biasa':
      if (b % 4 === 0) tone(hz(ch[b ? 2 : 0] + 12), 1.2, 'sine', 0.05);
      break;
    case 'akhir':
      if (b % 2 === 0) tone(hz(ch[[0, 1, 2, 1][b / 2]] + 12), 1.2, 'sine', 0.05);
      if (m) tone(hz(m), 1.1, 'sine', 0.05);
      break;
  }
}

// ---------- UI dan alur ----------
// Tiap bab adalah generator. Satu "yield" = satu frame (1/60 detik).
let T = 0, scene = null, co = null;
const ui = { dlg: null, pick: null, fade: 1, fadeCol: '#000', card: null, hold: null, hint: null, bar: null, toast: null, shake: 0 };

function* wait(n) { while (n-- > 0) yield; }
function* fadeTo(v, n, col) {
  if (col) ui.fadeCol = col;
  const a = ui.fade;
  for (let i = 1; i <= n; i++) { ui.fade = a + (v - a) * i / n; yield; }
  ui.fade = v;
}
function* kartu(a, b) {
  ui.fade = 1; ui.fadeCol = '#07060c';
  ui.card = { a, b, t: 0 };
  for (let i = 0; i < 170; i++) { ui.card.t = i; if (i > 30 && hit.A) break; yield; }
  ui.card = null;
}
const DLG_W = 268;
function* say(who, s, mood) {
  const lines = wrap(s, who && FACES[who] ? DLG_W : 330);
  if (lines.length > 3) console.warn('Dialog lebih dari 3 baris:', s);
  const total = lines.join('').length;
  ui.dlg = { who, lines, n: 0, total, mood: mood || 'netral' };
  yield;
  for (;;) {
    const d = ui.dlg;
    if (d.n < total) {
      d.n += 0.65;
      if (T % 5 === 0) sfx.blip(who === 'dia');
      if (hit.A) d.n = total;
    } else if (hit.A) break;
    yield;
  }
  ui.dlg = null;
  yield;
}
// Naskah berurutan: [[siapa, kalimat, ekspresi], ...]
function* dialog(list) { for (const l of list) yield* say(l[0], l[1], l[2]); }

// opts: string, atau {t, kunci:true} untuk kalimat yang tidak bisa diucapkan
function* choose(opts, y) {
  const list = opts.map(o => typeof o === 'string' ? { t: o } : { t: o.t, kunci: o.kunci });
  ui.pick = { list, i: 0, y, shake: 0 };
  yield;
  for (;;) {
    const p = ui.pick;
    if (p.shake > 0) p.shake--;
    if (hit.U) { p.i = (p.i + list.length - 1) % list.length; sfx.pilih(); }
    if (hit.D) { p.i = (p.i + 1) % list.length; sfx.pilih(); }
    for (const o of list) if (o.coret && o.coret < 1) o.coret = Math.min(1, o.coret + 0.06);
    if (hit.A) {
      const o = list[p.i];
      if (!o.kunci) break;
      p.shake = 14;
      if (!o.coret) { o.coret = 0.01; sfx.coret(); } else sfx.duk();
    }
    yield;
  }
  const r = ui.pick.i;
  ui.pick = null;
  sfx.pilih();
  yield;
  return r;
}
// Bar waktu: tekan aksi saat penanda di zona terang
function* timing(label, speed, zone) {
  ui.bar = { label, p: 0, a: 0.5 - zone / 2, b: 0.5 + zone / 2, res: null };
  yield;
  let t = 0;
  for (;;) {
    t += speed;
    ui.bar.p = 0.5 - 0.5 * Math.cos(t);
    if (hit.A) break;
    yield;
  }
  const ok = ui.bar.p >= ui.bar.a && ui.bar.p <= ui.bar.b;
  ui.bar.res = ok;
  if (ok) sfx.masuk(); else sfx.coret();
  yield* wait(28);
  ui.bar = null;
  return ok;
}
// Tahan tombol aksi sampai penuh
function* tahan(label, sec, fn) {
  ui.hold = { label, v: 0 };
  while (held.A) yield;
  while (ui.hold.v < 1) {
    ui.hold.v = clamp(ui.hold.v + (held.A ? 1 / (sec * 60) : -1 / 50), 0, 1);
    if (fn) fn(ui.hold.v);
    yield;
  }
  ui.hold = null;
  yield;
}
function toast(s) { ui.toast = { s, t: 150 }; }

function panel(c, x, y, w, h, bg, edge) {
  c.fillStyle = edge; c.fillRect(x + 1, y, w - 2, h); c.fillRect(x, y + 1, w, h - 2);
  c.fillStyle = bg; c.fillRect(x + 1, y + 1, w - 2, h - 2);
}
function drawUI(c) {
  if (ui.hint && !ui.dlg && !ui.pick && !ui.bar && !ui.hold && ui.fade < 0.5)
    txt(c, ui.hint, W / 2, 202, '#fff4dc', { al: 'c', sh: '#1a1420' });
  if (ui.toast) {
    const t = ui.toast, k = clamp(Math.min(t.t, 150 - t.t) / 14, 0, 1), w = textW(t.s) + 20;
    panel(c, Math.round(W / 2 - w / 2), Math.round(-18 + 24 * k), w, 16, '#2a2036', '#f3c677');
    txt(c, t.s, W / 2, Math.round(-14 + 24 * k), '#ffe9c2', { al: 'c' });
    if (--t.t <= 0) ui.toast = null;
  }
  if (ui.bar) {
    const b = ui.bar, x = 122, w = 140, y = 188;
    const pw = Math.max(w, textW(b.label)) + 16;
    panel(c, Math.round((W - pw) / 2), y - 14, pw, 32, '#1c1626', '#6b5a7c');
    txt(c, b.label, W / 2, y - 10, '#fff4dc', { al: 'c' });
    c.fillStyle = '#3a3048'; c.fillRect(x, y + 3, w, 7);
    c.fillStyle = b.res === false ? '#7c5560' : '#f3c677';
    c.fillRect(Math.round(x + w * b.a), y + 3, Math.round(w * (b.b - b.a)), 7);
    c.fillStyle = '#fff'; c.fillRect(Math.round(x + w * b.p) - 1, y, 3, 13);
  }
  if (ui.hold) {
    const h = ui.hold, x = 112, w = 160, y = 190;
    panel(c, x - 8, y - 14, w + 16, 30, '#1c1626', '#6b5a7c');
    txt(c, h.label, W / 2, y - 10, '#fff4dc', { al: 'c' });
    c.fillStyle = '#3a3048'; c.fillRect(x, y + 3, w, 6);
    c.fillStyle = h.col || '#f3c677'; c.fillRect(x, y + 3, Math.round(w * h.v), 6);
  }
  // Layar gelap di bawah dialog, supaya kalimat pembuka bab tetap terbaca
  if (ui.fade > 0) {
    c.globalAlpha = ui.fade; c.fillStyle = ui.fadeCol; c.fillRect(0, 0, W, H); c.globalAlpha = 1;
  }
  if (ui.dlg) {
    const d = ui.dlg, f = FACES[d.who], y = 160;
    panel(c, 8, y, W - 16, 50, '#1b1526', '#8d7596');
    let tx = 24;
    if (f) {
      c.save();
      c.beginPath(); c.rect(12, y - 14, 60, 63); c.clip();
      c.drawImage(portrait(f, d.mood), 10, y - 14);
      c.restore();
      tx = 82;
      const nm = CERITA.nama[d.who], nw = textW(nm) + 10;
      panel(c, 78, y - 7, nw, 13, f.tag, '#1b1526');
      txt(c, nm, 83, y - 4, '#1b1526');
    }
    let left = Math.floor(d.n);
    d.lines.forEach((ln, i) => {
      if (left <= 0) return;
      txt(c, ln.slice(0, left), tx, y + 11 + i * 12, f ? '#fff4dc' : '#d9cbe6');
      left -= ln.length;
    });
    if (d.n >= d.total && T % 40 < 26) {
      c.fillStyle = '#f3c677';
      for (let i = 0; i < 3; i++) c.fillRect(W - 24 + i, y + 40 + i, 6 - i * 2, 1);
    }
  }
  if (ui.pick) {
    const p = ui.pick;
    const w = Math.max(...p.list.map(o => textW(o.t))) + 30, h = p.list.length * 14 + 8;
    const x = Math.round((W - w) / 2) + (p.shake ? Math.round(Math.sin(p.shake * 2) * 3) : 0);
    const y = p.y != null ? p.y : 160;
    panel(c, x, y, w, h, '#241c31', '#8d7596');
    p.list.forEach((o, i) => {
      const yy = y + 7 + i * 14, on = i === p.i;
      if (on) { c.fillStyle = '#43345a'; c.fillRect(x + 3, yy - 3, w - 6, 13); txt(c, '\u2192', x + 7, yy, '#f3c677'); }
      txt(c, o.t, x + 18, yy, o.coret ? '#a58fae' : on ? '#fff4dc' : '#c4b3cf');
      if (o.coret) {
        c.fillStyle = '#d2566a';
        const tw = Math.round((textW(o.t) + 4) * o.coret);
        for (let q = 0; q < tw; q++) {
          c.fillRect(x + 16 + q, yy + 4 + Math.round(Math.sin(q * 0.12) * 0.8), 1, 1);
        }
      }
    });
  }
  if (ui.card) {
    const k = ui.card, a = clamp(Math.min(k.t, 170 - k.t) / 30, 0, 1);
    c.globalAlpha = a;
    txt(c, k.a, W / 2, 84, '#a08bb0', { al: 'c' });
    txt(c, k.b, W / 2, 100, '#ffe9c2', { al: 'c', sc: 2 });
    c.globalAlpha = 1;
  }
}

function step() {
  T++;
  if (co) { const r = co.next(); if (r.done) co = titleScreen(); }
  if (scene && scene.update) scene.update();
  musicTick();
  suasanaTick();
  rekTick();
  gulirTick();
  for (const k in hit) hit[k] = false;
}
function render() {
  g.setTransform(SK, 0, 0, SK, 0, 0);
  g.imageSmoothingEnabled = false;
  g.save();
  if (ui.shake > 0) { ui.shake--; g.translate(Math.round(Math.sin(T * 2.1) * Math.min(3, ui.shake / 3)), 0); }
  g.fillStyle = '#07060c'; g.fillRect(-4, 0, W + 8, H);
  if (scene) scene.draw(g);
  g.restore();
  drawUI(g);
}
let lastT = 0, acc = 0;
function frame(t) {
  acc += Math.min(100, t - lastT); lastT = t;
  while (acc >= 1000 / 60) { step(); acc -= 1000 / 60; }
  render();
  requestAnimationFrame(frame);
}
