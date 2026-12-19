const CACHE_NAME="daigaku-shell-v2";
const APP_SHELL=["/","/index.html","/manifest.webmanifest","/assets/favicon.svg","/assets/icon-192.svg","/assets/icon-512.svg"];
self.addEventListener("install",event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await Promise.all(APP_SHELL.map(async path=>{try{const response=await fetch(path,{cache:"reload"});if(response.ok)await cache.put(path,response);}catch{}}));await self.skipWaiting();})());});
self.addEventListener("activate",event=>{event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith("daigaku-shell-")&&key!==CACHE_NAME).map(key=>caches.delete(key)));await self.clients.claim();})());});
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 if(url.pathname.startsWith("/auth/")||url.pathname.startsWith("/rest/")||url.pathname.startsWith("/storage/"))return;
 if(request.mode==="navigate"){
  event.respondWith((async()=>{try{const response=await fetch(request);if(response.ok){const cache=await caches.open(CACHE_NAME);await cache.put("/index.html",response.clone());}return response;}catch{return (await caches.match("/index.html"))||(await caches.match("/"));}})());
  return;
 }
 if(url.pathname.startsWith("/assets/")||url.pathname==="/manifest.webmanifest"){
  event.respondWith((async()=>{const cached=await caches.match(request);if(cached)return cached;try{const response=await fetch(request);if(response.ok){const cache=await caches.open(CACHE_NAME);await cache.put(request,response.clone());}return response;}catch{return new Response("",{status:504,statusText:"Offline asset unavailable"});}})());
 }
});
