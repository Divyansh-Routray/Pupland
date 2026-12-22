// Pupland message wall server.
// Serves the static fair and a tiny JSON API for messages + media.
// Messages live in MongoDB when MONGODB_URI is set; without it they stay in memory for a demo.
'use strict';
const http = require('node:http');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const crypto = require('node:crypto');
const { MongoClient, ObjectId, Binary } = require('mongodb');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI || '';
const MONGODB_DB = process.env.MONGODB_DB || ''; // optional override; otherwise the URI's database is used
const WALL_PASSWORD = process.env.WALL_PASSWORD || ''; // optional: one password for the whole wall
const MAX_BODY = 40 * 1024 * 1024;
const MAX_FILE = 10 * 1024 * 1024;
const MAX_FILES = 6;
const MAX_TOTAL_MEDIA = 24 * 1024 * 1024;
const MAX_NAME = 40;
const MAX_TEXT = 2000;
const MAX_PASSWORD = 128;
const MAX_BLOCKS = 40;
const MAX_RUNS = 300;
const ALIGNS = new Set(['left', 'center', 'right']);
const FONT_KEYS = new Set(['fair', 'chat', 'pixel']);
const SIZE_KEYS = new Set(['sm', 'md', 'lg', 'xl']);
const HEX = /^#[0-9a-f]{6}$/i;
const ALLOWED_TYPES = new Set([
  'image/gif', 'image/png', 'image/jpeg', 'image/webp', 'image/avif',
  'video/webm', 'video/mp4',
]);

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webm': 'video/webm', '.mp4': 'video/mp4',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf',
};

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const bad = (message) => new HttpError(400, message);

const clean = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').trim().slice(0, max);
const json = (res, status, value) => {
  const body = JSON.stringify(value);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body), 'Cache-Control': 'no-store' });
  res.end(body);
};
const fail = (res, status, message) => json(res, status, { error: message });

// ── the two stores: MongoDB, or a memory stand-in for local demos ──
function memoryStore() {
  const messages = new Map();
  const media = new Map();
  return {
    kind: 'memory',
    async list() { return [...messages.values()].sort((a, b) => b.createdAt - a.createdAt); },
    async get(id) { return messages.get(String(id)) || null; },
    async create(message, files) {
      const id = crypto.randomBytes(12).toString('hex');
      const doc = { ...message, _id: id, createdAt: new Date(), media: [] };
      files.forEach((f) => {
        const mid = crypto.randomBytes(12).toString('hex');
        media.set(mid, { ...f, messageId: id });
        doc.media.push({ id: mid, name: f.name, type: f.type, size: f.size });
      });
      messages.set(id, doc);
      return doc;
    },
    async media(id) { return media.get(String(id)) || null; },
    async close() {},
  };
}

async function mongoStore(uri) {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
  await client.connect();
  const db = MONGODB_DB ? client.db(MONGODB_DB) : client.db();
  const messages = db.collection('messages');
  const media = db.collection('media');
  await messages.createIndex({ createdAt: -1 });
  await media.createIndex({ messageId: 1 });
  return {
    kind: 'mongodb',
    dbName: db.databaseName,
    async list() { return messages.find({}).sort({ createdAt: -1 }).limit(300).toArray(); },
    async get(id) { return ObjectId.isValid(id) ? messages.findOne({ _id: new ObjectId(id) }) : null; },
    async create(message, files) {
      const doc = { ...message, createdAt: new Date(), media: [] };
      const r = await messages.insertOne(doc);
      doc._id = r.insertedId;
      if (files.length) {
        const docs = files.map((f) => ({ messageId: r.insertedId, name: f.name, type: f.type, size: f.size, data: new Binary(f.data) }));
        const ins = await media.insertMany(docs);
        doc.media = Object.values(ins.insertedIds).map((mid, i) => ({ id: String(mid), name: files[i].name, type: files[i].type, size: files[i].size }));
        await messages.updateOne({ _id: r.insertedId }, { $set: { media: doc.media } });
      }
      return doc;
    },
    async media(id) {
      if (!ObjectId.isValid(id)) return null;
      const doc = await media.findOne({ _id: new ObjectId(id) });
      if (!doc) return null;
      const data = Buffer.isBuffer(doc.data) ? doc.data : Buffer.from(doc.data.buffer ?? doc.data.value(true));
      return { ...doc, data };
    },
    async close() { await client.close(); },
  };
}

