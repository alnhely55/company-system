const V="cs-v10b";
const SHELL=["./","./index.html","./manifest.webmanifest","./icon.svg"];
const CDN=["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2","https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(V);await Promise.all(SHELL.concat(CDN).map(u=>c.add(u).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!=V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!="GET")return;const u=new URL(r.url);
 if(u.origin==location.origin){e.respondWith((async()=>{try{const n=await fetch(r,{cache:"no-cache"});if(n.ok){const c=await caches.open(V);c.put(r,n.clone())}return n}catch(x){return (await caches.match(r,{ignoreSearch:true}))||(await caches.match("./index.html"))||Response.error()}})())}
 else if(u.hostname=="cdn.jsdelivr.net"){e.respondWith((async()=>{const m=await caches.match(r);if(m)return m;const n=await fetch(r);const c=await caches.open(V);c.put(r,n.clone());return n})())}});
