// Pupland fair: a small night fairground built in code (three.js), walked through by scrolling.
// core.js      palette, renderer, materials, texture painters, the mesh batcher, lights
// stalls.js    every stall, the big top and the lanterns      world.js   ground, trees, wheel, pups, sky and the hour
// pets.js      Gatsby and Tony                                this file  the camera, scrolling, the map, going in and out, the loop
import Lenis from 'lenis';
import * as THREE from 'three';
import { $, clamp, lerp, smooth, TAU, reduce, vec, COL, STALLS, ST, RINGED, RING, FACE, BIG, BIGTOP_A, dir, canvas, renderer, scene, camera, clock, view, lettered, halos, bake, hangLights } from './fair/core.js';
import { buildStalls } from './fair/stalls.js';
import { buildGround, buildTrees, buildWheel, buildLife, stepWorld, stepSky, stepFreed } from './fair/world.js';

let stepPets = () => {}, yardAt = null, petHits = [];
const sm5 = (u) => u * u * u * (u * (u * 6 - 15) + 10), angLerp = (a, b, t) => a + ((((b - a + Math.PI * 3) % TAU) + TAU) % TAU - Math.PI) * t;

// ── camera stops: the view of the whole fair, then every stall square-on, its doorway in the middle of the screen ──
let K = [], stallFov = 40, W = innerWidth, H = innerHeight, tourTop = 0, tourLen = 1;
const tour = $('#tour'), stage = $('#stage');
function measure() { // layout is read here and nowhere else, so scrolling never has to stop and ask the page for it
  W = innerWidth; H = innerHeight; tourTop = tour.getBoundingClientRect().top + scrollY; tourLen = Math.max(1, tour.offsetHeight - stage.offsetHeight);
  const asp = W / H, portrait = asp < 0.9, stand = FACE - BIG - 1.3; let half = 2.8 / (stand * clamp((W / 2 - 396) / (W / 2), 0.3, 0.8)) / asp; // wide screens: the stall fits between the card on the left and the map on the right
  stallFov = portrait ? 58 : clamp(THREE.MathUtils.radToDeg(Math.atan(half)) * 2, 45, 51);
  const fov = 15, h = portrait ? 25 / asp : Math.max(22.5, 39 / asp), dist = h / Math.tan(THREE.MathUtils.degToRad(fov / 2)), el = 33 * Math.PI / 180, side = portrait ? 0 : -h * asp * 0.13, t0 = vec(side + 1, portrait ? 6 : 7.4, -2);
  K = [{ p: t0.clone().add(vec(0, Math.sin(el) * dist, Math.cos(el) * dist)), t: t0, fov }];
  RINGED.forEach((s) => { const d = dir(s.a); K.push({ p: d.clone().multiplyScalar(FACE - stand).setY(portrait ? 2.2 : 1.75), t: d.clone().multiplyScalar(FACE).setY(portrait ? 1.0 : 2.3), a: s.a, r: FACE - stand, fov: stallFov }); });
  const db = dir(BIGTOP_A), r = portrait ? 13.4 : 12.4; K.push({ p: db.clone().multiplyScalar(r).setY(portrait ? 2.4 : 1.8), t: vec(0, portrait ? 2.6 : 3.3, 0), a: BIGTOP_A, r, fov: stallFov });
}
const look = vec(0, 0, 0), _a = vec(0, 0, 0); let baseFov = 40;
const orbit = (d, az, el) => camera.position.set(look.x + Math.sin(az) * Math.cos(el) * d, look.y + Math.sin(el) * d, look.z + Math.cos(az) * Math.cos(el) * d); // stand d away from the look-at point
const polar = (P, T) => { _a.subVectors(P, T); const d = _a.length(); return [d, Math.atan2(_a.x, _a.z), Math.asin(_a.y / d)]; };
const facing = (yaw, pitch) => { look.set(camera.position.x + Math.cos(yaw) * Math.cos(pitch) * 9, camera.position.y + Math.sin(pitch) * 9, camera.position.z + Math.sin(yaw) * Math.cos(pitch) * 9); };
function cameraAt(f) { // f = 0 at the whole fair, 1 at the first stall, and so on
  const i = clamp(Math.floor(f), 0, K.length - 2), u = clamp(f - i), A = K[i], B = K[i + 1];
  if (!i) { // down to the arcade, passing beside the big top. Distance shrinks by ratio, so the approach keeps one steady speed
    const [d0, a0, e0] = polar(A.p, A.t), [d1, a1, e1] = polar(B.p, B.t), w = u, d = d0 * Math.pow(d1 / d0, w); look.lerpVectors(A.t, B.t, smooth(clamp(w * 1.5)));
    const past = Math.log(d / d1) / Math.log(d0 / d1), swing = smooth(clamp((d - d1) / 1.5)) * smooth(clamp((46 - d) / 26)); // the step to the right that clears the tent
    orbit(d, angLerp(a0, a1, w) + swing * Math.min(0.78, Math.atan(7.4 / Math.max(4, d - 6))), lerp(e1, e0, Math.pow(past, 0.42))); baseFov = lerp(A.fov, B.fov, smooth(clamp(w * 1.12)));
  } else if (i === K.length - 2) { // out through the gap, turning round to face the big top
    const a = angLerp(A.a, B.a, smooth(clamp(u * 1.1))), r = lerp(A.r, B.r, u); camera.position.set(Math.cos(a) * r, lerp(A.p.y, B.p.y, u), Math.sin(a) * r); const y0 = A.a, p0 = Math.atan2(A.t.y - A.p.y, FACE - A.r), p1 = Math.atan2(B.t.y - B.p.y, B.r); let y1 = B.a + Math.PI; facing(y0 + ((((y1 - y0) % TAU) + TAU) % TAU) * smooth(clamp((u - 0.12) / 0.88)), lerp(p0, p1, u)); baseFov = lerp(A.fov, B.fov, u);
  } else { const a = angLerp(A.a, B.a, u); camera.position.set(Math.cos(a) * A.r, lerp(A.p.y, B.p.y, u), Math.sin(a) * A.r); look.set(Math.cos(a) * FACE, lerp(A.t.y, B.t.y, u), Math.sin(a) * FACE); baseFov = lerp(A.fov, B.fov, u); }
}

