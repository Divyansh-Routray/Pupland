// Pup's looks: a capsule machine. Turn the crank, a capsule rolls out, crack it open to win one of Pup's looks.
// Wins go into the collection (window.PupMe), so they are saved like balloons and floss.
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const L = window.CONFIG.looks || [], ME = () => window.PupMe, snd = (n, a) => window.pupSound?.(n, a), fx = window.SakugaFX || {};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLS = ['#ff5c9f', '#5fc4bb', '#ffd08a', '#b89be6', '#ff8fbf', '#7ad0ff', '#f3a26b', '#9be37a', '#e46ad1'];
const id = (i) => 'look' + (i + 1), owned = (i) => !!ME()?.has('look', id(i)), times = (i) => ME()?.list('look').find((x) => x.id === id(i))?.n || 0;
const room = $('#room-looks'), shelf = $('#gk-shelf'), crank = $('#gk-crank'), go = $('#gk-turn'), ball = $('#gk-ball'), rev = $('#gk-rev'), mach = $('#gk-mach');
$('#gk-of').textContent = L.length;

// ── the shelf: one slot per look, a silhouette until it is won ──
shelf.innerHTML = L.map((l, i) => `<button class="gk-slot" role="listitem" type="button" data-i="${i}" style="--c:${COLS[i % COLS.length]};--i:${i}"><span class="gk-sp"><u aria-hidden="true">?</u><img src="${l.src}" alt="" loading="lazy" decoding="async"></span><b></b><em></em></button>`).join('');
const slots = $$('.gk-slot', shelf);
function paintShelf(fresh = -1) {
  let n = 0; slots.forEach((s, i) => { const has = owned(i); n += has; s.classList.toggle('has', has); s.querySelector('b').textContent = has ? L[i].name : '???'; s.setAttribute('aria-label', has ? L[i].name : 'Not won yet'); const t = times(i); s.querySelector('em').textContent = t > 1 ? '×' + t : ''; if (i === fresh) { s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); } });
  $('#gk-n').textContent = n; room.classList.toggle('gk-done', n === L.length && n > 0); return n;
}
slots.forEach((s) => s.addEventListener('click', () => { const i = +s.dataset.i; if (owned(i)) show(i, s); else { snd('tick'); s.classList.remove('nope'); void s.offsetWidth; s.classList.add('nope'); } }));