// ── the wall password: one unlock for the whole wall, for this visit ──
const wallTokens = new Map();
const WALL_TTL = 12 * 60 * 60 * 1000;
function newWallToken() {
  const token = crypto.randomBytes(18).toString('hex');
  wallTokens.set(token, Date.now() + WALL_TTL);
  return token;
}
function wallTokenOk(token) {
  if (!WALL_PASSWORD) return true;
  const exp = token && wallTokens.get(token);
  if (!exp) return false;
  if (exp < Date.now()) { wallTokens.delete(token); return false; }
  return true;
}
function sameSecret(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}
const tokenOf = (req, url) => String(req.headers['x-wall-token'] || url.searchParams.get('token') || '');

function card(message, token = '') {
  const media = (message.media || []).map((f) => ({
    id: String(f.id), name: f.name, type: f.type, size: f.size,
    url: `/api/media/${f.id}${WALL_PASSWORD && token ? `?token=${encodeURIComponent(token)}` : ''}`,
  }));
  return {
    id: String(message._id),
    name: message.name,
    createdAt: (message.createdAt instanceof Date ? message.createdAt : new Date(message.createdAt)).toISOString(),
    hasMedia: media.length > 0,
    text: message.text,
    rich: message.rich || null,
    media,
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new HttpError(413, 'That message is too big.')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

async function readJson(req) {
  const raw = (await readBody(req)).toString('utf8');
  if (!raw) return {};
  try { return JSON.parse(raw); } catch (e) { throw bad('That request was not valid JSON.'); }
}

// ── rich text is stored as a small structured document, never raw HTML ──
function sanitizeRich(input) {
  if (!input || typeof input !== 'object' || !Array.isArray(input.blocks)) return null;
  if (input.blocks.length > MAX_BLOCKS) throw bad('That message has too many lines.');
  let runs = 0, chars = 0;
  const blocks = [];
  input.blocks.forEach((b) => {
    if (!b || !Array.isArray(b.runs)) return;
    const out = [];
    b.runs.forEach((r) => {
      if (!r || typeof r.text !== 'string') return;
      const text = r.text.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/\u00a0/g, ' ');
      if (!text) return;
      runs++; chars += text.length;
      if (runs > MAX_RUNS) throw bad('That message has too many formatting pieces.');
      if (chars > MAX_TEXT) throw bad(`Messages are limited to ${MAX_TEXT} characters.`);
      out.push({
        text,
        bold: !!r.bold,
        italic: !!r.italic,
        underline: !!r.underline,
        color: HEX.test(String(r.color || '')) ? String(r.color).toLowerCase() : null,
        font: FONT_KEYS.has(r.font) ? r.font : null,
        size: SIZE_KEYS.has(r.size) ? r.size : null,
      });
    });
    if (out.length) blocks.push({ align: ALIGNS.has(b.align) ? b.align : 'left', runs: out });
  });
  return blocks.length ? { blocks } : null;
}
const richText = (rich) => rich.blocks.map((b) => b.runs.map((r) => r.text).join('')).join('\n');

function decodeMedia(list) {
  if (list == null) return [];
  if (!Array.isArray(list)) throw bad('Media must be a list.');
  if (list.length > MAX_FILES) throw bad(`At most ${MAX_FILES} files per message.`);
  let total = 0;
  return list.map((f) => {
    const type = String(f?.type || '');
    if (!ALLOWED_TYPES.has(type)) throw bad('Only gif, png, jpg, webp, avif, webm and mp4 files can be pinned up.');
    const data = Buffer.from(String(f?.data || ''), 'base64');
    if (!data.length) throw bad('One of the files is empty.');
    if (data.length > MAX_FILE) throw bad('Each file must be 10 MB or smaller.');
    total += data.length;
    if (total > MAX_TOTAL_MEDIA) throw bad('The files together must be 24 MB or smaller.');
    return { name: clean(f?.name, 120) || 'file', type, size: data.length, data };
  });
}

async function mediaResponse(req, res, store, id, url) {
  if (!wallTokenOk(tokenOf(req, url))) return fail(res, 403, 'Unlock the wall first.');
  const file = await store.media(id);
  if (!file) return fail(res, 404, 'That file is gone.');
  const message = await store.get(file.messageId);
  if (!message) return fail(res, 404, 'That file is gone.');
  const size = file.data.length;
  const range = req.headers.range;
  const headers = {
    'Content-Type': file.type,
    'Content-Disposition': `inline; filename="${encodeURIComponent(file.name)}"`,
    'Cache-Control': 'private, max-age=300',
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
  };
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (m) {
      const start = m[1] ? Math.min(+m[1], size - 1) : 0;
      const end = m[2] ? Math.min(+m[2], size - 1) : size - 1;
      if (start <= end) {
        res.writeHead(206, { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': end - start + 1 });
        res.end(file.data.subarray(start, end + 1));
        return;
      }
    }
  }
  res.writeHead(200, { ...headers, 'Content-Length': size });
  res.end(file.data);
}

async function api(req, res, url, store) {
  const token = tokenOf(req, url);
  if (url.pathname === '/api/health') { json(res, 200, { ok: true, store: store.kind }); return true; }
  if (url.pathname === '/api/wall' && req.method === 'GET') {
    json(res, 200, { locked: !!WALL_PASSWORD, unlocked: !WALL_PASSWORD || wallTokenOk(token) });
    return true;
  }
  if (url.pathname === '/api/wall/unlock' && req.method === 'POST') {
    const body = await readJson(req);
    if (!WALL_PASSWORD) { json(res, 200, { token: '', locked: false }); return true; }
    const password = String(body.password ?? '');
    if (password.length > MAX_PASSWORD) throw bad('That password is too long.');
    if (!sameSecret(password, WALL_PASSWORD)) { fail(res, 403, 'That password does not open the wall.'); return true; }
    json(res, 200, { token: newWallToken(), locked: true });
    return true;
  }
  const boardRead = (url.pathname === '/api/messages' && req.method === 'GET') || url.pathname.startsWith('/api/media/');
  if (boardRead && !wallTokenOk(token)) {
    fail(res, 401, 'The wall is locked.');
    return true;
  }
  if (url.pathname === '/api/messages' && req.method === 'GET') {
    const all = await store.list();
    json(res, 200, { messages: all.map((m) => card(m, token)) });
    return true;
  }
  if (url.pathname === '/api/messages' && req.method === 'POST') {
    const body = await readJson(req);
    const name = clean(body.name, MAX_NAME);
    const rich = sanitizeRich(body.rich);
    const text = rich ? richText(rich) : clean(body.text, MAX_TEXT);
    if (!name) throw bad('Add your name first.');
    if (text.length > MAX_TEXT) throw bad(`Messages are limited to ${MAX_TEXT} characters.`);
    const files = decodeMedia(body.media);
    if (!text && !files.length) throw bad('Write something or add a file first.');
    const message = { name, text, rich, media: [] };
    const doc = await store.create(message, files);
    json(res, 201, { message: card(doc, token) });
    return true;
  }
  const media = /^\/api\/media\/([^/]+)$/.exec(url.pathname);
  if (media && req.method === 'GET') { await mediaResponse(req, res, store, media[1], url); return true; }
  return false;
}

async function serveStatic(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return false;
  let p;
  try { p = decodeURIComponent(url.pathname); } catch (e) { return false; }
  if (p === '/' || p === '') p = '/index.html';
  if (/(^|\/)\.[^/]/.test(p)) return false; // no dotfiles
  const file = path.resolve(ROOT, '.' + p);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return false;
  let stat;
  try { stat = await fsp.stat(file); } catch (e) { return false; }
  if (!stat.isFile()) return false;
  const type = MIME[path.extname(file).toLowerCase()] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': stat.size, 'Cache-Control': 'no-cache' });
  if (req.method === 'HEAD') { res.end(); return true; }
  fs.createReadStream(file).pipe(res);
  return true;
}

async function handle(req, res, store) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  try {
    if (url.pathname.startsWith('/api/')) {
      if (!(await api(req, res, url, store)) && !res.headersSent) fail(res, 404, 'Not found');
      return;
    }
    if (!(await serveStatic(req, res, url)) && !res.headersSent) fail(res, 404, 'Not found');
  } catch (err) {
    console.error(err);
    if (!res.headersSent) fail(res, err.status || 500, err.status ? err.message : 'Something went wrong on the wall.');
    else res.end();
  }
}

(async () => {
  let store;
  if (MONGODB_URI) {
    try {
      store = await mongoStore(MONGODB_URI);
      console.log(`Message wall: MongoDB (${store.dbName})`);
    } catch (err) {
      console.error(`Could not reach MongoDB: ${err.message}`);
      process.exit(1);
    }
  } else {
    store = memoryStore();
    console.warn('MONGODB_URI is not set: messages will be kept in memory only for this demo.');
  }
  const server = http.createServer((req, res) => handle(req, res, store));
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. If that is MongoDB's port, PORT is set to the wrong value: run with PORT=3000 npm start (or unset PORT).`);
      process.exit(1);
    }
    throw err;
  });
  server.listen(PORT, () => console.log(`Pupland is running at http://localhost:${PORT}`));
  const stop = async () => { server.close(); await store.close(); process.exit(0); };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
})();
