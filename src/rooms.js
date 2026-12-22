// Pupland rooms: everything inside the stalls.
// One booth layout, one prize reveal, one sound kit, and the five games/pages that use them.
// Data comes from CONFIG (defined just above this script in index.html).
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fx = window.SakugaFX, { at, burst, ticks, puff, ring, kira, later, lines, shards } = fx;
Object.assign(fx.P, { fill: '#f3edef', shade: '#d9c3d0', line: '#0d0a11', accent: '#ff5c9f', ink: '#0d0a11', sfx: ['#0d0a11', '#f3edef'] });
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const TIER = { N: 'Common', R: 'Rare', SR: 'Super rare', SSR: 'Legendary' };
const TCOL = { N: '#a79db0', R: '#81d8d0', SR: '#ff5c9f', SSR: '#ffd08a' };
// rarity goes by where a clip ranks on views, so every tier always has clips in it (fixed cut-offs left all but Common empty)
const ranked = CONFIG.clips.map((c) => c.v).sort((a, b) => b - a), cut = (p) => ranked[Math.max(0, Math.ceil(ranked.length * p) - 1)];
const CUTS = { SSR: cut(0.04), SR: cut(0.14), R: cut(0.4) };
const tierOf = (v) => (v >= CUTS.SSR ? 'SSR' : v >= CUTS.SR ? 'SR' : v >= CUTS.R ? 'R' : 'N');
const isNew = (c) => Date.now() - new Date(c.d) < CONFIG.newDays * 864e5;
const fmtDate = (d) => new Date(d).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' });
const POR = document.querySelector('.tw img').src;
const CLIPS_URL = `https://www.twitch.tv/${CONFIG.channel}/clips`;
let current = null; // the room that is open

// ── sound: tiny synthesised effects, no files. On by default, the speaker button in every room mutes ──
const SND = (() => {
  let ctx = null, master = null, on = true, nbuf = null;
  try { on = localStorage.getItem('pupSound') !== '0'; } catch (e) {}
  const ensure = () => {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.32; const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
      nbuf = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate); const d = nbuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    if (ctx.state === 'suspended') ctx.resume();
  };
  const tone = (f, t0, dur, type = 'sine', vol = 0.4, f2) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.03); };
  const noise = (t0, dur, vol, fc = 1200, q = 0.8, type = 'bandpass') => { const s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = nbuf; fl.type = type; fl.frequency.value = fc; fl.Q.value = q; g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); s.connect(fl); fl.connect(g); g.connect(master); s.start(t0); s.stop(t0 + dur + 0.02); };
  // an animal voice: a buzzy source through a moving mouth filter, so it reads as a meow or a bark, not a beep
  const voice = (t0, dur, pitch, mouth, vol, type = 'sawtooth') => { const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = type; pitch.forEach(([d, v], i) => i ? o.frequency.exponentialRampToValueAtTime(v, t0 + d) : o.frequency.setValueAtTime(v, t0)); f.type = 'bandpass'; f.Q.value = 3; mouth.forEach(([d, v], i) => i ? f.frequency.exponentialRampToValueAtTime(v, t0 + d) : f.frequency.setValueAtTime(v, t0)); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.03); g.gain.setValueAtTime(vol, t0 + dur * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur); o.connect(f); f.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.05); };
  // a purr: low rumble pulsing about 25 times a second, louder breathing in, softer breathing out
  const purr = (t0, dur) => { const s = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), am = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain(), hum = ctx.createOscillator(), hg = ctx.createGain(); s.buffer = nbuf; s.loop = true; lp.type = 'lowpass'; lp.frequency.value = 380; lfo.frequency.value = 25; lg.gain.value = 0.5; am.gain.value = 0.5; lfo.connect(lg); lg.connect(am.gain); hum.type = 'triangle'; hum.frequency.value = 50; hg.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t0); const half = dur / 2; [[0, 0.75], [half, 0.4]].forEach(([d, v]) => { g.gain.exponentialRampToValueAtTime(v, t0 + d + 0.12); g.gain.exponentialRampToValueAtTime(v * 0.55, t0 + d + half * 0.8); }); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    s.connect(lp); lp.connect(am); hum.connect(hg); hg.connect(am); am.connect(g); g.connect(master); [s, lfo, hum].forEach((n) => { n.start(t0); n.stop(t0 + dur + 0.05); }); };
  const play = (name, arg = 1) => {
    if (!on) return; try { ensure(); } catch (e) { return; } const t = ctx.currentTime;
    switch (name) {
      case 'whoosh': noise(t, 0.5, 0.35, 900, 0.7); noise(t + 0.1, 0.4, 0.2, 2400, 0.7); break;
      case 'lift': tone(300, t, 1.2, 'sine', 0.14, 880); tone(600, t + 0.08, 1, 'triangle', 0.05, 1500); noise(t, 1.3, 0.16, 1300, 0.45); break;
      case 'land': [784, 1175, 1568].forEach((f, i) => tone(f, t + i * 0.08, 0.4, 'triangle', 0.14)); break;
      case 'boom': tone(260, t, 0.5, 'sine', 0.08, 900); noise(t + 0.5, 0.7, 0.3, 380, 0.5, 'lowpass'); noise(t + 0.6, 0.8, 0.07, 6000, 0.5, 'highpass'); break;
      case 'squeak': tone(700 * arg, t, 0.12, 'triangle', 0.12, 980 * arg); noise(t, 0.16, 0.2, 1500, 0.5); break;
      case 'purr': purr(t, arg > 1 ? 1.9 : 1.3); break;
      case 'meow': { const p = arg || 1; voice(t, 0.55, [[0, 520 * p], [0.18, 780 * p], [0.55, 430 * p]], [[0, 700], [0.2, 1500], [0.55, 900]], 0.32); break; }
      case 'mrrp': voice(t, 0.2, [[0, 430], [0.2, 640]], [[0, 600], [0.2, 1300]], 0.24); voice(t + 0.06, 0.12, [[0, 640], [0.12, 700]], [[0, 1300], [0.12, 1500]], 0.0001); noise(t, 0.2, 0.06, 300, 0.7, 'lowpass'); break;
      case 'woof': voice(t, 0.17, [[0, 300], [0.05, 340], [0.17, 190]], [[0, 1100], [0.17, 600]], 0.5, 'sawtooth'); noise(t, 0.09, 0.35, 900, 0.9); break;
      case 'arf': [0, 0.17].forEach((d, i) => { voice(t + d, 0.11, [[0, 520 + i * 60], [0.04, 600 + i * 60], [0.11, 360]], [[0, 1500], [0.11, 900]], 0.38, 'sawtooth'); noise(t + d, 0.06, 0.22, 1600, 0.9); }); break;
      case 'whine': { const o = ctx.createOscillator(), g = ctx.createGain(), v = ctx.createOscillator(), vg = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(900, t); o.frequency.linearRampToValueAtTime(1350, t + 0.35); o.frequency.linearRampToValueAtTime(1050, t + 0.6); v.frequency.value = 9; vg.gain.value = 40; v.connect(vg); vg.connect(o.frequency); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.62); o.connect(g); g.connect(master); o.start(t); v.start(t); o.stop(t + 0.65); v.stop(t + 0.65); break; }
      case 'pant': for (let i = 0; i < 6; i++) noise(t + i * 0.16, 0.11, i % 2 ? 0.1 : 0.16, i % 2 ? 1900 : 1300, 0.9); break;
      case 'chomp': for (let i = 0; i < 3; i++) { noise(t + i * 0.15, 0.07, 0.4, 700, 1.2, 'lowpass'); tone(150, t + i * 0.15, 0.06, 'triangle', 0.12, 90); } break;
      case 'happy': [659, 880, 1175].forEach((f, i) => tone(f, t + i * 0.07, 0.22, 'triangle', 0.1)); break;
      case 'yip': tone(430, t, 0.09, 'triangle', 0.2, 760); tone(760, t + 0.07, 0.08, 'triangle', 0.16, 480); break;
      case 'tick': tone(1500, t, 0.045, 'triangle', 0.18); break;
      case 'pop': tone(480 * arg, t, 0.13, 'sine', 0.45, 900 * arg); break;
      case 'press': tone(240, t, 0.09, 'triangle', 0.35, 150); break;
      case 'clunk': tone(170, t, 0.16, 'square', 0.14, 90); noise(t, 0.08, 0.25, 700); break;
      case 'whir': tone(200, t, 0.5, 'sawtooth', 0.04, 260); break;
      case 'drop': tone(720, t, 0.32, 'sine', 0.28, 260); noise(t + 0.28, 0.1, 0.25, 500); break;
      case 'shot': noise(t, 0.09, 0.55, 2200, 0.7); tone(320, t, 0.07, 'square', 0.1, 120); break;
      case 'hit': tone(880, t, 0.09, 'square', 0.14, 1320); tone(1320, t + 0.06, 0.16, 'triangle', 0.22); break;
      case 'gold': [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, t + i * 0.05, 0.2, 'triangle', 0.2)); break;
      case 'miss': noise(t, 0.07, 0.2, 500); break;
      case 'splash': noise(t, 0.3, 0.45, 900, 0.6, 'lowpass'); tone(420, t, 0.16, 'sine', 0.18, 880); break;
      case 'tear': noise(t, 0.2, 0.35, 3200, 0.6, 'highpass'); break;
      case 'fail': tone(440, t, 0.22, 'triangle', 0.28, 300); tone(330, t + 0.16, 0.34, 'triangle', 0.28, 200); break;
      case 'flip': noise(t, 0.05, 0.22, 2600); tone(900, t, 0.05, 'sine', 0.1, 1300); break;
      case 'boing': tone(180 * arg, t, 0.32, 'sine', 0.42, 420 * arg); break;
      case 'coin': tone(988, t, 0.08, 'square', 0.12); tone(1319, t + 0.08, 0.3, 'square', 0.12); break;
      case 'roll': for (let i = 0; i < 12; i++) tone(1200 + i * 40, t + i * 0.06, 0.03, 'triangle', 0.1); break;
      case 'win': { const k = { N: 3, R: 4, SR: 5, SSR: 7 }[arg] || 3, n = [523, 659, 784, 1047, 1319, 1568, 2093]; for (let i = 0; i < k; i++) tone(n[i], t + i * 0.085, 0.4, 'triangle', 0.3); if (k > 4) noise(t + k * 0.085, 0.7, 0.1, 7000, 0.5, 'highpass'); break; }
    }
  };
  const paint = () => $$('.sound').forEach((b) => { b.setAttribute('aria-label', on ? 'Sound on, click to mute' : 'Sound off, click to turn on'); b.setAttribute('aria-pressed', String(on)); b.querySelector('use').setAttribute('href', on ? '#i-sound' : '#i-mute'); });
  const set = (v) => { on = v; try { localStorage.setItem('pupSound', v ? '1' : '0'); } catch (e) {} paint(); if (on) play('tick'); };
  paint();
  return { play, set, get on() { return on; } };
})();
window.pupSound = SND.play;
$$('.sound').forEach((b) => b.addEventListener('click', () => SND.set(!SND.on)));