// ── the machine itself, drawn once: glass, gold, a ring of bulbs and a striped podium ──
{ let ring = ''; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832; if (Math.sin(a) < -0.8) continue; ring += `<circle class="b${i % 2}" cx="${(200 + Math.cos(a) * 183).toFixed(1)}" cy="${(212 + Math.sin(a) * 183).toFixed(1)}" r="5.2"/>`; }
  let skirt = ''; for (let i = 0; i < 14; i++) { const a0 = Math.PI * i / 14, a1 = Math.PI * (i + 1) / 14, x = (a) => (200 - Math.cos(a) * 192).toFixed(1), y = (a) => (672 + Math.sin(a) * 26).toFixed(1); skirt += `<path d="M${x(a0)} ${y(a0)}L${x(a1)} ${y(a1)}V${+y(a1) + 40}L${x(a0)} ${+y(a0) + 40}Z" fill="${i % 2 ? '#f3edef' : '#d92b77'}"/><circle class="b${i % 2}" cx="${x((a0 + a1) / 2)}" cy="${+y((a0 + a1) / 2) + 1}" r="4.6"/>`; }
  const lit = (n) => (ring + skirt).match(new RegExp(`<circle class="b${n}"[^>]*>`, 'g')).join('');
  $('#gk-back').innerHTML = `<svg viewBox="0 0 400 760"><defs><radialGradient id="gkb" cx=".5" cy=".42"><stop stop-color="#5b2a63"/><stop offset="1" stop-color="#241029"/></radialGradient></defs><ellipse cx="200" cy="722" rx="196" ry="30" fill="#0d0a11" opacity=".45"/><circle cx="200" cy="212" r="172" fill="url(#gkb)"/><g fill="#ffd08a" opacity=".16"><path d="M200 60l-60 320h120zM90 110l10 260h60zM310 110l-10 260h-60z"/></g></svg>`;
  $('#gk-front').innerHTML = `<svg viewBox="0 0 400 760"><defs><linearGradient id="gkp" x2="1"><stop stop-color="#ff86bb"/><stop offset=".45" stop-color="#ff5c9f"/><stop offset="1" stop-color="#c2256a"/></linearGradient><linearGradient id="gkg" x2="0" y2="1"><stop stop-color="#ffe6b4"/><stop offset=".5" stop-color="#ffc56f"/><stop offset="1" stop-color="#b87830"/></linearGradient><clipPath id="gkc"><rect x="52" y="418" width="296" height="246" rx="26"/></clipPath></defs>
    <circle cx="200" cy="212" r="176" fill="none" stroke="#0d0a11" stroke-opacity=".25" stroke-width="4"/><circle cx="200" cy="212" r="183" fill="none" stroke="#c9206b" stroke-width="17"/><circle cx="200" cy="212" r="191" fill="none" stroke="#ff9cc6" stroke-width="2.5"/><g class="gk-bulbs">${ring}</g>
    <path d="M74 118a160 160 0 0 1 78 -62" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" opacity=".55"/><path d="M56 170a150 150 0 0 1 5 -20" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".45"/><path d="M330 318a165 165 0 0 1 -50 44" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".22"/>
    <ellipse cx="200" cy="670" rx="192" ry="26" fill="#6b3a46"/><ellipse cx="200" cy="666" rx="150" ry="17" fill="#0d0a11" opacity=".3"/><g class="gk-bulbs">${skirt}</g>
    <path d="M84 384h232l26 40H58z" fill="url(#gkg)"/><path d="M84 384h232l4 7H80z" fill="#fff" opacity=".5"/>
    <rect x="52" y="418" width="296" height="246" rx="26" fill="url(#gkp)"/><g clip-path="url(#gkc)"><path d="M20 670L170 410h34L54 670zM120 670L270 410h34L154 670zM220 670L370 410h34L254 670z" fill="#fff" opacity=".1"/><rect x="52" y="640" width="296" height="30" fill="#8a1a4e"/></g><rect x="42" y="414" width="316" height="16" rx="8" fill="#f3edef"/><rect x="42" y="426" width="316" height="4" rx="2" fill="#b9a9b8"/>
    <rect x="68" y="444" width="142" height="180" rx="16" fill="url(#gkg)"/><rect x="76" y="452" width="126" height="164" rx="10" fill="#1b1621"/>
    <circle cx="280" cy="496" r="49" fill="#8a1a4e"/><circle cx="280" cy="496" r="45" fill="none" stroke="#ffd08a" stroke-opacity=".35" stroke-width="5"/><circle id="gk-arc" cx="280" cy="496" r="45" fill="none" stroke="#fff0c8" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90 280 496)"/>
    <rect x="228" y="558" width="106" height="78" rx="20" fill="#f3edef"/><rect x="235" y="565" width="92" height="64" rx="14" fill="#2a0c1d"/><rect x="235" y="565" width="92" height="16" rx="8" fill="#000" opacity=".4"/>
    <rect x="70" y="6" width="260" height="58" rx="29" fill="#8a5a24"/><rect x="70" y="2" width="260" height="56" rx="28" fill="url(#gkg)"/><rect x="77" y="8" width="246" height="44" rx="22" fill="#7a1546"/><text x="200" y="40" text-anchor="middle" font-family="Grenze Gotisch, Georgia, serif" font-weight="800" font-size="30" fill="#fff4d8">Pup’s looks</text></svg><svg class="gk-lit" viewBox="0 0 400 760">${lit(0)}</svg><svg class="gk-lit l1" viewBox="0 0 400 760">${lit(1)}</svg>`; }
// the screen on the front runs through what is inside
const scr = $('#gk-screen'); scr.innerHTML = L.map((l) => `<img src="${l.src}" alt="" loading="lazy" decoding="async">`).join('') + '<b>Win me!</b>'; const shots = $$('img', scr); let shot = 0, show0 = 0;
const nextShot = () => { shots[shot]?.classList.remove('on'); shot = (shot + 1) % shots.length; shots[shot]?.classList.add('on'); };

