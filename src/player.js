// Pupland players: one name per visitor, kept in this browser's IndexedDB.
// The name tags every score and event from the stalls, and is shown around the fair.
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const DB_NAME = 'pupland';
const DB_VER = 1;
const LS_KEY = 'puplandUser';
const MAX_NAME = 24;
const STALLS = {
  arcade: 'Arcade', range: 'Shooting range', quotes: 'Kingyo scooping',
  stats: 'Scoreboard', cinema: 'Fan cinema', wrapped: 'The big top', fair: 'The fair',
};
const TIER = { N: 'Common', R: 'Rare', SR: 'Super rare', SSR: 'Legendary' };
const GAME_STALLS = ['arcade', 'range', 'quotes', 'stats', 'cinema', 'wrapped'];
const UNIT = { arcade: ['pt', 'pts'], range: ['hit', 'hits'], quotes: ['pt', 'pts'], stats: ['panic', 'panics'], cinema: ['video', 'videos'], wrapped: ['pack', 'packs'] };
const unitOf = (stall, n) => { const u = UNIT[stall]; return u ? u[n === 1 ? 0 : 1] : ''; };

let db = null;
let current = null; // { key, name, createdAt, lastSeen }
let readyDone = false;
let resolveReady;
const ready = new Promise((r) => { resolveReady = r; });
const queued = [];
const listeners = new Set();
let loginEl = null, inputEl = null, formEl = null, cancelEl = null, usersEl = null, savedEl = null, errEl = null;
let kickEl = null, leadEl = null, titleEl = null, nameLabEl = null, goEl = null, scoreSec = null, psList = null, psEvents = null;
let loginRequired = true, lastFocus = null;

const clean = (v) => [...String(v ?? '').replace(/\s+/g, ' ').trim()].slice(0, MAX_NAME).join('');
const keyOf = (v) => clean(v).toLocaleLowerCase('en');
const detailOf = (v) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, 240);
const fmt = (n) => Math.round(n).toLocaleString('en');
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const emit = () => listeners.forEach((fn) => { try { fn(current); } catch (e) {} });

// ── the database: users, their events, and one running score per user + stall ──
function openDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) { reject(new Error('IndexedDB is not available')); return; }
    const rq = indexedDB.open(DB_NAME, DB_VER);
    rq.onupgradeneeded = () => {
      const d = rq.result;
      if (!d.objectStoreNames.contains('users')) d.createObjectStore('users', { keyPath: 'key' });
      if (!d.objectStoreNames.contains('events')) {
        const s = d.createObjectStore('events', { keyPath: 'id', autoIncrement: true });
        s.createIndex('by_user', 'user');
        s.createIndex('by_user_stall', ['user', 'stall']);
        s.createIndex('by_user_at', ['user', 'at']);
      }
      if (!d.objectStoreNames.contains('scores')) {
        const s = d.createObjectStore('scores', { keyPath: ['user', 'stall'] });
        s.createIndex('by_user', 'user');
      }
    };
    rq.onsuccess = () => { const d = rq.result; d.onversionchange = () => d.close(); resolve(d); };
    rq.onerror = () => reject(rq.error);
    rq.onblocked = () => reject(new Error('IndexedDB is blocked by another tab'));
  });
}

// If IndexedDB is unavailable the fair still works, but the name and scores last only for this tab.
const mem = { users: new Map(), events: [], scores: new Map() };
const memKey = (user, stall) => `${user}\u0000${stall}`;

const req = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const done = (t) => new Promise((res, rej) => { t.oncomplete = () => res(); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error); });

