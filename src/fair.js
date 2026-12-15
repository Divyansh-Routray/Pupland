// Pupland fair: a small night fairground built in code (three.js), toured by scroll.
// Scroll architecture follows Motion Lab: one tall section + sticky stage, one rAF loop
// that polls a smoothed scrollY, progress 0..1 mapped onto camera keyframes with hold zones.
import * as THREE from 'three';
import Lenis from 'lenis';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';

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
  cyan: '#22d3ee', cyanD: '#0891b2', cyanDD: '#0f766e', pink: '#f472b6', pinkD: '#db2777',
  cream: '#f8fafc', ink: '#0f172a', plaza: '#1e293b', grass: '#4ade80', wood: '#f59e0b',
  gold: '#fbbf24', plum: '#f472b6', navy: '#22d3ee', slate: '#94a3b8', sky: '#22d3ee', blush: '#f472b6',
};

// ── stalls (order = tour order) ────────────────────────────────────────────
export const STALLS = [
  { id: 'arcade', name: 'Arcade', verb: 'Enter the arcade', line: 'Claw machine full of plushies. Each catch hides a clip from the stream.' },
  { id: 'range', name: 'Shooting range', verb: 'Step up to the range', line: 'Ten shots at gliding ducks. More hits, rarer clip.' },
  { id: 'quotes', name: 'Kingyo scooping', verb: 'Pick up a poi', line: 'Scoop a goldfish with a paper poi. Its colour picks the quote you get.' },
  { id: 'stats', name: 'Scoreboard', verb: 'Read the scoreboard', line: 'Panics, deaths, rage quits and hours, counted up from the streams.' },
  { id: 'cinema', name: 'Message wall', verb: 'Leave a message', line: 'Notes, doodles and little clips from chat, pinned up for Pup.' },
  { id: 'wrapped', name: 'The big top', verb: 'Open Pup Wrapped', line: 'The year on stream as a story you tap through, with a card pack at the end.' },
];
const RING = 15, FACE = 13.2, BIG = 4.2; // stall ring radius, stall facade radius, big top radius
const ang = (i) => -Math.PI / 2 + i * (TAU / 5); // five stalls round the plaza
const dir = (a) => new THREE.Vector3(Math.cos(a), 0, Math.sin(a));

// ── renderer ───────────────────────────────────────────────────────────────
const canvas = $('#fair');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0f172a, 60, 220);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 500);

