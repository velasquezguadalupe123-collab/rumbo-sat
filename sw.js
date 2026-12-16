const cacheName='rumbo-ve-1',home=new URL('./',self.registration.scope).href
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(c=>c.add(home)).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||!event.request.url.startsWith(home))return
 event.respondWith((async()=>{
  const c=await caches.open(cacheName)
  try{
   const response=await fetch(event.request)
   if(response.ok){await c.put(home,response.clone());return response}
   return await c.match(home)||response
  }catch{return await c.match(home)||Response.error()}
 })())
})