async function getUser(key) {
  if (!db) return mem.users.get(key) || null;
  return (await req(db.transaction('users').objectStore('users').get(key))) || null;
}
async function listUsers() {
  if (!db) return [...mem.users.values()];
  return (await req(db.transaction('users').objectStore('users').getAll())) || [];
}
async function putUser(u) {
  if (!db) { mem.users.set(u.key, u); return; }
  const t = db.transaction('users', 'readwrite');
  t.objectStore('users').put(u);
  await done(t);
}
async function saveEvent(e) {
  if (!db) {
    mem.events.push({ ...e, id: mem.events.length + 1 });
    if (e.score != null) {
      const k = memKey(e.user, e.stall);
      const row = mem.scores.get(k) || { user: e.user, name: e.name, stall: e.stall, plays: 0, total: 0, best: 0, updatedAt: 0 };
      row.plays++; row.total += e.score; row.best = Math.max(row.best, e.score); row.name = e.name; row.updatedAt = e.at;
      mem.scores.set(k, row);
    }
    return;
  }
  const t = db.transaction(['events', 'scores'], 'readwrite');
  t.objectStore('events').add(e);
  if (e.score != null) {
    const store = t.objectStore('scores');
    const rq = store.get([e.user, e.stall]);
    rq.onsuccess = () => {
      const row = rq.result || { user: e.user, name: e.name, stall: e.stall, plays: 0, total: 0, best: 0, updatedAt: 0 };
      row.plays++; row.total += e.score; row.best = Math.max(row.best, e.score); row.name = e.name; row.updatedAt = e.at;
      store.put(row);
    };
  }
  await done(t);
}
async function listScores() {
  if (!current) return [];
  if (!db) return [...mem.scores.values()].filter((s) => s.user === current.key);
  const idx = db.transaction('scores').objectStore('scores').index('by_user');
  return (await req(idx.getAll(current.key))) || [];
}
async function listEvents(limit = 6) {
  if (!current) return [];
  if (!db) return mem.events.filter((e) => e.user === current.key).slice(-limit).reverse();
  const all = await req(db.transaction('events').objectStore('events').index('by_user').getAll(current.key));
  return (all || []).sort((a, b) => b.at - a.at).slice(0, limit);
}

// ── writing an event (and its score) under the current name ──
function record(stall, ev = {}) {
  const run = async () => {
    if (!current) return;
    const n = Number(ev.score);
    const e = {
      user: current.key,
      name: current.name,
      stall: STALLS[stall] ? stall : 'fair',
      type: String(ev.type || 'event').slice(0, 40),
      score: ev.score != null && Number.isFinite(n) ? n : null,
      tier: ev.tier ? String(ev.tier).slice(0, 8) : null,
      detail: detailOf(ev.detail),
      meta: ev.meta && typeof ev.meta === 'object' ? JSON.parse(JSON.stringify(ev.meta)) : null,
      at: Date.now(),
    };
    try { await saveEvent(e); renderScores(); emit(); } catch (err) { console.warn('[Pupland] could not save the event', err); }
  };
  if (!readyDone) { queued.push(run); return; }
  return run();
}

// ── signing in ──
async function login(raw) {
  const name = clean(raw);
  if (!name) return null;
  const key = keyOf(name);
  const old = await getUser(key);
  const now = Date.now();
  const user = { key, name: old ? old.name : name, createdAt: old ? old.createdAt : now, lastSeen: now };
  await putUser(user);
  current = user;
  try { localStorage.setItem(LS_KEY, key); } catch (e) {}
  await record('fair', { type: old ? 'login' : 'joined', detail: old ? 'Back at the fair' : 'First time at the fair' });
  paint();
  closeLogin();
  return user;
}

function paint() {
  const name = current ? current.name : 'Player';
  $$('[data-player-name]').forEach((el) => { el.textContent = name; });
  $$('[data-player-initial]').forEach((el) => { el.textContent = name.slice(0, 1).toUpperCase(); });
  $$('[data-player]').forEach((el) => { el.setAttribute('aria-label', current ? `Playing as ${name}. Click to switch player.` : 'Choose a player'); el.title = current ? 'Switch player' : 'Choose a player'; });
  document.body.classList.toggle('has-player', !!current);
}