{ // sky: a vertical gradient, ink at the top, dusty plum at the horizon
  const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#0f172a'); gr.addColorStop(0.5, '#1e293b'); gr.addColorStop(0.85, '#334155'); gr.addColorStop(1, '#475569');
  g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; scene.background = t;
}
scene.add(new THREE.HemisphereLight(0xf8fafc, 0xf472b6, 2.3));
const sun = new THREE.DirectionalLight(0x22d3ee, 1.5); sun.position.set(-26, 48, 18); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 10, far: 120 }); sun.shadow.radius = 4; sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.06;
scene.add(sun);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;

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
const FONT = '"Fredoka", "Nunito", system-ui, sans-serif';
// a painted sign board: real words, so nothing on the fair reads as gibberish
const sign = (text, { w = 1024, h = 256, bg = '#ffffff', fg = COL.ink, edge = COL.cyan, font = FONT, size = 120, weight = 600, sub, bulbs } = {}) => tex(w, h, (g) => {
  g.fillStyle = bg; g.beginPath(); g.roundRect(6, 6, w - 12, h - 12, 28); g.fill();
  g.lineWidth = 8; g.strokeStyle = edge; g.stroke();
  if (bulbs) { g.fillStyle = COL.gold; for (let x = 40; x < w - 30; x += 46) { g.beginPath(); g.arc(x, 26, 9, 0, TAU); g.fill(); g.beginPath(); g.arc(x, h - 26, 9, 0, TAU); g.fill(); } }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${weight} ${size}px ${font}`;
  g.fillText(text, w / 2, sub ? h * 0.42 : h / 2 + 4, w - 80);
  if (sub) { g.font = `500 ${Math.round(size * 0.32)}px ${FONT}`; g.fillStyle = edge; g.fillText(sub, w / 2, h * 0.76, w - 80); }
});

const M = {}; // shared materials
const toonRamp = (() => { const d = new Uint8Array([34, 211, 238, 244, 114, 182, 15, 23, 42]); const t = new THREE.DataTexture(d, 3, 1, THREE.RGBFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const lam = (color, o = {}) => new THREE.MeshToonMaterial({ color, gradientMap: toonRamp, ...o });
M.cream = lam(COL.cream); M.ink = lam(COL.slate); M.wood = lam(COL.wood); M.cyan = lam(COL.cyan); M.pink = lam(COL.pink);
M.dark = new THREE.MeshBasicMaterial({ color: '#7b6aa8' });
M.glowC = new THREE.MeshBasicMaterial({ color: COL.cyan }); M.glowP = new THREE.MeshBasicMaterial({ color: COL.pink }); M.glowG = new THREE.MeshBasicMaterial({ color: COL.gold });

// ── light bulbs: one instanced mesh for the bulbs, one Points layer for their halos ──
const bulbs = []; // {p:Vector3, c:Color, ph:number}
const pennants = []; const PEN_COLS = ['#f472b6', '#22d3ee', '#fbbf24', '#f8fafc', '#c084fc'].map((c) => new THREE.Color(c));
const BULB_COLS = [new THREE.Color(COL.gold), new THREE.Color(COL.pink), new THREE.Color(COL.cyan), new THREE.Color(COL.cream)];
const addBulb = (p, ci) => bulbs.push({ p: p.clone(), c: BULB_COLS[ci % 4], ph: Math.random() * TAU });
const catenary = (a, b, n, sag, ci0 = 0, parent = null) => { // a string of bulbs hanging between two points
  const pts = [];
  const side = new THREE.Vector3().subVectors(b, a).setY(0).normalize(), nrm = new THREE.Vector3(-side.z, 0, side.x);
  for (let i = 1; i < n; i++) { const t = i / n, p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * sag; pts.push(p); pennants.push({ p, nrm, c: PEN_COLS[(ci0 + i) % PEN_COLS.length] }); }
  const geo = new THREE.BufferGeometry().setFromPoints([a, ...pts, b]);
  (parent || scene).add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x9aa7c0 })));
};
const halo = tex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });

// ── the ground ─────────────────────────────────────────────────────────────
{
  const ground = new THREE.Mesh(new THREE.CircleGeometry(160, 64), lam(COL.grass)); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  // plaza paving: concentric rings, drawn once
  const paving = tex(1024, 1024, (g, w) => {
    g.fillStyle = COL.plaza; g.fillRect(0, 0, w, w); const c = w / 2;
    for (let r = 40; r < c; r += 34) { g.strokeStyle = 'rgba(31,63,69,.07)'; g.lineWidth = 3; g.beginPath(); g.arc(c, c, r, 0, TAU); g.stroke(); }
    for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; g.beginPath(); g.moveTo(c + Math.cos(a) * 60, c + Math.sin(a) * 60); g.lineTo(c + Math.cos(a) * c, c + Math.sin(a) * c); g.stroke(); }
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
  const greens = ['#4ade80', '#86efac', '#22d3ee', '#f472b6', '#fbbf24'].map((c) => new THREE.Color(c));
  const rnd = (s) => { const x = Math.sin(s * 999.13) * 43758.5453; return x - Math.floor(x); };
  let k = 0;
  for (let i = 0; i < N; i++) {
    const a = rnd(i + 1) * TAU, r = 28 + rnd(i + 7) * 40, s = 0.8 + rnd(i + 3) * 0.7, x = Math.cos(a) * r, z = Math.sin(a) * r, col = greens[i % 7 === 0 ? 3 : i % 5];
    [[0, 2.4, 0, 1.3], [-0.7, 1.9, 0.3, 0.95], [0.75, 2.0, -0.2, 1.0]].forEach(([dx, dy, dz, rr]) => { m4.compose(new THREE.Vector3(x + dx * s, dy * s + 0.6, z + dz * s), new THREE.Quaternion(), new THREE.Vector3(rr * s, rr * s * 0.92, rr * s)); trees.setMatrixAt(k, m4); trees.setColorAt(k++, col); });
    m4.compose(new THREE.Vector3(x, 0.6 * s, z), new THREE.Quaternion(), new THREE.Vector3(s, 1.2 * s, s)); trunks.setMatrixAt(i, m4);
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
  const ban = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 0.78), new THREE.MeshBasicMaterial({ map: sign('Pup Wrapped', { bg: COL.cream, fg: COL.ink, edge: COL.pinkD, size: 130 }), transparent: true })); ban.position.set(0, 2.95, 0.85); door.add(ban);
  g.add(door);
  tagAll(g, 'wrapped'); g.traverse((o) => { if (o.isMesh && o !== warm) o.castShadow = true; }); scene.add(g); STALLS[5].group = g;
  STALLS[5].front = dir(BIGTOP_A).multiplyScalar(BIG); STALLS[5].a = BIGTOP_A;
  // bulbs round the roof edge
  for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; addBulb(new THREE.Vector3(Math.cos(a) * (BIG + 0.55), 3.42, Math.sin(a) * (BIG + 0.55)), i); }
}

// ── pups: little chibi dogs that wander the plaza (and sit on the range counter as prizes) ──
// Each pup is ONE merged low-poly mesh with vertex colours (was 17 meshes), cached per colour pair,
// plus a separate tail so it can wag. Walking pups use a soft blob shadow, not the shadow map.
const pupCache = new Map(), pupMat = lam(0xffffff, { vertexColors: true });
const blobGeo = new THREE.CircleGeometry(0.42, 20), blobMat = new THREE.MeshBasicMaterial({ color: '#0f172a', transparent: true, opacity: 0.14, depthWrite: false });
function pupGeometry(col, ear) {
  const key = col + ear; if (pupCache.has(key)) return pupCache.get(key);
  const parts = [], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color();
  const sp = (r, color, x, y, z, sx = 1, sy = 1, sz = 1, rz = 0, seg = 12) => {
    const g = new THREE.SphereGeometry(r, seg, Math.max(6, seg - 3)); q.setFromEuler(new THREE.Euler(0, 0, rz)); m4.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(sx, sy, sz)); g.applyMatrix4(m4);
    c.set(color); const n = g.attributes.position.count, arr = new Float32Array(n * 3); for (let i = 0; i < n; i++) { arr[i * 3] = c.r; arr[i * 3 + 1] = c.g; arr[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(arr, 3)); parts.push(g);
  };
  sp(0.3, col, 0, 0.34, -0.02, 1.05, 0.9, 1.25, 0, 14); sp(0.27, col, 0, 0.7, 0.26, 1, 1, 1, 0, 14);
  sp(0.11, '#ffffff', 0, 0.63, 0.5, 1.1, 0.8, 0.9); sp(0.04, '#2a2433', 0, 0.67, 0.6, 1, 1, 1, 0, 8);
  [-1, 1].forEach((s2) => { sp(0.035, '#2a2433', s2 * 0.1, 0.75, 0.49, 1, 1, 1, 0, 8); sp(0.04, '#ffb3cf', s2 * 0.17, 0.65, 0.45, 1, 0.6, 0.5, 0, 8); sp(0.1, ear, s2 * 0.22, 0.76, 0.2, 0.55, 1.35, 0.6, s2 * 0.55, 10); [0.18, -0.2].forEach((z) => sp(0.075, col, s2 * 0.15, 0.08, z, 1, 0.8, 1.2, 0, 8)); });
  const g = mergeGeometries(parts); parts.forEach((p) => p.dispose()); pupCache.set(key, g); return g;
}
function makePup(col = '#f8fafc', ear = '#f59e0b', scale = 1, cast = false) {
  const g = new THREE.Group(), inner = new THREE.Group(); g.add(inner);
  const body = new THREE.Mesh(pupGeometry(col, ear), pupMat); body.userData.ink = true; body.castShadow = cast; inner.add(body);
  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), lam(ear)); tail.position.set(0, 0.5, -0.4); tail.scale.set(1, 1, 1.4); inner.add(tail);
  if (!cast) { const blob = new THREE.Mesh(blobGeo, blobMat); blob.rotation.x = -Math.PI / 2; blob.position.y = 0.02; blob.scale.set(0.9, 1.15, 1); g.add(blob); }
  g.userData.tail = tail; g.userData.inner = inner; g.scale.setScalar(scale);
  return g;
}

// ── the five stalls ────────────────────────────────────────────────────────
const box = (w, h, d, m) => new THREE.Mesh(Array.isArray(m) ? new THREE.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, Math.min(0.14, Math.min(w, h, d) * 0.32)), m);
const at = (o, x, y, z) => (o.position.set(x, y, z), o);
const signPlane = (t, w, h) => new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true }));
const builders = {
  arcade(g) { // a small hall with cyan neon edges and three lit cabinets inside
    g.add(at(box(5.4, 3.6, 4, lam(COL.navy)), 0, 1.8, -0.4));
    const top = tex(256, 256, (c) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? COL.pink : COL.navy; c.fillRect(x * 32, y * 32, 32, 32); } });
    const roof = at(box(5.6, 0.25, 4.2, [M.pink, M.pink, lam(0xffffff, { map: top }), M.pink, M.pink, M.pink]), 0, 3.72, -0.4); g.add(roof);
    [[-2.7, 1.8, 1.6, 0.08, 3.6, 0.08], [2.7, 1.8, 1.6, 0.08, 3.6, 0.08], [0, 3.6, 1.62, 5.5, 0.08, 0.08], [0, 0.06, 1.62, 5.5, 0.08, 0.08]].forEach(([x, y, z, w, h, d]) => g.add(at(box(w, h, d, M.glowC), x, y, z)));
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.3), M.dark), 0, 1.15, 1.605));
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.5), new THREE.MeshBasicMaterial({ color: '#f472b6' })), 0, 0.25, 1.607));
    [[-0.75, COL.cyan], [0, COL.pink], [0.75, COL.cyan]].forEach(([x, c]) => { g.add(at(box(0.56, 1.6, 0.12, lam('#ffffff')), x, 0.8, 1.68)); g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.36), new THREE.MeshBasicMaterial({ color: c })), x, 1.3, 1.745)); g.add(at(box(0.5, 0.06, 0.2, M.ink), x, 0.98, 1.8)); });
    g.add(at(signPlane(sign('ARCADE', { font: '"Press Start 2P", monospace', size: 88, weight: 400, fg: COL.pinkD, edge: COL.cyan }), 3.8, 0.95), 0, 2.95, 1.63));
    for (let i = 0; i <= 12; i++) addBulb(g.localToWorld(new THREE.Vector3(-2.6 + i * 5.2 / 12, 3.85, 1.7)), i * 2 + 1);
  },
  range(g) { // a booth with a striped awning, a counter and three rows of ducks
    const back = at(box(5.4, 3.2, 0.3, lam('#a8e8e1')), 0, 1.6, -1.6); g.add(back);
    [-2.7, 2.7].forEach((x) => g.add(at(box(0.3, 3.2, 3.4, lam(COL.cream)), x, 1.6, 0)));
    const st = stripes(COL.pink, COL.cream, 14), aw = at(box(5.9, 0.12, 2.6, [M.pink, M.pink, lam(0xffffff, { map: st }), lam(0xffffff, { map: st }), M.pink, M.pink]), 0, 3.4, 1.0); aw.rotation.x = 0.32; g.add(aw);
    const vf = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 0.5), lam(0xffffff, { map: scallops(COL.pink, COL.cream, 14), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })); at(vf, 0, 2.75, 2.25); g.add(vf);
    g.add(at(box(5.4, 1.1, 0.7, lam(COL.cream)), 0, 0.55, 1.6)); g.add(at(box(5.5, 0.1, 0.8, M.pink), 0, 1.12, 1.6));
    const duckM = new THREE.MeshBasicMaterial({ color: '#fbbf24' }), beakM = new THREE.MeshBasicMaterial({ color: '#f59e0b' });
    [1.42, 1.98].forEach((y, r) => { g.add(at(box(5, 0.06, 0.2, M.cream), 0, y - 0.2, -1.4)); for (let i = 0; i < 6; i++) { const d = new THREE.Group(); d.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), duckM), 0, 0, 0)); d.children[0].scale.set(1.3, 0.85, 0.6); d.add(at(new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), duckM), 0.14 * (r ? -1 : 1), 0.16, 0)); d.add(at(box(0.1, 0.05, 0.05, beakM), 0.25 * (r ? -1 : 1), 0.16, 0)); at(d, -2 + i * 0.8, y, -1.35); d.userData.duck = { r, i, y }; g.add(d); } });
    const tg = tex(128, 128, (c) => { ['#f8fafc', '#f472b6', '#f8fafc', '#f472b6'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(64, 64, 60 - i * 15, 0, TAU); c.fill(); }); });
    [-1.6, 0, 1.6].forEach((x) => g.add(at(new THREE.Mesh(new THREE.CircleGeometry(0.22, 24), new THREE.MeshBasicMaterial({ map: tg })), x, 2.42, -1.44)));
    [[-2.25, '#f472b6', '#db2777'], [2.25, '#22d3ee', '#0891b2']].forEach(([x, c, e]) => { const pz = makePup(c, e, 0.75, true); pz.position.set(x, 1.17, 1.55); pz.rotation.y = x < 0 ? 0.35 : -0.35; g.add(pz); });
    g.add(at(signPlane(sign('Shooting range', { bg: COL.cream, fg: COL.ink, edge: COL.pinkD, size: 104 }), 3.6, 0.9), 0, 4.0, 1.6));
    for (let i = 0; i <= 12; i++) addBulb(g.localToWorld(new THREE.Vector3(-2.9 + i * 5.8 / 12, 2.5, 2.3)), i);
  },
  quotes(g) { // a wooden booth with cyan noren, paper lanterns and a round pool out front
    g.add(at(box(5, 3, 0.3, lam(COL.plum)), 0, 1.5, -1.5));
    [-2.4, 2.4].forEach((x) => g.add(at(box(0.25, 3.4, 0.25, M.wood), x, 1.7, 1.2)));
    g.add(at(box(5.3, 0.3, 3.2, M.wood), 0, 3.4, -0.1));
    const ro = at(box(5.6, 0.12, 3.6, lam(COL.cyanD)), 0, 3.62, -0.1); g.add(ro);
    const noren = tex(512, 256, (c, w, h) => { for (let i = 0; i < 5; i++) { c.fillStyle = COL.cyan; c.fillRect(i * w / 5 + 3, 0, w / 5 - 6, h); } c.fillStyle = COL.ink; c.font = `600 54px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('金魚', w / 2, h * 0.55); c.fillStyle = '#fb7185'; c.beginPath(); c.ellipse(w / 2 + 120, h * 0.55, 30, 18, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(w / 2 + 92, h * 0.55); c.lineTo(w / 2 + 70, h * 0.4); c.lineTo(w / 2 + 70, h * 0.7); c.fill(); });
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.9), new THREE.MeshBasicMaterial({ map: noren, side: THREE.DoubleSide })), 0, 2.48, 1.25));
    // the pool
    g.add(at(new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.75, 0.5, 40), M.cream), 0, 0.25, 2.5));
    const water = at(new THREE.Mesh(new THREE.CircleGeometry(1.55, 40), new THREE.MeshBasicMaterial({ color: '#4fc2b9' })), 0, 0.52, 2.5); water.rotation.x = -Math.PI / 2; g.add(water);
    const fb = (c) => new THREE.MeshBasicMaterial({ color: c }), fishM = [fb('#fb7185'), fb('#f472b6'), fb(COL.cream), fb('#fbbf24'), fb('#0f172a')];
    g.userData.fish = fishM.map((m, i) => { const f = at(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 6), m), 0, 0.56, 2.5); f.scale.set(1.6, 0.5, 0.9); g.add(f); return { f, r: 0.4 + (i % 3) * 0.35, s: 0.5 + i * 0.13, p: i * 1.7 }; });
    g.add(at(signPlane(sign('Kingyo scooping', { fg: COL.ink, edge: COL.cyan, size: 100 }), 3.6, 0.9), 0, 4.15, 1.3));
    for (let i = 0; i < 7; i++) { const x = -2.2 + i * 4.4 / 6; const l = at(new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? COL.pink : '#ff7a6a' })), x, 3.12, 1.48); l.scale.set(0.8, 1.15, 0.8); g.add(l); }
  },
  stats(g) { // a square tent with a big lit scoreboard over the entrance
    const side = stripes(COL.cyan, COL.cream, 10);
    g.add(at(box(4.8, 2.6, 4.8, [lam(0xffffff, { map: side }), lam(0xffffff, { map: side }), M.cream, M.cream, lam(0xffffff, { map: side }), lam(0xffffff, { map: side })]), 0, 1.3, -0.6));
    const roof = at(new THREE.Mesh(new THREE.ConeGeometry(3.7, 2.8, 4, 1, true), lam(0xffffff, { map: stripes(COL.cyan, COL.cream, 16), side: THREE.DoubleSide })), 0, 4.0, -0.6); roof.rotation.y = Math.PI / 4; g.add(roof);
    g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.1), M.dark), 0, 1.05, 1.81));
    [-1.9, 1.9].forEach((x) => g.add(at(box(0.15, 3.6, 0.15, M.ink), x, 1.8, 2.2)));
    const panic = (window.CONFIG?.stats || (typeof CONFIG !== 'undefined' ? CONFIG.stats : [])).find?.((r) => r[0] === 'panic');
    const board = sign(panic ? (+panic[2]).toLocaleString('en') : '1,284', { w: 1024, h: 384, bg: '#1f4f55', fg: '#ffffff', edge: COL.cyan, size: 200, sub: 'panics so far' });
    g.add(at(box(4.1, 1.5, 0.2, M.ink), 0, 3.45, 2.2)); g.add(at(signPlane(board, 3.9, 1.35), 0, 3.45, 2.31));
    g.add(at(new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.5, 6), M.glowP), 0, 6.15, -0.6));
  },
  cinema(g) { // a notice board with a bulb-lit marquee and posters
    g.add(at(box(5.4, 4.2, 4, lam(COL.plum)), 0, 2.1, -0.4));
    g.add(at(box(5.6, 0.25, 4.2, lam(COL.pink)), 0, 4.3, -0.4));
    g.add(at(box(2, 2.4, 0.1, M.dark), 0, 1.2, 1.6));
    g.add(at(box(5.8, 1.2, 1, M.pink), 0, 3.3, 1.9));
    g.add(at(signPlane(sign('Message wall', { bg: COL.cream, fg: COL.ink, edge: COL.pinkD, size: 116, sub: 'Notes for Pup  ·  from chat', bulbs: true, h: 300 }), 5.4, 1.15), 0, 3.3, 2.41));
    const poster = (a, b, t1, t2, art) => tex(256, 384, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = COL.ink; c.font = `600 30px ${FONT}`; c.textAlign = 'center'; c.fillText(t1, w / 2, h - 62); c.fillText(t2, w / 2, h - 28); art(c, w / 2, h * 0.4); });
    const ghost = (c, x, y) => { c.fillStyle = COL.cream; c.beginPath(); c.arc(x, y - 10, 56, Math.PI, 0); c.lineTo(x + 56, y + 60); for (let i = 0; i < 4; i++) c.quadraticCurveTo(x + 42 - i * 28, y + 40, x + 28 - i * 28, y + 60); c.closePath(); c.fill(); c.fillStyle = COL.ink; [-20, 20].forEach((d) => { c.beginPath(); c.ellipse(x + d, y - 10, 8, 12, 0, 0, TAU); c.fill(); }); };
    const notes = (c, x, y) => { c.fillStyle = COL.ink; c.strokeStyle = COL.ink; c.lineWidth = 8; [[-34, 30], [30, 10]].forEach(([dx, dy]) => { c.beginPath(); c.ellipse(x + dx, y + dy, 22, 16, -0.4, 0, TAU); c.fill(); c.beginPath(); c.moveTo(x + dx + 18, y + dy - 4); c.lineTo(x + dx + 18, y + dy - 90); c.stroke(); }); c.lineWidth = 14; c.beginPath(); c.moveTo(x - 16, y - 64); c.lineTo(x + 48, y - 84); c.stroke(); };
    [[-1.85, poster(COL.cyan, COL.cream, 'Panic', 'symphony', notes)], [1.85, poster(COL.pink, COL.cream, 'Haunted', 'mansion', ghost)]].forEach(([x, t]) => { g.add(at(box(1.15, 1.65, 0.08, M.cream), x, 1.45, 1.62)); g.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1, 1.5), new THREE.MeshBasicMaterial({ map: t })), x, 1.45, 1.67)); });
    for (let i = 0; i <= 14; i++) addBulb(g.localToWorld(new THREE.Vector3(-2.9 + i * 5.8 / 14, 2.66, 2.42)), 0);
  },
};
STALLS.slice(0, 5).forEach((s, i) => {
  const g = new THREE.Group(), a = ang(i), p = dir(a).multiplyScalar(RING);
  g.position.copy(p); g.lookAt(0, 0, 0); scene.add(g); g.updateMatrixWorld();
  builders[s.id](g); tagAll(g, s.id); g.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  s.group = g; s.a = a; s.front = dir(a).multiplyScalar(FACE);
  // a lamp post on each side of the stall front
  [-1, 1].forEach((side) => {
    const lp = dir(a + side * 0.24).multiplyScalar(FACE - 0.6);
    scene.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 8), M.cream), lp.x, 1.6, lp.z));
    addBulb(new THREE.Vector3(lp.x, 3.3, lp.z), 0);
  });
});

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
    g.add(at(signPlane(sign(label, { fg: COL.ink, edge: body === COL.cream ? COL.gold : body, size: 110 }), 1.6, 0.4), 0, 0.75, 0.51));
    for (let i = 0; i <= 6; i++) addBulb(g.localToWorld(new THREE.Vector3(-1 + i / 3, 2.55, 0.66)), i);
  };
  ['balloon', 'candy', 'pop', 'balloon'].forEach((k, i) => cart(ang(i) + TAU / 10, k));
}

