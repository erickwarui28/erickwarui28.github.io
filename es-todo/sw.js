const CACHE = "op-todo-shell-2026-12-08T17:14:36.616Z";
const FILES = ["index.html","icon-192.png","icon-512.png","assets/InterVariable-DiVDrmQJ.woff2","assets/index-Cv-BR5Ku.css","assets/App-C-iYEO0r.css","assets/index-gXxz_lkB.js","assets/EmailAction-C8BptHlx.js","assets/App-D0rrWtBr.js","assets/VpsAuthGate-D-xAeUKT.js","assets/client-DwXfXIcs.js","assets/sentry-ByzFUaef.js","assets/browser-BmZT3-HL.js","assets/index-3xvXeC0H.js","assets/AdminPanel-CDG38065.js","assets/BackendSettings-C7eh3Wj8.js","assets/CompletePanel-B16pPVhf.js","assets/NotesPanel-DlD-s5_W.js","assets/NotesWorkspace-kbKqg2rM.js","assets/useNoteAutosave-R-TBlQSg.js","assets/DoneWorkspace-jqgPMBOV.js","assets/ReactivateRecurringDialog-C2c49AcH.js","assets/DeleteAccount-u_0MihCV.js","assets/ProjectsPanel-biIBCULt.js","assets/SummariesPanel-CvU1qy8q.js","assets/BetterInsightsPanel-BLPBAyeD.js","assets/SummaryFilterBar-DFbTWDZt.js","assets/WorkspaceTools-BM_6mvQf.js","assets/FilesPage-DKVmux_U.js","assets/web-DFGmQKfN.js","assets/web-A_wAoQdA.js","assets/index-onHkZDtZ.js","assets/index-DED64Rlm.js","assets/web-Cj5MjwG1.js","assets/web-CfIBg35A.js","assets/web-eTLif4mq.js"];
const ROOT = new URL('./', self.location.href);
const SHELL = new URL('index.html', ROOT).href;
function pushSetting(key, value) {
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('op-todo-push',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('settings');
    request.onerror=()=>reject(Error('Push settings unavailable'));
    request.onsuccess=()=>{
      const db=request.result,tx=db.transaction('settings',value===undefined?'readonly':'readwrite'),store=tx.objectStore('settings');
      const result=value===undefined?store.get(key):value===null?store.delete(key):store.put(value,key);
      tx.oncomplete=()=>{db.close();resolve(result.result??null);};tx.onerror=()=>{db.close();reject(Error('Push settings unavailable'));};
    };
  });
}
async function pushBinding(value) {
  if(value !== undefined && value !== await pushSetting('subscription')) await pushSetting('lastDisplayed', null);
  return pushSetting('subscription', value);
}
self.addEventListener('message',event=>{
  if(event.data?.kind!=='op-todo:push-binding')return;
  const id=event.data.id;
  if(id!==null&&!/^[a-f0-9]{64}$/.test(id??''))return;
  event.waitUntil((async()=>{await pushBinding(id);const receipt=await pushSetting('lastDisplayed');event.ports[0]?.postMessage({ok:true,lastReceivedAt:receipt?.id===id?receipt.at:null});})().catch(()=>event.ports[0]?.postMessage({ok:false})));
});
self.addEventListener('push',event=>{
  event.waitUntil((async()=>{
    let data;try{data=event.data?.json();}catch{return;}
    if(data?.kind!=='task'||!/^[-\w]{1,128}$/.test(data.taskId??'')||!Number.isFinite(data.expiresAt)||data.expiresAt<=Date.now()
      ||data.subscriptionId!==await pushBinding())return;
    await self.registration.showNotification('Task reminder',{body:'A task reminder is due. Open OP To-Do to review it.',tag:`task-reminder-${data.taskId}`,icon:new URL('icon-192.png',ROOT).href,data:{taskId:data.taskId,subscriptionId:data.subscriptionId}});
    if(data.subscriptionId===await pushBinding())await pushSetting('lastDisplayed',{id:data.subscriptionId,at:Date.now()});
  })());
});
self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const data=event.notification.data;
    if(!data||data.subscriptionId!==await pushBinding()||!/^[-\w]{1,128}$/.test(data.taskId??''))return;
    const tabs=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const tab=tabs.find(tab=>{const url=new URL(tab.url);return url.origin===ROOT.origin&&url.pathname.startsWith(ROOT.pathname);});
    if(tab){await tab.focus();tab.postMessage({kind:'op-todo:push-task',taskId:data.taskId});}
    else {const url=new URL(ROOT);url.searchParams.set('pushTask',data.taskId);url.hash='tasks';await self.clients.openWindow(url.href);}
  })());
});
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
