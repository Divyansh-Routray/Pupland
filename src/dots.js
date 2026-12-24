// The dot curtain: a grid of round dots that swell until they cover the screen, and holes that open the same way.
// Going into a stall and coming out both use it, so the change of place always happens out of sight.
// A dot only ever grows, so each frame draws just the ones on the move and nothing is ever wiped and redrawn.
(() => {
'use strict';
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches; let cv = null, g = null, run = 0; const discs = {};
const disc = (c) => { if (discs[c]) return discs[c]; const k = document.createElement('canvas'); k.width = k.height = 128; const q = k.getContext('2d'); q.fillStyle = c; q.beginPath(); q.arc(64, 64, 63, 0, 6.2832); q.fill(); return (discs[c] = k); };
function stage() { if (!cv) { cv = document.createElement('canvas'); cv.id = 'dots'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv); g = cv.getContext('2d'); } if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight; } }
function sweep({ x = innerWidth / 2, y = innerHeight * 0.46, ms, open, inward, color, edge }) {
  stage(); const me = ++run, W = cv.width, H = cv.height, S = Math.max(26, Math.sqrt(W * H) / 34), nx = Math.ceil(W / S) + 1, ny = Math.ceil(H / S) + 1, far = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + S, cells = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const cx = i * S + (j % 2 ? S / 2 : 0), cy = j * S, d = Math.hypot(cx - x, cy - y) / far; cells.push([cx, cy, (inward ? 1 - d : d) * 0.62]); } cells.sort((a, b) => a[2] - b[2]);
  cv.style.display = 'block'; if (!open) { g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); }
  return new Promise((done) => {
    let from = 0, t0 = 0; const dark = disc(color || '#000'), lit = disc(edge || '#fff');
    const end = () => { if (me !== run) return done(); g.globalCompositeOperation = 'source-over'; if (open) { cv.style.display = 'none'; g.clearRect(0, 0, W, H); } else { g.fillStyle = color; g.fillRect(0, 0, W, H); } done(); };
    if (reduce) return end();
    requestAnimationFrame(function f(now) {
      if (me !== run) return done(); t0 ||= now; const t = (now - t0) / ms; if (t >= 1) return end(); g.globalCompositeOperation = open ? 'destination-out' : 'source-over';
      for (let n = from; n < cells.length; n++) { const c = cells[n], k = (t - c[2]) / 0.38; if (k <= 0) break; const u = Math.min(1, k), r = S * 0.8 * u * (2 - u); if (!open && u < 0.55) g.drawImage(lit, c[0] - r * 1.18, c[1] - r * 1.18, r * 2.36, r * 2.36); g.drawImage(dark, c[0] - r, c[1] - r, r * 2, r * 2); if (k >= 1 && n === from) from++; }
      requestAnimationFrame(f);
    });
  });
}
window.PupDots = { cover: (o) => sweep({ ms: 460, ...o }), uncover: (o) => sweep({ ms: 520, ...o, open: true }) };
})();
