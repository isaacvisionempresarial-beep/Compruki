/* Click en la notificación push del panel (importado por sw.js). */
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const nd = event.notification.data;
  const target = nd && typeof nd.url === "string" ? nd.url : "/panel";

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      const client = clientList.find((c) => "focus" in c && c.url.includes("/panel"));
      if (!client) return self.clients.openWindow ? self.clients.openWindow(target) : undefined;
      if ("navigate" in client) return client.navigate(target).then((c) => (c && "focus" in c ? c.focus() : client.focus()));
      return client.focus();
    }),
  );
});
