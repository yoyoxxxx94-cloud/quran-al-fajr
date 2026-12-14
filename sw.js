// the app opens from the saved copy at once and fetches the newer one for next time. Fonts: saved once.
const APP="fajr-app",FONTS="fajr-fonts";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.addAll(["./","manifest.webmanifest","icon-192.png","marks.json","fonts/tf1.ttf","fonts/tf2.ttf","fonts/tfh.ttf"].map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
 if(u.origin===location.origin&&(u.pathname.endsWith("/version.json")||u.searchParams.has("fresh")))return; // update check: always the network
 const font=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)||u.hostname==="cdn.jsdelivr.net"&&u.pathname.includes("/fonts");
 if(font){e.respondWith(caches.open(FONTS).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok||res.type==="opaque")c.put(r,res.clone());return res}));return}
 if(u.origin===location.origin&&u.pathname.includes("/tafsir/"))return; // the page keeps these itself
 if(u.origin===location.origin&&(u.pathname.endsWith("/marks.json")||u.pathname.includes("/fonts/tf"))){e.respondWith(caches.open(APP).then(async c=>{const hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(res.ok)c.put(r,res.clone());return res}));return}
 if(u.origin===location.origin){e.respondWith(caches.open(APP).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r,{cache:"no-cache"}).then(async res=>{if(res.ok)await c.put(r,res.clone());return res});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net.catch(()=>c.match("./"))}))}});
