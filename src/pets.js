// Gatsby and Tony: stroke them, throw treats. The counts are everyone's together when there is a server, otherwise just yours.
(() => {
'use strict';
const $ = (s) => document.querySelector(s), { SND } = window.PUP, Me = window.PupMe, zero = () => ({ gatsby: { pet: 0, treat: 0 }, tony: { pet: 0, treat: 0 } });
let sum = zero(), wait = zero(), timer = 0, quiet = 0; const local = () => { try { return JSON.parse(localStorage.getItem('pupPets2')) || zero(); } catch (e) { return zero(); } };
const fmt = (n) => n.toLocaleString('en'), show = () => { $('#n-pets').textContent = fmt(sum.gatsby.pet + sum.tony.pet + wait.gatsby.pet + wait.tony.pet); $('#n-treats').textContent = fmt(sum.gatsby.treat + sum.tony.treat + wait.gatsby.treat + wait.tony.treat); $('#yd-all').textContent = Me.server ? 'from everyone so far' : 'from you so far'; };
async function send() { timer = 0; const b = wait; wait = zero(); try { sum = await Me.call('/api/pets', { method: 'POST', body: b }); } catch (e) { for (const k in b) for (const w in b[k]) sum[k][w] += b[k][w]; } show(); }
function act(k, w) { if (Me.server) { wait[k][w]++; if (!timer) timer = setTimeout(send, 1500); } else { sum[k][w]++; try { localStorage.setItem('pupPets2', JSON.stringify(sum)); } catch (e) {} } show(); window.petAct?.(k, w); }
// what each one says: Tony purrs for as long as he is stroked and now and then chirps or meows, Gatsby gives a woof
const pick = (a) => a[Math.random() * a.length | 0], said = { gatsby: 0, tony: 0 };
const voice = {
  gatsby: { pet: () => pick([['woof'], ['woof'], ['woof'], ['arf']]), treat: [['woof', 0], ['crunch', 0.5], ['arf', 1.5]] },
  tony: { pet: () => pick([['purr', 2], ['purr', 2], ['purr', 2], ['purr', 2], ['mrrp'], ['meow']]), treat: [['meow', 0], ['crunch', 0.7], ['purr', 1.3, 2]] },
};
const say = (list) => list.forEach(([n, d, a]) => setTimeout(() => SND.play(n, a), d * 1000));
window.onPet = (k, tap) => { act(k, 'pet'); const now = performance.now(), gap = k === 'tony' ? 1300 : 1900; if (now - said[k] > gap) { said[k] = now; const [n, a] = voice[k].pet(); SND.play(n, a ?? (tap ? 1 : 2)); } };
for (const k of ['gatsby', 'tony']) { let at = 0; $('#t-' + k).addEventListener('click', () => { const now = performance.now(); if (now - at < 350) return; at = now; act(k, 'treat'); SND.play('drop'); said[k] = now + 2200; setTimeout(() => say(voice[k].treat), 380); }); $('#p-' + k).addEventListener('click', () => window.onPet(k, true)); }
Me.ready.then(async () => { if (Me.server) { try { sum = await Me.call('/api/pets'); } catch (e) {} } else sum = local(); show(); });
window.PUP_ROOMS.pets = { open() {}, step() {}, draw() {}, leave() {} };
})();
