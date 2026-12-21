// Pupland stands: candy floss and balloons.
// Loaded after rooms.js, which shares its sound kit and canvas helpers through window.PUP.
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), { SND, crisp, toLocal, clamp, reduce } = window.PUP, fx = window.SakugaFX, TAU = Math.PI * 2;
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const heart = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * 0.95); g.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.85, y - s * 1.05, x, y - s * 0.42); g.bezierCurveTo(x + s * 0.85, y - s * 1.05, x + s * 1.5, y - s * 0.1, x, y + s * 0.95); g.closePath(); };
const glints = (el, n = 8) => { if (reduce) return; const c = fx.at(el, 0.5, 0.4); for (let i = 0; i < n; i++) fx.later(i * 60, () => fx.kira(c.x + (Math.random() - 0.5) * c.w * 0.6, c.y + (Math.random() - 0.5) * c.h * 0.6, { r: 10 + Math.random() * 8 })); };
// a row of colour or shape choices that behaves like radio buttons
function choices(box, list, pick) {
  const set = (i, say = true) => { [...box.children].forEach((b, k) => { b.setAttribute('aria-checked', String(k === i)); b.tabIndex = k === i ? 0 : -1; }); pick(list[i], i); if (say) SND.play('tick'); };
  list.forEach((o, i) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.innerHTML = o.icon ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${o.icon}"/></svg>` : `<i style="background:${o.css}"></i>`; b.append(o.t); b.onclick = () => set(i); box.append(b); });
  box.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); const i = ([...box.children].indexOf(document.activeElement) + d + list.length) % list.length; set(i); box.children[i].focus(); }); set(0, false);
}
const shelfAdd = (box, cv, label) => { box.querySelector('.empty')?.remove(); const f = document.createElement('figure'), c = document.createElement('canvas'); c.width = c.height = 144; const k = 144 / Math.max(cv.width, cv.height); c.getContext('2d').drawImage(cv, (144 - cv.width * k) / 2, (144 - cv.height * k) / 2, cv.width * k, cv.height * k); const t = document.createElement('figcaption'); t.textContent = label; f.append(c, t); box.prepend(f); while (box.children.length > 6) box.lastChild.remove(); };

const got = (g) => (g.fresh ? 'New in your collection' : `You have made ${g.n} of these`), small = (cv, w = 180) => { const c = document.createElement('canvas'); c.width = c.height = w; const k = w / Math.max(cv.width, cv.height); c.getContext('2d').drawImage(cv, (w - cv.width * k) / 2, (w - cv.height * k) / 2, cv.width * k, cv.height * k); return c; };
const SUG_ID = ['bubblegum', 'tiffany', 'black', 'split'], CO_ID = ['pink', 'tiffany', 'black', 'bone', 'blood'];

