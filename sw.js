// One-time migration worker: retire the legacy offline shell before the React app takes over.
self.addEventListener("install",event=>{event.waitUntil(self.skipWaiting());});
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith("daigaku-shell-")).map(key=>caches.delete(key)));
  await self.registration.unregister();
  const clients=await self.clients.matchAll({type:"window",includeUncontrolled:true});
  for(const client of clients){if("navigate" in client)await client.navigate(client.url);}
 })());
});