// strings of lights: from the big top's peak out to every stall, and stall to stall round the ring
{
  const apex = new THREE.Vector3(0, 7.3, 0);
  STALLS.slice(0, 5).forEach((s, i) => {
    const end = dir(s.a + 0.24).multiplyScalar(FACE - 0.6).setY(3.3);
    catenary(apex.clone().add(dir(s.a + 0.24).multiplyScalar(0.6)), end, 22, 1.2, i);
    const n = STALLS[(i + 1) % 5], e2 = dir(n.a).multiplyScalar(FACE + 0.4).setY(4.1);
    const from = dir(s.a + 0.2).multiplyScalar(FACE + 0.4).setY(4.1), to = dir(n.a - 0.2).multiplyScalar(FACE + 0.4).setY(4.1);
    catenary(from, to, 14, 0.9, i + 2); void e2;
  });
}

// ── the ferris wheel, behind the big top as seen from its entrance ──────────
const wheel = new THREE.Group();
{
  const a = BIGTOP_A + Math.PI, p = dir(a).multiplyScalar(33); wheel.position.set(p.x, 9.5, p.z); wheel.lookAt(0, 9.5, 0);
  const rim = new THREE.Group(); wheel.add(rim); wheel.userData.rim = rim;
  [-0.5, 0.5].forEach((z) => { const t = new THREE.Mesh(new THREE.TorusGeometry(8, 0.12, 6, 64), M.cyan); t.position.z = z; rim.add(t); });
  for (let i = 0; i < 16; i++) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 16), M.cream); s.rotation.z = i / 16 * Math.PI; rim.add(s); }
  const gondolas = [];
  for (let i = 0; i < 12; i++) { const q = i / 12 * TAU, gd = new THREE.Mesh(new THREE.BoxGeometry(1, 0.9, 1), i % 2 ? M.pink : M.cream); gd.position.set(Math.cos(q) * 8, Math.sin(q) * 8 - 0.7, 0); rim.add(gd); gondolas.push(gd); }
  wheel.userData.gondolas = gondolas;
  const legM = M.cream;[-1, 1].forEach((s) => { [-1, 1].forEach((z) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.2, 11.5), legM); l.position.set(s * 2.6, -4.8, z * 1); l.rotation.z = s * 0.24; wheel.add(l); }); });
  // wheel bulbs ride the rim, so they live in their own Points layer inside the rim group
  const pts = [], cols = [];
  for (let i = 0; i < 48; i++) { const q = i / 48 * TAU; pts.push(Math.cos(q) * 8, Math.sin(q) * 8, 0.62); const c = BULB_COLS[i % 3]; cols.push(c.r, c.g, c.b); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  rim.add(new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.5, vertexColors: true })));
  scene.add(wheel);
}

