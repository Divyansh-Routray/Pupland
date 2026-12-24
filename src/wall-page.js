// Pupland message wall page: the shared board is password-locked, posting stays open.
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const API = '/api';
const TOKEN_KEY = 'puplandWallToken';
const MAX_FILE = 10 * 1024 * 1024, MAX_FILES = 6, MAX_TEXT = 2000;
const FONTS = ['fair', 'chat', 'pixel'], SIZES = ['sm', 'md', 'lg', 'xl']; // how they look is in styles/wall.css
const BLOCK_TAGS = new Set(['DIV', 'P', 'LI', 'UL', 'OL', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'PRE', 'SECTION', 'ARTICLE']);

const form = $('#msg-form'), nameI = $('#msg-name'), fileI = $('#msg-files');
const note = $('#msg-note'), sendB = $('#msg-send'), previews = $('#msg-previews'), list = $('#wall-list'), refreshB = $('#wall-refresh');
const count = $('#wall-count'), gate = $('#wall-gate'), wallForm = $('#wall-unlock'), wallPass = $('#wall-pass'), wallNote = $('#wall-note');
const editor = $('#msg-editor'), toolbar = $('.msg-toolbar'), colourI = $('#msg-colour'), fontI = $('#msg-font'), sizeI = $('#msg-size');

let chosen = [], urls = [], busy = false, savedRange = null, boardUnlocked = false;
const PAPER = ['#ffbdd7', '#aeeae3', '#f8f1f3', '#ffdc9a']; // the same four as .c0 to .c3 in styles/wall.css
let wallToken = '';
try { wallToken = sessionStorage.getItem(TOKEN_KEY) || ''; } catch (e) {}

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dateOf = (d) => { const t = new Date(d); return isNaN(t) ? '' : t.toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' }); };
const b64 = (f) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(f); });
const setToken = (t) => { wallToken = t || ''; try { wallToken ? sessionStorage.setItem(TOKEN_KEY, wallToken) : sessionStorage.removeItem(TOKEN_KEY); } catch (e) {} };
const apiFetch = (path, opts = {}) => fetch(API + path, { ...opts, headers: { ...(opts.headers || {}), ...(wallToken ? { 'X-Wall-Token': wallToken } : {}) } });

function paintPreviews() {
  urls.forEach((u) => URL.revokeObjectURL(u)); urls = chosen.map((f) => URL.createObjectURL(f));
  previews.innerHTML = chosen.map((f, i) => `<div class="prev">${f.type.startsWith('video/') ? `<video src="${urls[i]}" muted playsinline></video>` : `<img src="${urls[i]}" alt="${esc(f.name)}">`}<button type="button" data-rm="${i}" aria-label="Remove ${esc(f.name)}"><svg><use href="#i-close"/></svg></button></div>`).join('');
}

// contenteditable -> a small structured document (never raw HTML)
function mergeRuns(runs) {
  const out = [];
  runs.forEach((r) => {
    const l = out[out.length - 1];
    if (l && ['bold', 'italic', 'underline', 'color', 'font', 'size'].every((k) => (l[k] || null) === (r[k] || null))) l.text += r.text;
    else out.push({ ...r });
  });
  return out;
}
function readRich(root) {
  const blocks = [];
  let block = { align: 'left', runs: [] };
  const flush = () => {
    const runs = mergeRuns(block.runs.filter((r) => r.text));
    if (runs.length) {
      runs[0].text = runs[0].text.replace(/^\s+/, '');
      runs[runs.length - 1].text = runs[runs.length - 1].text.replace(/\s+$/, '');
    }
    const kept = runs.filter((r) => r.text);
    if (kept.length) blocks.push({ align: block.align, runs: kept });
    block = { align: 'left', runs: [] };
  };
  function walk(node, st) {
    if (node.nodeType === 3) {
      const text = node.nodeValue.replace(/\u00a0/g, ' ').replace(/[\t\r\n]+/g, ' ');
      if (text) block.runs.push({ ...st, text });
      return;
    }
    if (node.nodeType !== 1) return;
    const el = node;
    if (el.tagName === 'BR') { flush(); return; }
    const isBlock = BLOCK_TAGS.has(el.tagName);
    if (isBlock && block.runs.length) flush();
    const next = { ...st };
    if (el.tagName === 'B' || el.tagName === 'STRONG') next.bold = true;
    if (el.tagName === 'I' || el.tagName === 'EM') next.italic = true;
    if (el.tagName === 'U') next.underline = true;
    if (el.style) {
      if (el.style.fontWeight === 'bold' || +el.style.fontWeight >= 600) next.bold = true;
      if (el.style.fontStyle === 'italic') next.italic = true;
      if ((el.style.textDecoration || '').includes('underline')) next.underline = true;
    }
    if (el.dataset) {
      if (el.dataset.color) next.color = el.dataset.color;
      if (el.dataset.font) next.font = el.dataset.font;
      if (el.dataset.size) next.size = el.dataset.size;
    }
    if (isBlock) {
      const al = el.style?.textAlign || el.getAttribute('align');
      if (['left', 'center', 'right'].includes(al)) block.align = al;
    }
    [...el.childNodes].forEach((c) => walk(c, next));
    if (isBlock) flush();
  }
  walk(root, {});
  flush();
  return { blocks: blocks.slice(0, 40) };
}
const plainOf = (rich) => rich.blocks.map((b) => b.runs.map((r) => r.text).join('')).join('\n').trim();

