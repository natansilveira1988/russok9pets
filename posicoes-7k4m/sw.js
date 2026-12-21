// Guarda a página para usar sem internet. Com internet, busca sempre a versão nova.
const V="posicoes-afed25f0b6",ARQ=["./", "app.webmanifest", "icone-180.png", "icone-192.png", "/fonts/anton-400.woff2", "/fonts/barlowcond-700.woff2", "/fonts/barlow-500.woff2", "/fonts/barlow-600.woff2"];
addEventListener("install",e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:"reload"})))));});
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("posicoes-")&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  if(r.mode==="navigate"){
    const rede=fetch(r).then(x=>{if(!x.ok)throw 0;return x;});
    const espera=new Promise((_,n)=>setTimeout(n,3000));
    e.respondWith(Promise.race([rede,espera]).catch(()=>caches.match("./").then(c=>c||rede)));
  }else e.respondWith(caches.match(r).then(c=>c||fetch(r)));
});
