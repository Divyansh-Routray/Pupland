// Shared by every part of the fair: palette, renderer, materials, texture painters and the mesh batcher.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const $ = (s) => document.querySelector(s);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const TAU = Math.PI * 2;
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const vec = (x, y, z) => new THREE.Vector3(x, y, z);

// ── palette: the brand cyan and pink, on night ink ──
export const COL = {
  cyan: '#81d8d0', cyanD: '#3fa89f', cyanDD: '#236b66', pink: '#ff5c9f', pinkD: '#c9206b', pinkDD: '#8a1a4e',
  cream: '#f3edef', bone: '#d9cfd6', ink: '#0d0a11', coal: '#1b1621', plaza: '#4a3f55', grass: '#27504a', wood: '#6b4438', woodD: '#46293a', gold: '#ffd08a', steel: '#b9b2c2',
};

// ── stalls (order = tour order). `at` is the place on the ring, in fifths of a turn ──
export const STALLS = [
  { id: 'arcade', at: 0 }, { id: 'balloon', at: 0.5 }, { id: 'range', at: 1 }, { id: 'floss', at: 1.5 }, { id: 'quotes', at: 2 }, { id: 'looks', at: 2.5 }, { id: 'stats', at: 3 }, { id: 'pets', at: 3.5 }, { id: 'cinema', at: 4 },
  { id: 'wrapped' }, // the big top, in the middle: always last
];
export const ST = (id) => STALLS.find((s) => s.id === id), RINGED = STALLS.slice(0, -1);
export const RING = 15, FACE = 13.2, BIG = 4.2; // stall ring radius, stall front radius, big top radius
export const ang = (i) => -Math.PI / 2 + i * (TAU / 5);
export const dir = (a) => new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
export const BIGTOP_A = ang(4) + TAU / 10; // the big top opens toward the gap between cinema and arcade
export const FLOWN = 27.8; // how far out the ferris wheel stands

// ── renderer ──
export const canvas = $('#fair');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
export const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0x0d0a11, 60, 220);
export const camera = new THREE.PerspectiveCamera(40, 1, 0.3, 700);
export const hemi = new THREE.HemisphereLight(0xf3edef, 0xff5c9f, 2); scene.add(hemi);
export const sun = new THREE.DirectionalLight(0xffffff, 1.5); sun.position.set(-16, 40, 30); sun.castShadow = true;
sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 10, far: 90 }); sun.shadow.radius = 5; sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.05;
scene.add(sun);
export const view = { T: 0, room: null, look: 0, lookY: 0, hand: 0 }; // what the camera loop tells the rest: seconds, the open room, the pointer over the yard
export const clock = { value: 0 }; // seconds, shared with every shader that moves