// The name is shown in the fair's cards and in every room's top bar.
function buildUI() {
  $$('.rbar').forEach((bar) => {
    if (bar.querySelector('.who')) return;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'who mini';
    chip.setAttribute('data-player', '');
    chip.innerHTML = '<span class="who-av" data-player-initial>P</span><span class="who-name" data-player-name>Player</span>';
    chip.addEventListener('click', () => openLogin({ canCancel: !!current }));
    const sound = bar.querySelector('.sound');
    if (sound) {
      const right = document.createElement('div');
      right.className = 'rbar-right';
      bar.insertBefore(right, sound);
      right.append(chip, sound);
    } else bar.append(chip);
  });
  $$('#intro, .stop').forEach((card) => {
    if (card.querySelector('.playing-as')) return;
    const p = document.createElement('p');
    p.className = 'playing-as';
    p.innerHTML = 'Playing as <b data-player-name>Player</b>';
    const before = card.querySelector('.acts, .cue');
    if (before) before.before(p); else card.append(p);
  });
  $('#who')?.addEventListener('click', () => openLogin({ canCancel: !!current }));
}

// ── the scoreboard's "your scores" shelf ──
let scoreToken = 0;
function eventLabel(e) {
  return [STALLS[e.stall] || e.stall, e.tier ? TIER[e.tier] : null, e.detail].filter(Boolean).join(' · ');
}
async function renderScores() {
  const box = $('#score-list');
  if (!box) return;
  const token = ++scoreToken;
  if (!current) { box.innerHTML = '<p class="empty">Pick a player to keep score</p>'; return; }
  const [rows, allRecent] = await Promise.all([listScores(), listEvents(12)]);
  if (token !== scoreToken) return;
  const recent = allRecent.filter((e) => !['enter', 'login', 'joined'].includes(e.type)).slice(0, 5);
  if (!rows.length) { box.innerHTML = '<p class="empty">Play a stall to fill this in</p>'; return; }
  rows.sort((a, b) => b.updatedAt - a.updatedAt);
  box.innerHTML = rows.map((s) => `<div class="score-row"><span>${esc(STALLS[s.stall] || s.stall)}</span><b>${fmt(s.total)}</b><small>${s.plays} ${s.plays === 1 ? 'play' : 'plays'} · best ${fmt(s.best)}</small></div>`).join('')
    + (recent.length ? `<p class="score-recent-h">Recent</p><ul class="score-events">${recent.map((e) => `<li>${esc(eventLabel(e))}</li>`).join('')}</ul>` : '');
}

