// The game moved to https://turboroad.github.io/ : this worker replaces the old one,
// clears the old offline copy, unregisters itself and sends open pages to the new address.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://turboroad.github.io/');
  })());
});
