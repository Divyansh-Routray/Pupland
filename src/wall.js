// Pupland message wall: the notice board in Gatsby and Tony's yard. Anyone can read it; posting is for people logged in with Twitch,
// and every note carries their Twitch name. Without a server (a plain static host) notes stay in this browser.
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const Me = window.PupMe, box = $('#wall'), list = $('#w-notes'), form = $('#w-form'), text = $('#w-text'), msg = $('#w-msg'), left = $('#w-left'), more = $('#w-more'), MAX = 240, subs = new Set();
const LS = { get() { try { return JSON.parse(localStorage.getItem('pupWall')) || []; } catch (e) { return []; } }, set(v) { try { localStorage.setItem('pupWall', JSON.stringify(v)); } catch (e) {} } };
let notes = [], state = 'loading', hasMore = false, sending = false;
const ago = (t) => { const s = (Date.now() - t) / 1000; return s < 60 ? 'just now' : s < 3600 ? Math.floor(s / 60) + 'm ago' : s < 86400 ? Math.floor(s / 3600) + 'h ago' : s < 6048e2 ? Math.floor(s / 86400) + 'd ago' : new Date(t).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' }); };
async function load(older) {
  if (!Me.server) { notes = LS.get(); state = 'ok'; hasMore = false; paint(); return; }
  try { const d = await Me.call('/api/messages' + (older && notes.length ? '?before=' + notes.at(-1).at : '')); notes = older ? [...notes, ...d.notes] : d.notes; hasMore = d.more; state = 'ok'; } catch (e) { state = notes.length ? 'ok' : 'error'; if (older) msg.textContent = 'Could not load older notes. Try again.'; } paint();
}
function card(n) {
  const a = el('article', 'pin n-' + n.colour), p = el('p', 'n-text', n.text), f = el('footer'); if (n.avatar) { const i = el('img'); i.src = n.avatar; i.alt = ''; i.width = i.height = 26; i.loading = 'lazy'; f.append(i); }
  f.append(el('b', '', n.name), el('time', '', ago(n.at))); a.append(p, f);
  if (n.canDelete) { const x = el('button', 'n-del', 'Take down'); x.type = 'button'; x.setAttribute('aria-label', `Take down the note from ${n.name}`); x.onclick = async () => { if (x.dataset.sure !== '1') { x.dataset.sure = '1'; x.textContent = 'Sure?'; setTimeout(() => { x.dataset.sure = ''; x.textContent = 'Take down'; }, 3000); return; } try { if (Me.server) await Me.call('/api/messages/' + n.id, { method: 'DELETE' }); notes = notes.filter((m) => m !== n); if (!Me.server) LS.set(notes); window.PUP?.SND.play('tear'); paint(); } catch (e) { msg.textContent = e.message; } }; a.append(x); }
  return a;
}
function paint() {
  const u = Me.user, open = !!u || !Me.server; form.hidden = !open; $('#w-gate').hidden = open; $('#w-gate p').textContent = Me.canLogin ? 'Log in with Twitch to pin a note. It goes up under your Twitch name.' : 'Twitch login is not set up on this site yet, so the wall is read-only.'; $('#w-login').hidden = !Me.canLogin;
  $('#w-as').textContent = u ? `Pinning as ${u.name}` : 'Only you can see your notes for now. They stay in this browser.';
  list.replaceChildren(...(notes.length ? notes.map(card) : [el('p', 'w-empty', state === 'loading' ? 'Getting the notes…' : state === 'error' ? 'The notes did not load. Close this and try again.' : 'Nothing pinned up yet. Yours can be the first.')])); more.hidden = !hasMore;
  const y = $('#yd-notes'); y.replaceChildren(...notes.slice(0, 2).map((n) => { const p = el('p', 'yd-n n-' + n.colour); p.append(el('span', '', n.text), el('b', '', n.name)); return p; })); if (!notes.length && state === 'ok') y.append(el('p', 'yd-none', 'Nothing pinned up yet.')); subs.forEach((f) => f());
}
const size = () => { const n = [...text.value.trim()].length; left.textContent = MAX - n; left.classList.toggle('over', n > MAX); return n; }; text.addEventListener('input', () => { size(); msg.textContent = ''; });
form.addEventListener('submit', async (e) => {
  e.preventDefault(); const n = size(), colour = new FormData(form).get('colour') || 'pink', t = text.value.trim(); if (sending) return; if (!n) { msg.textContent = 'Write something first.'; text.focus(); return; } if (n > MAX) { msg.textContent = `That is ${n - MAX} characters too long.`; text.focus(); return; }
  sending = true; $('#w-send').disabled = true; msg.textContent = '';
  try { let o; if (Me.server) o = (await Me.call('/api/messages', { method: 'POST', body: { text: t, colour } })).note; else { o = { id: String(Date.now()), name: 'You', text: t, colour, at: Date.now(), canDelete: true }; LS.set([o, ...LS.get()].slice(0, 60)); }
    notes = [o, ...notes]; text.value = ''; size(); paint(); msg.textContent = 'Pinned up.'; window.PUP?.SND.play('coin'); list.firstElementChild?.classList.add('fresh'); ['gatsby', 'tony'].forEach((k) => window.petAct?.(k, 'pet')); }
  catch (er) { msg.textContent = er.status ? er.message : 'That did not send. Your note is still here, so try again.'; } sending = false; $('#w-send').disabled = false;
});
$('#w-login').onclick = Me.login; more.onclick = () => load(true); const open = () => { if (!box.open) box.showModal(); window.lenis?.stop(); load(); }; $('#yd-wall').onclick = () => { window.location.href = 'messages.html'; }; // the wall is a full page
window.PupWall = { open, refresh: () => load(), latest: () => notes.slice(0, 7), on: (f) => subs.add(f) }; paint(); Me.ready.then(() => load()); setInterval(() => { if (!document.hidden && Me.server && (box.open || document.body.classList.contains('in-yard')) && !sending && notes.length <= 60) load(); }, 30000);
})();