// ── the dome: a heap of capsules that falls, settles and then truly rests. Positions only (the speed is the last move), so nothing is left jittering ──
const cv = $('#gk-c'), g = cv.getContext('2d'), R = 286, C = 300, BR = 46, N = 21; let balls = [], running = false, awake = false, still = 0, hole = null, acc = 0, last = 0;
const sprites = {}; // one shaded picture per colour, two halves
function sprite(c) { if (sprites[c]) return sprites[c]; const k = document.createElement('canvas'); k.width = k.height = 104; const q = k.getContext('2d'); q.translate(52, 52); q.beginPath(); q.arc(0, 0, BR, Math.PI, 0); q.fillStyle = c; q.fill(); q.beginPath(); q.arc(0, 0, BR, 0, Math.PI); q.fillStyle = '#fbf3f8'; q.fill(); q.fillStyle = '#0d0a11'; q.globalAlpha = 0.16; q.fillRect(-BR, -3, BR * 2, 6); q.globalAlpha = 1; q.lineWidth = 3; q.strokeStyle = 'rgba(40,12,34,.5)'; q.beginPath(); q.arc(0, 0, BR - 1.5, 0, 6.284); q.stroke(); return (sprites[c] = k); }
const shadeC = document.createElement('canvas'); { shadeC.width = shadeC.height = 104; const q = shadeC.getContext('2d'), e = q.createRadialGradient(38, 32, 6, 52, 52, BR); e.addColorStop(0, 'rgba(255,255,255,.55)'); e.addColorStop(0.35, 'rgba(255,255,255,.08)'); e.addColorStop(0.7, 'rgba(60,10,50,.04)'); e.addColorStop(1, 'rgba(60,10,50,.42)'); q.fillStyle = e; q.beginPath(); q.arc(52, 52, BR, 0, 6.284); q.fill(); q.fillStyle = 'rgba(255,255,255,.85)'; q.beginPath(); q.ellipse(36, 28, 9, 5, -0.6, 0, 6.284); q.fill(); } // the light does not turn with the capsule
const make = (x, y, k) => ({ x, y, px: x, py: y, a: Math.random() * 6.28, c: COLS[k % COLS.length] });
function fill() { balls = Array.from({ length: N }, (_, k) => make(C + (k % 5 - 2) * 84 + Math.random() * 12, 130 + Math.floor(k / 5) * 74, k)); for (let i = 0; i < 400; i++) step(); wake(); draw(); }
const wake = () => { still = 0; if (!awake && running) { awake = true; last = performance.now(); acc = 0; requestAnimationFrame(loop); } };
function shake(power) { balls.forEach((b) => { b.px = b.x - (Math.random() - 0.5) * power; b.py = b.y + Math.random() * power * 0.9; }); wake(); }
function step() { // one 1/120 s tick
  let most = 0; for (const b of balls) { const vx = (b.x - b.px) * 0.992, vy = (b.y - b.py) * 0.992; b.px = b.x; b.py = b.y; b.x += Math.max(-26, Math.min(26, vx)); b.y += Math.max(-26, Math.min(26, vy)) + 0.13; }
  if (hole) { hole.y += 6; hole.x += (C - hole.x) * 0.2; }
  for (let it = 0; it < 7; it++) {
    for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) { const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy; if (d2 < BR * BR * 4) { const d = Math.sqrt(d2) || 1, o = (BR * 2 - d) / d * 0.5; a.x -= dx * o; a.y -= dy * o; b.x += dx * o; b.y += dy * o; } }
    for (const b of balls) { const dx = b.x - C, dy = b.y - C, d = Math.hypot(dx, dy), m = R - BR; if (d > m) { b.x = C + dx / d * m; b.y = C + dy / d * m; } }
  }
  for (const b of balls) { const dx = b.x - b.px, dy = b.y - b.py, sp = Math.hypot(dx, dy); most = Math.max(most, sp); if (sp < 0.12) { b.px = b.x; b.py = b.y; } if (sp > 0.3) b.a += dx / BR * 0.8; } // it only rolls when it is really moving
  still = most < 0.16 ? still + 2 : most < 0.8 ? still + 0.25 : 0;
}
function draw() { g.clearRect(0, 0, 600, 600); const one = (b) => { g.save(); g.translate(b.x, b.y); g.save(); g.rotate(b.a); g.drawImage(sprite(b.c), -52, -52); g.restore(); g.drawImage(shadeC, -52, -52); g.restore(); }; if (hole) one(hole); balls.forEach(one); }
function loop(t) { if (!running) { awake = false; return; } acc += Math.min(0.05, (t - last) / 1000); last = t; while (acc > 0) { step(); acc -= 1 / 120; } if (hole && hole.y > 680) hole = null; draw(); if (still > 50 && !hole) { awake = false; return; } requestAnimationFrame(loop); }
// poke the glass: capsules jump away from the finger
const spot = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 600, (e.clientY - r.top) / r.height * 600]; };
const push = (x, y, rad, f) => { let n = 0; for (const b of balls) { const dx = b.x - x, dy = b.y - y, d = Math.hypot(dx, dy) || 1; if (d < rad) { const k = f * (1 - d / rad); b.px -= dx / d * k; b.py -= dy / d * k - k * 0.2; n++; } } if (n) wake(); return n; };
let hum = 0; cv.addEventListener('pointerdown', (e) => { const n = push(...spot(e), 190, 24); if (n) snd('boing', 1.3 + Math.random() * 0.5); }); cv.addEventListener('pointermove', (e) => { if (push(...spot(e), 84, e.buttons || e.pointerType === 'mouse' ? 3.2 : 5) && performance.now() - hum > 140) { hum = performance.now(); snd('tick'); } });
const jolt = () => { mach.classList.remove('jolt'); void mach.offsetWidth; mach.classList.add('jolt'); };
$('#gk-shake').addEventListener('click', () => { jolt(); shake(34); snd('clunk'); hop(); [120, 240, 380].forEach((d) => setTimeout(() => snd('tick'), d)); });