// people pick any colour they like, so it is darkened just enough to be read on the paper it lands on
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
function readable(hex, paper) { let c = rgb(hex); const p = lum(rgb(paper)); for (let i = 0; i < 24 && (p + 0.05) / (lum(c) + 0.05) < 4.5; i++) c = c.map((v) => v * 0.9); return `rgb(${c.map(Math.round).join(',')})`; }
function richHtml(m, paper) {
  if (!m.rich || !Array.isArray(m.rich.blocks) || !m.rich.blocks.length) return m.text ? `<div class="txt"><p>${esc(m.text)}</p></div>` : '';
  return `<div class="txt">${m.rich.blocks.map((b) => {
    const align = ['left', 'center', 'right'].includes(b.align) ? b.align : 'left';
    return `<p style="text-align:${align}">${(b.runs || []).map((r) => {
      const st = [], at = [];
      if (/^#[0-9a-f]{6}$/i.test(r.color || '')) st.push(`color:${readable(r.color, paper)}`);
      if (FONTS.includes(r.font)) at.push(` data-font="${r.font}"`);
      if (SIZES.includes(r.size)) at.push(` data-size="${r.size}"`);
      if (r.bold) st.push('font-weight:800');
      if (r.italic) st.push('font-style:italic');
      if (r.underline) st.push('text-decoration:underline');
      return `<span${at.join('')}${st.length ? ` style="${st.join(';')}"` : ''}>${esc(r.text)}</span>`;
    }).join('')}</p>`;
  }).join('')}</div>`;
}
// each note keeps its own paper and tilt, worked out from its id
const seed = (id) => [...String(id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
function cardHtml(m, i, all) {
  const n = seed(m.id), c = n % 4, media = (m.media || []).map((f) => f.type.startsWith('video/')
    ? `<video src="${esc(f.url)}" controls playsinline preload="metadata" aria-label="${esc(f.name)}"></video>`
    : `<img src="${esc(f.url)}" alt="${esc(f.name)}" loading="lazy">`).join('');
  return `<article class="nt pinned in c${c}" data-id="${esc(m.id)}" style="--r:${((n >>> 4) % 9 - 4) * 0.4}deg;--i:${Math.min(i, 14)}">${media ? `<div class="pics${m.media.length > 1 ? ' many' : ''}">${media}</div>` : ''}${richHtml(m, PAPER[c])}<div class="by"><b>${esc(m.name)}</b><time datetime="${esc(m.createdAt)}">${esc(dateOf(m.createdAt))}</time></div></article>`;
}
const tell = (h, p) => { list.innerHTML = `<div class="msg pinned"><h2>${h}</h2><p>${p}</p></div>`; }, away = () => { count.textContent = 'Notes for Pup, from chat'; tell('The wall is resting', 'The notes can’t be loaded right now. Give it a minute, then press Refresh.'); };
function render(messages) {
  const n = messages.length; count.textContent = n ? `${n.toLocaleString('en')} ${n === 1 ? 'note' : 'notes'} for Pup, from chat` : 'Notes for Pup, from chat';
  if (n) list.innerHTML = messages.map(cardHtml).join(''); else tell('Nothing here yet', 'Be the first to pin a note up for Pup.');
}
function showGate() {
  boardUnlocked = false;
  gate.hidden = false; list.hidden = true; refreshB.hidden = true;
}
function showWall() {
  boardUnlocked = true;
  gate.hidden = true; list.hidden = false; refreshB.hidden = false;
}
async function load() {
  if (!list.querySelector('.nt')) tell('One moment', 'Fetching the notes…');
  try {
    const r = await apiFetch('/messages', { headers: { Accept: 'application/json' } });
    const data = await r.json().catch(() => ({}));
    if (r.status === 401) { setToken(''); showGate(); return; }
    if (!r.ok) throw new Error(data.error || `The wall answered ${r.status}.`);
    render(data.messages || []);
  } catch (e) {
    away();
  }
}
async function checkWall() {
  try {
    const r = await apiFetch('/wall');
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || 'Could not check the board.');
    if (data.locked && !data.unlocked) { if (wallToken) setToken(''); showGate(); return; }
    showWall(); await load();
  } catch (e) {
    away();
  }
}

wallForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  wallNote.textContent = 'Checking…';
  try {
    const r = await fetch(`${API}/wall/unlock`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: wallPass.value }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || 'That password does not open the wall.');
    setToken(data.token || '');
    wallPass.value = ''; wallNote.textContent = '';
    showWall(); await load();
    window.pupSound?.('coin');
  } catch (err) { wallNote.textContent = err.message; window.pupSound?.('fail'); }
});

