// Pup's looks: every model as a card. Cards tilt toward the pointer; a tap opens the close-up, arrows or a swipe step through.
(() => {
'use strict';
const $ = (s) => document.querySelector(s), L = window.CONFIG.looks || [], snd = (n, a) => window.pupSound?.(n, a);
const grid = $('#lk-grid'), big = $('#lk-big'), img = big.querySelector('img'), cap = big.querySelector('figcaption');
grid.innerHTML = L.map((l, i) => `<button class="lk-card" role="listitem" style="--i:${i}" data-i="${i}" aria-label="${l.name}"><span class="lk-pic"><img src="${l.src}" alt="" loading="lazy" decoding="async"></span><b>${l.name}</b><small>${String(i + 1).padStart(2, '0')}</small></button>`).join('');
const cards = [...grid.children];
cards.forEach((c) => {
  c.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; c.style.transform = `perspective(700px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateY(-4px)`; c.style.setProperty('--gx', (x + 0.5) * 100 + '%'); c.style.setProperty('--gy', (y + 0.5) * 100 + '%'); });
  c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  c.addEventListener('click', () => show(+c.dataset.i, c));
});
let at = 0;
function show(i, from) {
  at = (i + L.length) % L.length; img.src = L[at].src; cap.textContent = L[at].name; snd('flip');
  if (!big.classList.contains('on')) { big.classList.add('on'); big.setAttribute('aria-hidden', 'false'); const r = from?.getBoundingClientRect(); if (r) big.querySelector('figure').animate([{ transform: `translate(${r.left + r.width / 2 - innerWidth / 2}px,${r.top + r.height / 2 - innerHeight / 2}px) scale(.35)`, opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,1,.3,1)' }); big.querySelector('.lk-x').focus({ preventScroll: true }); }
  else img.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
}
const close = () => { if (!big.classList.contains('on')) return false; big.classList.remove('on'); big.setAttribute('aria-hidden', 'true'); cards[at]?.focus({ preventScroll: true }); return true; };
big.querySelector('.lk-x').addEventListener('click', close);
big.addEventListener('click', (e) => { if (e.target === big) close(); });
big.querySelectorAll('.lk-nav').forEach((b) => b.addEventListener('click', () => show(at + +b.dataset.d)));
let sx = null; big.addEventListener('pointerdown', (e) => { sx = e.clientX; }); big.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) show(at + (e.clientX < sx ? 1 : -1)); sx = null; });
addEventListener('keydown', (e) => { if (!big.classList.contains('on')) return; if (e.key === 'ArrowRight') show(at + 1); else if (e.key === 'ArrowLeft') show(at - 1); else if (e.key === 'Escape') { e.stopPropagation(); close(); } }, true);
window.PUP_ROOMS.looks = { open() { grid.classList.remove('in'); void grid.offsetWidth; grid.classList.add('in'); }, step() {}, draw() {}, leave() { close(); } };
})();