// ════════════════ candy floss ════════════════
// There is no start button to get stuck on: touching the bowl starts the machine. The floss is really drawn
// from thousands of fine strands laid down as you circle, so what you see is how you spun.
const Floss = (() => {
  const W = 800, H = 600, cv = $('#fl'), out = $('#fl-out'), CX = 400, CY = 372, RX = 292, RY = 126, SUGAR = 11;
  const SUG = [{ t: 'Bubblegum', css: '#ff8fbd', c: [[255, 214, 230], [255, 143, 189], [214, 66, 128]] }, { t: 'Tiffany', css: '#81d8d0', c: [[222, 250, 246], [140, 222, 213], [52, 150, 142]] }, { t: 'Black sugar', css: '#4b4157', c: [[158, 144, 174], [88, 76, 102], [34, 27, 42]] }, { t: 'Split dye', css: 'linear-gradient(90deg,#ff8fbd 50%,#81d8d0 50%)', c: [[255, 214, 230], [255, 143, 189], [214, 66, 128]], c2: [[222, 250, 246], [140, 222, 213], [52, 150, 142]] }];
  let g = crisp(cv, W, H), T = 0, sugar = SUG[0], st, keys = 0; const F = document.createElement('canvas'); F.width = F.height = 640; const fg = F.getContext('2d');
  const fresh = () => ({ ph: 'ready', a: 0.9, r: 0.78, ang: 0.9, speed: 0, left: SUGAR, mass: 0, slow: 0, good: 0, fast: 0, turn: 0, flips: 0, dir: 0, held: false, wob: 0 }); st = fresh();
  choices($('#fl-sugar'), SUG, (s) => { sugar = s; if (st.mass > 0 && st.ph === 'ready') reset(); });
  function reset() { st = fresh(); fg.setTransform(1, 0, 0, 1, 0, 0); fg.clearRect(0, 0, 640, 640); out.hidden = true; }
  const zone = (v) => (v < 0.62 ? 'slow' : v > 1.55 ? 'fast' : 'good');
  const col = (lit, side, a) => { const P = sugar.c2 && side > 0 ? sugar.c2 : sugar.c, k = clamp(lit, -1, 1), A = P[1], B = k > 0 ? P[0] : P[2], m = Math.abs(k); return `rgba(${A.map((v, i) => Math.round(v + (B[i] - v) * m)).join(',')},${a})`; };
  // lay strands: a soft body first, then fine curling threads over it, lit from the top left
  function strands(n, z) {
    const R = 26 + 128 * Math.pow(clamp(st.mass), 0.62) * (z === 'slow' ? 0.72 : 1);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, k = Math.sqrt(Math.random()), r = R * k * (z === 'fast' ? 0.92 : 0.94), x = 320 + Math.cos(a) * r, y = 300 + Math.sin(a) * r * 1.08 + (Math.sin(a) > 0 ? r * 0.1 : 0), lit = (-(x - 320) * 0.55 - (y - 300) * 0.85) / (R + 1) + (Math.random() - 0.5) * 0.7, side = (x - 320) + Math.sin(y * 0.05) * 14;
      if (i % 3 === 0) { const s = (z === 'slow' ? 9 : 17) * (0.6 + Math.random() * 0.7); const q = fg.createRadialGradient(x, y, 0, x, y, s); q.addColorStop(0, col(lit * 0.8, side, z === 'slow' ? 0.34 : 0.17)); q.addColorStop(1, col(lit * 0.8, side, 0)); fg.fillStyle = q; fg.fillRect(x - s, y - s, s * 2, s * 2); }
      const len = z === 'slow' ? 9 + Math.random() * 10 : z === 'fast' ? 34 + Math.random() * 74 : 20 + Math.random() * 34, t = a + Math.PI / 2 + (Math.random() - 0.5) * 1.3, bend = (Math.random() - 0.5) * (z === 'fast' ? 40 : 22);
      const lift = z === 'fast' && k > 0.6 ? 1.35 : 1, x0 = 320 + (x - 320) * lift, y0 = 300 + (y - 300) * lift; fg.strokeStyle = col(lit, side, z === 'slow' ? 0.5 : 0.36); fg.lineWidth = z === 'slow' ? 1.8 : 0.6 + Math.random() * 0.8; fg.lineCap = 'round'; fg.beginPath(); fg.moveTo(x0 - Math.cos(t) * len / 2, y0 - Math.sin(t) * len / 2); fg.quadraticCurveTo(x0 + Math.cos(a) * bend, y0 + Math.sin(a) * bend, x0 + Math.cos(t) * len / 2, y0 + Math.sin(t) * len / 2); fg.stroke();
    }
  }
  function finish() {
    st.ph = 'done'; st.held = false; const tot = st.slow + st.good + st.fast || 1, q = st.good / tot; let t, p, n;
    if (st.flips > 7) [t, n, p] = ['The tangle', 'Tangle', 'You kept changing direction. It is mostly knots, and it is yours.'];
    else if (q > 0.72) [t, n, p] = ['Perfect cloud', 'Perfect', 'Even, tall and soft. That is stall-worthy.'];
    else if (st.slow > st.fast && st.slow > st.good * 0.8) [t, n, p] = ['Sugar brick', 'Brick', 'Too slow, so it set into a dense little lump. Good for throwing.'];
    else if (st.fast > st.good * 0.8) [t, n, p] = ['Scene hair', 'Scene hair', 'Way too fast. Strands everywhere, zero regrets.'];
    else [t, n, p] = ['Lopsided fluff', 'Fluff', 'Nearly there. Hold the needle in the pink a bit longer.'];
    $('h3', out).textContent = t; $('p', out).textContent = p; shelfAdd($('#fl-made'), F, n); $('.o-got', out).textContent = got(window.PupMe.add('floss', SUG_ID[SUG.indexOf(sugar)] + '.' + { Tangle: 'tangle', Perfect: 'perfect', Brick: 'brick', 'Scene hair': 'scene', Fluff: 'fluff' }[n])); SND.play('win', q > 0.72 ? 'SSR' : 'R'); setTimeout(() => { if (st.ph === 'done') { out.hidden = false; glints(cv, q > 0.72 ? 12 : 5); } }, reduce ? 0 : 750);
  }
  $('button', out).addEventListener('click', () => { reset(); SND.play('press'); cv.focus({ preventScroll: true }); });
  // the pointer is the stick: only its angle round the bowl and its distance from the middle matter
  const aim = (e) => { const [x, y] = toLocal(cv, e, W), dx = (x - CX) / RX, dy = (y - CY) / RY, r = Math.hypot(dx, dy); if (r > 0.12) { st.a = Math.atan2(dy, dx); st.r = clamp(r, 0.5, 0.92); } };
  cv.addEventListener('pointerdown', (e) => { if (st.ph === 'done') return; e.preventDefault(); cv.focus({ preventScroll: true }); aim(e); st.ang = st.a; st.held = true; cv.setPointerCapture(e.pointerId); if (st.ph === 'ready') { st.ph = 'spin'; SND.play('whir'); } });
  cv.addEventListener('pointermove', (e) => { if (st.ph !== 'done' && (st.held || (e.pointerType === 'mouse' && st.ph === 'ready'))) aim(e); });
  ['pointerup', 'pointercancel'].forEach((n) => cv.addEventListener(n, () => { st.held = false; }));
  cv.addEventListener('keydown', (e) => { if (st.ph === 'done') return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); keys = d; if (st.ph === 'ready') st.ph = 'spin'; st.held = true; }); cv.addEventListener('keyup', (e) => { if (/Arrow(Left|Right)/.test(e.key)) { keys = 0; st.held = false; } });
  let hum = 0, ks = 0;
  function step(dt) {
    T += dt; if (st.ph === 'done') { st.speed *= 0.94; return; } ks += ((keys ? 1.05 * keys : 0) - ks) * Math.min(1, dt * 3); if (keys) st.a += ks * TAU * dt;
    let da = ((st.a - st.ang + Math.PI * 3) % TAU) - Math.PI; if (da < -Math.PI) da += TAU; st.ang += da; const v = da / TAU / Math.max(dt, 0.008); st.speed += (v - st.speed) * Math.min(1, dt * 4.5);
    if (st.ph !== 'spin') return; const s = Math.abs(st.speed), d = Math.sign(st.speed); if (s > 0.3) { if (st.dir && d !== st.dir) st.flips++; st.dir = d; }
    if (st.held && s > 0.12) { const z = zone(s); st.left -= dt; st[z] += dt; st.mass = clamp(st.mass + dt / SUGAR * (z === 'good' ? 1.08 : z === 'slow' ? 0.72 : 0.95)); strands(Math.round(dt * (z === 'slow' ? 380 : 620)), z); hum -= dt; if (hum <= 0) { hum = 0.42; SND.play('whir'); } if (st.left <= 0) finish(); }
  }
  function draw() {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#170f1d'); bg.addColorStop(0.62, '#3b1a35'); bg.addColorStop(1, '#170f1d'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#f3edef' : '#ff5c9f'; g.fillRect(i * 50, 0, 50, 34); g.beginPath(); g.arc(i * 50 + 25, 34, 25, 0, Math.PI); g.fill(); }
    for (let i = 0; i < 9; i++) { const x = 40 + i * 90, y = 92 + Math.sin(i / 8 * Math.PI) * 22, on = 0.65 + 0.35 * Math.sin(T * 2.2 + i); const q = g.createRadialGradient(x, y, 0, x, y, 34); q.addColorStop(0, `rgba(255,208,138,${0.5 * on})`); q.addColorStop(1, 'rgba(255,208,138,0)'); g.fillStyle = q; g.fillRect(x - 34, y - 34, 68, 68); g.fillStyle = '#ffe9c7'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
    // cabinet with the speed dial
    g.fillStyle = '#0d0a11'; g.beginPath(); g.moveTo(96, CY + 20); g.lineTo(150, H + 10); g.lineTo(650, H + 10); g.lineTo(704, CY + 20); g.fill(); g.save(); g.clip(); for (let i = 0; i < 24; i++) { g.fillStyle = i % 2 ? '#c9206b' : '#241c2c'; g.fillRect(92 + i * 26, CY, 26, 300); } g.fillStyle = 'rgba(13,10,17,.28)'; g.fillRect(0, CY + 60, W, 60); g.restore();
    // bowl: outer lip, inner steel, heat glow
    const E = (rx, ry, y, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(CX, y, rx, ry, 0, 0, 7); g.fill(); }; E(RX + 34, RY + 26, CY + 12, '#0d0a11'); const lip = g.createLinearGradient(CX - RX, 0, CX + RX, 0); [['0', '#6f647d'], ['.22', '#f3edef'], ['.5', '#9b92a6'], ['.8', '#e8dfe6'], ['1', '#5c5268']].forEach(([o, c]) => lip.addColorStop(+o, c)); E(RX + 30, RY + 22, CY, lip);
    const inn = g.createRadialGradient(CX, CY + 24, 20, CX, CY, RX); inn.addColorStop(0, '#8a4a54'); inn.addColorStop(0.35, '#4a3444'); inn.addColorStop(1, '#241c2c'); E(RX + 12, RY + 9, CY + 5, inn); g.save(); g.beginPath(); g.ellipse(CX, CY + 5, RX + 12, RY + 9, 0, 0, 7); g.clip(); g.strokeStyle = 'rgba(243,237,239,.07)'; g.lineWidth = 2; for (let i = 1; i < 6; i++) { g.beginPath(); g.ellipse(CX, CY + 14, RX * i / 6 + 20, RY * i / 6 + 10, 0, 0, 7); g.stroke(); } g.restore();
    const back = Math.sin(st.a) < 0; if (back) stick(); head(); if (!back) stick(); dial();
    if (st.ph === 'ready') { const k = T * 2.2 % TAU; g.strokeStyle = 'rgba(243,237,239,.75)'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.ellipse(CX, CY, RX * 0.72, RY * 0.72, 0, k, k + 1.7); g.stroke(); const x = CX + Math.cos(k + 1.7) * RX * 0.72, y = CY + Math.sin(k + 1.7) * RY * 0.72; g.fillStyle = '#f3edef'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.font = '700 25px Barlow, sans-serif'; g.textAlign = 'center'; g.fillText('Press and drag in circles', CX, 176); }
  }
  function head() { // the spinner: a hot can throwing threads
    const live = st.ph === 'spin', n = live ? 46 : 14; const P = sugar.c[0]; g.lineWidth = 1; for (let i = 0; i < n; i++) { const a = i * 2.399 + T * 7, r0 = 34, r1 = 60 + (i * 53 % 190), da = 0.9 + (i % 5) * 0.16; g.strokeStyle = `rgba(${P},${(live ? 0.5 : 0.16) * (1 - r1 / 300)})`; g.beginPath(); for (let k = 0; k <= 8; k++) { const t = k / 8, r = r0 + (r1 - r0) * t, q = a - da * t; const x = CX + Math.cos(q) * r, y = CY - 6 + Math.sin(q) * r * 0.43; k ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    const q = g.createRadialGradient(CX, CY - 6, 4, CX, CY - 6, 90); q.addColorStop(0, 'rgba(255,170,110,.55)'); q.addColorStop(1, 'rgba(255,170,110,0)'); g.fillStyle = q; g.fillRect(CX - 90, CY - 70, 180, 130); g.fillStyle = '#17121c'; g.beginPath(); g.ellipse(CX, CY + 8, 40, 17, 0, 0, 7); g.fill(); g.fillRect(CX - 40, CY - 20, 80, 28); for (let i = 0; i < 9; i++) { const a = (T * 9 + i * 0.7) % Math.PI, x = CX - Math.cos(a) * 38; g.fillStyle = `rgba(255,150,90,${Math.sin(a)})`; g.fillRect(x - 2, CY - 13, 4, 22); } g.fillStyle = '#cfc6d4'; g.beginPath(); g.ellipse(CX, CY - 20, 40, 17, 0, 0, 7); g.fill(); g.fillStyle = '#6f647d'; g.beginPath(); g.ellipse(CX, CY - 20, 27, 11, 0, 0, 7); g.fill(); g.fillStyle = `rgb(${sugar.c[1]})`; g.beginPath(); g.ellipse(CX, CY - 19, 21, 8, 0, 0, 7); g.fill();
  }
  function stick() {
    const done = st.ph === 'done', x = done ? 232 : CX + Math.cos(st.a) * RX * st.r, y = done ? 316 : CY + Math.sin(st.a) * RY * st.r - 26, lean = done ? Math.sin(T * 1.6) * 0.04 : clamp(-st.speed * 0.13, -0.3, 0.3) + Math.cos(st.a) * 0.1, s = done ? 1.06 : 0.8 + Math.sin(st.a) * 0.06;
    if (!done) { g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.ellipse(x, y + 62, 46 + st.mass * 50, 13 + st.mass * 8, 0, 0, 7); g.fill(); }
    g.save(); g.translate(x, y); g.rotate(lean); g.scale(s, s); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#0d0a11' : '#f3edef'; g.beginPath(); const w0 = 6 - i * 0.12, w1 = 6 - (i + 1) * 0.12; g.moveTo(-w0, -14 + i * 15); g.lineTo(w0, -14 + i * 15); g.lineTo(w1, 1 + i * 15); g.lineTo(-w1, 1 + i * 15); g.fill(); } g.drawImage(F, -320, -340); g.restore();
  }
  function dial() {
    const x = CX, y = 566, R = 66, A = (v) => Math.PI + clamp(v / 2.4) * Math.PI; g.fillStyle = '#0d0a11'; g.beginPath(); g.arc(x, y, R + 15, Math.PI, 0); g.lineTo(x + R + 15, y + 40); g.lineTo(x - R - 15, y + 40); g.fill(); g.lineWidth = 15; g.lineCap = 'butt'; [[0, 0.62, '#6f647d'], [0.62, 1.55, '#ff5c9f'], [1.55, 2.4, '#81d8d0']].forEach(([a, b, c]) => { g.strokeStyle = c; g.beginPath(); g.arc(x, y, R - 6, A(a) + 0.02, A(b) - 0.02); g.stroke(); });
    const s = Math.abs(st.speed), a = A(s); g.strokeStyle = '#f3edef'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (R - 10), y + Math.sin(a) * (R - 10)); g.stroke(); g.fillStyle = '#f3edef'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.font = '700 17px Barlow, sans-serif'; g.fillStyle = '#f3edef'; g.textAlign = 'right'; g.fillText('Slow', x - R - 24, y + 6); g.textAlign = 'left'; g.fillText('Fast', x + R + 24, y + 6);
    if (st.ph !== 'done') { g.fillStyle = '#0d0a11'; g.beginPath(); g.roundRect(30, 548, 180, 30, 5); g.fill(); g.fillStyle = `rgb(${sugar.c[1]})`; g.fillRect(36, 554, 168 * clamp(st.left / SUGAR), 18); g.fillStyle = '#f3edef'; g.textAlign = 'left'; g.fillText('Sugar left', 32, 540); }
  }
  // a picture for the collection: spin a small one off screen in the same way, then put everything back
  const KINDS = { perfect: ['good', 'Perfect cloud'], brick: ['slow', 'Sugar brick'], scene: ['fast', 'Scene hair'], fluff: ['good', 'Lopsided fluff'], tangle: ['fast', 'The tangle'] };
  function thumb(id) {
    const [a, b] = id.split('.'), i = SUG_ID.indexOf(a), k = KINDS[b]; if (i < 0 || !k) return null; const keepS = sugar, keepT = st, held = document.createElement('canvas'); held.width = held.height = 640; held.getContext('2d').drawImage(F, 0, 0);
    sugar = SUG[i]; st = fresh(); fg.clearRect(0, 0, 640, 640); for (let n = 1; n <= 12; n++) { st.mass = n / 12 * (b === 'fluff' ? 0.62 : b === 'brick' ? 0.6 : 0.95); strands(k[0] === 'slow' ? 110 : 150, b === 'tangle' && n % 3 === 0 ? 'slow' : k[0]); }
    const c = document.createElement('canvas'); c.width = c.height = 400; const q = c.getContext('2d'); q.translate(-120, -80); if (b === 'fluff') { q.translate(320, 300); q.rotate(0.3); q.scale(1.1, 0.86); q.translate(-320, -300); } q.fillStyle = '#f3edef'; q.beginPath(); q.moveTo(314, 320); q.lineTo(326, 320); q.lineTo(322, 480); q.lineTo(318, 480); q.fill(); q.drawImage(F, 0, 0);
    fg.clearRect(0, 0, 640, 640); fg.drawImage(held, 0, 0); sugar = keepS; st = keepT; return { canvas: small(c), name: `${k[1]}, ${SUG[i].t.toLowerCase()}` };
  }
  return { thumb, step, draw, open() { g = crisp(cv, W, H); if (st.ph === 'done') reset(); out.hidden = true; }, leave() { st.held = false; keys = 0; if (st.ph === 'spin') reset(); }, get state() { return st; } };
})();