// stars and moon (seen once the camera tips up)
{
  const m = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshBasicMaterial({ color: '#fff6c9', fog: false })); m.position.set(-130, 110, 190); m.lookAt(0, 0, 0); scene.add(m);
  const ring = new THREE.Mesh(new THREE.RingGeometry(17, 21, 48), new THREE.MeshBasicMaterial({ color: '#fffbe6', fog: false, transparent: true, opacity: 0.5 })); ring.position.copy(m.position); ring.lookAt(0, 0, 0); scene.add(ring);
}

// fluffy clouds: a ring of low ones the camera drops through on the way down, and a far ring on the horizon
const clouds = new THREE.Group(); scene.add(clouds);
{
  const white = new THREE.MeshToonMaterial({ color: '#f8fafc', gradientMap: toonRamp, emissive: '#f472b6', emissiveIntensity: 0.35 });
  const cloudGeo = mergeGeometries([[0, 0, 0, 1.4], [1.5, -0.2, 0.3, 1.05], [-1.5, -0.25, -0.2, 1.1], [0.6, 0.6, -0.4, 1.0], [-0.7, 0.5, 0.5, 0.9], [2.6, -0.45, 0, 0.7], [-2.6, -0.5, 0.2, 0.7]].map(([dx, dy, dz, r]) => new THREE.SphereGeometry(1, 11, 8).applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(dx, dy, dz), new THREE.Quaternion(), new THREE.Vector3(r, r * 0.85, r))))); // one mesh per cloud
  const cloud = (x, y, z, s) => { const g = new THREE.Mesh(cloudGeo, white); g.userData.noInk = true; g.position.set(x, y, z); g.scale.setScalar(s); g.userData.v = 0.3 + Math.random() * 0.4; clouds.add(g); return g; };
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + 0.3, r = 27 + (i % 3) * 7; cloud(Math.cos(a) * r, 26 + (i % 4) * 6, Math.sin(a) * r, 2.2 + (i % 3) * 0.6); }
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
const PUP_COLS = [['#f8fafc', '#f59e0b'], ['#f472b6', '#db2777'], ['#22d3ee', '#0891b2'], ['#fbbf24', '#f59e0b'], ['#f8fafc', '#c084fc'], ['#f3d7c2', '#a8745a'], ['#e8f7ff', '#f472b6']];
const walkers = [];
PUP_COLS.forEach(([c, e], i) => { const p = makePup(c, e, 0.62); scene.add(p); walkers.push({ p, r: 10.3 + (i % 3) * 0.35, a: i / 7 * TAU, v: (i % 2 ? 1 : -1) * (0.45 + (i % 4) * 0.12), ph: i * 1.3 }); });
const sitters = [];
[0, 2, 3].forEach((gi, i) => { const a = ang(gi) + TAU / 10 + 0.05, p = makePup(...PUP_COLS[(i + 3) % PUP_COLS.length], 0.8); p.position.copy(dir(a).multiplyScalar(FACE - 1.2)); p.lookAt(0, 0, 0); scene.add(p); sitters.push({ p, ph: i * 2 }); });

