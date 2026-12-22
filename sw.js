/* Cache the application only. Student records stay in the browser's private storage. */
const PREFIX = 'fte-pwa:' + self.registration.scope + ':';
const CACHE = PREFIX + 'v8';
const ROOT = new URL('./', self.registration.scope);
const FILES = [
 './index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png',
 './icons/apple-touch-icon.png','./vendor/xlsx.full.min.js','./vendor/pdf.min.js',
 './vendor/pdf.worker.min.js','./vendor/jspdf.umd.min.js','./vendor/jspdf.plugin.autotable.min.js'
].map(path=>new URL(path,ROOT).href);
const SHELL=FILES[0];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;
 // Offline navigation uses the precached shell. Nothing user-specific is cached.
 if(request.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL(SHELL).pathname)){
   event.respondWith(caches.open(CACHE).then(async cache=>{
     // Use one version of the shell and vendor assets together until the SW updates.
     return (await cache.match(SHELL))||fetch(request);
   }));return;
 }
 if(FILES.includes(url.href)){
   event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(url.href))||fetch(request)));
 }
});
