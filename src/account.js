// Pupland account: who is here, and what they have collected.
// Logged in with Twitch, the collection is saved on the server under that account. Guests keep theirs in this browser,
// and it moves into their account the first time they log in.
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; };
const LS = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const KINDS = ['balloon', 'floss', 'look', 'clip', 'quote'], key = (i) => i.k + '|' + i.id, subs = new Set(), tell = () => subs.forEach((f) => f());
const ok = (l) => (Array.isArray(l) ? l : []).filter((i) => i && KINDS.includes(i.k) && typeof i.id === 'string' && i.n > 0);
let user = null, server = false, canLogin = false, items = new Map(), out = [], busy = false, timer = 0, loading = false;
const put = (m, i) => { const o = m.get(key(i)); if (o) { o.n += i.n; o.at = Math.min(o.at, i.at); } else m.set(key(i), { k: i.k, id: i.id, n: i.n, at: i.at }); };
const outKey = () => 'pupOut:' + user.login;
// addresses are worked out to match the root, so the fair can live at a site's root or inside a folder like /static/pupland/
const here = (path) => new URL(path.replace(/^\/?/, '/'), window.location.origin).href;
async function call(path, o = {}) { const r = await fetch(here(path), { credentials: 'same-origin', ...o, ...(o.body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(o.body) }) }); if (!(r.headers.get('content-type') || '').includes('json')) throw Object.assign(new Error('No server'), { status: 0 }); const d = await r.json(); if (!r.ok) throw Object.assign(new Error(d.error || 'Something went wrong.'), { status: r.status }); return d; }
// winnings wait in `out` (and in this browser) until the server has them, so a dropped connection loses nothing
async function flush() {
  clearTimeout(timer); timer = 0; if (!user || busy || !out.length) return; busy = true; const batch = out.slice(0, 500), who = user.login;
  try { const d = await call('/api/collection', { method: 'POST', body: { items: batch } }); if (user?.login !== who) return; out = out.slice(batch.length); LS.set(outKey(), out.length ? out : null); items = new Map(); ok(d.items).forEach((i) => put(items, i)); out.forEach((i) => put(items, i)); tell(); }
  catch (e) { if (e.status === 401) { user = null; out = []; startGuest(); toast('Your login ran out. Log in again and your latest wins will be saved.'); } else timer = setTimeout(flush, 15000); } finally { busy = false; } if (user && out.length && !timer) flush();
}
function startGuest() { items = new Map(); ok(LS.get('pupGuest', [])).forEach((i) => put(items, i)); paint(); tell(); }
function add(k, id) {
  const i = { k, id, n: 1, at: Date.now() }, had = items.get(key(i))?.n || 0; put(items, i);
  if (user) { out.push(i); LS.set(outKey(), out); clearTimeout(timer); timer = setTimeout(() => { timer = 0; flush(); }, 500); } else LS.set('pupGuest', [...items.values()]);
  tell(); if (!had) { const b = $('#me-col'); b.classList.remove('up'); void b.offsetWidth; b.classList.add('up'); } return { fresh: !had, n: had + 1 };
}
const login = () => { location.href = here('/auth/twitch'); };
async function logout() { try { await call('/auth/twitch/logout', { method: 'POST' }); } catch (e) { toast('Could not log out. Try again.'); return; } user = null; out = []; startGuest(); toast('Logged out.'); }

