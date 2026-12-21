// Pupland clip player: puts a Twitch clip inside the page. Twitch needs to be told which site the player sits on (`parent`),
// so it works from any web address, localhost included, but not from a file opened off your disk.
(() => {
'use strict';
const slug = (u) => (/clip\/([\w-]+)/.exec(u || '') || /clips\.twitch\.tv\/([\w-]+)/.exec(u || '') || [])[1] || '';
const hosts = () => { const h = new Set([location.hostname]); for (const o of location.ancestorOrigins || []) { try { h.add(new URL(o).hostname); } catch (e) {} } return [...h].filter(Boolean); };
let live = null; // one clip plays at a time
function stop() { if (!live) return; live.box.replaceChildren(); live = null; }
function fallback(box, clip) { const a = document.createElement('a'), i = document.createElement('span'), t = document.createElement('span'); a.className = 'clip-off'; a.href = clip.u; a.target = '_blank'; a.rel = 'noopener'; i.innerHTML = '<svg aria-hidden="true"><use href="#i-play"/></svg>'; t.textContent = 'This page can not show the player. Watch it on Twitch'; a.append(i, t); box.replaceChildren(a); }
function play(box, clip, autoplay = true) {
  stop(); const id = slug(clip.u), h = hosts(); if (!id || !h.length || !location.protocol.startsWith('http')) { fallback(box, clip); return; }
  const f = document.createElement('iframe'), q = new URLSearchParams({ clip: id, autoplay: String(autoplay) }); h.forEach((x) => q.append('parent', x));
  f.src = 'https://clips.twitch.tv/embed?' + q; f.title = 'Twitch clip: ' + clip.t; f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; box.replaceChildren(f); live = { box, clip };
}
addEventListener('securitypolicyviolation', (e) => { if (live && /frame-src|child-src|default-src/.test(e.effectiveDirective || e.violatedDirective) && /clips\.twitch\.tv/.test(e.blockedURI)) { const l = live; live = null; fallback(l.box, l.clip); } });
window.PupClip = { slug, play, stop };
})();
