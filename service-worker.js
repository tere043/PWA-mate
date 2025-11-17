self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open("quiz-v1").then((cache) => {
      return cache.addAll([
        "./",
        "./index.html",
        "./practica.html",
        "./estilos.css",
        "./script.js",
        "./manifest.json",
        "./icons/image.png",
        "./icons/image2.jpeg",
      ]);
    })
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((resp) => resp || fetch(e.request))
  );
});
