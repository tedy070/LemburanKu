// Service worker LemburanKu: menampilkan notifikasi (lokal dan push)
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.judul || 'LemburanKu', { body: d.isi || '', icon: 'icon-180.png', tag: 'pengingat' }));
});
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(list => list.length ? list[0].focus() : self.clients.openWindow('./')));
});