// quotes and clips are known by a short id made from their words or their link
const words = (q) => String(q).replace(/["“”]/g, '').replace(/\s*-\s*[^-]{1,60}$/, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const quoteId = (q) => { let h = 2166136261; for (const c of words(q)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return 'q' + (h >>> 0).toString(36); };
const quotes = new Map(), clips = new Map(); // one entry each, so the same line can never be in the pond twice
CONFIG.quotes.forEach((q) => { const o = typeof q === 'string' ? { quote: q } : q, id = quoteId(o.quote || ''); if (words(o.quote || '') && !quotes.has(id)) quotes.set(id, { ...o, id }); });
CONFIG.clips.forEach((c) => { const id = window.PupClip.slug(c.u); if (id && !clips.has(id)) clips.set(id, { ...c, id }); });
// draw something they do not have yet; only repeat once a pool is finished, and then the one seen least
function draw(kind, pool, weight = () => 1) { const seen = (x) => items.get(kind + '|' + x.id)?.n || 0, low = Math.min(...pool.map(seen)), left = pool.filter((x) => seen(x) === low), w = left.map(weight); let r = Math.random() * w.reduce((a, b) => a + b, 0), k = 0; while ((r -= w[k]) > 0 && k < left.length - 1) k++; return left[k]; }

// ── the corner buttons ──
const colB = $('#me-col'), logB = $('#me-in'), faceB = $('#me-face');
const count = () => [...items.values()].filter((i) => known1(i)).length, known1 = (i) => (i.k === 'quote' ? quotes.has(i.id) : i.k === 'clip' ? clips.has(i.id) : i.k === 'look' ? /^look\d+$/.test(i.id) : /^\w+(\.\w+){1,2}$/.test(i.id));
function paint() { $('b', colB).textContent = loading ? '…' : count().toLocaleString('en'); colB.setAttribute('aria-label', `Your collection, ${count()} found`); logB.hidden = !!user || !canLogin; faceB.hidden = !user; if (user) { const im = $('img', faceB); im.src = user.avatar || 'pup_icon.png'; $('span', faceB).textContent = user.displayName; faceB.setAttribute('aria-label', `Logged in as ${user.displayName}. Open your collection`); } }
let tt = 0; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 4200); }

// ── the collection ──
const box = $('#col'), grid = $('#col-grid'), tabs = [...box.querySelectorAll('[role=tab]')]; let tab = 'balloon', only = null; const thumbs = new Map();
const TOTAL = { balloon: 80, floss: 20, look: (CONFIG.looks || []).length, clip: clips.size, quote: quotes.size }, LABEL = { balloon: 'balloons', floss: 'flosses', look: 'looks', clip: 'clips', quote: 'quotes' }, WHERE = { look: 'Win them from the capsule machine.', balloon: 'Every shape, colour and way of pumping makes a different one.', floss: 'Four sugars, five ways to spin them.', clip: 'Win them at the arcade and the shooting range.', quote: 'Scoop them out of the goldfish pool.' };
const thumb = (i) => { const k = key(i); if (!thumbs.has(k)) { const r = window.PUP_ROOMS?.[i.k]?.thumb?.(i.id); if (r) thumbs.set(k, r); } return thumbs.get(k); };
function render() {
  const mine = [...items.values()].filter(known1).sort((a, b) => b.at - a.at); $('#col-who').textContent = user ? `${user.displayName}’s collection` : 'Your collection';
  $('#col-note').textContent = user ? 'Saved to your Twitch account.' : canLogin ? 'Kept in this browser for now. Log in to keep it on every device.' : 'Kept in this browser.'; $('#col-in').hidden = !!user || !canLogin; $('#col-out').hidden = $('#col-del').hidden = !user;
  tabs.forEach((t) => { const k = t.dataset.k, n = mine.filter((i) => i.k === k).length, on = k === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $('small', t).textContent = `${n}/${TOTAL[k]}`; }); grid.setAttribute('aria-labelledby', 'tab-' + tab); grid.className = 'col-grid g-' + tab;
  const rows = mine.filter((i) => i.k === tab); $('#col-play').hidden = tab !== 'clip' || !only; const left = TOTAL[tab] - rows.length; $('#col-left').textContent = rows.length ? (left > 0 ? `${left} ${LABEL[tab]} still to find. ${WHERE[tab]}` : `That is every one of the ${LABEL[tab]}. Unreal.`) : `None yet. ${WHERE[tab]}`;
  grid.replaceChildren(...rows.map((i) => {
    const dup = i.n > 1 ? el('em', 'dup', '×' + i.n) : null; let c;
    if (i.k === 'quote') { c = el('blockquote', 'c-quote', quotes.get(i.id).quote); }
    else if (i.k === 'clip') { const o = clips.get(i.id); c = el('button', 'c-clip'); c.type = 'button'; const p = el('span', 'c-ic'); p.innerHTML = '<svg aria-hidden="true"><use href="#i-play"/></svg>'; c.append(p, el('span', 'c-t', o.t)); c.setAttribute('aria-pressed', String(only === i.id)); c.onclick = () => { only = i.id; $('#col-play').hidden = false; window.PupClip.play($('#col-play'), o); grid.querySelectorAll('.c-clip').forEach((b) => b.setAttribute('aria-pressed', String(b === c))); $('#col-play').scrollIntoView({ block: 'nearest' }); }; }
    else { const r = thumb(i); c = el('figure', 'c-pic'); if (r) c.append(r.canvas, el('figcaption', '', r.name)); else c.append(el('figcaption', '', i.id)); }
    if (dup) c.append(dup); return c;
  }));
}
function pick(k, f) { if (k !== tab) { window.PupClip.stop(); only = null; } tab = k; render(); if (f) tabs.find((t) => t.dataset.k === k).focus(); }
tabs.forEach((t, n) => { t.onclick = () => pick(t.dataset.k); t.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(n + d + tabs.length) % tabs.length].dataset.k, true); } }; });
const openCol = (k) => { if (k) tab = k; render(); if (!box.open) box.showModal(); window.lenis?.stop(); };
document.querySelectorAll('dialog.sheet').forEach((d) => { d.addEventListener('keydown', (e) => e.stopPropagation()); d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); $('.sheet-x', d).onclick = () => d.close(); d.addEventListener('close', () => { window.PupClip.stop(); only = null; if (!document.body.classList.contains('in-room')) window.lenis?.start(); }); });
colB.onclick = faceB.onclick = () => openCol(); logB.onclick = $('#col-in').onclick = login; $('#col-out').onclick = () => { logout().then(render); };
let sure = 0; $('#col-del').onclick = async (e) => { const b = e.currentTarget; if (Date.now() - sure > 5000) { sure = Date.now(); b.textContent = 'Press again to delete it all'; setTimeout(() => { b.textContent = 'Delete my data'; }, 5000); return; } try { await call('/api/me', { method: 'DELETE' }); LS.set(outKey(), null); user = null; out = []; startGuest(); render(); toast('Your collection is deleted.'); } catch (er) { toast(er.message); } };
subs.add(paint); subs.add(() => { if (box.open) render(); });

