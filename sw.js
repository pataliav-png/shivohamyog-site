// Only shows reminder notifications (Android needs a service worker for them).
// It does not cache anything, so new versions of the site appear as usual.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then((open) =>
      open.length ? open[0].focus() : self.clients.openWindow('./'),
    ),
  );
});