// ── scrolling. The first leg is longer than the rest; near a stop the camera rests, then moves off gently ──
const LEAD = 0.75, REST = 0.13, span = () => K.length - 1 + LEAD, stopAt = (i) => (i ? i + LEAD : 0);
const keyAt = (y) => { const x = clamp((y - tourTop) / tourLen) * span(), i = x < 1 + LEAD ? 0 : Math.min(K.length - 2, Math.floor(x - LEAD)), len = i ? 1 : 1 + LEAD, u = clamp(((x - stopAt(i)) / len - REST / len) / (1 - 2 * REST / len)); return i + smooth(u); };
const stopY = (i) => tourTop + tourLen * stopAt(i) / span();
const lenis = reduce ? null : new Lenis({ autoRaf: false, lerp: 0.11, wheelMultiplier: 1, touchMultiplier: 1, smoothWheel: true, prevent: (n) => !!n.closest?.('.room,#wr,#prize,dialog,.yd-panel') });
window.lenis = lenis;
const inOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
let kf = 0, room = null, trans = null, dash = null, dashE = 0, lift = null, yardOn = false, yardT = 0;
const glideTo = (y, dist = 1) => { if (lenis) lenis.scrollTo(y, { duration: clamp(0.9 + dist * 0.45, 1.1, 3), easing: inOut, lock: true }); else scrollTo({ top: y, behavior: 'auto' }); };
const scrollToStop = (i) => { if (!lift) glideTo(stopY(i), Math.abs(i - kf)); }; window.scrollToStop = scrollToStop;
// if scrolling comes to rest between two stalls, carry on to the next one in the same direction, so every flick ends on a stall
let going = 1, gliding = false, lastInput = 0, armed = false; const input = () => { lastInput = performance.now(); armed = true; if (gliding) gliding = false; };
addEventListener('wheel', input, { passive: true }); addEventListener('touchend', input, { passive: true }); addEventListener('keydown', (e) => { if (/Arrow|Page|Space/.test(e.code)) input(); }); lenis?.on('scroll', (l) => { if (l.direction) going = l.direction; });
function settle(now) {
  if (!lenis || !armed || gliding || room || lift || now - lastInput < 140 || Math.abs(lenis.velocity) > 6) return; armed = false; const y = lenis.animatedScroll; if (y <= tourTop || y >= tourTop + tourLen) return;
  const near = Math.round(kf), off = Math.abs(kf - near); if (off < 0.004) return; const base = going > 0 ? Math.floor(kf) : Math.ceil(kf), to = clamp(Math.abs(kf - base) > 0.12 ? base + going : base, 0, K.length - 1); gliding = true;
  lenis.scrollTo(stopY(to) + (to && to < K.length - 1 ? 0 : 0), { duration: clamp(0.7 + Math.abs(to - kf) * 0.9, 0.8, 1.7), easing: (t) => 1 - Math.pow(1 - t, 3), onComplete: () => { gliding = false; } });
}