// ── painted textures ──
export const FONT = '"Grenze Gotisch", Georgia, serif', UI = 'Barlow, sans-serif';
export const lettered = []; // textures with words on them, painted again once the web fonts arrive
export const tex = (w, h, draw, { words = false, wrap = false } = {}) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = words ? renderer.capabilities.getMaxAnisotropy() : 4; if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.userData.repaint = () => { const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g, w, h); t.needsUpdate = true; }; if (words) lettered.push(t); return t;
};
export const rnd = (s) => { const x = Math.sin(s * 127.1) * 43758.5453; return x - Math.floor(x); };
const shade = (c, k) => { const q = new THREE.Color(c); if (k < 0) q.multiplyScalar(1 + k); else q.lerp(new THREE.Color('#ffffff'), k); return '#' + q.getHexString(); };
export { shade };
// painted planks: soft grain, a dark seam and a lit edge on every board
export const planks = (color, n = 6, { upright = true, size = 256 } = {}) => tex(size, size, (g, w, h) => {
  if (!upright) { g.translate(0, h); g.rotate(-Math.PI / 2); }
  for (let i = 0; i < n; i++) { const x = i * w / n, b = w / n; g.fillStyle = shade(color, (rnd(i * 3.7 + n) - 0.5) * 0.16); g.fillRect(x, 0, b + 1, h);
    for (let k = 0; k < 8; k++) { g.strokeStyle = rnd(i * 31 + k) > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.09)'; g.lineWidth = 1 + rnd(k * 7 + i) * 2.5; const q = x + rnd(i * 17 + k * 3) * b, s = (rnd(k + i * 5) - 0.5) * 6; g.beginPath(); g.moveTo(q, 0); g.bezierCurveTo(q + s, h * 0.3, q - s, h * 0.7, q, h); g.stroke(); }
    const e = g.createLinearGradient(x, 0, x + b, 0); e.addColorStop(0, 'rgba(0,0,0,.42)'); e.addColorStop(0.05, 'rgba(255,255,255,.13)'); e.addColorStop(0.14, 'rgba(255,255,255,0)'); e.addColorStop(0.9, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,.34)'); g.fillStyle = e; g.fillRect(x, 0, b, h); }
}, { wrap: true });
// striped canvas with soft folds, so an awning looks sewn rather than printed
export const cloth = (cols, n, { folds = true } = {}) => tex(1024, 16, (g, w, h) => {
  const s = w / n; for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.fillRect(i * s, 0, s + 1, h); }
  if (folds) for (let i = 0; i < n; i++) { const e = g.createLinearGradient(i * s, 0, (i + 1) * s, 0); e.addColorStop(0, 'rgba(20,8,24,.3)'); e.addColorStop(0.3, 'rgba(255,255,255,.1)'); e.addColorStop(0.6, 'rgba(255,255,255,.03)'); e.addColorStop(1, 'rgba(20,8,24,.3)'); g.fillStyle = e; g.fillRect(i * s, 0, s + 1, h); }
}, { wrap: true });
// a lit room seen through an opening: bright in the middle, falling away to the corners
export const glowWall = (mid, edge, draw) => tex(256, 160, (g, w, h) => { g.scale(0.5, 0.5); w = 512; h = 320; g.fillStyle = edge; g.fillRect(0, 0, w, h); const r = g.createRadialGradient(w / 2, h * 0.3, 0, w / 2, h * 0.42, w * 0.62); r.addColorStop(0, mid); r.addColorStop(1, edge); g.fillStyle = r; g.fillRect(0, 0, w, h); draw?.(g, w, h); });
// a painted sign board, painted twice as large as it needs to be on a computer so the letters stay sharp up close
const FINE = innerWidth < 700 ? 1 : 2;
export const sign = (text, { w = 1024, h = 256, bg = COL.ink, fg = COL.cream, edge = COL.cyan, size = 150, weight = 800, sub, art } = {}) => tex(w * FINE, h * FINE, (g) => { g.scale(FINE, FINE);
  const e = g.createLinearGradient(0, 0, 0, h); e.addColorStop(0, bg); e.addColorStop(1, shade(bg, -0.35)); g.fillStyle = e; g.fillRect(0, 0, w, h);
  g.lineWidth = 8; g.strokeStyle = edge; g.beginPath(); g.roundRect(18, 18, w - 36, h - 36, 22); g.stroke();
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${weight} ${size}px ${FONT}`; const y = sub ? h * 0.42 : h / 2 + 4;
  g.fillStyle = fg; g.fillText(text, w / 2, y, w - (art ? 290 : 90));
  if (sub) { g.font = `600 ${Math.round(size * 0.32)}px ${FONT}`; g.fillStyle = edge; g.fillText(sub, w / 2, h * 0.77, w - 90); } art?.(g, w, h);
}, { words: true });

// ── materials. Soft light rather than comic-book steps; `matte` and `gloss` take their colour from the vertices ──
export const matte = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), gloss = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 70, specular: 0x55505c }), glow = new THREE.MeshBasicMaterial({ vertexColors: true });
export const skin = (t, o = {}) => new THREE.MeshLambertMaterial({ map: t, ...o }), lit = (t, o = {}) => new THREE.MeshBasicMaterial({ map: t, ...o }); // lit: shines by itself

// ── shapes ──
export const G = {
  box: (w, h, d, r = 0.05) => r ? new RoundedBoxGeometry(w, h, d, 1, Math.min(r, w * 0.45, h * 0.45, d * 0.45)) : new THREE.BoxGeometry(w, h, d),
  cyl: (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n), ball: (r, n = 16) => new THREE.SphereGeometry(r, n, Math.max(6, Math.round(n * 0.7))), cone: (r, h, n = 20) => new THREE.ConeGeometry(r, h, n),
  tor: (r, t, n = 32, arc = TAU) => new THREE.TorusGeometry(r, t, 6, n, arc), plane: (w, h, a = 1, b = 1) => new THREE.PlaneGeometry(w, h, a, b), disc: (r, n = 32) => new THREE.CircleGeometry(r, n),
  tube: (pts, r, n = 20, k = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => vec(...p))), n, r, k),
  lathe: (pts, n = 28) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n), // a turned shape: posts, bowls, lamp caps
  heart: (s, depth = 0) => { const h = new THREE.Shape(); h.moveTo(0, -0.95 * s); h.bezierCurveTo(-1.5 * s, 0.1 * s, -0.85 * s, 1.05 * s, 0, 0.42 * s); h.bezierCurveTo(0.85 * s, 1.05 * s, 1.5 * s, 0.1 * s, 0, -0.95 * s); return depth ? new THREE.ExtrudeGeometry(h, { depth, bevelEnabled: true, bevelSize: depth * 0.6, bevelThickness: depth * 0.6, bevelSegments: 4, curveSegments: 14 }) : new THREE.ShapeGeometry(h, 10); },
  // a sheet pushed into shape: f(u, v) gives a point, u and v run 0 to 1
  sheet: (f, nu, nv) => { const g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) p.setXYZ(i, ...f(uv.getX(i), uv.getY(i))); g.computeVertexNormals(); return g; },
};
const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();
export function place(geo, x = 0, y = 0, z = 0, r, s) { _q.setFromEuler(_e.set(...(r || [0, 0, 0]))); return geo.applyMatrix4(_m.compose(_p.set(x, y, z), _q, typeof s === 'number' ? _s.setScalar(s) : s ? _s.set(...s) : _s.set(1, 1, 1))); }
const indexed = (g) => { if (!g.index) { const n = g.attributes.position.count, a = n > 65535 ? new Uint32Array(n) : new Uint16Array(n); for (let i = 0; i < n; i++) a[i] = i; g.setIndex(new THREE.BufferAttribute(a, 1)); } return g; };
export function tint(g, color) { const p = g.attributes.position, n = p.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { _c.set(typeof color === 'function' ? color(p.getX(i), p.getY(i), p.getZ(i)) : color); a[i * 3] = _c.r; a[i * 3 + 1] = _c.g; a[i * 3 + 2] = _c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }

// Everything still in the scene is poured into these few buckets, one per material. Hundreds of shapes, a couple of dozen draws.
const buckets = new Map();
const pour = (mat, g, cast) => { const k = mat.uuid + (cast ? 1 : 0); if (!buckets.has(k)) buckets.set(k, { mat, cast, list: [] }); buckets.get(k).list.push(indexed(g)); };
export class Part { // shapes added in a group's own space and baked into the world
  constructor(group) { group.updateWorldMatrix(true, false); this.m = group.matrixWorld; }
  #add(mat, geo, color, a, cast) { if (color) { geo.deleteAttribute('uv'); tint(geo, color); } place(geo, ...a); geo.applyMatrix4(this.m); if (color) { const p = geo.attributes.position, c = geo.attributes.color; if (mat !== glow) for (let i = 0; i < p.count; i++) { const k = 0.62 + 0.38 * smooth(clamp(p.getY(i) / 0.9)); c.setXYZ(i, c.getX(i) * k, c.getY(i) * k, c.getZ(i) * k); } } pour(mat, geo, cast); return this; } // darker where things meet the ground
  matte(geo, color, ...a) { return this.#add(matte, geo, color, a, true); } gloss(geo, color, ...a) { return this.#add(gloss, geo, color, a, true); } glow(geo, color, ...a) { return this.#add(glow, geo, color, a, false); }
  skin(mat, geo, ...a) { return this.#add(mat, geo, null, a, !mat.isMeshBasicMaterial && !mat.transparent); }
}
export function bake() { buckets.forEach(({ mat, cast, list }) => { const g = mergeGeometries(list); list.forEach((x) => x.dispose()); const m = new THREE.Mesh(g, mat); m.castShadow = cast; m.receiveShadow = !mat.isMeshBasicMaterial; m.matrixAutoUpdate = false; scene.add(m); }); buckets.clear(); }
// several coloured shapes as one mesh, for the things that do move
export const fuse = (list, mat = matte) => new THREE.Mesh(mergeGeometries(list.map(([g, c, ...a]) => { g.deleteAttribute('uv'); tint(g, c); return indexed(place(g, ...a)); })), mat);
export { mergeGeometries, indexed };

// ── lights: bulbs are one instanced mesh, their halos one Points layer that twinkles on the graphics card ──
export const bulbs = [], pennants = [], strings = [];
const PEN = ['#ff5c9f', '#81d8d0', '#ffd08a', '#f3edef', '#b89be6'].map((c) => new THREE.Color(c)), BULB = [COL.gold, '#ffb27a', COL.pink, COL.cyan].map((c) => new THREE.Color(c));
export const addBulb = (p, c = 0, size = 1, r = 0.075) => bulbs.push({ p: p.clone(), c: typeof c === 'number' ? BULB[c % 4] : new THREE.Color(c), size, r });
export const rope = (...pts) => { for (let i = 1; i < pts.length; i++) strings.push(pts[i - 1].x, pts[i - 1].y, pts[i - 1].z, pts[i].x, pts[i].y, pts[i].z); };
export const bunting = (a, b, n, sag, k = 0) => { const side = b.clone().sub(a).setY(0).normalize(), nrm = vec(-side.z, 0, side.x), pts = [a]; for (let i = 1; i < n; i++) { const t = i / n, p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * sag; pts.push(p); pennants.push({ p, nrm, c: PEN[(k + i) % 5] }); } rope(...pts, b); };
const haloT = tex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); for (let i = 0; i <= 12; i++) { const q = i / 12; r.addColorStop(q, `rgba(255,255,255,${(0.8 * Math.pow(1 - q, 3)).toFixed(3)})`); } g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
export const lamps = { value: 1 }; // how bright the lights are: the hour sets it
export const haloMat = (chase = false) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { T: clock, L: lamps, H: { value: 800 }, map: { value: haloT } },
  vertexShader: `attribute vec3 col;attribute float ph,size;uniform float T,H,L;varying vec3 c;void main(){vec4 q=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*q;float k=${chase ? '.3+.7*pow(.5+.5*sin(ph-T*1.5),2.)' : '.78+.22*sin(T*1.3+ph)'};c=col*k*mix(.25,1.,L);gl_PointSize=min(H*projectionMatrix[1][1]*size/gl_Position.w,190.);}`,
  fragmentShader: 'uniform sampler2D map;varying vec3 c;void main(){gl_FragColor=vec4(c*texture2D(map,gl_PointCoord).a,1.);\n#include <colorspace_fragment>\n}' });
export const halos = [];
export function haloPoints(list, chase) { const g = new THREE.BufferGeometry(), n = list.length, P = new Float32Array(n * 3), C = new Float32Array(n * 3), F = new Float32Array(n), S = new Float32Array(n); list.forEach((b, i) => { b.p.toArray(P, i * 3); C.set([b.c.r, b.c.g, b.c.b], i * 3); F[i] = b.ph ?? rnd(i + 1) * TAU; S[i] = 0.55 * (b.size || 1); });
  g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('col', new THREE.BufferAttribute(C, 3)); g.setAttribute('ph', new THREE.BufferAttribute(F, 1)); g.setAttribute('size', new THREE.BufferAttribute(S, 1)); const m = haloMat(chase); halos.push(m); return new THREE.Points(g, m); }
export function hangLights() {
  const m4 = new THREE.Matrix4(), mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial(), bulbs.length); bulbs.forEach((b, i) => { m4.makeScale(b.r, b.r, b.r).setPosition(b.p); mesh.setMatrixAt(i, m4); mesh.setColorAt(i, b.c.clone().lerp(new THREE.Color('#fff'), 0.35)); });
  const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-0.18, 0, 0, 0.18, 0, 0, 0, -0.38, 0], 3)); const flags = new THREE.InstancedMesh(tri, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), pennants.length), d = new THREE.Object3D();
  pennants.forEach((f, i) => { d.position.copy(f.p); d.lookAt(f.p.clone().add(f.nrm)); d.updateMatrix(); flags.setMatrixAt(i, d.matrix); flags.setColorAt(i, f.c.clone().multiplyScalar(0.86)); });
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(strings, 3)); const all = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0x3a3046 })), h = haloPoints(bulbs); [mesh, flags, all, h].forEach((o) => { o.frustumCulled = false; o.matrixAutoUpdate = false; }); scene.add(mesh, flags, all, h);
}
