const CACHE = "op-todo-shell-2026-12-02T15:45:15.565Z";
const FILES = ["index.html","icon-192.png","icon-512.png","assets/InterVariable-DiVDrmQJ.woff2","assets/OFL-Cftuve_q.txt","assets/index-BwUcDNOy.css","assets/App-CGsNtihO.css","assets/index-BtkbkuzF.js","assets/EmailAction-ClkfLuVv.js","assets/App-WcM2klVb.js","assets/VpsAuthGate-Bv_yLsLH.js","assets/client-CqWGOLWd.js","assets/sentry-CFBO2WvD.js","assets/browser-CpwjAZjh.js","assets/index-BeRtWwk9.js","assets/AdminPanel-B3cBa4NR.js","assets/BackendSettings-iukqipS8.js","assets/CompletePanel-BaUg0N8Z.js","assets/NotesPanel-Cev37Wlo.js","assets/NotesWorkspace-BnyA9afq.js","assets/SortableNoteItem-Cwolxu2z.js","assets/DoneWorkspace-COfXUg7k.js","assets/ReactivateRecurringDialog-fEM1ZvRU.js","assets/DeleteAccount-ClG2jql_.js","assets/ProjectsPanel-DKdyYDXa.js","assets/SummariesPanel-c1KGls_Y.js","assets/BetterInsightsPanel-YVOzIkG2.js","assets/SummaryFilterBar-CnyQAfmC.js","assets/WorkspaceTools-p5z0Z4Nu.js","assets/FilesPage-D2p_DmH1.js","assets/web-DYT4ejQc.js","assets/web-JH0nz5LC.js","assets/index-CvbOuOV0.js","assets/index-DNjK41-_.js","assets/web-yR-pip8X.js","assets/web-z0RnzC7P.js","assets/web-BFCVLeJ0.js"];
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
