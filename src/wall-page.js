// Pupland message wall page: the shared board is password-locked, posting stays open.
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const API = '/api';
const TOKEN_KEY = 'puplandWallToken';
const MAX_FILE = 10 * 1024 * 1024, MAX_FILES = 6, MAX_TEXT = 2000;
const FONT_CSS = { fair: 'Fredoka, Nunito, sans-serif', chat: 'Nunito, sans-serif', pixel: "'Press Start 2P', monospace" };
const SIZE_CSS = { sm: '12px', md: '14px', lg: '18px', xl: '24px' };
const BLOCK_TAGS = new Set(['DIV', 'P', 'LI', 'UL', 'OL', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'PRE', 'SECTION', 'ARTICLE']);

const form = $('#msg-form'), nameI = $('#msg-name'), fileI = $('#msg-files');
const note = $('#msg-note'), sendB = $('#msg-send'), previews = $('#msg-previews'), list = $('#wall-list'), refreshB = $('#wall-refresh');
const wall = $('.wall'), head = $('.wall-head'), gate = $('#wall-gate'), wallForm = $('#wall-unlock'), wallPass = $('#wall-pass'), wallNote = $('#wall-note');
const editor = $('#msg-editor'), toolbar = $('.msg-toolbar'), colourI = $('#msg-colour'), fontI = $('#msg-font'), sizeI = $('#msg-size');

let chosen = [], urls = [], busy = false, savedRange = null, boardUnlocked = false;
let wallToken = '';
try { wallToken = sessionStorage.getItem(TOKEN_KEY) || ''; } catch (e) {}

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dateOf = (d) => { const t = new Date(d); return isNaN(t) ? '' : t.toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' }); };
const b64 = (f) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(f); });
const setToken = (t) => { wallToken = t || ''; try { wallToken ? sessionStorage.setItem(TOKEN_KEY, wallToken) : sessionStorage.removeItem(TOKEN_KEY); } catch (e) {} };
const apiFetch = (path, opts = {}) => fetch(API + path, { ...opts, headers: { ...(opts.headers || {}), ...(wallToken ? { 'X-Wall-Token': wallToken } : {}) } });

function paintPreviews() {
  urls.forEach((u) => URL.revokeObjectURL(u)); urls = chosen.map((f) => URL.createObjectURL(f));
  previews.innerHTML = chosen.map((f, i) => `<div class="msg-prev">${f.type.startsWith('video/') ? `<video src="${urls[i]}" muted playsinline></video>` : `<img src="${urls[i]}" alt="">`}<span>${esc(f.name)}</span><button type="button" data-rm="${i}" aria-label="Remove ${esc(f.name)}"><svg><use href="#i-close"/></svg></button></div>`).join('');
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

function richHtml(m) {
  if (!m.rich || !Array.isArray(m.rich.blocks) || !m.rich.blocks.length) return m.text ? `<p class="msg-text">${esc(m.text)}</p>` : '';
  return `<div class="msg-rich">${m.rich.blocks.map((b) => {
    const align = ['left', 'center', 'right'].includes(b.align) ? b.align : 'left';
    return `<p style="text-align:${align}">${(b.runs || []).map((r) => {
      const st = [];
      if (/^#[0-9a-f]{6}$/i.test(r.color || '')) st.push(`color:${r.color}`);
      if (FONT_CSS[r.font]) st.push(`font-family:${FONT_CSS[r.font]}`);
      if (SIZE_CSS[r.size]) st.push(`font-size:${SIZE_CSS[r.size]}`);
      if (r.bold) st.push('font-weight:800');
      if (r.italic) st.push('font-style:italic');
      if (r.underline) st.push('text-decoration:underline');
      return `<span${st.length ? ` style="${st.join(';')}"` : ''}>${esc(r.text)}</span>`;
    }).join('')}</p>`;
  }).join('')}</div>`;
}
function cardHtml(m) {
  const media = (m.media || []).map((f) => f.type.startsWith('video/')
    ? `<video class="msg-media" src="${esc(f.url)}" controls playsinline preload="metadata" aria-label="${esc(f.name)}"></video>`
    : `<img class="msg-media" src="${esc(f.url)}" alt="${esc(f.name)}" loading="lazy">`).join('');
  return `<article class="msg-card" data-id="${esc(m.id)}"><div class="msg-top"><span class="msg-from">${esc(m.name)}</span><time datetime="${esc(m.createdAt)}">${esc(dateOf(m.createdAt))}</time></div>${richHtml(m)}${media ? `<div class="msg-media-grid">${media}</div>` : ''}</article>`;
}
function render(messages) {
  list.innerHTML = messages.length ? messages.map(cardHtml).join('') : '<p class="wall-empty">No messages yet. Be the first to pin one up.</p>';
}
function showGate() {
  boardUnlocked = false;
  wall.classList.add('locked'); gate.hidden = false; list.hidden = true; head.hidden = true;
  setTimeout(() => wallPass.focus(), 60);
}
function showWall() {
  boardUnlocked = true;
  wall.classList.remove('locked'); gate.hidden = true; list.hidden = false; head.hidden = false;
}
async function load() {
  list.innerHTML = '<p class="wall-empty">Loading the board…</p>';
  try {
    const r = await apiFetch('/messages', { headers: { Accept: 'application/json' } });
    const data = await r.json().catch(() => ({}));
    if (r.status === 401) { setToken(''); showGate(); return; }
    if (!r.ok) throw new Error(data.error || `The board answered ${r.status}.`);
    render(data.messages || []);
  } catch (e) {
    list.innerHTML = '<p class="wall-empty">The board is not reachable. Start the Pupland server with <code>npm start</code>.</p>';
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
    list.innerHTML = '<p class="wall-empty">The board is not reachable. Start the Pupland server with <code>npm start</code>.</p>';
  }
}

wallForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  wallNote.textContent = 'Checking…';
  try {
    const r = await fetch(`${API}/wall/unlock`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: wallPass.value }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || 'That password does not open the board.');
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
  const sel = getSelection(); if (!sel.rangeCount || sel.isCollapsed) return;
  const range = sel.getRangeAt(0), span = document.createElement('span');
  Object.entries(attrs).forEach(([k, v]) => { span.dataset[k] = v; });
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

fileI.addEventListener('change', () => { chosen = [...fileI.files].slice(0, MAX_FILES); paintPreviews(); });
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
    if (!r.ok) throw new Error(data.error || 'The board did not take it.');
    form.reset(); editor.innerHTML = ''; chosen = []; paintPreviews();
    try { localStorage.setItem('puplandMsgName', name); } catch (e) {}
    window.pupSound?.('win', 'R');
    if (boardUnlocked) { note.textContent = 'Pinned! It is on the board.'; await load(); }
    else note.textContent = 'Pinned! Enter the board password to see it.';
  } catch (err) { note.textContent = err.message || 'Could not pin it up.'; window.pupSound?.('fail'); }
  finally { busy = false; sendB.disabled = false; }
});
refreshB.addEventListener('click', load);

if (!nameI.value) { try { nameI.value = localStorage.getItem('puplandMsgName') || ''; } catch (e) {} }
checkWall();
})();
