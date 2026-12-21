// Pupland fair: a small night fairground built in code (three.js), toured by scroll.
// Scroll architecture follows Motion Lab: one tall section + sticky stage, one rAF loop
// that polls a smoothed scrollY, progress 0..1 mapped onto camera keyframes with hold zones.
import * as THREE from 'three';
import Lenis from 'lenis';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const $ = (s) => document.querySelector(s);
const FX = window.SakugaFX;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const ease = (t) => 1 - Math.pow(1 - t, 3);
const TAU = Math.PI * 2;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ── palette: the brand cyan and pink, on night ink ─────────────────────────
const COL = {
  cyan: '#81d8d0', cyanD: '#3fa89f', cyanDD: '#236b66', pink: '#ff5c9f', pinkD: '#c9206b',
  cream: '#f3edef', ink: '#0d0a11', plaza: '#4a3f55', grass: '#27504a', wood: '#5a3048',
  gold: '#ffd08a', plum: '#ff5c9f', navy: '#81d8d0', slate: '#8b8195', sky: '#81d8d0', blush: '#ff5c9f',
};

// ── stalls (order = tour order) ────────────────────────────────────────────
// `at` is the place on the ring, in fifths of a turn: whole numbers are the original five, halves are the gaps between them
export const STALLS = [
  { id: 'arcade', at: 0 }, { id: 'balloon', at: 0.5 }, { id: 'range', at: 1 }, { id: 'floss', at: 1.5 }, { id: 'quotes', at: 2 }, { id: 'stats', at: 3 }, { id: 'pets', at: 3.5 }, { id: 'cinema', at: 4 },
  { id: 'wrapped' }, // the big top, in the middle: always last
];
const ST = (id) => STALLS.find((s) => s.id === id), RINGED = STALLS.slice(0, -1);
const RING = 15, FACE = 13.2, BIG = 4.2; // stall ring radius, stall facade radius, big top radius
const ang = (i) => -Math.PI / 2 + i * (TAU / 5); // five stalls round the plaza
const dir = (a) => new THREE.Vector3(Math.cos(a), 0, Math.sin(a));

// ── renderer ───────────────────────────────────────────────────────────────
const canvas = $('#fair');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0d0a11, 60, 220);
const camera = new THREE.PerspectiveCamera(40, 1, 0.3, 700);

const skyC = document.createElement('canvas'); skyC.width = 4; skyC.height = 256; const skyT = new THREE.CanvasTexture(skyC); skyT.colorSpace = THREE.SRGBColorSpace; scene.background = skyT;
const hemi = new THREE.HemisphereLight(0xf3edef, 0xff5c9f, 2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1.5); sun.position.set(-20, 46, 26); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 10, far: 120 }); sun.shadow.radius = 4; sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.06;
scene.add(sun);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;