// ── overlay: title, stall cards, the map ──
const cards = [...document.querySelectorAll('.stop')], intro = $('#intro'), dots = [...document.querySelectorAll('#ringmap button[data-i]')], glyphs = [...document.querySelectorAll('.mm-st')];
const you = $('#mm-you'), youHead = $('#mm-you .mm-head'), mm = $('.mm'), mmStamps = $('#mm-stamps'), tag = $('#mm-tag'), tagT = $('#mm-tag b'), tagS = $('#mm-tag small'), home = $('#mm-home'); let tagTimer = 0, quiet = 0, active = -1;
const showTag = (text, sub, y, ms) => { clearTimeout(tagTimer); tagT.textContent = text; tagS.textContent = sub || ''; tag.style.top = clamp(y, 8, 92) + '%'; tag.classList.add('on'); if (ms) tagTimer = setTimeout(() => tag.classList.remove('on'), ms); };
const hideTag = (now) => { clearTimeout(tagTimer); if (now === true) tag.classList.remove('on'); else tagTimer = setTimeout(() => tag.classList.remove('on'), 90); };
let stamps = new Set(), pending = null; try { stamps = new Set(JSON.parse(localStorage.getItem('pupStamps') || '[]')); } catch (e) {}
function paintStamps() { glyphs.forEach((g) => g.classList.toggle('stamped', stamps.has(STALLS[+g.dataset.st - 1].id))); mmStamps.textContent = `${stamps.size}/${STALLS.length}`; mmStamps.setAttribute('aria-label', `${stamps.size} of ${STALLS.length} stalls stamped`); } paintStamps();
function applyStamp() { const id = pending; pending = null; if (!id || stamps.has(id)) return; stamps.add(id); try { localStorage.setItem('pupStamps', JSON.stringify([...stamps])); } catch (e) {} paintStamps(); mmStamps.classList.remove('pop'); void mmStamps.offsetWidth; mmStamps.classList.add('pop'); window.pupSound?.('coin'); if (stamps.size === STALLS.length) setTimeout(() => { showTag('Every stall visited', '', 50, 2800); window.pupSound?.('win', 'SSR'); }, 600); }
dots.forEach((d) => {
  const g = glyphs.find((x) => x.dataset.st === d.dataset.i), id = STALLS[+d.dataset.i - 1].id, on = () => { if (performance.now() < quiet) return; g?.classList.add('hot'); showTag(d.dataset.name, stamps.has(id) ? 'Stamped' : '', parseFloat(d.style.top)); }, off = () => { g?.classList.remove('hot'); hideTag(); };
  d.addEventListener('pointerenter', on); d.addEventListener('focus', () => { if (d.matches(':focus-visible')) on(); }); d.addEventListener('pointerleave', off); d.addEventListener('blur', off);
  d.addEventListener('click', () => { quiet = performance.now() + 1500; glyphs.forEach((q) => q.classList.remove('hot')); hideTag(true); window.pupSound?.('tick'); scrollToStop(+d.dataset.i); });
});
function setActive(i) {
  if (i === active) return; active = i; cards.forEach((c) => c.classList.toggle('on', +c.dataset.i === i)); dots.forEach((d) => d.classList.toggle('on', +d.dataset.i === i)); glyphs.forEach((g) => g.classList.toggle('on', +g.dataset.st === i)); intro.classList.toggle('on', i === 0); document.body.classList.toggle('at-stop', i > 0);
  const c = cards.find((x) => +x.dataset.i === i); if (c) document.documentElement.style.setProperty('--card', c.offsetHeight + 'px'); // on phones the map sits just above the card
}
document.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', () => { window.pupSound?.('step', 1); scrollToStop(+b.dataset.next); }));
document.querySelectorAll('[data-prev]').forEach((b) => b.addEventListener('click', () => { window.pupSound?.('step', 0); scrollToStop(+b.dataset.prev); }));

