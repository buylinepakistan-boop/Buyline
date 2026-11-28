// Pitalline/Buyline — notification service worker
// Android Chrome par `new Notification()` kaam nahi karta; notification sirf service worker se dikhti hai.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const open = e.notification.data && e.notification.data.open;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
      const c = list[0];
      if (c) {
        if (open === "messenger") c.postMessage({ type: "bl-open-messenger" });
        return c.focus();
      }
      return self.clients.openWindow("./");
    })
  );
});
