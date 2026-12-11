// YA! VOLVERÁS... · app instalable para el personal de los negocios.
// Regla: la app SIEMPRE se trae de internet (así cada mejora llega al instante).
// Este archivo solo hace una cosa: si el celular no tiene conexión, muestra un aviso claro en vez de una pantalla en blanco.
// No guarda datos de negocios ni de clientes, y no toca las llamadas a la base de datos.
const CACHE = 'yv-prueba-v1';
const SIN_CONEXION = 'sin-conexion.html';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([SIN_CONEXION, 'iconos/icono-192.png'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k.startsWith('yv-prueba-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return; // datos, imágenes y fuentes pasan directo, sin tocarse
  e.respondWith(fetch(e.request).catch(() => caches.match(SIN_CONEXION)));
});