// ── the plushies (drawn in code; used in the claw machine and the prize reveal) ──
function face(g, y) {
  g.fillStyle = '#3a2a3d'; [-12, 12].forEach((x) => { g.beginPath(); g.arc(x, y, 3.8, 0, 7); g.fill(); });
  g.fillStyle = '#fff'; [-12, 12].forEach((x) => { g.beginPath(); g.arc(x + 1.2, y - 1.4, 1.3, 0, 7); g.fill(); });
  g.fillStyle = 'rgba(255,92,159,.5)'; [-21, 21].forEach((x) => { g.beginPath(); g.ellipse(x, y + 8, 6, 4, 0, 0, 7); g.fill(); });
  g.strokeStyle = '#3a2a3d'; g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.arc(0, y + 5, 5, 0.2, Math.PI - 0.2); g.stroke();
}
function plush(g, k, x, y, r = 0, s = 1) {
  const ell = (px, py, a, b, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(px, py, a, b, rot, 0, 7); g.fill(); };
  const rr = (px, py, w, h, rad, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(px, py, w, h, rad); g.fill(); };
  g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s);
  g.fillStyle = 'rgba(31,63,69,.12)'; g.beginPath(); g.ellipse(0, 40, 34, 7, 0, 0, 7); g.fill();
  if (k === 0) { ell(-22, -30, 16, 16, '#e8b46f'); ell(22, -30, 16, 16, '#e8b46f'); rr(-38, -34, 76, 72, 20, '#e8b46f'); rr(-31, -27, 62, 58, 16, '#fbe3b0'); face(g, 0); }
  else if (k === 1) { ell(0, 0, 38, 36, '#f4645a'); g.fillStyle = '#5cc27a'; g.beginPath(); g.moveTo(-14, -33); g.lineTo(0, -24); g.lineTo(14, -33); g.lineTo(6, -44); g.lineTo(0, -36); g.lineTo(-6, -44); g.fill(); face(g, 4); }
  else if (k === 2) { ell(-15, -48, 9, 24, '#ff5c9f'); ell(15, -48, 9, 24, '#ff5c9f'); ell(-15, -46, 4, 15, '#c9206b'); ell(15, -46, 4, 15, '#c9206b'); ell(0, 0, 36, 34, '#f3edef'); face(g, 2); }
  else if (k === 3) { g.strokeStyle = '#b89be6'; g.lineWidth = 6; g.lineCap = 'round'; [-22, -8, 8, 22].forEach((px, i) => { g.beginPath(); g.moveTo(px, 10); g.quadraticCurveTo(px + 8 * (i % 2 ? 1 : -1), 28, px, 44); g.stroke(); }); g.fillStyle = '#a855f7'; g.beginPath(); g.arc(0, 0, 38, Math.PI, 0); g.lineTo(38, 12); g.lineTo(-38, 12); g.fill(); face(g, -8); }
  else if (k === 4) { [18, 0, -18].forEach((py) => { ell(0, py, 42, 15, '#e59a4b'); ell(0, py - 3, 40, 13, '#ffd08a'); }); rr(-10, -40, 20, 13, 3, '#ffd08a'); face(g, 0); }
  else if (k === 5) { ell(0, -4, 30, 46, '#ffd08a', 0.25); ell(-16, 22, 13, 28, '#8fd16a', 0.5); ell(16, 22, 13, 28, '#8fd16a', -0.5); face(g, -6); }
  else if (k === 6) { rr(-33, -30, 66, 68, 16, '#ffd08a'); ell(0, -36, 12, 12, '#ff4766'); ell(0, -48, 8, 4, '#5cc27a'); face(g, 4); }
  else if (k === 7) { ell(0, 0, 38, 36, '#81d8d0'); g.fillStyle = '#f3edef'; [[-24, -20], [26, -10], [-4, -30]].forEach(([a, b]) => { g.fillRect(a - 2, b - 5, 4, 10); g.fillRect(a - 5, b - 2, 10, 4); }); face(g, 4); }
  else { ell(0, 0, 42, 34, '#f3edef'); ell(12, -6, 17, 16, '#ffd08a'); g.strokeStyle = '#ecdcc9'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, 42, 34, 0, 0, 7); g.stroke(); face(g, 6); }
  g.restore();
}
const plushCanvas = (k, size = 120) => { const c = document.createElement('canvas'); c.width = c.height = size * 2; const g = c.getContext('2d'); g.scale(2, 2); plush(g, k, size / 2, size / 2 - 2, 0, size / 110); return c; };

// a crisp canvas: logical size w×h drawn at 2× (or the screen's own density)
function crisp(canvas, w, h) { const d = Math.min(2, Math.max(1.5, devicePixelRatio || 1)); canvas.width = w * d; canvas.height = h * d; const g = canvas.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); return g; }
const toLocal = (canvas, e, w) => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) * w / b.width, (e.clientY - b.top) * w / b.width]; };

// ── prize shelf ──
const shelf = { clip: [], quote: [] };
function addToShelf(kind, item) {
  shelf[kind].unshift(item); shelf[kind] = shelf[kind].slice(0, 5);
  const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $$(`[data-shelf="${kind}"]`).forEach((box) => {
    box.innerHTML = shelf[kind].map((it) => kind === 'clip'
      ? `<a class="chip t-${it.r}" href="${it.u}" target="_blank" rel="noopener"><i></i><span>${esc(it.t)}</span><small>${TIER[it.r]}</small></a>`
      : `<div class="chip t-${it.r}"><i></i><span>${esc(it.t)}</span><small>${TIER[it.r]}</small></div>`).join('');
  });
}

// ── the prize reveal, shared by every game ──
const PZ = (() => {
  const el = $('#prize'), card = $('#pz-card'), pc = $('#pz-plush'), pg = pc.getContext('2d'), dots = $('#pz-dots'), tapT = $('#pz-tap'), go = $('#pz-go');
  let again = null, last = null, onReveal = null, need = 0, taps = 0, tier = 'N', kind = 0, busy = false;
  const drawPlush = (squash = 0) => { pg.setTransform(1, 0, 0, 1, 0, 0); pg.clearRect(0, 0, 360, 360); pg.setTransform(1, 0, 0, 1, 0, 0); plush(pg, kind, 180, 176, 0, 3); };
  function show(o) {
    last = document.activeElement; again = o.again; tier = o.tier; busy = false;
    el.className = 'prize on t-' + tier; el.setAttribute('aria-hidden', 'false'); el.style.setProperty('--tc', TCOL[tier]);
    card.classList.toggle('quote', !!o.quote);
    $('#pz-tier').textContent = TIER[tier];
    const art = $('#pz-art'), got = o.got, tag = got ? `<span class="new">${got.fresh ? 'New in your collection' : 'You have this ×' + got.n}</span>` : ''; window.PupClip.stop(); art.innerHTML = ''; card.classList.toggle('clip', !!o.clip); onReveal = null;
    if (o.quote) {
      art.innerHTML = '<span class="q">“</span>';
      $('#pz-title').textContent = o.quote.quote;
      $('#pz-meta').textContent = [o.quote.game && o.quote.game !== '-' && 'During ' + o.quote.game, o.quote.created && 'added ' + o.quote.created].filter(Boolean).join(', '); $('#pz-meta').insertAdjacentHTML('beforeend', tag);
      go.removeAttribute('href'); go.setAttribute('role', 'button'); go.tabIndex = 0; go.textContent = 'Copy quote';
      go.onclick = (e) => { e.preventDefault(); const txt = o.quote.quote; (navigator.clipboard?.writeText(txt) || Promise.reject()).then(() => { go.textContent = 'Copied'; SND.play('coin'); }).catch(() => { go.textContent = 'Copy failed'; }); };
    } else {
      art.innerHTML = '<p class="pz-load">Loading the clip…</p>'; const mine = onReveal = () => later(850, () => { if (onReveal === mine && el.classList.contains('shown')) window.PupClip.play(art, o.clip); }); // plays right here, once the card has flipped: Twitch will not autoplay a player that is hidden
      $('#pz-title').textContent = o.clip.t;
      $('#pz-meta').innerHTML = `${o.clip.v.toLocaleString('en')} views · ${fmtDate(o.clip.d)}${tag}`;
      go.href = o.clip.u; go.removeAttribute('role'); go.textContent = 'Open on Twitch'; go.onclick = null;
    }
    if (o.plush !== undefined && !reduce) startOpen(o.plush); else reveal();
  }
  function startOpen(k) {
    kind = k; need = { N: 3, R: 4, SR: 5, SSR: 6 }[tier]; taps = 0; el.classList.add('opening'); drawPlush();
    dots.innerHTML = Array.from({ length: need }, () => '<i></i>').join(''); tapT.textContent = 'Tap to open'; pc.classList.add('wobble');
    setTimeout(() => $('#pz-open').focus?.(), 50);
  }
  function tap() {
    if (busy || !el.classList.contains('opening')) return; taps++; pc.classList.remove('wobble', 'tap'); void pc.offsetWidth; pc.classList.add('tap');
    dots.children[taps - 1]?.classList.add('f'); SND.play('pop', 1 + taps * 0.14);
    const c = at(pc); ticks(c.x, c.y, { n: 6 + taps, r: c.w * 0.45, len: 14, dir: -Math.PI / 2, fan: 1.6 });
    for (let i = 0; i < 2 + taps; i++) later(i * 50, () => kira(c.x + (Math.random() - 0.5) * c.w * 1.2, c.y + (Math.random() - 0.5) * c.h, { r: 9 + Math.random() * 6 }));
    tapT.textContent = taps + 1 === need ? 'One more' : taps < need ? 'Keep tapping' : '';
    if (taps >= need) { busy = true; burst(c.x, c.y, { r: c.w * 0.5 }); shards(c.x, c.y, { n: 12 }); lines(c.x, c.y, { n: 12, len: 140 }); later(320, reveal); }
  }
  $('#pz-open').addEventListener('click', tap);
  $('#pz-open').addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tap(); } });
  $('#pz-open').tabIndex = 0; $('#pz-open').setAttribute('role', 'button'); $('#pz-open').setAttribute('aria-label', 'Tap the plush to open it');
  function reveal() {
    el.classList.remove('opening'); el.classList.add('shown'); onReveal?.(); if (tier === 'SR' || tier === 'SSR') el.classList.add('rays');
    SND.play('win', tier);
    later(260, () => { const c = at(card, 0.5, 0.3); burst(c.x, c.y, { r: 80 }); ring(c.x, c.y + c.h * 0.5, { rx: c.w * 0.55, ry: 26 }); const n = { N: 3, R: 6, SR: 9, SSR: 14 }[tier]; for (let i = 0; i < n; i++) later(i * 70, () => kira(c.x + (Math.random() - 0.5) * c.w * 1.4, c.y + (Math.random() - 0.4) * c.h * 1.3, { r: 10 + Math.random() * 8 })); if (tier === 'SSR') lines(c.x, c.y, { n: 14, len: 160 }); });
    setTimeout(() => go.focus(), 400);
  }
  function close() { if (!el.classList.contains('on')) return; window.PupClip.stop(); onReveal = null; el.className = 'prize'; el.setAttribute('aria-hidden', 'true'); last?.focus?.(); }
  $('#pz-x').addEventListener('click', close);
  $('#pz-again').addEventListener('click', () => { close(); SND.play('press'); again?.(); });
  el.addEventListener('click', (e) => { if (e.target === el && el.classList.contains('shown')) close(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.classList.contains('on')) { e.stopPropagation(); close(); } }, true);
  return { show, close, get open() { return el.classList.contains('on'); } };
})();

