// Pupland stats: the one place every number on the scoreboard comes from.
// The board outside and the board inside both listen here, so changing a number updates the fair straight away.
//
//   PupStats.set('panic', 262)                      set one number
//   PupStats.add('threw')                           add one (or any amount)
//   PupStats.load({ panic: 262, hours: 1604 })      set several at once
//   PupStats.load({ counter: 'panics', value: 262}) a StreamElements chatbot counter message, matched on `counter` below
//
// To go live without touching this file, set CONFIG.statsUrl to an address that returns JSON shaped like { "panic": 262, "threw": 14 }.
(() => {
  'use strict';
  const rows = CONFIG.stats.map((r) => ({ ...r })), subs = new Set(), find = (k) => rows.find((r) => r.id === k || (r.counter && r.counter === k));
  const known = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 0;
  const put = (k, v) => { const r = find(k), n = v === null || v === '' ? NaN : +v; if (!r || !known(n) || r.value === n) return null; r.value = n; delete r.show; return r.id; };
  const tell = (ids) => { ids = ids.filter(Boolean); if (ids.length) subs.forEach((f) => f(ids)); };
  const P = window.PupStats = {
    all: () => rows, get: (id) => find(id)?.value ?? null, known: (id) => known(find(id)?.value),
    front: () => rows.filter((r) => r.front), board: () => rows.filter((r) => r.on !== 'stream'), stream: () => rows.filter((r) => r.on === 'stream'),
    text: (r) => (known(r.value) ? r.show || r.value.toLocaleString('en') : '–'),
    on(f) { subs.add(f); return () => subs.delete(f); },
    set(id, v) { tell([put(id, v)]); }, add(id, n = 1) { tell([put(id, (P.get(id) ?? 0) + n)]); },
    load(o) { if (!o) return; if (Array.isArray(o)) { o.forEach(P.load); return; } if (o.data?.counter) o = o.data; if (o.counter) { tell([put(o.counter, o.value)]); return; } tell(Object.entries(o).map(([k, v]) => put(k, v))); },
    async refresh() { if (!CONFIG.statsUrl) return false; try { const r = await fetch(CONFIG.statsUrl, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); P.load(await r.json()); return true; } catch (e) { console.warn('Pupland stats: could not refresh, keeping the last numbers.', e.message); return false; } },
  };
  if (CONFIG.statsUrl) { P.refresh(); setInterval(() => { if (!document.hidden) P.refresh(); }, Math.max(15, CONFIG.statsEvery || 60) * 1000); }
})();