// toolbar: commands for weight/alignment, data-attribute spans for colour, font and size
const saveSel = () => { const sel = getSelection(); if (sel.rangeCount && editor.contains(sel.anchorNode)) savedRange = sel.getRangeAt(0).cloneRange(); };
document.addEventListener('selectionchange', saveSel);
const restore = () => { if (!savedRange) return; const sel = getSelection(); sel.removeAllRanges(); sel.addRange(savedRange); };
const wrap = (attrs) => {
  editor.focus(); restore();
  const sel = getSelection();
  if (!sel.rangeCount || sel.isCollapsed || !editor.contains(sel.anchorNode)) { Object.entries(attrs).forEach(([k, v]) => { editor.dataset[k] = v; if (k === 'color') editor.style.color = v; }); return; } // nothing selected: it goes for the whole note
  const range = sel.getRangeAt(0), span = document.createElement('span');
  Object.entries(attrs).forEach(([k, v]) => { span.dataset[k] = v; if (k === 'color') span.style.color = v; });
  span.appendChild(range.extractContents()); range.insertNode(span);
  const nr = document.createRange(); nr.selectNodeContents(span); sel.removeAllRanges(); sel.addRange(nr); savedRange = nr.cloneRange();
};
$$('button[data-cmd]', toolbar).forEach((b) => {
  b.addEventListener('mousedown', (e) => e.preventDefault());
  b.addEventListener('click', () => { editor.focus(); restore(); document.execCommand('styleWithCSS', false, true); document.execCommand(b.dataset.cmd, false, null); saveSel(); });
});
colourI.addEventListener('change', () => wrap({ color: colourI.value }));
fontI.addEventListener('change', () => wrap({ font: fontI.value }));
sizeI.addEventListener('change', () => wrap({ size: sizeI.value }));
editor.addEventListener('paste', (e) => { e.preventDefault(); const text = e.clipboardData.getData('text/plain'); document.execCommand('insertText', false, text); });

fileI.addEventListener('change', () => { const all = [...chosen, ...fileI.files]; chosen = all.slice(0, MAX_FILES); fileI.value = ''; note.textContent = all.length > MAX_FILES ? `Only ${MAX_FILES} files fit on one note.` : ''; paintPreviews(); });
previews.addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (!b) return; chosen.splice(+b.dataset.rm, 1); fileI.value = ''; paintPreviews(); });
form.addEventListener('submit', async (e) => {
  e.preventDefault(); if (busy) return;
  const name = nameI.value.trim() || 'Anonymous';
  const rich = readRich(editor);
  const text = plainOf(rich);
  if (!text && !chosen.length) { note.textContent = 'Write something or add a file first.'; editor.focus(); return; }
  if (text.length > MAX_TEXT) { note.textContent = `Messages are limited to ${MAX_TEXT} characters.`; return; }
  if (chosen.some((f) => f.size > MAX_FILE)) { note.textContent = 'Each file must be 10 MB or smaller.'; return; }
  busy = true; sendB.disabled = true; note.textContent = 'Pinning it up…';
  try {
    const media = await Promise.all(chosen.map(async (f) => ({ name: f.name, type: f.type, data: await b64(f) })));
    const r = await apiFetch('/messages', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, text, rich: text ? rich : null, media }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || 'The note did not stick. Try again.');
    form.reset(); editor.innerHTML = ''; ['color', 'font', 'size'].forEach((k) => delete editor.dataset[k]); editor.style.color = ''; savedRange = null; chosen = []; paintPreviews();
    try { localStorage.setItem('puplandMsgName', name); } catch (e) {}
    window.pupSound?.('win', 'R');
    if (boardUnlocked) { note.textContent = 'Pinned! It is up on the wall.'; await load(); $('#board').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
    else note.textContent = 'Pinned! Enter the wall password to see it.';
  } catch (err) { note.textContent = err.message || 'Could not pin it up.'; window.pupSound?.('fail'); }
  finally { busy = false; sendB.disabled = false; }
});
refreshB.addEventListener('click', checkWall);

if (!nameI.value) { try { nameI.value = localStorage.getItem('puplandMsgName') || ''; } catch (e) {} }
checkWall();
})();
