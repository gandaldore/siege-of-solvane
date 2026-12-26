// The service worker of arena/history/. It makes old versions of the game playable without a copy of them on the site.
//   arena/history/v/<commit>/<file>   comes from the history of the public repository, at that commit
//   arena/history/v/now/<file>        comes from the site itself: the version of today
// It answers only below v/, and its scope is arena/history/, so the game and the test page never see it.
// Each page gets shelf.js at its head, so that all it keeps in the browser lies on a shelf of its own.
const FILES = 'https://raw.githubusercontent.com/gandaldore/siege-of-solvane/';
const KEPT = 'solvane-history-1';
const ROOM = 1500; // files that stay in the browser. The oldest go first
const TRIES = 4;
const WAIT = 700; // ms before the second try, then two times as long, and so on
const { pathname: SCOPE } = new URL(self.registration.scope);
const OLD = `${SCOPE}v/`;
const TODAY = 'now';

// The repository gives every file as plain text, and a browser runs no script and no page of that type.
const TYPES = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  json: 'application/json',
  webmanifest: 'application/manifest+json',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  woff2: 'font/woff2',
  wasm: 'application/wasm',
  mp3: 'audio/mpeg',
  m4a: 'audio/mp4',
  ogg: 'audio/ogg',
  opus: 'audio/ogg',
  wav: 'audio/wav',
  mp4: 'video/mp4',
  webm: 'video/webm',
  glb: 'model/gltf-binary',
};
const typeOf = (file) => TYPES[file.split('.').pop().toLowerCase()] || 'application/octet-stream';
const pause = (ms) => new Promise((done) => setTimeout(done, ms));

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(OLD) || e.request.method !== 'GET') return;
  const [version, ...rest] = url.pathname.slice(OLD.length).split('/');
  if (!/^([0-9a-f]{40}|now)$/.test(version)) return;
  const path = rest.join('/');
  const file = !path || path.endsWith('/') ? `${path}index.html` : path;
  e.respondWith(answer(e, version, file, url.search));
});

async function answer(e, version, file, query) {
  const found = version === TODAY ? await today(file, query) : await old(e, version, file);
  if (!found.ok) return e.request.mode === 'navigate' ? sorry(found.status) : found;
  if (file.endsWith('.html')) return page(await found.text(), version);
  if (version === TODAY) return found;
  return part(e.request.headers.get('range'), await found.blob(), typeOf(file));
}

const today = (file, query) => fetch(new URL(`../../${file}${query}`, self.registration.scope));

// A file of a commit never changes, so one that came once needs no second look.
async function old(e, version, file) {
  const address = `${FILES}${version}/${file}`;
  const store = await caches.open(KEPT).catch(() => null); // a private window can have none
  const kept = await store?.match(address);
  if (kept) return kept;
  const came = await bring(address);
  if (came.ok && store) e.waitUntil(store.put(address, came.clone()).then(() => tidy(store)).catch(() => {})); // no room: it comes from the net the next time
  return came;
}

async function bring(address) {
  for (let i = 1; ; i++) {
    const came = await fetch(address, { mode: 'cors', credentials: 'omit' }).catch(() => null);
    const again = !came || came.status === 429 || came.status >= 500;
    if (!again) return came;
    if (i === TRIES) return new Response('', { status: came?.status || 503 });
    await pause(WAIT * 2 ** (i - 1));
  }
}

let puts = 0;
async function tidy(store) {
  puts++;
  if (puts % 100) return;
  const all = await store.keys();
  await Promise.all(all.slice(0, Math.max(0, all.length - ROOM)).map((one) => store.delete(one)));
}

// Songs and films ask for a part of a file.
function part(range, blob, type) {
  const [, from, to] = /^bytes=(\d+)-(\d*)$/.exec(range || '') || [];
  if (from === undefined || +from >= blob.size) return new Response(blob, { headers: { 'Content-Type': type, 'Content-Length': blob.size, 'Accept-Ranges': 'bytes' } });
  const last = Math.min(to ? +to : Infinity, blob.size - 1);
  return new Response(blob.slice(+from, last + 1), { status: 206, headers: { 'Content-Type': type, 'Content-Length': last + 1 - from, 'Content-Range': `bytes ${from}-${last}/${blob.size}`, 'Accept-Ranges': 'bytes' } });
}

function page(text, version) {
  const shelf = `<script src="${SCOPE}shelf.js" data-version="${version.slice(0, 8)}"></script>`;
  const whole = /<head[^>]*>/i.test(text) ? text.replace(/<head[^>]*>/i, (head) => head + shelf) : text.replace(/<!doctype[^>]*>/i, (type) => type + shelf);
  if (!whole.includes(shelf)) return sorry(500); // without its shelf the page would write into the real save
  return new Response(whole, { headers: { 'Content-Type': TYPES.html, 'Cache-Control': 'no-store' } });
}

const WORDS = {
  404: 'This version does not have this page.',
  429: 'GitHub holds back this browser for a short time, because it asked for many files. Wait some minutes, and open the version again.',
  500: 'This page cannot open here.',
};
function sorry(status) {
  const words = WORDS[status] || 'The files did not come. Look at the internet connection, and open the version again.';
  return new Response(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Solvane</title><body style="margin:0;height:100vh;display:grid;place-items:center;background:#0b0c11;color:#f2ebdc;font:20px/1.5 system-ui"><p id="sorry" style="max-width:28em;padding:24px">${words}</p>`, { status, headers: { 'Content-Type': TYPES.html } });
}