// ── texture helpers ────────────────────────────────────────────────────────
const painted = []; // every canvas texture, so signs can be repainted once the web fonts arrive
const tex = (w, h, draw, rep) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); painted.push({ c, draw, t }); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
};
const stripes = (a, b, n) => tex(512, 8, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect(i * w / n, 0, w / n + 1, h); } });
const scallops = (a, b, n) => tex(1024, 64, (g, w, h) => { const s = w / n; for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s + s, 0); g.lineTo(i * s + s, h * 0.35); g.arc(i * s + s / 2, h * 0.35, s / 2, 0, Math.PI); g.closePath(); g.fill(); } });
const FONT = '"Grenze Gotisch", Georgia, serif';
// a painted sign board: real words, so nothing on the fair reads as gibberish
const sign = (text, { w = 1024, h = 256, bg = COL.ink, fg = COL.cream, edge = COL.cyan, font = FONT, size = 150, weight = 800, sub, bulbs } = {}) => tex(w, h, (g) => {
  g.fillStyle = bg; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 28); g.fill();
  g.lineWidth = 8; g.strokeStyle = edge; g.stroke();
  if (bulbs) { g.fillStyle = COL.gold; for (let x = 40; x < w - 30; x += 46) { g.beginPath(); g.arc(x, 26, 9, 0, TAU); g.fill(); g.beginPath(); g.arc(x, h - 26, 9, 0, TAU); g.fill(); } }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${weight} ${size}px ${font}`;
  g.fillText(text, w / 2, sub ? h * 0.42 : h / 2 + 4, w - 80);
  if (sub) { g.font = `500 ${Math.round(size * 0.32)}px ${FONT}`; g.fillStyle = edge; g.fillText(sub, w / 2, h * 0.76, w - 80); }
});

const M = {}; // shared materials
const toonRamp = (() => { const t = new THREE.DataTexture(new Uint8Array([120, 190, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const lam = (color, o = {}) => new THREE.MeshToonMaterial({ color, gradientMap: toonRamp, ...o });
M.cream = lam(COL.cream); M.ink = lam(COL.slate); M.wood = lam(COL.wood); M.cyan = lam(COL.cyan); M.pink = lam(COL.pink);
M.dark = new THREE.MeshBasicMaterial({ color: '#241a2e' });
M.glowC = new THREE.MeshBasicMaterial({ color: COL.cyan }); M.glowP = new THREE.MeshBasicMaterial({ color: COL.pink }); M.glowG = new THREE.MeshBasicMaterial({ color: COL.gold });

// ── light bulbs: one instanced mesh for the bulbs, one Points layer for their halos ──
const bulbs = []; // {p:Vector3, c:Color, ph:number}
const pennants = []; const PEN_COLS = ['#ff5c9f', '#81d8d0', '#ffd08a', '#f3edef', '#b89be6'].map((c) => new THREE.Color(c));
const BULB_COLS = [new THREE.Color(COL.gold), new THREE.Color(COL.pink), new THREE.Color(COL.cyan), new THREE.Color(COL.cream)];
const addBulb = (p, ci) => bulbs.push({ p: p.clone(), c: BULB_COLS[ci % 4], ph: Math.random() * TAU });
const catenary = (a, b, n, sag, ci0 = 0, parent = null) => { // a string of bulbs hanging between two points
  const pts = [];
  const side = new THREE.Vector3().subVectors(b, a).setY(0).normalize(), nrm = new THREE.Vector3(-side.z, 0, side.x);
  for (let i = 1; i < n; i++) { const t = i / n, p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * sag; pts.push(p); pennants.push({ p, nrm, c: PEN_COLS[(ci0 + i) % PEN_COLS.length] }); }
  const geo = new THREE.BufferGeometry().setFromPoints([a, ...pts, b]);
  (parent || scene).add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x4a3f57 })));
};
const halo = tex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });

// ── the ground ─────────────────────────────────────────────────────────────
{
  const ground = new THREE.Mesh(new THREE.CircleGeometry(160, 64), lam(COL.grass)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  // plaza paving: concentric rings, drawn once
  const paving = tex(2048, 2048, (g, w) => {
    g.setTransform(2, 0, 0, 2, 0, 0); w /= 2; g.fillStyle = '#1d1624'; g.fillRect(0, 0, w, w); const c = w / 2;
    for (let r = 26, k = 0; r < c; r += 25, k++) { const n = Math.max(8, Math.round(r * TAU / 46)); for (let i = 0; i < n; i++) { const a = (i + (k % 2) / 2) / n * TAU, v = Math.sin(i * 12.9 + k * 78.2) * 43758.5, q = v - Math.floor(v); g.strokeStyle = `hsl(${282 + q * 18} 14% ${23 + q * 9}%)`; g.lineWidth = 22; g.beginPath(); g.arc(c, c, r, a + 1.6 / r, a + TAU / n - 1.6 / r); g.stroke(); } }
    for (let i = 0; i < 96; i++) for (let k = 0; k < 2; k++) { g.strokeStyle = (i + k) % 2 ? COL.cream : COL.ink; g.lineWidth = 11; g.beginPath(); g.arc(c, c, c - 34 - k * 11, i / 96 * TAU, (i + 1) / 96 * TAU + 0.002); g.stroke(); } // checkerboard kerb
    // a cyan compass ring at the edge: the fair's own mark, reads from the top view
    g.strokeStyle = COL.cyanD; g.lineWidth = 10; g.beginPath(); g.arc(c, c, c - 14, 0, TAU); g.stroke();
  });
  const plaza = new THREE.Mesh(new THREE.CircleGeometry(RING + 3.2, 96), lam(0xffffff, { map: paving })); plaza.receiveShadow = true; plaza.rotation.x = -Math.PI / 2; plaza.position.y = 0.02; scene.add(plaza);
  // paths leaving the plaza in the gaps between stalls
  for (let i = 0; i < 5; i++) {
    const a = ang(i) + TAU / 10, p = new THREE.Mesh(new THREE.PlaneGeometry(3, 40), lam(COL.plaza));
    p.rotation.x = -Math.PI / 2; p.rotation.z = -a - Math.PI / 2; const d = dir(a).multiplyScalar(RING + 3 + 20); p.position.set(d.x, 0.015, d.z); scene.add(p);
  }
  // a low picket fence round the fair
  const post = new THREE.CylinderGeometry(0.08, 0.08, 1, 6), fence = new THREE.InstancedMesh(post, M.cream, 120), m4 = new THREE.Matrix4();
  for (let i = 0; i < 120; i++) { const a = i / 120 * TAU; m4.makeTranslation(Math.cos(a) * 24, 0.5, Math.sin(a) * 24); fence.setMatrixAt(i, m4); }
  scene.add(fence);
  const rail = new THREE.Mesh(new THREE.TorusGeometry(24, 0.05, 4, 160), M.cream); rail.rotation.x = Math.PI / 2; rail.position.y = 0.8; scene.add(rail);
  // trees: soft cones outside the fence
  const puff = new THREE.SphereGeometry(1, 11, 8), N = 80;
  const trees = new THREE.InstancedMesh(puff, lam('#ffffff'), N * 3), trunk = new THREE.CylinderGeometry(0.2, 0.26, 1, 8), trunks = new THREE.InstancedMesh(trunk, M.wood, N);
  const greens = ['#24544f', '#2f6b64', '#3f8f88', '#c9206b', '#3a2440'].map((c) => new THREE.Color(c));
  const rnd = (s) => { const x = Math.sin(s * 999.13) * 43758.5453; return x - Math.floor(x); };
  let k = 0;
  // every tree keeps its distance from the others, from the ferris wheel and from the paths, so nothing grows through anything
  const spots = [], wheelAt = dir(ang(0.5)).multiplyScalar(27.8), clear = (x, z, s) => Math.hypot(x - wheelAt.x, z - wheelAt.z) > 9.5 + s * 1.8 && ![0, 1, 2, 3, 4].some((q) => { const d = dir(ang(q) + TAU / 10); return x * d.x + z * d.z > 0 && Math.abs(x * d.z - z * d.x) < 2.6 + s * 1.8; }) && spots.every((o) => Math.hypot(x - o.x, z - o.z) > (s + o.s) * 2.1 + 0.8);
  for (let t = 0; t < 4000 && spots.length < N; t++) { const a = rnd(t + 1) * TAU, r = 28 + rnd(t + 0.37) * 42, s = 0.8 + rnd(t + 0.71) * 0.7, x = Math.cos(a) * r, z = Math.sin(a) * r; if (clear(x, z, s)) spots.push({ x, z, s }); }
  trees.count = spots.length * 3; trunks.count = spots.length;
  for (let i = 0; i < spots.length; i++) {
    const { x, z, s } = spots[i], col = greens[i % 7 === 0 ? 3 : i % 5];
    [[0, 2.4, 0, 1.3], [-0.7, 1.9, 0.3, 0.95], [0.75, 2.0, -0.2, 1.0]].forEach(([dx, dy, dz, rr]) => { m4.compose(new THREE.Vector3(x + dx * s, dy * s + 0.6, z + dz * s), new THREE.Quaternion(), new THREE.Vector3(rr * s, rr * s * 0.92, rr * s)); trees.setMatrixAt(k, m4); trees.setColorAt(k++, col); });
    m4.compose(new THREE.Vector3(x, 0.8 * s + 0.35, z), new THREE.Quaternion(), new THREE.Vector3(s, 1.6 * s + 0.7, s)); trunks.setMatrixAt(i, m4);
  }
  trees.castShadow = true; scene.add(trees, trunks);
}

// ── the big top (centre) ───────────────────────────────────────────────────
const hit = []; // meshes you can click, each tagged with userData.stall
const tagAll = (obj, id) => obj.traverse((o) => { if (o.isMesh) { o.userData.stall = id; hit.push(o); } });
const BIGTOP_A = ang(4) + TAU / 10; // the entrance faces the gap between cinema and arcade
{
  const g = new THREE.Group();
  const side = stripes(COL.pink, COL.cream, 28); side.wrapS = THREE.RepeatWrapping;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(BIG, BIG, 3.4, 56, 1, true), lam(0xffffff, { map: side, side: THREE.DoubleSide })); body.position.y = 1.7; g.add(body);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(BIG + 0.5, 4, 56, 1, true), lam(0xffffff, { map: stripes(COL.pink, COL.cream, 28), side: THREE.DoubleSide })); roof.position.y = 3.4 + 2; g.add(roof);
  const val = new THREE.Mesh(new THREE.CylinderGeometry(BIG + 0.52, BIG + 0.52, 0.6, 56, 1, true), lam(0xffffff, { map: scallops(COL.cyan, COL.cream, 28), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })); val.position.y = 3.1; g.add(val);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.6), M.cream); pole.position.y = 7.9; g.add(pole);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.6), new THREE.MeshLambertMaterial({ color: COL.cyan, side: THREE.DoubleSide })); flag.position.set(0.5, 8.4, 0); g.add(flag); g.userData.flag = flag;
  // the entrance: a dark doorway, tied-back flaps and a banner with the room's name
  const door = new THREE.Group(); door.position.copy(dir(BIGTOP_A).multiplyScalar(BIG + 0.02)); door.lookAt(dir(BIGTOP_A).multiplyScalar(20));
  const shape = new THREE.Shape(); shape.moveTo(-1.1, 0); shape.lineTo(-1.1, 1.7); shape.quadraticCurveTo(0, 3.1, 1.1, 1.7); shape.lineTo(1.1, 0); shape.lineTo(-1.1, 0);
  const hole = new THREE.Mesh(new THREE.ShapeGeometry(shape), M.dark); door.add(hole);
  const glow = tex(256, 256, (c) => { const r = c.createRadialGradient(128, 190, 0, 128, 190, 150); r.addColorStop(0, 'rgba(255,217,138,.95)'); r.addColorStop(0.5, 'rgba(255,143,184,.45)'); r.addColorStop(1, 'rgba(255,143,184,0)'); c.fillStyle = r; c.fillRect(0, 0, 256, 256); });
  const warm = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ map: glow, transparent: true, depthWrite: false })); warm.position.z = 0.005;
  { const uv = warm.geometry.attributes.uv, pos = warm.geometry.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (pos.getX(i) + 1.1) / 2.2, pos.getY(i) / 2.6); }
  door.add(warm);
  [-1, 1].forEach((s) => { const f = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0, 2.7), new THREE.Vector2(-0.6 * s, 0)].map((v) => new THREE.Vector2(v.x, v.y)))), M.cream); f.position.set(1.15 * s, 0, 0.01); door.add(f); });
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.78), new THREE.MeshBasicMaterial({ map: sign('Pup Wrapped', { edge: COL.pink, size: 150 }), transparent: true })); ban.position.set(0, 2.95, 0.85); door.add(ban);
  g.add(door);
  tagAll(g, 'wrapped'); g.traverse((o) => { if (o.isMesh && o !== warm) o.castShadow = true; }); scene.add(g); ST('wrapped').group = g;
  ST('wrapped').front = dir(BIGTOP_A).multiplyScalar(BIG); ST('wrapped').a = BIGTOP_A;
  // bulbs round the roof edge
  for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; addBulb(new THREE.Vector3(Math.cos(a) * (BIG + 0.55), 3.42, Math.sin(a) * (BIG + 0.55)), i); }
}

// ── pups: little chibi dogs that wander the plaza (and sit on the range counter as prizes) ──
// Each pup is ONE merged low-poly mesh with vertex colours (was 17 meshes), cached per colour pair,
// plus a separate tail so it can wag. Walking pups use a soft blob shadow, not the shadow map.
const pupCache = new Map(), pupMat = lam(0xffffff, { vertexColors: true });
const blobGeo = new THREE.CircleGeometry(0.42, 20), blobMat = new THREE.MeshBasicMaterial({ color: '#0d0a11', transparent: true, opacity: 0.14, depthWrite: false });
function pupGeometry(col, ear, cat) {
  const key = col + ear + (cat ? 'cat' : ''); if (pupCache.has(key)) return pupCache.get(key);
  const parts = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
  const sp = (r, color, x, y, z, sx = 1, sy = 1, sz = 1, rz = 0, seg = 12) => {
    const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 3)); q.setFromEuler(new THREE.Euler(0, 0, rz)); m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz)); g.applyMatrix4(m4);
    c.set(color); const n = g.attributes.position.count, arr = new Float32Array(n * 3); for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); parts.push(g);
  };
  sp(0.3, col, 0, 0.34, -0.02, 1.05, 0.9, 1.25, 0, 14); sp(0.27, col, 0, 0.7, 0.26, 1, 1, 1, 0, 14);
  sp(0.11, '#ffffff', 0, 0.63, 0.5, 1.1, 0.8, 0.9); sp(0.04, '#2a2433', 0, 0.67, 0.6, 1, 1, 1, 0, 8);
  [-1, 1].forEach((s2) => { sp(0.035, '#2a2433', s2 * 0.1, 0.75, 0.49, 1, 1, 1, 0, 8); sp(0.04, '#ffb3cf', s2 * 0.17, 0.65, 0.45, 1, 0.6, 0.5, 0, 8); if (cat) { sp(0.1, ear, s2 * 0.16, 0.95, 0.24, 0.62, 1.5, 0.45, -s2 * 0.3, 8); } else sp(0.1, ear, s2 * 0.22, 0.76, 0.2, 0.55, 1.35, 0.6, s2 * 0.55, 10); [0.18, -0.2].forEach((z) => sp(0.075, col, s2 * 0.15, 0.08, z, 1, 0.8, 1.2, 0, 8)); });
  const g = mergeGeometries(parts); parts.forEach((p) => p.dispose()); pupCache.set(key, g); return g;
}
function makePup(col = '#f3edef', ear = '#e59a4b', scale = 1, cast = false, cat = false) {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  const body = new THREE.Mesh(pupGeometry(col, ear, cat), pupMat); body.userData.ink = true; body.castShadow = cast; inner.add(body);
  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), lam(ear)); tail.position.set(0, 0.5, -0.4); if (cat) { tail.scale.set(0.6, 3.2, 0.6); tail.position.y = 0.66; } else tail.scale.set(1, 1, 1.4); inner.add(tail);
  if (!cast) { const blob = new THREE.Mesh(blobGeo, blobMat); blob.rotation.x = -Math.PI / 2; blob.position.y = 0.02; blob.scale.set(0.9, 1.15, 1); g.add(blob); }
  g.userData.tail = tail; g.userData.inner = inner; g.scale.setScalar(scale);
  return g;
}

// ── the five stalls ────────────────────────────────────────────────────────
const box = (w, h, d, m) => new THREE.Mesh(Array.isArray(m) ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, Math.min(0.14, Math.min(w, h, d) * 0.32)), m);
const at = (o, x, y, z) => (o.position.set(x, y, z), o);
const signPlane = (t, w, h) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
// the frame both new stands share, cut from the same cloth as the shooting range: back wall, four posts, counter, awning, sign, bulbs
function stand(g, a, b, name, edge) {
  g.add(at(box(5, 3, 0.25, lam('#2a1f33')), 0, 1.5, -1.5)); [[-2.4, -1.3], [2.4, -1.3], [-2.4, 1.5], [2.4, 1.5]].forEach(([x, z]) => g.add(at(box(0.2, 3.2, 0.2, M.cream), x, 1.6, z)));
  const st = stripes(a, b, 12), trim = lam(a), aw = at(box(5.6, 0.12, 3.5, [trim, trim, lam(0xffffff, { map: st }), trim, trim, trim]), 0, 3.35, 0.15); aw.rotation.x = 0.17; g.add(aw);
  g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.5), lam(0xffffff, { map: scallops(a, b, 12), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })), 0, 2.84, 1.89));
  const chk = tex(512, 96, (c) => { for (let y = 0; y < 3; y++) for (let x = 0; x < 16; x++) { c.fillStyle = (x + y) % 2 ? a : b; c.fillRect(x * 32, y * 32, 32, 32); } }), sideM = lam('#1b1621');
  g.add(at(box(5, 1.08, 0.8, [sideM, sideM, sideM, sideM, lam(0xffffff, { map: chk }), sideM]), 0, 0.54, 1.2)); g.add(at(box(5.15, 0.12, 0.95, M.cream), 0, 1.14, 1.2));
  g.add(at(box(3.9, 1.06, 0.14, lam(edge)), 0, 4.02, 1.5)); g.add(at(signPlane(sign(name, { edge, size: 165 }), 3.8, 0.95), 0, 4.02, 1.58));
  for (let i = 0; i <= 12; i++) addBulb(g.localToWorld(new THREE.Vector3(-2.75 + i * 5.5 / 12, 2.56, 1.95)), i);
}
// a few parts for the pets and their yard: many small coloured shapes merged into one mesh
const vec = (x, y, z) => new THREE.Vector3(x, y, z), solidM = lam(0xffffff, { vertexColors: true }), glowM = new THREE.MeshBasicMaterial({ vertexColors: true });
const G = {
  box: (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl: (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n), ball: (r, n = 16) => new THREE.SphereGeometry(r, n, Math.max(6, Math.round(n * 0.7))),
  cone: (r, h, n = 20) => new THREE.ConeGeometry(r, h, n), tor: (r, t, n = 32, arc = TAU) => new THREE.TorusGeometry(r, t, 8, n, arc),
  tube: (pts, r, n = 20) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => vec(...p))), n, r, 8),
};
const heartShape = (s = 1) => { const h = new THREE.Shape(); h.moveTo(0, -0.95 * s); h.bezierCurveTo(-1.5 * s, 0.1 * s, -0.85 * s, 1.05 * s, 0, 0.42 * s); h.bezierCurveTo(0.85 * s, 1.05 * s, 1.5 * s, 0.1 * s, 0, -0.95 * s); return h; };
const _c = new THREE.Color();
function paintGeo(g, color) { const n = g.attributes.position.count, a = new Float32Array(n * 3); if (typeof color === 'function') { const p = g.attributes.position; for (let i = 0; i < n; i++) { _c.set(color(p.getX(i), p.getY(i), p.getZ(i))); a.set([_c.r, _c.g, _c.b], i * 3); } } else { _c.set(color); for (let i = 0; i < n; i++) a.set([_c.r, _c.g, _c.b], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }
class Batch {
  constructor() { this.s = []; this.g = []; }
  add(list, geo, color, x = 0, y = 0, z = 0, r = [0, 0, 0], s = [1, 1, 1]) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone(); g.deleteAttribute('uv'); paintGeo(g, color);
    g.applyMatrix4(new THREE.Matrix4().compose(vec(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), vec(...(typeof s === 'number' ? [s, s, s] : s)))); list.push(g); return this;
  }
  solid(...a) { return this.add(this.s, ...a); } glow(...a) { return this.add(this.g, ...a); }
  into(group, cast = true) {
    if (this.s.length) { const m = new THREE.Mesh(mergeGeometries(this.s), solidM); m.castShadow = cast; m.receiveShadow = true; m.userData.ink = true; group.add(m); }
    if (this.g.length) { const m = new THREE.Mesh(mergeGeometries(this.g), glowM); m.userData.noInk = true; group.add(m); }
    return group;
  }
}
const builders = {
  pets(o) { // a fenced yard for Gatsby and Tony, with the message wall standing at the back
    const g = new THREE.Group(), b = new Batch(); g.scale.setScalar(0.8); g.userData.dyn = true; o.add(g);
    b.solid(G.cyl(4.6, 4.7, 0.14, 56), '#33524b', 0, 0.07, 0); b.solid(G.cyl(2.5, 2.5, 0.04, 40), COL.ink, 0, 0.17, 0.9); b.solid(new THREE.RingGeometry(2.1, 2.35, 40), COL.pink, 0, 0.195, 0.9, [-Math.PI / 2, 0, 0]);
    for (let i = 0; i < 34; i++) { const a = Math.PI / 2 + 0.62 + i / 33 * (TAU - 1.24), x = Math.cos(a) * 4.5, z = Math.sin(a) * 4.5; b.solid(G.box(0.2, 0.8, 0.07), i % 2 ? COL.cream : COL.ink, x, 0.5, z, [0, Math.PI / 2 - a, 0]); b.solid(new THREE.ConeGeometry(0.14, 0.16, 4), i % 2 ? COL.cream : COL.ink, x, 0.98, z, [0, Math.PI / 4 + Math.PI / 2 - a, 0]); }
    // Gatsby's house
    b.solid(G.box(1.9, 1.3, 1.5), COL.pinkD, -3.0, 0.8, -1.3); [-1, 1].forEach((s) => b.solid(G.box(1.45, 0.12, 1.9), COL.ink, -3.0 + s * 0.52, 1.82, -1.25, [0, 0, -s * 0.75])); const ds = new THREE.Shape(); ds.moveTo(-0.46, 0); ds.lineTo(-0.46, 0.5); ds.absarc(0, 0.5, 0.46, Math.PI, 0, true); ds.lineTo(0.46, 0); b.solid(new THREE.ShapeGeometry(ds), COL.ink, -3.0, 0.16, -0.54);
    // Tony's tower
    b.solid(G.cyl(0.8, 0.85, 0.2, 28), COL.ink, 3.0, 0.24, -1.4); b.solid(G.cyl(0.16, 0.16, 1.5, 14), '#c7a98a', 3.0, 1.0, -1.4); b.solid(G.cyl(0.68, 0.68, 0.16, 28), COL.cyan, 3.0, 1.8, -1.4); b.solid(G.cyl(0.01, 0.01, 0.5, 4), COL.cream, 2.5, 1.5, -1.2); b.solid(G.ball(0.11, 10), COL.pink, 2.5, 1.2, -1.2);
    [[-1.45, 2.35, COL.cyan], [1.45, 2.35, COL.pink]].forEach(([x, z, c]) => { b.solid(G.cyl(0.26, 0.34, 0.18, 22), c, x, 0.26, z); b.solid(new THREE.CircleGeometry(0.22, 20), '#5a3048', x, 0.352, z, [-Math.PI / 2, 0, 0]); });
    // the message wall: two posts, a pink frame and real notes, repainted whenever someone pins one up
    [-3.05, 3.05].forEach((x) => { b.solid(G.box(0.3, 5.4, 0.3), '#2f2738', x, 2.7, -3.2); b.solid(G.ball(0.24, 14), COL.pink, x, 5.5, -3.2); }); b.solid(G.box(6.5, 3.5, 0.24), COL.pink, 0, 3.45, -3.2); b.into(g);
    const PAPER = { pink: '#ff9cc4', teal: '#9fe6df', bone: '#f3edef', gold: '#ffd08a' }, W = window.PupWall, face = tex(1240, 640, (c, w, h) => {
      c.fillStyle = '#17121c'; c.fillRect(0, 0, w, h); c.fillStyle = COL.pink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `800 92px ${FONT}`; c.fillText('Message wall', w / 2, 62); const ns = W?.latest() || [], n = Math.max(ns.length, 6);
      for (let i = 0; i < Math.min(n, 7); i++) { const o = ns[i], col = i % 4, row = Math.floor(i / 4), pw = 268, ph = 226, x = 44 + pw / 2 + col * 294 + (row ? 146 : 0), y = 128 + ph / 2 + row * 250; c.save(); c.translate(x, y); c.rotate([-0.035, 0.03, -0.015, 0.04, 0.025, -0.04, 0.02][i]); c.globalAlpha = o ? 1 : 0.16; c.fillStyle = PAPER[o?.colour] || PAPER[['pink', 'teal', 'bone', 'gold'][i % 4]]; c.fillRect(-pw / 2, -ph / 2, pw, ph); c.globalAlpha = 1;
        if (o) { c.fillStyle = COL.ink; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.font = '700 27px Barlow, sans-serif'; const ls = ['']; o.text.replace(/\s+/g, ' ').split(' ').forEach((q) => { const t = (ls.at(-1) + ' ' + q).trim(); if (c.measureText(t).width > pw - 34 && ls.at(-1)) ls.push(q); else ls[ls.length - 1] = t; }); ls.slice(0, 5).forEach((t, k) => c.fillText(k === 4 && ls.length > 5 ? t + '…' : t, -pw / 2 + 17, -ph / 2 + 52 + k * 31, pw - 34)); c.font = '700 22px Barlow, sans-serif'; c.fillStyle = 'rgba(13,10,17,.66)'; c.fillText(o.name, -pw / 2 + 17, ph / 2 - 16, pw - 34); }
        c.fillStyle = COL.pinkD; c.beginPath(); c.arc(0, -ph / 2 + 10, 9, 0, TAU); c.fill(); c.restore(); } });
    W?.on(() => { const q = painted.find((x) => x.t === face), c = q.c.getContext('2d'); q.draw(c, q.c.width, q.c.height); face.needsUpdate = true; });
    const pl = at(signPlane(face, 6.2, 3.2), 0, 3.45, -3.07); pl.userData.wall = true; g.add(pl); o.updateMatrixWorld(true);
    for (let i = 0; i <= 12; i++) addBulb(g.localToWorld(vec(-3.2 + i * 6.4 / 12, 5.28, -3.05)), i * 2 + 1); for (let i = 1; i < 8; i++) [-3.3, 3.3].forEach((x) => addBulb(g.localToWorld(vec(x, 1.7 + i * 0.44, -3.05)), i));
    o.userData.yard = g;
  },
  arcade(g) { // a small hall with cyan neon edges and three lit cabinets inside
    g.add(at(box(5.4, 3.6, 4, lam(COL.navy)), 0, 1.8, -0.4));
    const top = tex(256, 256, (c) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? COL.pink : COL.navy; c.fillRect(x * 32, y * 32, 32, 32); } });
    const roof = at(box(5.6, 0.25, 4.2, [M.pink, M.pink, lam(0xffffff, { map: top }), M.pink, M.pink, M.pink]), 0, 3.72, -0.4); g.add(roof);
    [[-2.7, 1.8, 1.6, 0.08, 3.6, 0.08], [2.7, 1.8, 1.6, 0.08, 3.6, 0.08], [0, 3.6, 1.62, 5.5, 0.08, 0.08], [0, 0.06, 1.62, 5.5, 0.08, 0.08]].forEach(([x, y, z, w, h, d]) => g.add(at(box(w, h, d, M.glowC), x, y, z)));
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.3), M.dark), 0, 1.15, 1.605));
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshBasicMaterial({ color: '#ff5c9f' })), 0, 0.25, 1.607));
    [[-0.75, COL.cyan], [0, COL.pink], [0.75, COL.cyan]].forEach(([x, c]) => { g.add(at(box(0.56, 1.6, 0.12, lam('#ffffff')), x, 0.8, 1.68)); g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.36), new THREE.MeshBasicMaterial({ color: c })), x, 1.3, 1.745)); g.add(at(box(0.5, 0.06, 0.2, M.ink), x, 0.98, 1.8)); });
    g.add(at(signPlane(sign('ARCADE', { size: 190, fg: COL.pink, edge: COL.cyan }), 3.8, 0.95), 0, 2.95, 1.63));
    for (let i = 0; i <= 12; i++) addBulb(g.localToWorld(new THREE.Vector3(-2.6 + i * 5.2 / 12, 3.85, 1.7)), i * 2 + 1);
  },
  range(g) { // a booth with a striped awning, a counter and three rows of ducks
    const back = at(box(5.4, 3.2, 0.3, lam('#a8e8e1')), 0, 1.6, -1.6); g.add(back);
    [-2.7, 2.7].forEach((x) => g.add(at(box(0.3, 3.2, 3.4, lam(COL.cream)), x, 1.6, 0)));
    const st = stripes(COL.pink, COL.cream, 14), aw = at(box(5.9, 0.12, 2.6, [M.pink, M.pink, lam(0xffffff, { map: st }), lam(0xffffff, { map: st }), M.pink, M.pink]), 0, 3.4, 1.0); aw.rotation.x = 0.32; g.add(aw);
    const vf = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 0.5), lam(0xffffff, { map: scallops(COL.pink, COL.cream, 14), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })); at(vf, 0, 2.75, 2.25); g.add(vf);
    g.add(at(box(5.4, 1.1, 0.7, lam(COL.cream)), 0, 0.55, 1.6)); g.add(at(box(5.5, 0.1, 0.8, M.pink), 0, 1.12, 1.6));
    const duckM = new THREE.MeshBasicMaterial({ color: '#ffd08a' }), beakM = new THREE.MeshBasicMaterial({ color: '#e59a4b' });
    [1.42, 1.98].forEach((y, r) => { g.add(at(box(5, 0.06, 0.2, M.cream), 0, y - 0.2, -1.4)); for (let i = 0; i < 6; i++) { const d = new THREE.Group(); d.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), duckM), 0, 0, 0)); d.children[0].scale.set(1.3, 0.85, 0.6); d.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), duckM), 0.14 * (r ? -1 : 1), 0.16, 0)); d.add(at(box(0.1, 0.05, 0.05, beakM), 0.25 * (r ? -1 : 1), 0.16, 0)); at(d, -2 + i * 0.8, y, -1.35); d.userData.duck = { r, i, y }; g.add(d); } });
    const tg = tex(128, 128, (c) => { ['#f3edef', '#ff5c9f', '#f3edef', '#ff5c9f'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(64, 64, 60 - i * 15, 0, TAU); c.fill(); }); });
    [-1.6, 0, 1.6].forEach((x) => g.add(at(new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshBasicMaterial({ map: tg })), x, 2.42, -1.44)));
    [[-2.25, '#ff5c9f', '#c9206b'], [2.25, '#81d8d0', '#3fa89f']].forEach(([x, c, e]) => { const pz = makePup(c, e, 0.75, true); pz.position.set(x, 1.17, 1.55); pz.rotation.y = x < 0 ? 0.35 : -0.35; g.add(pz); });
    g.add(at(signPlane(sign('Shooting range', { edge: COL.pink, size: 150 }), 3.6, 0.9), 0, 4.0, 1.6));
    for (let i = 0; i <= 12; i++) addBulb(g.localToWorld(new THREE.Vector3(-2.9 + i * 5.8 / 12, 2.5, 2.3)), i);
  },
  quotes(g) { // a wooden booth with cyan noren, paper lanterns and a round pool out front
    g.add(at(box(5, 3, 0.3, lam(COL.plum)), 0, 1.5, -1.5));
    [-2.4, 2.4].forEach((x) => g.add(at(box(0.25, 3.4, 0.25, M.wood), x, 1.7, 1.2)));
    g.add(at(box(5.3, 0.3, 3.2, M.wood), 0, 3.4, -0.1));
    const ro = at(box(5.6, 0.12, 3.6, lam(COL.cyanD)), 0, 3.62, -0.1); g.add(ro);
    const noren = tex(512, 256, (c, w, h) => { for (let i = 0; i < 5; i++) { c.fillStyle = COL.cyan; c.fillRect(i * w / 5 + 3, 0, w / 5 - 6, h); } c.fillStyle = COL.ink; c.font = `600 54px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('金魚', w / 2, h * 0.55); c.fillStyle = '#ff4766'; c.beginPath(); c.ellipse(w / 2 + 120, h * 0.55, 30, 18, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(w / 2 + 92, h * 0.55); c.lineTo(w / 2 + 70, h * 0.4); c.lineTo(w / 2 + 70, h * 0.7); c.fill(); });
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.9), new THREE.MeshBasicMaterial({ map: noren, side: THREE.DoubleSide })), 0, 2.48, 1.25));
    // the pool
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.75, 0.5, 40), M.cream), 0, 0.25, 2.5));
    const water = at(new THREE.Mesh(new THREE.CircleGeometry(1.55, 40), new THREE.MeshBasicMaterial({ color: '#4fc2b9' })), 0, 0.52, 2.5); water.rotation.x = -Math.PI / 2; g.add(water);
    const fb = (c) => new THREE.MeshBasicMaterial({ color: c }), fishM = [fb('#ff4766'), fb('#ff5c9f'), fb(COL.cream), fb('#ffd08a'), fb('#0d0a11')];
    g.userData.fish = fishM.map((m, i) => { const f = at(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 6), m), 0, 0.56, 2.5); f.scale.set(1.6, 0.5, 0.9); g.add(f); return { f, r: 0.4 + (i % 3) * 0.35, s: 0.5 + i * 0.13, p: i * 1.7 }; });
    g.add(at(signPlane(sign('Kingyo scooping', { edge: COL.cyan, size: 150 }), 3.6, 0.9), 0, 4.15, 1.3));
    for (let i = 0; i < 7; i++) { const x = -2.2 + i * 4.4 / 6; const l = at(new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? COL.pink : '#ff7a6a' })), x, 3.12, 1.48); l.scale.set(0.8, 1.15, 0.8); g.add(l); }
  },
  stats(g) { // a standing board on two posts. It reads PupStats, so it repaints itself whenever a number changes
    [-2.55, 2.55].forEach((x) => { g.add(at(box(0.32, 5.5, 0.32, lam('#2f2738')), x, 2.75, 0)); g.add(at(box(0.9, 0.3, 1.5, lam('#2f2738')), x, 0.15, 0)); g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 10), M.pink), x, 5.66, 0)); });
    g.add(at(box(5.7, 3.9, 0.36, M.pink), 0, 3.15, 0.1)); g.add(at(box(5.45, 3.65, 0.3, lam('#0d0a11')), 0, 3.15, 0.18));
    const P = window.PupStats, face = tex(1100, 740, (c, w, h) => {
      c.fillStyle = '#120d18'; c.fillRect(0, 0, w, h); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = COL.pink; c.font = `800 104px ${FONT}`; c.fillText('Scoreboard', w / 2, 74);
      const rows = P.front(); rows.forEach((r, i) => { const gap = (h - 158) / rows.length, y = 142 + i * gap, mid = y + (gap - 14) / 2; c.fillStyle = '#1f1728'; c.beginPath(); c.roundRect(34, y, w - 68, gap - 14, 12); c.fill();
        c.textAlign = 'left'; c.fillStyle = COL.cream; c.font = `600 76px ${FONT}`; { const ws = r.label.split(' '), ls = ['']; ws.forEach((q) => { const t = (ls.at(-1) + ' ' + q).trim(); if (c.measureText(t).width > 640) ls.push(q); else ls[ls.length - 1] = t; }); ls.forEach((t, k) => c.fillText(t, 66, mid + (k - (ls.length - 1) / 2) * 70 + 2, 660)); } c.textAlign = 'right'; c.fillStyle = i ? COL.cyan : COL.pink; c.font = '700 104px Barlow, sans-serif'; c.fillText(P.text(r), w - 66, mid + 6, 330); });
    });
    P.on(() => { const q = painted.find((x) => x.t === face), c = q.c.getContext('2d'); c.clearRect(0, 0, q.c.width, q.c.height); q.draw(c, q.c.width, q.c.height); face.needsUpdate = true; });
    g.add(at(signPlane(face, 5.3, 3.56), 0, 3.15, 0.345));
    for (let i = 0; i <= 12; i++) { addBulb(g.localToWorld(new THREE.Vector3(-2.85 + i * 5.7 / 12, 5.2, 0.3)), i * 2 + 1); addBulb(g.localToWorld(new THREE.Vector3(-2.85 + i * 5.7 / 12, 1.12, 0.3)), i * 2); }
    for (let i = 1; i < 8; i++) [-2.85, 2.85].forEach((x) => addBulb(g.localToWorld(new THREE.Vector3(x, 1.12 + i * 0.51, 0.3)), i));
  },
  balloon(g) { // an awning stand with a pump on the counter and a bunch tied to the roof
    stand(g, COL.cyan, COL.ink, 'Balloons', COL.cyan);
    const heart = new THREE.Shape(); heart.moveTo(0, -0.5); heart.bezierCurveTo(-0.95, 0.1, -0.55, 0.72, 0, 0.3); heart.bezierCurveTo(0.55, 0.72, 0.95, 0.1, 0, -0.5);
    const hg = new THREE.ExtrudeGeometry(heart, { depth: 0.14, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 3, curveSegments: 14 });
    const tie = (x, y, z, x1, y1, z1) => g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, y, z), new THREE.Vector3(x1, y1, z1)]), new THREE.LineBasicMaterial({ color: 0x4a3f57 })));
    [[-1.75, 5.1, COL.pink, 1], [-1.0, 5.75, COL.cream, 0], [-0.2, 5.2, COL.ink, 1], [0.55, 5.85, COL.cyan, 0], [1.25, 5.2, COL.pinkD, 1], [2.0, 5.65, COL.pink, 0], [-2.35, 5.7, COL.cyan, 0]].forEach(([x, y, c, h]) => { const b = at(h ? new THREE.Mesh(hg, lam(c)) : new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 14), lam(c)), x, y, -0.5); if (!h) b.scale.y = 1.18; else b.scale.setScalar(0.95); b.userData.ink = true; g.add(b); tie(x, y - 0.48, -0.5, x * 0.45, 3.5, -0.3); });
    [[-1.5, COL.pink], [-0.55, COL.cyan]].forEach(([x, c]) => { const b = at(new THREE.Mesh(hg, lam(c)), x, 2.15, 0.7); b.scale.setScalar(0.82); g.add(b); tie(x, 1.8, 0.75, x, 1.2, 0.9); });
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.72, 18), M.pink), 1.35, 1.55, 1.2)); g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 10), M.cream), 1.35, 2.1, 1.2)); g.add(at(box(0.72, 0.12, 0.14, lam(COL.cyan)), 1.35, 2.36, 1.2));
    const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.15, 1.3, 1.3], [0.8, 1.22, 1.45], [0.4, 1.24, 1.35], [0.2, 1.4, 1.25]].map((p) => new THREE.Vector3(...p))), 20, 0.05, 8), lam(COL.pinkD)); g.add(hose);
  },
  floss(g) { // the floss machine: a steel bowl on the counter, cones on the rail and one enormous cloud on the roof
    stand(g, COL.pink, COL.cream, 'Candy floss', COL.pink);
    const fluff = (x, y, z, r, c) => [[0, 0, 0, 1], [-0.55, -0.2, 0.1, 0.72], [0.55, -0.15, 0.05, 0.74], [0.1, 0.55, -0.05, 0.7], [-0.3, 0.35, 0.25, 0.55], [0.35, 0.3, 0.3, 0.5]].forEach(([a, b, d, k]) => g.add(at(new THREE.Mesh(new THREE.SphereGeometry(r * k, 16, 12), lam(c)), x + a * r, y + b * r, z + d * r)));
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.18, 0.9, 10), M.cream), 0, 5.0, -0.5)); fluff(0, 5.95, -0.5, 0.72, '#ff9cc4');
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.62, 0.42, 32, 1), lam('#cfc6d4')), 0, 1.42, 1.0)); g.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.06, 8, 36), M.cream), 0, 1.64, 1.0)); g.children.at(-1).rotation.x = Math.PI / 2;
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.02, 28), lam('#5a3048')), 0, 1.64, 1.0)); g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.2, 16), lam(COL.gold)), 0, 1.72, 1.0));
    [[-1.95, '#ff9cc4'], [-1.4, '#81d8d0'], [1.4, '#ff9cc4'], [1.95, '#b89be6']].forEach(([x, c]) => { const k = at(new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.75, 10), M.cream), x, 1.5, 1.35); k.rotation.x = Math.PI; g.add(k); fluff(x, 2.05, 1.35, 0.25, c); });
  },
  cinema(g) { // a picture house with a bulb-lit marquee and posters
    g.add(at(box(5.4, 4.2, 4, lam(COL.plum)), 0, 2.1, -0.4));
    g.add(at(box(5.6, 0.25, 4.2, lam(COL.pink)), 0, 4.3, -0.4));
    g.add(at(box(2, 2.4, 0.1, M.dark), 0, 1.2, 1.6));
    g.add(at(box(5.8, 1.2, 1, M.pink), 0, 3.3, 1.9));
    g.add(at(signPlane(sign('Fan cinema', { edge: COL.pink, size: 150, sub: 'Now showing: whatever chat made', bulbs: true, h: 300 }), 5.4, 1.15), 0, 3.3, 2.41));
    const poster = (a, b, t1, t2, art) => tex(256, 384, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = COL.ink; c.font = `600 30px ${FONT}`; c.textAlign = 'center'; c.fillText(t1, w / 2, h - 62); c.fillText(t2, w / 2, h - 28); art(c, w / 2, h * 0.4); });
    const ghost = (c, x, y) => { c.fillStyle = COL.cream; c.beginPath(); c.arc(x, y - 10, 56, Math.PI, 0); c.lineTo(x + 56, y + 60); for (let i = 0; i < 4; i++) c.quadraticCurveTo(x + 42 - i * 28, y + 40, x + 28 - i * 28, y + 60); c.closePath(); c.fill(); c.fillStyle = COL.ink; [-20, 20].forEach((d) => { c.beginPath(); c.ellipse(x + d, y - 10, 8, 12, 0, 0, TAU); c.fill(); }); };
    const notes = (c, x, y) => { c.fillStyle = COL.ink; c.strokeStyle = COL.ink; c.lineWidth = 8; [[-34, 30], [30, 10]].forEach(([dx, dy]) => { c.beginPath(); c.ellipse(x + dx, y + dy, 22, 16, -0.4, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x + dx + 18, y + dy - 4); c.lineTo(x + dx + 18, y + dy - 90); c.stroke(); }); c.lineWidth = 14; c.beginPath(); c.moveTo(x - 16, y - 64); c.lineTo(x + 48, y - 84); c.stroke(); };
    [[-1.85, poster(COL.cyan, COL.cream, 'Panic', 'symphony', notes)], [1.85, poster(COL.pink, COL.cream, 'Haunted', 'mansion', ghost)]].forEach(([x, t]) => { g.add(at(box(1.15, 1.65, 0.08, M.cream), x, 1.45, 1.62)); g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1, 1.5), new THREE.MeshBasicMaterial({ map: t })), x, 1.45, 1.67)); });
    for (let i = 0; i <= 14; i++) addBulb(g.localToWorld(new THREE.Vector3(-2.9 + i * 5.8 / 14, 2.66, 2.42)), 0);
  },
};
RINGED.forEach((s) => {
  const g = new THREE.Group(), a = ang(s.at), p = dir(a).multiplyScalar(RING);
  g.position.copy(p); g.lookAt(0, 0, 0); scene.add(g); g.updateMatrixWorld();
  builders[s.id](g); tagAll(g, s.id); g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  s.group = g; s.a = a; s.front = dir(a).multiplyScalar(FACE);
  // a lamp post on each side of the stall front
  if (s.at % 1 === 0) [-1, 1].forEach((side) => {
    const lp = dir(a + side * 0.24).multiplyScalar(FACE - 0.6);
    scene.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 8), M.cream), lp.x, 1.6, lp.z));
    addBulb(new THREE.Vector3(lp.x, 3.3, lp.z), 0);
  });
});