// flower patches on the grass between the plaza and the fence
{
  const N = 420, fl = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 8, 6), lam('#ffffff'), N), m4 = new THREE.Matrix4(), cols = ['#f472b6', '#f8fafc', '#fbbf24', '#c084fc', '#f472b6'].map((c) => new THREE.Color(c));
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
  const origins = [ang(0) + TAU / 10, ang(3) + TAU / 10].map((a) => dir(a).multiplyScalar(FACE + 0.2));
  const cols = [COL.pink, COL.cyan, COL.gold, '#c9b6ff', COL.pinkD, '#ffffff'];
  for (let i = 0; i < 8; i++) {
    const b = new THREE.Group(), c = cols[i % cols.length];
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), new THREE.MeshToonMaterial({ color: c, gradientMap: toonRamp, emissive: c, emissiveIntensity: 0.2 })); ball.scale.y = 1.15; b.add(ball);
    b.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, -0.3, 0), new THREE.Vector3(0.05, -0.9, 0)]), new THREE.LineBasicMaterial({ color: 0x9aa7c0 })));
    const o = origins[i % 2]; b.position.set(o.x, 3.6 + (i / 8) * 30, o.z); scene.add(b);
    floaters.push({ b, o, ph: i * 1.7, v: 0.7 + (i % 3) * 0.25 });
  }
}

