var CACHE='yet-v4';
var ASSETS=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','yusuf-hero-v2.jpg','yusuf-hero-v2@2x.jpg','yusuf-about-v2.jpg','yusuf-about-v2@2x.jpg','yusuf-play.jpg','yusuf-booking.jpg','og-image.jpg','fonts/kufi-900.woff2','fonts/kufi-400.woff2','fonts/amiri-quran.woff2','fonts/amiri-quran-bold.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(ASSETS)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var sameOrigin=new URL(r.url).origin===location.origin;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(function(n){var cp=n.clone();caches.open(CACHE).then(function(c){c.put(r,cp)});return n}).catch(function(){return caches.match(r).then(function(m){return m||caches.match('./')})}));
  }else if(sameOrigin){
    e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(n){if(n.ok){var cp=n.clone();caches.open(CACHE).then(function(c){c.put(r,cp)})}return n})}));
  }
});