// ── Gatsby and Tony ──
const pets = {};
// Each pet is jointed like an animal, not a doll: the chest leans over planted hips, the head swings from the neck, legs have elbows,
// tails are chains, and the eyes, lids, ears and jaw all move by themselves. Every joint is driven through a spring in stepPets.
const grp = (parent, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };
const bare = (g) => { g.traverse((o) => { if (o.isMesh) { o.userData.ink = false; o.userData.noInk = true; } }); return g; }; // small face parts take no outline
function makeEye(head, x, y, z, r, iris, slit, turn, shut, tall = 1.1) { // white dot, pupil that slides to look at things, and a happy closed curve
  const e = grp(head, x, y, z), open = grp(e), look = grp(open), arc = grp(e); e.rotation.y = turn; new Batch().solid(G.ball(r, 20), iris, 0, 0, 0, [0, 0, 0], [1, 1.12, 0.45]).into(open);
  new Batch().solid(G.ball(r * 0.72, 16), '#0b080d', 0, 0, r * 0.27, [0, 0, 0], [slit, tall, 0.4]).into(look); new Batch().glow(G.ball(r * 0.25, 10), '#ffffff', r * 0.24, r * 0.38, r * 0.5).glow(G.ball(r * 0.12, 8), '#ffffff', -r * 0.24, -r * 0.3, r * 0.52).into(look);
  new Batch().glow(G.tube([[-r * 1.05, -r * 0.35, r * 0.3], [-r * 0.5, r * 0.35, r * 0.5], [0, r * 0.55, r * 0.55], [r * 0.5, r * 0.35, r * 0.5], [r * 1.05, -r * 0.35, r * 0.3]], r * 0.17, 16), shut).into(arc); arc.visible = false; bare(e); return { open, look, arc, r };
}
function makeLeg(g, x, y, z, r, up, lo, fur, sock, paw, high = 0.5) { // shoulder, elbow, paw
  const sh = grp(g, x, y, z), el = grp(sh, 0, -up, 0); new Batch().solid(G.ball(r * 1.25, 16), fur, 0, 0, 0).solid(G.cyl(r * 1.2, r, up, 14), fur, 0, -up / 2, 0).into(sh);
  const b = new Batch().solid(G.ball(r, 14), fur, 0, 0, 0).solid(G.cyl(r, r * 0.92, lo, 14), fur, 0, -lo / 2, 0).solid(G.ball(paw, 16), sock, 0, -lo, paw * 0.45, [0, 0, 0], [1, 0.7, 1.3]); [-1, 0, 1].forEach((k) => b.solid(G.ball(paw * 0.36, 10), sock, k * paw * 0.52, -lo - paw * 0.12, paw * 1.45)); if (sock !== fur) b.solid(G.cyl(r * 1.03, r * 1.06, lo * high, 14), sock, 0, -lo * (1 - high / 2), 0); b.into(el); return { sh, el };
}
function makeTail(g, x, y, z, n, len, r0, r1, fur, tip) { const root = grp(g, x, y, z), seg = []; let at = root; for (let i = 0; i < n; i++) { const r = lerp(r0, r1, i / (n - 1)), q = i ? grp(at, 0, len, 0) : at; new Batch().solid(G.cyl(lerp(r0, r1, (i + 1) / n), r, len * 1.1, 12), i === n - 1 ? tip : fur, 0, len / 2, 0).solid(G.ball(lerp(r0, r1, (i + 1) / n), 12), i === n - 1 ? tip : fur, 0, len, 0).into(q); seg.push(q); at = q; } return seg; }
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
  const ears = [-1, 1].map((s) => { const e = grp(head, s * 0.33, hy + 0.32, hz - 0.04), lo = grp(e, s * 0.27, 0.06, 0.02); new Batch().solid(G.ball(0.19, 18), K, s * 0.12, 0.04, 0, [0, 0, s * 0.25], [1.15, 0.72, 0.62]).into(e); new Batch().solid(G.ball(0.13, 16), K, 0, -0.02, 0.01, [0, 0, 0], [0.95, 0.9, 0.7]).solid(G.ball(0.12, 16), K, s * 0.015, -0.13, 0.025, [0, 0, s * 0.12], [0.85, 1.1, 0.55]).solid(G.ball(0.075, 14), K, s * 0.035, -0.24, 0.035, [0, 0, s * 0.15], [0.8, 1.25, 0.6]).into(lo); return { e, lo }; });
  const legs = [-1, 1].map((s) => makeLeg(g, s * 0.24, 0.94, 0.3, 0.13, 0.42, 0.42, K, D, 0.165, 0.72)), tail = makeTail(g, 0, 0.4, -0.66, 7, 0.16, 0.12, 0.15, K, K), mouth = grp(head, 0, hy - 0.2, hz + 0.82);
  pets.gatsby = { g, torso, head, jaw, tongue, nose, eyes, brows, ears, legs, tail, mouth, blush, tag, dog: true, base: vec(-1.15, 0.2, 1.1) };
}
{ // Tony: all-black head, white muzzle, bib and mittens. No forehead stripe, no mouth.
  const g = new THREE.Group(), hip = new Batch(), K = '#1b1925', W = '#f8f4f5', torso = grp(g, 0, 0.26, -0.14), tb = new Batch();
  hip.solid(G.ball(0.46, 22), K, 0, 0.38, -0.18, [0, 0, 0], [1.08, 0.85, 1.1]); [-1, 1].forEach((s) => hip.solid(G.ball(0.33, 18), K, s * 0.38, 0.33, -0.1, [0, 0, 0], [0.75, 0.95, 1.2]).solid(G.ball(0.15, 14), W, s * 0.46, 0.08, 0.27, [0, 0, 0], [0.9, 0.6, 1.4])); hip.into(g);
  tb.solid(G.ball(0.47, 26), K, 0, 0.42, 0.04, [0.12, 0, 0], [0.94, 1.22, 0.96]).solid(G.ball(0.34, 24), W, 0, 0.5, 0.37, [-0.12, 0, 0], [0.86, 1.25, 0.62]).solid(G.ball(0.29, 18), K, 0, 0.8, 0.08).solid(G.tor(0.28, 0.05, 28), COL.pink, 0, 0.86, 0.16, [Math.PI / 2 - 0.12, 0, 0]).into(torso);
  const tag = grp(torso, 0, 0.79, 0.47); new Batch().solid(new THREE.ExtrudeGeometry(heartShape(0.09), { depth: 0.03, bevelEnabled: false }), COL.gold, 0, -0.08, 0).into(tag);
  const head = grp(torso, 0, 0.88, 0.1), hd = new Batch(), hy = 0.38, hz = 0.12; hd.solid(G.ball(0.54, 30), K, 0, hy, hz, [0, 0, 0], [1.12, 0.92, 0.94]); [-1, 1].forEach((s) => hd.solid(G.cone(0.13, 0.26, 6), K, s * 0.55, hy - 0.12, hz + 0.05, [0, 0, -s * 2.0], [1, 1, 0.6]).solid(G.cone(0.1, 0.2, 6), K, s * 0.5, hy - 0.26, hz + 0.08, [0, 0, -s * 2.3], [1, 1, 0.6])); hd.into(head);
  const muzzle = grp(head, 0, hy - 0.19, hz + 0.42), mz = new Batch(); [-1, 1].forEach((s) => mz.solid(G.ball(0.17, 18), W, s * 0.1, 0, 0, [0, 0, 0], [1.05, 0.78, 0.72])); mz.into(muzzle);
  const whisk = [-1, 1].map((s) => { const w = grp(muzzle, s * 0.18, 0, 0.08), b = new Batch(); [0.02, -0.05, -0.12].forEach((dy) => b.glow(G.tube([[0, dy * 0.4, 0], [s * 0.32, 0.03 + dy * 1.4, -0.04], [s * 0.6, dy * 2.4, -0.16]], 0.007, 8), '#ffffff')); b.into(w); return bare(w); });
  const nose = grp(head, 0, hy - 0.1, hz + 0.565); new Batch().solid(G.ball(0.05, 12), '#ff8fb5', 0, 0, 0, [0, 0, 0], [1.25, 0.8, 0.7]).into(nose); bare(nose);
  const eyes = [-1, 1].map((s) => makeEye(head, s * 0.235, hy + 0.05, hz + 0.42, 0.14, '#bfe36a', 0.42, s * 0.34, '#bfe36a'));
  const ears = [-1, 1].map((s) => { const e = grp(head, s * 0.33, hy + 0.32, hz - 0.03); new Batch().solid(new THREE.ConeGeometry(0.24, 0.46, 18), K, 0, 0.18, 0, [0, 0, 0], [1, 1, 0.55]).solid(new THREE.ConeGeometry(0.14, 0.29, 16), '#ff9fc0', 0, 0.14, 0.1, [0, 0, 0], [1, 1, 0.3]).into(e); return { e }; });
  const legs = [-1, 1].map((s) => makeLeg(g, s * 0.18, 0.74, 0.26, 0.105, 0.34, 0.31, K, W, 0.135)), tail = makeTail(g, 0.14, 0.2, -0.5, 9, 0.135, 0.09, 0.075, K, K), mouth = grp(head, 0, hy - 0.2, hz + 0.6);
  pets.tony = { g, torso, head, muzzle, whisk, nose, eyes, ears, legs, tail, mouth, tag, dog: false, base: vec(1.2, 0.2, 1.05) };
}
const yard = ST('pets').group.userData.yard, hearts = [], treats = [], _q = new THREE.Vector3(), yardAt = (x, y, z, v = new THREE.Vector3()) => yard.localToWorld(v.set(x, y, z));
Object.entries(pets).forEach(([k, p], i) => { p.g.position.copy(p.base); p.g.rotation.y = i ? -0.14 : 0.14; p.g.scale.setScalar(1.12); yard.add(p.g); Object.assign(p, { k, love: 0, chew: 0, ph: i * 2.3, y: 0, vy: 0, side: 1, touch: -9, act: null, next: 1.5 + i, blink: 1 + i, lids: 0, wag: i * 2, dx: 0, dy: 0, S: {} }); p.g.traverse((o) => { if (o.isMesh) { o.userData.stall = 'pets'; o.userData.pet = k; } }); });
const heartG = new THREE.ShapeGeometry(heartShape(0.13), 8), heartMs = [COL.pink, COL.cyan, COL.cream].map((c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
const puffHeart = (p) => { if (hearts.length > 40) return; const m = new THREE.Mesh(heartG, heartMs[Math.floor(Math.random() * 3)]); yardAt(p.base.x + (Math.random() - 0.5) * 1.1, (p.dog ? 2.6 : 2.3) + Math.random() * 0.4, p.base.z + 0.7, m.position); m.raycast = () => {}; scene.add(m); hearts.push({ m, l: 1.3, v: 0.8 + Math.random() * 0.6, s: Math.random() * 6 }); };
window.petAct = (k, what) => { // what: 'pet' or 'treat'
  const p = pets[k]; if (!p) return; p.act = null; p.next = 2.5; if (what === 'pet') { p.love = Math.min(1.6, p.love + 0.3); if (T - p.touch > 0.6) p.side = hand ? Math.sign(hand - headX(p)) || 1 : -p.side; p.touch = T; p.twitch = 1; puffHeart(p); return; }
  const g = new THREE.Group(), b = new Batch(), W1 = '#e7c08a'; if (k === 'gatsby') { b.solid(G.cyl(0.05, 0.05, 0.3, 8), W1, 0, 0, 0, [0, 0, Math.PI / 2]); [-1, 1].forEach((s) => [-1, 1].forEach((q) => b.solid(G.ball(0.075, 8), W1, s * 0.17, q * 0.055, 0))); } else b.solid(G.ball(0.13, 10), COL.cyan, 0, 0, 0, [0, 0, 0], [1.5, 0.75, 0.6]).solid(G.cone(0.12, 0.18, 6), COL.cyan, -0.24, 0, 0, [0, 0, -Math.PI / 2], [1, 1, 0.5]); b.into(g, false); scene.add(g); treats.push({ g, p, t: 0, from: yardAt(p.base.x * 0.3, 0.9, 5) });
};
// ── how they move ──
let petLook = 0, petLookY = 0, hand = 0; const _w = new THREE.Vector3(), _h = new THREE.Vector3(), headX = (p) => p.head.getWorldPosition(_w).project(camera).x;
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
function stepPets(dt) {
  const near = room === 'pets', fly = treats[0]; dt = clamp(dt, 0, 0.05);
  Object.values(pets).forEach((p) => {
    p.love = Math.max(0, p.love - dt * 0.3); p.chew = Math.max(0, p.chew - dt); p.twitch = Math.max(0, (p.twitch || 0) - dt * 2.6); const L = Math.min(1, p.love), stroked = T - p.touch < 0.9, mine = fly && fly.p === p, S = (n, to, k = 90, d = 13) => spring(p, n, to, k, d, dt);
    const o = { yaw: 0, pitch: 0, roll: 0, lean: 0, bow: 0, stretch: 0, breath: 0, jaw: 0, tongue: 0, happy: 0, shut: 0, half: 0, ear: 0, brow: 0, nose: 1, wag: 0, gx: 0, gy: 0, leg: [0, 0], elbow: [0, 0] };
    // never quite still: slow drifts that do not repeat together
    if (!reduce) { o.yaw += Math.sin(T * 0.37 + p.ph) * 0.09 + Math.sin(T * 0.83 + p.ph * 2) * 0.04; o.roll += Math.sin(T * 0.51 + p.ph * 1.7) * 0.045; o.pitch += Math.sin(T * 0.67 + p.ph) * 0.03; o.lean += Math.sin(T * 0.43 + p.ph) * 0.018; o.breath += Math.sin(T * (p.dog ? 2.3 : 1.8) + p.ph) * 0.014; }
    if (near) { const x = clamp(petLook - (p.dog ? -0.35 : 0.35), -1, 1); o.yaw += x * 0.5; o.gx += x * 0.9; o.pitch -= petLookY * 0.22; o.gy += petLookY * 0.7; } // they follow your pointer, eyes first
    if (fly) { fly.g.getWorldPosition(_w); p.head.getWorldPosition(_h); yard.worldToLocal(_w); yard.worldToLocal(_h); const dx = _w.x - _h.x, dy = _w.y - _h.y - 0.4, dz = Math.max(0.5, _w.z - _h.z), k = mine ? 1 : 0.8; o.yaw = Math.atan2(dx, dz) * 0.75 * k; o.pitch = -Math.atan2(dy, dz) * 0.6 * k; o.gx = clamp(dx, -1, 1); o.gy = clamp(dy, -1, 1); o.ear += 0.3; p.act = null; p.next = 1.5; if (mine && fly.t > 0.3 && !fly.h) { o.stretch -= 0.15; o.bow += 0.1; } } // crouch before the jump
    else if (stroked) { o.roll += p.side * 0.24; o.yaw += p.side * 0.12; o.lean -= p.side * 0.07; o.pitch -= p.dog ? 0.16 : 0.02; o.happy += 1; o.stretch += 0.03; } // push up into the hand
    if (!p.act && !reduce && !fly && !stroked && p.chew <= 0 && (p.next -= dt) <= 0) { const m = MOODS[p.k]; let n; do n = m[Math.floor(Math.random() * m.length)]; while (n === p.was); p.was = n; p.act = { n, t: 0, s: Math.random() < 0.5 ? -1 : 1 }; }
    if (p.act) { const [len, f] = HABITS[p.act.n]; p.act.t += dt; const u = p.act.t / len; if (u >= 1) { p.act = null; p.next = 0.8 + Math.random() * 3; } else f(o, u, smooth(clamp(Math.min(u, 1 - u) * 4.5)), p.act.t, p.act, p); }
    if (p.chew > 0) { const c = Math.sin(T * 17); if (p.dog) o.jaw += 0.45 + c * 0.4; else o.nose = 1 + c * 0.05; o.pitch += 0.07 + c * 0.05; o.roll += Math.sin(T * 5) * 0.07; o.happy += p.chew < 1.1 ? 1 : 0; if (p.dog && p.chew < 0.5) o.tongue += 1; }
    if (p.dog) { o.tongue += L * 0.75; o.jaw += L * 0.55; } else if (L > 0.4 && !fly) { const m = Math.sin(T * 5.5); o.leg[0] += Math.max(0, m) * 0.32 * L; o.leg[1] += Math.max(0, -m) * 0.32 * L; o.half = Math.max(o.half, 0.5); } // a happy cat kneads
    // jumping is a real jump: leave the ground, fall, and land with a squash
    if (p.y > 0 || p.vy > 0) { p.vy -= 13 * dt; p.y += p.vy * dt; o.stretch += clamp(p.vy * 0.045, -0.1, 0.16); o.leg[0] += 0.7; o.leg[1] += 0.7; o.elbow[0] += 0.5; o.elbow[1] += 0.5; if (p.y <= 0) { p.y = 0; p.vy = 0; if (p.S.st) p.S.st.v -= 2.6; if (p.S.bow) p.S.bow.v += 1.6; } }
    // eyes: darting looks, blinks, soft half-closed lids and happy curves
    if ((p.blink -= dt) <= 0) { p.lids = 1; p.blink = Math.random() < 0.18 ? 0.25 : 1.8 + Math.random() * 3.4; } p.lids = Math.max(0, p.lids - dt * 7); if ((p.dart = (p.dart || 0) - dt) <= 0) { p.dart = 0.7 + Math.random() * 1.8; p.dx = (Math.random() - 0.5) * 0.5; p.dy = (Math.random() - 0.5) * 0.3; }
    const gx = S('gx', clamp(o.gx + p.dx, -1, 1), 320, 30), gy = S('gy', clamp(o.gy + p.dy, -1, 1), 320, 30), happy = o.happy > 0.5, lid = clamp(1 - Math.max(o.shut > 0.5 ? 1 : 0, Math.sin(Math.min(1, p.lids) * Math.PI), o.half * 0.72), 0.06, 1), open = S('lid', lid, 420, 36);
    p.eyes.forEach((e) => { const closed = !happy && open < 0.2; e.open.visible = !happy && !closed; e.arc.visible = happy || closed; e.arc.scale.y = happy ? 1 : -0.55; e.open.scale.y = clamp(open, 0.06, 1.1); e.look.position.set(gx * e.r * 0.3, gy * e.r * 0.26, 0); });
    // spine, neck and head, each a beat behind the last
    const st = S('st', o.stretch, 150, 13), lean = S('lean', o.lean, 55, 10), bow = S('bow', o.bow, 60, 11), yaw = S('yaw', o.yaw, 75, 12.5), pitch = S('pitch', o.pitch, 95, 14), roll = S('roll', o.roll, 80, 12), br = o.breath;
    p.g.position.y = p.base.y + p.y; p.torso.scale.set(1 - st * 0.5 + br, 1 + st + br * 0.5, 1 - st * 0.4 + br * 1.6); p.torso.rotation.set(bow, yaw * 0.16, -lean + roll * 0.08); p.head.rotation.set(pitch - bow * 0.7, yaw * 0.9, -roll); p.head.scale.set(1 / p.torso.scale.x, 1 / p.torso.scale.y, 1 / p.torso.scale.z); p.head.position.z = (p.dog ? 0.14 : 0.1) + clamp(pitch, -0.3, 0.5) * 0.12;
    p.legs.forEach((l, i) => { const a = S('leg' + i, o.leg[i], 120, 15), b = S('elb' + i, o.elbow[i], 130, 15); l.sh.rotation.set(-a, 0, 0); l.el.rotation.x = -b; l.sh.position.x = (i ? 1 : -1) * (p.dog ? 0.24 : 0.18) + lean * 0.12; });
    const nk = S('nose', o.nose, 400, 24); p.nose.scale.setScalar(nk);
    // ears hang and swing from how the head actually moved
    const hv = p.S.roll.v * 0.09 + p.S.yaw.v * 0.05, up = p.vy * 0.09 - p.S.pitch.v * 0.05; p.ears.forEach((q, i) => { const s = i ? 1 : -1, tw = p.twitch > 0 && (i ? 1 : 0) === (p.side > 0 ? 1 : 0) ? Math.sin(p.twitch * 22) * 0.24 * p.twitch : 0;
      if (p.dog) { const z = S('ea' + i, s * (0.2 + o.ear * 0.5 - up + L * 0.1) + hv + roll * 0.55, 70, 6.5); q.e.rotation.set(-0.05, 0, z + tw); q.lo.rotation.z = S('eb' + i, (z - s * 0.2) * 0.7 + hv * 1.4, 55, 5) - s * 0.1; } else { q.e.rotation.set(S('ex' + i, -0.05 + o.ear * 0.35 - (stroked ? 0.35 : 0), 160, 14), S('ey' + i, clamp(gx * 0.25, -0.3, 0.3), 90, 12), S('ea' + i, -s * (0.28 - o.ear * 0.15 + (stroked ? 0.22 : 0)) + hv * 0.4, 170, 13) + tw); } });
    p.tag.rotation.z = S('tag', -lean * 2 - p.S.yaw.v * 0.12, 60, 4);
    if (p.dog) { const jw = S('jaw', o.jaw, 200, 20), tg = S('tng', o.tongue, 120, 13); p.jaw.rotation.x = clamp(jw, 0, 1.6) * 0.34; p.jaw.position.y = 0.2 - clamp(jw, 0, 1.6) * 0.035; p.tongue.visible = tg > 0.06; p.tongue.scale.set(1, clamp(tg, 0.05, 1.25), 1); p.tongue.rotation.x = 0.2 + Math.sin(T * 15) * 0.07 * tg; p.tongue.rotation.z = -roll * 0.6; p.blush.scale.setScalar(1); p.brows.forEach((b, i) => { b.position.y = 0.69 + S('brow', o.brow * 0.05 + (happy ? 0.035 : 0) + (mine ? 0.045 : 0), 120, 14); b.rotation.z = (i ? -1 : 1) * 0.12; }); }
    else { p.muzzle.scale.set(1 + (nk - 1) * 0.6, 2 - nk, 1); p.whisk.forEach((w, i) => { w.rotation.z = (i ? 1 : -1) * (Math.sin(T * 1.3 + i) * 0.03 + (happy ? 0.12 : 0) + p.twitch * Math.sin(T * 40) * 0.05); }); }
    // tails: the wave starts at the root and travels out. A dog wags from the hips, a cat curls and flicks the tip
    const ex = clamp(L * 1.1 + (fly ? 0.9 : 0) + o.wag * 0.5 + (near ? 0.3 : 0.1), 0, 1.7); p.wag += dt * (p.dog ? 5 + ex * 8 : 1.3 + ex * 0.9); if (p.dog) { const w = S('wg', 0.16 + ex * 0.22, 30, 9); p.tail.forEach((q, i) => { q.rotation.set(i ? 0.2 : -0.75, 0, Math.sin(p.wag - i * 0.55) * w * (i ? 0.75 : 1.5)); }); p.torso.rotation.y += Math.sin(p.wag) * w * 0.12; p.g.rotation.z = Math.sin(p.wag) * w * 0.035; }
    else { const flick = Math.max(0, Math.sin(T * 0.9 + 1)) ** 14; p.tail.forEach((q, i) => { q.rotation.set(i ? 0.05 : -0.25, 0, (i ? -0.1 + i * 0.045 : -1.15) + Math.sin(p.wag - i * 0.5) * (0.05 + i * 0.012) + (i > 5 ? Math.sin(T * 14 - i) * flick * 0.35 : 0) + (stroked && i ? 0.05 : 0)); }); }
  });
  for (let i = hearts.length - 1; i >= 0; i--) { const h = hearts[i]; h.l -= dt; h.m.position.y += h.v * dt; h.m.quaternion.copy(camera.quaternion); h.m.scale.setScalar(Math.max(0, Math.min(1, h.l * 1.8))); if (h.l <= 0) { scene.remove(h.m); hearts.splice(i, 1); } }
  for (let i = treats.length - 1; i >= 0; i--) { const q = treats[i]; q.t += dt * 1.05; const u = Math.min(1, q.t); q.p.mouth.getWorldPosition(_q); q.g.position.lerpVectors(q.from, _q, u); q.g.position.y += Math.sin(u * Math.PI) * 1.25; q.g.rotation.set(T * 6, T * 4, 0); if (u > 0.68 && !q.h) { q.h = 1; if (!reduce) { q.p.vy = 3.6; q.p.y = 0.001; } } if (u >= 1) { scene.remove(q.g); treats.splice(i, 1); q.p.chew = 1.9; q.p.love = 1.2; for (let k = 0; k < 4; k++) setTimeout(() => puffHeart(q.p), 350 + k * 180); window.pupSound?.('pop', 1.3); } }
}

// carts in the gaps between stalls (not in the big top's entrance gap)
{
  const cart = (a, kind) => {
    const g = new THREE.Group(), p = dir(a).multiplyScalar(FACE + 0.2); g.position.copy(p); g.lookAt(0, 0, 0); scene.add(g);
    const body = kind === 'candy' ? COL.pink : kind === 'pop' ? COL.cream : COL.cyan;
    g.add(at(box(1.8, 1, 1, lam(body)), 0, 0.75, 0));
    [-0.7, 0.7].forEach((x) => { const w = at(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.1, 16), M.ink), x, 0.28, 0.52); w.rotation.x = Math.PI / 2; g.add(w); });
    [-0.8, 0.8].forEach((x) => g.add(at(box(0.06, 1.3, 0.06, M.cream), x, 1.9, 0)));
    const roof = at(box(2.1, 0.08, 1.3, [M.pink, M.pink, lam(0xffffff, { map: stripes(kind === 'candy' ? COL.cream : COL.pink, kind === 'candy' ? COL.cyan : COL.cream, 8) }), M.pink, M.pink, M.pink]), 0, 2.6, 0); g.add(roof);
    if (kind === 'balloon') { const cols = [COL.pink, COL.cyan, COL.cream, COL.gold, COL.pink, COL.cyan, COL.pinkD]; cols.forEach((c, i) => { const x = -0.6 + (i % 4) * 0.4, y = 3.3 + Math.floor(i / 4) * 0.45 + (i % 2) * 0.12; const b = at(new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.25 })), x, y, 0); b.scale.y = 1.15; g.add(b); const str = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, y - 0.25, 0), new THREE.Vector3(0, 2.65, 0)]); g.add(new THREE.Line(str, new THREE.LineBasicMaterial({ color: 0x8890a0 }))); }); }
    if (kind === 'candy') { [-0.45, 0, 0.45].forEach((x, i) => { g.add(at(box(0.04, 0.5, 0.04, M.cream), x, 1.5, 0.3)); g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.2 + i % 2 * 0.04, 12, 10), new THREE.MeshLambertMaterial({ color: COL.pink, emissive: COL.pink, emissiveIntensity: 0.3 })), x, 1.85, 0.3)); }); }
    if (kind === 'pop') { [-0.5, 0, 0.5].forEach((x, i) => { g.add(at(box(0.26, 0.34, 0.26, i % 2 ? M.pink : M.cream), x, 1.42, 0.3)); for (let k = 0; k < 4; k++) g.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), lam('#fff3c4')), x - 0.06 + (k % 2) * 0.12, 1.62 + Math.floor(k / 2) * 0.05, 0.3 - 0.05 + (k > 1 ? 0.1 : 0))); });
    g.add(at(box(1.2, 0.9, 0.7, new THREE.MeshLambertMaterial({ color: '#fff3c4', emissive: '#ffd98a', emissiveIntensity: 0.35, transparent: true, opacity: 0.85 })), 0, 1.7, 0)); }
    const label = { balloon: 'Balloons', candy: 'Candy floss', pop: 'Popcorn' }[kind];
    g.add(at(signPlane(sign(label, { edge: body === COL.cream ? COL.gold : body, size: 110 }), 1.6, 0.4), 0, 0.75, 0.51));
    for (let i = 0; i <= 6; i++) addBulb(g.localToWorld(new THREE.Vector3(-1 + i / 3, 2.55, 0.66)), i);
  };
  [['pop', 2]].forEach(([k, i]) => cart(ang(i) + TAU / 10, k));
}