// confetti for walking into a stall: one instanced mesh, reused every time
const CONF_N = 140, conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.09, 0.14), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), CONF_N);
const confState = Array.from({ length: CONF_N }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), r: new THREE.Euler(), w: new THREE.Vector3(), life: 0 }));
{ const cols = ['#f472b6', '#22d3ee', '#fbbf24', '#c084fc', '#f8fafc'].map((c) => new THREE.Color(c)); for (let i = 0; i < CONF_N; i++) conf.setColorAt(i, cols[i % cols.length]); conf.count = 0; conf.frustumCulled = false; scene.add(conf); }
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
STALLS[1].group.children.forEach((c) => { if (c.userData.duck) c.userData.dyn = true; }); STALLS[2].group.userData.fish.forEach((o) => { o.f.userData.dyn = true; });
STALLS[5].group.userData.flag.userData.dyn = true;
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
  if (segs.length) { const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3)); scene.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x9aa7c0 }))); }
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
  const ink = new THREE.ShaderMaterial({ uniforms: { c: { value: new THREE.Color('#3b5a66') }, w: { value: 0.028 } }, side: THREE.BackSide,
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
const bulbMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial(), bulbs.length);
const haloGeo = new THREE.BufferGeometry(), haloPos = new Float32Array(bulbs.length * 3), haloCol = new Float32Array(bulbs.length * 3);
{
  const m4 = new THREE.Matrix4();
  bulbs.forEach((b, i) => { m4.makeTranslation(b.p.x, b.p.y, b.p.z); bulbMesh.setMatrixAt(i, m4); bulbMesh.setColorAt(i, b.c); b.p.toArray(haloPos, i * 3); });
  haloGeo.setAttribute('position', new THREE.BufferAttribute(haloPos, 3)); haloGeo.setAttribute('color', new THREE.BufferAttribute(haloCol, 3));
  scene.add(bulbMesh);
}

// ── camera keyframes ───────────────────────────────────────────────────────
// Each stop is a camera position and a look-at point. The tour starts straight above the
// big top, tips down toward the arcade, then walks round the plaza one stall at a time.
let K = [], baseFov = 40, focusR = 0.5;
function buildKeys() {
  const asp = innerWidth / innerHeight, portrait = asp < 0.9;
  camera.fov = baseFov = portrait ? 58 : 40; camera.aspect = asp; camera.updateProjectionMatrix(); focusR = portrait ? 0.62 : 0.5;
  const vh = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), hh = vh * asp;
  const topH = (portrait ? 17.5 : 22.5) / Math.min(vh, hh);
  const d1 = dir(STALLS[0].a);
  // standing distance from a facade: far enough that the stall fits, never inside the big top
  const stand = clamp((portrait ? 2.9 : 4.6) / hh, 5.2, FACE - BIG - 1.0);
  // shift the plan off-centre so the headline sits on calm grass: right on wide screens, up on phones
  const right = new THREE.Vector3(-d1.z, 0, d1.x); // screen-right in the top view
  const shift = portrait ? d1.clone().multiplyScalar(-0.2 * topH * vh) : right.multiplyScalar(-0.3 * topH * hh);
  K = [{ p: new THREE.Vector3(0, topH, 0).addScaledVector(d1, -0.01 * topH).add(shift), t: d1.clone().multiplyScalar(0.02 * topH).add(shift), top: true }];
  STALLS.slice(0, 5).forEach((s) => {
    const d = dir(s.a);
    K.push({ p: d.clone().multiplyScalar(FACE - stand).setY(portrait ? 2.2 : 1.7), t: d.clone().multiplyScalar(FACE).setY(portrait ? 1.0 : 2.0), a: s.a, r: FACE - stand });
  });
  const db = dir(BIGTOP_A), bigStand = portrait ? 15.5 : 12.5;
  K.push({ p: db.clone().multiplyScalar(bigStand).setY(portrait ? 2.4 : 1.8), t: new THREE.Vector3(0, portrait ? 2.6 : 3.4, 0), a: BIGTOP_A, r: bigStand });
}
const angLerp = (a, b, t) => { let d = ((b - a + Math.PI * 3) % TAU) - Math.PI; return a + d * t; };
const tmpP = new THREE.Vector3(), tmpT = new THREE.Vector3();
function cameraAt(f) { // f = fractional keyframe index
  const i = clamp(Math.floor(f), 0, K.length - 2), u = clamp(f - i), A = K[i], B = K[i + 1];
  if (A.top) { // crane down: slide out from over the big top early, drop height late, so the lens never clips the tent
    const out = ease(clamp(u / 0.75)), down = smooth(clamp((u - 0.1) / 0.9));
    tmpP.set(lerp(A.p.x, B.p.x, out), lerp(A.p.y, B.p.y, down), lerp(A.p.z, B.p.z, out));
    // the look-at point travels on the same curve as the lens, so it always stays ahead and the frame never flips
    tmpT.set(lerp(A.t.x, B.t.x, out), lerp(A.t.y, B.t.y, smooth(u)), lerp(A.t.z, B.t.z, out));
  } else { // walk round the plaza on an arc, stepping back a little mid-way
    const a = angLerp(A.a, B.a, smooth(u)), r = lerp(A.r, B.r, smooth(u)) - Math.sin(u * Math.PI) * 1.2;
    tmpP.set(Math.cos(a) * r, lerp(A.p.y, B.p.y, u) + Math.sin(u * Math.PI) * 0.9, Math.sin(a) * r);
    tmpT.lerpVectors(A.t, B.t, smooth(u));
  }
  camera.position.copy(tmpP); camera.lookAt(tmpT);
}