// ── going in: straight ahead through the doorway, or up to the counter, while the room fades in. Coming out is the same walk backwards ──
const DOOR = { arcade: [1.3, 1.45, -2], cinema: [1.3, 1.45, -2], wrapped: [1.1, 1.5, -3], balloon: [3.1, 2.0, 0], floss: [3.1, 2.0, 0], range: [3.3, 2.0, -1], quotes: [4.1, 1.9, 2.4, 0.6], stats: [2.6, 3.1, 0], looks: [3.1, 2.0, 0] }; // how far from the stall's middle to stop, eye height, and where to look
const doorOf = (id) => { const s = ST(id), [z, y, lz, ly] = DOOR[id], out = id === 'wrapped' ? (q) => BIG + q : (q) => RING - q, d = dir(s.a); return { p: d.clone().multiplyScalar(out(z)).setY(y), t: d.clone().multiplyScalar(out(lz)).setY(ly ?? y) }; };
// the walk in is covered by a curtain of dots in the stall's own colours, and the room is put up behind it, so no slow first frame is ever seen
const SHADE = { arcade: ['#2a1230', '#ff5c9f'], balloon: ['#123236', '#81d8d0'], range: ['#3a1430', '#ffd08a'], floss: ['#451a3a', '#ff8fbf'], quotes: ['#0f2c31', '#f3a26b'], looks: ['#4a123a', '#ff5c9f'], stats: ['#1f1838', '#ffd08a'], cinema: ['#221436', '#b89be6'], wrapped: ['#3f1233', '#ffd08a'] };
const shade = () => ({ color: SHADE[room][0], edge: SHADE[room][1] }), twoFrames = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); let busy = false;
const noteOf = (id) => Math.max(0, STALLS.findIndex((s) => s.id === id)); // every stall has its own note
function openRoom() { const p = $('#room-' + room); p.scrollTop = 0; p.setAttribute('aria-hidden', 'false'); [...p.querySelectorAll('.ri > *')].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 6))); p.classList.add('on', 'show'); p.style.opacity = 1; window.onRoom?.(room); setTimeout(() => p.querySelector('.leave')?.focus?.({ preventScroll: true }), 450); }
function enter(id) {
  if (room || trans || busy || lift || yardOn || yardT > 0 || (id === 'pets' && !yardAt)) return; room = pending = id; lenis?.stop(); document.body.classList.add('in-room'); window.pupSound?.('enter', noteOf(id)); if (id === 'pets') { document.body.classList.add('yard-go'); yardOn = true; return; }
  dash = doorOf(id); trans = { on: 1, t0: performance.now(), dur: reduce ? 1 : 900, opened: false }; busy = true;
}
function leave() {
  if (room === 'pets') { if (!yardOn) return; yardOn = false; $('#yard').setAttribute('aria-hidden', 'true'); document.body.classList.remove('in-yard'); window.pupSound?.('exit', noteOf('pets')); return; }
  if (!room || trans || busy || !dash) return; const p = $('#room-' + room), look2 = shade(); busy = true; window.pupSound?.('exit', noteOf(room));
  window.PupDots.cover({ ...look2, ms: 380, inward: true }).then(async () => { window.onRoomLeave?.(room); p.classList.remove('on', 'show'); p.style.opacity = ''; p.setAttribute('aria-hidden', 'true'); trans = { on: -1, t0: performance.now(), dur: reduce ? 1 : 900 }; await twoFrames(); if (trans) trans.t0 = performance.now(); busy = false; window.PupDots.uncover({ ms: 480 }); });
}
function outside() { room = null; dash = null; document.body.classList.remove('in-room'); lenis?.start(); setTimeout(applyStamp, 300); }
function applyDash(e) { const m = inOut(e); camera.position.lerp(dash.p, m); look.lerp(dash.t, smooth(e)); }
window.enterStall = enter; window.leaveRoom = leave;
// Gatsby and Tony's yard has no room behind it: the camera steps up to the fence and the panel slides in beside them
const yP = vec(0, 0, 0), yL = vec(0, 0, 0);
function stepYard(dt) {
  const was = yardT; yardT = clamp(yardT + (yardOn ? dt : -dt) / (reduce ? 0.01 : 0.95)); if (!yardT && !was) return [0, 0]; const u = sm5(yardT), wide = W / H >= 0.9; yardAt(0, wide ? 2.7 : 2.9, wide ? 7 : 11, yP); yardAt(0, wide ? 1.9 : 1.7, 0, yL); camera.position.lerp(yP, u); look.lerp(yL, u); baseFov = lerp(baseFov, wide ? 40 : 58, u);
  if (yardT === 1 && was < 1) { document.body.classList.add('in-yard'); $('#yard').setAttribute('aria-hidden', 'false'); window.onRoom?.('pets'); $('#yard .leave').focus?.({ preventScroll: true }); } if (yardT === 0 && was > 0) { document.body.classList.remove('yard-go'); window.onRoomLeave?.('pets'); outside(); } return wide ? [-0.17 * u, 0] : [0, 0.21 * u];
}