// strings of lights: from the big top's peak out to every stall, and stall to stall round the ring
{
  const apex = new THREE.Vector3(0, 7.3, 0);
  RINGED.forEach((s, i) => {
    if (s.at % 1 === 0) catenary(apex.clone().add(dir(s.a + 0.24).multiplyScalar(0.6)), dir(s.a + 0.24).multiplyScalar(FACE - 0.6).setY(3.3), 22, 1.2, i);
    const n = RINGED[(i + 1) % RINGED.length], from = dir(s.a + 0.2).multiplyScalar(FACE + 0.4).setY(4.1), to = dir(n.a - 0.2).multiplyScalar(FACE + 0.4).setY(4.1), len = from.distanceTo(to);
    catenary(from, to, Math.max(5, Math.round(len * 1.4)), Math.min(0.9, len * 0.08), i + 2);
  });
}

// ── the ferris wheel, standing behind the balloon stand, at the back of the fair as you arrive ──
const wheel = new THREE.Group(), WR = 8.6; let wheelGeo = null;
{
  const p = dir(ang(0.5)).multiplyScalar(27.8); wheel.position.set(p.x, WR + 2.2, p.z); wheel.lookAt(0, WR + 2.2, 0);
  const rim = new THREE.Group(); wheel.add(rim); wheel.userData.rim = rim;
  const steel = lam(COL.cyan), spoke = lam('#cfc6d4');
  [-0.75, 0.75].forEach((z) => { [[WR, 0.14, COL.pink], [WR * 0.62, 0.08, COL.cyan]].forEach(([r, w, c]) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, w, 8, 72), lam(c)); t.position.z = z; rim.add(t); }); for (let i = 0; i < 12; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, WR * 2, 6), spoke); s.position.z = z; s.rotation.z = i / 12 * Math.PI; rim.add(s); } });
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2, 24), M.pink); hub.rotation.x = Math.PI / 2; rim.add(hub);
  const cabins = []; for (let i = 0; i < 12; i++) { const q = i / 12 * TAU, piv = new THREE.Group(), c = [M.pink, lam('#1b1621'), steel, M.cream][i % 4], tr = i % 4 === 1 ? M.pink : lam('#1b1621'); piv.position.set(Math.cos(q) * WR, Math.sin(q) * WR, 0);
    const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 8), spoke); axle.rotation.x = Math.PI / 2; piv.add(axle); [-0.5, 0.5].forEach((x) => piv.add(at(box(0.07, 0.95, 0.07, spoke), x, -0.5, 0)));
    piv.add(at(box(1.3, 0.62, 1.15, c), 0, -1.22, 0)); piv.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.42, 12), tr), 0, -0.2, 0)); rim.add(piv); cabins.push(piv); }
  wheel.userData.gondolas = cabins;
  [-1, 1].forEach((s) => [-1.5, 1.5].forEach((z) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, WR + 3, 10), spoke), a = 0.3; l.position.set(s * Math.sin(a) * (WR + 3) / 2, -(WR + 3) / 2 * Math.cos(a), z); l.rotation.z = s * a; wheel.add(l); }));
  const pts = [], cols = []; for (let k = 0; k < 72; k++) { const q = k / 72 * TAU; pts.push(Math.cos(q) * WR, Math.sin(q) * WR, 0.95); cols.push(1, 1, 1); } for (let i = 0; i < 12; i++) for (let k = 1; k < 7; k++) { const q = i / 12 * TAU, r = WR * k / 7; pts.push(Math.cos(q) * r, Math.sin(q) * r, 0.95); cols.push(1, 1, 1); }
  wheelGeo = new THREE.BufferGeometry(); wheelGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); wheelGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  rim.add(new THREE.Points(wheelGeo, new THREE.PointsMaterial({ size: 1.15, map: halo, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  scene.add(wheel);
}
const WC = [COL.pink, COL.cyan, COL.cream].map((c) => new THREE.Color(c));
function wheelLights() { // light runs round the rim and out along the spokes
  const c = wheelGeo.attributes.color; for (let i = 0; i < 72; i++) { const k = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(i / 72 * TAU * 6 - T * 2.6), 2), q = WC[Math.floor(i / 6) % 3]; c.setXYZ(i, q.r * k, q.g * k, q.b * k); }
  for (let i = 0; i < 72; i++) { const k = 0.2 + 0.8 * Math.pow(0.5 + 0.5 * Math.sin((i % 6) * 0.9 - T * 2.6), 3), q = WC[Math.floor(i / 6) % 2]; c.setXYZ(72 + i, q.r * k, q.g * k, q.b * k); } c.needsUpdate = true;
}

const moonParts = [];
// moon (seen once the camera tips up)
{
  const m = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshBasicMaterial({ color: '#fff6c9', fog: false })); m.position.set(-130, 110, 190); m.lookAt(0, 0, 0); scene.add(m);
  const ring = new THREE.Mesh(new THREE.RingGeometry(17, 21, 48), new THREE.MeshBasicMaterial({ color: '#fffbe6', fog: false, transparent: true, opacity: 0.5 })); ring.position.copy(m.position); ring.lookAt(0, 0, 0); scene.add(ring); moonParts.push(m, ring);
}

// fluffy clouds: a ring of low ones the camera drops through on the way down, and a far ring on the horizon
const clouds = new THREE.Group(); scene.add(clouds);
{
  const white = new THREE.MeshToonMaterial({ color: '#f3edef', gradientMap: toonRamp, emissive: '#7a2f63', emissiveIntensity: 0.4 });
  const cloudGeo = mergeGeometries([[0, 0, 0, 1.4], [1.5, -0.2, 0.3, 1.05], [-1.5, -0.25, -0.2, 1.1], [0.6, 0.6, -0.4, 1.0], [-0.7, 0.5, 0.5, 0.9], [2.6, -0.45, 0, 0.7], [-2.6, -0.5, 0.2, 0.7]].map(([dx, dy, dz, r]) => new THREE.SphereGeometry(1, 11, 8).applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(dx, dy, dz), new THREE.Quaternion(), new THREE.Vector3(r, r * 0.85, r))))); // one mesh per cloud
  const cloud = (x, y, z, s) => { const g = new THREE.Mesh(cloudGeo, white); g.userData.noInk = true; g.position.set(x, y, z); g.scale.setScalar(s); g.userData.v = 0.3 + Math.random() * 0.4; clouds.add(g); return g; };
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.3, r = 27 + (i % 3) * 7; if (Math.sin(a) < -0.35) cloud(Math.cos(a) * r * 1.6, 30 + (i % 4) * 6, Math.sin(a) * r * 1.6, 2.2 + (i % 3) * 0.6); }
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, r = 120 + (i % 3) * 30; cloud(Math.cos(a) * r, 18 + (i % 4) * 9, Math.sin(a) * r, 5 + (i % 3) * 1.5); }
}
// bunting: one instanced triangle per pennant, hanging under its string
{
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-0.2, 0, 0, 0.2, 0, 0, 0, -0.42, 0], 3)); tri.computeVertexNormals();
  const flags = new THREE.InstancedMesh(tri, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), pennants.length), d = new THREE.Object3D();
  pennants.forEach((f, i) => { d.position.copy(f.p); d.lookAt(f.p.clone().add(f.nrm)); d.updateMatrix(); flags.setMatrixAt(i, d.matrix); flags.setColorAt(i, f.c); });
  scene.add(flags);
}
// pups out for a walk round the plaza, and a few sitting by the carts
const PUP_COLS = [['#f3edef', '#e59a4b'], ['#ff5c9f', '#c9206b'], ['#81d8d0', '#3fa89f'], ['#ffd08a', '#e59a4b'], ['#f3edef', '#b89be6'], ['#f3d7c2', '#a8745a'], ['#e8f7ff', '#ff5c9f']];
const walkers = [];
PUP_COLS.forEach(([c, e], i) => { const p = makePup(c, e, 0.62); scene.add(p); walkers.push({ p, r: 10.3 + (i % 3) * 0.35, a: i / 7 * TAU, v: (i % 2 ? 1 : -1) * (0.45 + (i % 4) * 0.12), ph: i * 1.3 }); });
[['#17121c', '#17121c'], ['#e59a4b', '#c9763a'], ['#8b8195', '#6f647d'], ['#f3edef', '#ff9cc4']].forEach(([c, e], i) => { const p = makePup(c, e, 0.56, false, true); scene.add(p); walkers.push({ p, r: 9.2 + (i % 2) * 0.5, a: i / 4 * TAU + 0.5, v: (i % 2 ? -1 : 1) * (0.55 + i * 0.07), ph: i * 2.1 }); });
const sitters = [];
[2].forEach((gi, i) => { const a = ang(gi) + TAU / 10 + 0.05, p = makePup(...PUP_COLS[(i + 3) % PUP_COLS.length], 0.8); p.position.copy(dir(a).multiplyScalar(FACE - 1.2)); p.lookAt(0, 0, 0); scene.add(p); sitters.push({ p, ph: i * 2 }); });

