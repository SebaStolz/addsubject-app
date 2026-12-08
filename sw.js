// Ersetzt den Service Worker der alten Adresse: Er meldet sich selbst ab, löscht die zwischengespeicherte alte App und
// lädt offene Fenster neu – dann zeigt auch die installierte alte App die Weiterleitung statt eines alten Stands.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      for (const client of await self.clients.matchAll({ type: 'window' })) client.navigate(client.url);
    })(),
  );
});