// ── scroll: tall section + sticky stage, smoothed in one loop (Motion Lab 3.1-3.3) ──
const tour = $('#tour'), stage = $('#stage');
const HOLD = 0.26; // share of each segment the camera rests on a stop, at each end
const segEase = (u) => { const t = clamp((u - HOLD) / (1 - HOLD * 2)); return 0.5 - Math.cos(t * Math.PI) / 2; };
const keyFromProgress = (p) => { const x = p * (K.length - 1), i = Math.min(K.length - 2, Math.floor(x)); return i + segEase(x - i); };
const progress = (y) => { const top = tour.getBoundingClientRect().top + scrollY, s = tour.offsetHeight - stage.offsetHeight; return s <= 0 ? 0 : clamp((y - top) / s); };
// Lenis: inertial wheel scrolling, ticked from the one main loop below (Motion Lab v15).
// Touch keeps the phone's own scrolling; Lenis still reports it, so the snap below works there too.
const lenis = reduce ? null : new Lenis({ autoRaf: false, lerp: 0.1, wheelMultiplier: 0.85, touchMultiplier: 1, smoothWheel: true, prevent: (n) => !!n.closest?.('.room,#wr,#prize') });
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
  const target = clamp(lastDir > 0 ? Math.ceil(x) : Math.floor(x), 0, K.length - 1);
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
  if (fresh && !reduce) FX.later(90, () => { const r = FX.at(cloud, 0.15, 0.55); FX.puff(r.x, r.y, { n: 4, size: 7, vx: -14, vy: -10, life: 0.55 }); });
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
  mmStamps.textContent = `${stamps.size}/6`; mmStamps.setAttribute('aria-label', `${stamps.size} of 6 stalls stamped`);
}
paintStamps();
function applyStamp() {
  const id = pendingStamp; pendingStamp = null; if (!id || stamps.has(id)) return;
  stamps.add(id); try { localStorage.setItem('pupStamps', JSON.stringify([...stamps])); } catch (e) {}
  paintStamps(); capPop(); window.pupSound?.('coin');
  const b = ringDots.find((d) => +d.dataset.i === STALLS.findIndex((q) => q.id === id) + 1);
  if (b && !reduce) { const r = FX.at(b); FX.later(200, () => { FX.kira(r.x, r.y, { r: 12 }); FX.ticks(r.x, r.y, { n: 6, r: 16, len: 8, dir: -Math.PI / 2, fan: 1.6 }); }); }
  if (stamps.size === 6) FX.later(700, () => {
    mm.classList.remove('party'); void mm.offsetWidth; mm.classList.add('party'); showCloud('Every stall visited', '6 of 6 stamped', 50, 2800); capPop(); window.pupSound?.('win', 'SSR');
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
  if (c && !reduce) { const b = c.querySelector('sakuga-button'); if (b) { const r = FX.at(b, 0.5, 0.5); FX.later(260, () => FX.kira(r.x + r.w / 2, r.y - r.h / 2, { r: 9 })); } }
}
ringDots.forEach((d) => d.addEventListener('click', () => { mmQuiet = performance.now() + 2600; mmHover = null; glyphs.forEach((g) => g.classList.remove('hot')); hideCloud(true); window.pupSound?.('tick'); scrollToStop(+d.dataset.i); }));
document.querySelectorAll('[data-next]').forEach((b) => b.addEventListener('click', () => scrollToStop(+b.dataset.next)));

// ── entering a stall: a little wind-up, a dash through the doorway with the lens widening,
// confetti blowing past, then the room opens as an iris from the door. Leaving plays it backwards. ──
let room = null, trans = null, transE = 0, dash = null;
const doorOf = (id) => id === 'wrapped' ? dir(BIGTOP_A).multiplyScalar(BIG).setY(1.1) : dir(STALLS.find((q) => q.id === id).a).multiplyScalar(FACE + 0.15).setY(1.15);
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
  if (room || trans || lift) return;
  if (id === 'cinema') { pendingStamp = id; applyStamp(); window.location.href = 'messages.html'; return; } // the message wall is a full page
  room = id; pendingStamp = id; lenis?.stop(); document.body.classList.add('in-room');
  const door = doorOf(id), fwd = door.clone().sub(camera.position).setY(0).normalize(), [sx, sy] = toScreen(door);
  dash = { door, fwd, sx, sy };
  trans = { dir: 1, t0: performance.now(), dur: reduce ? 1 : 1150, opened: false };
  if (from && !reduce) { const r = FX.at(from); FX.burst(r.x, r.y, { r: 60 }); FX.ticks(r.x, r.y, { n: 8, r: 70, len: 16, dir: -Math.PI / 2, fan: 1.2 }); }
  if (!reduce) confettiBurst(door, fwd);
  window.pupSound?.('whoosh');
}
function leave() {
  if (!room || trans || !dash) return; const p = $('#room-' + room); window.onRoomLeave?.(room);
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
  camera.fov = baseFov + Math.sin(t * Math.PI) * 10; camera.updateProjectionMatrix();
  while (L.fired < liftFx.length && t >= liftFx[L.fired][0]) liftFx[L.fired++][1]();
  if (t >= 1) endLift();
}
function endLift() {
  lift = null; camera.fov = baseFov; camera.updateProjectionMatrix();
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
addEventListener('keydown', (e) => { if (e.key === 'Home' && !room && !e.target.closest?.('input,textarea,[contenteditable]')) { e.preventDefault(); window.goTop(); } });

document.querySelectorAll('[data-enter]').forEach((b) => b.addEventListener('click', () => enter(b.dataset.enter, b)));
document.querySelectorAll('.room .leave').forEach((b) => b.addEventListener('click', leave));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && room && !$('#prize')?.classList.contains('on') && !$('#wr')?.classList.contains('on')) leave(); });