// ── back to the top: a bunch of balloons lets go and carries you up, with a slow quarter turn, until the whole fair is in view. The page jumps underneath, so the last frame is the first frame of the tour ──
function balloonsUp() { // plain shapes moved by the graphics card, gone again when they leave the screen
  if (reduce) return; const box = document.createElement('div'); box.className = 'ups'; box.setAttribute('aria-hidden', 'true'); const C = ['#ff5c9f', '#81d8d0', '#f3edef', '#ffd08a', '#b89be6'], n = W < 640 ? 7 : 11; let left = n;
  for (let i = 0; i < n; i++) { const near = i % 3 === 0, w = (near ? 150 : 86) * (W < 640 ? 0.62 : 1) * (0.85 + Math.random() * 0.3), x = (i + 0.5) / n * 100 + (Math.random() - 0.5) * 8, c = C[i % 5], d = document.createElement('i'); d.style.cssText = `left:${x}%;width:${w}px;margin-left:${-w / 2}px`;
    d.innerHTML = `<svg viewBox="0 0 100 260"><path d="M50 118q10 44 -3 74t4 66" fill="none" stroke="#f3edef" stroke-opacity=".55" stroke-width="2"/><ellipse cx="50" cy="56" rx="46" ry="54" fill="${c}"/><path d="M42 120l8 -12l8 12z" fill="${c}"/><path d="M50 110A46 54 0 0 0 96 56a60 60 0 0 1 -46 54z" fill="#0d0a11" opacity=".16"/><ellipse cx="33" cy="34" rx="8" ry="14" fill="#fff" opacity=".6" transform="rotate(24 33 34)"/></svg>`; box.append(d);
    const s = (Math.random() - 0.5) * 60; d.animate([{ transform: `translate3d(0,0,0) rotate(${-s / 10}deg)` }, { transform: `translate3d(${s}px,${-(H + w * 2.8)}px,0) rotate(${s / 8}deg)` }], { duration: (near ? 1250 : 1750) + Math.random() * 250, delay: Math.random() * 420, easing: 'cubic-bezier(.4,.1,.7,1)', fill: 'both' }).onfinish = () => { if (!--left) box.remove(); }; }
  document.body.append(box);
}
window.goTop = () => {
  if (lift || room || trans || busy) return; if (!lenis) { scrollTo({ top: 0, behavior: 'auto' }); return; } const end = tourTop + tourLen, y = lenis.animatedScroll; hideTag(true);
  const go = () => { if (kf < 0.6) { glideTo(0, 1.6); return; } const from = polar(camera.position, look); lift = { t0: 0, from, L: look.clone(), fov: baseFov }; lenis.scrollTo(0, { immediate: true, force: true }); lenis.stop(); armed = false; setActive(-1); document.body.classList.add('lifting'); balloonsUp(); window.pupSound?.('rise'); };
  if (y > end + 4) lenis.scrollTo(end, { duration: clamp((y - end) / H * 0.6, 0.4, 1), easing: inOut, lock: true, onComplete: () => requestAnimationFrame(go) }); else go();
};
function applyLift(now) {
  const q = lift; if (!q.t0) q.t0 = now; const t = clamp((now - q.t0) / 2000), u = smooth(clamp((t - 0.06) / 0.94)), [d0, a0, e0] = q.from, [d1, a1, e1] = polar(K[0].p, K[0].t); look.lerpVectors(q.L, K[0].t, smooth(u)); const d = d0 * Math.pow(d1 / d0, u);
  orbit(d, angLerp(a0, a1, smooth(clamp(u * 1.35))) + 0.55 * Math.sin(Math.PI * u) * (1 - u), lerp(e0, e1 + 0.42 * (1 - smooth(clamp(u * 1.6))), smooth(clamp(t / 0.34)))); baseFov = lerp(q.fov, K[0].fov, smooth(u)); if (t >= 1) { lift = null; document.body.classList.remove('lifting'); lenis.start(); window.pupSound?.('land'); }
}
if (home) { home.addEventListener('click', () => window.goTop()); home.addEventListener('pointerenter', () => { if (!lift) showTag('Back to the top', '', 8); }); home.addEventListener('pointerleave', hideTag); home.addEventListener('focus', () => { if (home.matches(':focus-visible') && !lift) showTag('Back to the top', '', 8); }); home.addEventListener('blur', hideTag); }
const typing = (e) => e.target.closest?.('input,textarea,[contenteditable]');
addEventListener('keydown', (e) => { if (e.key === 'Home' && !room && !$('dialog[open]') && !typing(e)) { e.preventDefault(); window.goTop(); } if (e.key === 'Escape' && room && !$('dialog[open]') && !$('#prize')?.classList.contains('on') && !$('#wr')?.classList.contains('on')) leave(); });
document.querySelectorAll('[data-enter]').forEach((b) => b.addEventListener('click', () => enter(b.dataset.enter))); document.querySelectorAll('.room .leave,#yard .leave').forEach((b) => b.addEventListener('click', leave));

