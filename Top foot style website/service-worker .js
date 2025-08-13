self.addEventListener("install", event => {
    event.waitUntil(
        caches.open("kng-inventaire-v1").then(cache => {
            return cache.addAll([
                "./",
                "./index.html",
                "./manifest.json",
                "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.19.3/xlsx.full.min.js"
            ]);
        })
    );
});

self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request).then(response => {
            return response || fetch(event.request);
        })
    );
});