// flower patches on the grass between the plaza and the fence
{
  const N = 420, fl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 8, 6), lam('#ffffff'), N), m4 = new THREE.Matrix4(), cols = ['#ff5c9f', '#f3edef', '#ffd08a', '#b89be6', '#ff5c9f'].map((c) => new THREE.Color(c));
  const rnd = (q) => { const x = Math.sin(q * 431.7) * 15731.31; return x - Math.floor(x); };
  for (let i = 0; i < N; i++) {
    const cluster = Math.floor(i / 12), ca = rnd(cluster + 1) * TAU, cr = 19.6 + rnd(cluster + 9) * 3.6;
    const gap = ((ca - ang(0) - TAU / 10) % (TAU / 5) + TAU / 5) % (TAU / 5); if (gap < 0.14 || gap > TAU / 5 - 0.14) { fl.setMatrixAt(i, m4.makeScale(0, 0, 0)); continue; } // keep the paths clear
    const a = ca + (rnd(i * 3.1) - 0.5) * 0.12, r = cr + (rnd(i * 7.7) - 0.5) * 1.2, s = 0.7 + rnd(i * 5.3) * 0.6;
    m4.compose(new THREE.Vector3(Math.cos(a) * r, 0.12 * s, Math.sin(a) * r), new THREE.Quaternion(), new THREE.Vector3(s, s * 0.8, s)); fl.setMatrixAt(i, m4); fl.setColorAt(i, cols[cluster % cols.length]);
  }
  scene.add(fl);
}

// balloons that slip away from the carts and float up into the sky
const floaters = [];
{
  const origins = [ang(0.5), ang(0.5)].map((a) => dir(a).multiplyScalar(FACE + 0.2));
  const cols = [COL.pink, COL.cyan, COL.gold, '#c9b6ff', COL.pinkD, '#ffffff'];
  for (let i = 0; i < 8; i++) {
    const b = new THREE.Group(), c = cols[i % cols.length];
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), new THREE.MeshToonMaterial({ color: c, gradientMap: toonRamp, emissive: c, emissiveIntensity: 0.2 })); ball.scale.y = 1.15; b.add(ball);
    b.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -0.3, 0), new THREE.Vector3(0.05, -0.9, 0)]), new THREE.LineBasicMaterial({ color: 0x4a3f57 })));
    const o = origins[i % 2]; b.position.set(o.x, 3.6 + (i / 8) * 30, o.z); scene.add(b);
    floaters.push({ b, o, ph: i * 1.7, v: 0.7 + (i % 3) * 0.25 });
  }
}

// confetti for walking into a stall: one instanced mesh, reused every time
const CONF_N = 140, conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.09, 0.14), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), CONF_N);
const confState = Array.from({ length: CONF_N }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(), w: new THREE.Vector3(), life: 0 }));
{ const cols = ['#ff5c9f', '#81d8d0', '#ffd08a', '#b89be6', '#f3edef'].map((c) => new THREE.Color(c)); for (let i = 0; i < CONF_N; i++) conf.setColorAt(i, cols[i % cols.length]); conf.count = 0; conf.frustumCulled = false; scene.add(conf); }
function confettiBurst(at, toward) {
  confState.forEach((c) => { c.p.copy(at).add(new THREE.Vector3((Math.random() - 0.5) * 1.6, 0.6 + Math.random() * 1.4, (Math.random() - 0.5) * 1.6)); c.v.copy(toward).multiplyScalar(-(1.5 + Math.random() * 3.5)).add(new THREE.Vector3((Math.random() - 0.5) * 5, 2.5 + Math.random() * 3.5, (Math.random() - 0.5) * 5)); c.r.set(Math.random() * 6, Math.random() * 6, Math.random() * 6); c.w.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14); c.life = 1.4 + Math.random() * 0.6; });
  conf.count = CONF_N;
}
const cm4 = new THREE.Matrix4(), cq = new THREE.Quaternion(), cs = new THREE.Vector3();
function stepConfetti(dt) {
  if (!conf.count) return; let alive = 0;
  confState.forEach((c, i) => { if (c.life > 0) { c.life -= dt; c.v.y -= 7 * dt; c.v.multiplyScalar(1 - 1.2 * dt); c.p.addScaledVector(c.v, dt); c.r.x += c.w.x * dt; c.r.y += c.w.y * dt; c.r.z += c.w.z * dt; alive++; }
    const k = Math.max(0, Math.min(1, c.life * 2)); cs.setScalar(k); cq.setFromEuler(c.r); cm4.compose(c.p, cq, cs); conf.setMatrixAt(i, cm4); });
  conf.instanceMatrix.needsUpdate = true; if (!alive) conf.count = 0;
}

// ── bake: everything static is merged by material (per stall, so clicks still know which stall),
// turning several hundred small meshes into a few dozen. Anything that moves is left alone. ──
wheel.userData.rim.userData.dyn = true; floaters.forEach((f) => { f.b.userData.dyn = true; }); clouds.userData.dyn = true;
walkers.forEach((w) => { w.p.userData.dyn = true; }); sitters.forEach((q) => { q.p.userData.dyn = true; });
ST('range').group.children.forEach((c) => { if (c.userData.duck) c.userData.dyn = true; }); ST('quotes').group.userData.fish.forEach((o) => { o.f.userData.dyn = true; });
ST('wrapped').group.userData.flag.userData.dyn = true;
{
  scene.updateMatrixWorld(true);
  const isDyn = (o) => { for (let p = o; p; p = p.parent) if (p.userData.dyn) return true; return false; };
  const OKINK = new Set(['RoundedBoxGeometry', 'SphereGeometry', 'CylinderGeometry', 'ConeGeometry', 'TorusGeometry']);
  const groups = new Map(), victims = [];
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material) || isDyn(o) || o.geometry.attributes.color || o === conf) return;
    const m = o.material, g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere();
    const sc = o.getWorldScale(new THREE.Vector3()), big = g.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) >= 0.12;
    const ink = OKINK.has(g.type) && !g.parameters?.openEnded && m.side !== THREE.DoubleSide && !m.transparent && !m.isMeshBasicMaterial && big;
    // materials without a texture are matched by how they look, so every cream part merges with every other cream part
    const look = m.map ? m.uuid : [m.type, m.color?.getHexString(), m.emissive?.getHexString(), m.emissiveIntensity, m.side, m.transparent, m.opacity, m.alphaTest].join(',');
    const key = [look, o.userData.stall || '', o.castShadow, o.receiveShadow, ink].join('|');
    if (!groups.has(key)) groups.set(key, { m, stall: o.userData.stall, cast: o.castShadow, recv: o.receiveShadow, ink, geos: [] });
    const c = (g.index ? g.toNonIndexed() : g.clone()); for (const k of Object.keys(c.attributes)) if (!['position', 'normal', 'uv'].includes(k)) c.deleteAttribute(k);
    if (!c.attributes.uv) c.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(c.attributes.position.count * 2), 2));
    c.applyMatrix4(o.matrixWorld); groups.get(key).geos.push(c); victims.push(o);
  });
  // all the static strings (bunting, lights, balloon strings) become one line object
  const segs = [], lineVictims = [], _v = new THREE.Vector3();
  scene.traverse((o) => { if (!o.isLine || isDyn(o)) return; const pos = o.geometry.attributes.position; for (let i = 0; i < pos.count - 1; i++) { _v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld); segs.push(_v.x, _v.y, _v.z); _v.fromBufferAttribute(pos, i + 1).applyMatrix4(o.matrixWorld); segs.push(_v.x, _v.y, _v.z); } lineVictims.push(o); });
  lineVictims.forEach((o) => o.parent?.remove(o));
  if (segs.length) { const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3)); scene.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x4a3f57 }))); }
  victims.forEach((o) => o.parent?.remove(o));
  hit.length = 0;
  groups.forEach((G) => {
    const geo = mergeGeometries(G.geos); G.geos.forEach((x) => x.dispose()); if (!geo) return;
    const mesh = new THREE.Mesh(geo, G.m); mesh.castShadow = G.cast; mesh.receiveShadow = G.recv; mesh.userData.ink = G.ink; mesh.userData.noInk = !G.ink;
    if (G.stall) { mesh.userData.stall = G.stall; hit.push(mesh); }
    scene.add(mesh);
  });
  scene.traverse((o) => { if (o.isMesh && o.userData.stall && isDyn(o) && !hit.includes(o)) hit.push(o); }); // ducks and fish still click through to their stall
}