const rollTier = () => { const r = Math.random(); return r < 0.03 ? 'SSR' : r < 0.15 ? 'SR' : r < 0.4 ? 'R' : 'N'; };
// a clip of that rarity they have not won yet, newer ones a little likelier
function pickClip(t) { const all = [...window.PupMe.clips.values()], pool = all.filter((c) => tierOf(c.v) === t); return window.PupMe.draw('clip', pool.length ? pool : all, (c) => (isNew(c) ? 3 : 1)); }
function winClip(t, extra = {}) { const clip = pickClip(t), got = window.PupMe.add('clip', clip.id); addToShelf('clip', { t: clip.t, r: t, u: clip.u }); PZ.show({ tier: t, clip, got, ...extra }); }

// ════════════════ 01 · the claw machine ════════════════
const Claw = (() => {
  const W = 640, H = 560, cv = $('#scr'), glass = $('.cab-glass'), cab = $('#cab'), dropB = $('#drop'), tip = $('#clawtip');
  let g = crisp(cv, W, H), T = 0;
  const SPOTS = [[0, 196, 492], [1, 262, 496], [2, 330, 486], [3, 398, 494], [4, 470, 497], [5, 542, 488], [6, 228, 440], [7, 304, 432], [8, 384, 438], [3, 462, 442]];
  const pile = SPOTS.map(([k, x, y]) => ({ k, x, y, s: 1, born: 1 }));
  const C = { x: 330, tx: 330, y: 0, ph: 'aim', open: 1, held: -1, hx: 0, hy: 0, hv: 0, L: 0, R: 0, depth: 0, msg: '', msgT: 0 };
  const RAIL = 44, CHUTE = 80;
  const say = (m) => { C.msg = m; C.msgT = 1.6; };
  function drop() {
    if (C.ph !== 'aim' || PZ.open) return; C.ph = 'drop'; dropB.disabled = true; dropB.classList.add('press'); setTimeout(() => dropB.classList.remove('press'), 160);
    SND.play('press'); later(80, () => SND.play('whir'));
    let best = -1, bd = 999; pile.forEach((p, i) => { if (!p.born) return; const d = Math.abs(p.x - C.x); if (d < bd) { bd = d; best = i; } });
    C.target = bd < 30 ? best : -1; C.depth = (C.target >= 0 ? pile[C.target].y - 72 : 430) - RAIL;
  }
  function step(dt) {
    T += dt; if (C.msgT > 0) C.msgT -= dt;
    if (C.ph === 'aim') { const v = (C.R - C.L) * 300 * dt; if (v) C.tx = clamp(C.tx + v, 60, 600); C.x += (C.tx - C.x) * (1 - Math.exp(-dt * 10)); }
    else if (C.ph === 'drop') { C.y += 340 * dt; if (C.y >= C.depth) { C.y = C.depth; C.ph = 'grab'; C.t = 0; } }
    else if (C.ph === 'grab') { C.t += dt; C.open = Math.max(0, 1 - C.t / 0.28); if (C.t > 0.38) { if (C.target >= 0) { C.held = C.target; pile[C.held].born = 0; SND.play('clunk'); } else { SND.play('miss'); say('So close'); } C.ph = 'rise'; } }
    else if (C.ph === 'rise') { C.y -= 280 * dt; if (C.y <= 0) { C.y = 0; C.ph = C.held >= 0 ? 'carry' : 'aimback'; } }
    else if (C.ph === 'aimback') { C.open = Math.min(1, C.open + dt * 3); if (C.open >= 1) { C.ph = 'aim'; dropB.disabled = false; } }
    else if (C.ph === 'carry') { C.x -= 260 * dt; C.tx = C.x; if (C.x <= CHUTE) { C.x = CHUTE; C.ph = 'release'; C.hv = 0; } }
    else if (C.ph === 'release') { C.open = Math.min(1, C.open + dt * 4); C.hv += 1300 * dt; C.hy += C.hv * dt; if (C.hy >= 560) { C.ph = 'won'; SND.play('drop'); cab.classList.remove('bump'); void cab.offsetWidth; cab.classList.add('bump'); const k = pile[C.held].k; const c = at(glass, CHUTE / W, 0.9); puff(c.x, c.y, { n: 4, size: 12 }); later(450, () => winClip(rollTier(), { plush: k, again: reset })); } }
    else if (C.ph === 'won') { if (PZ.open) C.seen = true; else if (C.seen) { C.seen = false; reset(); } } // however the prize was closed, the machine is ready again
    if (C.held >= 0 && (C.ph === 'rise' || C.ph === 'carry')) { C.hx = C.x; C.hy = RAIL + C.y + 70; }
    pile.forEach((p) => { if (p.born && p.s < 1) p.s = Math.min(1, p.s + dt * 3); });
  }
  function reset() { if (C.held >= 0) { const p = pile[C.held]; p.k = Math.floor(Math.random() * 9); p.born = 1; p.s = 0; } C.held = -1; C.ph = 'aim'; C.open = 1; dropB.disabled = false; }
  function draw() {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0d0a11'); bg.addColorStop(1, '#1b1621'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.15)'; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(W / 2, -10); g.lineTo(i * W / 7 - 50, H); g.lineTo(i * W / 7 + 10, H); g.fill(); }
    g.fillStyle = '#c9206b'; for (let i = 0; i < 18; i++) { const a = (i * 97) % 580 + 30, b = (i * 61) % 300 + 80, s = 2 + Math.abs(Math.sin(T * 1.6 + i)) * 4; g.fillRect(a - s / 2, b - 1, s, 2); g.fillRect(a - 1, b - s / 2, 2, s); }
    // floor and chute
    g.fillStyle = '#2f2738'; g.fillRect(0, 524, W, 36); g.fillStyle = '#f3edef'; g.fillRect(0, 520, W, 5);
    g.fillStyle = '#ff5c9f'; g.beginPath(); g.roundRect(18, 456, 124, 72, 14); g.fill(); g.fillStyle = '#ff4766'; g.beginPath(); g.roundRect(26, 464, 108, 60, 10); g.fill();
    g.fillStyle = '#f3edef'; g.font = '600 16px Barlow, sans-serif'; g.textAlign = 'center'; g.fillText('PRIZE', 80, 500);
    pile.forEach((p, i) => { if (!p.born) return; const bob = Math.sin(T * 2 + i) * 1.2; plush(g, p.k, p.x, p.y + bob, (i % 3 - 1) * 0.1, 0.86 * (p.s < 1 ? 0.6 + 0.4 * Math.sin(p.s * Math.PI / 2) ** 0.5 : 1)); });
    // aim guide: a soft dotted line under the claw while aiming
    if (C.ph === 'aim') { g.strokeStyle = 'rgba(129,216,208,.55)'; g.setLineDash([3, 9]); g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(C.x, RAIL + 60); g.lineTo(C.x, 500); g.stroke(); g.setLineDash([]); }
    // rail and carriage
    g.lineCap = 'round'; g.strokeStyle = '#f3edef'; g.lineWidth = 12; g.beginPath(); g.moveTo(24, RAIL - 10); g.lineTo(616, RAIL - 10); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 6; g.stroke();
    g.fillStyle = '#ff5c9f'; g.beginPath(); g.roundRect(C.x - 22, RAIL - 22, 44, 26, 9); g.fill(); g.strokeStyle = '#f3edef'; g.lineWidth = 3.5; g.stroke();
    const ty = RAIL + C.y; g.strokeStyle = '#f3edef'; g.lineWidth = 5; g.beginPath(); g.moveTo(C.x, RAIL); g.lineTo(C.x, ty); g.stroke(); g.strokeStyle = 'rgba(248,250,252,.3)'; g.lineWidth = 2.5; g.stroke();
    if (C.held >= 0 && C.ph !== 'won') plush(g, pile[C.held].k, C.hx, C.hy, Math.sin(T * 6) * 0.05, 0.86);
    const o = 12 + C.open * 22; [-1, 1].forEach((s) => { g.beginPath(); g.moveTo(C.x + s * 8, ty + 8); g.quadraticCurveTo(C.x + s * (o + 14), ty + 14, C.x + s * o, ty + 44); g.lineTo(C.x + s * (o - 10), ty + 52); g.lineCap = 'round'; g.lineWidth = 11; g.strokeStyle = '#f3edef'; g.stroke(); g.lineWidth = 5.5; g.strokeStyle = 'rgba(248,250,252,.4)'; g.stroke(); });
    g.fillStyle = '#ff5c9f'; g.beginPath(); g.roundRect(C.x - 16, ty - 8, 32, 22, 8); g.fill(); g.strokeStyle = '#f3edef'; g.lineWidth = 3.5; g.stroke();
    if (C.msgT > 0) { const a = Math.min(1, C.msgT * 2); g.globalAlpha = a; g.fillStyle = '#f3edef'; g.beginPath(); g.roundRect(W / 2 - 80, 150 - (1 - a) * 10, 160, 44, 22); g.fill(); g.fillStyle = '#0d0a11'; g.font = '600 22px Barlow, sans-serif'; g.textAlign = 'center'; g.fillText(C.msg, W / 2, 180 - (1 - a) * 10); g.globalAlpha = 1; }
  }
  // controls: drag across the glass, hold the arrow buttons or keys, press drop or space
  let dragging = false, tipGone = false;
  const hideTip = () => { if (!tipGone) { tipGone = true; tip.classList.add('gone'); } };
  glass.addEventListener('pointerdown', (e) => { if (C.ph !== 'aim') return; dragging = true; glass.setPointerCapture(e.pointerId); C.tx = clamp(toLocal(cv, e, W)[0], 60, 600); hideTip(); });
  glass.addEventListener('pointermove', (e) => { if (dragging && C.ph === 'aim') C.tx = clamp(toLocal(cv, e, W)[0], 60, 600); });
  ['pointerup', 'pointercancel'].forEach((ev) => glass.addEventListener(ev, () => { dragging = false; }));
  [['#bl', 'L'], ['#br', 'R']].forEach(([s, k]) => { const b = $(s); const set = (v) => () => { C[k] = v; b.classList.toggle('held', !!v); if (v) { hideTip(); SND.play('tick'); } };
    b.addEventListener('pointerdown', set(1)); ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, set(0))); });
  dropB.addEventListener('click', drop);
  addEventListener('keydown', (e) => {
    if (current !== 'arcade' || PZ.open) return;
    if (e.key === 'ArrowLeft' || e.key === 'a') { C.L = 1; hideTip(); $('#bl').classList.add('held'); e.preventDefault(); }
    if (e.key === 'ArrowRight' || e.key === 'd') { C.R = 1; hideTip(); $('#br').classList.add('held'); e.preventDefault(); }
    if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest?.('button,a,sakuga-button')) { e.preventDefault(); drop(); }
  });
  addEventListener('keyup', (e) => { if (e.key === 'ArrowLeft' || e.key === 'a') { C.L = 0; $('#bl').classList.remove('held'); } if (e.key === 'ArrowRight' || e.key === 'd') { C.R = 0; $('#br').classList.remove('held'); } });
  return { step, draw, open() { g = crisp(cv, W, H); }, leave() { C.L = C.R = 0; } };
})();