// ── pointing at things. Plain boxes stand in for the stalls, so a moving mouse costs nothing ──
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), boxes = [];
const hits = (e, list) => { mouse.set(e.clientX / W * 2 - 1, -(e.clientY / H) * 2 + 1); ray.setFromCamera(mouse, camera); return ray.intersectObjects(list, false)[0]?.object.userData || null; };
function standIns() { STALLS.forEach((s) => { const big = s.id === 'wrapped', m = new THREE.Mesh(big ? new THREE.CylinderGeometry(3, BIG + 0.4, 6, 12) : new THREE.BoxGeometry(s.id === 'pets' ? 7 : 5.6, 4.8, 4)); m.position.set(0, big ? 3 : 2.4, 0); m.visible = false; m.userData.stall = s.id; s.group.add(m); m.updateMatrixWorld(true); boxes.push(m); }); }
let stroke = null, moved = null;
canvas.addEventListener('pointerdown', (e) => { if (yardT < 1 || !yardOn) return; const h = hits(e, petHits); if (h?.pet) { stroke = { x: e.clientX, y: e.clientY, d: 0 }; view.hand = e.clientX / W * 2 - 1; canvas.setPointerCapture(e.pointerId); window.onPet?.(h.pet, true); } else if (h?.wall) { e.preventDefault(); window.location.href = 'messages.html'; } });
canvas.addEventListener('pointermove', (e) => { moved = e; }); for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { stroke = null; });
canvas.addEventListener('click', (e) => { if (room || trans || lift) return; const id = hits(e, boxes)?.stall; if (!id) return; const i = STALLS.findIndex((s) => s.id === id) + 1; if (i === active) enter(id); else { window.pupSound?.('step', 1); scrollToStop(i); } });
function pointer() { // at most once a frame
  const e = moved; if (!e) return; moved = null; if (yardT === 1) { view.look = clamp(e.clientX / W * 2.6 - 0.9, -1, 1); view.lookY = clamp(0.9 - e.clientY / H * 2, -1, 1); view.hand = stroke ? e.clientX / W * 2 - 1 : 0; const h = hits(e, petHits); canvas.style.cursor = h?.pet ? 'grab' : h?.wall ? 'pointer' : ''; if (stroke && h?.pet) { stroke.d += Math.hypot(e.clientX - stroke.x, e.clientY - stroke.y); stroke.x = e.clientX; stroke.y = e.clientY; if (stroke.d > 55) { stroke.d = 0; window.onPet?.(h.pet, false); } } }
  else if (e.pointerType === 'mouse' && !room) canvas.style.cursor = !lift && hits(e, boxes) ? 'pointer' : '';
}

