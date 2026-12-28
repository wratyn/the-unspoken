// Suara latar tiap tempat, suara motor, dan musik tambahan. Semuanya disintesis, tanpa file.
'use strict';

let _derau = null;
function derau() { // 6 detik derau yang ujungnya disambung halus supaya tidak terdengar berulang
  if (_derau) return _derau;
  const n = ac.sampleRate * 6, s = Math.floor(ac.sampleRate * 0.4), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  for (let i = 0; i < s; i++) { const k = i / s; d[i] = d[i] * Math.sqrt(k) + d[n - s + i] * Math.sqrt(1 - k); }
  b.panjang = 6 - 0.4;
  return _derau = b;
}
const acakAntara = (a, b) => a + Math.random() * (b - a);
// Nada yang datang pelan, untuk suasana
function alun(f, dur, vol, type, masuk) {
  if (!ac) return;
  const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain(), m = masuk || dur * 0.4;
  o.type = type || 'sine'; o.frequency.value = f;
  v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol, t + m); v.gain.linearRampToValueAtTime(0, t + dur);
  o.connect(v); v.connect(master); if (gema) v.connect(gema); o.start(t); o.stop(t + dur + 0.05);
}
function lewat(vol) { // kendaraan melintas di kejauhan
  if (!ac) return;
  const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain();
  s.buffer = derau(); f.type = 'bandpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(240, t); f.frequency.linearRampToValueAtTime(520, t + 1.5); f.frequency.linearRampToValueAtTime(170, t + 3.4);
  v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol, t + 1.5); v.gain.linearRampToValueAtTime(0, t + 3.4);
  s.connect(f); f.connect(v); v.connect(master); s.start(t, Math.random() * 2); s.stop(t + 3.5);
}
const cicak = () => { const n = 4 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) setTimeout(() => tone(2500, 0.035, 'square', 0.004, 1800), i * 120); };
const denting = () => tone(acakAntara(1900, 2700), 0.22, 'sine', 0.008);
const tetes = () => { tone(1350, 0.09, 'sine', 0.02, 720); };
const klakson = () => { tone(415, 0.2, 'square', 0.004); tone(523, 0.2, 'square', 0.003); };
const detak = () => { noise(0.015, 0.02, 3400, 'bandpass'); };
const pesawatPA = () => { [79, 76].forEach((m, i) => setTimeout(() => tone(hz(m), 0.7, 'sine', 0.012), i * 420)); };