// ════════════════ balloons ════════════════
const Balloon = (() => {
  const W = 800, H = 600, cv = $('#bal'), out = $('#bl-out'), [goB, againB] = out.querySelectorAll('button'), BX = 330, NY = 470, NEED = 11;
  const SH = [{ t: 'Heart', id: 'heart', icon: 'M12 21C1 13 2.500 4 8 4c2.600 0 4 2.400 4 2.400S13.400 4 16 4c5.500 0 7 9-4 17z'.replace(/00/g, '') }, { t: 'Round', id: 'round', icon: 'M12 2a8 9 0 018 9c0 5-4 9-8 9s-8-4-8-9a8 9 0 018-9zM10 22l2-3 2 3z' }, { t: 'Skull', id: 'skull', icon: 'M12 2c6 0 9 4 9 9 0 3-1 5-4 6v4H7v-4c-3-1-4-3-4-6 0-5 3-9 9-9z' }, { t: 'Bat', id: 'bat', icon: 'M12 8l1.500-3 1 3C18 8 20 6 22 5c0 5-1 8-4 10-2-1-3 0-6 4-3-4-4-5-6-4C3 13 2 10 2 5c2 1 4 3 7.500 3l1-3z'.replace(/00/g, '') }];
  const CO = [['Hot pink', '#ff5c9f'], ['Tiffany', '#81d8d0'], ['Black', '#2a2331'], ['Bone', '#f3edef'], ['Blood', '#c4163f']].map(([t, css]) => ({ t, css }));
  let g = crisp(cv, W, H), T = 0, shape = SH[0], colr = CO[0], b, arm = 0, armV = 0; const fresh = () => ({ ph: 'ready', air: 0, show: 0, n: 0, last: 0, slow: 0, good: 0, fast: 0, strain: 0, wob: 0, fly: 0, bits: [], side: 0, long: 0, sag: 0, verdict: '', p: 0, needle: 0, nv: 0, glow: 0, blobs: [], puffs: [] }); b = fresh();
  choices($('#bl-shape'), SH, (s) => { shape = s; }); choices($('#bl-col'), CO, (c) => { colr = c; });
  function reset() { b = fresh(); out.hidden = true; }
  function path(q, s) { // unit shapes about 1 tall, neck at the bottom
    q.beginPath(); if (s === 'heart') { q.moveTo(0, 1); q.bezierCurveTo(-1.5, 0.05, -1.05, -1.05, -0.45, -0.95); q.bezierCurveTo(-0.15, -0.92, 0, -0.65, 0, -0.52); q.bezierCurveTo(0, -0.65, 0.15, -0.92, 0.45, -0.95); q.bezierCurveTo(1.05, -1.05, 1.5, 0.05, 0, 1); }
    else if (s === 'round') { q.moveTo(0, 1); q.bezierCurveTo(-0.5, 0.75, -0.86, 0.3, -0.86, -0.18); q.bezierCurveTo(-0.86, -0.7, -0.45, -1, 0, -1); q.bezierCurveTo(0.45, -1, 0.86, -0.7, 0.86, -0.18); q.bezierCurveTo(0.86, 0.3, 0.5, 0.75, 0, 1); }
    else if (s === 'skull') { q.moveTo(-0.42, 0.95); q.quadraticCurveTo(-0.52, 0.8, -0.5, 0.52); q.bezierCurveTo(-1.02, 0.4, -1, -0.1, -0.96, -0.3); q.bezierCurveTo(-0.86, -0.85, -0.4, -1, 0, -1); q.bezierCurveTo(0.4, -1, 0.86, -0.85, 0.96, -0.3); q.bezierCurveTo(1, -0.1, 1.02, 0.4, 0.5, 0.52); q.quadraticCurveTo(0.52, 0.8, 0.42, 0.95); q.quadraticCurveTo(0, 1.06, -0.42, 0.95); }
    else { q.moveTo(0, 1); q.bezierCurveTo(-0.25, 0.6, -0.5, 0.42, -0.72, 0.5); q.bezierCurveTo(-0.95, 0.3, -1.15, 0.34, -1.3, 0.45); q.bezierCurveTo(-1.42, -0.1, -1.3, -0.6, -1.05, -0.78); q.bezierCurveTo(-0.85, -0.45, -0.6, -0.38, -0.36, -0.42); q.quadraticCurveTo(-0.38, -0.8, -0.3, -0.95); q.quadraticCurveTo(-0.16, -0.72, 0, -0.7); q.quadraticCurveTo(0.16, -0.72, 0.3, -0.95); q.quadraticCurveTo(0.38, -0.8, 0.36, -0.42); q.bezierCurveTo(0.6, -0.38, 0.85, -0.45, 1.05, -0.78); q.bezierCurveTo(1.3, -0.6, 1.42, -0.1, 1.3, 0.45); q.bezierCurveTo(1.15, 0.34, 0.95, 0.3, 0.72, 0.5); q.bezierCurveTo(0.5, 0.42, 0.25, 0.6, 0, 1); }
    q.closePath();
  }
  const dark = () => ['#2a2331', '#c4163f'].includes(colr.css), shade = (h, k) => { const n = parseInt(h.slice(1), 16), f = (v) => Math.round(clamp(k > 0 ? v + (255 - v) * k : v * (1 + k), 0, 255)); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; };
  function body(q, R, lng, sag) { // R = size, lng stretches it tall, sag lets it droop
    const sx = R * (1 - lng * 0.42 + sag * 0.06), sy = R * (1 + lng * 0.62 - sag * 0.14); q.save(); q.scale(sx, sy); path(q, shape.id); q.restore();
    const gr = q.createRadialGradient(-sx * 0.35, -sy * 0.45, R * 0.08, 0, 0, R * 1.35); gr.addColorStop(0, shade(colr.css, 0.55)); gr.addColorStop(0.28, shade(colr.css, 0.12)); gr.addColorStop(0.7, colr.css); gr.addColorStop(1, shade(colr.css, -0.38)); q.fillStyle = gr; q.fill(); q.lineWidth = 3.5; q.strokeStyle = colr.css === '#2a2331' ? '#8b8195' : '#0d0a11'; q.stroke(); const ink = dark() ? '#f3edef' : '#0d0a11';
    if (shape.id === 'skull') { q.fillStyle = ink; [-1, 1].forEach((s) => { q.beginPath(); q.ellipse(s * sx * 0.38, -sy * 0.1, sx * 0.21, sy * 0.24, s * 0.2, 0, 7); q.fill(); }); q.beginPath(); q.moveTo(0, sy * 0.16); q.lineTo(-sx * 0.09, sy * 0.34); q.lineTo(sx * 0.09, sy * 0.34); q.fill(); }
    q.fillStyle = ink; q.globalAlpha = clamp((R - 50) / 60); q.textAlign = 'center'; q.textBaseline = 'middle'; const fs = R * (shape.id === 'skull' ? 0.24 : shape.id === 'bat' ? 0.38 : 0.42); q.font = `800 ${fs}px "Grenze Gotisch", serif`; q.fillText('Pupland', 0, shape.id === 'skull' ? sy * 0.68 : shape.id === 'heart' ? -sy * 0.18 : 0); q.globalAlpha = 1; q.textBaseline = 'alphabetic';
    q.fillStyle = 'rgba(255,255,255,.5)'; q.beginPath(); q.ellipse(-sx * (shape.id === 'bat' ? 0.12 : 0.5), -sy * 0.5, R * 0.07, R * 0.17, 0.5, 0, 7); q.fill(); if (sag > 0.2) { q.strokeStyle = 'rgba(13,10,17,.35)'; q.lineWidth = 2; for (let i = 0; i < 4; i++) { q.beginPath(); q.moveTo((i - 1.5) * sx * 0.22, sy * 0.72); q.quadraticCurveTo((i - 1.5) * sx * 0.3, sy * 0.5, (i - 1.5) * sx * 0.26, sy * 0.36); q.stroke(); } } return sy;
  }
  const KICK = 0.34, LEAK = 1.3, LOW = 0.44, HIGH = 0.95, zone = (p) => (p > HIGH ? 'fast' : p < LOW ? 'slow' : 'good');
  function pump() {
    if (b.ph !== 'ready' && b.ph !== 'pump') return; const now = performance.now(), gap = (now - b.last) / 1000; if (b.last && gap < 0.09) return; b.ph = 'pump'; arm = 1; armV = 0; SND.play('squeak', 0.8 + b.air * 0.7);
    // each push adds pressure and the pressure keeps leaking away, so the needle itself is the rhythm: what you see is what is judged
    b.p = Math.min(1.35, b.p + KICK); b.nv += 5.5; b.blobs.push({ u: 0 }); const z = zone(b.p); b.said = z; b.sayT = 1;
    if (b.last) { b[z]++; b.strain = clamp(b.strain + (z === 'fast' ? 0.2 : -0.12), 0, 1.2); if (z === 'fast') b.long = clamp(b.long + 0.14); else if (z === 'slow') b.sag = clamp(b.sag + 0.17); else { b.long *= 0.86; b.sag *= 0.8; } }
    b.last = now; b.n++; b.air = clamp(b.n / NEED); if (b.strain >= 1) return pop(); if (b.n >= NEED) finish();
  }
  function pop() { b.ph = 'popped'; SND.play('shot'); for (let i = 0; i < 26; i++) { const a = Math.random() * TAU, v = 160 + Math.random() * 420; b.bits.push({ x: BX, y: NY - 170, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, r: Math.random() * 6, w: (Math.random() - 0.5) * 16, s: 6 + Math.random() * 16 }); } show('It popped', 'Too much, too fast. Same.', false); if (!reduce) { const c = fx.at(cv, BX / W, 0.5); fx.burst(c.x, c.y, { r: 80 }); } }
  function finish() { b.ph = 'tied'; const c = document.createElement('canvas'); c.width = c.height = 300; const q = c.getContext('2d'); q.translate(150, 145); const L = b.long, S = b.sag; body(q, 92, L, S);
    const [t, p, n] = L > 0.45 ? ['Long boi', 'You rushed it, so it stretched. Everyone will ask about it.', 'Long boi'] : S > 0.45 ? ['Sad balloon', 'Too slow, so it never quite filled out. It is doing its best.', 'Sad'] : b.good >= 7 ? ['Perfect float', 'Steady hands. Tied, printed and ready to go.', 'Perfect'] : ['Decent balloon', 'A bit uneven, but it floats.', 'Decent']; b.verdict = t; shelfAdd($('#bl-made'), c, n); $('.o-got', out).textContent = got(window.PupMe.add('balloon', shape.id + '.' + CO_ID[CO.indexOf(colr)] + '.' + { 'Long boi': 'long', Sad: 'sad', Perfect: 'perfect', Decent: 'decent' }[n])); SND.play('win', t === 'Perfect float' ? 'SSR' : 'R'); show(t, p, true); }
  function show(t, p, can) { $('h3', out).textContent = t; $('p', out).textContent = p; goB.hidden = !can; if (!can) $('.o-got', out).textContent = ''; setTimeout(() => { if (b.ph === 'tied' || b.ph === 'popped') { out.hidden = false; if (can) glints(cv, 7); } }, reduce ? 0 : 700); }
  goB.addEventListener('click', () => { if (b.ph !== 'tied') return; b.ph = 'gone'; out.hidden = true; SND.play('lift'); window.fairBalloon?.(colr.css, shape.id === 'heart' ? 'heart' : 'round'); setTimeout(() => { if (b.ph === 'gone') reset(); }, 2600); }); againB.addEventListener('click', () => { reset(); SND.play('press'); });
  cv.addEventListener('pointerdown', (e) => { e.preventDefault(); cv.focus({ preventScroll: true }); pump(); }); cv.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) pump(); } });
  function step(dt) { T += dt; armV += (-arm * 130 - armV * 15) * dt; arm = clamp(arm + armV * dt, -0.05, 1); b.show += (b.air - b.show) * Math.min(1, dt * 7); b.wob = Math.max(0, b.wob - dt * 2.2); b.p *= Math.exp(-LEAK * dt); if (b.ph === 'pump') b.strain = Math.max(0, b.strain - dt * 0.12);
    b.nv += ((b.p - b.needle) * 190 - b.nv * 15) * dt; b.needle += b.nv * dt; b.glow += ((b.ph === 'pump' && zone(b.p) === 'good' ? 1 : 0) - b.glow) * Math.min(1, dt * 9); b.sayT = Math.max(0, (b.sayT || 0) - dt * 0.8);
    b.blobs.forEach((q) => { q.u += dt * 3.4; if (q.u >= 1 && !q.hit) { q.hit = true; b.wob = 1; for (let i = 0; i < 5; i++) b.puffs.push({ x: BX + (Math.random() - 0.5) * 16, y: 474, vx: (Math.random() - 0.5) * 120, vy: -20 - Math.random() * 40, l: 1 }); } }); b.blobs = b.blobs.filter((q) => q.u < 1); b.puffs.forEach((q) => { q.x += q.vx * dt; q.y += q.vy * dt; q.l -= dt * 2.2; }); b.puffs = b.puffs.filter((q) => q.l > 0); if (b.ph === 'tied') b.side += (1 - b.side) * Math.min(1, dt * 5); if (b.ph === 'gone') b.fly += dt; b.bits.forEach((q) => { q.vy += 700 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.w * dt; }); }
  function draw() {
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0f1a1d'); bg.addColorStop(0.7, '#21484a'); bg.addColorStop(1, '#0f1a1d'); g.fillStyle = bg; g.fillRect(0, 0, W, H); gauge(); airTube(); for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#0d0a11' : '#81d8d0'; g.fillRect(i * 50, 0, 50, 34); g.beginPath(); g.arc(i * 50 + 25, 34, 25, 0, Math.PI); g.fill(); }
    // counter
    g.fillStyle = '#f3edef'; g.fillRect(0, 512, W, 9); g.fillStyle = '#0d0a11'; g.fillRect(0, 521, W, 90); for (let j = 0; j < 2; j++) for (let i = 0; i < 40; i++) { g.fillStyle = (i + j) % 2 ? '#81d8d0' : '#0d0a11'; g.fillRect(i * 20, 538 + j * 20, 20, 20); }
    // hose, nozzle, pump
    const px = 640, k = arm; g.lineCap = 'round'; g.strokeStyle = '#0d0a11'; g.lineWidth = 17; const hose = () => { g.beginPath(); g.moveTo(px - 30, 492); g.bezierCurveTo(px - 130, 528, BX + 130, 440 + b.wob * 14, BX + 26, 498); g.stroke(); }; hose(); g.strokeStyle = '#c9206b'; g.lineWidth = 10; hose(); b.blobs.forEach((q) => { const u = clamp(q.u), v = 1 - u, P = [[px - 30, 492], [px - 130, 528], [BX + 130, 440 + b.wob * 14], [BX + 26, 498]], w = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u], x = P.reduce((s, p, i) => s + p[0] * w[i], 0), y = P.reduce((s, p, i) => s + p[1] * w[i], 0); g.fillStyle = '#0d0a11'; g.beginPath(); g.arc(x, y, 17, 0, 7); g.fill(); g.fillStyle = '#ff7fb2'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x - 4, y - 5, 3.5, 0, 7); g.fill(); }); g.fillStyle = '#f3edef'; g.beginPath(); g.roundRect(BX - 28, 488, 56, 24, 5); g.fill(); g.fillStyle = '#9b92a6'; g.fillRect(BX - 9, 470, 18, 20);
    g.fillStyle = '#cfc6d4'; g.fillRect(px - 6, 296 + k * 66, 12, 110); g.fillStyle = '#0d0a11'; g.beginPath(); g.roundRect(px - 74, 274 + k * 66, 148, 30, 8); g.fill(); g.fillStyle = '#81d8d0'; g.beginPath(); g.roundRect(px - 70, 277 + k * 66, 44, 24, 6); g.roundRect(px + 26, 277 + k * 66, 44, 24, 6); g.fill();
    g.fillStyle = '#0d0a11'; g.beginPath(); g.roundRect(px - 42, 380, 84, 134, 8); g.fill(); const pg = g.createLinearGradient(px - 38, 0, px + 38, 0); pg.addColorStop(0, '#8e1549'); pg.addColorStop(0.3, '#ff7fb2'); pg.addColorStop(0.55, '#ff5c9f'); pg.addColorStop(1, '#8e1549'); g.fillStyle = pg; g.fillRect(px - 38, 384, 76, 126); g.fillStyle = '#0d0a11'; heart(g, px, 446, 20); g.fill(); g.fillStyle = '#0d0a11'; g.beginPath(); g.roundRect(px - 58, 500, 116, 14, 4); g.fill();
    // the balloon grows from its neck
    if (b.ph !== 'popped') { const R = 26 + 138 * Math.pow(b.show, 0.7), w = Math.sin(b.wob * 9) * b.wob * 0.05, up = b.fly * b.fly * 420 + b.fly * 60, sg = b.sag, shake = b.strain > 0.6 ? Math.sin(T * 70) * 2.5 : 0; g.save(); g.translate(BX + shake + Math.sin(b.fly * 3) * 26 - b.side * 118, NY - up); g.rotate(sg * (0.5 - b.side * 0.75) + Math.sin(T * 1.3) * 0.025); if (b.ph === 'tied' || b.ph === 'gone') { g.strokeStyle = '#f3edef'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(14, 26, -14, 50, 4, 84); g.stroke(); } g.fillStyle = shade(colr.css, -0.25); g.beginPath(); g.moveTo(-9, 6); g.lineTo(0, -12); g.lineTo(9, 6); g.fill(); const sy = R * (1 + b.long * 0.62 - sg * 0.14); g.translate(0, -sy - 2); g.scale(1 + w, 1 - w); body(g, R, b.long, sg); g.restore(); }
    b.bits.forEach((q) => { g.save(); g.translate(q.x, q.y); g.rotate(q.r); g.fillStyle = colr.css; g.beginPath(); g.moveTo(-q.s, 0); g.quadraticCurveTo(0, -q.s, q.s, q.s * 0.3); g.quadraticCurveTo(0, q.s * 0.6, -q.s, 0); g.fill(); g.restore(); });
    b.puffs.forEach((q) => { g.globalAlpha = q.l * 0.7; g.fillStyle = '#f3edef'; g.beginPath(); g.arc(q.x, q.y, 4 + (1 - q.l) * 9, 0, 7); g.fill(); }); g.globalAlpha = 1;
    if (b.ph === 'ready') { g.fillStyle = '#f3edef'; g.textAlign = 'center'; g.font = '700 25px Barlow, sans-serif'; const p = Math.sin(T * 4) * 5; g.fillText('Click or tap to pump', 420, 300); g.lineWidth = 4; g.strokeStyle = '#f3edef'; g.lineCap = 'round'; g.beginPath(); g.moveTo(540 + p, 292); g.lineTo(560 + p, 292); g.moveTo(552 + p, 284); g.lineTo(560 + p, 292); g.lineTo(552 + p, 300); g.stroke(); }
  }
  // the pressure gauge: a brass-rimmed clock face over the pump. The needle jumps with every push, swings past, and sinks as the air leaks
  function gauge() {
    const x = 640, y = 168, R = 92, A = (p) => Math.PI * (0.8 + clamp(p / 1.35, -0.03, 1.03) * 1.4), hot = b.p > HIGH, jit = hot ? Math.sin(T * 90) * 0.02 : 0;
    g.fillStyle = '#6f647d'; g.fillRect(x - 5, y + R - 6, 10, 40);
    if (b.glow > 0.02 || hot) { const q = g.createRadialGradient(x, y, R * 0.7, x, y, R * 1.6); q.addColorStop(0, hot ? 'rgba(129,216,208,.55)' : `rgba(255,92,159,${0.6 * b.glow})`); q.addColorStop(1, 'rgba(255,92,159,0)'); g.fillStyle = q; g.fillRect(x - R * 1.6, y - R * 1.6, R * 3.2, R * 3.2); }
    const rim = g.createLinearGradient(x - R, y - R, x + R, y + R); rim.addColorStop(0, '#f3edef'); rim.addColorStop(0.5, '#8b8195'); rim.addColorStop(1, '#4a4055'); g.fillStyle = '#0d0a11'; g.beginPath(); g.arc(x, y, R + 10, 0, 7); g.fill(); g.fillStyle = rim; g.beginPath(); g.arc(x, y, R + 7, 0, 7); g.fill(); g.fillStyle = '#17121c'; g.beginPath(); g.arc(x, y, R - 1, 0, 7); g.fill();
    g.lineCap = 'butt'; g.lineWidth = 17; [[0, LOW, '#6f647d'], [LOW, HIGH, '#ff5c9f'], [HIGH, 1.35, '#81d8d0']].forEach(([a, c, f]) => { const on = b.needle >= a && b.needle < c && b.ph === 'pump'; g.globalAlpha = on ? 1 : 0.55; g.strokeStyle = f; g.beginPath(); g.arc(x, y, R - 15, A(a) + 0.02, A(c) - 0.02); g.stroke(); }); g.globalAlpha = 1;
    g.strokeStyle = '#f3edef'; g.lineWidth = 2.5; for (let i = 0; i <= 18; i++) { const a = A(i / 18 * 1.35), r0 = R - 28, r1 = R - (i % 3 ? 34 : 40); g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); }
    const a = A(b.needle) + jit; g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.moveTo(-18, 3); g.lineTo(R - 20, 5); g.lineTo(-18, 9); g.fill(); g.fillStyle = '#f3edef'; g.beginPath(); g.moveTo(-20, -6); g.lineTo(R - 16, -1.5); g.lineTo(R - 16, 1.5); g.lineTo(-20, 6); g.fill(); g.restore(); g.fillStyle = '#ff5c9f'; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); g.fillStyle = '#0d0a11'; heart(g, x, y, 5); g.fill();
    const say = b.ph === 'popped' ? 'Pop' : b.ph !== 'pump' ? '' : hot ? 'Too fast' : b.p < LOW ? 'Too slow' : 'Just right'; g.textAlign = 'center'; g.font = '700 21px Barlow, sans-serif'; g.fillStyle = hot ? '#81d8d0' : say === 'Just right' ? '#ff8fbd' : '#cfc6d4'; g.fillText(say, x, y + 58);
  }
  // how full the balloon is: a glass tube that fills with every push, one mark per push
  function airTube() {
    const x = 52, y0 = 116, h = 330, f = b.show, k = 1 - b.side; if (k < 0.02) return; g.globalAlpha = k; g.fillStyle = '#0d0a11'; g.beginPath(); g.roundRect(x - 5, y0 - 5, 40, h + 10, 20); g.fill(); g.save(); g.beginPath(); g.roundRect(x, y0, 30, h, 15); g.clip(); g.fillStyle = '#17121c'; g.fillRect(x, y0, 30, h);
    const top = y0 + h * (1 - f), lit = g.createLinearGradient(x, 0, x + 30, 0); lit.addColorStop(0, shade(colr.css === '#2a2331' ? '#6f647d' : colr.css, -0.15)); lit.addColorStop(0.35, shade(colr.css === '#2a2331' ? '#6f647d' : colr.css, 0.4)); lit.addColorStop(1, shade(colr.css === '#2a2331' ? '#6f647d' : colr.css, -0.3)); g.fillStyle = lit; g.beginPath(); g.moveTo(x, y0 + h); for (let i = 0; i <= 6; i++) g.lineTo(x + i * 5, top + Math.sin(T * 6 + i * 1.3) * (1.5 + b.wob * 6)); g.lineTo(x + 30, y0 + h); g.fill();
    if (f > 0.03) { g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 6; i++) { const u = (T * (0.25 + i * 0.05) + i * 0.17) % 1; g.beginPath(); g.arc(x + 7 + (i * 11 % 18), y0 + h - u * h * f, 2 + i % 3, 0, 7); g.fill(); } } g.restore();
    g.strokeStyle = 'rgba(243,237,239,.6)'; g.lineWidth = 2; for (let i = 1; i < NEED; i++) { const y = y0 + h - i / NEED * h; g.beginPath(); g.moveTo(x + 40, y); g.lineTo(x + 47, y); g.stroke(); } g.fillStyle = '#f3edef'; g.font = '700 19px Barlow, sans-serif'; g.textAlign = 'center'; g.fillText('Air', x + 15, y0 + h + 30); g.globalAlpha = 1;
  }
  const WAYS = { perfect: [0, 0, 'Perfect'], decent: [0.2, 0.12, 'Decent'], long: [0.85, 0, 'Long'], sad: [0, 0.8, 'Sad'] };
  function thumb(id) { const [a, c, w] = id.split('.'), sh = SH.find((x) => x.id === a), ci = CO_ID.indexOf(c), k = WAYS[w]; if (!sh || ci < 0 || !k) return null; const s0 = shape, c0 = colr, cv2 = document.createElement('canvas'); cv2.width = cv2.height = 300; const q = cv2.getContext('2d'); shape = sh; colr = CO[ci]; q.translate(150, 145); body(q, 88, k[0], k[1]); shape = s0; colr = c0; return { canvas: small(cv2), name: `${k[2]} ${CO[ci].t.toLowerCase()} ${sh.t.toLowerCase()}` }; }
  return { thumb, step, draw, open() { g = crisp(cv, W, H); out.hidden = !(b.ph === 'tied' || b.ph === 'popped'); }, leave() { if (b.ph !== 'tied') reset(); }, get state() { return b; } };
})();

Object.assign(window.PUP_ROOMS, { floss: Floss, balloon: Balloon });
addEventListener('resize', () => { if ($('#room-floss').classList.contains('on')) Floss.open(); if ($('#room-balloon').classList.contains('on')) Balloon.open(); });
})();