// sticker outlines: an inverted shell round every rounded solid, in soft teal ink
{
  const ink = new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color('#0d0a11') }, w: { value: 0.028 } }, side: THREE.BackSide,
    vertexShader: 'uniform float w; void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normal * w, 1.0); }',
    fragmentShader: 'uniform vec3 c; void main(){ gl_FragColor = vec4(c, 1.0); }' });
  const cloudInk = ink.clone(); cloudInk.uniforms = { c: { value: new THREE.Color('#bcd9e8') }, w: { value: 0.03 } };
  const OK = new Set(['RoundedBoxGeometry', 'SphereGeometry', 'CylinderGeometry', 'ConeGeometry', 'TorusGeometry']), add = [];
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || o.userData.noInk || Array.isArray(o.material)) return;
    if (!o.userData.ink && !OK.has(o.geometry.type)) return;
    if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
    const sc = o.getWorldScale(new THREE.Vector3()); if (!o.userData.ink && o.geometry.boundingSphere.radius * Math.max(sc.x, sc.y, sc.z) < 0.12) return;
    const m = o.material; if (m.side === THREE.DoubleSide || m.transparent || m.isMeshBasicMaterial) return;
    o.updateMatrixWorld(true);
    if (o.geometry.parameters?.openEnded) return;
    add.push(o);
  });
  add.forEach((o) => { if (clouds.children.includes(o.parent)) return; const sh = new THREE.Mesh(o.geometry, ink); sh.userData.noInk = true; sh.raycast = () => {}; o.add(sh); });
}

// build the bulb layers now that every stall has added its bulbs
const haloMat = new THREE.PointsMaterial({ size: 1.3, map: halo, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
const bulbMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial(), bulbs.length);
const haloGeo = new THREE.BufferGeometry(), haloPos = new Float32Array(bulbs.length * 3), haloCol = new Float32Array(bulbs.length * 3);
{
  const m4 = new THREE.Matrix4();
  bulbs.forEach((b, i) => { m4.makeTranslation(b.p.x, b.p.y, b.p.z); bulbMesh.setMatrixAt(i, m4); bulbMesh.setColorAt(i, b.c); b.p.toArray(haloPos, i * 3); });
  haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3)); haloGeo.setAttribute('color', new THREE.BufferAttribute(haloCol, 3));
  scene.add(bulbMesh); scene.add(new THREE.Points(haloGeo, haloMat));
}

// ── camera keyframes ───────────────────────────────────────────────────────
// Each stop is a camera position and a look-at point. The tour starts straight above the
// big top, tips down toward the arcade, then walks round the plaza one stall at a time.
let K = [], baseFov = 40, stallFov = 40, shiftX = 0;
function buildKeys() {
  const asp = innerWidth / innerHeight, portrait = asp < 0.9;
  camera.fov = baseFov = stallFov = portrait ? 58 : 40; camera.aspect = asp; camera.updateProjectionMatrix();
  const vh = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), hh = vh * asp;
  const d1 = dir(STALLS[0].a);
  // standing distance from a facade: far enough that the stall fits, never inside the big top
  const stand = clamp((portrait ? 2.9 : 5.3) / hh, 5.2, FACE - BIG - 0.8);
  // the isometric view: a long lens, 33 degrees up, from the open side of the ring, so the wheel stands at the back
  const fov = 15, half = portrait ? 25 / asp : Math.max(22.5, 39 / asp), dist = half / Math.tan(THREE.MathUtils.degToRad(fov / 2)), el = 33 * Math.PI / 180, side = portrait ? 0 : -half * asp * 0.13;
  const t0 = new THREE.Vector3(side + 1, portrait ? 6 : 7.4, -2); K = [{ p: t0.clone().add(new THREE.Vector3(0, Math.sin(el) * dist, Math.cos(el) * dist)), t: t0, top: true, fov, sh: 0 }];
  const sh = portrait ? 0 : 0.15; // on wide screens the stall stands right of centre, clear of its card
  RINGED.forEach((s) => {
    const d = dir(s.a);
    K.push({ p: d.clone().multiplyScalar(FACE - stand).setY(portrait ? 2.2 : 1.7), t: d.clone().multiplyScalar(FACE).setY(portrait ? 1.0 : 2.35), a: s.a, r: FACE - stand, fov: stallFov, sh });
  });
  const db = dir(BIGTOP_A), bigStand = portrait ? 15.5 : 12.5;
  K.push({ p: db.clone().multiplyScalar(bigStand).setY(portrait ? 2.4 : 1.8), t: new THREE.Vector3(0, portrait ? 2.6 : 3.4, 0), a: BIGTOP_A, r: bigStand, fov: stallFov, sh });
}
const angLerp = (a, b, t) => { let d = ((b - a + Math.PI * 3) % TAU) - Math.PI; return a + d * t; };
const tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3();
const dirZ = (() => { const v = new THREE.Vector2(); return (A, B, w) => v.set(lerp(A.p.x - A.t.x, 0, w), 1).normalize(); })(); // seen from the open side all the way down
function cameraAt(f) { // f = fractional keyframe index
  const i = clamp(Math.floor(f), 0, K.length - 2), u = clamp(f - i), A = K[i], B = K[i + 1];
  baseFov = lerp(A.fov, B.fov, A.top ? smooth(clamp(u * 1.15)) : u); shiftX = lerp(A.sh, B.sh, smooth(u));
  if (A.top) { // crane down: slide out from over the big top early, drop height late, so the lens never clips the tent
    // the lens starts very far off, so distance shrinks by ratio, not by metres: that keeps the approach at one steady speed
    const w = smooth(clamp(u)), far = A.p.distanceTo(A.t), nearD = B.p.distanceTo(B.t), d = far * Math.pow(nearD / far, Math.pow(w, 0.62)), e0 = Math.asin((A.p.y - A.t.y) / far), e1 = Math.asin((B.p.y - B.t.y) / nearD), el = lerp(e0, e1, Math.pow(w, 1.6));
    tmpT.lerpVectors(A.t, B.t, w); tmpP.set(tmpT.x + Math.cos(el) * d * dirZ(A, B, w).x, tmpT.y + Math.sin(el) * d, tmpT.z + Math.cos(el) * d * dirZ(A, B, w).y);
    const c = Math.hypot(tmpP.x, tmpP.z); if (c < BIG + 2) tmpP.y = Math.max(tmpP.y, lerp(9.6, 4.6, smooth(clamp((c - 1) / (BIG + 1))))); // clear the big top's roof
  } else { // walk round the plaza on an arc, stepping back a little mid-way
    const a = angLerp(A.a, B.a, u), r = lerp(A.r, B.r, u) - Math.sin(u * Math.PI) * 0.8;
    tmpP.set(Math.cos(a) * r, lerp(A.p.y, B.p.y, u) + Math.sin(u * Math.PI) * 0.5, Math.sin(a) * r);
    const ta = Math.atan2(A.t.z, A.t.x), tb = Math.atan2(B.t.z, B.t.x); if (Math.hypot(B.t.x, B.t.z) < 1 || Math.hypot(A.t.x, A.t.z) < 1) tmpT.lerpVectors(A.t, B.t, u); else { const q = angLerp(ta, tb, u); tmpT.set(Math.cos(q) * FACE, lerp(A.t.y, B.t.y, u), Math.sin(q) * FACE); }
  }
  camera.position.copy(tmpP); camera.lookAt(tmpT);
}

// ── scroll: tall section + sticky stage, smoothed in one loop (Motion Lab 3.1-3.3) ──
const tour = $('#tour'), stage = $('#stage');
const HOLD = 0.26; // share of each segment the camera rests on a stop, at each end
const segEase = (u) => { const t = clamp((u - HOLD) / (1 - HOLD * 2)); return t * t * t * (t * (t * 6 - 15) + 10); };
const keyFromProgress = (p) => { const x = p * (K.length - 1), i = Math.min(K.length - 2, Math.floor(x)); return i + segEase(x - i); };
const progress = (y) => { const top = tour.getBoundingClientRect().top + scrollY, s = tour.offsetHeight - stage.offsetHeight; return s <= 0 ? 0 : clamp((y - top) / s); };
// Lenis: inertial wheel scrolling, ticked from the one main loop below (Motion Lab v15).
// Touch keeps the phone's own scrolling; Lenis still reports it, so the snap below works there too.
const lenis = reduce ? null : new Lenis({ autoRaf: false, lerp: 0.075, wheelMultiplier: 0.9, touchMultiplier: 1, smoothWheel: true, prevent: (n) => !!n.closest?.('.room,#wr,#prize,dialog,.yd-panel') });
window.lenis = lenis;
const inOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const stopY = (i) => { const top = tour.getBoundingClientRect().top + scrollY, s = tour.offsetHeight - stage.offsetHeight; return top + s * i / (K.length - 1); };
const glideTo = (y, dist = 1) => { if (lenis) lenis.scrollTo(y, { duration: clamp(1.3 + dist * 0.6, 1.6, 3.6), easing: inOutCubic, lock: true }); else scrollTo({ top: y, behavior: 'auto' }); };
const scrollToStop = (i) => { if (lift) return; const from = progress(scrollY) * (K.length - 1); glideTo(stopY(i), Math.abs(i - from)); };
window.scrollToStop = scrollToStop;
// directional snap: if the scroll comes to rest between two stalls, glide on to the next one in the
// direction you were going, so every flick ends on a stall. Resting inside a stop's hold zone stays put.
// It starts as soon as your input ends and the glide has slowed, rather than after Lenis's long tail.
let lastDir = 1, gliding = false, lastInput = 0, armed = false;
const markInput = () => { lastInput = performance.now(); armed = true; };
addEventListener('wheel', markInput, { passive: true }); addEventListener('touchend', markInput, { passive: true }); addEventListener('keydown', (e) => { if (/Arrow|Page|Space/.test(e.code)) markInput(); });
lenis?.on('scroll', (l) => { if (l.direction) lastDir = l.direction; });
function maybeSnap(now) {
  if (!lenis || !armed || gliding || room || now - lastInput < 160 || Math.abs(lenis.velocity) > 3) return;
  armed = false;
  const p = progress(lenis.animatedScroll); if (p <= 0 || p >= 1) return;
  const x = p * (K.length - 1), near = Math.round(x);
  if (Math.abs(x - near) < HOLD - 0.04) return; // already resting on a stall
  const base = lastDir > 0 ? Math.floor(x) : Math.ceil(x), target = clamp(Math.abs(x - base) > 0.4 ? base + lastDir : base, 0, K.length - 1);
  gliding = true; const done = () => { gliding = false; };
  lenis.scrollTo(stopY(target), { duration: clamp(1.0 + Math.abs(target - x) * 1.4, 1.2, 2.2), easing: inOutCubic, onComplete: done });
  setTimeout(done, 2400);
}

// ── overlay: intro, stall cards, ring map ──────────────────────────────────
const cards = [...document.querySelectorAll('.stop')], intro = $('#intro'), ringDots = [...document.querySelectorAll('#ringmap button[data-i]')];
// minimap pieces
const you = $('#mm-you'), youHead = $('#mm-you .mm-head'), mm = $('.mm'), mmStamps = $('#mm-stamps'), glyphs = [...document.querySelectorAll('.mm-st')];
// the cotton-candy cloud beside the map: shown only while you hover a stall, at that stall's height
const cloud = $('#mm-cloud'), cloudT = $('#mm-cloud b'), cloudS = $('#mm-cloud small'); let cloudTimer = 0, cloudOff = 0, cloudLive = false;
// The cloud body uses SakugaFX's cloud recipe: lobes as one shape, a cyan outline, the mint shade,
// then the white light side slid up, with cumulus arcs. Lobes breathe a little while it is up.
const cc = document.createElement('canvas'); cc.setAttribute('aria-hidden', 'true'); cloud.prepend(cc); const cg = cc.getContext('2d');
const lobes = Array.from({ length: 12 }, (_, i) => ({ ph: i * 1.7, sp: 0.8 + (i % 4) * 0.15 }));
let cT = 0, cRaf = 0;
function paintCloud(now) {
  cRaf = 0; cT = now / 1000;
  const W = cc.clientWidth, H = cc.clientHeight, d = Math.min(2, devicePixelRatio || 1);
  if (cc.width !== Math.round(W * d)) cc.width = Math.round(W * d); if (cc.height !== Math.round(H * d)) cc.height = Math.round(H * d);
  cg.setTransform(d, 0, 0, d, 0, 0); cg.clearRect(0, 0, W, H); cg.lineJoin = cg.lineCap = 'round';
  // the body spans the text box (canvas has 22px slack left, 44px right for the thought dots, 20px top and bottom)
  const x0 = 22, x1 = W - 44, y0 = 20, y1 = H - 20, w = x1 - x0, h = y1 - y0, n = Math.max(2, Math.round(w / 30)), r = h * 0.5;
  const cs = [], br = (i) => 1 + Math.sin(cT * 3.2 * lobes[i % 12].sp + lobes[i % 12].ph) * 0.035;
  for (let i = 0; i <= n; i++) cs.push([x0 + 4 + (w - 8) * i / n, y0 + h * 0.62, r * 0.9 * br(i)]);
  for (let i = 0; i < n; i++) cs.push([x0 + 10 + (w - 20) * (i + 0.5) / n, y0 + h * 0.24 - (i % 2) * 5, r * (0.86 + (i % 2) * 0.18) * br(i + 5)]);
  cs.push([x0 - 2, y0 + h * 0.55, r * 0.62 * br(10)], [x1 + 2, y0 + h * 0.55, r * 0.62 * br(11)]);
  const dots = [[x1 + 22, y0 + h * 0.62, 6 * br(3)], [x1 + 35, y0 + h * 0.8, 3.6 * br(7)]];
  const P = FX.P;
  const blob = (list, lw, deep) => { // the SakugaFX blob, painted on this canvas
    const u = new Path2D(); for (const [x, y, rr] of list) { u.moveTo(x + rr, y); u.arc(x, y, rr, 0, Math.PI * 2); }
    cg.save(); cg.lineWidth = lw * 2; cg.strokeStyle = P.line; cg.stroke(u); cg.restore();
    cg.save(); cg.clip(u); cg.fillStyle = P.shade; cg.fillRect(0, 0, W, H); const r0 = list[0][2];
    cg.save(); cg.translate(r0 * 0.1 * deep, -r0 * 0.26 * deep); cg.fillStyle = P.fill; cg.fill(u); cg.restore();
    cg.strokeStyle = P.line; cg.lineWidth = lw * 0.75; cg.beginPath(); for (const [x, y, rr] of list) if (rr > 9) { cg.moveTo(x + Math.cos(-2.7) * rr, y + Math.sin(-2.7) * rr); cg.arc(x, y, rr, -2.7, -0.5); } cg.stroke();
    cg.restore();
  };
  blob(cs, 1.5, 0.55); blob(dots, 1.3, 0.8);
  if (cloudLive) cRaf = requestAnimationFrame(paintCloud);
}
function showCloud(text, sub, y, ms) {
  clearTimeout(cloudTimer); clearTimeout(cloudOff);
  const fresh = !cloud.classList.contains('on');
  cloudT.textContent = text; cloudS.textContent = sub || ''; cloudS.classList.toggle('on', !!sub);
  cloud.style.setProperty('--cy', clamp(y, 22, 78) + '%'); cloud.classList.add('on');
  cloudLive = true; if (!cRaf) cRaf = requestAnimationFrame(paintCloud);
  if (fresh && !reduce) FX.later(90, () => { const r = FX.at(cloud, -0.12, 0.95); FX.puff(r.x, r.y, { n: 4, size: 7, vx: -14, vy: -10, life: 0.55 }); });
  if (ms) cloudTimer = setTimeout(() => hideCloud(true), ms);
}
// hiding waits a beat, so sliding from one stall to the next just moves the cloud instead of blinking it
function hideCloud(now) {
  clearTimeout(cloudTimer); clearTimeout(cloudOff);
  const go = () => { if (!cloud.classList.contains('on')) return; if (!reduce) { const r = FX.at(cloud, 0.45, 0.5); FX.puff(r.x, r.y, { n: 6, size: 9, vy: -16, life: 0.6, spread: 1.4 }); } cloud.classList.remove('on'); setTimeout(() => { if (!cloud.classList.contains('on')) cloudLive = false; }, 250); };
  if (now === true) go(); else cloudOff = setTimeout(go, 110);
}
const MMK = 38 / 18.2; // world units to map units
let mmHover = null, mmQuiet = 0; // mmQuiet: ignore hover re-entry while a click's glide moves the page under a still cursor
const capPop = () => { mmStamps.classList.remove('pop'); void mmStamps.offsetWidth; mmStamps.classList.add('pop'); };
// stamps: entering a stall stamps it on the map (kept in this browser). All six and the map throws a little party.
let stamps = new Set(); try { stamps = new Set(JSON.parse(localStorage.getItem('pupStamps') || '[]')); } catch (e) {}
let pendingStamp = null;
function paintStamps() {
  glyphs.forEach((g) => g.classList.toggle('stamped', stamps.has(STALLS[+g.dataset.st - 1].id)));
  mmStamps.textContent = `${stamps.size}/${STALLS.length}`; mmStamps.setAttribute('aria-label', `${stamps.size} of ${STALLS.length} stalls stamped`);
}
paintStamps();
function applyStamp() {
  const id = pendingStamp; pendingStamp = null; if (!id || stamps.has(id)) return;
  stamps.add(id); try { localStorage.setItem('pupStamps', JSON.stringify([...stamps])); } catch (e) {}
  paintStamps(); capPop(); window.pupSound?.('coin');
  const b = ringDots.find((d) => +d.dataset.i === STALLS.findIndex((q) => q.id === id) + 1);
  if (b && !reduce) { const r = FX.at(b); FX.later(200, () => { FX.kira(r.x, r.y, { r: 12 }); FX.ticks(r.x, r.y, { n: 6, r: 16, len: 8, dir: -Math.PI / 2, fan: 1.6 }); }); }
  if (stamps.size === STALLS.length) FX.later(700, () => {
    mm.classList.remove('party'); void mm.offsetWidth; mm.classList.add('party'); showCloud('Every stall visited', `${STALLS.length} of ${STALLS.length} stamped`, 50, 2800); capPop(); window.pupSound?.('win', 'SSR');
    if (!reduce) { const r = FX.at(mm); FX.burst(r.x, r.y, { r: r.w * 0.6 }); FX.lines(r.x, r.y, { n: 14, len: 120 }); for (let i = 0; i < 10; i++) FX.later(i * 70, () => FX.kira(r.x + (Math.random() - 0.5) * r.w * 1.6, r.y + (Math.random() - 0.5) * r.h * 1.6, { r: 10 + Math.random() * 6 })); }
  });
}
ringDots.forEach((d) => {
  const g = glyphs.find((x) => x.dataset.st === d.dataset.i);
  const id = STALLS[+d.dataset.i - 1].id;
  const on = () => { if (performance.now() < mmQuiet) return; mmHover = d.dataset.name; g?.classList.add('hot'); showCloud(d.dataset.name, stamps.has(id) ? 'Stamped' : '', parseFloat(d.style.top)); };
  const off = () => { mmHover = null; g?.classList.remove('hot'); hideCloud(); };
  d.addEventListener('pointerenter', on); d.addEventListener('focus', () => { if (d.matches(':focus-visible')) on(); }); d.addEventListener('pointerleave', off); d.addEventListener('blur', off);
});
let active = -1;
function setActive(i) {
  if (i === active) return; active = i;
  cards.forEach((c) => c.classList.toggle('on', +c.dataset.i === i));
  ringDots.forEach((d) => d.classList.toggle('on', +d.dataset.i === i));
  glyphs.forEach((g) => g.classList.toggle('on', +g.dataset.st === i));
  intro.classList.toggle('on', i === 0);
  document.body.classList.toggle('at-stop', i > 0);
  const c = cards.find((x) => +x.dataset.i === i);
  if (c) document.documentElement.style.setProperty('--card', c.offsetHeight + 'px'); // on phones the map sits just above the card
  if (c && !reduce) { const b = c.querySelector('sakuga-button'); if (b) { const r = FX.at(b, 0.5, 0.5); FX.later(260, () => FX.kira(r.x + r.w / 2, r.y - r.h / 2, { r: 9 })); } }
}
ringDots.forEach((d) => d.addEventListener('click', () => { mmQuiet = performance.now() + 2600; mmHover = null; glyphs.forEach((g) => g.classList.remove('hot')); hideCloud(true); window.pupSound?.('tick'); scrollToStop(+d.dataset.i); }));
document.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', () => scrollToStop(+b.dataset.next)));

