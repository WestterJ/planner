/* Planner Escolar Familiar — service worker. Rede primeiro; cache só sem internet.
   Limpa apenas os caches do próprio Planner (prefixo planner-escolar-). */
const C='planner-escolar-v2.3.1';
const F=['./','./index.html','./css/app.css?v=2.2.0','./supabase-config.js','./js/00-config.js','./js/01-base.js','./js/02-planners.js','./js/03-registros.js','./js/04-importar.js','./js/05-usuarios.js','./js/06-auth.js','./js/07-iniciar.js','./js/08-layout.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','../core/css/tokens.css?v=1.3.1','../core/css/components.css?v=1.3.1','../core/js/icons.js?v=1.3.1','../core/js/dialogs.js?v=1.3.1'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-escolar-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):Response.error()))))});
