// The inside of the tent: striped canvas, a scalloped valance, strings of lights, a plank floor and a few balloons.
// Every room gets one, in its own colours. It is one still drawing; only the glow of the lights and the balloons move, each on a layer of its own that the graphics card slides about, so the picture is never painted again.
(() => {
'use strict';
//          canvas dark / light,   trim,      floor,     balloons
const LOOK = {
  looks:   ['#3a1238', '#8a1f5c', '#ffd08a', '#4a2438', ['#ff5c9f', '#81d8d0', '#ffd08a']],
  stats:   ['#1a1530', '#3d2a66', '#ffd08a', '#33233f', ['#ffd08a', '#ff5c9f', '#b89be6']],
  arcade:  ['#1c1026', '#4d1a48', '#ff5c9f', '#33203a', ['#ff5c9f', '#b89be6', '#f3edef']],
  balloon: ['#0f2a2e', '#1f5a58', '#f3edef', '#24393c', ['#81d8d0', '#ff5c9f', '#f3edef']],
  range:   ['#260f20', '#5e1f42', '#ffd08a', '#3a2130', ['#ffd08a', '#c9206b', '#f3edef']],
  floss:   ['#3a1230', '#8f2a63', '#f3edef', '#45243a', ['#ff8fbf', '#81d8d0', '#f3edef']],
  quotes:  ['#0d2429', '#1b4a4c', '#ff5c9f', '#22353a', ['#f3a26b', '#ff5c9f', '#f3edef']],
  cinema:  ['#1a1030', '#3f2360', '#ff5c9f', '#2c1f3d', ['#ff5c9f', '#b89be6', '#81d8d0']],
  wrapped: ['#35102c', '#7a1c50', '#ffd08a', '#40203a', ['#ff5c9f', '#ffd08a', '#81d8d0']],
};
const W = 1600, H = 900, TOP = 250, FLOOR = 720, n = (v) => +v.toFixed(1);
let glow = '';
function swag(x0, y0, x1, y1, sag, k, id) { // a string of bulbs hanging between two points
  let s = `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag * 2} ${x1} ${y1}" fill="none" stroke="#0d0a11" stroke-width="3" opacity=".7"/>`;
  for (let i = 1; i < k; i++) { const t = i / k, u = 1 - t, x = u * u * x0 + 2 * u * t * (x0 + x1) / 2 + t * t * x1, y = u * u * y0 + 2 * u * t * ((y0 + y1) / 2 + sag * 2) + t * t * y1; s += `<circle cx="${n(x)}" cy="${n(y + 9)}" r="30" fill="url(#${id}h)" opacity=".5"/><circle cx="${n(x)}" cy="${n(y + 9)}" r="6.5" fill="#fff3cf"/>`; if (i % 2) glow += `<circle cx="${n(x)}" cy="${n(y + 9)}" r="34" fill="url(#${id}h)"/>`; }
  return s;
}
function balloon(x, y, r, c, k) { return `<g><path d="M${x} ${y + r * 1.25}q${k % 2 ? 14 : -14} 60 0 ${FLOOR + 60 - y - r * 1.25}" fill="none" stroke="#f3edef" stroke-opacity=".35" stroke-width="2"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${n(r * 1.2)}" fill="${c}"/><path d="M${x - 6} ${n(y + r * 1.3)}l6 -${n(r * 0.14)}l6 ${n(r * 0.14)}z" fill="${c}"/><ellipse cx="${n(x + r * 0.2)}" cy="${n(y + r * 0.35)}" rx="${n(r * 0.8)}" ry="${n(r * 0.85)}" fill="#0d0a11" opacity=".13"/><ellipse cx="${n(x - r * 0.35)}" cy="${n(y - r * 0.45)}" rx="${n(r * 0.2)}" ry="${n(r * 0.32)}" fill="#fff" opacity=".6" transform="rotate(20 ${n(x - r * 0.35)} ${n(y - r * 0.45)})"/></g>`; }
function box(x, w, h, c, d) { const y = FLOOR + 92 - h; return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}"/><rect x="${n(x + w * 0.42)}" y="${y}" width="${n(w * 0.16)}" height="${h}" fill="${d}"/><rect x="${x - 5}" y="${y - 14}" width="${w + 10}" height="24" rx="5" fill="${d}"/><path d="M${x + w / 2} ${y - 14}c-34 -34 -46 4 0 0c46 4 34 -34 0 0" fill="${d}" stroke="#0d0a11" stroke-opacity=".25" stroke-width="2"/>`; }
function scene(k) {
  const [dark, light, trim, wood, bal] = LOOK[k], id = 'tn-' + k; let s = ''; glow = '';
  // the roof: stripes fanning out from the peak
  for (let i = -2; i < 18; i++) s += `<path d="M800 -260L${i * 100} ${TOP}H${(i + 1) * 100}Z" fill="${i % 2 ? dark : light}"/>`;
  // the wall: the same stripes falling straight down, with a soft fold in each
  for (let i = 0; i < 16; i++) s += `<rect x="${i * 100}" y="${TOP}" width="101" height="${FLOOR - TOP}" fill="${i % 2 ? light : dark}"/><rect x="${i * 100}" y="${TOP}" width="100" height="${FLOOR - TOP}" fill="url(#${id}f)"/>`;
  s += `<rect width="${W}" height="${FLOOR}" fill="url(#${id}s)"/>`;
  // the valance
  let hem = `M0 ${TOP - 26}H${W}V${TOP + 26}`; for (let i = 15; i >= 0; i--) hem += `Q${i * 100 + 50} ${TOP + 92} ${i * 100} ${TOP + 26}`; s += `<path d="${hem}Z" fill="#0d0a11" opacity=".35" transform="translate(0 12)"/>`;
  for (let i = 0; i < 16; i++) s += `<path d="M${i * 100} ${TOP - 26}h100v52q-50 66 -100 0z" fill="${i % 2 ? '#f3edef' : light}" ${i % 2 ? 'fill-opacity=".82"' : ''}/>`;
  s += `<path d="M0 ${TOP + 26}${Array.from({ length: 16 }, () => 'q50 66 100 0').join('')}" fill="none" stroke="${trim}" stroke-width="5"/><rect y="${TOP - 32}" width="${W}" height="10" fill="${trim}"/>`;
  // the floor: planks running back into the tent
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="${wood}"/>`; for (let i = -9; i < 26; i++) s += `<path d="M${800 + (i * 100 - 800) * 0.72} ${FLOOR}L${800 + (i * 100 - 800) * 1.7} ${H}" stroke="#0d0a11" stroke-opacity=".32" stroke-width="3"/>`;
  s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="url(#${id}g)"/><rect y="${FLOOR - 10}" width="${W}" height="14" fill="${trim}" opacity=".75"/>`;
  // light beams, bulbs, prizes and balloons
  s += `<g><path d="M330 ${TOP - 40}L60 ${FLOOR + 80}H620Z" fill="url(#${id}b)"/></g><g><path d="M1270 ${TOP - 40}L980 ${FLOOR + 80}H1540Z" fill="url(#${id}b)"/></g>`;
  s += swag(-20, 150, 800, 70, 90, 11, id) + swag(800, 70, 1620, 150, 90, 11, id) + swag(-20, 330, 400, 318, 34, 7, id) + swag(1200, 318, 1620, 330, 34, 7, id);
  s += box(20, 120, 96, bal[1], bal[0]) + box(150, 84, 66, bal[2], bal[1]) + box(1462, 116, 92, bal[0], bal[2]) + box(1366, 84, 62, bal[1], bal[0]);
  const layer = (c, x) => `<svg class="${c}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${x}</svg>`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}f"><stop stop-color="#000" stop-opacity=".34"/><stop offset=".3" stop-color="#fff" stop-opacity=".07"/><stop offset=".7" stop-opacity="0"/><stop offset="1" stop-opacity=".34"/></linearGradient><linearGradient id="${id}s" x2="0" y2="1"><stop stop-color="#0d0a11" stop-opacity=".62"/><stop offset=".35" stop-color="#0d0a11" stop-opacity=".12"/><stop offset="1" stop-color="#0d0a11" stop-opacity=".5"/></linearGradient><linearGradient id="${id}g" x2="0" y2="1"><stop stop-color="#0d0a11" stop-opacity=".45"/><stop offset=".4" stop-color="#0d0a11" stop-opacity="0"/><stop offset="1" stop-color="#0d0a11" stop-opacity=".6"/></linearGradient><linearGradient id="${id}b" x2="0" y2="1"><stop stop-color="#ffe9b8" stop-opacity=".34"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></linearGradient><radialGradient id="${id}h"><stop stop-color="#ffd08a" stop-opacity=".75"/><stop offset=".4" stop-color="#ffd08a" stop-opacity=".22"/><stop offset="1" stop-color="#ffd08a" stop-opacity="0"/></radialGradient></defs>${s}</svg>` + layer('tb', glow) + layer('tf', balloon(66, 470, 44, bal[0], 0) + balloon(22, 580, 34, bal[2], 2) + balloon(1462, 556, 36, bal[2], 2)) + layer('tf f1', balloon(138, 540, 38, bal[1], 1) + balloon(1534, 480, 44, bal[1], 1) + balloon(1580, 590, 34, bal[0], 0));
}
// each one is drawn the first time its room opens, so it costs nothing while the fair loads
const raise = (k) => { const r = document.getElementById('room-' + k); if (!r || !LOOK[k] || r.querySelector('.tent')) return; const d = document.createElement('div'); d.className = 'tent'; d.innerHTML = scene(k); r.prepend(d); };
for (const k in LOOK) { const r = document.getElementById('room-' + k); if (r) new MutationObserver((_, o) => { if (r.classList.contains('on')) { o.disconnect(); raise(k); } }).observe(r, { attributes: true, attributeFilter: ['class'] }); }
})();