// ── entering a stall: a little wind-up, a dash through the doorway with the lens widening,
// confetti blowing past, then the room opens as an iris from the door. Leaving plays it backwards. ──
let yardOn = false, yardT = 0; const yP = new THREE.Vector3(), yL = new THREE.Vector3();
// Gatsby and Tony's yard has no room behind it: the camera steps up to the fence and the panel slides in beside them
let yardClock = 0;
function stepYard() {
  const now = performance.now(), dt = Math.min(0.25, (now - yardClock) / 1000); yardClock = now; // real time, so a slow device still gets there in a second
  const was = yardT; yardT = clamp(yardT + (yardOn ? dt : -dt) / (reduce ? 0.01 : 1.05)); if (!yardT && !was) return 0; const u = sm5(yardT), wide = innerWidth / innerHeight >= 0.9;
  yardAt(0, wide ? 2.7 : 2.9, wide ? 7.4 : 11, yP); yardAt(0, wide ? 1.9 : 1.7, 0, yL); camera.position.lerp(yP, u); tmpT.lerp(yL, u); camera.lookAt(tmpT); baseFov = lerp(baseFov, stallFov, u); shiftX = lerp(shiftX, wide ? -0.17 : 0, u);
  if (yardT === 1 && was < 1) { document.body.classList.add('in-yard'); $('#yard').setAttribute('aria-hidden', 'false'); window.onRoom?.('pets'); $('#yard .leave').focus?.({ preventScroll: true }); } if (yardT === 0 && was > 0) { document.body.classList.remove('yard-go'); window.onRoomLeave?.('pets'); finishLeave(); } return wide ? 0 : 0.21 * u;
}
let room = null, trans = null, transE = 0, dash = null;
const doorOf = (id) => id === 'wrapped' ? dir(BIGTOP_A).multiplyScalar(BIG).setY(1.1) : dir(ST(id).a).multiplyScalar(FACE + 0.15 + (id === 'stats' ? 1.2 : 0)).setY(id === 'stats' ? 2.9 : ['balloon', 'floss'].includes(id) ? 1.9 : 1.15);
const toScreen = (v) => { const p = v.clone().project(camera); return [(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight]; };
const iris = (el, open) => {
  const { sx: x, sy: y } = dash, big = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 24;
  const a = `circle(0px at ${x}px ${y}px)`, b = `circle(${big}px at ${x}px ${y}px)`;
  return el.animate({ clipPath: open ? [a, b] : [b, a] }, { duration: reduce ? 1 : open ? 680 : 460, easing: open ? 'cubic-bezier(.16,1,.3,1)' : 'cubic-bezier(.7,0,.84,0)', fill: 'forwards' });
};
function openRoom() {
  const p = $('#room-' + room); p.scrollTop = 0; p.setAttribute('aria-hidden', 'false');
  [dash.sx, dash.sy] = toScreen(dash.door); // open from where the door is right now
  [...p.querySelectorAll('.ri > *')].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 6)));
  p.classList.add('on', 'show'); iris(p, true);
  if (window.onRoom) window.onRoom(room);
  if (!reduce) FX.later(380, () => { const h = p.querySelector('.ri h2'); if (!h) return; const r = FX.at(h, 0, 0.5); for (let i = 0; i < 6; i++) FX.later(i * 70, () => FX.kira(r.x + Math.random() * r.w, r.y + (Math.random() - 0.5) * r.h * 1.6, { r: 10 + Math.random() * 6 })); });
  setTimeout(() => p.querySelector('.leave')?.focus?.({ preventScroll: true }), 500);
}
function enter(id, from) {
  if (room || trans || lift || yardOn || yardT > 0) return; if (id === 'pets') { room = id; pendingStamp = id; lenis?.stop(); document.body.classList.add('in-room', 'yard-go'); yardOn = true; window.pupSound?.('whoosh'); return; } room = id; pendingStamp = id; lenis?.stop(); document.body.classList.add('in-room');
  const door = doorOf(id), fwd = door.clone().sub(camera.position).setY(0).normalize(), [sx, sy] = toScreen(door);
  dash = { door, fwd, sx, sy };
  trans = { dir: 1, t0: performance.now(), dur: reduce ? 1 : 1150, opened: false };
  if (from && !reduce) { const r = FX.at(from); FX.burst(r.x, r.y, { r: 60 }); FX.ticks(r.x, r.y, { n: 8, r: 70, len: 16, dir: -Math.PI / 2, fan: 1.2 }); }
  if (!reduce) confettiBurst(door, fwd);
  window.pupSound?.('whoosh');
}
function leave() {
  if (room === 'pets') { if (!yardOn) return; yardOn = false; $('#yard').setAttribute('aria-hidden', 'true'); document.body.classList.remove('in-yard'); window.pupSound?.('whoosh'); return; }
  if (!room || trans || !dash) return; const p = $('#room-' + room); window.onRoomLeave?.(room); window.pupSound?.('whoosh');
  trans = { dir: 0 }; // hold while the iris closes
  iris(p, false).onfinish = () => {
    p.classList.remove('on', 'show'); p.getAnimations().forEach((an) => an.cancel()); p.setAttribute('aria-hidden', 'true');
    trans = { dir: -1, t0: performance.now(), dur: reduce ? 1 : 1000 };
  };
}
function finishLeave() { room = null; dash = null; document.body.classList.remove('in-room'); lenis?.start(); setTimeout(applyStamp, 350); }
// where the camera is during the dash: e = 0 standing at the stop, e = 1 just inside the doorway
const _p0 = new THREE.Vector3(), _p1 = new THREE.Vector3(), _l1 = new THREE.Vector3(), _look = new THREE.Vector3();
function applyDash(e) {
  const wind = e < 0.18 ? Math.sin(e / 0.18 * Math.PI) * 0.45 : 0;          // a small step back first
  const u = clamp((e - 0.14) / 0.86), m = u * u * u * (u * (u * 6 - 15) + 10);  // then a smooth rush forward
  _p0.copy(camera.position); _p1.copy(dash.door).addScaledVector(dash.fwd, -0.55).setY(dash.door.y + 0.2); // stop just in front of the doorway, so the door fills the frame
  camera.position.lerpVectors(_p0, _p1, m).addScaledVector(dash.fwd, -wind);
  _l1.copy(dash.door).addScaledVector(dash.fwd, 3).setY(dash.door.y); _look.lerpVectors(tmpT, _l1, Math.min(1, m * 1.4));
  camera.lookAt(_look); camera.rotateZ(Math.sin(m * Math.PI) * 0.06);
  camera.fov = baseFov + 34 * m * m; camera.updateProjectionMatrix();
}
window.enterStall = enter; window.leaveRoom = leave;

// ── back to the top: a balloon ride. Rather than rewinding past every stall, you let go of the
// balloon tied to the map and it lifts you straight up: a little crouch, chin up at the sky while
// you rise and sway on the string, then a slow turn to look down on the whole fair, and a soft
// bob as you settle into the top view. The page itself jumps to the top underneath at the start,
// so the last frame of the ride is exactly the first frame of the tour. ──
let lift = null, homeOn = false;
const home = $('#mm-home'), _lp = new THREE.Vector3(), _lf = new THREE.Vector3();
const yawPitch = (from, to) => { _lf.subVectors(to, from).normalize(); return [Math.atan2(_lf.z, _lf.x), Math.asin(clamp(_lf.y, -1, 1))]; };
const sm5 = (u) => u * u * u * (u * (u * 6 - 15) + 10);
function startLift() {
  if (lift || room || trans) return;
  const P0 = camera.position.clone(), [y0, p0] = yawPitch(P0, tmpT), [yF, pF] = yawPitch(K[0].p, K[0].t);
  lenis.scrollTo(0, { immediate: true, force: true }); lenis.stop(); armed = false;
  // a turn of more than half a circle reads as a spin; the yaw takes the short way round (angLerp)
  lift = { t0: 0, dur: 2900, P0, y0, p0, yF, pF, side: new THREE.Vector3(-Math.sin(y0), 0, Math.cos(y0)), fired: 0 };
  setActive(-1); document.body.classList.add('lifting'); mmHover = null; hideCloud(true);
  window.pupSound?.('lift');
}
// screen-space VFX along the ride: wind streaks run down past you, a few cotton puffs slip by
const liftFx = [
  [0.1, () => { FX.lines(innerWidth * 0.12, innerHeight * 0.3, { dir: Math.PI / 2, n: 6, len: 70, spread: 36, life: 0.45 }); FX.lines(innerWidth * 0.88, innerHeight * 0.36, { dir: Math.PI / 2, n: 6, len: 70, spread: 36, life: 0.45 }); }],
  [0.24, () => FX.puff(innerWidth * FX.rnd(0.15, 0.4), innerHeight * 0.18, { n: 6, size: 18, vx: -20, vy: 340, life: 0.9, spread: 2.2 })],
  [0.32, () => { FX.lines(innerWidth * 0.2, innerHeight * 0.2, { dir: Math.PI / 2, n: 5, len: 90, spread: 50, life: 0.5 }); FX.lines(innerWidth * 0.8, innerHeight * 0.24, { dir: Math.PI / 2, n: 5, len: 90, spread: 50, life: 0.5 }); }],
  [0.4, () => FX.puff(innerWidth * FX.rnd(0.6, 0.85), innerHeight * 0.12, { n: 7, size: 22, vx: 24, vy: 380, life: 1, spread: 2.4 })],
  [0.52, () => FX.puff(innerWidth * FX.rnd(0.3, 0.6), innerHeight * 0.05, { n: 5, size: 14, vx: 0, vy: 300, life: 0.8, spread: 2 })],
];
function applyLift(now) {
  const L = lift; if (!L.t0) L.t0 = now; // clocked on the frame timestamps, like the rest of the loop
  const t = clamp((now - L.t0) / L.dur), yTop = K[0].p.y;
  const rise = sm5(clamp((t - 0.08) / 0.92));                                   // up: slow start, long glide
  const dip = Math.sin(clamp(t / 0.13) * Math.PI) * 0.4;                         // the crouch before the tug
  const bob = Math.sin(Math.PI * clamp((t - 0.72) / 0.28)) * 0.045 * yTop;       // float a touch past, settle back
  const over = sm5(clamp((t - 0.38) / 0.56));                                   // drift over the plaza only once you are high
  const sway = Math.sin(t * Math.PI * 2.4) * 1.1 * (1 - t) * clamp(t / 0.2);    // swinging on the string
  _lp.set(lerp(L.P0.x, K[0].p.x, over), lerp(L.P0.y, yTop, rise) - dip + bob, lerp(L.P0.z, K[0].p.z, over)).addScaledVector(L.side, sway);
  camera.position.copy(_lp);
  const up = 0.22, pitch = t < 0.28 ? lerp(L.p0, up, smooth(t / 0.28)) : lerp(up, L.pF, inOutCubic(clamp((t - 0.28) / 0.6)));
  const yaw = angLerp(L.y0, L.yF, smooth(clamp((t - 0.18) / 0.56)));
  tmpT.set(_lp.x + Math.cos(yaw) * Math.cos(pitch) * 10, _lp.y + Math.sin(pitch) * 10, _lp.z + Math.sin(yaw) * Math.cos(pitch) * 10);
  camera.lookAt(tmpT); camera.rotateZ(Math.sin(t * Math.PI * 2.4 + 0.7) * 0.05 * (1 - t));
  camera.fov = lerp(stallFov, K[0].fov, sm5(t)) + Math.sin(t * Math.PI) * 8; shiftX = lerp(K[1].sh, 0, sm5(t)); camera.updateProjectionMatrix();
  while (L.fired < liftFx.length && t >= liftFx[L.fired][0]) liftFx[L.fired++][1]();
  if (t >= 1) endLift();
}
function endLift() {
  lift = null; baseFov = K[0].fov; camera.fov = baseFov; camera.updateProjectionMatrix();
  document.body.classList.remove('lifting'); lenis.start(); window.pupSound?.('land');
  // the title card drifts back in (setActive(0) on the next frame); a few glints land on it
  FX.later(260, () => { const h = $('#intro h1'); if (!h) return; const r = FX.at(h, 0.5, 0.5); FX.ring(r.x, r.y + r.h * 0.7, { rx: r.w * 0.55, ry: 10, life: 0.55 }); for (let i = 0; i < 5; i++) FX.later(i * 80, () => FX.kira(r.x + (Math.random() - 0.5) * r.w * 1.1, r.y + (Math.random() - 0.5) * r.h * 1.4, { r: 9 + Math.random() * 7 })); });
}
// let go of the balloon on the map: the string snaps, it squashes, then floats off the top of the screen
function releaseBalloon() {
  if (!home || reduce) return; const r = home.getBoundingClientRect(), k = FX.at(home, 0.5, 0.95);
  FX.ticks(k.x, k.y, { n: 3, r: 6, len: 10, dir: Math.PI / 2, fan: 0.7 }); FX.puff(k.x, k.y, { n: 4, size: 7, vy: 10, life: 0.5 });
  const h = r.bottom + 60;
  home.animate([
    { transform: 'translate(0,0)', opacity: 1 },
    { transform: 'translate(1px,5px) scale(1.1,.88)', opacity: 1, offset: 0.12 },
    { transform: 'translate(-5px,-34px) rotate(-9deg)', opacity: 1, offset: 0.34 },
    { transform: `translate(9px,${-h * 0.55}px) rotate(7deg)`, opacity: 1, offset: 0.7 },
    { transform: `translate(-6px,${-h}px) rotate(-5deg) scale(.75)`, opacity: 0 },
  ], { duration: 1400, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).onfinish = () => { home.classList.add('gone'); home.getAnimations().forEach((a) => a.cancel()); };
}
window.goTop = () => {
  if (lift || room || trans) return;
  if (!lenis) { scrollTo({ top: 0, behavior: 'auto' }); return; }
  const last = stopY(K.length - 1), y = lenis.animatedScroll;
  if (y > last + 4) { // from below the fair: slide back onto the big top first, then lift off from there
    lenis.scrollTo(last, { duration: clamp((y - last) / innerHeight * 0.6, 0.5, 1.1), easing: inOutCubic, lock: true, onComplete: () => requestAnimationFrame(() => { releaseBalloon(); startLift(); }) });
    return;
  }
  if (kf < 0.6) { glideTo(0, kf); return; } // already up there: a short glide is enough
  releaseBalloon(); startLift();
};
if (home) {
  home.addEventListener('click', () => { hideCloud(true); window.goTop(); });
  home.addEventListener('pointerenter', () => { if (!lift) showCloud('Float to the top', '', 0); });
  home.addEventListener('pointerleave', () => hideCloud());
  home.addEventListener('focus', () => { if (home.matches(':focus-visible') && !lift) showCloud('Float to the top', '', 0); });
  home.addEventListener('blur', () => hideCloud());
}
addEventListener('keydown', (e) => { if (e.key === 'Home' && !room && !$('dialog[open]') && !e.target.closest?.('input,textarea,[contenteditable]')) { e.preventDefault(); window.goTop(); } });

document.querySelectorAll('[data-enter]').forEach((b) => b.addEventListener('click', () => enter(b.dataset.enter, b)));
document.querySelectorAll('.room .leave,#yard .leave').forEach((b) => b.addEventListener('click', leave));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && room && !$('dialog[open]') && !$('#prize')?.classList.contains('on') && !$('#wr')?.classList.contains('on')) leave(); });