// ── the loop. It lowers its own resolution a step if a device cannot keep up ──
// How finely the fair is drawn. On the move it gives way a little if the computer struggles; standing still it goes back to full detail, so signs are sharp when you read them
const DEV = devicePixelRatio || 1; let flow = Math.min(DEV, 1.5), sharp = Math.min(DEV, 2), dpr = flow, quiet2 = 0, wasP = new THREE.Vector3(), slow = 0, seen = 0, last = 0, wasHome = false, wasYou = '';
function size() { renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); halos.forEach((m) => { m.uniforms.H.value = H * dpr / 2; }); }
function pace(ms) {
  const moving = wasP.distanceToSquared(camera.position) > 1e-5; wasP.copy(camera.position); quiet2 = moving ? 0 : quiet2 + ms; const want = quiet2 > 260 ? Math.max(sharp, 1) : flow; if (want !== dpr) { dpr = want; size(); renderer.render(scene, camera); seen = slow = 0; return; }
  if (ms > 200) return; seen++; slow += ms; if (seen < 40) return; const avg = slow / seen; seen = slow = 0;
  if (quiet2 > 260) { if (avg > 34 && sharp > 1) sharp = Math.max(1, sharp * 0.8); } else if (avg > 21 && flow > 0.85) flow = Math.max(0.85, flow * 0.85); else if (avg < 14 && flow < Math.min(DEV, 1.5)) flow = Math.min(DEV, 1.5, flow * 1.12);
}
addEventListener('resize', () => { const w = W, h = H; measure(); if (w !== W || Math.abs(h - H) > 1) size(); });
function frame(now) {
  requestAnimationFrame(frame); const ms = now - last, dt = Math.min(0.05, Math.max(0, ms / 1000)); last = now; view.T += dt; clock.value = reduce ? 0 : view.T; view.room = room;
  lenis?.raf(now); settle(now); const y = lenis ? lenis.animatedScroll : scrollY; kf = keyAt(y); if (y > tourTop + tourLen + H && !room && !lift) return; // the fair has scrolled out of sight
  if (lift) applyLift(now); else cameraAt(kf); const [sx, sy] = yardAt ? stepYard(Math.min(0.25, Math.max(0, ms / 1000))) : [0, 0];
  if (trans) { const k = clamp((now - trans.t0) / trans.dur); dashE = trans.on > 0 ? k : 1 - k;
    if (trans.on > 0 && !trans.opened && k > 0.34) { trans.opened = true; window.PupDots.cover(shade()).then(async () => { dashE = 1; trans = null; openRoom(); await twoFrames(); window.pupSound?.('arrive', noteOf(room)); await window.PupDots.uncover({ ms: 500 }); busy = false; }); }
    if (trans.on < 0 && k >= 1) { trans = null; dashE = 0; outside(); } }
  if (dashE > 0 && dash) applyDash(dashE);
  camera.lookAt(look); camera.fov = baseFov; camera.aspect = W / H; if (sx || sy) camera.setViewOffset(W, H, -sx * W, sy * H, W, H); else if (camera.view?.enabled) camera.clearViewOffset(); camera.updateProjectionMatrix();
  if (!lift) { const n = Math.round(kf); setActive(Math.abs(kf - n) < 0.1 ? n : -1); }
  const up = !lift && !room && !trans && kf > 0.6; if (up !== wasHome) { wasHome = up; document.body.classList.toggle('can-home', up); }
  let mx = camera.position.x * 2.088, mz = camera.position.z * 2.088; const r = Math.hypot(mx, mz); if (r > 44) { mx *= 44 / r; mz *= 44 / r; } const h = Math.atan2(look.z - camera.position.z, look.x - camera.position.x) * 180 / Math.PI, s = `translate(${mx.toFixed(1)} ${mz.toFixed(1)})|rotate(${h.toFixed(0)})`; if (s !== wasYou) { wasYou = s; const [a, b] = s.split('|'); you.setAttribute('transform', a); youHead.setAttribute('transform', b); you.classList.toggle('sky', camera.position.y > 12); } // you, on the map
  if (room && !trans && dashE >= 1) return; // a room is open: the fair behind it stays still
  scene.fog.near = Math.max(50, camera.position.distanceTo(look) * 1.12); scene.fog.far = scene.fog.near + 150; pointer(); stepWorld(view.T, dt); stepSky(); stepFreed(dt); if (kf > 5.5 || yardT > 0 || kf < 0.9) stepPets(dt); renderer.render(scene, camera); if (!document.hidden) pace(ms);
}