// ── Pup watches from beside the machine ──
const pup = $('#gk-pup'), bubble = $('#gk-say'); let hush = 0;
function hop() { pup.classList.remove('hop'); void pup.offsetWidth; pup.classList.add('hop'); }
function say(t) { bubble.textContent = t; bubble.classList.add('on'); clearTimeout(hush); hush = setTimeout(() => bubble.classList.remove('on'), 2200); hop(); }
let boops = 0; pup.addEventListener('click', () => { snd('squeak', 1.3); say(['Boop!', 'Turn it!', 'Which one is next?', 'Hehe'][boops++ % 4]); });

// ── a turn: drag the crank all the way round (or press the button and it turns itself), and a capsule drops through the floor of the dome ──
let busy = false, prize = -1, ang = 0, notch = 0, held = null; const arm = $('i', crank), arc = $('#gk-arc');
function pick() { const w = L.map((_, i) => (owned(i) ? 1 : 4)); let r = Math.random() * w.reduce((a, b) => a + b, 0), i = 0; while ((r -= w[i]) > 0 && i < w.length - 1) i++; return i; }
function setAng(a) { ang = Math.max(0, Math.min(360, a)); arm.style.transform = `rotate(${ang}deg)`; arc.setAttribute('stroke-dasharray', `${ang / 3.6} 100`); const k = Math.floor(ang / 45); if (k > notch) { snd('tick'); shake(9 + k * 2); if (k === 2 || k === 5) jolt(); } notch = k; if (ang >= 360 && !busy) release(); }
function release() {
  if (!L.length) return; busy = true; held = null; prize = pick(); go.disabled = true; crank.classList.add('done'); snd('clunk'); jolt(); hop(); $('#gk-tip').textContent = 'Here it comes…';
  const col = COLS[prize % COLS.length], low = balls.map((b, i) => [Math.hypot(b.x - C, b.y - 580), i]).sort((a, b) => a[0] - b[0])[0][1], out = balls.splice(low, 1)[0]; out.c = col; hole = out; const spare = make(C + (Math.random() - 0.5) * 200, 70, Math.random() * 9 | 0); setTimeout(() => { if (balls.length < N) balls.push(spare); wake(); }, 260); wake();
  setTimeout(() => { ball.style.setProperty('--c', col); ball.hidden = false; ball.classList.remove('out'); void ball.offsetWidth; ball.classList.add('out'); snd('drop'); $('#gk-tip').textContent = 'Grab your capsule!'; if (document.activeElement === document.body || document.activeElement === go) ball.focus({ preventScroll: true }); }, reduce ? 100 : 620);
}
const TIP = 'Drag the crank round, or poke the capsules';
function reset() { $('#gk-tip').textContent = TIP; busy = false; go.disabled = false; crank.classList.remove('done'); notch = 0; setAng(0); }
function auto() { if (busy || held) return; go.disabled = true; const from = ang, t0 = performance.now(), D = reduce ? 1 : 1100; held = 'auto'; (function f(t) { const u = Math.max(0, Math.min(1, (t - t0) / D)); setAng(from + (360 - from) * (u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2)); if (u < 1) requestAnimationFrame(f); })(t0); }
const turnAt = (e) => { const r = crank.getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 57.2958; };
crank.addEventListener('pointerdown', (e) => { if (busy || held) return; crank.setPointerCapture(e.pointerId); held = { a: turnAt(e), moved: 0 }; });
crank.addEventListener('pointermove', (e) => { if (!held || held === 'auto') return; const a = turnAt(e); let d = a - held.a; if (d > 180) d -= 360; if (d < -180) d += 360; held.a = a; held.moved += Math.abs(d); setAng(ang + (d > 0 ? d : d * 0.35)); });
const drop = () => { if (!held || held === 'auto') return; const m = held.moved; held = null; if (m < 14) auto(); else if (ang > 0 && ang < 360) $('#gk-tip').textContent = 'Keep going, all the way round'; }; crank.addEventListener('pointerup', drop); crank.addEventListener('pointercancel', drop);
crank.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); auto(); } }); go.addEventListener('click', auto);

