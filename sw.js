// the app: newest from the network, the saved copy when offline. Fonts: saved once.
const APP="fajr-app",FONTS="fajr-fonts";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png"])))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 const font=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||u.hostname==="cdn.jsdelivr.net"&&u.pathname.includes("/fonts");
 if(font){e.respondWith(caches.open(FONTS).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok||res.type==="opaque")c.put(r,res.clone());return res}));return}
 if(u.origin===location.origin){e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const copy=res.clone();caches.open(APP).then(c=>c.put(r,copy))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match("./"))))}});