// ── building it, a piece at a time, so the page is never frozen while it loads ──
let built = 0.08; const breathe = () => { built = Math.min(0.9, built + 0.06); window.pupLoad?.(built); return new Promise((r) => setTimeout(r)); };
(async () => {
  STALLS.forEach((s) => { s.a = s.id === 'wrapped' ? BIGTOP_A : -Math.PI / 2 + s.at * TAU / 5; }); measure(); size(); cameraAt(0);
  const fonts = Promise.all(['800 40px "Grenze Gotisch"', '600 40px "Grenze Gotisch"', '700 20px Barlow'].map((f) => document.fonts.load(f))).catch(() => {}); let lateFonts = false;
  buildGround(); await Promise.race([fonts, new Promise((r) => setTimeout(() => { lateFonts = true; r(); }, 700))]); // signs are painted with the real lettering, unless the fonts are slow: then they are repainted
  await buildStalls(breathe); bake(); hangLights(); standIns(); size(); await breathe(); buildTrees(); buildWheel(); buildLife(); await breathe();
  camera.lookAt(look); camera.fov = baseFov; camera.updateProjectionMatrix(); stepSky(); stepWorld(0, 0.001); size(); renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; try { await renderer.compileAsync(scene, camera); } catch (e) {}
  window.pupLoad?.(0.95); measure(); requestAnimationFrame((t) => { last = t; frame(t); document.body.classList.add('ready'); window.pupLoad?.(1); }); await new Promise((r) => setTimeout(r, 60)); // the fair is up: Gatsby and Tony follow a moment later
  const P = await import('./fair/pets.js'); P.stepPets(0.016); stepPets = P.stepPets; yardAt = P.yardAt; petHits = [...P.petHits, ST('pets').group.userData.wallHit];
  if (lateFonts) fonts.then(() => lettered.forEach((t) => t.userData.repaint()));
})();
