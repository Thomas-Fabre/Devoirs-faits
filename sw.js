var CACHE = "df-v1";
var FICHIERS = ["./", "index.html", "style.css", "app.js", "chapitre.js", "extras.js", "data/6e-maths.js", "data/6e-autres.js", "data/6e-maths-suite.js", "manifest.json", "icon.svg"];
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return Promise.all(FICHIERS.map(function(f){ return c.add(f).catch(function(){}); })); }));
  self.skipWaiting();
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(k){ return Promise.all(k.filter(function(n){ return n !== CACHE; }).map(function(n){ return caches.delete(n); })); }));
  self.clients.claim();
});
self.addEventListener("fetch", function(e){
  if (e.request.method !== "GET" || !/^https?:/.test(e.request.url)) return;
  e.respondWith(fetch(e.request).then(function(r){
    var cp = r.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, cp); }); return r;
  }).catch(function(){ return caches.match(e.request); }));
});