// lapis: [jenis filter, frekuensi, Q, volume, goyang per detik, besar goyang]. acak: [fungsi, jeda min, jeda maks (detik)]
const SUASANA = {
  kamar: { lapis: [['lowpass', 170, 0.4, 0.10, 0.05, 0.2]], acak: [[() => jangkrik(), 1.6, 5], [cicak, 14, 34], [() => lewat(0.012), 12, 26], [detak, 1, 1]] },
  siang: { lapis: [['lowpass', 260, 0.4, 0.05, 0.05, 0.3], ['bandpass', 2400, 0.7, 0.004, 0.2, 0.5]], acak: [[() => tone(acakAntara(2600, 3400), 0.09, 'sine', 0.006, 3900), 1.6, 5], [() => lewat(0.014), 9, 20]] },
  kampus: { lapis: [['bandpass', 520, 0.6, 0.05, 0.11, 0.35], ['lowpass', 200, 0.4, 0.08, 0.07, 0.3]], acak: [[() => lewat(0.02), 6, 14], [() => tone(acakAntara(2500, 3200), 0.08, 'sine', 0.007, 3800), 2, 6]] },
  pasar: { lapis: [['bandpass', 640, 0.5, 0.12, 0.13, 0.35], ['bandpass', 1500, 0.8, 0.03, 0.31, 0.6]], acak: [[denting, 0.8, 3], [() => tone(hz(72 + [0, 4, 7, 9][Math.random() * 4 | 0]), 0.3, 'square', 0.004), 1.4, 4]] },
  jalan: { lapis: [['lowpass', 230, 0.4, 0.12, 0.09, 0.35], ['bandpass', 700, 0.5, 0.014, 0.15, 0.5]], acak: [[() => lewat(0.05), 3, 8], [klakson, 9, 24], [() => jangkrik(), 5, 12]] },
  hujan: { lapis: [['highpass', 2100, 0.3, 0.035, 0.13, 0.25], ['bandpass', 620, 0.4, 0.05, 0.08, 0.3], ['lowpass', 150, 0.4, 0.09, 0.05, 0.3]], acak: [[tetes, 0.25, 1.3], [() => lewat(0.03), 7, 16]] },
  mobil: { lapis: [['lowpass', 900, 0.3, 0.055, 0.12, 0.25], ['lowpass', 110, 0.8, 0.16, 0.05, 0.1]], acak: [[() => noise(0.03, 0.03, 1500, 'bandpass'), 0.12, 0.5], [() => lewat(0.025), 6, 14]] },
  mal: { lapis: [['bandpass', 480, 0.4, 0.075, 0.12, 0.3], ['lowpass', 210, 0.4, 0.07, 0.05, 0.2]], acak: [[denting, 2, 6], [pesawatPA, 16, 34]] },
  toko: { lapis: [['bandpass', 430, 0.5, 0.035, 0.12, 0.3], ['bandpass', 1900, 0.6, 0.006, 0.4, 0.4], ['lowpass', 130, 0.6, 0.12, 0.03, 0.1]], acak: [[denting, 1.2, 4], [detak, 0.5, 0.5]] },
  basemen: { lapis: [['bandpass', 118, 3, 0.16, 0.05, 0.15], ['lowpass', 320, 0.4, 0.04, 0.07, 0.3]], acak: [[tetes, 1.5, 5], [() => lewat(0.05), 6, 13]] },
  gunung: { lapis: [['bandpass', 420, 0.7, 0.09, 0.17, 0.7], ['highpass', 2600, 0.3, 0.008, 0.21, 0.8]], acak: [] },
  hampa: { lapis: [['bandpass', 74, 6, 0.5, 0.06, 0.4], ['bandpass', 1240, 14, 0.02, 0.11, 0.8]], acak: [[() => alun(hz(33 + (Math.random() * 3 | 0) * 5), 6, 0.05), 4, 8]] },
  pagi: { lapis: [['bandpass', 380, 0.5, 0.05, 0.12, 0.6]], acak: [[() => { const f = acakAntara(2600, 3600); tone(f, 0.08, 'sine', 0.008, f * 1.2); setTimeout(() => tone(f * 1.1, 0.07, 'sine', 0.007, f * 0.9), 130); }, 1, 4]] }
};
let sua = { nama: null, simpul: [], jam: [], siap: false };
function suasana(nama, detik) {
  if (sua.nama === nama) return;
  const lama = sua.simpul, d = detik || 1.4;
  for (const q of lama) { const t = ac.currentTime; q.v.gain.cancelScheduledValues(t); q.v.gain.setTargetAtTime(0, t, d / 3); q.s.stop(t + d * 2); if (q.o) q.o.stop(t + d * 2); }
  sua = { nama, simpul: [], jam: [], siap: false, d, redam: 1 };
}
// k 0..1: seberapa keras suasananya (untuk momen yang mendadak sepi)
function redamSuasana(k, detik) { sua.redam = k; if (ac) for (const q of sua.simpul) q.v.gain.setTargetAtTime(q.vol * k, ac.currentTime, (detik || 0.6) / 3); }
function suasanaTick() {
  if (!sua.nama || !ac || ac.state !== 'running') return;
  const S = SUASANA[sua.nama];
  if (!sua.siap) {
    sua.siap = true;
    for (const [jenis, frek, Q, vol, laju, besar] of S.lapis) {
      const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(), o = ac.createOscillator(), og = ac.createGain(), g2 = ac.createGain();
      s.buffer = derau(); s.loop = true; s.loopEnd = s.buffer.panjang; f.type = jenis; f.frequency.value = frek; f.Q.value = Q;
      o.frequency.value = laju; og.gain.value = besar * 0.6; g2.gain.value = 1; o.connect(og); og.connect(g2.gain);
      v.gain.setValueAtTime(0, t); v.gain.setTargetAtTime(vol * sua.redam, t, sua.d / 2);
      s.connect(f); f.connect(g2); g2.connect(v); v.connect(master); s.start(t, Math.random() * 3); o.start(t);
      sua.simpul.push({ s, v, o, vol });
    }
    sua.jam = S.acak.map(a => T + acakAntara(a[1], a[2]) * 60 * 0.6);
  }
  S.acak.forEach((a, i) => { if (T >= sua.jam[i]) { sua.jam[i] = T + acakAntara(a[1], a[2]) * 60; if (sua.redam > 0.5) a[0](); } });
}
// Mesin motor. atur(putaran 0..1, volume)
function mesin() {
  if (!ac) return { atur() {}, tutup() {} };
  const o = ac.createOscillator(), o2 = ac.createOscillator(), f = ac.createBiquadFilter(), v = ac.createGain(), s = ac.createBufferSource(), fs = ac.createBiquadFilter(), vs = ac.createGain();
  o.type = 'sawtooth'; o2.type = 'square'; o.frequency.value = 42; o2.frequency.value = 21.2; f.type = 'lowpass'; f.frequency.value = 190; v.gain.value = 0;
  s.buffer = derau(); s.loop = true; s.loopEnd = s.buffer.panjang; fs.type = 'bandpass'; fs.frequency.value = 500; fs.Q.value = 0.5; vs.gain.value = 0;
  o.connect(f); o2.connect(f); f.connect(v); v.connect(master); s.connect(fs); fs.connect(vs); vs.connect(master); o.start(); o2.start(); s.start();
  return {
    atur(p, vol, d) { const t = ac.currentTime, k = (d || 0.8) / 3; o.frequency.setTargetAtTime(40 + p * 52, t, k); o2.frequency.setTargetAtTime(20.2 + p * 26, t, k); f.frequency.setTargetAtTime(150 + p * 210, t, k); v.gain.setTargetAtTime(vol * 0.13, t, k); fs.frequency.setTargetAtTime(300 + p * 500, t, k); vs.gain.setTargetAtTime(vol * p * 0.1, t, k); },
    tutup() { const t = ac.currentTime; v.gain.setTargetAtTime(0, t, 0.25); vs.gain.setTargetAtTime(0, t, 0.25); for (const q of [o, o2, s]) q.stop(t + 1.5); }
  };
}
// Denging di telinga waktu semuanya mendadak jauh
const denging = (detik, vol) => { alun(3960, detik, vol || 0.012, 'sine', 0.25); alun(3985, detik, (vol || 0.012) * 0.6, 'sine', 0.25); };
const hisap = d => { if (!ac) return; const t = ac.currentTime, s = ac.createBufferSource(), f = ac.createBiquadFilter(), v = ac.createGain(); s.buffer = derau(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(5200, t + d); v.gain.setValueAtTime(0.001, t); v.gain.exponentialRampToValueAtTime(0.16, t + d * 0.96); v.gain.linearRampToValueAtTime(0, t + d); s.connect(f); f.connect(v); v.connect(master); s.start(t); s.stop(t + d + 0.02); };
const dentum = () => { tone(58, 2.2, 'sine', 0.5, 26); noise(0.5, 0.12, 160, 'lowpass'); };

// ---------- Musik tambahan. Akor minor, dan motif yang sama dengan lagu lain ----------
const CHM = [[45, 48, 52], [41, 45, 48], [48, 52, 55], [43, 47, 50]];
const MUSIK2 = {
  motor(s, i, ch, b, m) { // hangat dan pelan, untuk pulang malam
    if (b === 0) { ch.forEach(n => alun(hz(n + 12), 3.6, 0.022, 'triangle', 0.5)); tone(hz(ch[0] - 12), 2.4, 'sine', 0.14); }
    if (b === 4) tone(hz(ch[0]), 1, 'sine', 0.08);
    if (b % 4 === 2) noise(0.06, 0.016, 5200);
    if (s >= 8) tone(hz(ch[[0, 2, 1, 2, 0, 1, 2, 1][b]] + 24), 0.9, 'sine', 0.028);
    if (s >= 24 && m) tone(hz(m), 1.4, 'triangle', 0.045);
  },
  sepi(s, i, ch, b, m) { // piano jarang
    const c = CHM[i >> 3];
    if (b === 0) { tone(hz(c[0]), 3.6, 'triangle', 0.075); tone(hz(c[2]), 3, 'sine', 0.04); }
    if (b === 3 || b === 6) tone(hz(c[1] + 12), 2.2, 'triangle', 0.034);
    if (s >= 16 && m && i % 4 === 0) { tone(hz(m - 3), 2.4, 'triangle', 0.045); tone(hz(m + 9), 1.6, 'sine', 0.012); }
  },
  tegang(s, i, ch, b) { // denyut yang makin dekat
    const n = Math.min(1, s / 48);
    if (b % 4 === 0) { tone(52, 0.35, 'sine', 0.2 + n * 0.16, 36); }
    if (b === 0) { alun(hz(33), 4.4, 0.07 + n * 0.05, 'triangle', 1); alun(hz(34 + (i >> 3 & 1)), 4.4, 0.03 + n * 0.05, 'sawtooth', 2); }
    if (n > 0.4 && b % 2) noise(0.03, 0.012 * n, 6000);
    if (n > 0.6 && b === 6) alun(hz(69) * (1 + n * 0.02), 1.6, 0.02, 'sine', 1.2);
  },
  ulang(s, i, ch, b) { // nada yang seperti diputar terbalik
    const c = CHM[3 - (i >> 3)];
    alun(hz(c[(7 - b) % 3] + 12 + (b % 2) * 12), 0.95, 0.045, 'sine', 0.85);
    if (b === 0) { alun(hz(c[0] - 12), 5, 0.12, 'sine', 4); alun(hz(c[2]), 5, 0.02, 'sawtooth', 4.4); }
    const m = MOTIF[31 - i]; if (s >= 16 && m) alun(hz(m), 1.1, 0.04, 'triangle', 0.95);
  }
};
Object.assign(TEMPO, { motor: 72, sepi: 50, tegang: 60, ulang: 78 });
