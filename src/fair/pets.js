// Gatsby and Tony: their models, their habits and how they move.
import * as THREE from 'three';
import { COL, ST, G, TAU, clamp, lerp, smooth, vec, reduce, scene, camera, tex, place, tint, fuse, indexed, mergeGeometries, view } from './core.js';

// ── Gatsby and Tony ──
export const pets = {}, petHits = [];
const blob = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: tex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(12,4,12,.6)'); r.addColorStop(0.6, 'rgba(12,4,12,.32)'); r.addColorStop(1, 'rgba(12,4,12,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }) }); // a soft shadow under each of them
// Each pet is jointed like an animal, not a doll: the chest leans over planted hips, the head swings from the neck, legs have elbows,
// tails are chains, and the eyes, lids, ears and jaw all move by themselves. Every joint is driven through a spring in stepPets.
const grp = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
// One skin per pet. Every shape is tied to a joint, and legs and tails are single tubes whose skin is shared between
// neighbouring joints, so they bend instead of coming apart. It is also one draw instead of a hundred.
let pieces = [];
class Batch {
  constructor() { this.l = []; }
  add(lum, geo, color, x = 0, y = 0, z = 0, r = [0, 0, 0], s = [1, 1, 1]) { place(geo, x, y, z, r, s); geo.deleteAttribute('uv'); this.l.push({ geo: indexed(tint(geo, color)), lum }); return this; }
  solid(...a) { return this.add(0, ...a); } glow(...a) { return this.add(1, ...a); }
  into(bone) { this.l.forEach((q) => pieces.push({ ...q, bones: [bone], at: bone })); return bone; }
}
const petMat = new THREE.MeshLambertMaterial({ vertexColors: true, color: new THREE.Color(1.5, 1.45, 1.5) }); // soft light, a rim of fair light round the fur, and parts that shine by themselves
petMat.onBeforeCompile = (q) => { q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute float lum;varying float vLum;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLum=lum;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLum;').replace('#include <opaque_fragment>', 'float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);outgoingLight+=rim*mix(vec3(.2,.08,.15),vec3(.08,.18,.19),smoothstep(-.6,.6,normal.x))*(1.-vLum);outgoingLight=mix(outgoingLight,diffuseColor.rgb,vLum);\n#include <opaque_fragment>'); };
function sew(g) { // turn the collected shapes into one skinned mesh hanging in g
  g.updateMatrixWorld(true); const bones = [], idx = (o) => { let i = bones.indexOf(o); if (i < 0) i = bones.push(o) - 1; return i; };
  const geo = mergeGeometries(pieces.map(({ geo, lum, bones: bs, at, w }) => { const p = geo.attributes.position, n = p.count, I = new Uint16Array(n * 4), W = new Float32Array(n * 4), L = new Float32Array(n).fill(lum), ids = bs.map(idx);
    for (let i = 0; i < n; i++) { const k = w ? w(p.getY(i)) : [[0, 1]]; k.forEach(([b, v], q) => { I[i * 4 + q] = ids[b]; W[i * 4 + q] = v; }); } geo.applyMatrix4(at.matrixWorld); geo.setAttribute('skinIndex', new THREE.BufferAttribute(I, 4)); geo.setAttribute('skinWeight', new THREE.BufferAttribute(W, 4)); geo.setAttribute('lum', new THREE.BufferAttribute(L, 1)); return geo; }));
  const m = new THREE.SkinnedMesh(geo, petMat); m.frustumCulled = false; m.castShadow = false; m.receiveShadow = true; g.add(m); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(bones, bones.map((b) => b.matrixWorld.clone().invert())), m.matrixWorld); pieces = []; return m;
}
const bare = (g) => g;
function makeEye(head, x, y, z, r, iris, slit, turn, shut, tall = 1.1) { // white dot, pupil that slides to look at things, and a happy closed curve
  const e = grp(head, x, y, z), open = grp(e), look = grp(open), arc = grp(e); e.rotation.y = turn; new Batch().solid(G.ball(r, 24), iris, 0, 0, 0, [0, 0, 0], [1, 1.12, 0.45]).into(open);
  new Batch().solid(G.ball(r * 0.72, 18), '#0b080d', 0, 0, r * 0.27, [0, 0, 0], [slit, tall, 0.4]).into(look); new Batch().glow(G.ball(r * 0.25, 10), '#ffffff', r * 0.24, r * 0.38, r * 0.5).glow(G.ball(r * 0.12, 8), '#ffffff', -r * 0.24, -r * 0.3, r * 0.52).into(look);
  new Batch().glow(G.tube([[-r * 1.05, -r * 0.35, r * 0.3], [-r * 0.5, r * 0.35, r * 0.5], [0, r * 0.55, r * 0.55], [r * 0.5, r * 0.35, r * 0.5], [r * 1.05, -r * 0.35, r * 0.3]], r * 0.17, 16), shut).into(arc); return { open, look, arc, r };
}
function makeLeg(g, x, y, z, r, up, lo, fur, sock, paw, high = 0.5) { // one tube from shoulder to paw: wide where it joins the chest, slim at the wrist
  const s = Math.sign(x), tilt = -s * 0.07, sh = grp(g, x, y, z), el = grp(sh, 0, -up, 0), len = up + lo, n = 30, edge = -len + lo * high;
  const t = G.lathe(Array.from({ length: n + 1 }, (_, i) => { const v = i / n, h = -len + v * (len + r * 1.1); return [v === 1 ? 0.0001 : r * (0.94 + 0.12 * Math.sin(v * Math.PI * 1.2) + 0.34 * smooth(clamp((v - 0.5) / 0.4))) * (v > 0.9 ? Math.sqrt(Math.max(0, 1 - Math.pow((v - 0.9) / 0.1, 2))) : 1), h]; }), 20);
  t.deleteAttribute('uv'); tint(t, (X, Y) => (Y < edge ? sock : fur)); pieces.push({ geo: indexed(t), lum: 0, bones: [sh, el], at: sh, w: (h) => { const k = smooth(clamp((-h - up + r * 0.95) / (r * 1.9))); return [[0, 1 - k], [1, k]]; } });
  const b = new Batch().solid(G.ball(paw, 20), sock, 0, -lo, paw * 0.42, [0, 0, 0], [1, 0.72, 1.3]); [-1, 0, 1].forEach((k) => b.solid(G.ball(paw * 0.37, 12), sock, k * paw * 0.52, -lo - paw * 0.1, paw * 1.4)); b.into(el); sh.rotation.z = tilt; return { sh, el, x, tilt };
}
function makeTail(g, x, y, z, n, len, r0, r1, fur) { // one tube, its skin shared along a chain of joints
  const seg = []; let at = grp(g, x, y, z); seg.push(at); for (let i = 1; i < n; i++) { at = grp(at, 0, len, 0); seg.push(at); }
  const N = n * 4, L = n * len, t = G.lathe(Array.from({ length: N + 6 }, (_, i) => { const v = Math.min(1, i / N), k = i > N ? (i - N) / 5 : 0, r = lerp(r0, r1, v); return [i === N + 5 ? 0.0001 : r * Math.sqrt(1 - k * k), v * L + k * r1]; }), 14); t.deleteAttribute('uv'); tint(t, fur);
  pieces.push({ geo: indexed(t), lum: 0, bones: seg, at: seg[0], w: (h) => { const q = clamp(h / len - 0.5, 0, n - 1), i = Math.min(n - 2, Math.floor(q)), f = smooth(q - i); return [[i, 1 - f], [i + 1, f]]; } }); return seg;
}
{ // Gatsby, from his photo: big black and tan shepherd mix, white blaze down the chest, folded ears, amber eyes, teal collar with a blue bone tag
  const g = new THREE.Group(), hip = new Batch(), K = '#2a2326', R = '#6d5140', D = '#c08a52', C = '#dcb98c', W = '#f8f3ec', torso = grp(g, 0, 0.3, -0.12), tb = new Batch();
  hip.solid(G.ball(0.5, 22), K, 0, 0.42, -0.24, [0, 0, 0], [1.08, 0.88, 1.12]).solid(G.ball(0.3, 16), C, 0, 0.3, 0.1, [0, 0, 0], [1.1, 0.8, 0.7]);
  [-1, 1].forEach((s) => hip.solid(G.ball(0.36, 18), K, s * 0.46, 0.38, -0.1, [0, 0, 0], [0.72, 1.02, 1.2]).solid(G.ball(0.18, 14), D, s * 0.54, 0.1, 0.34, [0, 0, 0], [0.88, 0.6, 1.5])); hip.into(g);
  tb.solid(G.ball(0.54, 26), K, 0, 0.5, 0, [0.14, 0, 0], [1, 1.3, 0.98]).solid(G.ball(0.36, 22), W, 0, 0.56, 0.34, [-0.1, 0, 0], [0.86, 1.4, 0.68]).solid(G.cyl(0.3, 0.42, 0.5, 20), K, 0, 1.02, 0.08, [0.12, 0, 0]).solid(G.ball(0.17, 16), W, 0, 1.0, 0.34, [0, 0, 0], [0.85, 1.6, 0.62]);
  [-1, 1].forEach((s) => tb.solid(G.ball(0.24, 16), R, s * 0.29, 0.9, 0.14, [0, 0, s * 0.35], [0.7, 1.05, 0.95]).solid(G.cone(0.13, 0.3, 7), R, s * 0.38, 0.72, 0.24, [Math.PI, 0, -s * 0.3], [1, 1, 0.7]).solid(G.cone(0.1, 0.24, 7), R, s * 0.27, 0.66, 0.37, [Math.PI, 0, -s * 0.2], [1, 1, 0.6]));
  tb.solid(G.tor(0.36, 0.055, 32), '#2f9a9c', 0, 1.0, 0.1, [Math.PI / 2 + 0.2, 0, 0]).into(torso);
  const tag = grp(torso, 0, 0.92, 0.55), tg = new Batch(); [['#ff7a5c', 1.22, 0], ['#1f7fb8', 1, 0.03]].forEach(([c, k, z]) => { tg.solid(G.box(0.1 * k, 0.15, 0.03), c, 0, -0.16, z); [-1, 1].forEach((a) => [-1, 1].forEach((e) => tg.solid(G.ball(0.058 * (k * 1.3 - 0.3), 12), c, a * 0.052, -0.16 + e * 0.085, z, [0, 0, 0], [1, 1, 0.45]))); }); tg.solid(G.tor(0.035, 0.01, 14), '#e9e2ea', 0, -0.02, 0.02).into(tag); bare(tag); tag.scale.setScalar(0.78);
  const head = grp(torso, 0, 1.06, 0.14), hd = new Batch(), hy = 0.44, hz = 0.12;
  hd.solid(G.ball(0.52, 28), K, 0, hy, hz, [0, 0, 0], [1.02, 0.94, 0.96]).solid(G.ball(0.27, 22), K, 0, hy - 0.13, hz + 0.5, [0.1, 0, 0], [0.98, 0.8, 1.35]);
  [-1, 1].forEach((s) => hd.solid(G.ball(0.2, 16), R, s * 0.27, hy - 0.2, hz + 0.18, [0, 0, 0], [0.86, 1, 1]).solid(G.ball(0.2, 18), D, s * 0.15, hy - 0.2, hz + 0.44, [0.1, s * 0.12, 0], [0.72, 0.6, 1.3]).solid(G.ball(0.15, 14), R, s * 0.21, hy + 0.05, hz + 0.375, [0, s * 0.35, 0], [1.15, 1.05, 0.6]).solid(G.cone(0.1, 0.24, 7), R, s * 0.34, hy - 0.36, hz + 0.1, [Math.PI, 0, -s * 0.5], [1, 1, 0.7]));
  hd.glow(G.tube([[-0.19, -0.2, 0.68], [-0.09, -0.27, 0.77], [0, -0.21, 0.835], [0.09, -0.27, 0.77], [0.19, -0.2, 0.68]].map(([x, y, z]) => [x, hy + y, hz + z]), 0.013, 18), '#0d090c').into(head);
  const blush = grp(head); [-1, 1].forEach((s) => new Batch().solid(G.ball(0.05, 10), C, s * 0.405, hy - 0.12, hz + 0.3, [0, s * 0.9, s * 0.25], [0.75, 1.5, 0.5]).into(blush)); bare(blush); // the pale flecks on his cheeks
  const jaw = grp(head, 0, hy - 0.24, hz + 0.3); new Batch().solid(G.ball(0.17, 16), K, 0, -0.03, 0.17, [0, 0, 0], [1.05, 0.5, 1.35]).solid(G.ball(0.1, 14), W, 0, -0.045, 0.34, [0, 0, 0], [1.05, 0.62, 0.8]).solid(G.ball(0.13, 14), '#5a1b2c', 0, 0.02, 0.23, [0, 0, 0], [1.05, 0.4, 1.2]).into(jaw); const tongue = grp(jaw, 0, 0.03, 0.36); new Batch().solid(G.ball(0.09, 14), '#ff7f9f', 0, -0.07, 0.03, [0.35, 0, 0], [0.95, 1.45, 0.32]).into(tongue); bare(jaw);
  const nose = grp(head, 0, hy - 0.03, hz + 0.83); new Batch().solid(G.ball(0.1, 16), '#0e0a0d', 0, 0, 0, [0, 0, 0], [1.25, 0.88, 0.8]).glow(G.ball(0.024, 8), '#ffffff', 0.035, 0.045, 0.06).into(nose); bare(nose);
  const eyes = [-1, 1].map((s) => makeEye(head, s * 0.215, hy + 0.085, hz + 0.445, 0.108, '#d98f34', 0.8, s * 0.32, '#f0bd78', 0.85)), brows = [-1, 1].map((s) => { const b = grp(head, s * 0.2, hy + 0.25, hz + 0.44); new Batch().solid(G.ball(0.07, 10), D, 0, 0, 0, [0, 0, 0], [1.25, 0.5, 0.5]).into(b); return bare(b); });
  const ears = [-1, 1].map((s) => { const e = grp(head, s * 0.33, hy + 0.32, hz - 0.04), lo = grp(e, s * 0.27, 0.06, 0.02); new Batch().solid(G.ball(0.19, 18), K, s * 0.12, 0.04, 0, [0, 0, s * 0.25], [1.15, 0.72, 0.62]).into(e); new Batch().solid(G.ball(0.13, 16), K, 0, -0.02, 0.01, [0, 0, 0], [0.95, 0.9, 0.7]).solid(G.ball(0.13, 20), K, s * 0.02, -0.14, 0.02, [0, 0, s * 0.12], [0.86, 1.5, 0.6]).into(lo); return { e, lo }; });
  const legs = [-1, 1].map((s) => makeLeg(g, s * 0.31, 0.94, 0.25, 0.135, 0.42, 0.42, K, D, 0.165, 0.72)), tail = makeTail(g, 0, 0.4, -0.66, 7, 0.16, 0.12, 0.15, K), mouth = grp(head, 0, hy - 0.2, hz + 0.82);
  pets.gatsby = { g, torso, head, jaw, tongue, nose, eyes, brows, ears, legs, tail, mouth, blush, tag, dog: true, base: vec(-1.15, 0.2, 1.1) }; sew(g);
}
{ // Tony: all-black head, white muzzle, bib and mittens. No forehead stripe, no mouth.
  const g = new THREE.Group(), hip = new Batch(), K = '#1b1925', W = '#f8f4f5', torso = grp(g, 0, 0.26, -0.14), tb = new Batch();
  hip.solid(G.ball(0.46, 22), K, 0, 0.38, -0.18, [0, 0, 0], [1.08, 0.85, 1.1]); [-1, 1].forEach((s) => hip.solid(G.ball(0.33, 18), K, s * 0.38, 0.33, -0.1, [0, 0, 0], [0.75, 0.95, 1.2]).solid(G.ball(0.15, 14), W, s * 0.46, 0.08, 0.27, [0, 0, 0], [0.9, 0.6, 1.4])); hip.into(g);
  tb.solid(G.ball(0.47, 26), K, 0, 0.42, 0.04, [0.12, 0, 0], [0.94, 1.22, 0.96]).solid(G.ball(0.34, 24), W, 0, 0.5, 0.37, [-0.12, 0, 0], [0.86, 1.25, 0.62]).solid(G.ball(0.29, 18), K, 0, 0.8, 0.08).solid(G.tor(0.28, 0.05, 28), COL.pink, 0, 0.86, 0.16, [Math.PI / 2 - 0.12, 0, 0]).into(torso);
  const tag = grp(torso, 0, 0.8, 0.6); new Batch().solid(G.heart(0.09, 0.02), COL.gold, 0, -0.08, 0).into(tag);
  const head = grp(torso, 0, 0.88, 0.1), hd = new Batch(), hy = 0.38, hz = 0.12; hd.solid(G.ball(0.54, 30), K, 0, hy, hz, [0, 0, 0], [1.12, 0.92, 0.94]); [-1, 1].forEach((s) => hd.solid(G.cone(0.13, 0.26, 6), K, s * 0.55, hy - 0.12, hz + 0.05, [0, 0, -s * 2.0], [1, 1, 0.6]).solid(G.cone(0.1, 0.2, 6), K, s * 0.5, hy - 0.26, hz + 0.08, [0, 0, -s * 2.3], [1, 1, 0.6])); hd.into(head);
  const muzzle = grp(head, 0, hy - 0.19, hz + 0.42), mz = new Batch(); [-1, 1].forEach((s) => mz.solid(G.ball(0.17, 18), W, s * 0.1, 0, 0, [0, 0, 0], [1.05, 0.78, 0.72])); mz.into(muzzle);
  const whisk = [-1, 1].map((s) => { const w = grp(muzzle, s * 0.18, 0, 0.08), b = new Batch(); [0.02, -0.05, -0.12].forEach((dy) => b.glow(G.tube([[0, dy * 0.4, 0], [s * 0.32, 0.03 + dy * 1.4, -0.04], [s * 0.6, dy * 2.4, -0.16]], 0.007, 8), '#ffffff')); b.into(w); return bare(w); });
  const nose = grp(head, 0, hy - 0.1, hz + 0.565); new Batch().solid(G.ball(0.05, 12), '#ff8fb5', 0, 0, 0, [0, 0, 0], [1.25, 0.8, 0.7]).into(nose); bare(nose);
  const eyes = [-1, 1].map((s) => makeEye(head, s * 0.235, hy + 0.05, hz + 0.42, 0.14, '#bfe36a', 0.42, s * 0.34, '#bfe36a'));
  const ears = [-1, 1].map((s) => { const e = grp(head, s * 0.33, hy + 0.32, hz - 0.03); new Batch().solid(new THREE.ConeGeometry(0.24, 0.46, 18), K, 0, 0.18, 0, [0, 0, 0], [1, 1, 0.55]).solid(new THREE.ConeGeometry(0.14, 0.29, 16), '#ff9fc0', 0, 0.14, 0.1, [0, 0, 0], [1, 1, 0.3]).into(e); return { e }; });
  const legs = [-1, 1].map((s) => makeLeg(g, s * 0.25, 0.74, 0.21, 0.112, 0.34, 0.31, K, W, 0.135)), tail = makeTail(g, 0.14, 0.2, -0.5, 9, 0.135, 0.09, 0.075, K), mouth = grp(head, 0, hy - 0.2, hz + 0.6);
  pets.tony = { g, torso, head, muzzle, whisk, nose, eyes, ears, legs, tail, mouth, tag, dog: false, base: vec(1.2, 0.2, 1.05) }; sew(g);
}
const yard = ST('pets').group.userData.yard;
const hearts = [], treats = [], _q = new THREE.Vector3();
export const yardAt = (x, y, z, v = new THREE.Vector3()) => yard.localToWorld(v.set(x, y, z));
Object.entries(pets).forEach(([k, p], i) => { p.g.position.copy(p.base); p.g.rotation.y = i ? -0.14 : 0.14; p.g.scale.setScalar(1.12); yard.add(p.g); Object.assign(p, { k, love: 0, chew: 0, ph: i * 2.3, y: 0, vy: 0, side: 1, touch: -9, act: null, next: 1.5 + i, blink: 1 + i, lids: 0, wag: i * 2, dx: 0, dy: 0, S: {} }); [[p.torso, 0, 0.45, 0, p.dog ? 0.72 : 0.6], [p.head, 0, 0.42, 0.2, p.dog ? 0.7 : 0.66]].forEach(([o, x, y, z, q]) => { const h = new THREE.Mesh(new THREE.SphereGeometry(q, 10, 8)); h.position.set(x, y, z); h.visible = false; h.userData.pet = k; o.add(h); petHits.push(h); });
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.95, 28), blob); sh.rotation.x = -Math.PI / 2; sh.position.set(p.base.x, 0.255, p.base.z); sh.scale.set(1.05, 0.85, 1); yard.add(sh); });
const heartG = G.heart(0.13), heartMs = [COL.pink, COL.cyan, COL.cream].map((c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
const puffHeart = (p) => { if (hearts.length > 40) return; const m = new THREE.Mesh(heartG, heartMs[Math.floor(Math.random() * 3)]); yardAt(p.base.x + (Math.random() - 0.5) * 1.1, (p.dog ? 2.6 : 2.3) + Math.random() * 0.4, p.base.z + 0.7, m.position); m.raycast = () => {}; scene.add(m); hearts.push({ m, l: 1.3, v: 0.8 + Math.random() * 0.6, s: Math.random() * 6 }); };
window.petAct = (k, what) => { // what: 'pet' or 'treat'
  const p = pets[k]; if (!p) return; p.act = null; p.next = 2.5; if (what === 'pet') { p.love = Math.min(1.6, p.love + 0.3); if (view.T - p.touch > 0.6) p.side = view.hand ? Math.sign(view.hand - headX(p)) || 1 : -p.side; p.touch = view.T; p.twitch = 1; puffHeart(p); return; }
  const W1 = '#e7c08a', g = k === 'gatsby' ? fuse([[G.cyl(0.05, 0.05, 0.3, 10), W1, 0, 0, 0, [0, 0, Math.PI / 2]], ...[-1, 1].flatMap((s) => [-1, 1].map((q) => [G.ball(0.075, 10), W1, s * 0.17, q * 0.055, 0]))]) : fuse([[G.ball(0.13, 12), '#6cc9c0', 0, 0, 0, null, [1.5, 0.75, 0.6]], [G.cone(0.12, 0.18, 8), '#6cc9c0', -0.24, 0, 0, [0, 0, -Math.PI / 2], [1, 1, 0.5]]]); scene.add(g); treats.push({ g, p, t: 0, from: yardAt(p.base.x * 0.3, 0.9, 5) });
};
// ── how they move ──
const _w = new THREE.Vector3(), _h = new THREE.Vector3(), headX = (p) => p.head.getWorldPosition(_w).project(camera).x;
// habits they fall into on their own. u runs 0 to 1 over the habit, e fades it in and out, t is its clock in seconds; each one just nudges the pose
const HABITS = {
  look: [2.6, (o, u, e, t, q) => { o.yaw += e * 0.75 * q.s; o.gx += e * 0.7 * q.s; o.pitch -= e * 0.08; }],
  buddy: [3, (o, u, e, t, q, p) => { o.yaw += e * (p.dog ? 0.85 : -0.85); o.gx += e * (p.dog ? 0.8 : -0.8); o.roll += e * 0.12 * q.s; }],
  tilt: [2.4, (o, u, e, t, q) => { o.roll += e * 0.42 * q.s; o.ear += e * 0.35; o.brow += e * 0.6; }],
  sniff: [2.2, (o, u, e, t, q) => { o.pitch += e * (0.34 + Math.sin(t * 17) * 0.035); o.bow += e * 0.16; o.nose = 1 + e * Math.sin(t * 24) * 0.13; o.gy -= e * 0.6; o.yaw += e * Math.sin(t * 1.6) * 0.3; }],
  shift: [2.8, (o, u, e, t, q) => { o.lean += e * 0.1 * q.s; o.roll -= e * 0.1 * q.s; o.leg[q.s > 0 ? 0 : 1] += Math.max(0, Math.sin(u * Math.PI * 2)) * 0.35; }],
  // Gatsby
  pant: [4.5, (o, u, e, t) => { o.jaw += e * 0.75; o.tongue += e * (0.85 + Math.sin(t * 15) * 0.15); o.breath += e * Math.sin(t * 15) * 0.022; o.pitch -= e * 0.1; o.happy += u > 0.45 && u < 0.8 ? 0.9 : 0; }],
  yawn: [2.6, (o, u, e) => { const m = Math.sin(u * Math.PI) ** 2; o.jaw += m * 1.5; o.tongue += m * 0.7; o.pitch -= m * 0.35; o.shut += m > 0.35 ? 1 : 0; o.ear -= m * 0.4; o.stretch += m * 0.05; }],
  shake: [1.1, (o, u, e, t) => { o.roll += e * Math.sin(t * 30) * 0.34; o.yaw += e * Math.cos(t * 30) * 0.16; o.shut += e > 0.4 ? 1 : 0; o.lean += e * Math.sin(t * 30 - 0.9) * 0.05; }],
  paw: [2.6, (o, u, e, t) => { o.leg[1] += e * (1.35 + Math.sin(t * 7) * 0.22); o.elbow[1] += e * 0.55; o.lean -= e * 0.08; o.roll += e * 0.2; o.tongue += e * 0.5; o.jaw += e * 0.4; }],
  bow: [2, (o, u, e, t) => { o.bow += e * 0.26; o.stretch -= e * 0.13; o.pitch -= e * 0.32; o.lean += e * Math.sin(t * 6) * 0.05; o.wag += e * 2; o.jaw += e * 0.5; o.tongue += e * 0.5; }],
  // Tony
  slow: [3.2, (o, u, e) => { const m = Math.sin(u * Math.PI); o.half = Math.max(o.half, m); o.pitch += m * 0.06; }], // the slow blink: cat for "I like you"
  groom: [4.6, (o, u, e, t) => { o.leg[1] += e * 1.15; o.elbow[1] += e * 1.75; o.pitch += e * (0.3 + Math.sin(t * 6.5) * 0.1); o.yaw += e * 0.16; o.roll -= e * 0.16; o.shut += e > 0.7 ? 1 : 0; o.lean -= e * 0.05; }],
  flick: [0.9, (o, u, e, t, q, p) => { p.twitch = Math.max(p.twitch, e); o.yaw += e * 0.15 * q.s; }],
  arch: [2.8, (o, u, e) => { const m = Math.sin(u * Math.PI); o.stretch += m * 0.13; o.pitch -= m * 0.22; o.shut += m > 0.5 ? 1 : 0; o.ear += m * 0.25; }],
  swat: [1.5, (o, u, e, t) => { const m = Math.max(0, Math.sin(u * Math.PI * 3)); o.leg[0] += e * (0.7 + m * 0.7); o.elbow[0] += e * (0.9 - m * 0.8); o.yaw -= e * 0.75; o.gx -= e; o.lean += e * 0.06; o.ear -= e * 0.3; }],
};
const MOODS = { gatsby: ['pant', 'pant', 'tilt', 'sniff', 'look', 'buddy', 'yawn', 'shake', 'paw', 'bow', 'shift'], tony: ['slow', 'slow', 'groom', 'groom', 'look', 'buddy', 'flick', 'flick', 'arch', 'tilt', 'swat', 'shift'] };
// a damped spring per joint: things start late, pass the mark a touch and settle, which is what gives them weight
const spring = (p, n, to, k, d, dt) => { const q = p.S[n] || (p.S[n] = { x: to, v: 0 }), h = dt / 3; for (let i = 0; i < 3; i++) { q.v += ((to - q.x) * k - q.v * d) * h; q.x += q.v * h; } return q.x; };
export function stepPets(dt) {
  const near = view.room === 'pets', fly = treats[0]; dt = clamp(dt, 0, 0.05);
  Object.values(pets).forEach((p) => {
    p.love = Math.max(0, p.love - dt * 0.3); p.chew = Math.max(0, p.chew - dt); p.twitch = Math.max(0, (p.twitch || 0) - dt * 2.6); const L = Math.min(1, p.love), stroked = view.T - p.touch < 0.9, mine = fly && fly.p === p, S = (n, to, k = 90, d = 13) => spring(p, n, to, k, d, dt);
    const o = { yaw: 0, pitch: 0, roll: 0, lean: 0, bow: 0, stretch: 0, breath: 0, jaw: 0, tongue: 0, happy: 0, shut: 0, half: 0, ear: 0, brow: 0, nose: 1, wag: 0, gx: 0, gy: 0, leg: [0, 0], elbow: [0, 0] };
    // never quite still: slow drifts that do not repeat together
    if (!reduce) { o.yaw += Math.sin(view.T * 0.37 + p.ph) * 0.09 + Math.sin(view.T * 0.83 + p.ph * 2) * 0.04; o.roll += Math.sin(view.T * 0.51 + p.ph * 1.7) * 0.045; o.pitch += Math.sin(view.T * 0.67 + p.ph) * 0.03; o.lean += Math.sin(view.T * 0.43 + p.ph) * 0.018; o.breath += Math.sin(view.T * (p.dog ? 2.3 : 1.8) + p.ph) * 0.014; }
    if (near) { const x = clamp(view.look - (p.dog ? -0.35 : 0.35), -1, 1); o.yaw += x * 0.5; o.gx += x * 0.9; o.pitch -= view.lookY * 0.22; o.gy += view.lookY * 0.7; } // they follow your pointer, eyes first
    if (fly) { fly.g.getWorldPosition(_w); p.head.getWorldPosition(_h); yard.worldToLocal(_w); yard.worldToLocal(_h); const dx = _w.x - _h.x, dy = _w.y - _h.y - 0.4, dz = Math.max(0.5, _w.z - _h.z), k = mine ? 1 : 0.8; o.yaw = Math.atan2(dx, dz) * 0.75 * k; o.pitch = -Math.atan2(dy, dz) * 0.6 * k; o.gx = clamp(dx, -1, 1); o.gy = clamp(dy, -1, 1); o.ear += 0.3; p.act = null; p.next = 1.5; if (mine && fly.t > 0.3 && !fly.h) { o.stretch -= 0.15; o.bow += 0.1; } } // crouch before the jump
    else if (stroked) { o.roll += p.side * 0.24; o.yaw += p.side * 0.12; o.lean -= p.side * 0.07; o.pitch -= p.dog ? 0.16 : 0.02; o.happy += 1; o.stretch += 0.03; } // push up into the hand
    if (!p.act && !reduce && !fly && !stroked && p.chew <= 0 && (p.next -= dt) <= 0) { const m = MOODS[p.k]; let n; do n = m[Math.floor(Math.random() * m.length)]; while (n === p.was); p.was = n; p.act = { n, t: 0, s: Math.random() < 0.5 ? -1 : 1 }; }
    if (p.act) { const [len, f] = HABITS[p.act.n]; p.act.t += dt; const u = p.act.t / len; if (u >= 1) { p.act = null; p.next = 0.8 + Math.random() * 3; } else f(o, u, smooth(clamp(Math.min(u, 1 - u) * 4.5)), p.act.t, p.act, p); }
    if (p.chew > 0) { const c = Math.sin(view.T * 17); if (p.dog) o.jaw += 0.45 + c * 0.4; else o.nose = 1 + c * 0.05; o.pitch += 0.07 + c * 0.05; o.roll += Math.sin(view.T * 5) * 0.07; o.happy += p.chew < 1.1 ? 1 : 0; if (p.dog && p.chew < 0.5) o.tongue += 1; }
    if (p.dog) { o.tongue += L * 0.75; o.jaw += L * 0.55; } else if (L > 0.4 && !fly) { const m = Math.sin(view.T * 5.5); o.leg[0] += Math.max(0, m) * 0.32 * L; o.leg[1] += Math.max(0, -m) * 0.32 * L; o.half = Math.max(o.half, 0.5); } // a happy cat kneads
    // jumping is a real jump: leave the ground, fall, and land with a squash
    if (p.y > 0 || p.vy > 0) { p.vy -= 13 * dt; p.y += p.vy * dt; o.stretch += clamp(p.vy * 0.045, -0.1, 0.16); o.leg[0] += 0.7; o.leg[1] += 0.7; o.elbow[0] += 0.5; o.elbow[1] += 0.5; if (p.y <= 0) { p.y = 0; p.vy = 0; if (p.S.st) p.S.st.v -= 2.6; if (p.S.bow) p.S.bow.v += 1.6; } }
    // eyes: darting looks, blinks, soft half-closed lids and happy curves
    if ((p.blink -= dt) <= 0) { p.lids = 1; p.blink = Math.random() < 0.18 ? 0.25 : 1.8 + Math.random() * 3.4; } p.lids = Math.max(0, p.lids - dt * 7); if ((p.dart = (p.dart || 0) - dt) <= 0) { p.dart = 0.7 + Math.random() * 1.8; p.dx = (Math.random() - 0.5) * 0.5; p.dy = (Math.random() - 0.5) * 0.3; }
    const gx = S('gx', clamp(o.gx + p.dx, -1, 1), 320, 30), gy = S('gy', clamp(o.gy + p.dy, -1, 1), 320, 30), happy = o.happy > 0.5, lid = clamp(1 - Math.max(o.shut > 0.5 ? 1 : 0, Math.sin(Math.min(1, p.lids) * Math.PI), o.half * 0.72), 0.06, 1), open = S('lid', lid, 420, 36);
    p.eyes.forEach((e) => { const closed = !happy && open < 0.2; const on = !happy && !closed ? 1 : 0; e.open.scale.set(on, on * clamp(open, 0.06, 1.1), on); e.arc.scale.set(1 - on, (1 - on) * (happy ? 1 : -0.55), 1 - on); e.look.position.set(gx * e.r * 0.3, gy * e.r * 0.26, 0); });
    // spine, neck and head, each a beat behind the last
    const st = S('st', o.stretch, 150, 13), lean = S('lean', o.lean, 55, 10), bow = S('bow', o.bow, 60, 11), yaw = S('yaw', o.yaw, 75, 12.5), pitch = S('pitch', o.pitch, 95, 14), roll = S('roll', o.roll, 80, 12), br = o.breath;
    p.g.position.y = p.base.y + p.y; p.torso.scale.set(1 - st * 0.5 + br, 1 + st + br * 0.5, 1 - st * 0.4 + br * 1.6); p.torso.rotation.set(bow, yaw * 0.16, -lean + roll * 0.08); p.head.rotation.set(pitch - bow * 0.7, yaw * 0.9, -roll); p.head.scale.set(1 / p.torso.scale.x, 1 / p.torso.scale.y, 1 / p.torso.scale.z); p.head.position.z = (p.dog ? 0.14 : 0.1) + clamp(pitch, -0.3, 0.5) * 0.12;
    p.legs.forEach((l, i) => { const a = S('leg' + i, o.leg[i], 120, 15), b = S('elb' + i, o.elbow[i], 130, 15); l.sh.rotation.set(-a, 0, l.tilt * (1 - clamp(a))); l.el.rotation.x = -b; l.sh.position.x = l.x + lean * 0.12; });
    const nk = S('nose', o.nose, 400, 24); p.nose.scale.setScalar(nk);
    // ears hang and swing from how the head actually moved
    const hv = p.S.roll.v * 0.09 + p.S.yaw.v * 0.05, up = p.vy * 0.09 - p.S.pitch.v * 0.05; p.ears.forEach((q, i) => { const s = i ? 1 : -1, tw = p.twitch > 0 && (i ? 1 : 0) === (p.side > 0 ? 1 : 0) ? Math.sin(p.twitch * 22) * 0.24 * p.twitch : 0;
      if (p.dog) { const z = S('ea' + i, s * (0.2 + o.ear * 0.5 - up + L * 0.1) + hv + roll * 0.55, 70, 6.5); q.e.rotation.set(-0.05, 0, z + tw); q.lo.rotation.z = S('eb' + i, (z - s * 0.2) * 0.7 + hv * 1.4, 55, 5) - s * 0.1; } else { q.e.rotation.set(S('ex' + i, -0.05 + o.ear * 0.35 - (stroked ? 0.35 : 0), 160, 14), S('ey' + i, clamp(gx * 0.25, -0.3, 0.3), 90, 12), S('ea' + i, -s * (0.28 - o.ear * 0.15 + (stroked ? 0.22 : 0)) + hv * 0.4, 170, 13) + tw); } });
    p.tag.rotation.z = S('tag', -lean * 2 - p.S.yaw.v * 0.12, 60, 4);
    if (p.dog) { const jw = S('jaw', o.jaw, 200, 20), tg = S('tng', o.tongue, 120, 13); p.jaw.rotation.x = clamp(jw, 0, 1.6) * 0.34; p.jaw.position.y = 0.2 - clamp(jw, 0, 1.6) * 0.035; { const on = tg > 0.06 ? 1 : 0; p.tongue.scale.set(on, on * clamp(tg, 0.05, 1.25), on); } p.tongue.rotation.x = 0.2 + Math.sin(view.T * 15) * 0.07 * tg; p.tongue.rotation.z = -roll * 0.6; p.blush.scale.setScalar(1); p.brows.forEach((b, i) => { b.position.y = 0.69 + S('brow', o.brow * 0.05 + (happy ? 0.035 : 0) + (mine ? 0.045 : 0), 120, 14); b.rotation.z = (i ? -1 : 1) * 0.12; }); }
    else { p.muzzle.scale.set(1 + (nk - 1) * 0.6, 2 - nk, 1); p.whisk.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (Math.sin(view.T * 1.3 + i) * 0.03 + (happy ? 0.12 : 0) + p.twitch * Math.sin(view.T * 40) * 0.05); }); }
    // tails: the wave starts at the root and travels out. A dog wags from the hips, a cat curls and flicks the tip
    const ex = clamp(L * 1.1 + (fly ? 0.9 : 0) + o.wag * 0.5 + (near ? 0.3 : 0.1), 0, 1.7); p.wag += dt * (p.dog ? 5 + ex * 8 : 1.3 + ex * 0.9); if (p.dog) { const w = S('wg', 0.16 + ex * 0.22, 30, 9); p.tail.forEach((q, i) => { q.rotation.set(i ? 0.2 : -0.75, 0, Math.sin(p.wag - i * 0.55) * w * (i ? 0.75 : 1.5)); }); p.torso.rotation.y += Math.sin(p.wag) * w * 0.12; p.g.rotation.z = Math.sin(p.wag) * w * 0.035; }
    else { const flick = Math.max(0, Math.sin(view.T * 0.9 + 1)) ** 14; p.tail.forEach((q, i) => { q.rotation.set(i ? 0.05 : -0.25, 0, (i ? -0.1 + i * 0.045 : -1.15) + Math.sin(p.wag - i * 0.5) * (0.05 + i * 0.012) + (i > 5 ? Math.sin(view.T * 14 - i) * flick * 0.35 : 0) + (stroked && i ? 0.05 : 0)); }); }
  });
  for (let i = hearts.length - 1; i >= 0; i--) { const h = hearts[i]; h.l -= dt; h.m.position.y += h.v * dt; h.m.quaternion.copy(camera.quaternion); h.m.scale.setScalar(Math.max(0, Math.min(1, h.l * 1.8))); if (h.l <= 0) { scene.remove(h.m); hearts.splice(i, 1); } }
  for (let i = treats.length - 1; i >= 0; i--) { const q = treats[i]; q.t += dt * 1.05; const u = Math.min(1, q.t); q.p.mouth.getWorldPosition(_q); q.g.position.lerpVectors(q.from, _q, u); q.g.position.y += Math.sin(u * Math.PI) * 1.25; q.g.rotation.set(view.T * 6, view.T * 4, 0); if (u > 0.68 && !q.h) { q.h = 1; if (!reduce) { q.p.vy = 3.6; q.p.y = 0.001; } } if (u >= 1) { scene.remove(q.g); treats.splice(i, 1); q.p.chew = 1.9; q.p.love = 1.2; for (let k = 0; k < 4; k++) setTimeout(() => puffHeart(q.p), 350 + k * 180); window.pupSound?.('pop', 1.3); } }
}