// ── the reveal: pull the capsule apart. The lid follows your hand on a spring, light spills out of the gap, and past a point it bursts open. Tapping or pressing Enter works it loose a bit at a time ──
const egg = $('#gk-open'), hit = $('#gk-hit'), lidEl = $('.gk-h.t', egg), backEl = $('.gk-h.b', egg), frontEl = $('.gk-h.f', egg), gift = $('.gk-gift', egg), beam = $('.gk-beam', rev), flash = $('.gk-flash', rev);
let won = null, gap = 0, gv = 0, hold = 0, pull = null, twist = 0, notchG = 0, spin = 0, lastG = 0;
function grab() {
  if (prize < 0) return; const i = prize, fresh = !owned(i); prize = -1; ball.hidden = true;
  const res = ME()?.add('look', id(i)), n = res?.n || times(i) || 1; won = { i, fresh };
  rev.style.setProperty('--c', COLS[i % COLS.length]); $('#gk-img').src = L[i].src; $('#gk-name').textContent = L[i].name;
  $('#gk-tag').textContent = fresh ? 'New look!' : 'Got it again'; $('#gk-tag').classList.toggle('dup', !fresh); $('#gk-sub').textContent = fresh ? `Look ${i + 1} of ${L.length}` : `You have this one ×${n}`;
  [lidEl, backEl, frontEl, gift].forEach((e) => e.getAnimations().forEach((q) => q.cancel())); gap = gv = hold = twist = notchG = 0; pull = null; pose(0);
  rev.classList.remove('on', 'split'); void rev.offsetWidth; rev.classList.add('on'); rev.setAttribute('aria-hidden', 'false'); hit.textContent = 'Pull it open'; snd('whoosh'); egg.focus({ preventScroll: true });
  cancelAnimationFrame(spin); lastG = 0; spin = requestAnimationFrame(strain);
}
function pose(t) { // where everything sits for the present gap
  const g = Math.max(0, gap), shiver = reduce ? 0 : Math.sin(t / 26) * g * g * 3.2, float = reduce ? 0 : Math.sin(t / 620) * 5 * (1 - Math.min(1, g * 3));
  lidEl.style.transform = `translate(${twist * 26 + shiver}px,${float - g * 74}px) rotate(${twist * 16 + g * 5}deg)`;
  backEl.style.transform = frontEl.style.transform = `translate(${-shiver * 0.6}px,${float + g * 20}px) rotate(${-twist * 5}deg)`;
  gift.style.transform = `translate(-50%,${float + 14 - g * 60}px) rotate(${twist * 7}deg)`; gift.style.opacity = Math.min(1, g * 6);
  beam.style.opacity = Math.min(0.85, g * 1.1); beam.style.transform = `translateY(${float}px) scale(${0.35 + g * 0.8})`;
}
function strain(t) {
  if (!won) return; const dt = Math.min(0.033, (t - (lastG || t)) / 1000); lastG = t; const aim = pull ? Math.max(hold, pull.want) : hold;
  gv += ((aim - gap) * 190 - gv * 17) * dt; gap += gv * dt; twist += ((pull ? pull.side : 0) - twist) * Math.min(1, dt * 12); pose(t);
  const k = Math.floor(gap * 8); if (k > notchG) snd('tick'); notchG = Math.max(k, notchG - (k < notchG ? 1 : 0));
  if (gap > 0.93) return burst(); spin = requestAnimationFrame(strain);
}
const at0 = (e) => ({ x: e.clientX, y: e.clientY });
egg.addEventListener('pointerdown', (e) => { if (!won) return; egg.setPointerCapture(e.pointerId); pull = { ...at0(e), want: hold, side: 0, far: 0, from: hold }; egg.classList.add('held'); snd('press'); });
egg.addEventListener('pointermove', (e) => { if (!pull) return; const dx = e.clientX - pull.x, dy = e.clientY - pull.y, d = Math.hypot(dx, dy); pull.far = Math.max(pull.far, d); const u = Math.min(1.1, d / 190); pull.want = Math.min(1.05, pull.from + u * (1.15 - 0.25 * u)); pull.side = Math.max(-1, Math.min(1, dx / 170)); if (d > 30) hit.textContent = pull.want > 0.6 ? 'Almost!' : 'Keep pulling'; });
const letGo = () => { if (!pull) return; const tapd = pull.far < 10; hold = tapd ? Math.min(1.05, hold + 0.36) : Math.max(hold, Math.min(0.6, pull.want * 0.55)); if (tapd) { gv += 2.2; snd('pop', 0.8 + hold * 0.4); } pull = null; egg.classList.remove('held'); if (won) hit.textContent = hold > 0.6 ? 'One more!' : 'Pull it open'; };
egg.addEventListener('pointerup', letGo); egg.addEventListener('pointercancel', letGo);
egg.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && won) { e.preventDefault(); hold = Math.min(1.05, hold + 0.36); gv += 2.2; snd('pop', 0.8 + hold * 0.4); } });
function burst() {
  const { i, fresh } = won; won = null; pull = null; egg.classList.remove('held'); const r = egg.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, side = twist < 0 ? -1 : 1;
  rev.classList.add('split'); snd('pop', 1.2); snd(fresh ? 'win' : 'coin', 'SR'); beam.style.opacity = 0;
  if (!reduce) {
    const toss = (el, dx, up, turn, ms) => { const m = getComputedStyle(el).transform, K = 14, fr = []; for (let k = 0; k <= K; k++) { const u = k / K; fr.push({ transform: `translate(${dx * u}px,${-up * 4 * u * (1 - u) + innerHeight * 0.75 * u * u}px) ${m === 'none' ? '' : m} rotate(${turn * u}deg)`, opacity: u < 0.75 ? 1 : (1 - u) * 4 }); } el.animate(fr, { duration: ms, easing: 'linear', fill: 'forwards' }); };
    toss(lidEl, side * innerWidth * 0.3, innerHeight * 0.34, side * 420, 1150); toss(backEl, -side * innerWidth * 0.22, innerHeight * 0.08, -side * 260, 950); toss(frontEl, -side * innerWidth * 0.22, innerHeight * 0.08, -side * 260, 950);
    gift.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }); flash.animate([{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 0.95 }, { transform: 'translate(-50%,-50%) scale(5)', opacity: 0 }], { duration: 620, easing: 'cubic-bezier(.1,.7,.3,1)' });
    if (fresh && fx.shards) fx.shards(x, y, { n: 24, speed: 460, size: 9, life: 1.3, arc: 6.28, grav: 420 }); if (fresh && fx.kira) for (let k = 0; k < 6; k++) fx.later(150 + k * 90, () => fx.kira(x + (Math.random() - 0.5) * 340, y + (Math.random() - 0.5) * 300, { r: 13 }));
  }
  const total = paintShelf(i); reset(); $('#gk-tip').textContent = total === L.length ? 'Every look collected!' : TIP; setTimeout(() => say(fresh ? 'A new one!' : 'Again? Aww'), 700);
  if (fresh && total === L.length) setTimeout(() => { snd('gold'); if (fx.shards && !reduce) fx.shards(innerWidth / 2, innerHeight / 3, { n: 40, speed: 520, size: 10, life: 1.6, arc: 6.28, grav: 420 }); }, 1300);
  setTimeout(() => $('#gk-again').focus({ preventScroll: true }), 900);
}
ball.addEventListener('click', grab);
const closeRev = () => { if (!rev.classList.contains('on')) return false; if (won) { paintShelf(won.i); won = null; reset(); } rev.classList.remove('on', 'split'); rev.setAttribute('aria-hidden', 'true'); go.focus({ preventScroll: true }); return true; };
$('#gk-close').addEventListener('click', closeRev); $('#gk-again').addEventListener('click', () => { closeRev(); auto(); });
rev.addEventListener('click', (e) => { if (e.target === rev && rev.classList.contains('split')) closeRev(); });

