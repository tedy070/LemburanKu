// Service worker LemburanKu: menampilkan notifikasi (lokal dan push)
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(d.judul || 'LemburanKu', { body: d.isi || '', icon: 'icon-180.png', tag: d.tag || 'pengingat', data: d.buka || '' }));
});
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const buka = e.notification.data === 'riwayat' ? 'riwayat' : '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then(list => {
      if (!list.length) return self.clients.openWindow(buka ? './#' + buka : './');
      if (buka) list[0].postMessage(buka);
      return list[0].focus();
    }));
});