const ready = (async () => {
  startGuest(); try { const d = await call('/api/me'); if (typeof d.login !== 'boolean') throw new Error('Not our server'); server = true; canLogin = d.login; user = d.user; } catch (e) {}
  if (user) { loading = true; items = new Map(); paint(); out = ok(LS.get(outKey(), [])); const g = ok(LS.get('pupGuest', [])); if (g.length) { out.push(...g); LS.set(outKey(), out); LS.set('pupGuest', null); toast(`Saved ${g.length} thing${g.length === 1 ? '' : 's'} you found before logging in.`); }
    try { ok((await call('/api/collection')).items).forEach((i) => put(items, i)); } catch (e) { toast('Could not load your collection. Your new finds are safe here.'); } out.forEach((i) => put(items, i)); loading = false; flush(); }
  const q = new URLSearchParams(location.search).get('login'); if (q) { history.replaceState(null, '', location.pathname + location.hash); const m = { ok: user && `Hey ${user.name}, you are logged in.`, off: 'Twitch login is not set up on this site yet.', cancelled: 'Login cancelled.', failed: 'Twitch login did not work. Try again.' }[q]; if (m && !$('#toast').classList.contains('on')) toast(m); }
  paint(); tell();
})(); addEventListener('online', () => flush());
window.PupMe = { ready, call, toast, login, add, draw, quotes, clips, quoteId, open: openCol, on: (f) => subs.add(f), get user() { return user; }, get server() { return server; }, get canLogin() { return canLogin; }, has: (k, id) => items.has(k + '|' + id), list: (k) => [...items.values()].filter((i) => i.k === k) };
})();