// ── the close-up, for looks already won ──
const big = $('#lk-big'), bimg = $('img', big), bcap = $('figcaption', big); let at = 0;
const mine = () => L.map((_, i) => i).filter(owned);
function show(i, from) {
  at = i; bimg.src = L[i].src; bcap.textContent = L[i].name; snd('flip');
  if (!big.classList.contains('on')) { big.classList.add('on'); big.setAttribute('aria-hidden', 'false'); const r = from?.getBoundingClientRect(); if (r && !reduce) $('figure', big).animate([{ transform: `translate(${r.left + r.width / 2 - innerWidth / 2}px,${r.top + r.height / 2 - innerHeight / 2}px) scale(.3)`, opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,1,.3,1)' }); $('.lk-x', big).focus({ preventScroll: true }); }
  else bimg.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'ease-out' });
}
const step2 = (d) => { const m = mine(); if (m.length < 2) return; show(m[(m.indexOf(at) + d + m.length) % m.length]); };
const closeBig = () => { if (!big.classList.contains('on')) return false; big.classList.remove('on'); big.setAttribute('aria-hidden', 'true'); slots[at]?.focus({ preventScroll: true }); return true; };
$('.lk-x', big).addEventListener('click', closeBig); big.addEventListener('click', (e) => { if (e.target === big) closeBig(); });
$$('.lk-nav', big).forEach((b) => b.addEventListener('click', () => step2(+b.dataset.d)));
addEventListener('keydown', (e) => { if (big.classList.contains('on')) { if (e.key === 'ArrowRight') step2(1); else if (e.key === 'ArrowLeft') step2(-1); else if (e.key === 'Escape') { e.stopPropagation(); closeBig(); } } else if (rev.classList.contains('on') && e.key === 'Escape') { e.stopPropagation(); closeRev(); } }, true);

ME()?.on?.(() => paintShelf());
window.PUP_ROOMS.looks = {
  open() { running = true; awake = false; fill(); paintShelf(); nextShot(); show0 = setInterval(nextShot, 1900); setTimeout(() => shake(16), 500); setTimeout(() => say('Turn it!'), 1500); room.classList.remove('gk-in'); void room.offsetWidth; room.classList.add('gk-in'); },
  step() {}, draw() {},
  leave() { running = false; clearInterval(show0); closeBig(); closeRev(); hole = null; if (prize >= 0) { ball.hidden = true; prize = -1; } reset(); },
};
// the collection panel shows won looks as their picture
window.PUP_ROOMS.look = { thumb(k) { const i = +String(k).replace('look', '') - 1; if (!L[i]) return null; const im = new Image(); im.src = L[i].src; im.alt = ''; im.className = 'c-look'; return { canvas: im, name: L[i].name }; } };
paintShelf();
})();
