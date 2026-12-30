const VERSION='1.9.10', PREFIX='pzems-', CACHE=PREFIX+VERSION;
const root=new URL(self.registration.scope);
const url=p=>new URL(p,root).href;
const files=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','CHANGELOG.md','MANIFEST.md','MANIFEST-behavior.md','viewer.js?v=1.9.5','patients.js?v=1.9.7',
 ...['style.css','core.js','data.js','gen.js','highlights.js','ui.js','main.js'].map(p=>p+'?v='+VERSION)];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(files.map(p=>new Request(url(p),{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(k==='pzems-v1'||/^pzems-\d+\.\d+\.\d+$/.test(k))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE).catch(()=>null);
  const match=async key=>cache?cache.match(key).catch(()=>undefined):undefined;
  if(u.searchParams.has('v')){const hit=await match(req);if(hit)return hit}
  try{
   const response=await fetch(req);
   if(cache&&response.ok&&!response.redirected)await cache.put(req,response.clone()).catch(()=>{});
   return response;
  }catch(err){
   const hit=await match(req);if(hit)return hit;
   if(req.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===new URL('index.html',root).pathname)){
    const shell=await match(url('index.html'));if(shell)return shell;
   }
   return Response.error();
  }
 })());
});