// clicking the fair itself: on a stop, the stall in front of you opens; from above, you walk to it
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
const pick = (e) => { mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mouse, camera); const h = ray.intersectObjects(hit, false)[0]; return h ? h.object.userData.stall : null; }, pickPet = (e) => { mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mouse, camera); return ray.intersectObjects(hit, false).find((h) => h.object.userData.pet || h.object.userData.wall)?.object.userData || null; };
// in the yard: stroke the pets, or tap the board to read it
let stroke = null; canvas.addEventListener('pointerdown', (e) => { if (yardT < 1 || !yardOn) return; const h = pickPet(e); if (h?.pet) { stroke = { x: e.clientX, y: e.clientY, d: 0 }; hand = e.clientX / innerWidth * 2 - 1; canvas.setPointerCapture(e.pointerId); window.onPet?.(h.pet, true); } else if (h?.wall) { e.preventDefault(); window.PupWall?.open(); } });
canvas.addEventListener('pointermove', (e) => { if (yardT < 1) return; petLook = clamp(e.clientX / innerWidth * 2.6 - 0.9, -1, 1); petLookY = clamp(0.9 - e.clientY / innerHeight * 2, -1, 1); hand = stroke ? e.clientX / innerWidth * 2 - 1 : 0; const h = pickPet(e); canvas.style.cursor = h?.pet ? 'grab' : h?.wall ? 'pointer' : ''; if (stroke && h?.pet) { stroke.d += Math.hypot(e.clientX - stroke.x, e.clientY - stroke.y); stroke.x = e.clientX; stroke.y = e.clientY; if (stroke.d > 55) { stroke.d = 0; window.onPet?.(h.pet, false); } } }); for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { stroke = null; });
canvas.addEventListener('click', (e) => {
  if (room || trans || lift) return; const id = pick(e); if (!id) return; const idx = STALLS.findIndex((s) => s.id === id) + 1;
  if (idx === active) enter(id); else scrollToStop(idx);
});
canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !room) canvas.style.cursor = !lift && pick(e) ? 'pointer' : ''; });

// ── the hour: the sky follows a clock, evening brings the lights up, and night brings fireworks ──
const V = (x, y, z) => new THREE.Vector3(x, y, z), FAIR_UTC_OFFSET = 7;
const SKY = [ // hour, top, middle, horizon, sun colour, sun, sky light, ground light, ambient, lamps
  [0, '#08060e', '#1a1129', '#5a2350', '#e9e6ff', 1.45, '#cdc6de', '#7a4a6c', 2.05, 1], [4.8, '#08060e', '#1a1129', '#5a2350', '#e9e6ff', 1.45, '#cdc6de', '#7a4a6c', 2.05, 1], [5.9, '#2b2a52', '#8a5480', '#ff9f9a', '#ffb79a', 1.5, '#c7a8cc', '#6d4a60', 1.8, 0.6],
  [7.5, '#6fa9b4', '#b0d3d2', '#f0cdd8', '#ffeedd', 2.2, '#eaf0f2', '#8a7488', 2, 0.15], [16, '#639fae', '#a9cfd0', '#f0cbd6', '#ffeedd', 2.2, '#eaf0f2', '#8a7488', 2, 0.15], [17.7, '#3b3566', '#b0567f', '#ff9d7d', '#ff9f7a', 1.7, '#c79ab8', '#6a4356', 1.8, 0.7],
  [19, '#08060e', '#1a1129', '#5a2350', '#e9e6ff', 1.45, '#cdc6de', '#7a4a6c', 2.05, 1], [24, '#08060e', '#1a1129', '#5a2350', '#e9e6ff', 1.45, '#cdc6de', '#7a4a6c', 2.05, 1]].map((r) => r.map((v) => typeof v === 'string' ? new THREE.Color(v) : v));
const stars = (() => { const p = []; for (let i = 0; i < 700; i++) { const a = Math.random() * TAU, y = 0.08 + Math.random() * 0.9, r = Math.sqrt(1 - y * y); p.push(Math.cos(a) * r * 420, y * 420, Math.sin(a) * r * 420); } const q = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(p, 3)), new THREE.PointsMaterial({ size: 2, sizeAttenuation: false, color: COL.cream, transparent: true, fog: false, depthWrite: false })); scene.add(q); return q; })();
let peekHour = null, night = 1, skyAt = -9; const _sc = new THREE.Color(); window.setFairHour = (h) => { peekHour = h; skyAt = -9; };
function setSky(h) {
  let i = 0; while (i < SKY.length - 2 && SKY[i + 1][0] <= h) i++; const A = SKY[i], B = SKY[i + 1], u = smooth(clamp((h - A[0]) / (B[0] - A[0]))), m = (k) => typeof A[k] === 'number' ? lerp(A[k], B[k], u) : _sc.copy(A[k]).lerp(B[k], u).clone();
  const g = skyC.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#' + m(1).getHexString()); gr.addColorStop(0.35, '#' + m(2).getHexString()); gr.addColorStop(0.72, '#' + m(3).getHexString()); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); skyT.needsUpdate = true;
  sun.color.copy(m(4)); sun.intensity = m(5); hemi.color.copy(m(6)); hemi.groundColor.copy(m(7)); hemi.intensity = m(8); night = m(9); scene.fog.color.copy(m(3)).lerp(m(2), 0.55); stars.material.opacity = clamp(night * 1.6 - 0.7); haloMat.opacity = night; moonParts.forEach((q) => { q.visible = night > 0.65; });
}
const FN = 150, FB = 9, TR = 3, fwGeo = new THREE.BufferGeometry(), N3 = FN * FB * TR, fwV = new Float32Array(N3 * 3), fwO = new Float32Array(N3 * 3), fwC = new Float32Array(N3 * 3), fwT = new Float32Array(N3).fill(-99), fwL = new Float32Array(N3);
fwGeo.setAttribute('position', new THREE.BufferAttribute(fwO, 3)); fwGeo.setAttribute('vel', new THREE.BufferAttribute(fwV, 3)); fwGeo.setAttribute('col', new THREE.BufferAttribute(fwC, 3)); fwGeo.setAttribute('t0', new THREE.BufferAttribute(fwT, 1)); for (let i = 0; i < N3; i++) fwL[i] = i % TR; fwGeo.setAttribute('lag', new THREE.BufferAttribute(fwL, 1));
const fwM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { T: { value: 0 }, H: { value: 800 } },
  vertexShader: 'attribute vec3 vel,col;attribute float t0,lag;uniform float T,H;varying vec3 c;void main(){float t=T-t0-lag*.05;float l=t/2.5;float on=step(0.,t)*step(l,1.);float d=(1.-exp(-t*2.1))/2.1;vec3 p=position+vel*d+vec3(0.,-2.4*t*t*.5,0.);float f=pow(max(0.,1.-l),1.4)*(1.-lag*.28);f*=.75+.25*sin(T*26.+vel.x*9.+vel.y*7.);c=mix(col,vec3(1.),max(0.,.35-t*3.))*f*on;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=on*H*(1.75-lag*.4)*smoothstep(-.1,.45,t)/-q.z;}',
  fragmentShader: 'varying vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c*smoothstep(1.,.1,d)*2.6,1.);}' });
const fw = new THREE.Points(fwGeo, fwM); fw.frustumCulled = false; fw.raycast = () => {}; scene.add(fw);
let fwI = 0, fwNext = 1.5; const FC = [COL.pink, COL.cyan, COL.gold, '#ff7a8f', '#c9a6ff', COL.cream];
function firework(p, kind, size = 1) { const cq = camera.quaternion.clone(), fv = V(0, 0, 0);
  const b = fwI++ % FB, c1 = new THREE.Color(FC[Math.floor(Math.random() * 6)]), c2 = Math.random() < 0.4 ? new THREE.Color(COL.cream) : c1; if (kind === 'heart') c1.set(COL.pink);
  for (let i = 0; i < FN; i++) { let x, y, z, s = 13 * size; const t = i / FN * TAU;
    if (kind === 'heart') { x = Math.pow(Math.sin(t), 3); y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16; z = 0; const k = i % 3 ? 1 : 0.62; x *= k * 1.1; y *= k * 1.1; }
    else if (kind === 'star') { const q = t * 5 / TAU, f = q - Math.floor(q), k = 0.42 + 0.58 * Math.abs(f - 0.5) * 2; x = Math.sin(t) * k * 1.15; y = Math.cos(t) * k * 1.15; z = 0; }
    else { const u = Math.random() * 2 - 1, r = Math.sqrt(1 - u * u), k = kind === 'ring' ? 1 : 0.55 + Math.random() * 0.5; if (kind === 'ring') { x = Math.cos(t); y = Math.sin(t) * 0.35; z = Math.sin(t) * 0.9; } else { x = Math.cos(t * 7) * r * k; y = u * k; z = Math.sin(t * 7) * r * k; } }
    const c = i % 4 ? c1 : c2; for (let k = 0; k < TR; k++) { const j = (b * FN + i) * TR + k; fv.set(x * s, y * s, z * s).applyQuaternion(cq); fwV.set([fv.x, fv.y, fv.z], j * 3); fwO.set([p.x, p.y, p.z], j * 3); fwC.set([c.r, c.g, c.b], j * 3); fwT[j] = T; } }
  ['position', 'vel', 'col', 't0'].forEach((k) => { fwGeo.attributes[k].needsUpdate = true; });
}
function stepSky(dt) {
  fwM.uniforms.T.value = T; fwM.uniforms.H.value = innerHeight * renderer.getPixelRatio(); const h = peekHour ?? (Date.now() / 36e5 + FAIR_UTC_OFFSET) % 24; if (Math.abs(h - skyAt) > 0.02) { skyAt = h; setSky(h); }
  if (reduce || night < 0.8 || document.hidden || (fwNext -= dt) > 0) return; fwNext = 1.3 + Math.random() * 2.4; const iso = kf < 0.4, f = V(0, 0, 0); camera.getWorldDirection(f).setY(0).normalize();
  const p = iso ? V((Math.random() - 0.5) * 70 - 6, 20 + Math.random() * 12, -36 - Math.random() * 10) : camera.position.clone().addScaledVector(f, 72).add(V(-f.z, 0, f.x).multiplyScalar((Math.random() - 0.5) * 62)).setY(24 + Math.random() * 20); firework(p, ['burst', 'heart', 'ring', 'star'][Math.floor(Math.random() * 4)], iso ? 0.8 : 1);
}
// a balloon let go at the balloon stand really flies off over the fair
const freed = []; window.fairBalloon = (color) => { const s = ST('balloon'), b = new THREE.Group(), ball = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 14), new THREE.MeshToonMaterial({ color, gradientMap: toonRamp })); ball.scale.y = 1.18; b.add(ball); b.position.copy(dir(s.a).multiplyScalar(FACE - 1)).setY(2.4); b.visible = false; scene.add(b); freed.push({ b, t: 0 }); };
const stepFreed = (dt) => { if (room) return; for (let i = freed.length - 1; i >= 0; i--) { const f = freed[i]; f.t += dt; f.b.visible = true; f.b.position.y += (1.1 + f.t * 0.35) * dt; f.b.position.x += Math.sin(f.t * 1.5) * 0.5 * dt; if (f.b.position.y > 40) { scene.remove(f.b); freed.splice(i, 1); } } };

// ── loop ───────────────────────────────────────────────────────────────────
function resize() { renderer.setSize(innerWidth, innerHeight, false); buildKeys(); }
addEventListener('resize', resize); resize();
let wheelA = 0, smoothY = scrollY, last = performance.now(), T = 0, kf = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  lenis?.raf(now); maybeSnap(now);
  const target = lenis ? lenis.animatedScroll : scrollY;
  if (Math.abs(target - smoothY) > innerHeight * 3 || reduce) smoothY = target;
  smoothY = target; // Lenis already eases the wheel; a second glide here only added delay
  const p = progress(smoothY); kf = keyFromProgress(p);
  if (lift) applyLift(now); else cameraAt(kf); const shiftY = stepYard();
  if (shiftX || shiftY) camera.setViewOffset(innerWidth, innerHeight, -shiftX * innerWidth, shiftY * innerHeight, innerWidth, innerHeight); else camera.clearViewOffset();
  // the walk-in / walk-out transition
  if (trans && trans.dir) {
    const k = clamp((now - trans.t0) / trans.dur); transE = trans.dir > 0 ? k : 1 - k;
    if (trans.dir > 0 && !trans.opened && k > 0.6) { trans.opened = true; openRoom(); }
    if (k >= 1) { const d = trans.dir; trans = null; if (d < 0) { transE = 0; finishLeave(); } }
  }
  if (transE > 0 && dash) applyDash(transE); else if (!lift && camera.fov !== baseFov) { camera.fov = baseFov; camera.updateProjectionMatrix(); }
  const x = p * (K.length - 1), near = Math.round(x);
  if (!lift) setActive(Math.abs(x - near) < HOLD + 0.08 ? near : -1);
  const ch = lift ? homeOn : !room && !trans && kf > 0.6; // the balloon is there whenever you are down in the fair
  if (ch !== homeOn && home) { homeOn = ch; if (ch) home.classList.remove('gone'); document.body.classList.toggle('can-home', ch); }
  if (you) { // you on the minimap: where the camera stands, and which way it looks
    let x = camera.position.x * MMK, y = camera.position.z * MMK; const r = Math.hypot(x, y); if (r > 44) { x *= 44 / r; y *= 44 / r; }
    const h = Math.atan2(tmpT.z - camera.position.z, tmpT.x - camera.position.x) * 180 / Math.PI;
    you.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`); youHead.setAttribute('transform', `rotate(${h.toFixed(1)})`);
    you.classList.toggle('sky', camera.position.y > 12);
  }
  document.documentElement.style.setProperty('--tilt', clamp(1 - camera.position.y / 30).toFixed(3));
  // fog follows the camera height so the top view stays crisp and the street view gets depth
  scene.fog.near = Math.max(50, camera.position.distanceTo(tmpT) * 1.12); scene.fog.far = scene.fog.near + 150;
  // the wheel never stops, even with animations turned down on the visitor's device: it is slow and far away
  wheelA += dt * 0.17; wheel.userData.rim.rotation.z = wheelA; wheel.userData.gondolas.forEach((g, i) => { g.rotation.z = -wheelA + (reduce ? 0 : Math.sin(T * 1.1 + i * 1.9) * 0.05); });
  // life: bulbs twinkle, fish swim, ducks slide, the wheel turns, the flag waves
  if (!reduce) {
    bulbs.forEach((b, i) => { const k = 0.55 + 0.45 * Math.max(0, Math.sin(T * 2.2 + b.ph)); haloCol[i * 3] = b.c.r * k; haloCol[i * 3 + 1] = b.c.g * k; haloCol[i * 3 + 2] = b.c.b * k; });
    haloGeo.attributes.color.needsUpdate = true;
    clouds.children.forEach((c) => { c.position.x += Math.sin(T * 0.1 + c.userData.v * 9) * 0.004; c.position.y += Math.sin(T * 0.6 + c.userData.v * 20) * 0.003; });
    wheelLights();
    ST('quotes').group.userData.fish.forEach((o) => { const q = T * o.s + o.p; o.f.position.x = Math.cos(q) * o.r; o.f.position.z = 2.5 + Math.sin(q) * o.r; o.f.rotation.y = -q - Math.PI / 2; });
    ST('range').group.children.forEach((c) => { const d = c.userData.duck; if (d) { const u = d.i * 0.75 + (d.r % 2 ? -1 : 1) * T * 0.45, m = 4.5; c.position.x = (((u % m) + m) % m) - m / 2; } });
    const fl = ST('wrapped').group.userData.flag; fl.rotation.y = Math.sin(T * 2.4) * 0.25;
  } else if (T < 0.06) { bulbs.forEach((b, i) => { haloCol[i * 3] = b.c.r; haloCol[i * 3 + 1] = b.c.g; haloCol[i * 3 + 2] = b.c.b; }); haloGeo.attributes.color.needsUpdate = true; }
  stepConfetti(dt); stepSky(dt); stepFreed(dt); stepPets(dt);
  if (!reduce) {
    walkers.forEach((w) => { w.a += w.v * dt / w.r; const hop = Math.abs(Math.sin(T * 7 + w.ph)) * 0.08; w.p.position.set(Math.cos(w.a) * w.r, 0, Math.sin(w.a) * w.r); w.p.userData.inner.position.y = hop; const s = Math.sign(w.v); w.p.rotation.y = Math.atan2(-Math.sin(w.a) * s, Math.cos(w.a) * s); w.p.userData.tail.rotation.y = Math.sin(T * 14 + w.ph) * 0.5; });
    sitters.forEach((q) => { q.p.userData.inner.rotation.z = Math.sin(T * 1.4 + q.ph) * 0.06; q.p.userData.tail.rotation.y = Math.sin(T * 10 + q.ph) * 0.6; });
    floaters.forEach((f) => { f.b.position.y += f.v * dt; f.b.position.x = f.o.x + Math.sin(T * 0.8 + f.ph) * 0.6 + (f.b.position.y - 3.6) * 0.08; f.b.rotation.z = Math.sin(T * 1.3 + f.ph) * 0.12; if (f.b.position.y > 36) f.b.position.y = 3.6; });
  }
  // inside a room the fair is hidden: stop drawing it until you walk back out
  if (room && !trans && transE >= 1) return;
  renderer.render(scene, camera);
}
ST('range').group.children.forEach((c) => { if (c.userData.duck) c.traverse((o) => { o.castShadow = false; }); }); ST('quotes').group.userData.fish.forEach((o) => { o.f.castShadow = false; }); ST('wrapped').group.userData.flag.castShadow = false; // things that move don't write into the static shadow map
renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; // stalls, trees and prizes never move: draw their shadows once
requestAnimationFrame(frame);
document.body.classList.add('ready');
Promise.all(['800 40px "Grenze Gotisch"', '600 40px "Grenze Gotisch"'].map((f) => document.fonts.load(f))).then(() => painted.forEach(({ c, draw, t }) => { const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true; })).catch(() => {});