// ── the login popup ──
function cacheLoginUI() {
  loginEl = $('#login'); inputEl = $('#login-name'); formEl = $('#login-form');
  cancelEl = $('#login-cancel'); usersEl = $('#login-users'); savedEl = $('#login-saved'); errEl = $('#login-err');
  kickEl = $('#login-k'); leadEl = $('#login-lead'); titleEl = $('#login-title'); nameLabEl = $('#login-name-lab'); goEl = $('#login-go');
  scoreSec = $('#player-scores'); psList = $('#ps-list'); psEvents = $('#ps-events');
  if (!loginEl) return;
  formEl.addEventListener('submit', (e) => { e.preventDefault(); submitLogin(); });
  cancelEl.addEventListener('click', () => { if (!loginRequired) closeLogin(); });
  loginEl.addEventListener('click', (e) => { if (e.target === loginEl && !loginRequired) closeLogin(); });
  inputEl.addEventListener('input', () => { inputEl.removeAttribute('aria-invalid'); if (errEl) errEl.textContent = ''; });
  usersEl.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-key]');
    if (!b) return;
    const u = await getUser(b.dataset.key);
    if (u) { inputEl.value = u.name; submitLogin(); }
  });
  addEventListener('keydown', (e) => {
    if (!loginEl.classList.contains('on')) return;
    if (e.key === 'Escape' && !loginRequired) { e.stopPropagation(); closeLogin(); return; }
    if (e.key === 'Tab') trapFocus(e);
  }, true);
}
async function submitLogin() {
  const name = clean(inputEl.value);
  if (!name) {
    inputEl.setAttribute('aria-invalid', 'true');
    if (errEl) errEl.textContent = 'Type a name first.';
    inputEl.focus();
    return;
  }
  try { await login(name); inputEl.value = ''; }
  catch (err) { console.warn(err); if (errEl) errEl.textContent = 'Could not save the name on this browser.'; }
}
function trapFocus(e) {
  const f = [...loginEl.querySelectorAll('button:not([hidden]):not([disabled]), input, [tabindex]:not([tabindex="-1"])')].filter((el) => el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
function paintLogin() {
  if (current) {
    kickEl.textContent = `Playing as ${current.name}`;
    titleEl.textContent = 'Your scores';
    leadEl.textContent = 'Every game at every stall, kept on this browser.';
    nameLabEl.textContent = 'Play as someone else';
    goEl.textContent = 'Switch player';
  } else {
    kickEl.textContent = 'Welcome to Pupland';
    titleEl.textContent = "Who's playing?";
    leadEl.textContent = 'Your name keeps your scores, prizes and the games you played on this browser.';
    nameLabEl.textContent = 'Your name';
    goEl.textContent = 'Enter the fair';
  }
}
let panelToken = 0;
async function renderPlayerPanel() {
  if (!current || !psList) return;
  const token = ++panelToken;
  const [rows, allRecent] = await Promise.all([listScores(), listEvents(14)]);
  if (token !== panelToken) return;
  const by = new Map(rows.map((r) => [r.stall, r]));
  psList.innerHTML = GAME_STALLS.map((id) => {
    const s = by.get(id);
    return `<div class="ps-row${s ? '' : ' none'}"><span>${esc(STALLS[id])}</span><b>${s ? `${fmt(s.total)} ${unitOf(id, s.total)}` : '–'}</b><small>${s ? `${s.plays} ${s.plays === 1 ? 'play' : 'plays'} · best ${fmt(s.best)} ${unitOf(id, s.best)}` : 'Not played yet'}</small></div>`;
  }).join('');
  const recent = allRecent.filter((e) => !['enter', 'login', 'joined'].includes(e.type)).slice(0, 5);
  psEvents.innerHTML = recent.length ? recent.map((e) => `<li>${esc(eventLabel(e))}</li>`).join('') : '<li class="none">No games yet. The first stall is waiting.</li>';
}
function openLogin({ canCancel = !!current } = {}) {
  if (!loginEl) return;
  loginRequired = !canCancel;
  cancelEl.hidden = !canCancel;
  savedEl.hidden = true;
  usersEl.innerHTML = '';
  errEl.textContent = '';
  inputEl.value = '';
  inputEl.removeAttribute('aria-invalid');
  inputEl.placeholder = current ? `New name, or keep ${current.name}` : 'e.g. ProfoundPup';
  paintLogin();
  scoreSec.hidden = !current;
  if (current) renderPlayerPanel();
  loginEl.classList.add('on');
  loginEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('login-open');
  listUsers().then((users) => {
    users.sort((a, b) => (b.lastSeen || 0) - (a.lastSeen || 0));
    if (!users.length || !loginEl.classList.contains('on')) return;
    savedEl.hidden = false;
    usersEl.innerHTML = users.map((u) => `<button type="button" class="who pick" data-key="${esc(u.key)}"><span class="who-av">${esc(u.name.slice(0, 1).toUpperCase())}</span><span class="who-name">${esc(u.name)}</span></button>`).join('');
  });
  lastFocus = document.activeElement;
  setTimeout(() => inputEl.focus(), 60);
}
function closeLogin() {
  if (!loginEl) return;
  loginEl.classList.remove('on');
  loginEl.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('login-open');
  lastFocus?.focus?.();
}

// ── boot ──
async function boot() {
  cacheLoginUI();
  try { db = await openDB(); }
  catch (err) { db = null; console.warn('[Pupland] IndexedDB is unavailable; names and scores will last only for this tab.', err); }
  buildUI();
  let key = null;
  try { key = localStorage.getItem(LS_KEY); } catch (e) {}
  if (key) {
    const u = await getUser(key);
    if (u) { u.lastSeen = Date.now(); await putUser(u); current = u; }
  }
  readyDone = true;
  resolveReady();
  paint();
  queued.splice(0).forEach((fn) => fn());
  if (current) renderScores(); else openLogin({ canCancel: false });
}
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', boot); else boot();

window.PupUser = {
  ready,
  get user() { return current ? current.name : null; },
  get key() { return current ? current.key : null; },
  record,
  login,
  scores: listScores,
  events: listEvents,
  onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
};
})();
