// Service worker — cache-first offline para o app funcionar sem internet.
const CACHE = 'jpstudy-v60';
// Quadros das histórias: cache próprio, que sobrevive às trocas de versão do app.
const STORY_CACHE = 'jpstories';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './hanzi-writer.min.js',
  './kanji-strokes.js',
  './kanji-list.js',
  './kanji-words.js',
  './kanji-sentences.js',
  './vocab-decks.js',
  './tatoeba-sentences.js',
  './reading-texts.js',
  './tadoku-books.js',
  './stories.js',
  './writing-sentences.js',
  './jp-dict.js',
  './verbs.js',
  './drills-data.js',
  './grammar-notes.js',
  './fonts/pressstart.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      // só apaga caches antigos DESTE app (o jogo em /game/ tem o próprio cache)
      Promise.all(keys.filter((k) => k.startsWith('jpstudy-') && k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// stale-while-revalidate para arquivos do próprio app:
// responde do cache (rápido / offline) e atualiza em segundo plano.
// Pedidos a outros domínios (ex.: CDN de traços) seguem direto pela rede.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.open(url.pathname.includes('/stories/') ? STORY_CACHE : CACHE).then((cache) =>
      cache.match(e.request).then((cached) => {
        const network = fetch(e.request).then((res) => {
          if (res && res.status === 200) cache.put(e.request, res.clone());
          return res;
        }).catch(() => cached);
        return cached || network;
      })
    )
  );
});
