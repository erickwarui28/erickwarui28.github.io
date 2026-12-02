const CACHE = "op-todo-shell-2026-12-02T16:33:33.349Z";
const FILES = ["index.html","icon-192.png","icon-512.png","assets/InterVariable-DiVDrmQJ.woff2","assets/OFL-Cftuve_q.txt","assets/index-DagxyZf0.css","assets/App-CGsNtihO.css","assets/index-lm9XYn0g.js","assets/EmailAction-D_8PgJsD.js","assets/App-CuMS0QN2.js","assets/VpsAuthGate-BNboJp7x.js","assets/client-C3VyT97x.js","assets/sentry-8SPzrUqD.js","assets/browser-DUAZaM0B.js","assets/index-DemyF1LZ.js","assets/AdminPanel-BgqDxQIG.js","assets/BackendSettings-D74aYYFW.js","assets/CompletePanel-CqJ35kg8.js","assets/NotesPanel-pJLMIA4k.js","assets/NotesWorkspace-DnaU1mbo.js","assets/SortableNoteItem-B05oFWWm.js","assets/DoneWorkspace-JnOeGWvp.js","assets/ReactivateRecurringDialog-y3B0hkC7.js","assets/DeleteAccount-bnaiVBtd.js","assets/ProjectsPanel-B9Dy4PYf.js","assets/SummariesPanel-B0w4XwPk.js","assets/BetterInsightsPanel-_cXP0l70.js","assets/SummaryFilterBar-BuNMYweN.js","assets/WorkspaceTools-4BVylsKR.js","assets/FilesPage-D62Oz-J1.js","assets/web-gGYfVXQp.js","assets/web-CsGtZk92.js","assets/index-Bwpj8NGX.js","assets/index-rGu9Xk-_.js","assets/web-hRTIaI7K.js","assets/web-vRwxxNTo.js","assets/web-CaYM63pA.js"];
const ROOT = new URL('./', self.location.href);
const SHELL = new URL('index.html', ROOT).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new URL(file, ROOT).href))));
  // Wait for existing tabs to close; never force-reload an editor or pending outbox.
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('op-todo-shell-') && key !== CACHE).map(key => caches.delete(key)))));
});
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== ROOT.origin || !url.pathname.startsWith(ROOT.pathname)) return;
  // Never cache API responses, runtime configuration, version checks, credentials or account links.
  if (request.headers.has('authorization')) return;
  if (request.mode === 'navigate') {
    if (![ROOT.pathname, new URL('index.html', ROOT).pathname].includes(url.pathname)) return;
    event.respondWith(fetch(request).catch(async () => (await caches.open(CACHE)).match(SHELL).then(response => response ?? Response.error())));
    return;
  }
  if (url.search) return;
  if (!FILES.some(file => new URL(file, ROOT).href === url.href)) return;
  event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request)) ?? fetch(request)));
});
