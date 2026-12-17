// Sustituye al service worker de la app antigua de CryoVault.
// El navegador de quien la tenía instalada descarga este archivo al comprobar
// actualizaciones; al activarse borra la caché, se da de baja y recarga las
// pestañas abiertas, que ya reciben la página de redirección a LabFlow.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const claves = await caches.keys();
      await Promise.all(claves.map((clave) => caches.delete(clave)));
      await self.registration.unregister();
      const ventanas = await self.clients.matchAll({ type: 'window' });
      await Promise.all(ventanas.map((ventana) => ventana.navigate(ventana.url).catch(() => undefined)));
    })(),
  );
});