// ════════════════ 02 · the shooting range ════════════════
const Range = (() => {
  const W = 800, H = 460, cv = $('#rg'), over = $('#rgo'), msg = $('#rgmsg'), startB = $('#rstart'), shellsEl = $('#shells'), hitsEl = $('#hits');
  let g = crisp(cv, W, H), T = 0, run = false, shots = 10, hits = 0, ducks = [], bits = [], px = W / 2, py = H / 2, recoil = 0, inside = false, gx = W / 2, gy = 200, flash = 0, cork = null, swing = 0, sv = 0;
  const RAILS = [138, 232, 326]; let muzzle = [W / 2, 260];
  const mk = (row, x) => ({ row, x: x ?? (row % 2 ? -50 : W + 50), v: (row % 2 ? 1 : -1) * (95 + Math.random() * 60 + hits * 7), dead: 0, gold: Math.random() < 0.12, ph: Math.random() * 6 });
  const resetDucks = () => { ducks = [0, 1, 2, 0, 1, 2, 0].map((r, i) => mk(r, 80 + i * 110 + Math.random() * 40)); };
  resetDucks();
  const shells = () => { shellsEl.innerHTML = Array.from({ length: 10 }, (_, i) => `<i class="${i >= shots ? 'used' : ''}"></i>`).join(''); };
  const setHits = (v, bump) => { hitsEl.textContent = v; if (bump) { hitsEl.classList.remove('bump'); void hitsEl.offsetWidth; hitsEl.classList.add('bump'); } };
  shells(); setHits(0);
  function start() { run = true; shots = 10; hits = 0; resetDucks(); shells(); setHits(0); over.classList.add('hide'); SND.play('coin'); }
  function end() {
    run = false; const t = hits >= 8 ? 'SSR' : hits >= 6 ? 'SR' : hits >= 4 ? 'R' : 'N';
    msg.textContent = hits === 0 ? 'No ducks this time' : `${hits} ${hits === 1 ? 'duck' : 'ducks'} down`; startB.textContent = 'Play again';
    over.classList.remove('hide');
    later(650, () => winClip(t, { again: start }));
  }
  startB.addEventListener('click', start);
  function duck(d) {
    const y = RAILS[d.row] - 34 + Math.sin(T * 5 + d.ph) * 1.5;
    g.save(); g.translate(d.x, y);
    if (d.dead) { g.translate(0, 26); g.rotate(-d.dead * 1.6 * Math.sign(d.v)); g.translate(0, -26); g.globalAlpha = Math.max(0, 1 - d.dead * 1.5); }
    g.fillStyle = '#8b8195'; g.fillRect(-3, 14, 6, 30); // the stick
    g.scale(d.v > 0 ? 1 : -1, 1);
    const body = d.gold ? '#ffd08a' : '#e59a4b', wing = d.gold ? '#ffe3b3' : '#fff0d6';
    g.fillStyle = 'rgba(248,250,252,.1)'; g.beginPath(); g.ellipse(2, 18, 26, 5, 0, 0, 7); g.fill();
    g.fillStyle = body; g.beginPath(); g.ellipse(0, 4, 28, 18, 0, 0, 7); g.fill(); g.beginPath(); g.arc(18, -14, 14, 0, 7); g.fill();
    g.fillStyle = wing; g.beginPath(); g.ellipse(-4, 4, 14, 9, -0.2, 0, 7); g.fill();
    g.fillStyle = '#e59a4b'; g.beginPath(); g.ellipse(32, -11, 9, 5, 0.15, 0, 7); g.fill();
    g.fillStyle = '#2f2738'; g.beginPath(); g.arc(22, -17, 2.8, 0, 7); g.fill(); g.fillStyle = '#ff5c9f'; g.beginPath(); g.ellipse(14, -9, 4, 2.6, 0, 0, 7); g.fill();
    if (d.gold) { g.fillStyle = '#f3edef'; const s = 3 + Math.abs(Math.sin(T * 6 + d.ph)) * 4; g.fillRect(-14 - s / 2, -12, s, 2); g.fillRect(-15, -12 - s / 2 + 1, 2, s); }
    g.restore();
  }
  function step(dt) {
    T += dt; recoil = Math.max(0, recoil - dt * 5); flash = Math.max(0, flash - dt * 9); const ox = gx; gx += (px - gx) * Math.min(1, dt * 16); gy += (py - gy) * Math.min(1, dt * 16); sv += ((ox - gx) * 0.9 - swing * 40 - sv * 5) * dt; swing = clamp(swing + sv * dt * 3, -1, 1); if (cork && (cork.t += dt * 9) >= 1) cork = null;
    ducks.forEach((d, i) => { d.x += d.v * dt * (d.dead ? 0.3 : 1); if (d.dead) { d.dead += dt * 1.6; if (d.dead > 0.8) ducks[i] = mk(d.row); } else if (d.x < -70 || d.x > W + 70) ducks[i] = mk(d.row); });
    bits = bits.filter((b) => (b.l -= dt) > 0); bits.forEach((b) => { b.x += b.vx * dt; b.y += b.vy * dt; b.vy += (b.txt ? -30 : 500) * dt; b.r += b.w * dt; });
  }
  function draw() {
    // back wall
    const bw = g.createLinearGradient(0, 0, 0, H); bw.addColorStop(0, '#2a1a30'); bw.addColorStop(1, '#4a2247'); g.fillStyle = bw; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(13,10,17,.35)'; for (let i = 0; i < 10; i++) g.fillRect(i * 80 + 38, 0, 40, H);
    // rails
    RAILS.forEach((y) => { g.fillStyle = '#ff5c9f'; g.fillRect(0, y + 8, W, 14); g.fillStyle = '#ff4766'; g.fillRect(0, y + 20, W, 4); });
    ducks.forEach(duck);
    // awning with scallops
    for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#f3edef' : '#ff5c9f'; g.fillRect(i * 50, 0, 50, 46); g.beginPath(); g.arc(i * 50 + 25, 46, 25, 0, Math.PI); g.fill(); }
    // counter
    g.fillStyle = '#f3edef'; g.fillRect(0, H - 30, W, 30); g.fillStyle = '#ff5c9f'; g.fillRect(0, H - 34, W, 6);
    bits.forEach((b) => { g.save(); g.globalAlpha = Math.min(1, b.l * 2); g.translate(b.x, b.y); if (b.txt) { g.fillStyle = b.c; g.font = '600 30px Barlow, sans-serif'; g.textAlign = 'center'; g.strokeStyle = '#f3edef'; g.lineWidth = 6; g.strokeText(b.txt, 0, 0); g.fillText(b.txt, 0, 0); } else if (b.ring) { g.strokeStyle = '#f3edef'; g.lineWidth = 2.5; g.beginPath(); g.arc(0, 0, (0.4 - b.l) * 70 + 4, 0, 7); g.stroke(); } else { g.rotate(b.r); g.fillStyle = b.c; g.beginPath(); g.ellipse(0, 0, 7, 3.5, 0, 0, 7); g.fill(); } g.restore(); });
    muzzle = rifle(); if (cork) { const u = cork.t, s = 1 - u * 0.6; g.fillStyle = '#c99a68'; g.beginPath(); g.ellipse(cork.x0 + (cork.x1 - cork.x0) * u, cork.y0 + (cork.y1 - cork.y0) * u, 8 * s, 10 * s, 0, 0, 7); g.fill(); }
    // crosshair
    if (inside || run) { const r = 21 + recoil * 11; g.save(); g.translate(px, py); g.lineCap = 'round'; const on = ducks.some((d) => !d.dead && Math.hypot(d.x - px, RAILS[d.row] - 34 - py) < 38); for (const [c, w] of [['#0d0a11', 7], [on ? '#ff5c9f' : '#f3edef', 3]]) { g.strokeStyle = c; g.lineWidth = w; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(0, 0, r, i * Math.PI / 2 + 0.28, (i + 1) * Math.PI / 2 - 0.28); g.stroke(); g.beginPath(); const q = i * Math.PI / 2; g.moveTo(Math.cos(q) * (r - 9), Math.sin(q) * (r - 9)); g.lineTo(Math.cos(q) * (r + 9), Math.sin(q) * (r + 9)); g.stroke(); } } g.fillStyle = on ? '#ff5c9f' : '#81d8d0'; g.beginPath(); g.arc(0, 0, 3.2, 0, 7); g.fill(); g.restore(); }
  }
  // the cork rifle: held low, always pointing at the crosshair, kicks back when it fires
  function rifle() {
    const bx = W * 0.5 + (gx - W / 2) * 0.42 + 62, by = H - 4, dx = gx - bx, dy = gy - by, a = Math.atan2(dy, dx) + Math.PI / 2, len = Math.min(205, Math.hypot(dx, dy) - 58), kick = recoil * recoil * 26;
    g.save(); g.translate(bx, by); g.rotate(a); g.translate(0, kick); g.lineJoin = 'round';
    const taper = (y0, y1, w0, w1, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(-w0, -y0); g.lineTo(-w1, -y1); g.lineTo(w1, -y1); g.lineTo(w0, -y0); g.closePath(); g.fill(); }, k = len / 228, wide = (y) => 25 - y / 228 * 13;
    // barrel: gunmetal with a lit left edge and candy bands
    taper(60 * k, 228 * k, wide(60) + 2, wide(228) + 2, '#0d0a11'); taper(60 * k, 226 * k, wide(60), wide(228), '#4b4157'); g.fillStyle = '#7d728b'; g.beginPath(); g.moveTo(-wide(60) + 4, -60 * k); g.lineTo(-wide(228) + 3, -226 * k); g.lineTo(-wide(228) + 7, -226 * k); g.lineTo(-wide(60) + 11, -60 * k); g.fill();
    [168, 190].forEach((y) => taper(y * k, (y + 9) * k, wide(y) + 1.5, wide(y + 9) + 1.5, '#ff5c9f')); taper(218 * k, 230 * k, 15, 15, '#0d0a11'); g.fillStyle = '#1b1621'; g.beginPath(); g.ellipse(0, -230 * k, 13, 4.5, 0, 0, 7); g.fill(); g.fillStyle = '#c99a68'; g.beginPath(); g.ellipse(0, -231 * k, 8, 3, 0, 0, 7); g.fill();
    // fore-end wrapped in checkerboard
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) { const y0 = 66 + r * 13, w0 = wide(y0) + 6, w1 = wide(y0 + 13) + 6; g.fillStyle = (r + c) % 2 ? '#f3edef' : '#17121c'; g.beginPath(); g.moveTo(-w0 + c * w0 / 3, -y0 * k); g.lineTo(-w1 + c * w1 / 3, -(y0 + 13) * k - 0.5); g.lineTo(-w1 + (c + 1) * w1 / 3, -(y0 + 13) * k - 0.5); g.lineTo(-w0 + (c + 1) * w0 / 3, -y0 * k); g.fill(); }
    // receiver and stock
    g.fillStyle = '#0d0a11'; g.beginPath(); g.roundRect(-40, -72, 80, 150, 16); g.fill(); g.fillStyle = '#c9206b'; g.beginPath(); g.roundRect(-36, -68, 72, 146, 13); g.fill(); g.fillStyle = '#ff5c9f'; g.beginPath(); g.roundRect(-30, -64, 13, 140, 7); g.fill();
    g.fillStyle = '#17121c'; g.beginPath(); g.roundRect(-14, -58, 28, 40, 6); g.fill(); g.fillStyle = '#f3edef'; g.beginPath(); g.moveTo(0, -27); g.bezierCurveTo(-15, -37, -9, -51, 0, -44); g.bezierCurveTo(9, -51, 15, -37, 0, -27); g.fill();
    // sights: rear notch, front bead
    g.fillStyle = '#0d0a11'; g.fillRect(-15, -80, 9, 14); g.fillRect(6, -80, 9, 14); g.fillStyle = '#81d8d0'; g.beginPath(); g.arc(0, -221 * k, 4, 0, 7); g.fill();
    // a little skull charm that swings when you move
    g.save(); g.translate(-38, -52); g.rotate(-a + swing * 0.9); g.strokeStyle = '#cfc6d4'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 24); g.stroke(); g.fillStyle = '#f3edef'; g.beginPath(); g.ellipse(0, 34, 12, 11, 0, 0, 7); g.fill(); g.fillRect(-6, 41, 12, 8); g.fillStyle = '#0d0a11'; [-4.5, 4.5].forEach((x) => { g.beginPath(); g.ellipse(x, 34, 3.2, 4, 0, 0, 7); g.fill(); }); g.restore();
    if (flash > 0) { g.globalAlpha = flash; g.translate(0, -240 * k); g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i < 12; i++) { const r = i % 2 ? 11 : 34, q = i / 12 * Math.PI * 2; g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.fill(); g.fillStyle = '#ff5c9f'; g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); }
    g.restore(); return [bx + Math.sin(a) * 232 * k, by - Math.cos(a) * 232 * k];
  }
  cv.addEventListener('pointerenter', () => { inside = true; }); cv.addEventListener('pointerleave', () => { inside = false; });
  cv.addEventListener('pointermove', (e) => { [px, py] = toLocal(cv, e, W); });
  cv.addEventListener('pointerdown', (e) => {
    [px, py] = toLocal(cv, e, W); inside = true; if (!run) return;
    shots--; recoil = 1; flash = 1; gx = px; gy = py; cork = { x0: muzzle[0], y0: muzzle[1], x1: px, y1: py, t: 0 }; shells(); SND.play('shot');
    const h = ducks.find((d) => !d.dead && Math.hypot(d.x - px, RAILS[d.row] - 34 - py) < 38);
    if (h) {
      h.dead = 0.001; const add = h.gold ? 2 : 1; hits += add; setHits(hits, true); SND.play(h.gold ? 'gold' : 'hit');
      bits.push({ x: h.x, y: RAILS[h.row] - 70, vx: 0, vy: -60, l: 0.9, txt: '+' + add, c: h.gold ? '#ffd08a' : '#ff5c9f', r: 0, w: 0 });
      for (let i = 0; i < 8; i++) bits.push({ x: h.x, y: RAILS[h.row] - 34, vx: (Math.random() - 0.5) * 260, vy: -Math.random() * 260, l: 0.8, c: h.gold ? '#ffd08a' : '#fff0d6', r: Math.random() * 6, w: (Math.random() - 0.5) * 12 });
      if (!reduce) { burst(e.pageX, e.pageY, { r: 34 }); if (h.gold) for (let i = 0; i < 5; i++) later(i * 60, () => kira(e.pageX + (Math.random() - 0.5) * 80, e.pageY + (Math.random() - 0.5) * 60, { r: 10 })); }
    } else { bits.push({ x: px, y: py, vx: 0, vy: 0, l: 0.4, ring: 1, r: 0, w: 0 }); SND.play('miss'); }
    if (shots <= 0) later(500, end);
  });
  return { step, draw, open() { g = crisp(cv, W, H); }, leave() {} };
})();