// clicking the fair itself: on a stop, the stall in front of you opens; from above, you walk to it
const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
const pick = (e) => { mouse.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(mouse, camera); const h = ray.intersectObjects(hit, false)[0]; return h ? h.object.userData.stall : null; };
canvas.addEventListener('click', (e) => {
  if (room || trans || lift) return; const id = pick(e); if (!id) return; const idx = STALLS.findIndex((s) => s.id === id) + 1;
  if (idx === active) enter(id); else scrollToStop(idx);
});
canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') canvas.style.cursor = !lift && pick(e) ? 'pointer' : ''; });

// ── tilt-shift: strong from above (a toy model), off at street level ──
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { samples: 4, type: THREE.HalfFloatType }));
composer.addPass(new RenderPass(scene, camera));
const tiltH = new ShaderPass(HorizontalTiltShiftShader), tiltV = new ShaderPass(VerticalTiltShiftShader);
composer.addPass(tiltH); composer.addPass(tiltV); composer.addPass(new OutputPass());

// ── loop ───────────────────────────────────────────────────────────────────
function resize() { renderer.setSize(innerWidth, innerHeight, false); composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(innerWidth, innerHeight); buildKeys(); }
addEventListener('resize', resize); resize();
let smoothY = scrollY, last = performance.now(), T = 0, kf = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; T += dt;
  lenis?.raf(now); maybeSnap(now);
  const target = lenis ? lenis.animatedScroll : scrollY;
  if (Math.abs(target - smoothY) > innerHeight * 3 || reduce) smoothY = target;
  smoothY = target; // Lenis already eases the wheel; a second glide here only added delay
  const p = progress(smoothY); kf = keyFromProgress(p);
  if (lift) applyLift(now); else cameraAt(kf);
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
  scene.fog.near = Math.max(60, camera.position.y * 1.1); scene.fog.far = scene.fog.near + 180;
  // life: bulbs twinkle, fish swim, ducks slide, the wheel turns, the flag waves
  if (!reduce) {
    bulbs.forEach((b, i) => { const k = 0.55 + 0.45 * Math.max(0, Math.sin(T * 2.2 + b.ph)); haloCol[i * 3] = b.c.r * k; haloCol[i * 3 + 1] = b.c.g * k; haloCol[i * 3 + 2] = b.c.b * k; });
    haloGeo.attributes.color.needsUpdate = true;
    clouds.children.forEach((c) => { c.position.x += Math.sin(T * 0.1 + c.userData.v * 9) * 0.004; c.position.y += Math.sin(T * 0.6 + c.userData.v * 20) * 0.003; });
    wheel.userData.rim.rotation.z = T * 0.08; wheel.userData.gondolas.forEach((g) => g.rotation.z = -T * 0.08);
    STALLS[2].group.userData.fish.forEach((o) => { const q = T * o.s + o.p; o.f.position.x = Math.cos(q) * o.r; o.f.position.z = 2.5 + Math.sin(q) * o.r; o.f.rotation.y = -q - Math.PI / 2; });
    STALLS[1].group.children.forEach((c) => { const d = c.userData.duck; if (d) { const u = d.i * 0.75 + (d.r % 2 ? -1 : 1) * T * 0.45, m = 4.5; c.position.x = (((u % m) + m) % m) - m / 2; } });
    const fl = STALLS[5].group.userData.flag; fl.rotation.y = Math.sin(T * 2.4) * 0.25;
  } else if (T < 0.06) { bulbs.forEach((b, i) => { haloCol[i * 3] = b.c.r; haloCol[i * 3 + 1] = b.c.g; haloCol[i * 3 + 2] = b.c.b; }); haloGeo.attributes.color.needsUpdate = true; }
  stepConfetti(dt);
  if (!reduce) {
    walkers.forEach((w) => { w.a += w.v * dt / w.r; const hop = Math.abs(Math.sin(T * 7 + w.ph)) * 0.08; w.p.position.set(Math.cos(w.a) * w.r, 0, Math.sin(w.a) * w.r); w.p.userData.inner.position.y = hop; const s = Math.sign(w.v); w.p.rotation.y = Math.atan2(-Math.sin(w.a) * s, Math.cos(w.a) * s); w.p.userData.tail.rotation.y = Math.sin(T * 14 + w.ph) * 0.5; });
    sitters.forEach((q) => { q.p.userData.inner.rotation.z = Math.sin(T * 1.4 + q.ph) * 0.06; q.p.userData.tail.rotation.y = Math.sin(T * 10 + q.ph) * 0.6; });
    floaters.forEach((f) => { f.b.position.y += f.v * dt; f.b.position.x = f.o.x + Math.sin(T * 0.8 + f.ph) * 0.6 + (f.b.position.y - 3.6) * 0.08; f.b.rotation.z = Math.sin(T * 1.3 + f.ph) * 0.12; if (f.b.position.y > 36) f.b.position.y = 3.6; });
  }
  // inside a room the fair is hidden: stop drawing it until you walk back out
  if (room && !trans && transE >= 1) return;
  const tilt = reduce ? 0 : clamp((camera.position.y - 16) / 28);
  if (tilt > 0.01) { tiltH.uniforms.h.value = tilt * 1.5 / innerWidth; tiltV.uniforms.v.value = tilt * 1.5 / innerHeight; tiltH.uniforms.r.value = tiltV.uniforms.r.value = focusR; composer.render(); }
  else renderer.render(scene, camera);
}
STALLS[1].group.children.forEach((c) => { if (c.userData.duck) c.traverse((o) => { o.castShadow = false; }); }); STALLS[2].group.userData.fish.forEach((o) => { o.f.castShadow = false; }); STALLS[5].group.userData.flag.castShadow = false; // things that move don't write into the static shadow map
renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = true; // stalls, trees and prizes never move: draw their shadows once
requestAnimationFrame(frame);
document.body.classList.add('ready');
Promise.all(['600 40px Fredoka', '400 40px "Press Start 2P"'].map((f) => document.fonts.load(f))).then(() => painted.forEach(({ c, draw, t }) => { const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); draw(g, c.width, c.height); t.needsUpdate = true; })).catch(() => {});
