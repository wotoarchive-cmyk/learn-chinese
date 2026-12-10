// Offline completo: l'intera build viene salvata all'installazione, comprese le
// sezioni caricate solo all'apertura (Fonetica, Esercizi).
// `vite build` riscrive la riga PRECACHE con tutti i file (vedi build/precache.ts).
const PRECACHE = { version: 'dev', files: ['/', '/manifest.webmanifest', '/icon.svg'] };

const PREFIX = 'hanyu-lab-';
const CACHE = PREFIX + PRECACHE.version;
// I font di Google non fanno parte della build: si conservano man mano che servono.
const FONTS = PREFIX + 'fonts';
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
// `ignoreVary`: con `Vary: Origin` i moduli non combacerebbero con la copia salvata.
const MATCH = { ignoreVary: true };

// Niente `skipWaiting`: la versione nuova subentra quando l'app viene chiusa,
// così una pagina aperta non perde i chunk che deve ancora caricare.
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) =>
      // `reload` salta la cache HTTP: si salvano i file di questa pubblicazione.
      cache.addAll(PRECACHE.files.map((url) => new Request(url, { cache: 'reload' }))),
    ),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(PREFIX) && key !== CACHE && key !== FONTS)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

const fromBuild = (request) => caches.open(CACHE).then((cache) => cache.match(request, MATCH));

/** Risponde dalla copia salvata e intanto la aggiorna per la volta successiva. */
async function font(event) {
  const cache = await caches.open(FONTS);
  const saved = await cache.match(event.request, MATCH);
  const fresh = fetch(event.request).then((response) => {
    // Il foglio di stile arriva "opaco" (richiesta no-cors): va salvato comunque.
    if (response.ok || response.type === 'opaque') cache.put(event.request, response.clone());
    return response;
  });
  if (!saved) return fresh;
  event.waitUntil(fresh.catch(() => {}));
  return saved;
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(font(e));
  } else if (url.origin !== self.location.origin) {
    return;
  } else if (e.request.mode === 'navigate') {
    // Online la pagina fresca; offline il guscio, qualunque sia l'indirizzo.
    e.respondWith(fetch(e.request).catch(() => fromBuild('/')));
  } else {
    // File della build (nomi con hash): prima la copia salvata.
    e.respondWith(
      fromBuild(e.request).then(
        (saved) =>
          saved ||
          fetch(e.request).catch(async (error) => {
            const older = await caches.match(e.request, MATCH);
            if (older) return older;
            throw error;
          }),
      ),
    );
  }
});