// ════════════════ 03 · kingyo scooping ════════════════
const Pond = (() => {
  const W = 800, H = 460, cv = $('#fs'), over = $('#fso'), msg = $('#fsmsg'), castB = $('#cast'), poisEl = $('#pois'), paperEl = $('#paper');
  let g = crisp(cv, W, H), T = 0, live = false, hp = 3, tx = 400, ty = 250, px = 400, py = 250, dip = 0, rip = [], drops = [], caught = null, inside = false;
  const CX = 400, CY = 262, RX = 330, RY = 160;
  const KR = ['N', 'N', 'N', 'N', 'N', 'N', 'R', 'R', 'SR', 'SSR'], KC = { N: ['#ff4766', '#ff5c9f'], R: ['#f3edef', '#e2e8f0'], SR: ['#0d0a11', '#1b1621'], SSR: ['#ffd08a', '#ffe3b3'] }, FLEE = { N: 1.3, R: 1.5, SR: 1.8, SSR: 2.3 };
  const pickQuote = () => window.PupMe.draw('quote', [...window.PupMe.quotes.values()]); // never one they have already, until they have them all
  const spawn = (r) => ({ r, x: CX + (Math.random() - 0.5) * 420, y: CY + (Math.random() - 0.5) * 180, a: Math.random() * 6.28, v: 36 + Math.random() * 28, s: 0 });
  let fish = KR.map(spawn);
  function ui() {
    poisEl.innerHTML = '';
    paperEl.innerHTML = 'Paper ' + [0, 1, 2].map((i) => `<i class="${i >= hp ? 'torn' : ''}"></i>`).join(''); paperEl.classList.toggle('off', !live);
    castB.disabled = false; castB.textContent = live ? 'Scooping…' : 'Pick up a poi';
  }
  ui();
  function cast() { if (live) return; live = true; hp = 3; over.classList.add('hide'); ui(); SND.play('press'); }
  castB.addEventListener('click', cast);
  function fishDraw(f) {
    const c = KC[f.r], w = Math.sin(T * 9 + f.x * 0.05) * 0.4;
    g.save(); g.translate(f.x, f.y); g.rotate(f.a);
    if (f === caught) { const k = caught.k; g.translate(0, -k * 40); g.scale(1 + k * 0.6, 1 + k * 0.6); g.globalAlpha = 1 - Math.max(0, k - 0.6) * 2.5; }
    g.fillStyle = 'rgba(248,250,252,.12)'; g.beginPath(); g.ellipse(4, 10, 18, 8, 0, 0, 7); g.fill();
    g.fillStyle = c[1]; g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(-26, -14 + w * 12, -36, -12 + w * 16); g.quadraticCurveTo(-30, 0, -36, 12 + w * 16); g.quadraticCurveTo(-26, 14 + w * 12, -12, 0); g.fill();
    g.fillStyle = c[0]; g.beginPath(); g.ellipse(0, 0, 20, 11, 0, 0, 7); g.fill();
    g.fillStyle = c[1]; g.beginPath(); g.ellipse(-2, -10, 9, 4, 0.4, 0, 7); g.fill(); g.beginPath(); g.ellipse(-2, 10, 9, 4, -0.4, 0, 7); g.fill();
    g.fillStyle = '#f3edef'; g.beginPath(); g.arc(10, -4, 3.6, 0, 7); g.fill(); g.fillStyle = '#0d0a11'; g.beginPath(); g.arc(11, -4, 1.9, 0, 7); g.fill();
    if (f.r === 'SSR') { g.fillStyle = 'rgba(255,255,255,' + (0.5 + 0.5 * Math.sin(T * 7)) + ')'; g.fillRect(-4, -22, 2.5, 9); g.fillRect(-7.5, -18.5, 9.5, 2.5); }
    g.restore();
  }
  function step(dt) {
    T += dt; px += (tx - px) * Math.min(1, dt * 14); py += (ty - py) * Math.min(1, dt * 14); dip = Math.max(0, dip - dt * 2.4);
    fish.forEach((f) => {
      if (f === caught) return; f.a += Math.sin(T * 1.2 + f.x * 0.02) * dt * 1.3; let v = f.v;
      if (live) { const d = Math.hypot(f.x - px, f.y - py); if (d < 90) { f.a += (Math.atan2(f.y - py, f.x - px) - f.a) * dt * 3; v *= FLEE[f.r]; } }
      f.x += Math.cos(f.a) * v * dt; f.y += Math.sin(f.a) * v * dt;
      if (((f.x - CX) / (RX - 40)) ** 2 + ((f.y - CY) / (RY - 30)) ** 2 > 1) f.a = Math.atan2(CY - f.y, CX - f.x) + (Math.random() - 0.5) * 0.8;
    });
    if (caught) { caught.k += dt * 1.6; if (caught.k >= 1) { const i = fish.indexOf(caught); fish[i] = spawn(KR[i]); caught = null; } }
    rip = rip.filter((r) => (r.l -= dt) > 0); drops = drops.filter((d) => (d.l -= dt) > 0); drops.forEach((d) => { d.x += d.vx * dt; d.y += d.vy * dt; d.vy += 600 * dt; });
  }
  function draw() {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0d0a11'); bg.addColorStop(1, '#1b1621'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 10; i++) { const x = 40 + i * 80, y = 22 + Math.sin(T * 1.4 + i) * 3; g.strokeStyle = '#f3edef'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, 0); g.lineTo(x, y); g.stroke(); g.fillStyle = i % 2 ? '#ff5c9f' : '#ff4766'; g.beginPath(); g.ellipse(x, y + 16, 13, 17, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.ellipse(x - 4, y + 12, 4, 9, 0, 0, 7); g.fill(); g.fillStyle = '#ffd08a'; g.fillRect(x - 7, y - 1, 14, 3); g.fillRect(x - 7, y + 31, 14, 3); }
    // tub
    g.fillStyle = 'rgba(248,250,252,.1)'; g.beginPath(); g.ellipse(CX, CY + 14, RX + 24, RY + 22, 0, 0, 7); g.fill();
    g.fillStyle = '#f3edef'; g.beginPath(); g.ellipse(CX, CY, RX + 20, RY + 18, 0, 0, 7); g.fill();
    g.strokeStyle = '#ff5c9f'; g.lineWidth = 6; g.stroke();
    const wg = g.createRadialGradient(CX, CY - 30, 20, CX, CY, RX); wg.addColorStop(0, '#81d8d0'); wg.addColorStop(1, '#3fa89f'); g.fillStyle = wg; g.beginPath(); g.ellipse(CX, CY, RX, RY, 0, 0, 7); g.fill();
    // light on the water
    g.save(); g.beginPath(); g.ellipse(CX, CY, RX, RY, 0, 0, 7); g.clip(); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2;
    for (let i = 0; i < 9; i++) { g.beginPath(); for (let x = CX - RX; x <= CX + RX; x += 20) { const y = CY - RY + 20 + i * 36 + Math.sin(x * 0.03 + T * 1.5 + i) * 5; x === CX - RX ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
    g.restore();
    rip.forEach((r) => { g.strokeStyle = `rgba(255,255,255,${Math.min(1, r.l * 2)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(r.x, r.y, (0.6 - r.l) * 120 + 6, ((0.6 - r.l) * 120 + 6) * 0.5, 0, 0, 7); g.stroke(); });
    fish.forEach(fishDraw);
    drops.forEach((d) => { g.fillStyle = `rgba(180,240,234,${Math.min(1, d.l * 2)})`; g.beginPath(); g.arc(d.x, d.y, 4, 0, 7); g.fill(); });
    // the poi
    if (live || inside) { g.save(); g.translate(px, py); const s = 1 - dip * 0.25; g.scale(s, s); g.globalAlpha = live ? 1 : 0.4;
      g.strokeStyle = '#e9b98f'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(28, 28); g.lineTo(70, 70); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(0, 0, 38, 0, 7); g.fill(); g.strokeStyle = '#ff5c9f'; g.lineWidth = 6; g.stroke();
      g.strokeStyle = 'rgba(31,63,69,.45)'; g.lineWidth = 2; for (let i = 0; i < 3 - hp; i++) { g.beginPath(); g.moveTo(-20 + i * 12, -16); g.lineTo(-8 + i * 12, 2); g.lineTo(-14 + i * 12, 18); g.stroke(); }
      g.restore(); }
  }
  cv.addEventListener('pointerenter', () => { inside = true; }); cv.addEventListener('pointerleave', () => { inside = false; });
  cv.addEventListener('pointermove', (e) => { [tx, ty] = toLocal(cv, e, W); });
  cv.addEventListener('pointerdown', (e) => {
    [tx, ty] = toLocal(cv, e, W); px = tx; py = ty; if (!live) return;
    dip = 0.4; rip.push({ x: px, y: py, l: 0.6 });
    let bi = -1, bd = 46; fish.forEach((f, i) => { if (f === caught) return; const d = Math.hypot(f.x - px, f.y - py); if (d < (f.r === 'SSR' ? 40 : 46) && d < bd) { bd = d; bi = i; } });
    if (bi >= 0) {
      const f = fish[bi]; caught = f; f.k = 0; live = false; SND.play('splash'); later(120, () => SND.play('pop', 1.3));
      for (let i = 0; i < 14; i++) drops.push({ x: f.x, y: f.y, vx: (Math.random() - 0.5) * 300, vy: -150 - Math.random() * 250, l: 0.7 });
      if (!reduce) { burst(e.pageX, e.pageY, { r: 40 }); }
      ui(); msg.textContent = 'Fancy another scoop?';
      const r = f.r, q = pickQuote();
      later(800, () => { over.classList.remove('hide'); addToShelf('quote', { t: q.quote, r }); PZ.show({ tier: r, quote: q, got: window.PupMe.add('quote', q.id), again: () => cast() }); });
    } else {
      hp--; SND.play('tear'); ring(e.pageX, e.pageY, { rx: 26, ry: 9 }); ui();
      if (hp <= 0) { live = false; SND.play('fail'); ui(); msg.textContent = 'The paper tore. So close.'; over.classList.remove('hide'); }
    }
  });
  return { step, draw, open() { g = crisp(cv, W, H); ui(); if (!live) over.classList.remove('hide'); }, leave() {} };
})();

// ════════════════ 04 · the scoreboard ════════════════
const Board = (() => {
  const P = window.PupStats, odo = $('.odo[data-stat="panic"]'), text = (v) => Math.round(v).toLocaleString('en');
  function buildOdo(v) {
    const str = text(v); odo.setAttribute('aria-label', str);
    odo.innerHTML = [...str].map((ch, i) => ch === ',' ? '<span class="c">,</span>' : `<span class="d"><span style="--dl:${i * 0.08}s">${Array.from({ length: 10 }, (_, n) => `<b>${n}</b>`).join('')}</span></span>`).join('');
  }
  function roll(v) { const digits = [...text(v)].filter((c) => c !== ','); if ($$('.d > span', odo).length !== digits.length) buildOdo(v); void odo.offsetWidth; $$('.d > span', odo).forEach((col, i) => { col.style.transform = `translateY(-${(+digits[i]) * 1.14}em)`; }); odo.setAttribute('aria-label', text(v)); }
  function zero() { $$('.d > span', odo).forEach((col) => { col.style.transition = 'none'; col.style.transform = 'translateY(0)'; void col.offsetWidth; col.style.transition = ''; }); }
  const rest = P.board().slice(1), mk = (h) => { const t = document.createElement('template'); t.innerHTML = h; return t.content.firstElementChild; };
  rest.forEach((s) => { const t = mk(`<div class="tile"><svg><use href="#${s.icon || 'i-bolt'}"/></svg><b data-k="${s.id}"></b><span></span><small></small></div>`); $('span', t).textContent = s.label; $('#tiles').append(t); });
  const num = (s) => { const b = $(`#tiles b[data-k="${s.id}"]`), ok = P.known(s.id); b.textContent = P.text(s); b.classList.toggle('none', !ok); b.parentNode.querySelector('small').textContent = ok ? s.note || '' : 'Not counted yet'; return b; };
  for (const [k, l] of Object.entries(CONFIG.rivals || {})) { if (!l.length) continue; const d = mk('<div><h3></h3><ul></ul></div>'); $('h3', d).textContent = k; l.forEach((n) => { const li = document.createElement('li'); li.textContent = n; $('ul', d).append(li); }); $('#b-riv').append(d); }
  if ($('#b-riv').children.length) $('#b-riv').prepend(mk('<p class="b-lab">Her Marvel Rivals heroes</p>')); else $('#b-riv').remove();
  const extra = () => { const box = $('#b-stream'); box.textContent = ''; P.stream().filter((s) => P.known(s.id)).forEach((s) => { const e = document.createElement('span'), b = document.createElement('b'); b.textContent = P.text(s); e.append(b, s.label); box.append(e); }); const h = P.get('hours'), p = P.get('panic'); $('#note-panic').textContent = h && p ? `One panic every ${(h / p).toFixed(1)} hours live` : ''; };
  $('.b-hero .b-lab').textContent = P.board()[0].label; buildOdo(P.get('panic') || 0); rest.forEach(num); extra();
  const count = (el, to) => { const t0 = performance.now(); (function f(n) { const k = Math.min(1, Math.max(0, (n - t0) / 1400)); el.textContent = text(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0); };
  let isOpen = false; function open() { isOpen = true; zero(); requestAnimationFrame(() => requestAnimationFrame(() => { roll(P.get('panic') || 0); if (!reduce) SND.play('roll'); })); rest.forEach((s) => { const b = num(s); if (P.known(s.id) && !reduce) count(b, s.value); }); }
  // a number changed somewhere (live counter, statsUrl, console): roll it over on the spot
  P.on((ids) => { extra(); ids.forEach((id) => { if (id === 'panic') { roll(P.get('panic')); pop(odo); } else { const s = rest.find((x) => x.id === id); if (s) pop(num(s).parentNode); } }); if (isOpen) SND.play('coin'); });
  const pop = (el) => { el.classList.remove('up'); void el.offsetWidth; el.classList.add('up'); };
  // practice panic: a big button that only counts on this screen
  let mine = 0; try { mine = +localStorage.getItem('pupPanic') || 0; } catch (e) {}
  const mineEl = $('#mypanic'); mineEl.textContent = mine.toLocaleString('en');
  $('#panic').addEventListener('click', (e) => {
    mine++; try { localStorage.setItem('pupPanic', mine); } catch (er) {} mineEl.textContent = mine.toLocaleString('en'); mineEl.classList.remove('bump'); void mineEl.offsetWidth; mineEl.classList.add('bump');
    SND.play('boing', 0.8 + Math.random() * 0.5); const c = at(e.currentTarget); burst(c.x, c.y, { r: 50 + Math.min(40, mine % 10 * 4) }); ticks(c.x, c.y, { n: 8, r: 70, len: 14, dir: -Math.PI / 2, fan: 1.6 });
    if (mine % 10 === 0) { SND.play('coin'); lines(c.x, c.y, { n: 12, len: 120 }); for (let i = 0; i < 6; i++) later(i * 60, () => kira(c.x + (Math.random() - 0.5) * 200, c.y + (Math.random() - 0.5) * 160, { r: 12 })); }
  });
  return { open, step() {}, draw() {}, leave() { isOpen = false; } };
})();

// ════════════════ 05 · fan cinema ════════════════
const Cinema = (() => {
  const ICON = { Edit: 'i-edit', Music: 'i-music', Animation: 'i-anim', Compilation: 'i-stack', 'Short film': 'i-clap', Gameplay: 'i-game' };
  const V = Array.isArray(CONFIG.videos) ? CONFIG.videos : [], screen = $('#screen'), reel = $('#reel'); let sel = 0;
  reel.innerHTML = V.length ? V.map((v, i) => `<button type="button" role="listitem" data-i="${i}" style="--h:${v.h}" aria-label="${v.t} by ${v.by}"><span class="r-art"><svg><use href="#${ICON[v.k] || 'i-clap'}"/></svg></span><span>${v.t}</span></button>`).join('') : '<p class="note">No fan films are up yet.</p>';
  if (!V.length) { screen.removeAttribute('href'); screen.innerHTML = '<p class="s-none">Nothing showing yet.<br>Yours could be first.</p>'; reel.innerHTML = ''; } // add films to CONFIG.videos
  function pick(i, sound = true) {
    if (!V.length) return;
    sel = (i + V.length) % V.length; const v = V[sel];
    screen.style.setProperty('--h', v.h); screen.href = v.u; screen.setAttribute('aria-label', `Watch ${v.t} by ${v.by}`);
    screen.innerHTML = `<svg class="s-icon"><use href="#${ICON[v.k] || 'i-clap'}"/></svg><div class="s-info"><p class="s-k">${v.k} · ${v.len}</p><p class="s-t">${v.t}</p><p class="s-by">by ${v.by}</p></div><span class="s-play"><svg><use href="#i-play"/></svg></span>`;
    screen.classList.remove('swap'); void screen.offsetWidth; screen.classList.add('swap');
    $$('button', reel).forEach((b, k) => b.setAttribute('aria-current', String(k === sel)));
    if (sound) SND.play('flip');
  }
  reel.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); });
  reel.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pick(sel + (e.key === 'ArrowRight' ? 1 : -1)); reel.children[sel].focus(); } });
  pick(0, false);
  $('#subvid').href = CONFIG.submitUrl || `https://www.twitch.tv/${CONFIG.channel}`;
  return { open() {}, step() {}, draw() {}, leave() {} };
})();

// ════════════════ 06 · Pup Wrapped ════════════════
const Wrapped = (() => {
  const Wd = CONFIG.wrapped, wr = $('#wr'), st = $('#wst'), DUR = 5.5;
  $('.t-pup').src = POR; $('#t-year').textContent = Wd.year;
  $('#t-chips').innerHTML = [['i-clock', `${Wd.hours.toLocaleString('en')} hours`], ['i-cal', `${Wd.streams} streams`], ['i-trophy', Wd.top[0][0]]].map(([ic, t]) => `<span><svg><use href="#${ic}"/></svg>${t}</span>`).join('');
  let wi = 0, wt = 0, paused = false, on = false, hold = false, last = performance.now(), sx = 0, sT = 0;
  const cu = (el, to, d = 1.4) => { const t0 = performance.now(); (function f(n) { const k = Math.min(1, (n - t0) / (d * 1e3)); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))).toLocaleString('en'); if (k < 1 && on) requestAnimationFrame(f); })(t0); };
  const days = Math.round(Wd.hours / 24 * 10) / 10;
  const RR = () => { const r = Math.random(); return r < 0.04 ? 'SSR' : r < 0.17 ? 'SR' : r < 0.45 ? 'R' : 'N'; };
  const cardPool = () => [...Wd.top.map(([n, h]) => ({ ic: 'i-game', t: n, s: h + ' hours' })), ...Wd.moments.map((m) => ({ ic: 'i-bolt', t: m, s: 'A moment to remember' })), { ic: 'i-heart', t: 'Panic counter', s: Wd.panic.toLocaleString('en') + ' panics' }, { ic: 'i-clock', t: 'Longest stream', s: Wd.longest }, { ic: 'i-cal', t: Wd.day + 's', s: 'Favourite day' }].map((c) => ({ ...c, r: RR() }));
  function packSlide() { return { bg: 'c', hold: 1, html: `<p class="w-k">Your Pup Pack</p><p class="w-p" id="phint">Tap the pack three times to tear it open</p><div class="pack" id="pack" role="button" tabindex="0" aria-label="Card pack"><b>Pup<br>Pack</b></div><div class="cds" id="cds"></div><div class="w-acts" id="prb"></div>`, enter(el) {
    let taps = 0, flipped = 0, cards = []; const pk = el.querySelector('#pack');
    const hit = () => { taps++; pk.classList.remove('shake'); void pk.offsetWidth; pk.classList.add('shake'); SND.play('pop', 1 + taps * 0.2); const c = at(pk); ticks(c.x, c.y, { n: 7, r: 100, len: 16, dir: -Math.PI / 2, fan: 1.5 }); puff(c.x, c.y, { n: 3, size: 10 });
      if (taps >= 3) { burst(c.x, c.y, { r: 90 }); ring(c.x, c.y + 60, { rx: 130, ry: 30 }); lines(c.x, c.y, { n: 12, len: 120 }); SND.play('win', 'R'); pk.classList.add('rip'); el.querySelector('#phint').textContent = 'Tap each card to flip it'; later(450, () => { pk.style.display = 'none'; deal(); }); }
      else el.querySelector('#phint').textContent = (3 - taps) + (3 - taps === 1 ? ' more tap' : ' more taps'); };
    pk.onclick = hit; pk.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(); } };
    function deal() { const pool = cardPool(); cards = []; while (cards.length < 3 && pool.length) cards.push(pool.splice(Math.random() * pool.length | 0, 1)[0]); const box = el.querySelector('#cds');
      box.innerHTML = cards.map((c, i) => `<div class="cd t-${c.r}" style="--d:${i * 0.15}s" role="button" tabindex="0" aria-label="Flip card ${i + 1}"><div class="cb"><svg><use href="#i-heart"/></svg></div><div class="cf"><span class="ct">${TIER[c.r]}</span><svg><use href="#${c.ic}"/></svg><h4>${c.t}</h4><p>${c.s}</p></div></div>`).join('');
      box.querySelectorAll('.cd').forEach((cd, i) => { const flip = () => { if (cd.classList.contains('f')) return; cd.classList.add('f'); flipped++; SND.play('flip'); later(350, () => { const c = at(cd), r = cards[i].r; SND.play('win', r === 'N' ? 'N' : r); burst(c.x, c.y, { r: 60 }); if (r === 'SR' || r === 'SSR') { ring(c.x, c.y + 40, { rx: 80, ry: 20 }); for (let k = 0; k < 6; k++) later(k * 90, () => kira(c.x + (Math.random() - 0.5) * 160, c.y + (Math.random() - 0.5) * 200, { r: 12 })); } if (r === 'SSR') lines(c.x, c.y, { n: 10, len: 100 }); });
        if (flipped >= 3) later(900, () => { el.querySelector('#prb').innerHTML = '<button class="btn1" id="again" type="button">Open another pack</button><button class="btn2" id="nx" type="button">Next</button>'; el.querySelector('#again').onclick = () => show(wi); el.querySelector('#nx').onclick = () => show(wi + 1); }); };
        cd.onclick = flip; cd.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } }; }); }
  } }; }
  // ── the slides: flat colour, big type, numbers that roll like an odometer, an ink flood from your tap into the next one ──
  const BG = { k: '#0d0a11', p: '#ff5c9f', t: '#81d8d0', b: '#f3edef' }, MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const letters = (t) => [...t].map((c, i) => `<i style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</i>`).join('');
  const odo = (n) => { const txt = Math.round(n).toLocaleString('en'); let k = 0; return `<span class="wz-odo" aria-label="${txt}">${[...txt].map((c) => /\d/.test(c) ? `<span class="w"><span class="s" style="--d:${+c + 10};--i:${k++}">${'01234567890123456789'.split('').map((x) => `<i>${x}</i>`).join('')}</span></span>` : `<span class="c">${c}</span>`).join('')}</span>`; };
  const band = (t, rev) => `<div class="wz-mq${rev ? ' rev' : ''}" aria-hidden="true"><span>${(t + ' ✦ ').repeat(8)}</span><span>${(t + ' ✦ ').repeat(8)}</span></div>`;
  const scramble = (el) => { const to = el.dataset.scr, CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*', t0 = performance.now(), dur = 900; (function f(n) { const k = Math.min(1, (n - t0) / dur), m = Math.floor(to.length * k); el.textContent = to.slice(0, m) + [...to.slice(m)].map((c) => (c === ' ' ? ' ' : CH[Math.random() * CH.length | 0])).join(''); if (k < 1 && on) requestAnimationFrame(f); else el.textContent = to; })(t0); };
  const has = (v) => v !== null && v !== undefined && !(Array.isArray(v) && !v.length);
  const LK = CONFIG.looks || [], mon = has(Wd.months) ? Wd.months.indexOf(Math.max(...Wd.months)) : -1;
  const S = [
    () => ({ bg: 'k', html: `${band('PUP WRAPPED ' + Wd.year)}<div class="wz-mid"><img class="wz-pup" src="${POR}" alt=""><h3 class="wz-title">${letters('Pup Wrapped')}</h3><div class="wz-num sm">${odo(Wd.year).replace(/,/g, '')}</div><p class="wz-p">Your year in Pupland. Tap to start.</p></div>${band('A YEAR OF STREAMS', 1)}` }),
    () => ({ bg: 'p', html: `<div class="wz-mid"><p class="wz-k">Pup streamed for</p><div class="wz-num">${odo(Wd.hours)}</div><p class="wz-big">hours</p><p class="wz-p">That is ${days} days straight. Impressive. A little worrying.</p></div>` }),
    () => ({ bg: 't', html: `<div class="wz-mid"><p class="wz-k">across</p><div class="wz-num">${odo(Wd.streams)}</div><p class="wz-big">streams</p><p class="wz-p">and the longest one ran</p><h3 class="wz-h" data-scr="${Wd.longest}">${Wd.longest}</h3></div>` }),
    has(Wd.months) && (() => ({ bg: 'k', html: `<div class="wz-mid"><p class="wz-k">The busiest month</p><h3 class="wz-h" data-scr="${MON[mon]}">${MON[mon]}</h3><div class="wz-bars m">${Wd.months.map((v, i) => `<div><i style="--h:${Math.max(4, v / Wd.months[mon] * 100)}%;--i:${i}" class="${i === mon ? 'hi' : ''}"></i><small>${MON[i][0]}</small></div>`).join('')}</div><p class="wz-p">${Math.round(Wd.months[mon])} hours live that month.</p></div>` })),
    () => ({ bg: 'b', html: `<div class="wz-mid"><p class="wz-k">Pup’s number one game</p><h3 class="wz-title dark">${letters(Wd.top[0][0])}</h3><div class="wz-num sm">${odo(Wd.top[0][1])}</div><p class="wz-p">hours of it</p></div>` }),
    () => ({ bg: 'k', html: `<div class="wz-mid"><p class="wz-k">Top five${has(Wd.games) ? ` out of ${Wd.games} games` : ' games'}</p><ol class="wz-list">${Wd.top.map(([n, h], i) => `<li style="--i:${i};--w:${h / Wd.top[0][1] * 100}%"><em>${i + 1}</em><b>${n}</b><span>${h}h</span></li>`).join('')}</ol></div>` }),
    () => ({ bg: 't', html: `<div class="wz-mid"><p class="wz-k">Pup goes live most on</p><h3 class="wz-title dark">${letters(Wd.day + 's')}</h3><div class="wz-bars">${Wd.week.map((v, i) => { const max = Math.max(...Wd.week); return `<div><i style="--h:${Math.max(4, v / max * 100)}%;--i:${i}" class="${v === max ? 'hi' : ''}"></i><small>${'MTWTFSS'[i]}</small></div>`; }).join('')}</div></div>` }),
    LK.length > 1 && (() => ({ bg: 'k', html: `<div class="wz-mid"><p class="wz-k">Pup wore</p><div class="wz-num sm">${odo(LK.length)}</div><p class="wz-big">different looks</p><div class="wz-fan">${LK.map((l, i) => `<img src="${l.src}" alt="${l.name}" style="--i:${i};--n:${LK.length}">`).join('')}</div></div>` })),
    () => ({ bg: 'p', html: `<div class="wz-mid"><p class="wz-k">Moments you cannot unsee</p><div class="wz-mom">${Wd.moments.map((m, i) => `<div style="--r:${(i - 1) * 4}deg;--i:${i}"><small>0${i + 1}</small><b>${m}</b></div>`).join('')}</div></div>` }),
    () => ({ bg: 'k', html: `${band('PANIC PANIC PANIC')}<div class="wz-mid"><p class="wz-k">The panic counter</p><div class="wz-num">${odo(Wd.panic)}</div><p class="wz-p">One every ${(Wd.hours / Wd.panic).toFixed(1)} hours. Calm, cool, collected.</p></div>${band('STAY CALM', 1)}` }),
    () => ({ ...packSlide(), bg: 't' }),
    () => ({ bg: 'b', hold: 1, html: `<div class="wz-mid"><div class="wz-card"><div class="wz-card-top"><img src="${POR}" alt=""><div><small>Pup Wrapped</small><b>${Wd.year}</b></div></div><div class="wz-card-n"><div><b>${Wd.hours.toLocaleString('en')}</b><small>hours</small></div><div><b>${Wd.streams}</b><small>streams</small></div><div><b>${Wd.panic.toLocaleString('en')}</b><small>panics</small></div></div><p class="wz-card-k">Top games</p><ol>${Wd.top.slice(0, 3).map((t) => `<li>${t[0]}</li>`).join('')}</ol><p class="wz-card-k">Favourite day</p><p class="wz-card-v">${Wd.day}s</p></div><p class="wz-p dark">Screenshot this card to share it</p><div class="w-acts"><button class="btn1" id="rep" type="button">Watch again</button><button class="btn2" id="cl" type="button">Close</button></div></div>`, enter(el) { el.querySelector('#rep').onclick = () => show(0); el.querySelector('#cl').onclick = close; } }),
  ].filter(Boolean);
  const flood = document.createElement('div'); flood.className = 'wz-flood'; wr.appendChild(flood); let pt = null, busy = false;
  wr.addEventListener('pointerdown', (e) => { pt = [e.clientX, e.clientY]; }, true);
  function bars() { $('#wbars').innerHTML = S.map((_, i) => `<i><b style="width:${i < wi ? 100 : 0}%"></b></i>`).join(''); }
  function render(n, s) { wi = n; wt = 0; st.className = 'sl wz wzc-' + s.bg; st.innerHTML = s.html; hold = !!s.hold; bars(); requestAnimationFrame(() => requestAnimationFrame(() => st.classList.add('go'))); st.querySelectorAll('[data-scr]').forEach(scramble); if (s.enter) s.enter(st); }
  function show(i) {
    const n = Math.max(0, Math.min(S.length - 1, i)); if (busy) return; const s = S[n](), first = !st.innerHTML || !on;
    if (first || n === wi || matchMedia('(prefers-reduced-motion: reduce)').matches) { render(n, s); return; }
    SND.play('flip'); busy = true; const [x, y] = pt || [innerWidth / 2, innerHeight / 2]; pt = null; flood.style.background = BG[s.bg]; flood.style.display = 'block';
    flood.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${Math.hypot(innerWidth, innerHeight)}px at ${x}px ${y}px)` }], { duration: 520, easing: 'cubic-bezier(.7,0,.3,1)' }).onfinish = () => { render(n, s); flood.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160 }).onfinish = () => { flood.style.display = 'none'; busy = false; }; };
  }
  const open = () => { on = true; wr.classList.add('on'); SND.play('coin'); show(0); setTimeout(() => $('#wx').focus(), 50); };
  const close = () => { on = false; wr.classList.remove('on'); $('#wopen').focus(); };
  $('#wopen').addEventListener('click', (e) => { const c = at(e.currentTarget); burst(c.x, c.y, { r: 50 }); later(220, open); });
  $('#wx').addEventListener('click', close);
  (function f(n) { const dt = Math.min(0.05, (n - last) / 1e3); last = n; if (on && !paused && !hold) { wt += dt; if (wt >= DUR && wi < S.length - 1) show(wi + 1); } const b = $('#wbars').children[wi]; if (b && on) b.firstChild.style.width = (hold ? 100 : Math.min(100, wt / DUR * 100)) + '%'; requestAnimationFrame(f); })(last);
  const skip = (e) => e.target.closest && e.target.closest('.pack,.cd,button,a');
  wr.addEventListener('pointerdown', (e) => { if (skip(e)) return; sx = e.clientX; sT = performance.now(); paused = true; });
  wr.addEventListener('pointerup', (e) => { paused = false; if (!sT) return; const dx = e.clientX - sx, dt = performance.now() - sT; sT = 0; if (Math.abs(dx) > 50) show(wi + (dx < 0 ? 1 : -1)); else if (dt < 350) show(wi + (e.clientX < innerWidth * 0.3 ? -1 : 1)); });
  wr.addEventListener('pointercancel', () => { paused = false; sT = 0; });
  addEventListener('keydown', (e) => { if (!on) return; if (e.key === 'ArrowRight') show(wi + 1); if (e.key === 'ArrowLeft') show(wi - 1); if (e.key === 'Escape') { e.stopPropagation(); close(); } }, true);
  return { open() {}, step() {}, draw() {}, leave() { if (on) close(); } };
})();

// ── one loop for the canvases, running only for the room that is open ──
const ROOMS = window.PUP_ROOMS = { arcade: Claw, range: Range, quotes: Pond, stats: Board, cinema: Cinema, wrapped: Wrapped };
window.onRoom = (id) => { current = id; ROOMS[id]?.open(); SND.play('pop', 0.8); };
window.onRoomLeave = (id) => { ROOMS[id]?.leave(); PZ.close(); current = null; };
let lastT = performance.now();
(function loop(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  const r = ROOMS[current]; if (r && r.draw !== undefined) { r.step(dt); r.draw(); }
  requestAnimationFrame(loop);
})(lastT);
addEventListener('resize', () => { if (['arcade', 'range', 'quotes'].includes(current)) ROOMS[current].open(); });
window.PUP = { SND, crisp, toLocal, clamp, reduce };
})();
